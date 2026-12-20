// Fetches Arabizi → Arabic suggestions (e.g. "ahmed" → "أحمد") for the content script.
// Only the single word being typed is sent, and only while "عربيزي" mode is on with online suggestions enabled.
const ENDPOINT = 'https://inputtools.google.com/request?itc=ar-t-i0-und&num=6&cp=0&cs=1&ie=utf-8&oe=utf-8&text=';

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (!msg || msg.type !== 'translit' || typeof msg.text !== 'string' || msg.text.length > 40) return;
  fetch(ENDPOINT + encodeURIComponent(msg.text))
    .then((r) => r.json())
    .then((d) => {
      const list = (d && d[0] === 'SUCCESS' && d[1] && d[1][0] && d[1][0][1]) || [];
      sendResponse({ ok: true, list });
    })
    .catch(() => sendResponse({ ok: false, list: [] }));
  return true; // keep the channel open for the async answer
});
