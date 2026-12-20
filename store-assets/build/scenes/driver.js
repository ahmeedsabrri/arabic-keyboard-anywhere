// Test driver: real extension code, real suggestion lists (fetched once, stored here)
window.__SUG = {"ahmed": ["أحمد", "احمد", "حمد", "آحمد", "حميد", "اهميد"], "salam": ["سلام", "سالم", "سلم", "صلعم", "صلم", "سلآم"], "3likom": ["عليكم", "عليكوم", "علكم", "علقم", "عليقم", "٣ليكوم"], "kifach": ["كيفاش", "كيفك", "قفاش", "قفش", "كفش", "كفاك"], "dayr": ["داير", "دير", "ضير", "ذير", "ضاير", "دعير"], "bghit": ["بغيت", "بغية", "بغت", "بجهة", "بغيه", "بجهه"], "nchouf": ["نشوف", "نشووف", "نشف", "نكف", "نشؤف", "نشعف"], "video": ["فيديو", "فيدو", "فيض", "فيده", "فيضه", "فيد"], "jdida": ["جديدة", "جديدا", "جديد", "جديده", "جددا", "جدد"], "marhba": ["مرحبا", "مرحبة", "مرهبة", "مرحب", "مرهب", "مارهبا"], "chokran": ["شكرا", "شكران", "شقرا", "شوكرا", "شقران", "شوكران"], "labas": ["لباس", "لبس", "لاباس", "لعباس", "لابس", "لابأس"], "3arbi": ["عربي", "عرب", "عربى", "عارب", "عاربى", "٣اربي"], "tbarkallah": ["تباركلله", "طبرقلله", "تبرقلله", "تبركلله", "تبركالله", "تباركاللاه"], "3la": ["على", "علا", "علة", "عل", "علي", "٣لا"], "lmaghrib": ["لمغرب", "لمغريب", "لمغرعب", "لمغرئب", "لمغرعيب", "لماغريب"], "wach": ["واش", "وش", "وعاش", "وأش", "وعش", "واك"], "nta": ["نت", "نتا", "نتى", "نطة", "نط", "نته"], "mzyan": ["مزيان", "مزين", "مزيا", "مذيا", "مذين", "مذيعن"], "bzaf": ["بزاف", "بزيف", "بزف", "بظف", "بذف", "بذاف"], "lvideo": ["لفيديو", "لفيض", "لفض", "لفد", "لفظه", "لفظ"], "jdid": ["جديد", "جدد", "جديض", "جديذ", "جدض", "جديظ"], "hadi": ["هادي", "هدي", "هذي", "حادي", "حدي", "هذه"], "a7san": ["أحسن", "أحسان", "احسن", "أحصن", "أحزان", "احسان"], "extension": ["كستنس", "كستنص", "كستنث", "كستنز", "إكستنس", "يكستينسيون"], "mabrouk": ["مبروك", "مبرووك", "مبرك", "مبرق", "مبروق", "مابرووك"], "nhar": ["نهار", "نهر", "نحر", "نهير", "نحار", "نحير"], "zwin": ["زوين", "زون", "ذوين", "ذون", "ظوين", "زوعن"], "sa7bi": ["صاحبي", "صاحب", "صحبي", "سحب", "صاحبى", "ساحبي"], "ana": ["أنا", "أن", "أنى", "انا", "عن", "أناشيد"], "lyoum": ["ليوم", "ليم", "ليعم", "ليؤم", "ليعوم", "ليووم"], "fin": ["فين", "فن", "فعن", "فعين", "فئن"]};
window.fetch = async (url) => {
  const t = new URL(url).searchParams.get('text');
  return { json: async () => ['SUCCESS', [[t, window.__SUG[t] || [], [], {}]]] };
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function press(el, key, mods = {}) {
  const code = /^[a-z]$/i.test(key) ? 'Key' + key.toUpperCase() : /^[0-9]$/.test(key) ? 'Digit' + key : key === ' ' ? 'Space' : key;
  const ev = new KeyboardEvent('keydown', { key, code, bubbles: true, composed: true, cancelable: true, ...mods });
  el.dispatchEvent(ev);
  if (!ev.defaultPrevented && key.length === 1 && !mods.altKey) document.execCommand('insertText', false, key);
  el.dispatchEvent(new KeyboardEvent('keyup', { key, code, bubbles: true, composed: true, ...mods }));
  await sleep(25);
}
async function type(el, text) { for (const ch of text) await press(el, ch); await sleep(80); }
async function shortcut(el, letter) { await press(el, letter, { altKey: true, shiftKey: true }); await sleep(60); }
