(function(){var o=document.getElementById('ohb-css');if(o)o.remove();var s=document.createElement('style');s.id='ohb-css';s.textContent="/* \u05e4\u05d0\u05e0\u05dc \"\u05ea\u05d5\u05e8 \u05d7\u05d3\u05e9\" \u2014 \u05e2\u05d9\u05e6\u05d5\u05d1 \u05d1\u05dc\u05d1\u05d3, \u05e2\u05dc \u05d4\u05e9\u05d3\u05d5\u05ea \u05d4\u05de\u05e7\u05d5\u05e8\u05d9\u05d9\u05dd \u05e9\u05dc \u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 */\n[data-ohb=host]:has(> [data-ohb-ready]) { width: 360px !important; min-width: 360px !important; max-width: 360px !important; flex: 0 0 360px !important; overflow: hidden !important; }\n[data-ohb-ready] { width: 360px !important; height: 100%; display: flex !important; flex-direction: column; background: #fff; color: #1b2a3a; font-family: Arial, sans-serif; direction: rtl; }\n[data-ohb-ready] *, [data-ohb-ready] *::before { box-sizing: border-box; }\n[data-ohb-ready] [data-ohb=hd] { background: #1d4f8c !important; color: #fff !important; height: 48px !important; min-height: 48px; padding: 0 16px !important; margin: 0 !important; display: flex !important; align-items: center; justify-content: space-between; font-size: 0 !important; border: 0 !important; }\n[data-ohb-ready] [data-ohb=hd]::before { content: '\u05ea\u05d5\u05e8 \u05d7\u05d3\u05e9'; font: bold 17px Arial, sans-serif; }\n[data-ohb=x] { width: 32px; height: 32px; border: 0; border-radius: 6px; background: #2c63a6; color: #fff; font: 18px Arial, sans-serif; cursor: pointer; }\n[data-ohb=x]:hover { background: #3a75bd; }\n[data-ohb-ready] [data-ohb=main] { flex: 1 1 0; min-height: 0; height: auto !important; width: 100% !important; display: flex !important; flex-direction: column; }\n[data-ohb-ready] [data-ohb=bd] { flex: 1 1 0; min-height: 0; height: auto !important; width: 100% !important; overflow: hidden auto !important; padding: 14px 16px !important; margin: 0 !important; display: block !important; }\n[data-ohb-ready] [data-ohb=sec] { display: grid !important; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 12px 8px !important; align-items: start; width: 100% !important; height: auto !important; margin: 0 !important; padding: 0 !important; }\n[data-ohb-ready] [data-ohb=contents] { display: contents !important; }\n[data-ohb-ready] [data-ohb=sec] > *, [data-ohb-ready] [data-ohb=contents] > * { grid-column: 1 / -1; width: auto !important; min-width: 0 !important; max-width: 100% !important; margin: 0 !important; order: 30; }\n[data-ohb-ready] [data-ohb=contents] > *:empty, [data-ohb-ready] [data-ohb=title] { display: none !important; }\n[data-ohb-ready] [data-ohb=sec] > hr { margin: 14px 0 2px !important; border-color: #dfe5ec !important; order: 0 !important; }\n[data-ohb-ready] [data-ohb=more] { display: none !important; }\n[data-ohb-ready][data-ohb-more] [data-ohb=more] { display: block !important; order: 60 !important; }\n/* \u05db\u05d5\u05ea\u05e8\u05d5\u05ea \u05de\u05e2\u05dc \u05d4\u05e9\u05d3\u05d5\u05ea */\n[data-ohb-ready] :is([data-ohb=first],[data-ohb=last],[data-ohb=phone],[data-ohb=date],[data-ohb=time],[data-ohb=dur],[data-ohb=type],[data-ohb=idg],[data-ohb=more][data-ohb-l])::before { display: block; font: bold 13px/16px Arial, sans-serif; color: #43566b; margin-bottom: 5px; text-align: right; content: var(--ohb-l, ''); }\n[data-ohb-ready] [data-ohb-l] { --ohb-l: attr(data-ohb-l); }\n[data-ohb-ready] [data-ohb=first] { --ohb-l: '\u05e9\u05dd \u05e4\u05e8\u05d8\u05d9 *'; }\n[data-ohb-ready] [data-ohb=last] { --ohb-l: '\u05e9\u05dd \u05de\u05e9\u05e4\u05d7\u05d4'; }\n[data-ohb-ready] [data-ohb=phone] { --ohb-l: '\u05d8\u05dc\u05e4\u05d5\u05df'; }\n[data-ohb-ready] [data-ohb=date] { --ohb-l: '\u05ea\u05d0\u05e8\u05d9\u05da'; }\n[data-ohb-ready] [data-ohb=time] { --ohb-l: '\u05e9\u05e2\u05d4'; }\n[data-ohb-ready] [data-ohb=dur] { --ohb-l: '\u05de\u05e9\u05da \u05d1\u05d3\u05e7\u05d5\u05ea'; }\n[data-ohb-ready] [data-ohb=type] { --ohb-l: '\u05e1\u05d5\u05d2 \u05ea\u05d5\u05e8'; }\n[data-ohb-ready] :is([data-ohb=phone],[data-ohb=more],[data-ohb=idg]) label, [data-ohb-ready] :is([data-ohb=first],[data-ohb=last],[data-ohb=more]) [id$=\"-placeholder\"], [data-ohb-ready] legend { display: none !important; }\n[data-ohb-ready] :is([data-ohb=first],[data-ohb=last],[data-ohb=more][data-ohb-l]) *::before, [data-ohb-ready] :is([data-ohb=first],[data-ohb=last],[data-ohb=more][data-ohb-l]) *::after { content: none !important; }\n[data-ohb-ready] [data-ohb=idg] input::placeholder { opacity: 1 !important; color: #6b7b8c !important; }\n[data-ohb-ready] fieldset { top: 0 !important; }\n[data-ohb-ready] :is([data-ohb=first],[data-ohb=last],[data-ohb=date],[data-ohb=time],[data-ohb=dur],[data-ohb=type]) { grid-column: auto !important; height: auto !important; }\n[data-ohb-ready] :is([data-ohb=phone],[data-ohb=idg],[data-ohb=more]) { height: auto !important; }\n[data-ohb-ready] :is([data-ohb=first],[data-ohb=last],[data-ohb=phone],[data-ohb=date],[data-ohb=time],[data-ohb=more]) > * { width: 100% !important; max-width: 100% !important; }\n[data-ohb-ready] :is(.MuiInputBase-root, [class*=\"-control\"]):not(:has([aria-invalid=true])) fieldset { border-color: #9fb0c3 !important; }\n[data-ohb-ready] .MuiInputBase-root:not(.MuiInputBase-multiline) { height: 38px !important; border-radius: 6px !important; }\n[data-ohb-ready] fieldset { border-radius: 6px !important; }\n[data-ohb-ready] :is([data-ohb=first],[data-ohb=last],[data-ohb=more]) [class*=\"-control\"] { min-height: 38px !important; border-radius: 6px !important; border-color: #9fb0c3 !important; }\n[data-ohb-ready] .MuiInputBase-root:not(.MuiInputBase-multiline) input { height: 38px !important; padding-top: 0 !important; padding-bottom: 0 !important; }\n[data-ohb-ready] .MuiInputBase-multiline { border-radius: 6px !important; font-size: 15px !important; }\n[data-ohb-ready] input { font-size: 15px !important; color: #1b2a3a !important; }\n/* \u05d7\u05d9\u05e4\u05d5\u05e9 \u05dc\u05e4\u05d9 \u05ea\"\u05d6 */\n[data-ohb-ready] [data-ohb=idg] { display: grid !important; grid-template-columns: 1fr 1fr; gap: 8px 0; order: 1 !important; box-shadow: none !important; position: relative; }\n[data-ohb-ready] [data-ohb=idg]::before { grid-column: 1 / -1; margin-bottom: -3px; }\n[data-ohb-ready] [data-ohb=idg] > button:not(:last-child) { width: auto !important; height: 36px !important; border: 1px solid #9fb0c3 !important; font: 14px Arial, sans-serif !important; }\n[data-ohb-ready] [data-ohb=idg] > div { grid-row: 3; grid-column: 1 / -1; width: 100% !important; max-width: 100% !important; }\n[data-ohb-ready] [data-ohb=idg] > div input { padding-left: 52px !important; }\n[data-ohb-ready] [data-ohb=idg] > button:last-child { grid-row: 3; grid-column: 2; justify-self: end; align-self: start; margin: 0 !important; width: 44px !important; min-width: 44px !important; height: 38px !important; border-radius: 6px 0 0 6px !important; background: #2c63a6 !important; z-index: 2; }\n[data-ohb-ready] [data-ohb=card] { display: none; order: 1 !important; background: #eaf6ee; border: 1px solid #a9d6b7; border-radius: 6px; padding: 10px 12px; align-items: center; justify-content: space-between; }\n[data-ohb=cardt] { display: flex; flex-direction: column; gap: 4px; min-width: 0; font-size: 14px; }\n[data-ohb=cardn] { font-size: 17px; }\n[data-ohb-ready][data-ohb-picked] [data-ohb=card] { display: flex; }\n[data-ohb-ready][data-ohb-picked]:not([data-ohb-more]) :is([data-ohb=idg],[data-ohb=first],[data-ohb=last]) { display: none !important; }\n[data-ohb-ready][data-ohb-picked] [data-ohb=idg] { display: none !important; }\n[data-ohb-ready] :is([data-ohb=first],[data-ohb=last]) { order: 3 !important; }\n[data-ohb-ready] [data-ohb=phone] { order: 5 !important; }\n[data-ohb=morelink], [data-ohb=cardx] { border: 0; background: none; padding: 0; color: #1d4f8c; font: 13px Arial, sans-serif; text-decoration: underline; cursor: pointer; text-align: right; justify-self: start; }\n[data-ohb-ready] [data-ohb=morelink] { order: 50 !important; }\n/* \u05de\u05d5\u05e2\u05d3, \u05de\u05e9\u05da \u05d5\u05e1\u05d5\u05d2 */\n[data-ohb-ready] [data-ohb=date] { order: 2 !important; } [data-ohb-ready] [data-ohb=time] { order: 3 !important; }\n[data-ohb-ready] [data-ohb=dur] { order: 4 !important; display: block !important; box-shadow: none !important; } [data-ohb-ready] [data-ohb=type] { order: 5 !important; }\n[data-ohb-ready] [data-ohb=dur] > div { width: 100% !important; display: flex !important; height: 38px !important; }\n[data-ohb-ready] [data-ohb=dur] > div > button { flex: 0 0 38px; width: 38px !important; min-width: 38px !important; height: 38px !important; }\n[data-ohb-ready] [data-ohb=dur] > div > div { flex: 1 1 0; width: auto !important; min-width: 0 !important; }\n[data-ohb-ready] [data-ohb=dur] .MuiInputAdornment-root { display: none !important; }\n[data-ohb-ready] [data-ohb=dur] input { text-align: center !important; font-weight: bold; padding: 0 !important; }\n[data-ohb-ready] [data-ohb=type] { position: relative; }\n[data-ohb-ready] [data-ohb=type] > :not([data-ohb=seg]) { position: absolute !important; bottom: 0; width: 100% !important; height: 38px; opacity: 0; pointer-events: none; }\n[data-ohb=seg] { display: flex; height: 38px; border: 1px solid #9fb0c3; border-radius: 6px; overflow: hidden; }\n[data-ohb=segb] { flex: 1; border: 0; background: #fff; color: #1b2a3a; font: 14px Arial, sans-serif; cursor: pointer; }\n[data-ohb=segb] + [data-ohb=segb] { border-right: 1px solid #9fb0c3; }\n[data-ohb=segb][aria-pressed=true] { background: #2c63a6; color: #fff; font-weight: bold; }\n/* \u05db\u05e4\u05ea\u05d5\u05e8\u05d9\u05dd */\n[data-ohb-ready] [data-ohb=ft] { flex: 0 0 auto; width: 100% !important; height: auto !important; padding: 12px 16px !important; margin: 0 !important; background: #f6f8fb !important; border-top: 1px solid #dfe5ec; position: static !important; }\n[data-ohb-ready] [data-ohb=ft] > * { display: block !important; width: 100% !important; height: auto !important; margin: 0 !important; padding: 0 !important; background: none !important; box-shadow: none !important; }\n[data-ohb-ready] [data-ohb=btns] { display: flex !important; gap: 10px; height: 44px !important; width: 100% !important; margin: 0 !important; padding: 0 !important; }\n[data-ohb-ready] [data-ohb=save] { order: 1; flex: 1 1 0; height: 44px !important; margin: 0 !important; border-radius: 6px !important; background: #23804a !important; color: #fff !important; font-size: 0 !important; line-height: 0 !important; padding: 0 8px !important; }\n[data-ohb-ready] [data-ohb=save]::after { position: absolute; inset: 0; display: grid; place-items: center; line-height: normal; content: attr(data-ohb-t); font: bold 15px Arial, sans-serif; }\n[data-ohb-ready] [data-ohb=save]:hover { background: #1b6a3c !important; }\n[data-ohb-ready] [data-ohb=save]:disabled { background: #dde3ea !important; color: #5c6b7a !important; }\n[data-ohb-ready] [data-ohb=cancel] { order: 2; flex: 0 0 92px; height: 44px !important; margin: 0 !important; border-radius: 6px !important; border: 1.5px solid #7d8fa3 !important; background: #fff !important; color: #2b3c4e !important; font: bold 15px Arial, sans-serif !important; }\n[data-ohb-ready] [data-ohb=cancel]:hover { background: #eef2f6 !important; }\n[data-ohb-ready] button:focus-visible { outline: 3px solid #7fb2ea !important; outline-offset: 1px; }\n[data-ohb-ready][data-ohb-warn]::after { content: attr(data-ohb-warn); order: 1; background: #fdeceb; color: #8d231c; font: bold 14px/20px Arial, sans-serif; padding: 10px 16px; border-top: 1px solid #f0b9b4; }\n/* \u05e9\u05d5\u05e8\u05d4 \u05e4\u05e0\u05d5\u05d9\u05d4: \u05dc\u05d7\u05d9\u05e6\u05d4, \u05d5\u05d4\u05e9\u05e2\u05d4 \u05e9\u05e0\u05d1\u05d7\u05e8\u05d4 */\nhtml.oh360-day .rbc-background-event { cursor: pointer; }\nhtml.oh360-day .rbc-background-event:hover { background: #d8eafb !important; }\nhtml.oh360-day .rbc-background-event[data-ohb-sel] { background: #bcdcf9 !important; box-shadow: inset 0 0 0 2px #2f7fc0; }\nhtml.oh360-day .rbc-time-gutter .rbc-timeslot-group[data-ohb-sel] { background: #bcdcf9 !important; }\nhtml.oh360-day .rbc-time-gutter .rbc-timeslot-group[data-ohb-sel] * { color: #123a6e !important; }\n[data-ohb=toast] { position: fixed; bottom: 70px; right: 50%; transform: translateX(50%); z-index: 99999; background: #8d231c; color: #fff; padding: 12px 18px; border-radius: 6px; font: bold 14px Arial, sans-serif; direction: rtl; }\n/* \u05e2\u05e8\u05d9\u05db\u05ea \u05ea\u05d5\u05e8 \u05e7\u05d9\u05d9\u05dd */\n[data-ohb-ready][data-ohb-edit] [data-ohb=hd]::before { content: '\u05e2\u05e8\u05d9\u05db\u05ea \u05ea\u05d5\u05e8'; }\n[data-ohb-ready][data-ohb-edit] [data-ohb=cardx] { display: none; }\n";document.head.appendChild(s)})();
// פאנל "תור חדש" צר וברור. הטופס עצמו, הבדיקות והשמירה נשארים של אודורו:
// הקובץ רק מסמן את השדות הקיימים (data-ohb) לצורך עיצוב, ומפעיל אותם כמו לחיצה רגילה.
(() => {
  if (window.__ohBook) return; window.__ohBook = 1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tx = e => (e ? e.textContent : '').trim();
  const tag = (e, v) => { if (e && e.getAttribute('data-ohb') !== v) e.setAttribute('data-ohb', v); };
  const attr = (e, k, v) => { if (!e) return; if (v == null || v === false) { if (e.hasAttribute(k)) e.removeAttribute(k); } else if (e.getAttribute(k) !== String(v)) e.setAttribute(k, v); };
  const leaf = (root, s) => [...root.querySelectorAll('div,h6,button,p')].find(e => !e.querySelector('div,h6,button,p') && tx(e) === s);
  const setInput = (i, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); };
  const until = async (f, ms) => { for (let t = 0; t < ms; t += 60) { const v = f(); if (v) return v; await wait(60); } return null; };
  const mk = (t, k, s) => { const e = document.createElement(t); if (t === 'button') e.type = 'button'; e.setAttribute('data-ohb', k); if (s) e.textContent = s; return e; };

  // הטופס מזוהה לפי שדה השעה + כפתורי ביטול/קביעת תור. אם משהו לא תואם, לא נוגעים והתצוגה המקורית נשארת.
  function find() {
    const time = document.querySelector('input[placeholder="שעה"]'); if (!time) return null;
    let root = time;
    while (root && root !== document.body) {
      const bs = [...root.querySelectorAll('button')], cancel = bs.find(b => tx(b) === 'ביטול'), save = bs.find(b => tx(b) === 'קביעת תור');
      const h = root.firstElementChild;
      if (cancel && save && h && h.firstChild && h.firstChild.nodeType === 3 && h.firstChild.data.trim() === 'קביעת תור') {
        const idGroup = root.querySelector('[role=group]');
        const type = [...root.querySelectorAll('input[role=combobox][id^="react-select"]')].find(i => /^(פיזי|טלפוני)$/.test(typeText(i)));
        const names = [...root.querySelectorAll('input[role=combobox][id^="react-select"]')].filter(i => i !== type);
        if (!idGroup || !idGroup.querySelector('input') || names.length < 3 || root.children.length !== 2) return null;
        return { root, head: h, time, cancel, save, idGroup, id: idGroup.querySelector('input'), first: names[0], last: names[1], city: names[2], type };
      }
      root = root.parentElement;
    }
    return null;
  }
  function typeText(i) { const c = i.closest('[class*="-control"]'); return i.value.trim() || tx(c); }
  // התא של שדה = הילד הישיר של שורה שיש בה כמה תאים
  const cellIn = (e, row) => { while (e && e.parentElement !== row) e = e.parentElement; return e; };
  const common = (a, b) => { while (a && !a.contains(b)) a = a.parentElement; return a; };

  // "עריכת תור" משתמשת באותו טופס בדיוק. מזהים אותה לפי הלחיצה שפתחה אותו
  let editClick = 0, editing = false;
  document.addEventListener('click', e => { const t = e.target.closest && (e.target.closest('p,button,[data-ohm-row]') || e.target); const s = t ? (t.matches('[data-ohm-row]') ? tx(t.querySelector('p')) : tx(t)) : ''; if (s === 'עריכת תור') editClick = Date.now(); else if (/^(קביעת תור|קביעת תור חדש|תור נוסף)$/.test(s) || (t && t.matches('[class*="plusLargeButton"]'))) editClick = 0; }, true);
  let more = false, picked = '', prevNames = '', warnAt = '', busy = false;
  const nameOf = f => [f.first, f.last].map(i => i.value.trim()).filter(Boolean).join(' ');

  function apply(f) {
    const { root } = f, host = root.parentElement;
    attr(root, 'data-ohb-edit', editing ? '1' : null); tag(host, 'host'); tag(root, 'root'); tag(f.head, 'hd');
    const main = root.children[1], body = main.children[0], foot = main.children[1];
    tag(main, 'main'); tag(body, 'bd'); tag(foot, 'ft');
    const s1 = body.children[0], s2 = body.children[1]; tag(s1, 'sec'); tag(s2, 'sec');
    // אזור המטופל
    const wrap1 = f.idGroup.parentElement; tag(wrap1, 'contents'); tag(f.idGroup, 'idg');
    attr(f.idGroup, 'data-ohb-l', 'מטופל');
    const ph = /דרכון/.test(tx(f.idGroup.querySelector('label'))) ? 'מספר דרכון' : 'מספר תעודת זהות'; attr(f.id, 'placeholder', ph);
    const clear = leaf(s1, 'נקה פרטי מטופל'); tag(clear, 'clear'); tag(cellIn(clear, s1), 'title');
    const nameRow = common(f.first, f.last); tag(nameRow, 'contents');
    tag(cellIn(f.first, nameRow), 'first'); tag(cellIn(f.last, nameRow), 'last');
    [...nameRow.children].forEach(c => { if (/^מגדר/.test(tx(c))) tag(c, 'more'); });
    const label = re => [...s1.querySelectorAll('label')].find(l => re.test(tx(l)));
    const phone = label(/^טלפון/), addr = label(/^כתובת/), info = label(/^מידע נוסף/);
    if (phone) { const row = [...wrap1.children].find(c => c.contains(phone)); tag(row, 'contents'); tag(cellIn(phone, row), 'phone'); }
    if (addr) { const row = common(addr, f.city); tag(row, 'contents'); tag(cellIn(f.city, row), 'more'); attr(cellIn(f.city, row), 'data-ohb-l', 'עיר'); tag(cellIn(addr, row), 'more'); attr(cellIn(addr, row), 'data-ohb-l', 'כתובת'); if (info) { tag(cellIn(info, row), 'more'); attr(cellIn(info, row), 'data-ohb-l', 'מידע נוסף על המטופל'); } }
    [...wrap1.children].forEach(c => { if (/^(הוספת הערה על המטופל|צירוף מטופל)/.test(tx(c)) && c.getAttribute('data-ohb') !== 'contents') tag(c, 'more'); });
    let past = leaf(s1, 'תורי עבר:');
    while (past && past.parentElement !== wrap1 && !/כמות ביקורים|תורים מוזמנים/.test(tx(past.parentElement))) past = past.parentElement;
    tag(past, 'more');
    // אזור המועד
    const jump = leaf(s2, 'קפיצה לתור הבא הפנוי');
    const wrap2 = [...s2.children].find(c => c.contains(f.time)); tag(wrap2, 'contents');
    if (jump) tag(cellIn(jump, wrap2), 'more');
    const dtRow = [...wrap2.children].find(c => c.contains(f.time)); tag(dtRow, 'contents');
    const dateIn = [...dtRow.querySelectorAll('input')].find(i => /^\d\d\/\d\d\/\d{4}$/.test(i.value));
    if (dateIn) tag(cellIn(dateIn, dtRow), 'date');
    tag(cellIn(f.time, dtRow), 'time');
    const dur = dtRow.querySelector('[role=group]');
    if (dur) { const c = cellIn(dur, dtRow); if (c !== dur) { tag(c, 'contents'); const rec = [...c.children].find(x => !x.contains(dur)); tag(rec, 'more'); } tag(dur, 'dur'); }
    if (f.type) {
      const row = [...wrap2.children].find(c => c.contains(f.type)); tag(row, 'contents'); const c = cellIn(f.type, row); tag(c, 'type');
      let seg = c.querySelector('[data-ohb=seg]');
      if (!seg) { seg = mk('div', 'seg'); for (const t of ['פיזי', 'טלפוני']) { const b = mk('button', 'segb', t); b.onclick = () => pickType(t); seg.append(b); } c.append(seg); }
      const cur = typeText(f.type); [...seg.children].forEach(b => attr(b, 'aria-pressed', String(tx(b) === cur)));
    }
    // כותרת, פרטים נוספים, כרטיס מטופל
    if (!f.head.querySelector('button')) { const x = mk('button', 'x', '✕'); x.title = 'סגירה בלי לשמור'; x.onclick = () => { const g = find(); g && g.cancel.click(); }; f.head.append(x); }
    if (!s1.querySelector('[data-ohb=morelink]')) { const a = mk('button', 'morelink'); a.onclick = () => { more = !more; tick(); }; s1.append(a); }
    const ml = s1.querySelector('[data-ohb=morelink]'), mt = more ? 'הסתרת פרטים נוספים' : 'פרטים נוספים'; if (tx(ml) !== mt) ml.textContent = mt;
    attr(root, 'data-ohb-more', more ? '1' : null);
    const nm = nameOf(f); if (nm !== prevNames) { if (!nm) picked = ''; else if (!prevNames && f.first.value && f.last.value && document.activeElement !== f.first && document.activeElement !== f.last && f.id.value) picked = f.id.value; prevNames = nm; }
    if (picked && picked !== f.id.value) picked = '';
    let card = s1.querySelector('[data-ohb=card]');
    if (!card) { card = mk('div', 'card'); const d = mk('div', 'cardt'); d.append(mk('b', 'cardn'), mk('span', 'cardi')); const ch = mk('button', 'cardx', 'החלפה'); ch.onclick = () => { const g = find(), c = g && leaf(g.root, 'נקה פרטי מטופל'); c && c.click(); picked = ''; }; card.append(d, ch); s1.append(card); }
    attr(root, 'data-ohb-picked', picked ? '1' : null);
    const cn = card.querySelector('b'), ci = card.querySelector('span'), idt = picked ? (ph === 'מספר דרכון' ? 'דרכון ' : 'ת"ז ') + picked : ''; if (tx(cn) !== nm) cn.textContent = nm; if (tx(ci) !== idt) ci.textContent = idt;
    if (root.hasAttribute('data-ohb-warn') && f.time.value + formDate(f) !== warnAt) attr(root, 'data-ohb-warn', null);
    // כפתורים
    tag(f.save.parentElement, 'btns'); tag(f.save, 'save'); tag(f.cancel, 'cancel');
    const miss = !f.id.value.trim() ? 'יש למלא ' + (f.id.placeholder === 'מספר דרכון' ? 'מספר דרכון' : 'תעודת זהות') : !f.first.value.trim() ? 'יש למלא שם פרטי' : 'חסרים פרטים';
    attr(f.save, 'data-ohb-t', f.save.disabled ? miss : (editing ? 'שמירת שינויים · ' : 'קביעת תור ל-') + f.time.value);
    attr(f.save, 'aria-label', f.save.disabled ? miss : (editing ? 'שמירת שינויים · ' : 'קביעת תור ל-') + f.time.value);
    attr(root, 'data-ohb-ready', '1');
  }

  async function pickType(t) {
    const f = find(); if (!f || !f.type || typeText(f.type) === t) return;
    f.type.closest('[class*="-control"]').dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    const o = await until(() => [...document.querySelectorAll('[id*="-option-"],[role=option]')].find(e => tx(e) === t), 1500);
    if (o) o.click(); await wait(80); tick();
  }
  async function setTime(t, hard) {
    const f = find(); if (!f) return false;
    if (hard) f.time.focus(); else f.time.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    f.time.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); setInput(f.time, t);
    const o = await until(() => [...document.querySelectorAll('[role=option]')].find(e => tx(e) === t), 1200);
    if (o) o.click(); await wait(150);
    const g = find(); return !!g && g.time.value === t;
  }
  const formDate = f => [...f.root.querySelectorAll('input')].map(i => i.value).find(v => /^\d\d\/\d\d\/\d{4}$/.test(v)) || '';
  const shownDate = () => { const e = document.querySelector('.rbc-event[data-oh-date]'); return e ? e.dataset.ohDate.replace(/(\d{4})(\d\d)(\d\d)/, '$3/$2/$1') : ''; };
  // אודורו מחשבת "תור פנוי הבא" ברקע, והתשובה עלולה להגיע באיחור ולדרוס את השעה שנלחצה.
  // לכן ממלאים, וממשיכים לשמור על השעה כמה שניות — אלא אם המשתמש שינה בעצמו מועד.
  let hold = 0;
  document.addEventListener('pointerdown', e => { if (e.isTrusted && e.target.closest && e.target.closest('[data-ohb=time],[data-ohb=date],[role=listbox],[role=dialog],[data-ohb=more],[data-ohb=x],[data-ohb=cancel]')) hold++; }, true);
  document.addEventListener('keydown', e => { if (e.isTrusted && e.target.closest && e.target.closest('[data-ohb=time],[data-ohb=date]')) hold++; }, true);
  const GUARD = 20000; // מ"ש מפתיחת הטופס
  let openedAt = 0;
  // שומר על שעה t עד שהתשובה המאוחרת של אודורו כבר לא יכולה להגיע, או עד שהמשתמש משנה מועד בעצמו
  async function guard(t, want, mine) {
    const report = () => { const f = find(); if (!f) return; const d = formDate(f), badD = want && d && d !== want;
      warnAt = f.time.value + d; attr(f.root, 'data-ohb-warn', f.time.value !== t ? 'השעה ' + t + ' לא נקלטה. יש לבחור שעה ידנית.' : badD ? 'שים לב: התאריך בטופס (' + d + ') שונה מהיומן המוצג.' : null); };
    report(); let tries = 0;
    const end = Math.max(openedAt + GUARD, Date.now() + 1500);
    for (; Date.now() < end; await wait(100)) {
      if (mine !== hold) return; const g = find(); if (!g) return;
      if (g.time.value !== t && tries++ < 5) { const a = document.activeElement; await setTime(t, false); if (a && a.isConnected && document.activeElement !== a) a.focus(); }
    }
    if (mine === hold) report();
  }
  async function pickTime(t) {
    const mine = ++hold, want = shownDate();
    for (const hard of [false, true, true]) if (await setTime(t, hard) || mine !== hold) break;
    const g = find(); if (!g || mine !== hold) return;
    if (!g.root.contains(document.activeElement) || document.activeElement === g.time) (g.id.value ? g.save : g.id).focus();
    await guard(t, want, mine);
  }
  // המשתמש בחר שעה בעצמו (עכבר או מקלדת), גם כשהטופס נפתח מהכפתור של אודורו: שומרים גם עליה
  const userPicked = () => { const mine = ++hold; setTimeout(() => { const f = find(); if (f && mine === hold && /^\d\d:\d\d$/.test(f.time.value)) guard(f.time.value, '', mine); }, 80); };
  document.addEventListener('click', e => {
    const o = e.isTrusted && e.target.closest && e.target.closest('[role=option]'), f = o && find(); if (!f) return;
    if (/^\d\d:\d\d$/.test(tx(o))) userPicked();
  }, true);
  document.addEventListener('keydown', e => { if (!e.isTrusted || e.key !== 'Enter') return; const f = find(); if (f && e.target === f.time) userPicked(); }, true);

  // כפתור "תור חדש" של אודורו: סרגל פתוח (טקסט מלא) או מצומצם (רק +)
  const openBtn = () => document.querySelector('button[class*="buttonCalendar_newAppointment"], button[class*="buttonCalendar_plusLargeButton"]')
    || [...document.querySelectorAll('button')].find(b => tx(b) === 'קביעת תור חדש');
  function toast(s) { const t = mk('div', 'toast', s); t.setAttribute('role', 'alert'); document.body.append(t); setTimeout(() => t.remove(), 6000); }
  // לחיצה על שורה פנויה: פותחת את הטופס (או מעדכנת אותו) בשעה שנלחצה
  const rowTime = g => (tx(g).match(/^\d\d:\d\d$/) || [])[0];
  document.addEventListener('click', async e => {
    if (busy || !document.documentElement.classList.contains('oh360-day')) return;
    const t = e.target; if (!t.closest || !t.closest('.rbc-day-slot') || t.closest('.rbc-event')) return;
    const v = t.closest('.rbc-time-view'); if (!v) return;
    const g = [...v.querySelectorAll('.rbc-time-gutter .rbc-timeslot-group')].find(x => { const r = x.getBoundingClientRect(); return e.clientY >= r.top && e.clientY < r.bottom; });
    const time = g && g.hasAttribute('data-oh-free') && rowTime(g); if (!time) return;
    busy = true;
    try {
      if (!find()) { const b = openBtn(); if (b) b.click(); if (!b || !await until(find, 4000)) { toast('לא הצלחתי לפתוח את קביעת התור. אפשר לפתוח מהכפתור בסרגל הצד.'); return; } await wait(150); }
    } finally { busy = false; }
    if (find()) { await pickTime(time); tick(); }
  });

  function markSel(f) {
    const on = new Set();
    if (f && document.documentElement.classList.contains('oh360-day')) {
      const d = [...f.root.querySelectorAll('input')].map(i => i.value).find(v => /^\d\d\/\d\d\/\d{4}$/.test(v));
      const ev = document.querySelector('.rbc-event[data-oh-date]'), shown = ev && ev.dataset.ohDate, want = d && d.split('/').reverse().join('');
      if (!shown || shown === want) document.querySelectorAll('.rbc-time-gutter .rbc-timeslot-group[data-oh-free]').forEach(g => {
        if (rowTime(g) !== f.time.value) return; on.add(g); const r = g.getBoundingClientRect(), y = (r.top + r.bottom) / 2;
        g.closest('.rbc-time-view').querySelectorAll('.rbc-day-slot .rbc-background-event').forEach(b => { const q = b.getBoundingClientRect(); if (y > q.top && y < q.bottom && q.height < r.height * 1.6) on.add(b); });
      });
    }
    document.querySelectorAll('[data-ohb-sel]').forEach(e => { if (!on.has(e)) e.removeAttribute('data-ohb-sel'); });
    on.forEach(e => attr(e, 'data-ohb-sel', '1'));
  }
  function tick() {
    let f = null; try { f = find(); if (f) { if (!openedAt) { openedAt = Date.now(); editing = openedAt - editClick < 6000; } apply(f); } else { openedAt = 0; more = false; picked = ''; prevNames = ''; } } catch (err) { if (f) attr(f.root, 'data-ohb-ready', null); }
    // אם הפאנל נסגר, מנקים סימון רוחב מהמכל
    document.querySelectorAll('[data-ohb=host]').forEach(h => { if (!f || h !== f.root.parentElement) h.removeAttribute('data-ohb'); });
    markSel(f);
  }
  let q = 0; new MutationObserver(() => { if (q) return; q = setTimeout(() => { q = 0; tick(); }, 60); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(tick, 400); tick();
})();
