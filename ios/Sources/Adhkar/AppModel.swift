import Combine
import SwiftUI
import UIKit
import WebKit

/// حالة التطبيق: يربط الصفحة (JavaScript) بواجهة آيفون الأصلية.
@MainActor
final class AppModel: ObservableObject {
    @Published private(set) var dark = false

    weak var webView: WKWebView?
    private var ready = false
    private var pendingSection: String?

    init() {
        PushNotifications.prepare()
        PushNotifications.delegate.onOpen = { [weak self] key in
            self?.open(section: key)
        }
        if let key = PushNotifications.delegate.takePending() {
            open(section: key)
        }
        Reminders.applyAll()
    }

    /// انتهت الصفحة من التحميل.
    func pageLoaded() {
        ready = true
        pushReminders()
        if let key = pendingSection {
            pendingSection = nil
            open(section: key)
        }
    }

    /// يفتح قسم الصباح أو المساء (عند الضغط على الإشعار).
    func open(section key: String) {
        guard key == "morning" || key == "evening" else { return }
        guard ready else {
            pendingSection = key
            return
        }
        evaluate("window.__open && window.__open('\(key)')")
    }

    /// يزامن شريط الحالة والخلفية مع الوضع الأبيض أو الأسود.
    func setDark(_ value: Bool) {
        if dark != value { dark = value }
    }

    func vibrate(_ ms: Int) {
        let style: UIImpactFeedbackGenerator.FeedbackStyle
        if ms >= 25 {
            style = .heavy
        } else if ms >= 14 {
            style = .medium
        } else {
            style = .light
        }
        let generator = UIImpactFeedbackGenerator(style: style)
        generator.prepare()
        generator.impactOccurred()
    }

    /// يغيّر لغة الإشعارات (ar أو en) ويعيد جدولتها بالنص الجديد.
    func setLang(_ lang: String) {
        let value = lang == "en" ? "en" : "ar"
        UserDefaults.standard.set(value, forKey: "adhkar.lang.v1")
        Reminders.applyAll()
    }

    /// يحفظ وقت التذكير ويجدول الإشعار اليومي.
    func setReminder(key: String, on: Bool, hour: Int, minute: Int) {
        guard key == "morning" || key == "evening" else { return }
        let setting = ReminderSetting(
            on: on,
            hour: min(23, max(0, hour)),
            minute: min(59, max(0, minute))
        )
        var all = Reminders.loadAll()
        all[key] = setting
        Reminders.save(all)
        Reminders.schedule(key: key, setting)
        pushReminders()
        guard on else { return }
        Task { @MainActor in
            switch await Reminders.ensurePermission() {
            case .granted:
                break
            case .asked(let granted):
                self.notifyPermission(granted)
            case .denied:
                self.notifyPermission(false)
            }
        }
    }

    /// حفظ التخزين المحلي للصفحة (الوضع، المفضلة، الأعداد، الموضع).
    func store(_ action: String, key: String, value: String) {
        var all = WebStore.load()
        switch action {
        case "set":
            all[key] = value
        case "remove":
            all.removeValue(forKey: key)
        case "clear":
            all = [:]
        default:
            return
        }
        WebStore.save(all)
    }

    private func notifyPermission(_ granted: Bool) {
        evaluate("window.__notifyPermission && window.__notifyPermission(\(granted ? "true" : "false"))")
    }

    private func pushReminders() {
        evaluate("window.__nativeReminders && window.__nativeReminders(\(Reminders.json()))")
    }

    private func evaluate(_ js: String) {
        webView?.evaluateJavaScript(js, completionHandler: nil)
    }
}

/// تخزين الإعدادات والعدادات في UserDefaults بدل localStorage داخل WebView.
enum WebStore {
    private static let storeKey = "adhkar.webstore.v1"

    static func load() -> [String: String] {
        let raw = UserDefaults.standard.dictionary(forKey: storeKey) ?? [:]
        var out: [String: String] = [:]
        for (key, value) in raw {
            if let text = value as? String { out[key] = text }
        }
        return out
    }

    static func save(_ all: [String: String]) {
        UserDefaults.standard.set(all, forKey: storeKey)
    }
}
