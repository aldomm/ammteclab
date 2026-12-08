# XPPanels download and setup page

Static iPad/iPhone page at https://ammteclab.com/xppanels/.
No build, cookies, analytics, remote fonts or third-party JavaScript.

## Sources and maintenance

- Installation and connection instructions checked against the standalone XPPanelsIOS app's RootNavigationViews.swift, AppInfoViews.swift and README, and XPPanels_plugin/README.md on 8 December 2026.
- Downloads are unchanged copies of the 8 December 2026 held-START universal Mac and Windows x64 ZIPs in the workspace plugin-downloads folder. SHA256SUMS.txt identifies the exact files. These are bridge plugins; no standalone display companion is bundled or represented as an iPad-specific release.
- The Windows package is cross-built. Keep live qualification separate from binary/API checks.
- Tutorial PNGs are unaltered frames from the owner's “XPPanels Easy Setup!” iPad recording: 2 seconds (canvas), 30 seconds (styling), 90 seconds (commands), 420 seconds (live panel). The page labels these as screenshots of an earlier build. The hero uses the same live-panel image.
- Shared branding and app icon use the existing parent site's assets.

The external beta link is https://testflight.apple.com/join/V4kjNund; build 2.0.2 (4) was approved on 8 December 2026.

When replacing packages, update the date, size, compatibility notes and checksums together. Do not substitute a Quest or Vision Pro companion installer.

Preview from the repository root with `python3 -m http.server 18776`, then open `/xppanels/`. Verify mobile and desktop layouts, platform folder selection, screenshot enlargement/close, help disclosures and both ZIP downloads. Screenshot links and help remain accessible without JavaScript.
