(function(){var s=document.createElement('style');s.textContent="/* \u05ea\u05e4\u05e8\u05d9\u05d8 \u05e7\u05dc\u05d9\u05e7 \u05d9\u05de\u05e0\u05d9: a = \u05d0\u05d9\u05d9\u05e7\u05d5\u05df \u05e6\u05d1\u05e2\u05d5\u05e0\u05d9 \u05e2\u05dc \u05e8\u05e7\u05e2 \u05d1\u05d4\u05d9\u05e8, c = \u05d0\u05d9\u05d9\u05e7\u05d5\u05df \u05dc\u05d1\u05df \u05e2\u05dc \u05e6\u05d1\u05e2 \u05de\u05dc\u05d0 */\n[data-ohm] { width: 250px !important; max-width: none !important; height: auto !important; max-height: none !important; box-sizing: border-box !important; padding: 6px !important; border-radius: 8px !important; background: #fff !important; box-shadow: 0 6px 22px rgba(0,0,0,.24) !important; direction: rtl; }\n[data-ohm] [data-ohm-row] { display: flex !important; align-items: center; justify-content: flex-start; gap: 11px !important; width: auto !important; min-height: 38px; height: auto !important; margin: 0 !important; padding: 3px 8px !important; box-sizing: border-box; border-radius: 6px; color: #1b2a3a; }\n[data-ohm] [data-ohm-row] p { margin: 0 !important; font: bold 15px/19px Arial, sans-serif !important; color: inherit !important; text-align: right; white-space: nowrap; }\n[data-ohm] [data-ohm-sep] { width: auto !important; height: 1px !important; background: #dfe5ec !important; border: 0 !important; margin: 5px 4px !important; }\n[data-ohm] [data-ohm-ic] { width: 30px !important; height: 30px !important; flex: 0 0 30px; display: grid !important; place-items: center; margin: 0 !important; padding: 0 !important; border-radius: 7px; background: var(--b); }\n[data-ohm] [data-ohm-ic] svg { width: 18px; height: 18px; }\n[data-ohm] [data-ohm-ic] svg path[fill=\"#40B8E9\"] { fill: var(--c); }\n[data-ohm-row=mv] { --c: #2463b8; --b: #e3eefb; } [data-ohm-row=ok] { --c: #1d8147; --b: #e2f4e8; } [data-ohm-row=inf] { --c: #7446b5; --b: #efe7fa; }\n[data-ohm-row=ed] { --c: #b86200; --b: #fdeed8; } [data-ohm-row=del], [data-ohm-row=blk] { --c: #c22f27; --b: #fde6e4; } [data-ohm-row=gr] { --c: #51657a; --b: #e9eef3; }\n[data-ohm] [data-ohm-row]:hover { background: var(--b) !important; }\n[data-ohm] [data-ohm-row=del], [data-ohm=a] [data-ohm-row=blk] { color: var(--c); }\n[data-ohm=c] [data-ohm-ic] { background: var(--c); }\n[data-ohm=c] [data-ohm-ic] svg path[fill=\"#40B8E9\"] { fill: #fff; }\n[data-ohm=c] [data-ohm-row=del] { background: var(--b); }\n[data-ohm] [data-ohm-row=del]:hover { background: #f9cfcb !important; }\n[data-ohm-sw] { display: flex; gap: 6px; margin: 6px 4px 2px; padding-top: 7px; border-top: 1px solid #dfe5ec; }\n[data-ohm-sw] button { flex: 1; height: 26px; border: 1px solid #9fb0c3; border-radius: 5px; background: #fff; color: #43566b; font: 13px Arial, sans-serif; cursor: pointer; }\n[data-ohm-sw] button[aria-pressed=true] { background: #e3eefb; border-color: #2463b8; color: #1d4f8c; font-weight: bold; }\nhtml.oh360-day .rbc-background-event .rbc-event-content { font-size: 0 !important; display: flex !important; align-items: center; padding-right: 14px !important; }\nhtml.oh360-day .rbc-background-event .rbc-event-content { position: relative; }\nhtml.oh360-day .rbc-background-event .rbc-event-content > .available-slot { display: block !important; position: absolute !important; inset: 0; width: 100% !important; margin: 0 !important; padding: 0 !important; background: transparent !important; }\nhtml.oh360-day .rbc-background-event .rbc-event-content .available-slot * { display: none !important; }\nhtml.oh360-day .rbc-background-event .rbc-event-content::after { content: \"\u05e4\u05e0\u05d5\u05d9\"; font: 600 12px Arial, sans-serif; color: var(--oh-free); }";document.head.appendChild(s)})();
// תפריט קליק ימני צבעוני. התפריט, האייקונים והפעולות הם של אודורו; כאן רק מסמנים את השורות לצורך עיצוב.
(() => {
  if (window.__ohMenu) return; window.__ohMenu = 1;
  const KIND = { 'העתקת תור': 'mv', 'גזירת תור': 'mv', 'הדבקת תור': 'mv', 'שליחת הודעה': 'ok', 'תורים נוספים למטופל': 'inf', 'עריכת תור': 'ed', 'עריכת פרטי מטופל': 'ed', 'מחיקת תור': 'del', 'היסטוריית שינויים': 'gr', 'הדפסת תור': 'gr',
    'קביעת תור חדש': 'ok', 'הוספת תור מרשימת המתנה': 'inf', 'חסימת חלון זמן לתיאום תור': 'blk' };
  const KEY = 'oh360-menu-style';
  const get = () => { try { return localStorage.getItem(KEY) === 'a' ? 'a' : 'c'; } catch (_) { return 'c'; } };
  const isMenu = t => t.length < 400 && ((t.includes('מחיקת תור') && t.includes('גזירת תור')) || (t.includes('קביעת תור חדש') && t.includes('חסימת חלון זמן')));
  let cur = null, at = null;
  // צמוד לעכבר: נפתח למטה, ואם אין מקום — למעלה. תמיד בתוך המסך.
  function fit() {
    if (!cur || !cur.isConnected || !at) return;
    cur.style.marginLeft = cur.style.marginTop = '0px';
    const r = cur.getBoundingClientRect(), M = 8;
    let x = at.x, y = at.y;
    if (x + r.width > innerWidth - M) x = at.x - r.width;
    if (y + r.height > innerHeight - M) y = at.y - r.height;
    x = Math.max(M, Math.min(x, innerWidth - M - r.width)); y = Math.max(M, Math.min(y, innerHeight - M - r.height));
    cur.style.marginLeft = (x - r.left) + 'px'; cur.style.marginTop = (y - r.top) + 'px';
  }
  const refit = () => { fit(); requestAnimationFrame(fit); [40, 150, 350].forEach(t => setTimeout(fit, t)); };
  // אודורו ממחזרת את אותו תפריט בין תור פעיל לזמן פנוי, לכן מסמנים מחדש כל פעם שהשורות מתחלפות
  function tagRows(menu) {
    const sw = menu.querySelector(':scope > [data-ohm-sw]');
    [...menu.children].forEach(row => {
      if (row === sw) return;
      const t = row.querySelector('p');
      if (!t) { row.removeAttribute('data-ohm-row'); return row.setAttribute('data-ohm-sep', ''); }
      row.removeAttribute('data-ohm-sep'); row.setAttribute('data-ohm-row', KIND[t.textContent.trim()] || 'gr');
      if (row.firstElementChild !== t) row.firstElementChild.setAttribute('data-ohm-ic', '');
    });
    if (sw && menu.lastElementChild !== sw) menu.append(sw);
  }
  function style(n) {
    if (!isMenu(n.textContent)) return;
    const p = [...n.querySelectorAll('p')].filter(e => KIND[e.textContent.trim()]); if (p.length < 3) return;
    const menu = p[0].parentElement.parentElement; if (!p.every(e => e.parentElement.parentElement === menu) || menu.hasAttribute('data-ohm')) return;
    menu.setAttribute('data-ohm', get());
    const sw = document.createElement('div'); sw.setAttribute('data-ohm-sw', '');
    [['a', 'עיצוב א'], ['c', 'עיצוב ג']].forEach(([v, s]) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.setAttribute('aria-pressed', String(get() === v));
      b.addEventListener('click', e => { e.stopPropagation(); try { localStorage.setItem(KEY, v); } catch (_) {} menu.setAttribute('data-ohm', v); [...sw.children].forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
      sw.append(b);
    });
    ['mousedown', 'mouseup', 'pointerdown', 'click'].forEach(ev => sw.addEventListener(ev, e => e.stopPropagation()));
    menu.append(sw); cur = menu; tagRows(menu); refit();
  }
  new MutationObserver(ms => { if (cur && cur.isConnected && ms.some(m => cur.contains(m.target))) { tagRows(cur); fit(); }
    for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.querySelector && n.querySelector('p')) style(n); }).observe(document.documentElement, { childList: true, characterData: true, subtree: true });
  document.addEventListener('contextmenu', e => { if (cur && cur.isConnected && cur.contains(e.target)) return; at = { x: e.clientX, y: e.clientY }; refit(); }, true);
})();
