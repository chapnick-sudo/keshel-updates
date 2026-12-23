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
    const put = (i, v) => { Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new w.Event('input', { bubbles: true })); };
    async function setDate(d) {
      const f = form(); if (!f) return false; if (f.date === he(d)) return true;
      const i = [...f.root.querySelectorAll('input')].find(x => /^\d\d\/\d\d\/\d{4}$/.test(x.value)); if (!i) return false;
      i.focus(); put(i, he(d)); i.dispatchEvent(new w.Event('change', { bubbles: true })); await wait(120); i.blur(); await wait(500);
      const g = form(); return !!g && g.date === he(d);
    }
    async function setTime(t) {
      const f = form(); if (!f) return false; const i = f.time; i.focus(); i.dispatchEvent(new w.MouseEvent('mousedown', { bubbles: true }));
      put(i, t);
      const o = await until(() => [...D().querySelectorAll('[role=option]')].find(e => tx(e) === t), 1500); if (o) o.click(); await wait(150);
      const g = form(); if (g) g.time.blur(); return !!g && g.time.value === t;
    }
    let guardId = 0;
    const byCard = async id => { w.location.hash = '#view=day'; await wait(80); w.location.hash = '#view=day&appointmentId=' + encodeURIComponent(id); return until(card, 5000); };
    async function closeCard() { const c = card(); if (!c) return true; const b = [...D().querySelectorAll('button')].filter(vis).filter(x => x.compareDocumentPosition(c) & 4).pop(); if (b) b.click(); await until(() => !card(), 1500); await wait(150); return !card(); }
    // חזרה ליומן של אודורו. אחרי ביטול עריכה היא נשארת לפעמים עם מסך ריק ברוחב טלפון, ופתיחה וסגירה של כרטיס מחזירה אותה
    async function home(id) {
      if (smsBox()) { closeSms(); await until(() => !smsBox(), 1500); await wait(200); }
      const f = form(); if (f) { guardId++; const b = [...f.root.querySelectorAll('button')].find(x => tx(x) === 'ביטול'); if (b) b.click(); await until(() => !form(), 2000); await wait(300); }
      if (card()) await closeCard(); if (await until(plus, 700)) return true;
      if (!id || !await byCard(id)) return false; await wait(300); await closeCard(); return !!await until(plus, 1500);
    }
    async function openNew(d, t, warn, id) {
      if (!await home(id)) return 'stuck';
      if (!await goDay(d)) return 'day'; await wait(300);
      const b = await until(plus, 4000); if (!b) return 'stuck'; b.click();
      const m = await until(() => byText('יצירת תור חדש'), 2500); if (!m) return 'stuck'; m.click();
      if (!await until(form, 5000)) return 'stuck';
      // אודורו זוכרת את המועד מהטופס הקודם, או ממלאת "תור פנוי הבא", ועלולה לדרוס באיחור: שומרים על המועד עד 20 שניות, אלא אם המשתמש משנה בעצמו
      const my = ++guardId, end = Date.now() + 20000; let tries = 0, stop = false;
      const user = e => { const f = e.isTrusted && form(); if (f && (e.target === f.time || (e.target.tagName === 'INPUT' && e.target.value === f.date) || (e.target.closest && e.target.closest('[role=option],[role=listbox],[role=dialog],[aria-label*="date" i],[aria-label*="תאריך"]')))) stop = true; };
      for (const n of ['pointerdown', 'keydown']) D().addEventListener(n, user, true);
      const good = () => { const f = form(); return f && f.date === he(d) && (!t || f.time.value === t); };
      await wait(250); await setDate(d); if (t) await setTime(t);
      (async () => {
        while (Date.now() < end && my === guardId && !stop && form()) { if (!good() && tries++ < 5) { await setDate(d); if (t && !stop) await setTime(t); } await wait(150); }
        for (const n of ['pointerdown', 'keydown']) D().removeEventListener(n, user, true);
        if (form() && !stop && my === guardId && !good()) warn('המועד ' + he(d) + (t ? ' ' + t : '') + ' לא נקלט. יש לבחור אותו ידנית.');
      })();
      return 'ok';
    }
    async function openCard(id, d, edit) {
      if (!await goDay(d)) return 'day'; await wait(300);
      if (card()) await closeCard();
      if (!await byCard(id)) return 'stuck'; await wait(250);
      if (edit) { const b = await until(() => byText('עריכת תור'), 3000); if (!b) return 'stuck'; b.click(); if (!await until(form, 5000)) return 'stuck'; }
      return 'ok';
    }
    // טופס ההודעה של אודורו: כרטיס התור ← האייקון ליד מספר הטלפון
    const smsBox = () => [...D().querySelectorAll('textarea')].find(t => vis(t) && !t.readOnly && t.getAttribute('aria-hidden') !== 'true' && (() => { let p = t; for (let i = 0; p && i < 8; i++, p = p.parentElement) if ([...p.querySelectorAll('button')].some(b => tx(b) === 'שליחה')) return true; return false; })());
    async function openSms(id, d, phone, text) {
      const dg = s => String(s || '').replace(/\D/g, ''), tail = dg(phone).slice(-7); if (tail.length < 7) return 'nophone';
      const open = smsBox(); if (open) closeSms();
      const r = await openCard(id, d, false); if (r !== 'ok') return r;
      const icon = await until(() => { const p = [...D().querySelectorAll('p')].find(e => vis(e) && !e.closest('.rbc-event') && dg(tx(e)).endsWith(tail)); const k = p && [...p.parentElement.children].find(x => x !== p && x.tagName === 'DIV' && x.querySelector('svg')); return k && k.querySelector('svg'); }, 4000);
      if (!icon) return 'stuck'; icon.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
      const t = await until(smsBox, 4000); if (!t) return 'stuck';
      if (text != null) { await wait(200); for (let i = 0; i < 3; i++) { const b = smsBox(); if (!b) return 'stuck'; if (b.value === text) break; Object.getOwnPropertyDescriptor(w.HTMLTextAreaElement.prototype, 'value').set.call(b, text); b.dispatchEvent(new w.Event('input', { bubbles: true })); await wait(250); } const b = smsBox(); if (!b || b.value !== text) return 'text'; }
      return 'ok';
    }
    function closeSms() { const t = smsBox(); if (!t) return; let p = t; while (p && ![...p.querySelectorAll('button')].some(b => tx(b) === 'שליחה')) p = p.parentElement; const b = p && [...p.querySelectorAll('button')].find(x => tx(x) === 'ביטול'); if (b) b.click(); }
    return { openSms, smsBox, closeSms, openNew, openCard, home, closeCard, goDay, shown, form, card, dialog, plus, busy: () => !!(form() || card() || dialog() || smsBox()), stop: () => { guardId++; } };
  });
