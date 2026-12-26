/* ส่วนเสริมการใช้งานสไลด์: คำแนะนำ แถบควบคุม เมนูข้ามบท แถบความคืบหน้า และวิดีโอนำเสนอ */
(function () {
  'use strict';
  if (window.__deckUx || /[?&]view=/.test(location.search)) return;
  window.__deckUx = true;

  var VIDEO_ID = 'RnpAwaFZzvw';
  var SEEN_KEY = 'mbu101-help-seen';

  function init() {
    var parent = document.querySelector('.bespoke-marp-parent') || document.body;
    var sections = document.querySelectorAll('svg[data-marpit-svg] section[id]');
    var total = sections.length;
    if (!total) return;

    var style = document.createElement('style');
    style.textContent = [
      ':root{--ux-bar:56px}',
      '.bespoke-marp-parent{bottom:var(--ux-bar)!important;height:auto!important}',
      '.bespoke-marp-osc{display:none!important}',
      '.ux,.ux *{box-sizing:border-box;font-family:Sarabun,Prompt,"Noto Sans Thai",sans-serif}',
      '.ux-bar{position:fixed;left:0;right:0;bottom:0;height:var(--ux-bar);z-index:1000;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 8px;background:#0b1d36;border-top:1px solid #c9a550}',
      '.ux-progress{position:absolute;left:0;top:-4px;height:4px;width:0;background:linear-gradient(90deg,#c9a550,#f7e3a6);transition:width .25s}',
      '.ux button{cursor:pointer;border:1px solid #c9a550;border-radius:999px;background:#14315a;color:#f7e3a6;font-size:16px;font-weight:700;line-height:1;min-height:40px;padding:0 16px;white-space:nowrap}',
      '.ux button:hover{background:#1d416c}',
      '.ux button:focus-visible{outline:3px solid #fff;outline-offset:2px}',
      '.ux button.ux-gold{background:linear-gradient(135deg,#f7e3a6,#d4a94f);color:#14283f}',
      '.ux button:disabled{opacity:.4;cursor:default}',
      '.ux-count{color:#f8f1de;font-size:15px;min-width:64px;text-align:center;font-variant-numeric:tabular-nums}',
      '.ux-back{position:fixed;inset:0;z-index:1100;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,12,24,.72)}',
      '.ux-back[hidden],.ux-video[hidden]{display:none}',
      '.ux-card{width:min(560px,100%);max-height:100%;overflow:auto;background:#fbf5e6;color:#14283f;border:2px solid #c9a550;border-radius:18px;padding:20px 22px;box-shadow:0 20px 60px rgba(0,0,0,.5)}',
      '.ux-card h2{margin:0 0 12px;font-size:22px;color:#14283f}',
      '.ux-card ul{margin:0 0 18px;padding-left:20px;font-size:17px;line-height:1.7}',
      '.ux-group{margin-bottom:12px}',
      '.ux .ux-card .ux-chapter,.ux .ux-card .ux-sub{display:block;width:100%;text-align:left;white-space:normal;line-height:1.4;padding:8px 14px;border-radius:10px}',
      '.ux .ux-card .ux-sub{margin-top:4px;background:transparent;color:#14283f;border-color:rgba(201,165,80,.5);font-weight:400;font-size:15px}',
      '.ux .ux-card .ux-sub:hover{background:#f1e6c8}',
      '.ux .ux-card [aria-current="true"]{box-shadow:0 0 0 3px #14283f}',
      '.ux-video{position:fixed;z-index:900;background:#000;border:2px solid #c9a550;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.5)}',
      '.ux-video iframe{display:block;width:100%;height:100%;border:0;border-radius:8px}',
      '.ux .ux-video button{position:absolute;right:-10px;top:-14px;min-height:28px;width:28px;padding:0}',
      '@media (max-width:480px){.ux-bar{gap:5px}.ux button{font-size:14px;padding:0 11px}.ux-count{min-width:52px;font-size:13px}.ux-label{display:none}}',
      '@media print{.ux{display:none!important}}'
    ].join('\n');
    document.head.appendChild(style);

    var root = document.createElement('div');
    root.className = 'ux';
    root.innerHTML =
      '<nav class="ux-bar" aria-label="ควบคุมสไลด์"><div class="ux-progress"></div>' +
      '<button type="button" data-act="prev" aria-label="หน้าก่อนหน้า">◀<span class="ux-label"> ก่อนหน้า</span></button>' +
      '<button type="button" data-act="menu">☰ เลือกบท</button>' +
      '<span class="ux-count" aria-live="polite"></span>' +
      '<button type="button" data-act="next" class="ux-gold" aria-label="ถัดไป"><span class="ux-label">ถัดไป </span>▶</button>' +
      '<button type="button" data-act="help" aria-label="วิธีใช้งาน">?</button></nav>' +
      '<div class="ux-back" data-dialog="help" hidden><div class="ux-card" role="dialog" aria-modal="true" aria-label="วิธีใช้งาน">' +
      '<h2>วิธีดูสไลด์</h2><ul></ul><button type="button" data-act="close" class="ux-gold">เข้าใจแล้ว</button></div></div>' +
      '<div class="ux-back" data-dialog="menu" hidden><div class="ux-card" role="dialog" aria-modal="true" aria-label="เลือกบท">' +
      '<h2>ไปยังบทที่ต้องการ</h2><div class="ux-list"></div><button type="button" data-act="close">ปิด</button></div></div>' +
      '<div class="ux-video" hidden><button type="button" data-act="video-close" aria-label="ปิดวิดีโอ">✕</button></div>';
    document.body.appendChild(root);

    var $ = function (s) { return root.querySelector(s); };
    var count = $('.ux-count'), progress = $('.ux-progress'), video = $('.ux-video');
    var help = $('[data-dialog="help"]'), menu = $('[data-dialog="menu"]');
    var playing = false, dismissed = false, frame = null, page = 1, opener = null;

    var touch = window.matchMedia('(pointer: coarse)').matches;
    help.querySelector('ul').innerHTML = (touch
      ? ['<b>ปัดไปทางซ้าย</b> หรือกด ▶ เพื่อไปหน้าถัดไป', '<b>ปัดไปทางขวา</b> หรือกด ◀ เพื่อย้อนกลับ']
      : ['กดปุ่มลูกศร <b>→</b> หรือปุ่ม ▶ เพื่อไปหน้าถัดไป', 'กดปุ่มลูกศร <b>←</b> หรือปุ่ม ◀ เพื่อย้อนกลับ']
    ).concat(['บางหน้าข้อความขึ้นทีละข้อ ให้กดถัดไปต่อจนครบ', 'กด <b>☰ เลือกบท</b> เพื่อข้ามไปบทอื่นได้ทันที'])
      .map(function (t) { return '<li>' + t + '</li>'; }).join('');

    /* เมนูสร้างจากลิงก์ในหน้าสารบัญ เพื่อให้เลขหน้าตรงกันเสมอ */
    var list = $('.ux-list');
    function item(parentEl, cls, text, target) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.textContent = text.replace(/^\s*•\s*/, '');
      b.dataset.page = target;
      parentEl.appendChild(b);
    }
    item(list, 'ux-chapter ux-group', 'หน้าแรก', 1);
    document.querySelectorAll('section[id="3"] .toc-card').forEach(function (card) {
      var group = document.createElement('div');
      group.className = 'ux-group';
      card.querySelectorAll('a[href^="#"]').forEach(function (a) {
        item(group, a.classList.contains('toc-main') ? 'ux-chapter' : 'ux-sub', a.textContent, a.getAttribute('href').slice(1));
      });
      list.appendChild(group);
    });
    item(list, 'ux-chapter ux-group', 'หน้าสุดท้าย (ขอบคุณ)', total);

    function open(dialog) {
      opener = document.activeElement;
      dialog.hidden = false;
      if (dialog === menu) {
        var current = null;
        list.querySelectorAll('button').forEach(function (b) {
          b.removeAttribute('aria-current');
          if (+b.dataset.page <= page) current = b;
        });
        if (current) { current.setAttribute('aria-current', 'true'); current.scrollIntoView({ block: 'center' }); }
      }
      dialog.querySelector('[data-act="close"]').focus({ preventScroll: true });
      place();
    }
    function closeDialogs() {
      if (!help.hidden) { try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) {} }
      help.hidden = menu.hidden = true;
      if (opener && opener.blur) opener.blur();
      place();
    }

    function command(name) {
      if (!frame) return;
      frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func: name, args: [] }), '*');
    }
    function makeFrame() {
      frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + VIDEO_ID + '?rel=0&playsinline=1&enablejsapi=1';
      frame.title = 'วิดีโอนำเสนอฉบับเต็ม';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.addEventListener('load', function () {
        frame.contentWindow.postMessage(JSON.stringify({ event: 'listening' }), '*');
      });
      video.appendChild(frame);
    }
    window.addEventListener('message', function (e) {
      if (!frame || e.source !== frame.contentWindow) return;
      var data;
      try { data = JSON.parse(e.data); } catch (err) { return; }
      var state = data.event === 'onStateChange' ? data.info : data.info && data.info.playerState;
      if (typeof state !== 'number') return;
      playing = state === 1 || state === 3;
    });

    /* หน้าแรก: จอเล็กในพื้นที่ว่างด้านซ้าย, หน้าอื่น: แสดงมุมจอเฉพาะเมื่อกำลังเล่น */
    function place() {
      var show = help.hidden && menu.hidden && !dismissed && (page === 1 || playing);
      video.hidden = !show;
      if (!show) return;
      if (!frame) makeFrame();
      var box = parent.getBoundingClientRect();
      var w = Math.min(box.width, box.height * 16 / 9), h = w * 9 / 16;
      var left = box.left + (box.width - w) / 2, top = box.top + (box.height - h) / 2;
      var below = box.height - (top - box.top) - h;
      var vw, x, y;
      if (below > 130) {
        vw = Math.min(box.width - 24, 360, (below - 24) * 16 / 9);
        x = box.left + (box.width - vw) / 2; y = top + h + 16;
      } else if (page === 1) {
        vw = Math.max(140, w * 0.25);
        x = left + w * 0.083; y = top + h * 0.917 - vw * 9 / 16;
      } else {
        vw = Math.max(160, w * 0.2);
        x = left + w - vw - 12; y = top + h - vw * 9 / 16 - 12;
      }
      video.style.width = vw + 'px';
      video.style.height = (vw * 9 / 16) + 'px';
      video.style.left = x + 'px';
      video.style.top = y + 'px';
    }

    function update() {
      var active = document.querySelector('svg.bespoke-marp-active section[id]');
      var next = active ? +active.id : (+location.hash.slice(1) || 1);
      if (next !== page) {
        if (next === 1) dismissed = false;
        page = next;
      }
      count.textContent = page + ' / ' + total;
      progress.style.width = (page / total * 100) + '%';
      $('[data-act="prev"]').disabled = page === 1;
      place();
    }

    function osc(name) {
      var b = document.querySelector('[data-bespoke-marp-osc="' + name + '"]');
      if (b) b.click();
      else location.hash = '#' + Math.min(total, Math.max(1, page + (name === 'next' ? 1 : -1)));
    }

    root.addEventListener('click', function (e) {
      if (e.target.classList.contains('ux-back')) return closeDialogs();
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.page) { closeDialogs(); location.hash = '#' + b.dataset.page; return; }
      var act = b.dataset.act;
      if (act === 'prev' || act === 'next') { osc(act); b.blur(); }
      else if (act === 'menu') open(menu);
      else if (act === 'help') open(help);
      else if (act === 'close') closeDialogs();
      else if (act === 'video-close') { command('pauseVideo'); playing = false; dismissed = true; place(); }
    });
    window.addEventListener('keydown', function (e) {
      var modal = !help.hidden || !menu.hidden;
      if (modal && e.key === 'Escape') closeDialogs();
      if (modal || (root.contains(e.target) && (e.key === 'Enter' || e.key === ' '))) e.stopImmediatePropagation();
    }, true);
    window.addEventListener('wheel', function (e) {
      if (root.contains(e.target)) e.stopImmediatePropagation();
    }, true);

    new MutationObserver(update).observe(parent, { subtree: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('hashchange', update);
    window.addEventListener('resize', function () { place(); });
    window.dispatchEvent(new Event('resize'));
    update();

    var seen = false;
    try { seen = localStorage.getItem(SEEN_KEY) === '1'; } catch (e) {}
    if (!seen) open(help);
  }

  if (document.readyState === 'complete') setTimeout(init, 0);
  else window.addEventListener('load', init);
})();
