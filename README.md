<p align="center">
  <h1 align="center">Holdem</h1>
  <p align="center">
    <strong>The Dropover for Windows.</strong><br />
    A lightweight floating shelf to stash files mid-drag — shake, drop, done.
  </p>
</p>

<p align="center">
  <a href="https://github.com/iamzubin/holdem/releases"><img src="https://img.shields.io/github/downloads/iamzubin/holdem/total.svg?style=flat-square" alt="Downloads" /></a>
  <a href="https://github.com/iamzubin/holdem/releases/latest"><img src="https://img.shields.io/github/v/release/iamzubin/holdem?style=flat-square" alt="Latest release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/iamzubin/holdem?style=flat-square" alt="License: MIT" /></a>
  <a href="https://github.com/iamzubin/holdem/releases"><img src="https://img.shields.io/badge/platform-Windows_10_|_11-blue?style=flat-square" alt="Platform: Windows" /></a>
  <a href="https://github.com/iamzubin/holdem/stargazers"><img src="https://img.shields.io/github/stars/iamzubin/holdem?style=flat-square" alt="GitHub stars" /></a>
</p>

<p align="center">
  <a href="https://apps.microsoft.com/detail/9NPKBTJ0SZ05?cid=github"><img src="https://get.microsoft.com/images/en-us%20dark.svg" alt="Get it from Microsoft" width="200" /></a><br />
  <sub>$4.99 one-time on the Microsoft Store · 7-day free trial · gets every new feature</sub>
</p>

<p align="center">
  <a href="https://github.com/iamzubin/holdem/releases/download/3.3.1/holdem_3.3.1_x64-setup.exe">Or download the free open-source version</a><br />
  <sub>Windows 10/11 x64 · MIT · no edge peek · <a href="https://holdem.iamzub.in">Website</a> · <a href="https://github.com/iamzubin/holdem/releases">All releases</a></sub>
</p>

<p align="center">
  <img src="./assets/screen.gif" alt="Holdem demo — shake to summon the shelf, stash files, drop anywhere" width="720" />
</p>

---

## Why Holdem?

Moving files on Windows means juggling Explorer windows, losing your drag mid-way, or dropping things on the Desktop “for now”.

Holdem fixes that with a temporary floating shelf:

1. **Shake** your mouse while dragging — the shelf appears at your cursor
2. **Drop** files, folders, or browser images onto it, let go of the mouse
3. **Navigate** anywhere, then drag everything out where you need it

Built with [Tauri](https://tauri.app) + Rust for low memory use. Runs quietly in your system tray. The GitHub build has no paywall and no wait timers, unlike the Dropshelf free tier or macOS-only Dropover.

> 🌐 Learn more: [holdem.iamzub.in](https://holdem.iamzub.in) · [Docs](https://holdem.iamzub.in/docs) · [Changelog](https://holdem.iamzub.in/changelog) · [Pricing](https://holdem.iamzub.in/pricing)

## ✨ Features

|  | What you get |
|---|---|
| 🗂️ | **Floating holding area** — draggable, always-on-top shelf for files & folders |
| 🖱️ | **Shake to summon** — start dragging, shake, shelf appears at cursor |
| ⌨️ | **Global hotkey** — Win+Shift+H by default, customizable |
| 📑 | **Multiple shelves** — one tab per task, Ctrl+Shift+T reopens a closed shelf for 7 days |
| 💾 | **Remembers your shelf** — items survive restarts and updates |
| 👀 | **Preview & actions** — Space to preview, Ctrl+C to copy as files, copy to folder, ZIP, pin, undo |
| 🖼️ | **Image tools** — resize or convert to PNG/JPEG without touching the original |
| 🔔 | **Tray integration** — settings, quick actions, "Add clipboard to shelf" |
| 🚀 | **Auto-launch + auto-update** — ready on login, always up to date |
| 🌍 | **25 languages** — light/dark/system theme, Mica on Windows 11 |

**What you can stash:**
- Files & folders from File Explorer or any app
- Images and links from the browser
- Text snippets, email attachments, emails from classic Outlook (.msg)
- Images from chat apps, files from ZIP folders, 7-Zip or WinRAR
- Anything on the clipboard, with Ctrl+V

See the [changelog](https://holdem.iamzub.in/changelog) for release notes.

## 📥 Download

New features ship in the Microsoft Store version. This repo is the open-source version: it keeps the features it has today and gets bug fixes only.

| | Microsoft Store | Open source (this repo) |
|---|---|---|
| Price | $4.99 one-time, with a 7-day free trial | Free |
| Features | Everything in the open-source version, plus edge peek, the new app icon and every new feature | Today's features, without edge peek |
| Updates | Through the Microsoft Store | Through the built-in updater |

👉 **[Get it from the Microsoft Store](https://apps.microsoft.com/detail/9NPKBTJ0SZ05?cid=github)**

Or [download the open-source installer](https://github.com/iamzubin/holdem/releases/download/3.3.1/holdem_3.3.1_x64-setup.exe), or browse [all releases](https://github.com/iamzubin/holdem/releases).

## 🚀 Quick start

1. Install & launch Holdem (it sits in your system tray)
2. Start dragging files in Explorer
3. Shake your mouse — drop files onto the shelf
4. Switch folders / apps / desktops freely
5. Drag items out of the shelf to finish

> Tip: right-click the tray icon for settings, hotkey, and auto-launch. Collect files from several folders, then drop them all at once.

Full guide: [holdem.iamzub.in/docs](https://holdem.iamzub.in/docs)

## 🛠️ Run from source

Prerequisites: [Rust](https://www.rust-lang.org/tools/install) + [Node.js](https://nodejs.org/)

```bash
git clone https://github.com/iamzubin/holdem.git
cd holdem/app
npm install
npm run tauri dev
```

Build a local installer:

```bash
npm run tauri build
```

Rust checks (in `app/src-tauri`):

```bash
cargo test
cargo clippy -- -D warnings
```

Project layout:

```
├── app/              # Tauri desktop app (React + TS + Rust)
│   ├── src/          # React frontend
│   └── src-tauri/    # Rust backend
├── holdem_website/   # Marketing site (Next.js) — holdem.iamzub.in
└── assets/           # Demo gif + icons for README
```

## ❓ FAQ

**Is Holdem free?**
The Microsoft Store version is a $4.99 one-time purchase with a 7-day free trial, and gets every new feature. A free, open-source version without edge peek (this repo) is also available.

**Windows versions?**
Windows 10 version 1809 or later and Windows 11 (x64).

**Dropover / Dropshelf / Yoink alternative?**
Yes — those are Mac-only or freemium. Holdem brings the same shelf workflow to Windows.
Comparisons: [vs Dropover](https://holdem.iamzub.in/vs/dropover) · [vs Dropshelf](https://holdem.iamzub.in/vs/dropshelf) · [vs Yoink](https://holdem.iamzub.in/vs/yoink) · [vs DropPoint](https://holdem.iamzub.in/vs/droppoint)

**How do I summon it?**
Shake while dragging, or press the global hotkey.

## 🤝 Contributing

We welcome bug reports, feature requests, and PRs!

- Open an [issue](https://github.com/iamzubin/holdem/issues) or submit a PR
- Translations via [Crowdin](https://crowdin.com/project/holdem) (`crowdin.yml`)
- Please run `cargo clippy -- -D warnings` and `npm run build` before submitting

If Holdem saves you time, ⭐ star the repo, share it with a friend, or [buy it on the Microsoft Store](https://apps.microsoft.com/detail/9NPKBTJ0SZ05?cid=github) to support development.

## 📄 License

MIT — see [LICENSE](LICENSE).

Made with Tauri, Rust, and ❤️ by [Zubin](https://github.com/iamzubin) · [Website](https://holdem.iamzub.in) · [Releases](https://github.com/iamzubin/holdem/releases)
