# Image prompts: Chrome Web Store + logo

Copy-paste prompts for ChatGPT (image), Gemini, Midjourney or Ideogram.
They all use the extension's own look, so the images match the real UI.

## Brand basics (use in every image)

| | |
|---|---|
| Name | **Arabic Keyboard Anywhere · كيبورد عربي** |
| Main color | Teal `#0D9488` |
| Dark teal | `#0F766E` |
| Light teal | `#E3F4F1` |
| Ink (text) | `#111827` |
| Light background | `#F6F7F9` |
| Style | Clean, flat, modern, lots of white space, soft shadows, rounded corners. No 3D, no glossy effects. |

## Two rules before you start

1. **AI tools often draw Arabic letters wrong.** The letter ع can come out broken or as a fake glyph. Ask for the shape and colors **without** the letter, then add **ع** yourself in Canva or Figma with a real Arabic font (Noto Sans Arabic Bold, Cairo Bold or Tajawal Bold). The prompts below say "blank" where that applies. Do the same with any Arabic words.
2. **Store screenshots must show the real extension.** Google rejects screenshots that don't match what the extension really does. Take real screenshots (see "Making the screenshots" below) and use AI only for the **backgrounds** around them.
   Don't put the YouTube, Google or Chrome logos in any image: they are trademarks. Show a plain, generic search box instead.

## Sizes the Chrome Web Store asks for

| Image | Size | Required? |
|---|---|---|
| Store icon | 128 × 128 PNG (the artwork 96 × 96, centred, with 16 px of empty space around it) | Yes |
| Screenshots | 1280 × 800 (1 to 5 of them) | At least 1 |
| Small promo tile | 440 × 280 | Yes |
| Marquee promo tile | 1400 × 560 | Optional (used if Google features you) |

---

## 1. Logo / icon

Generate at 1024 × 1024, pick the best, add the ع, then export 128 × 128 (and 16, 32, 48 for the extension's own `icons/` folder).

### Option A: app icon (recommended, matches the current icon)
```
A minimalist app icon: a single rounded square (squircle) filled with a smooth teal color #0D9488,
very subtle top-to-bottom gradient to #0F766E, a soft inner highlight on the top edge.
The center is completely empty, ready for a white letter to be added later.
Flat vector style, centered, no text, no letters, no symbols, pure white background, 1024x1024.
```
Then add a big white **ع** in the middle (about 60% of the square's height).

### Option B: keyboard key
```
A minimalist icon of a single keyboard keycap seen slightly from above, white keycap with soft
rounded corners and a gentle shadow, sitting on a teal #0D9488 rounded-square background.
The top of the keycap is blank. Flat modern vector style, clean edges, no text, no letters,
centered, 1024x1024, plain background.
```
Then put a teal **ع** on the keycap.

### Option C: Latin to Arabic (shows the Arabizi idea)
```
A minimalist logo mark: a teal #0D9488 rounded square, inside it a white text-cursor shape
(a thin vertical bar) with a small curved arrow flowing from left to right next to it,
suggesting text being transformed. Flat vector, geometric, lots of negative space,
no letters, no words, centered, 1024x1024, white background.
```
Then add a small grey **a** on the left of the arrow and a white **ع** on the right.

**Check before you use it:** shrink it to 16 × 16 px. If you can't recognise it at that size, simplify it (Option A works best when it's tiny).

---

## 2. Small promo tile (440 × 280), required

Background prompt:
```
A clean promotional banner background, 440x280 aspect ratio (11:7), soft light grey #F6F7F9
background with a large soft teal #0D9488 blurred circle glow in the right half and a few faint
rounded-rectangle shapes like floating keyboard keys, very subtle. Left 55% of the image left
empty and calm for text. Flat, modern, minimal, no text, no logos.
```
Then add in Canva:
- Left: the logo (Option A), and under it **كيبورد عربي** (bold, `#111827`)
- One line: **Type ahmed → أحمد** (teal `#0D9488` on the arrow and the Arabic word)
- Right: a small crop of the real suggestion box (screenshot)

---

## 3. Marquee promo tile (1400 × 560), optional

```
A wide hero banner background, 1400x560 (5:2), light background #F6F7F9 fading to very light
teal #E3F4F1 on the right. On the right side, a soft floating shape suggesting a laptop keyboard
made of white rounded keys with gentle shadows, slightly tilted, blank keycaps.
Left 50% empty for a headline. Flat modern product-marketing style, airy, no text, no logos.
```
Add in Canva:
- Headline: **Type Arabic anywhere.**
- Under it, in Arabic: **اكتب بالعربية في أي موقع**
- Small line: *Arabizi · On-screen keyboard · Arabic layout*
- Put the real on-screen keyboard screenshot over the blank keys on the right.

---

## 4. Screenshots (1280 × 800): backgrounds + captions

Make **5**. Each one: AI background, then a real screenshot placed in the center (about 80% of the width) with rounded corners and a soft shadow, and a caption at the top.

Use the **same background prompt** for all 5 and only change the glow color position, so they look like a set:

```
A minimal presentation background, 16:10 (1280x800), soft light grey #F6F7F9 with a large,
very soft teal #0D9488 glow in the [TOP LEFT / TOP RIGHT / BOTTOM] corner at 15% opacity,
subtle fine grain, lots of empty space in the center for a product screenshot.
Flat, modern, no text, no objects, no logos.
```

| # | Real screenshot to place | Caption (top, bold) | Small line under it |
|---|---|---|---|
| 1 | Search box with the suggestion box open on `ahmed` (أحمد highlighted) | **Type ahmed → get أحمد** | Arabizi, like Yamli. Press Space to insert. |
| 2 | A sentence like `salam 3likom kifach` turned into Arabic in a comment box | **Write in Darija with Latin letters** | 3=ع · 7=ح · 9=ق · kh=خ · gh=غ |
| 3 | The on-screen keyboard open under a text box (light mode) | **A full Arabic keyboard on any site** | Click the ع bubble on any text field |
| 4 | Same keyboard in dark mode | **Looks right in light and dark** | Follows your system theme |
| 5 | The toolbar popup with عربيزي selected | **Switch modes in one click** | Alt+Shift+A · Alt+Shift+L · Alt+Shift+K |

### Making the screenshots
1. Install the extension (Load unpacked) or open `arabic-keyboard/demo.html`.
2. Use a browser window around 1280 × 800 and 100% zoom.
3. Use the demo page's search box, comment box and chat box for each scene. Don't use YouTube's page, because of the trademark rule above.
4. Take the screenshots with your system's screenshot tool (on Manjaro/KDE: **Spectacle**, `Print Screen`), crop to the area you need, then put them on the backgrounds in Canva (canvas 1280 × 800).
5. For the dark-mode screenshot, switch your system to dark mode first.

---

## 5. Store listing text (bonus)

**Short description (max 132 characters):**
> Type Arabic anywhere: write "ahmed", get أحمد. Arabizi suggestions, on-screen Arabic keyboard and Arabic layout on your keys.

**First lines of the long description:**
> No Arabic keyboard? No problem. Write Arabic the way you text, with Latin letters and numbers (salam 3likom → سلام عليكم), and pick the right word from smart suggestions. Works in YouTube search, Google, comments and chats.
