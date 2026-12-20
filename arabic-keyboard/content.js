// Arabic Keyboard Anywhere — content script
// Modes (Alt+Shift+A / Alt+Shift+L, or the switch in the keyboard / popup):
//   • عربيزي (translit): type Arabic in Latin letters, e.g. "ahmed" → "أحمد", "3arbi" → "عربي"
//   • لوحة عربية (layout): your normal keys type Arabic letters by position (standard Arabic layout)
// Plus a small "ع" bubble on every text field that opens an on-screen Arabic keyboard (Alt+Shift+K).
(() => {
  'use strict';
  if (window.__arabicKeyboardLoaded) return;
  window.__arabicKeyboardLoaded = true;

  // ---------- Layout (standard Arabic 101, by physical key position) ----------
  const LATIN = {
    Backquote: '`', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5', Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0', Minus: '-', Equal: '=',
    KeyQ: 'Q', KeyW: 'W', KeyE: 'E', KeyR: 'R', KeyT: 'T', KeyY: 'Y', KeyU: 'U', KeyI: 'I', KeyO: 'O', KeyP: 'P', BracketLeft: '[', BracketRight: ']', Backslash: '\\',
    KeyA: 'A', KeyS: 'S', KeyD: 'D', KeyF: 'F', KeyG: 'G', KeyH: 'H', KeyJ: 'J', KeyK: 'K', KeyL: 'L', Semicolon: ';', Quote: "'",
    KeyZ: 'Z', KeyX: 'X', KeyC: 'C', KeyV: 'V', KeyB: 'B', KeyN: 'N', KeyM: 'M', Comma: ',', Period: '.', Slash: '/',
  };

  const AR = {
    Backquote: 'ذ', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5', Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9', Digit0: '0', Minus: '-', Equal: '=',
    KeyQ: 'ض', KeyW: 'ص', KeyE: 'ث', KeyR: 'ق', KeyT: 'ف', KeyY: 'غ', KeyU: 'ع', KeyI: 'ه', KeyO: 'خ', KeyP: 'ح', BracketLeft: 'ج', BracketRight: 'د', Backslash: '\\',
    KeyA: 'ش', KeyS: 'س', KeyD: 'ي', KeyF: 'ب', KeyG: 'ل', KeyH: 'ا', KeyJ: 'ت', KeyK: 'ن', KeyL: 'م', Semicolon: 'ك', Quote: 'ط',
    KeyZ: 'ئ', KeyX: 'ء', KeyC: 'ؤ', KeyV: 'ر', KeyB: 'لا', KeyN: 'ى', KeyM: 'ة', Comma: 'و', Period: 'ز', Slash: 'ظ',
  };

  const AR_SHIFT = {
    Backquote: 'ّ', Digit1: '!', Digit2: '@', Digit3: '#', Digit4: '$', Digit5: '%', Digit6: '^', Digit7: '&', Digit8: '*', Digit9: ')', Digit0: '(', Minus: '_', Equal: '+',
    KeyQ: 'َ', KeyW: 'ً', KeyE: 'ُ', KeyR: 'ٌ', KeyT: 'لإ', KeyY: 'إ', KeyU: '‘', KeyI: '÷', KeyO: '×', KeyP: '؛', BracketLeft: '<', BracketRight: '>', Backslash: '|',
    KeyA: 'ِ', KeyS: 'ٍ', KeyD: ']', KeyF: '[', KeyG: 'لأ', KeyH: 'أ', KeyJ: 'ـ', KeyK: '،', KeyL: '/', Semicolon: ':', Quote: '"',
    KeyZ: '~', KeyX: 'ْ', KeyC: '}', KeyV: '{', KeyB: 'لآ', KeyN: 'آ', KeyM: '’', Comma: ',', Period: '.', Slash: '؟',
  };

  const INDIC = { Digit1: '١', Digit2: '٢', Digit3: '٣', Digit4: '٤', Digit5: '٥', Digit6: '٦', Digit7: '٧', Digit8: '٨', Digit9: '٩', Digit0: '٠' };
  const INDIC_CHARS = '٠١٢٣٤٥٦٧٨٩';

  // Extra letters (Darija / Persian) and handy punctuation, not on the standard layout
  const EXTRAS = ['ڭ', 'ڤ', 'پ', 'چ', 'ژ', 'گ', 'ک', 'ی', '«', '»', '٪', '؛', '…'];

  const ICON = {
    back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1Z"/><path d="m17 9-6 6m0-6 6 6"/></svg>',
    enter: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="m9 11-4 4 4 4"/></svg>',
    shift: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 4 12h4.5v7h7v-7H20Z"/></svg>',
  };

  // Keyboard rows. "w" = relative width; "sp" = empty spacer; "act" = special key
  const ROWS = [
    [...['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'].map((c) => ({ code: c })), { act: 'back', w: 2, label: ICON.back }],
    [{ sp: true, w: 1.5 }, ...['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight'].map((c) => ({ code: c })), { code: 'Backslash', w: 1.5 }],
    [{ sp: true, w: 1.8 }, ...['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote'].map((c) => ({ code: c })), { act: 'enter', w: 2.2, label: ICON.enter }],
    [{ act: 'shift', w: 2.4, label: ICON.shift }, ...['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'].map((c) => ({ code: c })), { act: 'shift', w: 2.6, label: ICON.shift }],
    [{ act: 'indic', w: 2.4, label: '<span class="num">١٢٣</span>' }, { act: 'space', w: 9.6, label: 'العربية · Space' }, { char: '،', w: 1.5 }, { char: '؟', w: 1.5 }],
  ];

  // In layout mode these physical keys keep their normal behaviour (digits, symbols)
  const PASSTHROUGH = new Set(['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backslash']);

  const isMark = (ch) => /^\p{Mn}$/u.test(ch);
  const display = (ch) => (isMark(ch) ? '◌' + ch : ch); // show diacritics on a dotted circle

  // ---------- State ----------
  const MODES = ['off', 'translit', 'layout'];
  const state = { mode: 'off', showBadge: true, online: true, panelOpen: false, shift: false, heldShift: false, indic: false, panelPos: null };
  let activeEl = null;
  let badgeHideTimer = null;
  const hasStorage = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
  const hasRuntime = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;
  const save = (obj) => { if (hasStorage) chrome.storage.local.set(obj); };

  function charFor(code, shifted) {
    if (!shifted && state.indic && INDIC[code]) return INDIC[code];
    return (shifted ? AR_SHIFT : AR)[code];
  }
  const toDigits = (s) => (state.indic ? s.replace(/[0-9]/g, (d) => INDIC_CHARS[+d]) : s);

  // ---------- Editable detection ----------
  const TEXT_TYPES = new Set(['', 'text', 'search', 'url', 'tel', 'email']);
  function isEditable(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.disabled || el.readOnly) return false;
    if (el.tagName === 'TEXTAREA') return true;
    if (el.tagName === 'INPUT') return TEXT_TYPES.has((el.getAttribute('type') || '').toLowerCase());
    return el.isContentEditable === true;
  }

  function deepActive() {
    let a = document.activeElement;
    while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
    return a;
  }

  // ---------- Text insertion (works with React/YouTube-style inputs, keeps undo) ----------
  function ensureFocus(el) {
    if (!el || !el.isConnected) return false;
    if (deepActive() !== el) el.focus({ preventScroll: true });
    return true;
  }

  function insertText(el, text) {
    if (!ensureFocus(el)) return;
    let ok = false;
    try { ok = document.execCommand('insertText', false, text); } catch (_) { ok = false; }
    if (ok) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      try {
        const s = el.selectionStart ?? el.value.length;
        const e = el.selectionEnd ?? el.value.length;
        el.setRangeText(text, s, e, 'end');
      } catch (_) {
        el.value += text;
      }
      el.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, inputType: 'insertText', data: text }));
    }
  }

  function deleteBackward(el) {
    if (!ensureFocus(el)) return;
    let ok = false;
    try { ok = document.execCommand('delete', false); } catch (_) { ok = false; }
    if (ok) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      try {
        let s = el.selectionStart, e = el.selectionEnd;
        if (s === e && s > 0) s -= 1;
        el.setRangeText('', s, e, 'end');
      } catch (_) {
        el.value = el.value.slice(0, -1);
      }
      el.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, inputType: 'deleteContentBackward' }));
    }
  }

  function pressEnter(el) {
    if (!ensureFocus(el)) return;
    if (el.tagName === 'TEXTAREA' || el.isContentEditable) {
      let ok = false;
      try { ok = document.execCommand('insertLineBreak', false); } catch (_) { ok = false; }
      if (!ok) insertText(el, '\n');
      return;
    }
    // Single-line input (e.g. search box): fire Enter and submit its form
    const opts = { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true, composed: true };
    const notCancelled = el.dispatchEvent(new KeyboardEvent('keydown', opts));
    el.dispatchEvent(new KeyboardEvent('keypress', opts));
    el.dispatchEvent(new KeyboardEvent('keyup', opts));
    if (notCancelled && el.form) {
      try { el.form.requestSubmit(); } catch (_) { el.form.submit(); }
    }
  }

  // All insertions go through one queue, so a word waiting for its suggestion
  // never ends up after text typed later.
  let chain = Promise.resolve();
  let pending = 0;
  const enqueue = (fn) => {
    pending++;
    chain = chain.then(fn).catch(() => {}).finally(() => { pending--; });
    return chain;
  };

  // ---------- Arabizi → Arabic ----------
  // Offline fallback (used when online suggestions are off or unreachable)
  const MULTI = { kh: 'خ', gh: 'غ', ch: 'ش', sh: 'ش', th: 'ث', dh: 'ذ', ou: 'و', oo: 'و', ee: 'ي', ii: 'ي', aa: 'ا' };
  const SINGLE = {
    a: 'ا', b: 'ب', c: 'ك', d: 'د', e: '', f: 'ف', g: 'ڭ', h: 'ه', i: 'ي', j: 'ج', k: 'ك', l: 'ل', m: 'م', n: 'ن', o: 'و', p: 'ب',
    q: 'ق', r: 'ر', s: 'س', t: 'ت', u: 'و', v: 'ڤ', w: 'و', x: 'كس', y: 'ي', z: 'ز',
    S: 'ص', T: 'ط', D: 'ض', H: 'ح', Z: 'ظ',
    2: 'ء', 3: 'ع', 4: 'ذ', 5: 'خ', 6: 'ط', 7: 'ح', 8: 'ه', 9: 'ق', "'": 'ء',
  };
  function offlineTranslit(word) {
    let out = '';
    for (let i = 0; i < word.length;) {
      const two = word.slice(i, i + 2).toLowerCase();
      if (MULTI[two]) { out += i === 0 && (two === 'ou' || two === 'oo') ? 'أو' : MULTI[two]; i += 2; continue; }
      const ch = word[i];
      let r = SINGLE[ch] ?? SINGLE[ch.toLowerCase()] ?? '';
      if (i === 0) {
        const lc = ch.toLowerCase();
        if (lc === 'a' || lc === 'e') r = 'ا';
        else if (lc === 'i') r = 'إ';
        else if (lc === 'o' || lc === 'u') r = 'أو';
      }
      out += r;
      i++;
    }
    return out || word;
  }

  const cache = new Map(); // word -> Promise<string[]>

  function remoteSuggestions(word) {
    const timeout = new Promise((res) => setTimeout(() => res([]), 2500));
    let req;
    if (hasRuntime) {
      req = new Promise((res) => {
        try {
          chrome.runtime.sendMessage({ type: 'translit', text: word }, (r) => {
            void chrome.runtime.lastError;
            res(r && r.ok ? r.list : []);
          });
        } catch (_) { res([]); }
      });
    } else {
      // Demo page (no extension APIs): ask the service directly
      req = fetch('https://inputtools.google.com/request?itc=ar-t-i0-und&num=6&cp=0&cs=1&ie=utf-8&oe=utf-8&text=' + encodeURIComponent(word))
        .then((r) => r.json())
        .then((d) => (d && d[0] === 'SUCCESS' && d[1][0][1]) || [])
        .catch(() => []);
    }
    return Promise.race([req, timeout]);
  }

  function suggestions(word) {
    const key = (state.online ? 'on:' : 'off:') + word;
    if (cache.has(key)) return cache.get(key);
    const p = (state.online ? remoteSuggestions(word) : Promise.resolve([])).then((list) => {
      const out = [];
      for (const w of [...list, offlineTranslit(word)]) if (w && !out.includes(w)) out.push(w);
      if (!list.length) cache.delete(key); // retry next time if the network failed
      return out.slice(0, 6);
    });
    cache.set(key, p);
    return p;
  }

  const ARABIC_PUNCT = { ',': '،', '?': '؟', ';': '؛' };
  const tl = { buf: '', el: null, items: [], sel: 0, loaded: false, req: 0 };

  function tlReset() {
    tl.buf = ''; tl.items = []; tl.sel = 0; tl.loaded = false; tl.req++;
    hideSugg();
  }

  function tlUpdate() {
    const word = tl.buf;
    if (!word) { tlReset(); return; }
    tl.sel = 0;
    if (/^[0-9]+$/.test(word)) {
      tl.items = [toDigits(word)]; tl.loaded = true; renderSugg(); return;
    }
    tl.loaded = false;
    // While the new suggestions load, keep showing the previous ones, with the Latin word kept current
    const arabic = tl.items.length > 1 ? tl.items.slice(0, -1) : [offlineTranslit(word)];
    tl.items = [...arabic, word];
    renderSugg();
    const id = ++tl.req;
    suggestions(word).then((list) => {
      if (id !== tl.req || tl.buf !== word) return;
      tl.items = [...list, word];
      tl.loaded = true;
      renderSugg();
    });
  }

  // Write the chosen word into the field. `pick` = index chosen by the user (or null for "best").
  function tlCommit(suffix = '', pick = null, latin = false) {
    const word = tl.buf, el = tl.el;
    if (!word) return;
    const items = tl.items, loaded = tl.loaded;
    const index = pick ?? tl.sel;
    tlReset();
    enqueue(async () => {
      let text;
      if (/^[0-9]+$/.test(word)) text = toDigits(word);
      else if (latin || (index === items.length - 1 && items.length > 1)) text = word; // "keep English"
      else if (loaded || index > 0) text = items[index] ?? word;
      else text = (await suggestions(word))[0] || offlineTranslit(word);
      insertText(el, text + suffix);
    });
  }

  // Used when the user clicks somewhere else: focus is about to move, so write now.
  function tlCommitNow() {
    if (!tl.buf) return;
    const word = tl.buf;
    let text = /^[0-9]+$/.test(word) ? toDigits(word) : tl.loaded ? tl.items[tl.sel] : offlineTranslit(word);
    const el = tl.el;
    tlReset();
    insertText(el, text || word);
  }

  // ---------- UI ----------
  const host = document.createElement('div');
  host.id = 'arabic-keyboard-anywhere';
  host.style.cssText = 'all: initial; position: fixed; top: 0; left: 0; width: 0; height: 0; z-index: 2147483647;';
  const root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `
  <style>
    :host { all: initial; }
    * { box-sizing: border-box; margin: 0; font-family: system-ui, -apple-system, "Segoe UI", "Noto Sans Arabic", Tahoma, sans-serif; -webkit-font-smoothing: antialiased; }
    button { font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
    .ar, .w, .chip { font-family: "Noto Sans Arabic", "Segoe UI", Tahoma, system-ui, sans-serif; }

    /* ---------- theme (light by default, dark follows the system) ---------- */
    .wrap {
      --surface: #ffffff; --tray: #eef0f3; --key: #ffffff; --fn: #dde1e7; --fn-hover: #d3d8df;
      --line: #e3e6eb; --text: #111827; --muted: #6b7280; --faint: #9ca3af;
      --accent: #0d9488; --accent-strong: #0f766e; --accent-weak: #e3f4f1;
      --shadow-lg: 0 12px 32px rgba(17,24,39,.14), 0 2px 6px rgba(17,24,39,.06);
      --shadow-key: 0 1px 0 rgba(17,24,39,.16);
      color: var(--text);
    }
    @media (prefers-color-scheme: dark) {
      .wrap {
        --surface: #1f2228; --tray: #16181c; --key: #2c3038; --fn: #23262c; --fn-hover: #2b2f36;
        --line: #2e323a; --text: #eceef1; --muted: #9aa1ac; --faint: #6b7280;
        --accent: #2dd4bf; --accent-strong: #5eead4; --accent-weak: rgba(45,212,191,.14);
        --shadow-lg: 0 16px 40px rgba(0,0,0,.5), 0 2px 6px rgba(0,0,0,.3);
        --shadow-key: 0 1px 0 rgba(0,0,0,.55);
      }
    }

    /* ---------- ع bubble ---------- */
    .badge {
      position: fixed; width: 26px; height: 26px; border-radius: 50%; padding: 0;
      border: 1px solid var(--line); background: var(--surface); color: var(--muted);
      font-size: 14px; font-weight: 600; line-height: 24px; text-align: center; cursor: pointer;
      box-shadow: 0 2px 8px rgba(17,24,39,.14);
      opacity: 0; transform: scale(.7); pointer-events: none;
      transition: opacity .15s, transform .15s, background .15s, color .15s, border-color .15s;
    }
    .badge.show { opacity: 1; transform: none; pointer-events: auto; }
    .badge:hover { color: var(--accent); border-color: var(--accent); }
    .badge.on { background: var(--accent); border-color: var(--accent); color: #fff; }
    .tip {
      position: absolute; right: calc(100% + 8px); top: 50%; transform: translateY(-50%); white-space: nowrap;
      background: #111827; color: #fff; font-size: 12px; font-weight: 500; line-height: 1.4;
      padding: 4px 8px; border-radius: 6px; opacity: 0; pointer-events: none; transition: opacity .12s;
    }
    .badge:hover .tip { opacity: 1; }

    /* ---------- toast ---------- */
    .toast {
      position: fixed; display: flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 10px;
      background: #111827; color: #fff; font-size: 13px; font-weight: 500; white-space: nowrap;
      box-shadow: var(--shadow-lg); pointer-events: none;
      opacity: 0; transform: translateY(-4px); transition: opacity .18s, transform .18s;
    }
    .toast.show { opacity: 1; transform: none; }
    .toast .dot { width: 8px; height: 8px; border-radius: 50%; background: #9ca3af; flex: none; }
    .toast.on .dot { background: #2dd4bf; box-shadow: 0 0 0 3px rgba(45,212,191,.25); }

    /* ---------- Arabizi suggestions ---------- */
    .sugg {
      position: fixed; min-width: 190px; max-width: 300px; background: var(--surface);
      border: 1px solid var(--line); border-radius: 12px; box-shadow: var(--shadow-lg); overflow: hidden;
      opacity: 0; transform: translateY(-3px); pointer-events: none; transition: opacity .1s, transform .1s;
    }
    .sugg.show { opacity: 1; transform: none; pointer-events: auto; }
    .sg-head { display: flex; align-items: center; gap: 6px; padding: 7px 12px 6px; font-size: 12px; color: var(--muted); border-bottom: 1px solid var(--line); }
    .sg-latin { flex: 1; direction: ltr; font-weight: 500; }
    .sg-latin::after { content: ""; display: inline-block; width: 1.5px; height: 13px; margin-left: 1px; vertical-align: -2px; background: var(--accent); animation: blink 1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    .sg-spin { width: 10px; height: 10px; border-radius: 50%; border: 1.5px solid var(--line); border-top-color: var(--accent); animation: spin .7s linear infinite; visibility: hidden; }
    .sugg.loading .sg-spin { visibility: visible; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .sg-list { padding: 4px; }
    .sg-item {
      display: flex; align-items: center; gap: 10px; width: 100%; border: 0; background: none; cursor: pointer;
      padding: 3px 10px; border-radius: 8px; direction: rtl; text-align: right; color: var(--text);
    }
    .sg-item .w { flex: 1; font-size: 19px; line-height: 1.65; }
    .sg-item .n { font-size: 11px; color: var(--faint); width: 12px; direction: ltr; font-variant-numeric: tabular-nums; }
    .sg-item:hover { background: var(--tray); }
    .sg-item.sel { background: var(--accent-weak); color: var(--accent-strong); }
    .sg-item.sel .n { color: var(--accent); }
    .sg-item.latin { direction: ltr; text-align: left; }
    .sg-item.latin .w { font-family: inherit; font-size: 13px; line-height: 2.2; color: var(--muted); }
    .sg-item.latin.sel .w { color: var(--accent-strong); }
    .lat-note { font-size: 11px; color: var(--faint); }
    .sg-foot { display: flex; gap: 12px; justify-content: center; padding: 6px 10px; font-size: 11px; color: var(--faint); background: var(--tray); direction: ltr; }
    .sg-foot kbd { font: inherit; font-weight: 600; color: var(--muted); }

    /* ---------- keyboard panel ---------- */
    .panel {
      position: fixed; width: 720px; max-width: calc(100vw - 16px);
      background: var(--tray); border: 1px solid var(--line); border-radius: 16px;
      padding: 8px 8px 10px; box-shadow: var(--shadow-lg); user-select: none;
      visibility: hidden; opacity: 0; transform: translateY(12px);
      transition: opacity .18s ease, transform .22s cubic-bezier(.2,.8,.2,1), visibility 0s linear .22s;
    }
    .panel.open { visibility: visible; opacity: 1; transform: none; transition: opacity .18s ease, transform .22s cubic-bezier(.2,.8,.2,1); }

    .head { display: flex; align-items: center; gap: 10px; padding: 2px 2px 8px 6px; cursor: grab; }
    .head:active { cursor: grabbing; }
    .brand { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; font-size: 13px; font-weight: 600; white-space: nowrap; }
    .mark { width: 22px; height: 22px; border-radius: 6px; background: var(--accent); color: #fff; display: grid; place-items: center; font-size: 13px; font-weight: 700; }
    .brand .sub { color: var(--faint); font-weight: 500; font-size: 12px; }

    .seg { display: flex; padding: 2px; gap: 2px; border-radius: 9px; background: var(--fn); }
    .seg button {
      border: 0; background: none; border-radius: 7px; padding: 5px 12px; cursor: pointer; white-space: nowrap;
      font-size: 12.5px; font-weight: 600; color: var(--muted); transition: background .15s, color .15s, box-shadow .15s;
    }
    .seg button:hover { color: var(--text); }
    .seg button.on { background: var(--key); color: var(--text); box-shadow: 0 1px 2px rgba(17,24,39,.14); }
    .seg button.on::before { content: ""; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--accent); margin-inline-end: 6px; vertical-align: 1px; }
    .seg button[data-mode="off"].on::before { background: var(--faint); }

    .icon-btn { width: 28px; height: 28px; border-radius: 7px; border: 0; background: none; color: var(--muted); cursor: pointer; display: grid; place-items: center; flex: none; }
    .icon-btn:hover { background: var(--fn); color: var(--text); }

    .extras { display: flex; gap: 2px; margin: 0 0 6px; }
    .chip {
      flex: 1 1 0; min-width: 0; height: 32px; border: 0; border-radius: 8px; background: none; cursor: pointer;
      font-size: 17px; color: var(--text); transition: background .1s;
    }
    .chip:hover { background: var(--fn); }
    .chip:active { background: var(--accent-weak); color: var(--accent-strong); }

    .rows { display: flex; flex-direction: column; gap: 6px; }
    .row { display: flex; gap: 5px; }
    .sp { flex-basis: 0; }
    .key {
      flex-basis: 0; min-width: 0; height: 46px; border: 0; border-radius: 8px; padding: 0; cursor: pointer;
      position: relative; background: var(--key); color: var(--text); box-shadow: var(--shadow-key);
      transition: background .1s, transform .06s;
    }
    .key:hover { background: color-mix(in srgb, var(--key) 90%, var(--accent)); }
    .key:active, .key.flash { transform: scale(.95); background: var(--accent-weak); color: var(--accent-strong); }
    .key .ar { display: block; font-size: 20px; line-height: 46px; text-align: center; }
    .key .lat { position: absolute; top: 3px; left: 6px; font-size: 9.5px; font-weight: 600; color: var(--faint); }
    .key.fn { background: var(--fn); }
    .key.fn:hover { background: var(--fn-hover); }
    .key.fn .ar { display: flex; align-items: center; justify-content: center; height: 100%; line-height: 1; font-family: inherit; font-size: 13px; font-weight: 600; color: var(--muted); }
    .key.fn .ar .num { font-family: "Noto Sans Arabic", Tahoma, sans-serif; font-size: 15px; }
    .key.on { background: var(--accent); }
    .key.on .ar { color: #fff; }
    .key.space { background: var(--key); }
    .key.space .ar { font-size: 12px; font-weight: 500; color: var(--faint); }

    @media (max-width: 640px) {
      .key { height: 42px; } .key .ar { font-size: 18px; line-height: 42px; }
      .key .lat, .brand .sub, .brand .name { display: none; }
    }
  </style>
  <div class="wrap">
    <button class="badge" aria-label="Arabic keyboard">ع<span class="tip"></span></button>
    <div class="toast"><span class="dot"></span><span class="msg"></span></div>
    <div class="panel" dir="ltr">
      <div class="head">
        <div class="brand"><span class="mark">ع</span><span class="name">كيبورد عربي</span><span class="sub">Arabic keyboard</span></div>
        <div class="seg">
          <button data-mode="off" title="Normal typing">Off</button>
          <button data-mode="translit" title="ahmed → أحمد  ·  Alt+Shift+A">عربيزي</button>
          <button data-mode="layout" title="Arabic letters on your keys  ·  Alt+Shift+L">لوحة عربية</button>
        </div>
        <button class="icon-btn close" title="Close  ·  Alt+Shift+K"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <div class="extras"></div>
      <div class="rows"></div>
    </div>
    <div class="sugg">
      <div class="sg-head"><span class="sg-latin"></span><span class="sg-spin"></span></div>
      <div class="sg-list"></div>
      <div class="sg-foot"><span><kbd>Space</kbd> insert</span><span><kbd>↑↓</kbd> choose</span><span><kbd>Esc</kbd> keep English</span></div>
    </div>
  </div>`;

  const $ = (s) => root.querySelector(s);
  const wrap = $('.wrap');
  const badge = $('.badge');
  const toast = $('.toast');
  const panel = $('.panel');
  const sugg = $('.sugg');
  const sgLatin = $('.sg-latin');
  const sgList = $('.sg-list');
  const rowsEl = $('.rows');
  const extrasEl = $('.extras');
  const segBtns = [...root.querySelectorAll('.seg button')];
  const keyEls = {};
  const fnEls = { shift: [], indic: [] };

  // Build keyboard
  for (const spec of ROWS) {
    const row = document.createElement('div');
    row.className = 'row';
    for (const k of spec) {
      const w = k.w || 1;
      if (k.sp) {
        const s = document.createElement('div');
        s.className = 'sp';
        s.style.flexGrow = w;
        row.appendChild(s);
        continue;
      }
      const b = document.createElement('button');
      b.className = 'key';
      b.style.flexGrow = w;
      if (k.code) {
        b.dataset.code = k.code;
        b.innerHTML = '<span class="lat"></span><span class="ar"></span>';
        keyEls[k.code] = b;
      } else if (k.char) {
        b.dataset.char = k.char;
        b.innerHTML = `<span class="ar">${k.char}</span>`;
      } else {
        b.classList.add('fn');
        if (k.act === 'space') b.classList.add('space');
        b.dataset.act = k.act;
        b.innerHTML = `<span class="ar">${k.label}${k.sub ? `<small>${k.sub}</small>` : ''}</span>`;
        if (fnEls[k.act]) fnEls[k.act].push(b);
      }
      row.appendChild(b);
    }
    rowsEl.appendChild(row);
  }
  for (const ch of EXTRAS) {
    const b = document.createElement('button');
    b.className = 'chip';
    b.dataset.char = ch;
    b.textContent = ch;
    extrasEl.appendChild(b);
  }

  // Show the user's real key labels (AZERTY etc.) when the browser can tell us
  const latinLabels = { ...LATIN };
  if (navigator.keyboard && navigator.keyboard.getLayoutMap) {
    navigator.keyboard.getLayoutMap().then((map) => {
      for (const code of Object.keys(latinLabels)) {
        const v = map.get(code);
        if (v) latinLabels[code] = v.toUpperCase();
      }
      renderKeys();
    }).catch(() => {});
  }

  function renderKeys() {
    for (const [code, el] of Object.entries(keyEls)) {
      el.querySelector('.lat').textContent = latinLabels[code] || '';
      el.querySelector('.ar').textContent = display(charFor(code, state.shift));
    }
    fnEls.shift.forEach((b) => b.classList.toggle('on', state.shift));
    fnEls.indic.forEach((b) => b.classList.toggle('on', state.indic));
  }

  const TIPS = {
    off: 'كيبورد عربي · Alt+Shift+K',
    translit: 'عربيزي ON · ahmed → أحمد',
    layout: 'Arabic layout ON',
  };
  function renderMode() {
    badge.classList.toggle('on', state.mode !== 'off');
    badge.querySelector('.tip').textContent = TIPS[state.mode];
    segBtns.forEach((b) => b.classList.toggle('on', b.dataset.mode === state.mode));
  }

  // Keep focus in the page's text field when clicking our UI
  root.addEventListener('mousedown', (e) => e.preventDefault());

  // ---------- Caret position (to place the suggestion box) ----------
  const MIRROR_PROPS = ['boxSizing', 'width', 'height', 'overflowX', 'overflowY', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
    'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fontStyle', 'fontVariant', 'fontWeight', 'fontStretch', 'fontSize', 'lineHeight',
    'fontFamily', 'textAlign', 'textTransform', 'textIndent', 'letterSpacing', 'wordSpacing', 'direction', 'tabSize'];

  function caretRect(el) {
    const box = el.getBoundingClientRect();
    try {
      if (el.isContentEditable) {
        const s = el.ownerDocument.getSelection();
        if (s && s.rangeCount) {
          const r = s.getRangeAt(0).cloneRange();
          r.collapse(true);
          const rect = r.getClientRects()[0];
          if (rect) return { left: rect.left, top: rect.top, bottom: rect.bottom };
        }
        return { left: box.left, top: box.top, bottom: box.bottom };
      }
      const cs = getComputedStyle(el);
      const div = document.createElement('div');
      for (const p of MIRROR_PROPS) div.style[p] = cs[p];
      Object.assign(div.style, {
        position: 'fixed', visibility: 'hidden', top: '0', left: '0', overflow: 'hidden',
        whiteSpace: el.tagName === 'INPUT' ? 'pre' : 'pre-wrap', overflowWrap: 'break-word',
      });
      const pos = el.selectionStart ?? el.value.length;
      div.textContent = el.value.slice(0, pos);
      const mark = document.createElement('span');
      mark.textContent = '​';
      div.appendChild(mark);
      wrap.appendChild(div);
      const dr = div.getBoundingClientRect(), mr = mark.getBoundingClientRect();
      div.remove();
      const x = Math.min(Math.max(box.left + (mr.left - dr.left) - el.scrollLeft, box.left), box.right);
      if (el.tagName === 'INPUT') return { left: x, top: box.top, bottom: box.bottom };
      const y = box.top + (mr.top - dr.top) - el.scrollTop;
      return { left: x, top: y, bottom: y + mr.height };
    } catch (_) {
      return { left: box.left, top: box.top, bottom: box.bottom };
    }
  }

  // ---------- Suggestion box ----------
  function renderSugg() {
    if (!tl.buf || !tl.el) { hideSugg(); return; }
    sgLatin.textContent = tl.buf;
    sugg.classList.toggle('loading', !tl.loaded);
    sgList.textContent = '';
    tl.items.forEach((w, i) => {
      const b = document.createElement('button');
      const isLatin = i === tl.items.length - 1 && w === tl.buf && tl.items.length > 1;
      b.className = 'sg-item' + (i === tl.sel ? ' sel' : '') + (isLatin ? ' latin' : '');
      b.dataset.i = i;
      b.innerHTML = `<span class="n">${i + 1}</span><span class="w"></span>${isLatin ? '<span class="lat-note">keep as typed</span>' : ''}`;
      b.querySelector('.w').textContent = w;
      sgList.appendChild(b);
    });
    // position under the caret, or above if there is no room
    const c = caretRect(tl.el);
    sugg.classList.add('show');
    const w = sugg.offsetWidth, h = sugg.offsetHeight;
    let top = c.bottom + 6;
    if (top + h > innerHeight - 4) top = Math.max(4, c.top - h - 6);
    const left = Math.min(Math.max(c.left - 12, 4), innerWidth - w - 4);
    sugg.style.top = top + 'px';
    sugg.style.left = left + 'px';
  }
  function hideSugg() { sugg.classList.remove('show'); }

  sgList.addEventListener('click', (e) => {
    const b = e.target.closest('.sg-item');
    if (!b) return;
    tlCommit('', +b.dataset.i);
  });

  // ---------- Bubble ----------
  function positionBadge() {
    if (!activeEl || !activeEl.isConnected || !state.showBadge) { badge.classList.remove('show'); return; }
    const r = activeEl.getBoundingClientRect();
    if (r.width < 30 || r.height < 12 || r.bottom < 0 || r.top > innerHeight) { badge.classList.remove('show'); return; }
    let left = r.right - 16;
    let top = r.top - 14;
    left = Math.min(Math.max(left, 2), innerWidth - 32);
    top = Math.min(Math.max(top, 2), innerHeight - 32);
    badge.style.left = left + 'px';
    badge.style.top = top + 'px';
    badge.classList.add('show');
  }

  badge.addEventListener('click', () => togglePanel());

  let toastTimer = null;
  function showToast(msg, on) {
    toast.querySelector('.msg').textContent = msg;
    toast.classList.toggle('on', !!on);
    const r = activeEl && activeEl.isConnected ? activeEl.getBoundingClientRect() : null;
    const top = r ? Math.min(r.bottom + 10, innerHeight - 46) : 20;
    const left = r ? Math.min(Math.max(r.left, 8), innerWidth - 280) : 20;
    toast.style.top = top + 'px';
    toast.style.left = left + 'px';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1700);
  }

  // ---------- Panel ----------
  function placePanel() {
    const w = panel.offsetWidth, h = panel.offsetHeight;
    let left, top;
    if (state.panelPos) {
      ({ left, top } = state.panelPos);
    } else {
      left = (innerWidth - w) / 2;
      top = innerHeight - h - 18;
    }
    left = Math.min(Math.max(left, 4), Math.max(4, innerWidth - w - 4));
    top = Math.min(Math.max(top, 4), Math.max(4, innerHeight - h - 4));
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  }

  function togglePanel(force) {
    state.panelOpen = typeof force === 'boolean' ? force : !state.panelOpen;
    if (state.panelOpen) { renderKeys(); placePanel(); }
    panel.classList.toggle('open', state.panelOpen);
    if (activeEl) ensureFocus(activeEl);
  }

  const MODE_MSG = {
    off: ['Arabic typing OFF · إيقاف', false],
    translit: ['عربيزي ON · ahmed → أحمد', true],
    layout: ['لوحة عربية ON · Arabic layout', true],
  };
  function setMode(mode, announce = true) {
    if (!MODES.includes(mode)) mode = 'off';
    if (tl.buf) tlCommit('');
    state.mode = mode;
    renderMode();
    save({ mode });
    if (announce) showToast(...MODE_MSG[mode]);
  }

  $('.close').addEventListener('click', () => togglePanel(false));
  segBtns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));

  // Drag the panel by its header
  const head = $('.head');
  head.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    const r = panel.getBoundingClientRect();
    const dx = e.clientX - r.left, dy = e.clientY - r.top;
    head.setPointerCapture(e.pointerId);
    const move = (ev) => {
      state.panelPos = { left: ev.clientX - dx, top: ev.clientY - dy };
      placePanel();
    };
    const up = () => {
      head.removeEventListener('pointermove', move);
      head.removeEventListener('pointerup', up);
      save({ panelPos: state.panelPos });
    };
    head.addEventListener('pointermove', move);
    head.addEventListener('pointerup', up);
  });

  // Key clicks
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('button.key, button.chip');
    if (!b) return;
    if (b.dataset.act === 'shift') { state.shift = !state.shift; renderKeys(); return; }
    if (b.dataset.act === 'indic') { state.indic = !state.indic; save({ indic: state.indic }); renderKeys(); return; }
    const target = activeEl;
    if (!target || !target.isConnected) { showToast('اضغط على خانة الكتابة أولاً · Click a text field first'); return; }
    if (tl.buf) tlCommit('');
    if (b.dataset.code) {
      const ch = charFor(b.dataset.code, state.shift);
      enqueue(() => insertText(target, ch));
      if (state.shift && !state.heldShift) { state.shift = false; renderKeys(); }
    } else if (b.dataset.char) {
      const ch = b.dataset.char;
      enqueue(() => insertText(target, ch));
    } else if (b.dataset.act === 'space') {
      enqueue(() => insertText(target, ' '));
    } else if (b.dataset.act === 'back') {
      enqueue(() => deleteBackward(target));
    } else if (b.dataset.act === 'enter') {
      enqueue(() => pressEnter(target));
    }
  });

  function flashKey(code) {
    const el = keyEls[code];
    if (!el || !state.panelOpen) return;
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 130);
  }

  // ---------- Focus tracking ----------
  document.addEventListener('focusin', (e) => {
    const t = e.composedPath()[0];
    if (isEditable(t)) {
      clearTimeout(badgeHideTimer);
      if (tl.buf && t !== tl.el) tlReset();
      activeEl = t;
      positionBadge();
    }
  }, true);

  document.addEventListener('focusout', () => {
    clearTimeout(badgeHideTimer);
    badgeHideTimer = setTimeout(() => {
      if (!isEditable(deepActive())) { badge.classList.remove('show'); if (tl.buf) tlReset(); }
    }, 200);
  }, true);

  // Clicking elsewhere on the page while a word is being typed: write it first
  document.addEventListener('mousedown', (e) => {
    if (!tl.buf) return;
    if (e.composedPath().includes(host)) return;
    tlCommitNow();
  }, true);

  let rafPending = false;
  const reposition = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      if (badge.classList.contains('show')) positionBadge();
      if (state.panelOpen) placePanel();
      if (tl.buf) renderSugg();
    });
  };
  window.addEventListener('scroll', reposition, true);
  window.addEventListener('resize', reposition);

  // ---------- Physical keyboard ----------
  const MODIFIERS = new Set(['Shift', 'Control', 'Alt', 'Meta', 'AltGraph', 'CapsLock', 'OS', 'Fn']);

  function handleTranslitKey(e, t) {
    const k = e.key;
    if (MODIFIERS.has(k)) return;
    if (tl.buf && t !== tl.el) tlReset();

    // Letters, apostrophe and Arabizi digits (3=ع, 7=ح, 9=ق …) build the word
    if (/^[a-zA-Z0-9]$/.test(k) || (k === "'" && tl.buf)) {
      e.preventDefault(); e.stopPropagation();
      tl.el = t; activeEl = t;
      tl.buf += k;
      tlUpdate();
      return;
    }

    if (!tl.buf) {
      // Arabic punctuation between words
      if (ARABIC_PUNCT[k]) { e.preventDefault(); e.stopPropagation(); enqueue(() => insertText(t, ARABIC_PUNCT[k])); return; }
      // A word is still waiting for its suggestion: queue this key behind it so the order stays right
      if (pending > 0) {
        let act = null;
        if (k.length === 1) act = () => insertText(t, k);
        else if (k === 'Enter') act = () => pressEnter(t);
        else if (k === 'Backspace') act = () => deleteBackward(t);
        if (act) { e.preventDefault(); e.stopPropagation(); enqueue(act); }
      }
      return;
    }

    // A word is being typed
    switch (k) {
      case 'Backspace':
        e.preventDefault(); e.stopPropagation();
        tl.buf = tl.buf.slice(0, -1);
        tlUpdate();
        return;
      case 'Escape':
        e.preventDefault(); e.stopPropagation();
        tlCommit('', null, true); // keep what was typed in Latin
        return;
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault(); e.stopPropagation();
        if (tl.items.length) {
          tl.sel = (tl.sel + (k === 'ArrowDown' ? 1 : -1) + tl.items.length) % tl.items.length;
          renderSugg();
        }
        return;
      case ' ':
        e.preventDefault(); e.stopPropagation();
        tlCommit(' ');
        return;
      case 'Enter':
      case 'Tab':
        e.preventDefault(); e.stopPropagation();
        tlCommit('');
        return;
    }
    e.preventDefault(); e.stopPropagation();
    tlCommit(k.length === 1 ? (ARABIC_PUNCT[k] || k) : '');
  }

  window.addEventListener('keydown', (e) => {
    // Shortcuts
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey) {
      if (e.code === 'KeyA') { e.preventDefault(); e.stopPropagation(); setMode(state.mode === 'translit' ? 'off' : 'translit'); return; }
      if (e.code === 'KeyL') { e.preventDefault(); e.stopPropagation(); setMode(state.mode === 'layout' ? 'off' : 'layout'); return; }
      if (e.code === 'KeyK') { e.preventDefault(); e.stopPropagation(); togglePanel(); return; }
    }

    if (e.key === 'Shift' && state.panelOpen && !state.shift) { state.shift = true; state.heldShift = true; renderKeys(); }

    if (state.mode === 'off' || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.composedPath()[0];
    if (!isEditable(t)) return;

    if (state.mode === 'translit') { handleTranslitKey(e, t); return; }

    // Layout mode
    let ch;
    if (state.indic && !e.shiftKey && INDIC[e.code]) ch = INDIC[e.code];
    else if (PASSTHROUGH.has(e.code)) return;
    else ch = (e.shiftKey ? AR_SHIFT : AR)[e.code];
    if (!ch) return;
    e.preventDefault();
    e.stopPropagation();
    activeEl = t;
    insertText(t, ch);
    flashKey(e.code);
  }, true);

  window.addEventListener('keyup', (e) => {
    if (e.key === 'Shift' && state.heldShift) { state.heldShift = false; state.shift = false; renderKeys(); }
  }, true);

  // ---------- Settings ----------
  function applySettings(s) {
    if ('mode' in s) state.mode = MODES.includes(s.mode) ? s.mode : 'off';
    if ('showBadge' in s) state.showBadge = s.showBadge !== false;
    if ('online' in s) state.online = s.online !== false;
    if ('indic' in s) state.indic = !!s.indic;
    if ('panelPos' in s && s.panelPos) state.panelPos = s.panelPos;
    renderMode();
    renderKeys();
    positionBadge();
  }

  if (hasStorage) {
    chrome.storage.local.get({ mode: 'off', showBadge: true, online: true, indic: false, panelPos: null }, applySettings);
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      const s = {};
      for (const [k, v] of Object.entries(changes)) s[k] = v.newValue;
      applySettings(s);
    });
  }

  renderKeys();
  renderMode();
  (document.documentElement || document.body).appendChild(host);

  // A field may already be focused when we load
  const pre = deepActive();
  if (isEditable(pre)) { activeEl = pre; positionBadge(); }
})();
