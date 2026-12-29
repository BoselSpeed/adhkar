// swift-tools-version: 6.0

import PackageDescription

let package = Package(
    name: "Adhkar",
    platforms: [
        .iOS(.v17),
    ],
    products: [
        // An xtool project contains one library product that is the main app.
        .library(
            name: "Adhkar",
            targets: ["Adhkar"]
        ),
    ],
    targets: [
        .target(
            name: "Adhkar",
            resources: [
                .copy("Web"),
            ],
            swiftSettings: [
                .swiftLanguageMode(.v5),
            ]
        ),
    ]
)
