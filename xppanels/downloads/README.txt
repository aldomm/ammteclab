XPPanelsBridge — C172 held START update (2026-12-08)

INSTALL
Extract XPPanelsBridge into X-Plane/Resources/plugins, replacing the previous bridge. Restart X-Plane.
Requires X-Plane 11.10 or later. Mac: universal Intel/Apple Silicon, macOS 11+. Windows: x64.
In XPPanels use your simulator computer IP, Custom JSON (plugin), UDP port 49001.
Allow X-Plane UDP traffic on your trusted local network. Keep only one copy of the bridge installed.

START
Hold the ignition in START. It stays engaged while your finger is down, even if your finger drifts away.
Release the gesture to stop cranking and return to BOTH. Fuel selection is not spring loaded.
The app renews a short command lease while held. Lost connection stops the hold after approximately 850 ms.

VALIDATION
Mac universal build and bridge renewal/release/expiry tests passed. Windows DLL architecture, imports and entry points verified; Windows runtime not tested here.
