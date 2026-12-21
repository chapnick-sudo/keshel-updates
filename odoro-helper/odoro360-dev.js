(function(){if(window.__oh360dev)return;window.__oh360dev=1;var st=document.createElement('style');st.textContent=".oh-toggle {\n  position: fixed; top: 8px; left: 12px; z-index: 2147483000;\n  background: #1f6f43; color: #fff; border: 0; border-radius: 18px;\n  padding: 6px 14px; font: bold 13px Arial, sans-serif; cursor: pointer;\n  box-shadow: 0 2px 6px rgba(0,0,0,.25);\n}\n.oh-panel {\n  position: fixed; top: 44px; left: 12px; z-index: 2147483000;\n  width: 380px; max-height: 82vh; overflow-y: auto;\n  background: #fff; color: #222; direction: rtl; text-align: right;\n  font: 13px Arial, sans-serif; border-radius: 10px;\n  box-shadow: 0 6px 24px rgba(0,0,0,.25); border: 1px solid #ccc;\n}\n.oh-hidden { display: none !important; }\n.oh-header { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #1f6f43; color: #fff; font-weight: bold; border-radius: 10px 10px 0 0; }\n.oh-x { background: none; border: 0; color: #fff; font-size: 20px; cursor: pointer; line-height: 1; }\n.oh-tabs { display: flex; border-bottom: 1px solid #ddd; }\n.oh-tab { flex: 1; padding: 8px; border: 0; background: #f4f4f4; cursor: pointer; font: 13px Arial, sans-serif; }\n.oh-tab.oh-active { background: #fff; font-weight: bold; border-bottom: 2px solid #1f6f43; }\n.oh-body { padding: 10px 12px; }\n.oh-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 6px 0; }\n.oh-time-pick { display: inline-flex; align-items: center; gap: 2px; font-weight: bold; }\n.oh-tsel { width: auto !important; padding: 1px 2px; margin: 0; height: auto; font: 13px Arial, sans-serif; }\n.oh-chip { border: 1px solid #1f6f43; color: #1f6f43; background: #fff; border-radius: 12px; padding: 2px 10px; cursor: pointer; font-size: 12px; }\n.oh-chip:hover { background: #e9f5ee; }\n.oh-hint { color: #555; font-size: 12px; margin-bottom: 4px; }\n.oh-list { border: 1px solid #e3e3e3; border-radius: 6px; max-height: 260px; overflow-y: auto; padding: 4px 6px; margin: 6px 0; }\n.oh-item { display: flex; gap: 6px; align-items: center; padding: 3px 0; border-bottom: 1px solid #f1f1f1; cursor: pointer; margin: 0; font-size: 13px; }\n.oh-item input { margin: 0; }\n.oh-time { font-weight: bold; min-width: 40px; }\n.oh-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.oh-st { font-size: 11px; padding: 1px 6px; border-radius: 8px; background: #eee; white-space: nowrap; }\n.oh-st-sent { background: #d9f2df; color: #1d6b33; }\n.oh-st-confirmed { background: #d6e8fb; color: #1a4f8a; }\n.oh-st-pending { background: #eee; color: #555; }\n.oh-warn { font-size: 11px; color: #b00; }\n.oh-empty { color: #777; padding: 8px 0; }\n.oh-select { width: 100%; margin: 0; }\n.oh-text { width: 100%; box-sizing: border-box; font: 13px Arial, sans-serif; direction: rtl; }\n.oh-preview { font-size: 12px; color: #444; background: #fafafa; border-radius: 6px; padding: 4px 6px; margin: 4px 0; white-space: pre-wrap; }\n.oh-preview:empty { display: none; }\n.oh-primary { width: 100%; margin-top: 6px; padding: 8px; background: #1f6f43; color: #fff; border: 0; border-radius: 6px; font: bold 14px Arial, sans-serif; cursor: pointer; }\n.oh-primary:disabled { opacity: .5; cursor: default; }\n.oh-log { font-size: 12px; max-height: 160px; overflow-y: auto; margin-top: 6px; }\n.oh-log:empty { display: none; }\n.oh-good { color: #1d6b33; font-weight: bold; }\n.oh-bad { color: #b00; }\n/* \u05ea\u05d9\u05d1\u05d5\u05ea \u05e1\u05d9\u05de\u05d5\u05df \u05d1\u05d9\u05d5\u05de\u05df \u05d5\u05e4\u05e1 \u05e4\u05e2\u05d5\u05dc\u05d5\u05ea */\ninput.oh-rowcb { margin: 0 0 0 6px !important; vertical-align: middle; cursor: pointer; width: 15px; height: 15px; }\n.oh-bar {\n  position: fixed; bottom: 16px; left: 50%; transform: translateX(-50%); z-index: 2147483000;\n  width: min(460px, calc(100vw - 32px)); direction: rtl; text-align: right;\n  background: #fff; border: 2px solid #1f6f43; border-radius: 12px; padding: 8px 10px;\n  box-shadow: 0 6px 24px rgba(0,0,0,.3); font: 13px Arial, sans-serif; color: #222;\n}\n.oh-bar-top { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }\n.oh-bar-count { font-weight: bold; margin-left: auto; }\n.oh-bar-btn { border: 0; border-radius: 6px; padding: 6px 10px; cursor: pointer; font: bold 13px Arial, sans-serif; color: #fff; }\n.oh-bar-btn:disabled { opacity: .5; }\n.oh-bar-wa { background: #25a35a; }\n.oh-bar-sms { background: #2a6db0; }\n.oh-bar-clear { background: #eee; color: #333; font-weight: normal; }\n.oh-bar-smsbox { margin-top: 8px; display: flex; flex-direction: column; gap: 6px; }\n.oh-bar-smsbox.oh-hidden { display: none !important; }\n\n\n/* \u05ea\u05d2\u05d9\u05d5\u05ea \u05e1\u05e4\u05d9\u05e8\u05ea \u05d4\u05d5\u05d3\u05e2\u05d5\u05ea */\n.oh-badges { display: inline-flex; gap: 3px; margin: 0 4px; vertical-align: middle; white-space: nowrap; }\n.oh-b { display: inline-block; font: bold 10px/1.5 Arial, sans-serif; padding: 0 5px; border-radius: 8px; direction: ltr; }\n.oh-b-wa { background: #dcf5e3; color: #1d6b33; border: 1px solid #9fd8b0; }\n.oh-b-wa.oh-b-strong { background: #25a35a; color: #fff; border-color: #25a35a; }\n.oh-b-sms { background: #dce9f8; color: #1a4f8a; border: 1px solid #a7c4e6; }\n.oh-b-zero { opacity: .35; }\n.oh-legend { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }\n\n.oh-copyid { font: bold 10px/1.4 Arial, sans-serif; padding: 0 5px; margin: 0 2px; border: 1px solid #bbb; border-radius: 6px; background: #f6f6f6; color: #444; cursor: pointer; vertical-align: middle; }\n.oh-copyid:hover { background: #e8e8e8; }\n.oh-copyid.oh-copied { background: #25a35a; color: #fff; border-color: #25a35a; }\n\n/* \u05ea\u05d5\u05e8\u05d9\u05dd \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9\u05d9\u05dd */\ntr.oh-phone-row > td { background: #ffe2a8 !important; }\ntr.oh-phone-row > td:first-child { box-shadow: inset -6px 0 0 #f08c00; }\ntr.oh-phone-row.oh-phone-done > td { background: #e6f4ea !important; }\ntr.oh-phone-row.oh-phone-done > td:first-child { box-shadow: inset -6px 0 0 #25a35a; }\ntr.oh-phone-row.oh-phone-na > td { background: #e4e4e4 !important; color: #777; }\ntr.oh-phone-row.oh-phone-na > td:first-child { box-shadow: inset -6px 0 0 #8a8a8a; }\ntr.oh-phone-na .oh-phone-tag { background: #8a8a8a; }\n.oh-phone-item.oh-pi-na { background: #f0f0f0; border-color: #ccc; opacity: .75; }\n.oh-pi-natag { background: #8a8a8a; color: #fff; font-size: 11px; font-weight: bold; padding: 0 6px; border-radius: 8px; }\n.oh-phone-tag { display: inline-block; font: bold 11px/1.5 Arial, sans-serif; padding: 0 6px; margin: 0 3px; border-radius: 8px; background: #f08c00; color: #fff; white-space: nowrap; vertical-align: middle; }\ntr.oh-phone-done .oh-phone-tag { background: #25a35a; }\n.oh-phone-btn { position: fixed; top: 8px; left: 130px; z-index: 2147483000; border: 0; border-radius: 18px; padding: 6px 14px; font: bold 13px Arial, sans-serif; cursor: pointer; background: #888; color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); }\n.oh-phone-btn.oh-phone-btn-alert { background: #f08c00; animation: oh-pulse 2s infinite; }\n@keyframes oh-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(240,140,0,.6); } 50% { box-shadow: 0 0 0 8px rgba(240,140,0,0); } }\n.oh-phone-pop { position: fixed; top: 44px; left: 12px; z-index: 2147483001; width: 400px; max-height: 80vh; overflow-y: auto; background: #fff; color: #222; direction: rtl; text-align: right; font: 13px Arial, sans-serif; border-radius: 10px; box-shadow: 0 6px 24px rgba(0,0,0,.3); border: 2px solid #f08c00; }\n.oh-phone-pop .oh-header { background: #f08c00; }\n.oh-phone-list { display: flex; flex-direction: column; gap: 4px; }\n.oh-phone-item { border: 1px solid #f3d29a; background: #fff8eb; border-radius: 6px; padding: 5px 7px; }\n.oh-phone-item.oh-pi-done { background: #eef7f0; border-color: #bfe3c9; opacity: .7; }\n.oh-phone-item.oh-pi-done .oh-name { text-decoration: line-through; }\n.oh-phone-item.oh-pi-late { border-color: #d33; background: #fdecec; }\n.oh-pi-main { display: flex; gap: 6px; align-items: center; margin: 0; cursor: pointer; }\n.oh-pi-main input { margin: 0; }\n.oh-pi-latetag { background: #d33; color: #fff; font-size: 11px; font-weight: bold; padding: 0 6px; border-radius: 8px; }\n.oh-pi-actions { display: flex; gap: 6px; align-items: center; margin-top: 3px; padding-right: 20px; }\n.oh-pi-phone { font-weight: bold; color: #444; }\n\n/* \u05e9\u05d5\u05e8\u05ea \u05d4\u05db\u05e4\u05ea\u05d5\u05e8\u05d9\u05dd \u05d4\u05e2\u05dc\u05d9\u05d5\u05e0\u05d4 */\n.oh-dock { position: fixed; top: 8px; left: 12px; z-index: 2147483000; display: flex; gap: 8px; align-items: center; direction: ltr; }\n.oh-dock > button { position: static !important; top: auto !important; left: auto !important; right: auto !important; bottom: auto !important; }\n.oh-teller-btn { border: 0; border-radius: 18px; padding: 6px 14px; font: bold 13px Arial, sans-serif; cursor: pointer; background: #2a6db0; color: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); }\n.oh-teller-btn:hover, .oh-phone-btn:hover, .oh-toggle:hover { filter: brightness(1.1); }\n\n/* \u05d7\u05dc\u05d5\u05df \u05e9\u05dd \u05d5\u05ea\"\u05d6 \u05d1\u05d2\u05d3\u05d5\u05dc */\n.oh-big { position: fixed; inset: 0; z-index: 2147483600; background: rgba(0,0,0,.6); display: flex; align-items: center; justify-content: center; cursor: pointer; direction: rtl; }\n.oh-big-card { background: #fff; color: #111; border-radius: 20px; padding: 36px 48px; max-width: 92vw; text-align: center; box-shadow: 0 12px 48px rgba(0,0,0,.4); font-family: Arial, sans-serif; }\n.oh-big-label { font-size: 22px; color: #666; margin-top: 8px; }\n.oh-big-name { font-size: 72px; font-weight: bold; line-height: 1.15; margin-bottom: 28px; word-break: break-word; }\n.oh-big-id { font-size: 96px; font-weight: bold; letter-spacing: 4px; font-variant-numeric: tabular-nums; line-height: 1.1; }\n.oh-big-hint { font-size: 16px; color: #888; margin-top: 28px; }\n\n/* \u05de\u05e1\u05da \u05d8\u05dc\u05e4\u05d5\u05df */\n@media (max-width: 760px) {\n  .oh-toggle { top: auto; bottom: 14px; left: 14px; padding: 10px 16px; font-size: 15px; }\n  .oh-panel { top: 8px; left: 8px; right: 8px; width: auto; max-height: calc(100vh - 80px); font-size: 15px; }\n  .oh-tab { padding: 12px; font-size: 15px; }\n  .oh-chip { padding: 7px 12px; font-size: 14px; }\n  .oh-item { padding: 9px 0; font-size: 15px; }\n  .oh-item input { width: 20px; height: 20px; }\n  .oh-tsel, .oh-select, .oh-text { font-size: 16px !important; padding: 6px 4px !important; }\n  .oh-primary { padding: 12px; font-size: 16px; }\n  .oh-b { font-size: 12px; }\n  .oh-big-card { padding: 24px 20px; }\n  .oh-big-name { font-size: 40px; }\n  .oh-big-id { font-size: 52px; letter-spacing: 2px; }\n  .oh-dock { top: auto; bottom: 14px; left: 8px; right: 8px; flex-wrap: wrap; }\n  .oh-dock > button { padding: 10px 14px; font-size: 15px; }\n  .oh-phone-btn { top: auto; bottom: 14px; left: auto; right: 14px; padding: 10px 16px; font-size: 15px; }\n  .oh-phone-pop { top: 8px; left: 8px; right: 8px; width: auto; max-height: calc(100vh - 80px); font-size: 15px; }\n  .oh-phone-item { padding: 9px; }\n  .oh-copyid { font-size: 13px; padding: 3px 8px; }\n  input.oh-rowcb { width: 22px; height: 22px; margin-left: 8px !important; }\n  .oh-bar { bottom: 72px; width: calc(100vw - 16px); padding: 10px; font-size: 15px; }\n  .oh-bar-btn { padding: 10px 12px; font-size: 15px; }\n}\n\n/* Odoro Helper \u2014 \u05e2\u05d9\u05e6\u05d5\u05d1 \"\u05e7\u05dc\u05d0\u05e1\u05d9 \u05de\u05e9\u05d5\u05e4\u05e8\" \u05dc\u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 360. \u05d4\u05e6\u05d1\u05e2\u05d9\u05dd \u05de\u05e8\u05d5\u05db\u05d6\u05d9\u05dd \u05db\u05d0\u05df \u05db\u05d3\u05d9 \u05e9\u05d9\u05d4\u05d9\u05d4 \u05e7\u05dc \u05dc\u05e9\u05e0\u05d5\u05ea. */\n:root {\n  --oh-row: 30px;            /* \u05d2\u05d5\u05d1\u05d4 \u05de\u05e9\u05d1\u05e6\u05ea \u05e9\u05dc 5 \u05d3\u05e7\u05d5\u05ea */\n  --oh-line: #dde4ee;\n  --oh-wait-bg: #ffffff;  --oh-wait: #c9d3df;\n  --oh-arr-bg: #fff8e8;   --oh-arr: #f2b33d;\n  --oh-done-bg: #eef8f1;  --oh-done: #2e9e5b;\n  --oh-ns-bg: #fdeeee;    --oh-ns: #d2453c;\n  --oh-phone: #f08c00;    --oh-moked: #2a6db0;\n  --oh-phone-bg: #ffe6c7; /* \u05e8\u05e7\u05e2 \u05e7\u05d1\u05d5\u05e2 \u05dc\u05ea\u05d5\u05e8 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9 */\n  --oh-free-bg: #eaf4fd;  --oh-free: #2f7fc0; /* \u05d7\u05dc\u05d5\u05df \u05e4\u05e0\u05d5\u05d9 */\n  /* \u05e4\u05e1 \u05e2\u05dc\u05d9\u05d5\u05df (\u05db\u05d7\u05d5\u05dc) \u05d5\u05e1\u05e8\u05d2\u05dc \u05e6\u05d3\u05d3\u05d9 (\u05e0\u05d9\u05d9\u05d1\u05d9 \u05db\u05d4\u05d4, \u05d8\u05e7\u05e1\u05d8 \u05dc\u05d1\u05df) */\n  --oh-top: #1d4f8c;  --oh-top2: #2c63a6;\n  --oh-side: #1e3f66; --oh-side-tile: #17324f; --oh-side-on: #2a5182; --oh-side-btn: #2a5182;\n}\n[data-oh-bg=\"top\"] { background-color: var(--oh-top) !important; }\n[data-oh-bg=\"top2\"] { background-color: var(--oh-top2) !important; }\n[data-oh-bg=\"side\"] { background-color: var(--oh-side) !important; }\n[data-oh-bg=\"side-dark\"] { background-color: var(--oh-side-tile) !important; }\n[data-oh-bg=\"side-on\"] { background-color: var(--oh-side-on) !important; }\n[data-oh-bg=\"side-btn\"] { background-color: var(--oh-side-btn) !important; }\n\n/* \u05ea\u05e6\u05d5\u05d2\u05d4 \u05d3\u05d7\u05d5\u05e1\u05d4 */\n/* \u05d7\u05e9\u05d5\u05d1: \u05d2\u05d5\u05d1\u05d4 \u05d6\u05d4\u05d4 \u05d1\u05d3\u05d9\u05d5\u05e7 \u05d1\u05e2\u05de\u05d5\u05d3\u05ea \u05d4\u05e9\u05e2\u05d5\u05ea \u05d5\u05d1\u05e2\u05de\u05d5\u05d3\u05ea \u05d4\u05ea\u05d5\u05e8\u05d9\u05dd, \u05d0\u05d7\u05e8\u05ea \u05d4\u05ea\u05d5\u05e8\u05d9\u05dd \u05de\u05d5\u05e6\u05d2\u05d9\u05dd \u05dc\u05d9\u05d3 \u05e9\u05e2\u05d4 \u05dc\u05d0 \u05e0\u05db\u05d5\u05e0\u05d4 */\nhtml.oh360-day .rbc-timeslot-group { height: var(--oh-row) !important; min-height: var(--oh-row) !important; max-height: var(--oh-row) !important; flex: 0 0 var(--oh-row) !important; box-sizing: border-box !important; overflow: hidden; }\nhtml.oh360-day .rbc-time-gutter .rbc-time-slot { padding: 0 !important; min-height: 0 !important; flex: 1 1 auto !important; }\nhtml.oh360-day .rbc-time-gutter .rbc-label { padding: 2px 6px 0 !important; font-size: 12px !important; line-height: 14px !important; }\nhtml.oh360-day .rbc-day-slot .rbc-time-slot { border-top: 0 !important; }\nhtml.oh360-day .rbc-event { min-height: 0 !important; border-radius: 0 !important; border: 0 !important; box-shadow: none !important; }\n/* \u05e7\u05d5\u05d5\u05d9\u05dd \u05e2\u05d3\u05d9\u05e0\u05d9\u05dd: \u05e7\u05d5 \u05d0\u05d7\u05d3 \u05d3\u05e7 \u05d1\u05d9\u05df \u05de\u05e9\u05d1\u05e6\u05d5\u05ea, \u05d5\u05e8\u05e7\u05e2 \u05dc\u05d1\u05df \u05e9\u05de\u05e1\u05ea\u05d9\u05e8 \u05d0\u05ea \u05d4\u05e4\u05e1\u05d9\u05dd \u05e9\u05dc \u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 \u05d1\u05e8\u05d5\u05d5\u05d7 \u05d4\u05e7\u05d8\u05df \u05d1\u05d9\u05df \u05ea\u05d5\u05e8\u05d9\u05dd */\nhtml.oh360-day .rbc-day-slot .rbc-timeslot-group { background: #fff !important; border-bottom: 1px solid #eef1f5 !important; }\nhtml.oh360-day .rbc-time-gutter .rbc-timeslot-group { border-bottom: 1px solid #eef1f5 !important; }\nhtml.oh360-day .rbc-time-view { border-top-color: #e3e8ef !important; }\nhtml.oh360-day .rbc-event .appointment-container { height: 100% !important; min-height: 0 !important; background: transparent !important; display: flex !important; align-items: flex-start !important; gap: 8px; padding: 3px 6px 0 !important; }\nhtml.oh360-day .rbc-event .appointment-container * { background-color: transparent; }\nhtml.oh360-day .rbc-event .appointment-name { min-height: 0 !important; align-items: center !important; }\nhtml.oh360-day .rbc-event .appointment-name-container, html.oh360-day .rbc-event .appointment-name-container > div { display: flex !important; flex-direction: row !important; align-items: center !important; gap: 8px; min-height: 0 !important; }\nhtml.oh360-day .rbc-event p { font-size: 13px !important; line-height: 1.25 !important; margin: 0 !important; }\nhtml.oh360-day .rbc-event .appointment-phone * { padding-top: 0 !important; padding-bottom: 0 !important; min-height: 0 !important; height: auto !important; font-size: 12px !important; line-height: 20px !important; }\n/* \u05d7\u05dc\u05d5\u05e0\u05d5\u05ea \u05e4\u05e0\u05d5\u05d9\u05d9\u05dd (\u05e9\u05e2\u05d5\u05ea \u05e7\u05d1\u05dc\u05d4 \u05d1\u05dc\u05d9 \u05ea\u05d5\u05e8): \u05e8\u05e7\u05e2 \u05ea\u05db\u05dc\u05ea \u05e2\u05d3\u05d9\u05df \u05e2\u05dd \"\u05e4\u05e0\u05d5\u05d9\", \u05d1\u05de\u05e7\u05d5\u05dd \u05e9\u05dd \u05d4\u05d9\u05d5\u05de\u05df. \u05d4\u05e8\u05e7\u05e2 \u05d4\u05de\u05e4\u05d5\u05e1\u05e4\u05e1 \u05e9\u05dc \u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 \u05e0\u05e9\u05d0\u05e8 \u05de\u05d5\u05e1\u05ea\u05e8 \u05de\u05ea\u05d7\u05ea\u05dd. */\nhtml.oh360-day .available-slot { background: var(--oh-free-bg) !important; }\nhtml.oh360-day .rbc-background-event { background: var(--oh-free-bg) !important; border: 0 !important; box-shadow: none !important; }\nhtml.oh360-day .rbc-background-event * { border: 0 !important; box-shadow: none !important; background: transparent !important; }\nhtml.oh360-day .rbc-background-event .rbc-event-content { font-size: 0 !important; display: flex !important; align-items: center; padding-right: 14px !important; }\nhtml.oh360-day .rbc-background-event .rbc-event-content * { display: none !important; }\nhtml.oh360-day .rbc-background-event .rbc-event-content::after { content: \"\u05e4\u05e0\u05d5\u05d9\"; font: 600 12px Arial, sans-serif; color: var(--oh-free); }\nhtml.oh360-day .rbc-time-gutter .rbc-timeslot-group[data-oh-free] { background: var(--oh-free-bg) !important; }\nhtml.oh360-day .rbc-time-gutter .rbc-timeslot-group[data-oh-free] .rbc-label { color: var(--oh-free) !important; font-weight: bold !important; }\n/* \u05d7\u05e9\u05d5\u05d1: \u05d2\u05dd \u05e1\u05d9\u05de\u05d5\u05e0\u05d9 \"\u05d7\u05dc\u05d5\u05df \u05e4\u05e0\u05d5\u05d9\" \u05d1\u05e8\u05e7\u05e2 \u05de\u05e6\u05d8\u05de\u05e6\u05de\u05d9\u05dd \u05dc\u05d2\u05d5\u05d1\u05d4 \u05d4\u05de\u05e9\u05d1\u05e6\u05ea, \u05d0\u05d7\u05e8\u05ea \u05d4\u05dd \u05d2\u05d1\u05d5\u05d4\u05d9\u05dd \u05de\u05d3\u05d9 \u05d5\u05de\u05db\u05e1\u05d9\u05dd \u05d0\u05ea \u05d4\u05ea\u05d5\u05e8 \u05d4\u05d1\u05d0 */\nhtml.oh360-day .rbc-background-event { min-height: 0 !important; max-height: none !important; overflow: hidden !important; border-radius: 0 !important; padding: 0 !important; }\nhtml.oh360-day .rbc-background-event * { min-height: 0 !important; }\nhtml.oh360-day .available-slot { height: 100% !important; min-height: 0 !important; max-height: 100% !important; }\n\n/* \u05e6\u05d1\u05e2 \u05dc\u05e4\u05d9 \u05de\u05e6\u05d1 \u05d4\u05ea\u05d5\u05e8 */\nhtml.oh360-day .rbc-event[data-oh-st=\"0\"] { background: var(--oh-wait-bg) !important; }\nhtml.oh360-day .rbc-event[data-oh-st=\"1\"] { background: var(--oh-arr-bg) !important; }\nhtml.oh360-day .rbc-event[data-oh-st=\"2\"] { background: var(--oh-done-bg) !important; }\nhtml.oh360-day .rbc-event[data-oh-st=\"3\"] { background: var(--oh-ns-bg) !important; }\nhtml.oh360-day .rbc-event[data-oh-st=\"3\"] .patient-name-container { text-decoration: line-through; color: #a04a45; }\n/* \u05e4\u05e1 \u05e6\u05d1\u05e2 \u05d1\u05e6\u05d3 \u05d4\u05e9\u05d5\u05e8\u05d4 (\u05d4\u05e4\u05e1 \u05e9\u05dc \u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 \u05de\u05d5\u05e1\u05ea\u05e8 \u2014 \u05d4\u05d5\u05d0 \u05d1\u05d2\u05d5\u05d1\u05d4 0) */\nhtml.oh360-day .rbc-event::before { content: \"\"; position: absolute; right: 0; top: 3px; bottom: 3px; width: 5px; border-radius: 3px; background: var(--oh-wait); z-index: 2; }\nhtml.oh360-day .rbc-event[data-oh-st=\"1\"]::before { background: var(--oh-arr); }\nhtml.oh360-day .rbc-event[data-oh-st=\"2\"]::before { background: var(--oh-done); }\nhtml.oh360-day .rbc-event[data-oh-st=\"3\"]::before { background: var(--oh-ns); }\nhtml.oh360-day .rbc-event .appointment-container { padding-right: 12px !important; }\n/* \u05e0\u05d9\u05e7\u05d5\u05d9: \u05d4\u05d0\u05d9\u05d9\u05e7\u05d5\u05df \u05e9\u05dc \u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 (\u05de\u05d5\u05d7\u05dc\u05e3 \u05d1\u05e2\u05d9\u05d2\u05d5\u05dc \u05e9\u05dc\u05e0\u05d5) \u05d5\u05d4\u05de\u05e1\u05d2\u05e8\u05d5\u05ea \u05e1\u05d1\u05d9\u05d1 \u05d4\u05d8\u05dc\u05e4\u05d5\u05df \u05d5\u05d4\u05d0\u05d9\u05d9\u05e7\u05d5\u05e0\u05d9\u05dd */\nhtml.oh360-day .rbc-event .appointment-color-bar, html.oh360-day .rbc-event .appointment-status { display: none !important; }\nhtml.oh360-day .rbc-event .short-app-no-border { border-color: transparent !important; background: transparent !important; box-shadow: none !important; }\nhtml.oh360-day .rbc-event .appointment-phone p { color: #5b6b80 !important; font-variant-numeric: tabular-nums; }\nhtml.oh360-day .rbc-event .patient-name-container p { font-weight: 700 !important; color: #1d2b3a; }\nhtml.oh360-day .rbc-event .appointment-patient-details p { color: #6b7a8c !important; font-size: 12px !important; }\nhtml.oh360-day .rbc-event .appointment-action-buttons svg { opacity: .75; }\n/* \u05ea\u05d5\u05e8 \u05d8\u05dc\u05e4\u05d5\u05e0\u05d9: \u05e8\u05e7\u05e2 \u05db\u05ea\u05d5\u05dd-\u05d0\u05e4\u05e8\u05e1\u05e7 \u05e7\u05d1\u05d5\u05e2 \u05d1\u05db\u05dc \u05de\u05e6\u05d1, \u05db\u05d3\u05d9 \u05e9\u05d9\u05d1\u05dc\u05d5\u05d8 (\u05d4\u05de\u05e6\u05d1 \u05e2\u05e6\u05de\u05d5 \u05de\u05d5\u05e6\u05d2 \u05d1\u05e4\u05e1 \u05d4\u05e6\u05d3 \u05d5\u05d1\u05e2\u05d9\u05d2\u05d5\u05dc) */\nhtml.oh360-day .rbc-event[data-oh-type=\"1\"] { background: var(--oh-phone-bg) !important; }\n\n/* \u05d4\u05db\u05dc\u05d9\u05dd \u05e9\u05dc \u05d4\u05ea\u05d5\u05e1\u05e3 \u05d1\u05db\u05dc \u05e9\u05d5\u05e8\u05d4 */\n.oh360-tools { display: flex; align-items: center; gap: 4px; flex: 0 0 auto; direction: rtl; font: 12px Arial, sans-serif; height: 22px; }\n.oh360-tools input.oh-rowcb { width: 15px; height: 15px; margin: 0 !important; }\n/* \u05e2\u05d9\u05d2\u05d5\u05dc \u05d4\u05e1\u05d8\u05d8\u05d5\u05e1 */\n.oh360-tools .oh360-dot { width: 22px; height: 22px; border-radius: 50%; padding: 0; display: inline-grid; place-items: center; cursor: pointer; border: 2px solid #9aa6b5; background: #fff !important; color: #fff; flex: 0 0 auto; transition: transform .1s; }\n.oh360-tools .oh360-dot:hover { transform: scale(1.12); }\n.oh360-tools .oh360-dot1 { border-color: var(--oh-arr); background: var(--oh-arr) !important; color: #3d2a00; }\n.oh360-tools .oh360-dot2 { border-color: var(--oh-done); background: var(--oh-done) !important; }\n.oh360-tools .oh360-dot3 { border-color: var(--oh-ns); background: var(--oh-ns) !important; }\n.oh360-tools .oh360-dot.oh360-busy { opacity: .45; cursor: progress; }\n.oh360-tools .oh-copyid { background: #f6f6f6 !important; }\n.oh360-tools .oh-copyid.oh-copied { background: #25a35a !important; }\n.oh360-tools .oh-b-sms { background: #dce9f8 !important; }\n.oh360-tools .oh-b-wa { background: #dcf5e3 !important; }\n.oh360-tools .oh-b-wa.oh-b-strong { background: #25a35a !important; }\n.oh360-tools .oh-phone-tag { background: var(--oh-phone) !important; }\n.oh360-tools .oh360-moked { background: var(--oh-moked) !important; }\n.oh360-dock { top: auto !important; bottom: 14px !important; left: 14px !important; }\ninput.oh360-h { width: 52px; padding: 2px 4px; font: 14px Arial, sans-serif; }\n.oh-panel, .oh-phone-pop { top: auto !important; bottom: 60px !important; }\n\n/* \u05e9\u05d5\u05e8\u05d4 \u05e6\u05e8\u05d4 (\u05dc\u05de\u05e9\u05dc \u05db\u05e9\u05d7\u05dc\u05d5\u05df \u05d4\u05ea\u05d5\u05e8 \u05e4\u05ea\u05d5\u05d7 \u05d1\u05e6\u05d3): \u05de\u05e1\u05ea\u05d9\u05e8\u05d9\u05dd \u05db\u05e4\u05ea\u05d5\u05e8\u05d9\u05dd, \u05db\u05d3\u05d9 \u05e9\u05d4\u05e9\u05dd \u05d9\u05d9\u05e9\u05d0\u05e8 \u05e7\u05e8\u05d9\u05d0 */\nhtml.oh360-day .rbc-event { container-type: inline-size; }\n@container (max-width: 820px) { .oh360-tools .oh-copyid { display: none !important; } }\n@container (max-width: 560px) { .oh360-tools .oh-b, .oh360-tools .oh-phone-tag { display: none !important; } }\n\n/* \u05d4\u05dc\u05d5\u05d2\u05d5 \u05e9\u05dc \u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 \u05d4\u05d5\u05d0 \u05ea\u05de\u05d5\u05e0\u05d4 \u05e2\u05dd \u05e8\u05e7\u05e2 \u05db\u05d4\u05d4: \u05de\u05de\u05d6\u05d2\u05d9\u05dd \u05d0\u05d5\u05ea\u05d4 \u05d1\u05db\u05d7\u05d5\u05dc \u05e9\u05dc \u05d4\u05e4\u05e1 */\nimg[src*=\"newBrandLogo\"] { mix-blend-mode: lighten; }\n\n/* \u05e9\u05d5\u05e8\u05ea \u05de\u05e6\u05d1 \u05d1\u05e8\u05d0\u05e9 \u05d4\u05d9\u05d5\u05de\u05df */\n.oh360-summary { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 8px 12px; margin: 4px 0 6px; background: #f8fafd; border: 1px solid #dde4ee; border-radius: 10px; direction: rtl; font: 13px Arial, sans-serif; color: #1d2b3a; }\n.oh360-k { display: inline-flex; align-items: center; gap: 6px; background: #fff; border: 1px solid #dde4ee; border-radius: 10px; padding: 3px 10px; font-weight: bold; }\n.oh360-k b { font-size: 15px; }\n.oh360-k i { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }\n.oh360-i0 { border: 2px solid #9aa6b5; box-sizing: border-box; }\n.oh360-i1 { background: var(--oh-arr); } .oh360-i2 { background: var(--oh-done); } .oh360-i3 { background: var(--oh-ns); }\n.oh360-late { margin-inline-start: auto; display: inline-flex; align-items: center; gap: 8px; border-radius: 10px; padding: 4px 12px; font-weight: bold; font-size: 14px; background: #fff1dc; color: #8a4b00; border: 1px solid #f2c27a; }\n.oh360-late small { font-weight: normal; font-size: 12px; color: #a0692a; }\n.oh360-late.bad { background: #fdeeee; color: #a3231c; border-color: #e9a39e; }\n.oh360-late.bad small { color: #a04a45; }\n.oh360-late.ok { background: #eef8f1; color: #1f7a45; border-color: #a9d8ba; }\n/* \u05d6\u05de\u05df \u05d4\u05de\u05ea\u05e0\u05d4 \u05d5\u05d0\u05d9-\u05d4\u05d2\u05e2\u05d5\u05ea */\n.oh360-tools .oh360-wait { font: bold 11px/16px Arial, sans-serif; border-radius: 9px; padding: 0 7px; border: 1.5px solid var(--oh-arr); background: #fff !important; color: #8a5a00; white-space: nowrap; }\n.oh360-tools .oh360-wait.long { border-color: var(--oh-ns); background: var(--oh-ns) !important; color: #fff; }\n.oh360-tools .oh360-ns { display: inline-grid; place-items: center; min-width: 18px; height: 18px; border-radius: 5px; padding: 0 4px; box-sizing: border-box; font: bold 11px Arial, sans-serif; }\n.oh360-tools .oh360-ns.lo { background: #fff6f5 !important; color: #b85a53; border: 1px solid #f5d0cc; }\n.oh360-tools .oh360-ns.hi { background: #d2453c !important; color: #fff; border: 1px solid #d2453c; }\n@container (max-width: 560px) { .oh360-tools .oh360-ns { display: none !important; } }\n\n/* \u05d9\u05d9\u05e9\u05d5\u05e8: \u05de\u05e9\u05d1\u05e6\u05d5\u05ea \u05d1\u05e8\u05d5\u05d7\u05d1 \u05e7\u05d1\u05d5\u05e2 \u05d1\u05db\u05dc\u05d9\u05dd, \u05d5\u05e8\u05d5\u05d7\u05d1 \u05e7\u05d1\u05d5\u05e2 \u05dc\u05d7\u05dc\u05e7\u05d9\u05dd \u05e9\u05dc \u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 */\nhtml.oh360-day .rbc-event .appointment-container { gap: 10px !important; }\n.oh360-tools { flex: 0 0 auto !important; gap: 5px !important; }\n.oh360-slot { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; height: 20px; overflow: hidden; }\n.oh360-slot.s-ph, .oh360-slot.s-src { width: 16px; }\n.oh360-slot.s-w { width: 28px; }\n.oh360-slot.s-id { width: 30px; }\n.oh360-slot.s-big { width: 26px; }\n.oh360-slot.s-wait { width: 84px; justify-content: flex-start; }\n.oh360-slot.s-ns { width: 26px; }\n.oh360-ic { display: inline-flex; color: #7b889a; }\n.oh360-ic.oh360-src-headset { color: var(--oh-moked); }\n.oh360-ic.oh360-ph { color: var(--oh-phone); }\n.oh360-ic.oh360-ph.closed { color: #9aa6b5; }\nhtml.oh360-day .rbc-event .appointment-name { flex: 0 0 380px !important; width: 380px !important; max-width: 380px !important; overflow: hidden; }\nhtml.oh360-day .rbc-event .appointment-name-container { min-width: 0; overflow: hidden; white-space: nowrap; }\nhtml.oh360-day .rbc-event .appointment-phone { flex: 0 0 150px !important; width: 150px !important; }\nhtml.oh360-day .rbc-event .appointment-comment { flex: 1 1 auto !important; min-width: 0 !important; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\nhtml.oh360-day .rbc-event .appointment-action-buttons { flex: 0 0 auto !important; margin-inline-start: auto; }\n/* \u05e9\u05d5\u05e8\u05d4 \u05e6\u05e8\u05d4 (\u05ea\u05d5\u05e8\u05d9\u05dd \u05db\u05e4\u05d5\u05dc\u05d9\u05dd \u05d6\u05d4 \u05dc\u05e6\u05d3 \u05d6\u05d4, \u05d0\u05d5 \u05d7\u05dc\u05d5\u05df \u05ea\u05d5\u05e8 \u05e4\u05ea\u05d5\u05d7): \u05de\u05e6\u05de\u05e6\u05de\u05d9\u05dd */\n@container (max-width: 1000px) {\n  html.oh360-day .rbc-event .appointment-name { flex-basis: 250px !important; width: 250px !important; max-width: 250px !important; }\n  html.oh360-day .rbc-event .appointment-phone { flex-basis: 110px !important; width: 110px !important; }\n  .oh360-slot.s-wait, .oh360-slot.s-ns { width: auto; }\n}\n@container (max-width: 820px) { .oh360-slot.s-id, .oh360-slot.s-big, .oh360-slot.s-ns { display: none !important; } }\n";document.head.appendChild(st);var s=document.createElement('script');s.textContent="// Odoro Helper \u2014 \u05d2\u05e9\u05e8 \u05dc\u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 360 (\u05e8\u05e5 \u05d1\u05ea\u05d5\u05da \u05d4\u05d3\u05e3 \u05e2\u05e6\u05de\u05d5).\n// \u05e7\u05d5\u05e8\u05d0 \u05d0\u05ea \u05e0\u05ea\u05d5\u05e0\u05d9 \u05d4\u05ea\u05d5\u05e8 \u05de\u05ea\u05d5\u05da \u05e8\u05db\u05d9\u05d1\u05d9 \u05d4\u05d3\u05e3, \u05d5\u05db\u05d5\u05ea\u05d1 \u05d0\u05d5\u05ea\u05dd \u05db\u05de\u05d0\u05e4\u05d9\u05d9\u05e0\u05d9 data-oh-* \u05e2\u05dc \u05db\u05dc \u05ea\u05d5\u05e8 \u05d1\u05d9\u05d5\u05de\u05df,\n// \u05db\u05d3\u05d9 \u05e9\u05d4\u05d7\u05dc\u05e7 \u05d4\u05e8\u05d0\u05e9\u05d9 \u05e9\u05dc \u05d4\u05ea\u05d5\u05e1\u05e3 \u05d9\u05d5\u05db\u05dc \u05dc\u05e7\u05e8\u05d5\u05d0 \u05d0\u05d5\u05ea\u05dd. \u05dc\u05d0 \u05e9\u05d5\u05dc\u05d7 \u05d3\u05d1\u05e8 \u05dc\u05e9\u05d5\u05dd \u05de\u05e7\u05d5\u05dd \u05d5\u05dc\u05d0 \u05de\u05e9\u05e0\u05d4 \u05e0\u05ea\u05d5\u05e0\u05d9\u05dd.\n(() => {\n  if (window.__oh360Bridge) return;\n  window.__oh360Bridge = true;\n\n  const fiberOf = el => { const k = Object.keys(el).find(k => k.startsWith('__reactFiber')); return k ? el[k] : null; };\n  const appOf = el => {\n    let f = fiberOf(el);\n    for (let i = 0; i < 8 && f; i++, f = f.return) if (f.memoizedProps && f.memoizedProps.appointment) return f.memoizedProps.appointment;\n    return null;\n  };\n  const setA = (el, k, v) => { v = v == null ? '' : String(v); if (el.getAttribute(k) !== v) el.setAttribute(k, v); };\n\n  function mark() {\n    document.querySelectorAll('.appointment-container').forEach(c => {\n      const a = appOf(c);\n      if (!a) return;\n      const ev = c.closest('.rbc-event') || c;\n      const p = (a.patients && a.patients[0]) || {};\n      const dt = String(a.displayDateTime || a.dateTime || '');\n      setA(ev, 'data-oh-id', a.id);\n      setA(ev, 'data-oh-cal', a.calId);\n      // \u05e1\u05d8\u05d8\u05d5\u05e1 \u05e9\u05d4\u05ea\u05d5\u05e1\u05e3 \u05db\u05d1\u05e8 \u05d4\u05e6\u05d9\u05d2 \u05de\u05e7\u05d5\u05de\u05d9\u05ea (\u05e0\u05e2\u05d9\u05dc\u05d4): \u05dc\u05d0 \u05d3\u05d5\u05e8\u05e1\u05d9\u05dd \u05d0\u05d5\u05ea\u05d5 \u05d1\u05e0\u05ea\u05d5\u05df \u05d9\u05e9\u05df, \u05e2\u05d3 \u05e9\u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 \u05de\u05ea\u05e2\u05d3\u05db\u05df \u05d0\u05d5 \u05e9\u05e2\u05d1\u05e8\u05d5 2 \u05d3\u05e7\u05d5\u05ea\n      const lock = ev.getAttribute('data-oh-lock');\n      if (lock) {\n        const [ls, lt] = lock.split('|');\n        if (String(a.status) === ls || Date.now() - +lt > 120000) ev.removeAttribute('data-oh-lock');\n      }\n      if (!ev.hasAttribute('data-oh-lock')) setA(ev, 'data-oh-st', a.status);\n      setA(ev, 'data-oh-cf', a.confirmationStatus);\n      setA(ev, 'data-oh-type', a.appointmentTypeId);\n      setA(ev, 'data-oh-src', a.appointmentSource || '');\n      setA(ev, 'data-oh-date', dt.slice(0, 10).replace(/-/g, ''));\n      setA(ev, 'data-oh-time', dt.slice(11, 16));\n      setA(ev, 'data-oh-name', [p.firstName, p.lastName].filter(Boolean).join(' '));\n      setA(ev, 'data-oh-govid', p.govId || p.passportNumber || '');\n      setA(ev, 'data-oh-phone', p.phone || p.additionalPhone || '');\n      setA(ev, 'data-oh-updated', a.lastUpdated || '');\n\n    });\n  }\n  // \u05e8\u05e2\u05e0\u05d5\u05df \u05d4\u05d9\u05d5\u05de\u05df \u05d1\u05dc\u05d9 \u05dc\u05e8\u05e2\u05e0\u05df \u05d0\u05ea \u05d4\u05d3\u05e3: \u05de\u05d1\u05e7\u05e9\u05d9\u05dd \u05de\u05d0\u05d5\u05d3\u05d5\u05e8\u05d5 \u05dc\u05d8\u05e2\u05d5\u05df \u05de\u05d7\u05d3\u05e9 \u05d0\u05ea \u05e0\u05ea\u05d5\u05e0\u05d9 \u05d4\u05d9\u05d5\u05dd\n  let store = null;\n  function findStore() {\n    if (store) return store;\n    const root = document.getElementById('root');\n    const ck = root && Object.keys(root).find(k => k.startsWith('__reactContainer'));\n    // \u05e7\u05d5\u05d3\u05dd \u05dc\u05d0\u05d5\u05e8\u05da \u05e9\u05e8\u05e9\u05e8\u05ea \u05d4\u05d9\u05dc\u05d3\u05d9\u05dd \u05d4\u05e8\u05d0\u05e9\u05d5\u05e0\u05d4 (\u05d4-Provider \u05e0\u05de\u05e6\u05d0 \u05d1\u05d3\u05e8\u05da \u05db\u05dc\u05dc \u05e7\u05e8\u05d5\u05d1 \u05dc\u05e9\u05d5\u05e8\u05e9), \u05d5\u05d0\u05d7\u05e8 \u05db\u05da \u05d7\u05d9\u05e4\u05d5\u05e9 \u05e8\u05d7\u05d1\n    for (let f = ck && root[ck], d = 0; f && d < 300; f = f.child, d++) {\n      const p = f.memoizedProps;\n      if (p && p.store && typeof p.store.dispatch === 'function') return (store = p.store);\n    }\n    const stack = ck ? [root[ck]] : [];\n    for (let n = 0; stack.length && n < 200000; n++) {\n      const f = stack.pop();\n      if (!f) continue;\n      const p = f.memoizedProps;\n      if (p && p.store && typeof p.store.dispatch === 'function') return (store = p.store);\n      if (f.child) stack.push(f.child);\n      if (f.sibling) stack.push(f.sibling);\n    }\n    return null;\n  }\n  document.addEventListener('oh360-refresh', () => {\n    // \u05e8\u05e2\u05e0\u05d5\u05df \u05e9\u05e7\u05d8 \u05e9\u05dc \u05e0\u05ea\u05d5\u05e0\u05d9 \u05d4\u05d9\u05d5\u05dd. \u05d0\u05dd \u05dc\u05d0 \u05e0\u05de\u05e6\u05d0\u05d4 \u05d4\u05d3\u05e8\u05da \u2014 \u05dc\u05d0 \u05e2\u05d5\u05e9\u05d9\u05dd \u05db\u05dc\u05d5\u05dd (\u05dc\u05d0 \u05de\u05e8\u05e2\u05e0\u05e0\u05d9\u05dd \u05d0\u05ea \u05d4\u05d3\u05e3).\n    try { const s = findStore(); if (s) s.dispatch({ type: 'app/forceCalendarRender' }); } catch (_) {}\n  });\n\n  let t;\n  new MutationObserver(() => { clearTimeout(t); t = setTimeout(mark, 150); })\n    .observe(document.documentElement, { childList: true, subtree: true });\n  setInterval(mark, 2000);\n  mark();\n})();\n";document.documentElement.appendChild(s);s.remove();})();
// Odoro Helper — אודורו 360
// תצוגה דחוסה וצבעונית, וואטסאפ חוזר, שינוי סטטוס בלחיצה, תורים טלפוניים, ת"ז.
// הנתונים מגיעים מ-bridge360.js (מאפייני data-oh-* על כל תור). פעולות נשלחות לשרת של אודורו
// באותה הרשאה שהדף עצמו משתמש בה. שום מידע לא נשלח לשום מקום אחר.
(() => {
  if (window.__oh360) return;
  window.__oh360 = true;

  const API = 'https://360api.odoro.co.il/api/calendar';
  const ST_HE = ['מוזמן', 'ממתין', 'התקבל', 'לא הגיע']; // כמו באודורו: מוזמן = עוד לא הגיע, ממתין = הגיע ומחכה
  const DOT_SVG = [
    '',
    '<svg viewBox="0 0 16 16" width="13" height="13"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 4.5V8l2.3 1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 16 16" width="13" height="13"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 16 16" width="12" height="12"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'
  ];
  const CF = { SENT: '12', CONFIRMED: '13', NOSEND: '11' };
  const pad = n => String(n).padStart(2, '0');
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const toMin = s => { const [h, m] = String(s || '0:0').split(':').map(Number); return h * 60 + m; };
  const fmt = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
  const now = () => { const d = new Date(); return { min: d.getHours() * 60 + d.getMinutes(), day: d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) }; };

  const el = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    kids.flat().forEach(k => k != null && k !== '' && e.append(k instanceof Node ? k : document.createTextNode(String(k))));
    return e;
  };
  // שלא ייפתח חלון התור של אודורו בלחיצה על הכפתורים שלנו
  const shield = e => ['pointerdown', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu'].forEach(ev => e.addEventListener(ev, x => x.stopPropagation()));

  // ---------- נתונים ----------
  function rows() {
    return [...document.querySelectorAll('.rbc-event[data-oh-id]')].map(e => ({
      el: e, id: e.dataset.ohId, cal: e.dataset.ohCal, st: e.dataset.ohSt, cf: e.dataset.ohCf,
      phoneAppt: e.dataset.ohType === '1', moked: e.dataset.ohSrc === 'MaccabiMoked', src: e.dataset.ohSrc || '',
      date: e.dataset.ohDate, time: e.dataset.ohTime, start: toMin(e.dataset.ohTime),
      name: e.dataset.ohName || '', govid: e.dataset.ohGovid || '', phone: (e.dataset.ohPhone || '').replace(/\D/g, ''),
      updated: e.dataset.ohUpdated || ''
    })).filter((r, i, a) => a.findIndex(x => x.id === r.id) === i).sort((a, b) => a.start - b.start);
  }

  // ---------- שרת ----------
  async function api(path, body) {
    const token = localStorage.getItem('accessToken');
    if (!token) throw new Error('לא מחובר');
    const res = await fetch(API + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(body)
    });
    if (res.status === 401) throw new Error('ההתחברות פגה — רענן את הדף (F5) ונסה שוב');
    if (!res.ok) throw new Error('השרת החזיר ' + res.status);
    return true;
  }
  // מבקש מאודורו לטעון מחדש את היומן (בלי רענון הדף). הגשר מבצע, ואם לא הצליח — מרענן את הדף.
  // רענון שקט אחד של אודורו, כמה שניות אחרי הפעולה האחרונה (כמה לחיצות ברצף = רענון אחד)
  let refreshT;
  const refreshCal = (ms = 8000) => {
    clearTimeout(refreshT);
    refreshT = setTimeout(() => document.dispatchEvent(new CustomEvent('oh360-refresh')), ms);
  };
  // הצגה מיידית של סטטוס חדש בשורה (צבע ועיגול), לפני שאודורו מתעדכן
  const showLocal = (r, s) => {
    if (s === 1) { const o = loadArr(r.date); o[r.id] = Date.now(); saveArr(r.date, o); }
    r.el.setAttribute('data-oh-lock', s + '|' + Date.now()); r.el.setAttribute('data-oh-st', String(s)); decorate();
  };
  const renderPhoneSoon = () => setTimeout(() => { if (!phonePop.classList.contains('oh-hidden')) renderPhone(); }, 1200);
  const setStatus = (r, s) => api('/update-appointment-status', { AppointmentId: r.id, AppointmentStatus: s, CalendarId: r.cal });
  const resendWa = r => api('/update-appointment-confirmation-active', { CalendarId: r.cal, AppointmentId: r.id, IsConfirmationActive: true });

  // ---------- ספירת וואטסאפ (בדפדפן הזה) ----------
  const WKEY = d => 'oh360-wa-' + d;
  const loadW = d => { try { return JSON.parse(localStorage.getItem(WKEY(d))) || {}; } catch (_) { return {}; } };
  const bumpW = r => { const c = loadW(r.date); c[r.id] = (c[r.id] || 0) + 1; try { localStorage.setItem(WKEY(r.date), JSON.stringify(c)); } catch (_) {} };
  const waCount = r => (r.cf === CF.SENT || r.cf === CF.CONFIRMED ? 1 : 0) + (loadW(r.date)[r.id] || 0);
  try {
    const lim = new Date(Date.now() - 14 * 864e5), ls = lim.getFullYear() + pad(lim.getMonth() + 1) + pad(lim.getDate());
    Object.keys(localStorage).forEach(k => { const m = k.match(/^oh360-wa-(\d{8})$/); if (m && m[1] < ls) localStorage.removeItem(k); });
  } catch (_) {}

  // ---------- העתקה וחלון גדול ----------
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (_) {}
    try { const ta = el('textarea', { style: 'position:fixed;top:-1000px;opacity:0' }); ta.value = t; document.body.append(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (_) { return false; }
  }
  function chip(label, value, title) {
    const b = el('button', { class: 'oh-copyid', type: 'button', title: title || ('העתק ' + value) }, label);
    shield(b);
    b.addEventListener('click', async () => { const ok = await copyText(value); b.textContent = ok ? '✓' : '✗'; b.classList.toggle('oh-copied', ok); setTimeout(() => { b.textContent = label; b.classList.remove('oh-copied'); }, 1200); });
    return b;
  }
  function showBig(name, govid) {
    document.querySelector('.oh-big')?.remove();
    const d = govid.replace(/\D/g, '');
    const g = d.length === 9 ? d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6) : govid;
    const close = () => { box.remove(); document.removeEventListener('keydown', key, true); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
    const box = el('div', { class: 'oh-big', role: 'dialog' }, el('div', { class: 'oh-big-card' },
      el('div', { class: 'oh-big-label' }, 'שם'), el('div', { class: 'oh-big-name' }, name || '—'),
      el('div', { class: 'oh-big-label' }, 'תעודת זהות'), el('div', { class: 'oh-big-id', dir: 'ltr' }, g),
      el('div', { class: 'oh-big-hint' }, 'לחיצה בכל מקום סוגרת')));
    shield(box); box.addEventListener('click', close);
    document.addEventListener('keydown', key, true);
    document.body.append(box);
  }

  // ---------- זמן המתנה ואי-הגעות ----------
  const AKEY = d => 'oh360-arr-' + d;
  const loadArr = d => { try { return JSON.parse(localStorage.getItem(AKEY(d))) || {}; } catch (_) { return {}; } };
  const saveArr = (d, o) => { try { localStorage.setItem(AKEY(d), JSON.stringify(o)); } catch (_) {} };
  const lastSt = {};
  // רושם מתי תור עבר ל"ממתין" (הגיע) (בכל דרך — דרך התוסף או דרך אודורו), כדי למדוד זמן המתנה
  function trackArrivals(list) {
    const byDay = {};
    list.forEach(r => {
      const prev = lastSt[r.id];
      lastSt[r.id] = r.st;
      if (r.st !== '1') return;
      const o = byDay[r.date] || (byDay[r.date] = loadArr(r.date));
      if (!o[r.id] && prev !== undefined && prev !== '1') { o[r.id] = Date.now(); o.__dirty = 1; }
    });
    Object.entries(byDay).forEach(([d, o]) => { if (o.__dirty) { delete o.__dirty; saveArr(d, o); } });
  }
  function waitMinutes(r) {
    if (r.st !== '1') return null;
    let t = loadArr(r.date)[r.id];
    if (!t && r.updated) {
      const m = r.updated.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?/); // אודורו: 21/12/2026 15:32:29
      const u = m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)).getTime() : Date.parse(r.updated);
      if (u && new Date(u).toDateString() === new Date().toDateString()) t = u;
    }
    if (!t) return null;
    const m = Math.floor((Date.now() - t) / 60000);
    return m >= 0 && m < 600 ? m : null;
  }
  // מספר אי-הגעות ברבעון הנוכחי — מהסטטיסטיקה של אודורו (אותה שאילתה שחלון התור משתמש בה).
  // סף "כהה": יותר מאי-הגעה אחת לכל חודש שעבר ברבעון (חודש 1: מעל 1, חודש 2: מעל 2, חודש 3: מעל 3).
  // נשמר בזיכרון של היום, כדי לשאול על כל מטופל פעם אחת ביום בלבד.
  const NKEY = 'oh360-nsq-' + now().day;
  const monthInQuarter = () => (new Date().getMonth() % 3) + 1;
  let nsCache = (() => { try { return JSON.parse(localStorage.getItem(NKEY)) || {}; } catch (_) { return {}; } })();
  const nsPending = new Set();
  const noShows = r => nsCache[r.govid] || 0;
  async function loadNoShows(list) {
    const todo = [...new Set(list.filter(r => r.govid && !(r.govid in nsCache) && !nsPending.has(r.govid)).map(r => r.govid))].slice(0, 80);
    if (!todo.length) return;
    const token = localStorage.getItem('accessToken');
    if (!token) return;
    todo.forEach(g => nsPending.add(g));
    const cal = list.find(r => r.cal)?.cal;
    let changed = false;
    const one = async g => {
      try {
        const res = await fetch('https://360api.odoro.co.il/api/patients/GetPatientStatistics', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ calendarId: cal, patientId: g, periodType: 'currentQtr' })
        });
        if (!res.ok) { nsCache[g] = 0; return; } // לא לשאול שוב על אותו מטופל
        const j = await res.json();
        const d = (j && (j.data || j)) || {};
        nsCache[g] = +d['3'] || 0; // 3 = לא הגיע
        changed = true;
      } catch (_) { nsCache[g] = 0; } finally { nsPending.delete(g); }
    };
    for (let i = 0; i < todo.length; i += 3) await Promise.all(todo.slice(i, i + 3).map(one)); // 3 בכל פעם
    if (changed) {
      try { Object.keys(localStorage).forEach(k => { if (/^oh360-nsq?-\d{8}$/.test(k) && k !== NKEY) localStorage.removeItem(k); }); localStorage.setItem(NKEY, JSON.stringify(nsCache)); } catch (_) {}
      decorate();
    }
  }

  // ---------- אייקונים קטנים: מקור הקביעה ותור טלפוני ----------
  const SVG = {
    headset: '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 9V8a5 5 0 0 1 10 0v1" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="2" y="8.5" width="3" height="4.5" rx="1" fill="currentColor"/><rect x="11" y="8.5" width="3" height="4.5" rx="1" fill="currentColor"/></svg>',
    mobile: '<svg viewBox="0 0 16 16" width="14" height="14"><rect x="4.5" y="1.5" width="7" height="13" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="12" r=".9" fill="currentColor"/></svg>',
    globe: '<svg viewBox="0 0 16 16" width="14" height="14"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    clinic: '<svg viewBox="0 0 16 16" width="14" height="14"><rect x="2" y="3" width="12" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2 6.5h12M5 1.5v3M11 1.5v3M5 9h2M9 9h2M5 11.5h2" stroke="currentColor" stroke-width="1.4"/></svg>',
    ivr: '<svg viewBox="0 0 16 16" width="14" height="14"><rect x="3" y="4" width="10" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="6" cy="8" r="1" fill="currentColor"/><circle cx="10" cy="8" r="1" fill="currentColor"/><path d="M8 1.5V4" stroke="currentColor" stroke-width="1.4"/></svg>',
    phone: '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M4.2 1.8l2 .4.9 3-1.6 1.1a8 8 0 0 0 4.2 4.2l1.1-1.6 3 .9.4 2c-.2.9-1 1.5-1.9 1.5C6.6 13.3 2.7 9.4 2.7 3.7c0-.9.6-1.7 1.5-1.9z" fill="currentColor"/></svg>'
  };
  function sourceIcon(src) {
    const v = String(src || '');
    const [k, t] = /moked|teller/i.test(v) ? ['headset', 'נקבע במוקד הטלפוני (ללא הפסקה)']
      : /app/i.test(v) ? ['mobile', 'נקבע באפליקציה']
      : /online|internet|web/i.test(v) ? ['globe', 'נקבע באתר']
      : /ivr/i.test(v) ? ['ivr', 'נקבע במענה הממוחשב']
      : (!v || /default|calendar/i.test(v)) ? ['clinic', 'נקבע במרפאה']
      : ['globe', 'מקור: ' + v];
    const e = el('span', { class: 'oh360-ic oh360-src-' + k, title: t });
    e.innerHTML = SVG[k];
    return e;
  }

  // ---------- כלים בכל שורה ----------
  const picked = new Set();
  // תצוגת יום בלבד: שם העיצוב והכלים. בשבוע, חודש, רשימה ובמסכים אחרים — לא נוגעים.
  const onCalendar = () => location.pathname.startsWith('/calendar');
  // תצוגת יום לפי סוג התצוגה בכתובת. (כשמסומן "הסתרת חלונות זמן ללא שעות קבלה", היום מחולק לכמה קטעים — זה עדיין יום.)
  const isDay = () => onCalendar() && (/view=day/.test(location.hash) || (!/view=/.test(location.hash) && !!document.querySelector('.rbc-time-view'))) && !!document.querySelector('.rbc-time-view');
  function syncMode() {
    const day = isDay();
    document.documentElement.classList.toggle('oh360-day', day);
    dock.classList.toggle('oh-hidden', !day);
    if (!day) { panel.classList.add('oh-hidden'); phonePop.classList.add('oh-hidden'); }
    if (!day) {
      summary.remove();
      document.querySelectorAll('[data-oh-free]').forEach(g => g.removeAttribute('data-oh-free'));
      document.querySelectorAll('.oh360-tools').forEach(t => t.remove());
      if (picked.size) { picked.clear(); updateBar(); }
    }
    return day;
  }
  function decorate() {
    if (!syncMode()) return;
    const all = rows();
    trackArrivals(all);
    loadNoShows(all);
    markFreeTimes();
    renderSummary(all);
    all.forEach(r => {
      const c = r.el.querySelector('.appointment-container');
      if (!c) return;
      let tools = c.querySelector(':scope > .oh360-tools');
      const wm = waitMinutes(r), ns = noShows(r);
      const sig = [r.st, r.cf, waCount(r), picked.has(r.id), wm, ns].join('|');
      if (tools && tools.dataset.sig === sig) return;
      if (!tools) { tools = el('div', { class: 'oh360-tools' }); shield(tools); c.prepend(tools); }
      tools.dataset.sig = sig;
      const cb = el('input', { type: 'checkbox', class: 'oh-rowcb', title: 'בחר' });
      cb.checked = picked.has(r.id);
      cb.addEventListener('change', () => { cb.checked ? picked.add(r.id) : picked.delete(r.id); updateBar(); });
      // עיגול סטטוס אחד: לחיצה = המצב הבא (מוזמן ← ממתין ← התקבל ← מוזמן), לחיצה ימנית = לא הגיע (ושוב = מוזמן)
      const cur = +r.st || 0;
      const NEXT = { 0: 1, 1: 2, 2: 0, 3: 0 };
      const HINT = ['לחיצה: ממתין (הגיע)', 'לחיצה: התקבל', 'לחיצה: חזרה למוזמן', 'לחיצה: חזרה למוזמן'];
      const dot = el('button', { type: 'button', class: 'oh360-dot oh360-dot' + cur, title: (ST_HE[cur] || '') + ' — ' + HINT[cur] + ' · לחיצה ימנית: לא הגיע' });
      dot.innerHTML = DOT_SVG[cur] || '';
      const go = async s => {
        if (dot.disabled || s === cur) return;
        dot.disabled = true; dot.classList.add('oh360-busy');
        const prev = r.st;
        showLocal(r, s);
        try { await setStatus(r, s); refreshCal(); }
        catch (e) { r.el.removeAttribute('data-oh-lock'); r.el.setAttribute('data-oh-st', prev); decorate(); alert(e.message); }
      };
      dot.addEventListener('click', () => go(NEXT[cur]));
      dot.addEventListener('contextmenu', e => { e.preventDefault(); go(cur === 3 ? 0 : 3); });
      const n = waCount(r);
      // משבצות ברוחב קבוע, כדי שכל השורות יהיו מיושרות גם כשמשבצת ריקה
      const slot = (cls, child) => el('span', { class: 'oh360-slot ' + cls }, child || '');
      const phIc = r.phoneAppt ? (() => { const e = el('span', { class: 'oh360-ic oh360-ph' + (r.st === '2' || r.st === '3' ? ' closed' : ''), title: r.st === '2' ? 'תור טלפוני — טופל' : r.st === '3' ? 'תור טלפוני — לא זמין' : 'תור טלפוני' }); e.innerHTML = SVG.phone; return e; })() : '';
      const big = r.govid ? (() => { const b = el('button', { class: 'oh-copyid', type: 'button', title: 'הצג שם ות"ז בגדול' }, '🔍'); b.addEventListener('click', () => showBig(r.name, r.govid)); return b; })() : '';
      tools.replaceChildren(
        cb,
        dot,
        slot('s-ph', phIc),
        slot('s-src', sourceIcon(r.src)),
        slot('s-w', el('span', { class: 'oh-b oh-b-wa' + (n >= 2 ? ' oh-b-strong' : '') + (n ? '' : ' oh-b-zero'), title: 'וואטסאפים שנשלחו' }, 'W' + n)),
        slot('s-id', r.govid ? chip('ת"ז', r.govid) : ''),
        slot('s-big', big),
        slot('s-wait', wm != null ? el('span', { class: 'oh360-wait' + (wm >= 20 ? ' long' : ''), title: 'זמן בחדר ההמתנה' }, 'ממתין ' + wm + " דק'") : ''),
        slot('s-ns', ns ? (() => { const mq = monthInQuarter(), hi = ns > mq; return el('span', { class: 'oh360-ns ' + (hi ? 'hi' : 'lo'), title: `${ns} אי-הגעות ברבעון הנוכחי (חודש ${mq} ברבעון${hi ? ' — יותר מאחת לחודש' : ''})` }, String(ns)); })() : '')
      );
    });
    updateDock();
  }

  // ---------- סימון השעה בצד כשהמשבצת פנויה ----------
  // משבצת פנויה = יש בה חלון קבלה (רקע של אודורו) ואין עליה תור.
  function markFreeTimes() {
    document.querySelectorAll('.rbc-time-view').forEach(v => {
      const col = v.querySelector('.rbc-day-slot');
      if (!col) return;
      const span = sel => [...col.querySelectorAll(sel)].map(e => e.getBoundingClientRect()).map(r => [r.top, r.bottom]);
      const apps = span('.rbc-event[data-oh-id]'), wins = span('.rbc-background-event');
      const hit = (list, t, b) => list.some(([x, y]) => x < b - 4 && y > t + 4);
      v.querySelectorAll('.rbc-time-gutter .rbc-timeslot-group').forEach(g => {
        const r = g.getBoundingClientRect();
        const free = hit(wins, r.top, r.bottom) && !hit(apps, r.top, r.bottom);
        if (free !== g.hasAttribute('data-oh-free')) free ? g.setAttribute('data-oh-free', '') : g.removeAttribute('data-oh-free');
      });
    });
  }

  // ---------- שורת מצב: מונים ומדד איחור ----------
  const summary = el('div', { class: 'oh360-summary' });
  shield(summary);
  let summarySig = '', scrolled = false;
  function renderSummary(all) {
    const real = all.filter(r => r.govid); // בלי שורות "חסום"
    const cnt = [0, 0, 0, 0]; real.forEach(r => { cnt[+r.st || 0]++; });
    const t = now(), today = real.length && real[0].date === t.day;
    let late = null;
    if (today) {
      // רק תורים מ-3 השעות האחרונות (תורים ישנים שלא סומנו לא נחשבים איחור), ולא אחרי סוף יום הקבלה
      const lastStart = real.length ? Math.max(...real.map(r => r.start)) : 0;
      const first = t.min <= lastStart + 60 && real.find(r => (r.st === '0' || r.st === '1') && r.start <= t.min && r.start >= t.min - 180);
      if (first) late = { min: t.min - first.start, time: first.time };
    }
    const sig = cnt.join(',') + '|' + (today ? (late ? late.min + late.time : 'ok') : '-');
    const anchor = document.querySelector('.rbc-time-view');
    if (anchor && summary.nextElementSibling !== anchor) anchor.parentElement.insertBefore(summary, anchor);
    if (sig !== summarySig) {
      summarySig = sig;
      const k = (cls, label, n) => el('span', { class: 'oh360-k' }, el('i', { class: cls }), label + ' ', el('b', {}, n));
      const dayOver = today && real.length && t.min > Math.max(...real.map(r => r.start)) + 60;
      const lateEl = (!today || dayOver) ? '' : (!late || late.min < 10)
        ? el('span', { class: 'oh360-late ok' }, '✓ בזמן')
        : el('span', { class: 'oh360-late' + (late.min >= 30 ? ' bad' : '') }, `⏱ מאחר ב-${late.min} דק'`, el('small', {}, `התור של ${late.time} עוד לא התקבל`));
      summary.replaceChildren(k('oh360-i0', 'מוזמנים', cnt[0]), k('oh360-i1', 'ממתינים', cnt[1]), k('oh360-i2', 'התקבלו', cnt[2]), k('oh360-i3', 'לא הגיעו', cnt[3]), lateEl);
    }
    // פעם אחת בטעינה: גלילה לתור הבא של היום
    if (!scrolled && today) {
      const next = real.find(r => r.st === '0' || r.st === '1');
      if (next) { scrolled = true; setTimeout(() => next.el.scrollIntoView({ block: 'center' }), 600); }
    }
  }
  setInterval(() => { if (isDay()) decorate(); }, 30000); // עדכון זמני ההמתנה והאיחור

  // ---------- וואטסאפ חוזר ----------
  async function runResend(ids, out) {
    out.replaceChildren();
    const all = rows();
    let ok = 0;
    for (const id of ids) {
      const r = all.find(x => x.id === id);
      if (!r) continue;
      const label = r.time + ' ' + r.name;
      if (r.cf !== CF.SENT && r.cf !== CF.CONFIRMED) { log(out, label + ': התזכורת לא פעילה לתור הזה, דילגתי', 'oh-bad'); continue; }
      try { await resendWa(r); bumpW(r); ok++; log(out, label + ': יישלח שוב'); } catch (e) { log(out, label + ': ' + e.message, 'oh-bad'); if (/התחברות/.test(e.message)) break; }
      await sleep(300);
    }
    log(out, `הסתיים: ${ok} מתוך ${ids.length}. אודורו שולח תוך כחצי דקה.`, ok === ids.length ? 'oh-good' : 'oh-bad');
    if (ok) refreshCal(30000); // אחרי שאודורו שלח, כדי לראות את הסטטוס החדש
  }
  const log = (box, msg, cls = '') => { box.append(el('div', { class: cls }, msg)); box.scrollTop = box.scrollHeight; };

  // ---------- פס פעולות לנבחרים ----------
  const barCount = el('span', { class: 'oh-bar-count' });
  const barOut = el('div', { class: 'oh-log' });
  const btnWa = el('button', { class: 'oh-bar-btn oh-bar-wa' }, '🔁 וואטסאפ מחדש');
  const btnClear = el('button', { class: 'oh-bar-btn oh-bar-clear' }, 'נקה בחירה');
  const bar = el('div', { class: 'oh-bar oh-hidden' }, el('div', { class: 'oh-bar-top' }, barCount, btnWa, btnClear), barOut);
  shield(bar);
  function updateBar() { barCount.textContent = 'נבחרו ' + picked.size; bar.classList.toggle('oh-hidden', !picked.size); }
  btnClear.onclick = () => { picked.clear(); barOut.replaceChildren(); decorate(); updateBar(); };
  btnWa.onclick = async () => {
    const ids = [...picked];
    if (!confirm(`לשלוח שוב וואטסאפ ל-${ids.length} תורים?`)) return;
    btnWa.disabled = true;
    try { await runResend(ids, barOut); } finally { btnWa.disabled = false; }
  };

  // ---------- חלון "וואטסאפ חוזר" לפי שעות ----------
  const panel = el('div', { class: 'oh-panel oh-hidden' });
  shield(panel);
  function renderPanel() {
    const from = el('input', { type: 'number', min: '0', max: '23', class: 'oh360-h', value: '' });
    const to = el('input', { type: 'number', min: '0', max: '24', class: 'oh360-h', value: '' });
    const inclConf = el('input', { type: 'checkbox' }); inclConf.checked = true;
    const onlyOnce = el('input', { type: 'checkbox' }); onlyOnce.checked = true;
    const listBox = el('div', { class: 'oh-list' });
    const out = el('div', { class: 'oh-log' });
    const run = el('button', { class: 'oh-primary' }, 'שלח שוב וואטסאפ');
    let shown = [];
    const draw = () => {
      const a = +from.value * 60, b = +to.value * 60;
      shown = rows().filter(r => r.start >= a && r.start < b && (r.cf === CF.SENT || (inclConf.checked && r.cf === CF.CONFIRMED)) && r.st !== '2' && r.st !== '3' && (!onlyOnce.checked || waCount(r) <= 1));
      listBox.replaceChildren(...(shown.length ? shown.map(r => {
        const cb = el('input', { type: 'checkbox' }); cb.checked = true; cb.dataset.id = r.id;
        return el('label', { class: 'oh-item' }, cb, el('span', { class: 'oh-time' }, r.time), el('span', { class: 'oh-name' }, r.name),
          el('span', { class: 'oh-st ' + (r.cf === CF.CONFIRMED ? 'oh-st-confirmed' : 'oh-st-sent') }, r.cf === CF.CONFIRMED ? 'אישר' : 'לא אישר'));
      }) : [el('div', { class: 'oh-empty' }, 'אין תורים מתאימים בטווח')]));
      run.textContent = `שלח שוב וואטסאפ (${shown.length})`;
    };
    const setH = (a, b) => { from.value = a; to.value = Math.min(24, b); draw(); };
    const h = new Date().getHours();
    [from, to, inclConf, onlyOnce].forEach(x => x.addEventListener('change', draw));
    run.onclick = async () => {
      const ids = [...listBox.querySelectorAll('input:checked')].map(c => c.dataset.id);
      if (!ids.length) return alert('לא נבחרו תורים');
      if (!confirm(`לשלוח שוב וואטסאפ ל-${ids.length} תורים?`)) return;
      run.disabled = true;
      try { await runResend(ids, out); } finally { run.disabled = false; }
    };
    const q = (label, a, b) => el('button', { class: 'oh-chip', onclick: () => setH(a, b) }, label);
    panel.replaceChildren(
      el('div', { class: 'oh-header' }, el('span', {}, 'וואטסאפ חוזר'), el('button', { class: 'oh-x', onclick: () => panel.classList.add('oh-hidden') }, '×')),
      el('div', { class: 'oh-body' },
        el('div', { class: 'oh-row' }, 'משעה ', from, ' עד ', to),
        el('div', { class: 'oh-row' }, q('השעה הקרובה', h, h + 1), q('שעתיים', h, h + 2), q('עד סוף היום', h, 24), q('כל היום', 0, 24)),
        el('label', { class: 'oh-row' }, inclConf, ' כולל מי שכבר אישר'),
        el('label', { class: 'oh-row' }, onlyOnce, ' רק מי שקיבל וואטסאפ פעם אחת'),
        listBox, run, out));
    setH(h, h + 1);
  }

  // ---------- תורים טלפוניים ----------
  const phonePop = el('div', { class: 'oh-phone-pop oh-hidden' });
  shield(phonePop);
  function renderPhone() {
    const list = rows().filter(r => r.phoneAppt), t = now();
    const closed = r => r.st === '2' || r.st === '3';
    const left = list.filter(r => !closed(r)).length;
    const items = list.map(r => {
      const late = !closed(r) && r.date === t.day && r.start + 15 <= t.min;
      const done = el('button', { class: 'oh-copyid', type: 'button', title: 'סמן V באודורו' }, r.st === '2' ? '✓ טופל' : 'סמן טופל');
      if (closed(r)) done.disabled = true;
      done.addEventListener('click', async () => { done.disabled = true; try { showLocal(r, 2); await setStatus(r, 2); refreshCal(); renderPhoneSoon(); } catch (e) { alert(e.message); done.disabled = false; } });
      return el('div', { class: 'oh-phone-item' + (r.st === '2' ? ' oh-pi-done' : '') + (r.st === '3' ? ' oh-pi-na' : '') + (late ? ' oh-pi-late' : '') },
        el('div', { class: 'oh-pi-main' }, el('span', { class: 'oh-time' }, r.time), el('span', { class: 'oh-name' }, r.name),
          late ? el('span', { class: 'oh-pi-latetag' }, 'עבר') : '', r.st === '3' ? el('span', { class: 'oh-pi-natag' }, 'לא זמין') : ''),
        el('div', { class: 'oh-pi-actions' }, r.phone ? el('span', { class: 'oh-pi-phone', dir: 'ltr' }, r.phone) : '',
          r.phone ? chip('טלפון', r.phone) : '', r.govid ? chip('ת"ז', r.govid) : '', done));
    });
    phonePop.replaceChildren(
      el('div', { class: 'oh-header' }, el('span', {}, `תורים טלפוניים — נותרו ${left} מתוך ${list.length}`), el('button', { class: 'oh-x', onclick: () => phonePop.classList.add('oh-hidden') }, '×')),
      el('div', { class: 'oh-body' }, el('div', { class: 'oh-phone-list' }, items.length ? items : el('div', { class: 'oh-empty' }, 'אין תורים טלפוניים ביום הזה'))));
  }

  // ---------- כפתורים עליונים ----------
  const waBtn = el('button', { class: 'oh-toggle' }, '🔁 וואטסאפ חוזר');
  const phoneBtn = el('button', { class: 'oh-phone-btn' }, '📞');
  waBtn.onclick = () => { phonePop.classList.add('oh-hidden'); panel.classList.toggle('oh-hidden'); if (!panel.classList.contains('oh-hidden')) renderPanel(); };
  phoneBtn.onclick = () => { panel.classList.add('oh-hidden'); phonePop.classList.toggle('oh-hidden'); if (!phonePop.classList.contains('oh-hidden')) renderPhone(); };
  function updateDock() {
    const list = rows().filter(r => r.phoneAppt), left = list.filter(r => r.st !== '2' && r.st !== '3').length;
    const txt = list.length ? `📞 טלפוניים ${left}/${list.length}` : '📞 0';
    if (phoneBtn.textContent !== txt) phoneBtn.textContent = txt;
    phoneBtn.classList.toggle('oh-phone-btn-alert', left > 0);
  }
  const dock = el('div', { class: 'oh-dock oh360-dock' }, waBtn, phoneBtn);
  shield(dock);
  document.body.append(dock, panel, phonePop, bar);

  // ---------- צביעת הפס העליון (כחול) והסרגל הצדדי (נייבי כהה) — בכל המסכים ----------
  // כל גוון אפור של 360 מסומן לפי תפקידו, והצבעים עצמם ב-p360.css.
  const TOP = { 'rgb(43, 46, 52)': 'top', 'rgb(75, 77, 82)': 'top2', 'rgb(96, 98, 103)': 'top2' };
  const SIDE = { 'rgb(53, 56, 64)': 'side', 'rgb(31, 33, 36)': 'side-dark', 'rgb(65, 68, 75)': 'side-on', 'rgb(96, 98, 103)': 'side-btn', 'rgb(75, 77, 82)': 'side-btn' };
  const INK = { 'rgb(255, 255, 255)': 'ink', 'rgba(255, 255, 255, 0.204)': 'faint', 'rgb(255, 200, 7)': 'amber', 'rgb(64, 184, 233)': 'blue' };
  const SIDE_KEYS = new Set(Object.values(SIDE));
  function groundOf(e, root) {
    for (let x = e; x && x !== root.parentElement; x = x.parentElement) {
      const k = x.getAttribute('data-oh-bg');
      if (k) return k;
      if (getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)') return 'other';
    }
    return 'other';
  }
  function recolor() {
    const top = document.querySelector('[class*="Header_headerContainer"]');
    const side = document.querySelector('[class*="Sidebar_mainContainer"]')?.parentElement;
    if (top) [top, ...top.querySelectorAll('*')].forEach(e => {
      if (e.hasAttribute('data-oh-bg')) return;
      const k = TOP[getComputedStyle(e).backgroundColor];
      if (k) e.setAttribute('data-oh-bg', k);
    });
    if (!side) return;
    side.setAttribute('data-oh-sideroot', '');
    const all = [side, ...side.querySelectorAll('*')];
    all.forEach(e => {
      if (e.hasAttribute('data-oh-bg')) return;
      const k = SIDE[getComputedStyle(e).backgroundColor];
      if (k) e.setAttribute('data-oh-bg', k);
    });
  }
  let rc;
  new MutationObserver(() => { clearTimeout(rc); rc = setTimeout(recolor, 200); }).observe(document.body, { childList: true, subtree: true });
  setTimeout(recolor, 500);

  window.addEventListener('hashchange', () => setTimeout(decorate, 300));
  let tm;
  new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(decorate, 250); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-oh-st', 'data-oh-cf', 'data-oh-id'] });
  setTimeout(decorate, 800);
})();
