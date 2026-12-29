import SwiftUI
import WebKit

/// صفحة الويب المحلية داخل WKWebView، من الحافة إلى الحافة.
struct WebScreen: UIViewRepresentable {
    @ObservedObject var model: AppModel

    func makeCoordinator() -> Coordinator {
        Coordinator(model: model, bridge: WebBridge())
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.allowsInlineMediaPlayback = true

        let controller = WKUserContentController()
        controller.addUserScript(WKUserScript(
            source: BridgeScript.source(store: WebStore.load()),
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        ))
        controller.add(context.coordinator.bridge, name: BridgeScript.messageName)
        config.userContentController = controller

        let web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = context.coordinator
        web.isOpaque = false
        let bg: UIColor = model.dark ? .black : .white
        web.backgroundColor = bg
        web.scrollView.backgroundColor = bg
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.scrollView.showsVerticalScrollIndicator = false
        web.scrollView.showsHorizontalScrollIndicator = false
        web.allowsBackForwardNavigationGestures = false
        web.allowsLinkPreview = false

        context.coordinator.bridge.model = model
        model.webView = web

        if let url = Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Web") {
            web.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        }
        return web
    }

    func updateUIView(_ webView: WKWebView, context: Context) {
        let bg: UIColor = model.dark ? .black : .white
        webView.backgroundColor = bg
        webView.scrollView.backgroundColor = bg
    }

    @MainActor
    final class Coordinator: NSObject, WKNavigationDelegate {
        let bridge: WebBridge
        private let model: AppModel

        init(model: AppModel, bridge: WebBridge) {
            self.model = model
            self.bridge = bridge
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            model.pageLoaded()
        }
    }
}
