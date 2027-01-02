import Foundation
import WebKit

/// الجسر بين الصفحة والكود الأصلي: يوفّر window.Android و window.__nativeReminders
/// ويكمل window.__nativeReminders قيمة الإعدادات القادمة من الكود الأصلي.
enum BridgeScript {
    static let messageName = "adhkar"

    /// كود يُحقن في بداية الصفحة قبل سكربتاتها.
    static func source(store: [String: String]) -> String {
        let saved = jsonObject(store)
        return """
        (function () {
          function post(msg) {
            try { window.webkit.messageHandlers.\(messageName).postMessage(msg); } catch (e) {}
          }
          var saved = \(saved);
          var api = {
            getItem: function (k) {
              k = String(k);
              return Object.prototype.hasOwnProperty.call(saved, k) ? saved[k] : null;
            },
            setItem: function (k, v) {
              k = String(k);
              v = String(v);
              saved[k] = v;
              post({ type: 'store', action: 'set', key: k, value: v });
            },
            removeItem: function (k) {
              k = String(k);
              delete saved[k];
              post({ type: 'store', action: 'remove', key: k, value: '' });
            },
            clear: function () {
              saved = {};
              post({ type: 'store', action: 'clear', key: '', value: '' });
            },
            key: function (i) {
              var keys = Object.keys(saved);
              return (i >= 0 && i < keys.length) ? keys[i] : null;
            }
          };
          try {
            Object.defineProperty(api, 'length', {
              get: function () { return Object.keys(saved).length; }
            });
            Object.defineProperty(window, 'localStorage', {
              configurable: true,
              get: function () { return api; }
            });
          } catch (e) {}
          window.Android = {
            setChrome: function (dark) {
              post({ type: 'chrome', dark: !!dark });
            },
            vibrate: function (ms) {
              post({ type: 'vibrate', ms: parseInt(ms, 10) || 10 });
            },
            setLang: function (lang) {
              post({ type: 'lang', lang: String(lang) });
            },
            getReminders: function () {
              return window.__remindersJSON || null;
            },
            setReminder: function (key, on, hour, minute) {
              post({
                type: 'setReminder',
                key: String(key),
                on: !!on,
                hour: parseInt(hour, 10) || 0,
                minute: parseInt(minute, 10) || 0
              });
              return 'ok';
            }
          };
          window.__nativeReminders = function (v) {
            window.__remindersJSON = typeof v === 'string' ? v : JSON.stringify(v);
          };
          document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
        })();
        """
    }

    private static func jsonObject(_ value: [String: String]) -> String {
        if let data = try? JSONSerialization.data(withJSONObject: value),
           let text = String(data: data, encoding: .utf8) {
            return text
        }
        return "{}"
    }
}

/// يستقبل رسائل الصفحة (window.webkit.messageHandlers.adhkar) ويمرّرها إلى AppModel.
@MainActor
final class WebBridge: NSObject, WKScriptMessageHandler {
    weak var model: AppModel?

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any],
              let type = body["type"] as? String else { return }
        switch type {
        case "chrome":
            model?.setDark(body["dark"] as? Bool ?? false)
        case "vibrate":
            model?.vibrate(body["ms"] as? Int ?? 10)
        case "lang":
            model?.setLang(body["lang"] as? String ?? "ar")
        case "setReminder":
            model?.setReminder(
                key: body["key"] as? String ?? "",
                on: body["on"] as? Bool ?? false,
                hour: body["hour"] as? Int ?? 0,
                minute: body["minute"] as? Int ?? 0
            )
        case "store":
            model?.store(
                body["action"] as? String ?? "",
                key: body["key"] as? String ?? "",
                value: body["value"] as? String ?? ""
            )
        default:
            break
        }
    }
}
