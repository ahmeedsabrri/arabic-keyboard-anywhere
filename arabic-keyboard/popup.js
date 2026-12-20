const defaults = { mode: 'off', online: true, indic: false, showBadge: true };
const ex = (pairs) => '<div class="ex">' + pairs.map(([l, a]) => `<span>${l} → <bdi>${a}</bdi></span>`).join('') + '</div>';
const HINTS = {
  off: 'Normal typing. Click the <b>ع</b> bubble on any text field to open the keyboard.',
  translit: 'Type Arabic with Latin letters, then press Space:' + ex([['ahmed', 'أحمد'], ['salam', 'سلام'], ['3arbi', 'عربي']]),
  layout: 'Your keys type Arabic letters by position:' + ex([['H', 'ا'], ['G', 'ل'], ['F', 'ب'], ['J', 'ت']]),
};
const hint = document.getElementById('hint');
const showHint = (mode) => { hint.innerHTML = HINTS[mode]; hint.classList.toggle('off', mode === 'off'); };

chrome.storage.local.get(defaults, (s) => {
  for (const id of ['online', 'indic', 'showBadge']) {
    const box = document.getElementById(id);
    box.checked = !!s[id];
    box.addEventListener('change', () => chrome.storage.local.set({ [id]: box.checked }));
  }
  for (const radio of document.querySelectorAll('input[name="mode"]')) {
    radio.checked = radio.value === s.mode;
    radio.addEventListener('change', () => { chrome.storage.local.set({ mode: radio.value }); showHint(radio.value); });
  }
  showHint(s.mode);
});
