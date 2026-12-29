import Foundation
import UserNotifications

/// يستقبل ضغطة المستخدم على الإشعار ويفتح قسم الصباح أو المساء.
@MainActor
final class NotificationCenterDelegate: NSObject, UNUserNotificationCenterDelegate {
    var onOpen: ((String) -> Void)?
    private var pending: String?

    func open(_ section: String) {
        if let onOpen {
            onOpen(section)
        } else {
            pending = section
        }
    }

    func takePending() -> String? {
        let key = pending
        pending = nil
        return key
    }

    nonisolated func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .list, .sound])
    }

    nonisolated func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
        let identifier = response.notification.request.identifier
        let section = identifier.hasPrefix("adhkar.") ? String(identifier.dropFirst("adhkar.".count)) : ""
        if section == "morning" || section == "evening" {
            Task { @MainActor in self.open(section) }
        }
        completionHandler()
    }
}

enum PushNotifications {
    @MainActor static let delegate = NotificationCenterDelegate()

    /// يُستدعى في بداية التشغيل قبل انتهاء إقلاع التطبيق.
    @MainActor static func prepare() {
        UNUserNotificationCenter.current().delegate = delegate
    }
}
