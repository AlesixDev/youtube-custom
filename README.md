<p align="center">
  <img src="icons/128.png" alt="Youtube Custom" width="96" />
</p>

<h1 align="center">youtube-custom</h1>

<p align="center">
  A browser extension that makes YouTube cleaner.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/manifest-v3-4285F4" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/firefox-121%2B-FF7139" alt="Firefox 121+" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-lightgrey" alt="License" /></a>
</p>

<p align="center">
  <a href="#getting-started"><b>Getting started</b></a> ·
  <a href="https://github.com/AlesixDev/youtube-custom/releases/latest">Download</a>
</p>

> [!IMPORTANT]
> This project is not affiliated with, endorsed by or supported by YouTube or Google.

## <img src=".github/icons/grid.svg" width="20" height="20" alt="" /> Features

| Area | What changes |
|---|---|
| **Sidebar** | Closed by default, opens with the menu button, animated |
| **Top bar** | No voice search, Create button or notification bell |
| **Home** | Three videos per row, no filter chips and no Shorts |
| **Watch page** | Only like, dislike, Save and the overflow menu. No filter chips on recommendations |
| **Channels** | Open on the Videos tab. Nothing is hidden |
| **Look** | Rounded corners and smooth animations, off when the system asks for reduced motion |

Button detection relies on the YouTube interface being in English or Spanish.

## <img src=".github/icons/download.svg" width="20" height="20" alt="" /> Getting started

Download the zip from the [latest release](https://github.com/AlesixDev/youtube-custom/releases/latest)
and extract it, or clone the repository.

**Chrome, Edge and Brave**

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and select the folder.

**Firefox 121+**

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select `manifest.json`.

Firefox removes temporary add-ons when it closes.

## <img src=".github/icons/layers.svg" width="20" height="20" alt="" /> Development

Reload the extension and the YouTube tab after editing a file.

```sh
npx web-ext lint
```

To publish a release, raise `version` in `manifest.json` and push a matching `v*` tag.

## <img src=".github/icons/info.svg" width="20" height="20" alt="" /> License

Released under the [MIT license](LICENSE). The README icons come from Lucide (ISC).
