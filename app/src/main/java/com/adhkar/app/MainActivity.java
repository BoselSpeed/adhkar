package com.adhkar.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {

    private static final int REQ_NOTIFY = 50;

    private WebView web;
    private boolean pageLoaded = false;
    private String pendingSection = null;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Reminders.ensureChannel(this);
        Reminders.scheduleAll(this);

        // إن فُتح التطبيق من الإشعار: افتح قسم الصباح أو المساء مباشرة.
        Intent start = getIntent();
        if (start != null) {
            String key = start.getStringExtra("section");
            if ("morning".equals(key) || "evening".equals(key)) pendingSection = key;
            setIntent(new Intent(this, MainActivity.class));
        }

        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);

        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setLongClickable(false);
        web.setHapticFeedbackEnabled(false);
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                pageLoaded = true;
                if (pendingSection != null) {
                    String key = pendingSection;
                    pendingSection = null;
                    openSectionInPage(key);
                }
            }
        });

        setContentView(web);
        applyChrome(false);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String key = intent != null ? intent.getStringExtra("section") : null;
        if (!"morning".equals(key) && !"evening".equals(key)) return;
        if (pageLoaded) openSectionInPage(key);
        else pendingSection = key;
    }

    private void openSectionInPage(String key) {
        if (web == null) return;
        if (!"morning".equals(key) && !"evening".equals(key)) return;
        web.evaluateJavascript("window.__open && window.__open('" + key + "')", null);
    }

    /** يجعل شريط الحالة وشريط التنقل بلون خلفية الصفحة الحالي. */
    private void applyChrome(boolean dark) {
        Window w = getWindow();
        int c = dark ? Color.BLACK : Color.WHITE;
        w.setStatusBarColor(c);
        w.setNavigationBarColor(c);

        View decor = w.getDecorView();
        int flags = decor.getSystemUiVisibility();
        if (Build.VERSION.SDK_INT >= 23) {
            if (dark) {
                flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            } else {
                flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            }
        }
        if (Build.VERSION.SDK_INT >= 26) {
            if (dark) {
                flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            } else {
                flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            }
        }
        decor.setSystemUiVisibility(flags);
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        if (requestCode != REQ_NOTIFY) {
            super.onRequestPermissionsResult(requestCode, permissions, grantResults);
            return;
        }
        boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
        if (granted) Reminders.scheduleAll(this);
        if (web != null) {
            web.evaluateJavascript(
                    "window.__notifyPermission && window.__notifyPermission(" + granted + ")", null);
        }
    }

    public class Bridge {
        @JavascriptInterface
        public void setChrome(final boolean dark) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    applyChrome(dark);
                }
            });
        }

        @JavascriptInterface
        public void vibrate(final int ms) {
            try {
                Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (v == null || !v.hasVibrator()) return;
                if (Build.VERSION.SDK_INT >= 26) {
                    v.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
                } else {
                    v.vibrate(ms);
                }
            } catch (Exception ignored) {
            }
        }

        /** لغة الواجهة (ar أو en) لتظهر الإشعارات بنفس اللغة. */
        @JavascriptInterface
        public void setLang(final String lang) {
            Reminders.setLang(MainActivity.this, lang);
        }

        /** إعدادات التذكير اليومي الحالية. */
        @JavascriptInterface
        public String getReminders() {
            return Reminders.asJson(MainActivity.this);
        }

        /** يحفظ وقت التذكير وتفعيله، ويعيد: ok أو needPermission أو blocked أو error. */
        @JavascriptInterface
        public String setReminder(final String key, final boolean on, final int hour, final int minute) {
            if (!"morning".equals(key) && !"evening".equals(key)) return "error";
            final int h = Math.max(0, Math.min(23, hour));
            final int m = Math.max(0, Math.min(59, minute));
            Reminders.set(MainActivity.this, key, on, h, m);
            if (!on) return "ok";

            if (Build.VERSION.SDK_INT >= 33
                    && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        requestPermissions(
                                new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIFY);
                    }
                });
                return "needPermission";
            }
            if (!Reminders.canNotify(MainActivity.this)) return "blocked";
            return "ok";
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.__back ? window.__back() : false", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String value) {
                if (!"true".equals(value)) {
                    finish();
                }
            }
        });
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            web.destroy();
        }
        super.onDestroy();
    }
}
