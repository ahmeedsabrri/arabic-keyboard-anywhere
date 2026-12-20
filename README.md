<div align="center">

<img src="store-assets/final/logo/logo-keycap-1024.png" width="112" alt="Arabic Keyboard Anywhere logo">

# Arabic Keyboard Anywhere · كيبورد عربي

**Type Arabic in any text field on the web, even without an Arabic keyboard.**
Write `ahmed`, get **أحمد**. Works in YouTube search, Google, comments, chats and forms.

[![License: MIT](https://img.shields.io/badge/license-MIT-0d9488.svg)](LICENSE)
![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-0d9488)
![No tracking](https://img.shields.io/badge/tracking-none-0d9488)
[![Latest release](https://img.shields.io/github/v/release/ahmeedsabrri/arabic-keyboard-anywhere?color=0d9488)](https://github.com/ahmeedsabrri/arabic-keyboard-anywhere/releases/latest)

<img src="docs/images/demo.gif" width="760" alt="Typing salam 3likom kifach dayr and getting سلام عليكم كيفاش داير">

[**Download**](https://github.com/ahmeedsabrri/arabic-keyboard-anywhere/releases/latest) · [Install](#-install-2-minutes) · [How to use](#-how-to-use) · [بالعربية](#-بالعربية) · [Privacy](#-privacy)

</div>

---

## 💡 Why this exists

I always wanted to type in Arabic on YouTube and other sites, but my keyboard has no Arabic letters, and switching the system keyboard layout every time is painful. So I built this extension. If you have the same problem, it's for you, free and open source.

## ✨ Features

| | |
|---|---|
| **عربيزي (Arabizi)** | Type Arabic with Latin letters and numbers, like on Yamli: `salam 3likom` → **سلام عليكم**. A box under your cursor shows suggestions. |
| **On-screen keyboard** | A full Arabic keyboard, with tashkeel (حركات), extra letters **ڭ ڤ پ چ ژ گ** and Arabic numbers **١٢٣**. |
| **Arabic layout on your keys** | Your normal keys type Arabic letters in the standard Arabic positions. The on-screen keyboard shows you where each letter is. |
| **Works everywhere** | Search boxes, comments, chats, emails, rich-text editors. Not just one site. |
| **Light & dark** | Follows your system theme. |
| **Private** | No account, no ads, no analytics. [Details](#-privacy) |

<table>
<tr>
<td><img src="store-assets/final/screenshots/screenshot-1.png" alt="Arabizi suggestions in a search box"></td>
<td><img src="store-assets/final/screenshots/screenshot-2.png" alt="Writing Darija in a comment box"></td>
</tr>
<tr>
<td><img src="store-assets/final/screenshots/screenshot-3.png" alt="On-screen Arabic keyboard"></td>
<td><img src="store-assets/final/screenshots/screenshot-4.png" alt="Dark mode"></td>
</tr>
</table>

## 📦 Install (2 minutes)

The extension isn't on the Chrome Web Store yet, so you install it from this folder. It stays installed after you restart your browser.

Works in **Chrome, Brave, Edge, Opera, Vivaldi** and other Chromium browsers.

1. **Download** `arabic-keyboard-chrome-*.zip` from the [latest release](https://github.com/ahmeedsabrri/arabic-keyboard-anywhere/releases/latest) and **unzip** it.
   *(Or clone the repo: `git clone https://github.com/ahmeedsabrri/arabic-keyboard-anywhere.git` and use the `arabic-keyboard` folder.)*
2. Open `chrome://extensions` (Brave: `brave://extensions`, Edge: `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped folder (the one that contains `manifest.json`).
5. Click the 🧩 puzzle icon in the toolbar and **pin** the **ع** icon.

> ⚠️ Don't delete or move that folder afterwards: the browser loads the extension from it. Keep Developer mode on.

<details>
<summary><b>Firefox</b></summary>

Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → select `manifest.json` in the `arabic-keyboard` folder.
Firefox removes temporary add-ons when it closes. To keep it permanently you need to sign it (free) at [addons.mozilla.org](https://addons.mozilla.org/developers/) with "On your own" distribution.
</details>

**Try it:** open YouTube, click the search box, press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>, type `salam` and press <kbd>Space</kbd>. You get **سلام**. 🎉

## ⌨️ How to use

### Shortcuts

| Shortcut | What it does |
|---|---|
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> | Turn **عربيزي** (Arabizi) on / off |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> | Turn **Arabic layout** on / off |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> | Show / hide the on-screen keyboard |

You can also click the small **ع** bubble that appears on any text field, or use the switch in the extension's popup.

### Arabizi: while typing a word

| Key | Action |
|---|---|
| <kbd>Space</kbd>, <kbd>Enter</kbd> or punctuation | Insert the highlighted Arabic word |
| <kbd>↑</kbd> <kbd>↓</kbd> | Pick another suggestion (or click one) |
| <kbd>Esc</kbd> | Keep the word in Latin letters (e.g. `youtube`) |
| <kbd>Backspace</kbd> | Edit the word before inserting it |

In Arabizi mode, `,` `?` `;` become **،** **؟** **؛** automatically.

### Arabizi cheat sheet

| Type | Get | | Type | Get |
|---|---|---|---|---|
| `2` | ء | | `kh` | خ |
| `3` | ع | | `gh` | غ |
| `5` | خ | | `ch` / `sh` | ش |
| `7` | ح | | `th` | ث |
| `9` | ق | | `ou` | و |

**Examples:** `ahmed` → أحمد · `kifach dayr` → كيفاش داير · `bghit nchouf` → بغيت نشوف · `chokran bzaf` → شكرا بزاف

### Settings (click the ع icon in the toolbar)

- **Typing mode**: Off / عربيزي / لوحة عربية
- **Smart suggestions**: online suggestions (better), or offline rules
- **Arabic numbers**: type ١٢٣ instead of 123
- **Show the ع bubble** on text fields

## 🙈 Privacy

- ❌ No account, no servers, no analytics, no ads, no tracking.
- 💾 Your settings are stored only in your browser (`chrome.storage.local`).
- 🌐 **Only** in Arabizi mode with **Smart suggestions** on, the single word you're typing (e.g. `salam`) is sent to Google's transliteration service (`inputtools.google.com`) to get suggestions. Turn Smart suggestions off to work 100% offline.
- 🔒 Password fields are never touched.

Full policy: [privacy-policy.html](https://ahmeedsabrri.github.io/arabic-keyboard-privacy/privacy-policy.html)

## 🛠️ How it works

```
arabic-keyboard/
├── manifest.json   Manifest V3 config (permissions: storage + inputtools.google.com)
├── content.js      Runs on every page: the ع bubble, on-screen keyboard, Arabizi engine,
│                   suggestion box and Arabic layout. All UI lives in a closed Shadow DOM,
│                   so websites' CSS can't break it.
├── background.js   Fetches Arabizi suggestions (one word at a time)
├── popup.html/js   The settings popup
├── demo.html       Test page: open it in a browser to try everything without installing
└── icons/
```

A few details, if you want to dig into the code:

- **Typing into any site:** text is inserted with `document.execCommand('insertText')`, which keeps undo working and fires the `input` events that React/YouTube-style sites listen to. It falls back to `setRangeText` if that fails.
- **Arabizi:** while you type a word, keys are intercepted and kept in a buffer (like a phone keyboard's composing word). The buffer is sent to Google Input Tools (`itc=ar-t-i0-und`), with an offline rule-based fallback (`offlineTranslit`). Inserts go through one queue, so fast typing never puts characters out of order.
- **Arabic layout:** uses `KeyboardEvent.code` (the physical key position), so it works on QWERTY and AZERTY. Key labels come from `navigator.keyboard.getLayoutMap()` when the browser supports it.

## 🤝 Contributing

Ideas, bug reports and pull requests are very welcome!

- 🐛 **Found a bug or a site where it doesn't work?** [Open an issue](https://github.com/ahmeedsabrri/arabic-keyboard-anywhere/issues). Please include the website and what you typed.
- 💡 **Ideas for later:** a personal dictionary that remembers your choices, better Darija spellings, more languages (Persian, Urdu), custom shortcuts.

**Developing:**
1. Fork & clone, then **Load unpacked** the `arabic-keyboard` folder.
2. Edit the code, then click ↻ on the extension card in `chrome://extensions` and reload the page.
3. Or just open `arabic-keyboard/demo.html` in your browser: it loads `content.js` directly.

No build step, no dependencies: plain JavaScript.

<details>
<summary>Store images & logo sources</summary>

Everything in [`store-assets/`](store-assets) is generated by code from real screenshots of the extension. See [`store-assets/README.md`](store-assets/README.md).
</details>

## 🇲🇦 بالعربية

**كيبورد عربي** إضافة مجانية ومفتوحة المصدر للمتصفح، كتخليك تكتب بالعربية فأي موقع (يوتيوب، ڭوڭل، التعليقات، الشات…) حتى إلا ماعندكش الحروف العربية فالكلافيي.

- **عربيزي:** كتب بالحروف اللاتينية والأرقام، مثلاً `salam 3likom` ← **سلام عليكم**، ودوز <kbd>Space</kbd>.
- **كيبورد على الشاشة:** ضغط على زر **ع** اللي كيبان فوق أي خانة كتابة.
- **لوحة عربية:** الحروف العربية فبلاصتها العادية على الكلافيي ديالك.

**التثبيت:** حمّل الملف من [Releases](https://github.com/ahmeedsabrri/arabic-keyboard-anywhere/releases/latest)، فكّو، حل `chrome://extensions`، شعّل **Developer mode**، ومن بعد **Load unpacked** واختار الدوسي.

**الاختصارات:** <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> عربيزي · <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> لوحة عربية · <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd> الكيبورد

## 📄 License

[MIT](LICENSE) © 2026 Ahmed Sabri. Free to use, change and share.

Arabizi suggestions are provided by Google Input Tools. This project is not affiliated with Google, YouTube or Yamli.

<div align="center"><sub>Made with ❤️ for everyone who wants to type Arabic but doesn't have the keyboard.</sub></div>
