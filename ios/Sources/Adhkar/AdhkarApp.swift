import SwiftUI

@main
@MainActor
struct AdhkarApp: App {
    @StateObject private var model = AppModel()

    init() {
        PushNotifications.prepare()
    }

    var body: some Scene {
        WindowGroup {
            WebScreen(model: model)
                .background(model.dark ? Color.black : Color.white)
                .ignoresSafeArea()
                .preferredColorScheme(model.dark ? .dark : .light)
        }
    }
}
