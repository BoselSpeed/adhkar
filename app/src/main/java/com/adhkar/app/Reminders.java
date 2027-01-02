package com.adhkar.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;

import org.json.JSONObject;

import java.util.Calendar;

/** حفظ أوقات التذكير اليومي وجدولة الإشعارات. */
final class Reminders {

    static final String CHANNEL_ID = "adhkar_reminders";
    static final String ACTION = "com.adhkar.app.REMINDER";
    static final String EXTRA_KEY = "key";
    private static final String PREFS = "adhkar_reminders";
    private static final String LANG_KEY = "lang";
    private static final String[] KEYS = {"morning", "evening"};

    private Reminders() {}

    private static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    /** لغة الواجهة المختارة: ar أو en (تُستعمل في نص الإشعار). */
    static String lang(Context c) {
        return "en".equals(prefs(c).getString(LANG_KEY, "ar")) ? "en" : "ar";
    }

    static void setLang(Context c, String lang) {
        prefs(c).edit().putString(LANG_KEY, "en".equals(lang) ? "en" : "ar").apply();
        ensureChannel(c);
    }

    static boolean isOn(Context c, String key) {
        return prefs(c).getBoolean(key + "_on", true);
    }

    static int hour(Context c, String key) {
        return prefs(c).getInt(key + "_h", "morning".equals(key) ? 7 : 18);
    }

    static int minute(Context c, String key) {
        return prefs(c).getInt(key + "_m", 0);
    }

    /** الإعدادات الحالية للنصوص البرمجية في الواجهة. */
    static String asJson(Context c) {
        try {
            JSONObject out = new JSONObject();
            out.put("morning", one(c, "morning"));
            out.put("evening", one(c, "evening"));
            return out.toString();
        } catch (Exception e) {
            return "{}";
        }
    }

    private static JSONObject one(Context c, String key) throws Exception {
        JSONObject o = new JSONObject();
        o.put("on", isOn(c, key));
        o.put("hour", hour(c, key));
        o.put("minute", minute(c, key));
        return o;
    }

    static void set(Context c, String key, boolean on, int hour, int minute) {
        prefs(c).edit()
                .putBoolean(key + "_on", on)
                .putInt(key + "_h", hour)
                .putInt(key + "_m", minute)
                .apply();
        if (on) arm(c, key, hour, minute);
        else cancel(c, key);
    }

    static void scheduleAll(Context c) {
        for (String key : KEYS) {
            if (isOn(c, key)) arm(c, key, hour(c, key), minute(c, key));
            else cancel(c, key);
        }
    }

    private static int reqCode(String key) {
        return "morning".equals(key) ? 1101 : 1102;
    }

    private static PendingIntent alarmIntent(Context c, String key) {
        Intent i = new Intent(c, ReminderReceiver.class);
        i.setAction(ACTION);
        i.putExtra(EXTRA_KEY, key);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        return PendingIntent.getBroadcast(c, reqCode(key), i, flags);
    }

    private static long nextTrigger(int hour, int minute) {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, hour);
        cal.set(Calendar.MINUTE, minute);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis()) {
            cal.add(Calendar.DAY_OF_YEAR, 1);
        }
        return cal.getTimeInMillis();
    }

    private static boolean exactAllowed(AlarmManager am) {
        if (Build.VERSION.SDK_INT < 31) return true;
        try {
            return am.canScheduleExactAlarms();
        } catch (Exception e) {
            return false;
        }
    }

    /** يضبط تذكيرًا واحدًا في الوقت المحدد (اليوم أو غدًا). */
    static void arm(Context c, String key, int hour, int minute) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = alarmIntent(c, key);
        long at = nextTrigger(hour, minute);
        boolean exact = exactAllowed(am);
        try {
            if (Build.VERSION.SDK_INT >= 23) {
                if (exact) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else if (exact) {
                am.setExact(AlarmManager.RTC_WAKEUP, at, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, at, pi);
            }
        } catch (SecurityException e) {
            // بعض الأجهزة ترفض التذكير الدقيق بدون إذن؛ نستخدم تذكيرًا عاديًا.
            try {
                if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
                else am.set(AlarmManager.RTC_WAKEUP, at, pi);
            } catch (Exception ignored) {
            }
        }
    }

    static void cancel(Context c, String key) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(alarmIntent(c, key));
    }

    static void ensureChannel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        boolean en = "en".equals(lang(c));
        NotificationChannel ch = new NotificationChannel(
                CHANNEL_ID,
                en ? "Adhkar reminders" : "تذكير الأذكار",
                NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription(en
                ? "Daily notification for morning and evening adhkar"
                : "إشعار يومي لأذكار الصباح والمساء");
        ch.enableVibration(true);
        nm.createNotificationChannel(ch);
    }

    static boolean canNotify(Context c) {
        if (Build.VERSION.SDK_INT >= 33
                && c.checkSelfPermission("android.permission.POST_NOTIFICATIONS")
                != PackageManager.PERMISSION_GRANTED) {
            return false;
        }
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 24 && nm != null && !nm.areNotificationsEnabled()) return false;
        return true;
    }

    static void showNotification(Context c, String key) {
        if (!canNotify(c)) return;
        ensureChannel(c);
        boolean morning = "morning".equals(key);
        boolean en = "en".equals(lang(c));
        String title = morning
                ? (en ? "Morning adhkar" : "أذكار الصباح")
                : (en ? "Evening adhkar" : "أذكار المساء");
        String text;
        if (en) {
            text = morning
                    ? "Time for morning adhkar · Tap to start"
                    : "Time for evening adhkar · Tap to start";
        } else {
            text = morning
                    ? "حان وقت أذكار الصباح · اضغط للبدء"
                    : "حان وقت أذكار المساء · اضغط للبدء";
        }

        Intent open = new Intent(c, MainActivity.class);
        open.putExtra("section", key);
        open.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 23) flags |= PendingIntent.FLAG_IMMUTABLE;
        PendingIntent content = PendingIntent.getActivity(c, reqCode(key), open, flags);

        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            b = new Notification.Builder(c, CHANNEL_ID);
        } else {
            b = new Notification.Builder(c);
            b.setPriority(Notification.PRIORITY_HIGH);
            b.setDefaults(Notification.DEFAULT_ALL);
        }
        b.setSmallIcon(R.drawable.ic_stat_adhkar)
                .setContentTitle(title)
                .setContentText(text)
                .setContentIntent(content)
                .setAutoCancel(true)
                .setCategory(Notification.CATEGORY_REMINDER)
                .setShowWhen(true)
                .setWhen(System.currentTimeMillis());

        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        try {
            nm.notify(reqCode(key), b.build());
        } catch (Exception ignored) {
        }
    }
}
