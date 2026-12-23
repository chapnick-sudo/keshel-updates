window.__tn=(w => {
    const D = () => w.document, wait = z => new Promise(r => setTimeout(r, z)), tx = e => (e && e.textContent || '').replace(/\s+/g, ' ').trim(), vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const until = async (f, t = 5000) => { const e = Date.now() + t; for (;;) { const v = f(); if (v) return v; if (Date.now() > e) return null; await wait(80); } };
    const byText = (t, s = 'p,button,li,span,div') => [...D().querySelectorAll(s)].filter(e => tx(e) === t && vis(e) && !e.closest('.rbc-event')).pop();
    const timeIn = () => [...D().querySelectorAll('input')].find(e => e.placeholder === 'שעה' && vis(e));
    const form = () => { const t = timeIn(); if (!t) return null; let p = t; while (p && ![...p.querySelectorAll('button')].some(b => tx(b) === 'ביטול')) p = p.parentElement; const i = [...(p || D()).querySelectorAll('input')]; return { root: p, time: t, date: (i.find(x => /^\d\d\/\d\d\/\d{4}$/.test(x.value)) || {}).value || '' }; };
    const card = () => byText('פרטי התור', 'button'), dialog = () => [...D().querySelectorAll('[role=dialog]')].some(vis);
    const plus = () => [...D().querySelectorAll('button')].find(b => !tx(b) && b.querySelector('svg') && vis(b) && b.offsetWidth > 40 && b.offsetWidth < 70 && w.getComputedStyle(b).position === 'fixed');
    const arrow = s => D().querySelector('[class*="svgArrow' + s + '"]');
    const shown = () => { const a = arrow('Left'), m = a && tx(a.parentElement).match(/(\d\d)\/(\d\d)\/(\d{4})/); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; };
    const he = d => d.split('-').reverse().join('/');
    async function goDay(d) {
      if (!await until(shown, 8000)) return false;
      for (let i = 0; i < 62 && shown() !== d; i++) { const was = shown(), b = arrow(was < d ? 'Left' : 'Right'); if (!b) return false; b.click(); if (!await until(() => shown() !== was, 3000)) return false; }
      return shown() === d;
    }
    async function setTime(t) {
      const f = form(); if (!f) return false; const i = f.time; i.focus(); i.dispatchEvent(new w.MouseEvent('mousedown', { bubbles: true }));
      Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set.call(i, t); i.dispatchEvent(new w.Event('input', { bubbles: true }));
      const o = await until(() => [...D().querySelectorAll('[role=option]')].find(e => tx(e) === t), 1500); if (o) o.click(); await wait(150);
      const g = form(); if (g) g.time.blur(); return !!g && g.time.value === t;
    }
    let guardId = 0;
    async function openNew(d, t, warn) {
      if (!await goDay(d)) return 'day'; await wait(300);
      const b = await until(plus, 4000); if (!b) return 'stuck'; b.click();
      const m = await until(() => byText('יצירת תור חדש'), 2500); if (!m) return 'stuck'; m.click();
      if (!await until(form, 5000)) return 'stuck';
      if (t) { // אודורו ממלאת "תור פנוי הבא" ברקע ועלולה לדרוס את השעה: שומרים עליה עד 20 שניות, אלא אם המשתמש משנה בעצמו
        const my = ++guardId, end = Date.now() + 20000; let tries = 0, stop = false; const user = e => { if (e.isTrusted && form() && (e.target === form().time || (e.target.closest && e.target.closest('[role=option],[role=listbox],[role=dialog]')))) stop = true; };
        for (const n of ['pointerdown', 'keydown']) D().addEventListener(n, user, true);
        await setTime(t);
        (async () => { while (Date.now() < end && my === guardId && !stop) { const f = form(); if (!f) break; if (f.time.value !== t && tries++ < 5) await setTime(t); await wait(150); } for (const n of ['pointerdown', 'keydown']) D().removeEventListener(n, user, true); const f = form(); if (f && !stop && my === guardId && f.time.value !== t) warn('השעה ' + t + ' לא נקלטה. יש לבחור שעה ידנית.'); })();
      }
      const f = form(); if (f && f.date && f.date !== he(d)) warn('שים לב: התאריך בטופס הוא ' + f.date + '.');
      return 'ok';
    }
    async function openCard(id, d, edit) {
      if (!await goDay(d)) return 'day'; await wait(300);
      w.location.hash = '#view=day'; await wait(60); w.location.hash = '#view=day&appointmentId=' + encodeURIComponent(id);
      if (!await until(card, 5000)) return 'stuck';
      if (edit) { const b = await until(() => byText('עריכת תור'), 3000); if (!b) return 'stuck'; b.click(); if (!await until(form, 5000)) return 'stuck'; }
      return 'ok';
    }
    return { openNew, openCard, goDay, shown, form, card, dialog, plus, busy: () => !!(form() || card() || dialog()), stop: () => { guardId++; } };
  });
