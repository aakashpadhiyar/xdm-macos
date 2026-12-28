# Installation

The current public package is [XDM New 0.0.11](https://github.com/aakashpadhiyar/xdm-macos/releases/tag/0.0.11) for macOS 14 or later on Apple silicon.

1. Download the macOS archive only from this repository's Releases page.
2. Compare its SHA-256 checksum with the checksum in the release notes.
3. Extract the archive and move **XDM New.app** to `/Applications`.
4. Launch the application from `/Applications`.
5. The app is ad-hoc signed and not notarized. On first launch, right-click it and choose **Open**. If macOS still blocks it, open System Settings → Privacy & Security and choose **Open Anyway**.
6. Open **Browser Monitoring** in the app and press **Install** next to your browser. Chromium browsers (Chrome, Brave, Edge, Vivaldi, Arc) should ask you once to enable the extension after a restart; if yours does not, unzip the Chrome bundle from the same release and load it in developer mode. For Firefox, install the signed add-on from [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/xdm-new-browser-monitor/).
7. Use extension 0.5.2 with this release. It needs Chrome 123 or Firefox 142, or newer. The Chrome Web Store version of the extension needs app 0.0.11 or newer.

FFmpeg may be required for downloads whose video and audio tracks are delivered separately.

The SHA-256 checksum for `XDM-New-macOS-0.0.11.zip` is (check it with `shasum -a 256 XDM-New-macOS-0.0.11.zip`):

```text
53d95d4c31cfe16085d4a3b19b813ac727d30f06d359682f28f4228b20a1733f
```

Do not bypass macOS security warnings for packages obtained from another source.
