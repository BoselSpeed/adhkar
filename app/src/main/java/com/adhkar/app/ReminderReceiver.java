package com.adhkar.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** يصل عند دخول وقت التذكير: يعرض الإشعار ويجدول تذكير الغد. */
public class ReminderReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
        String key = intent != null ? intent.getStringExtra(Reminders.EXTRA_KEY) : null;
        if (!"morning".equals(key) && !"evening".equals(key)) return;
        if (!Reminders.isOn(context, key)) return;

        Reminders.showNotification(context, key);
        Reminders.arm(context, key, Reminders.hour(context, key), Reminders.minute(context, key));
    }
}
