import Foundation
import UserNotifications

/// وقت تذكير واحد (الصباح أو المساء).
struct ReminderSetting: Codable, Equatable {
    var on: Bool
    var hour: Int
    var minute: Int
}

/// حفظ التذكير اليومي وجدولة إشعاراته.
enum Reminders {
    static let ids = ["morning", "evening"]
    private static let storeKey = "adhkar.reminders.v1"

    static func loadAll() -> [String: ReminderSetting] {
        var out: [String: ReminderSetting] = [
            "morning": ReminderSetting(on: true, hour: 7, minute: 0),
            "evening": ReminderSetting(on: true, hour: 18, minute: 0),
        ]
        if let data = UserDefaults.standard.data(forKey: storeKey),
           let saved = try? JSONDecoder().decode([String: ReminderSetting].self, from: data) {
            for (key, value) in saved where ids.contains(key) {
                out[key] = ReminderSetting(
                    on: value.on,
                    hour: min(23, max(0, value.hour)),
                    minute: min(59, max(0, value.minute))
                )
            }
        }
        return out
    }

    static func save(_ all: [String: ReminderSetting]) {
        if let data = try? JSONEncoder().encode(all) {
            UserDefaults.standard.set(data, forKey: storeKey)
        }
    }

    /// الإعدادات بصيغة JSON تقرأها الصفحة عبر Android.getReminders().
    static func json() -> String {
        let all = loadAll()
        var dict: [String: [String: Any]] = [:]
        for key in ids {
            let setting = all[key] ?? ReminderSetting(on: false, hour: 0, minute: 0)
            dict[key] = ["on": setting.on, "hour": setting.hour, "minute": setting.minute]
        }
        if let data = try? JSONSerialization.data(withJSONObject: dict),
           let text = String(data: data, encoding: .utf8) {
            return text
        }
        return "{}"
    }

    private static let center = UNUserNotificationCenter.current()

    /// يضيف إشعارًا يوميًا متكررًا في الوقت المحدد، أو يزيله عند الإيقاف.
    static func schedule(key: String, _ setting: ReminderSetting) {
        let identifier = "adhkar." + key
        center.removePendingNotificationRequests(withIdentifiers: [identifier])
        guard setting.on else { return }
        let content = UNMutableNotificationContent()
        content.title = key == "morning" ? "أذكار الصباح" : "أذكار المساء"
        content.body = key == "morning" ? "حان وقت أذكار الصباح" : "حان وقت أذكار المساء"
        content.sound = .default
        let partInfo: [String: String] = ["section": key]
        content.userInfo = partInfo
        let time = DateComponents(hour: setting.hour, minute: setting.minute)
        let trigger = UNCalendarNotificationTrigger(dateMatching: time, repeats: true)
        let request = UNNotificationRequest(identifier: identifier, content: content, trigger: trigger)
        center.add(request, withCompletionHandler: nil)
    }

    /// يجدول التذكيرين المحفوظين (أو الافتراضيين) عند فتح التطبيق.
    static func applyAll() {
        let all = loadAll()
        for key in ids {
            if let setting = all[key] {
                schedule(key: key, setting)
            }
        }
    }

    enum PermissionResult {
        case granted
        case asked(Bool)
        case denied
    }

    /// حالة إذن الإشعارات، ويطلبه إن لم يُطلب من قبل.
    static func ensurePermission() async -> PermissionResult {
        let settings = await center.notificationSettings()
        switch settings.authorizationStatus {
        case .authorized, .provisional, .ephemeral:
            return .granted
        case .notDetermined:
            let granted = (try? await center.requestAuthorization(options: [.alert, .sound])) ?? false
            return .asked(granted)
        default:
            return .denied
        }
    }
}
