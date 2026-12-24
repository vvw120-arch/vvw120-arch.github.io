/* =========================================================
   茅山元符 · 交互脚本
   所有微信联系方式由 site.config.js 统一配置
   ========================================================= */
(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var wechatId = (cfg.wechatId || '').trim();
  var showWechatId = cfg.showWechatId !== false;
  var wechatQr = (cfg.wechatQr || '').trim();
  var wechatName = cfg.wechatName || '元符道人 · 郑学进道长';
  var note = cfg.note || '添加时请备注「符箓咨询」，便于一对一沟通';
  var inquiryPrefix = cfg.inquiryPrefix || '您好，想咨询茅山符箓相关事宜';

  /* ---------- 二十类符箓（十五类据资料整理，另新增五类） ---------- */
  var TALISMANS = [
    { no: '01', name: '手术 / 大病祈安符', cat: 'health', catLabel: '安康祈福', use: '资料中列为「做手术或者大病者用」，属传统祈安类符箓。' },
    { no: '02', name: '财神符', cat: 'fortune', catLabel: '财运岁运', use: '传统民俗中用于祈求财禄，常与催财符一并提及。' },
    { no: '03', name: '福寿康宁', cat: 'health', catLabel: '安康祈福', use: '资料注明「赠老人延寿」，多用于为长辈祈福祝寿。' },
    { no: '04', name: '百无禁忌', cat: 'health', catLabel: '安康祈福', use: '资料注明可化解小灾小难、化解太岁，属常见护身祈安类。' },
    { no: '05', name: '事业符 · 文昌符', cat: 'career', catLabel: '事业学业', use: '适用于事业编制、老师、考生、学生等求学求职场景。' },
    { no: '06', name: '姻缘合和符', cat: 'relation', catLabel: '姻缘人际', use: '用于增进情侣、夫妻之间的感情合和。' },
    { no: '07', name: '观音送子', cat: 'health', catLabel: '安康祈福', use: '传统求子祈愿类符箓，具体细节请微信沟通。' },
    { no: '08', name: '葫芦倒灾', cat: 'health', catLabel: '安康祈福', use: '资料注明「祛病」，属传统民俗中的祈安消灾说法。' },
    { no: '09', name: '平升三级', cat: 'career', catLabel: '事业学业', use: '资料注明为「升迁符」，多用于祈求职务晋升。' },
    { no: '10', name: '防小人符', cat: 'career', catLabel: '事业学业', use: '资料注明用于化解小人、是非，适合职场人际困扰者咨询。' },
    { no: '11', name: '催桃花符', cat: 'relation', catLabel: '姻缘人际', use: '用于祈求良缘、催动桃花，适合单身求姻缘者了解。' },
    { no: '12', name: '遇贵人符', cat: 'career', catLabel: '事业学业', use: '用于祈求贵人扶助，常与事业符、防小人符一同提及。' },
    { no: '13', name: '催财符', cat: 'fortune', catLabel: '财运岁运', use: '资料注明「催债用」，属财运类符箓，适用场景请微信确认。' },
    { no: '14', name: '转好运符', cat: 'fortune', catLabel: '财运岁运', use: '资料注明用于转化运势、长期运势低迷时咨询。' },
    { no: '15', name: '太岁符', cat: 'fortune', catLabel: '财运岁运', use: '资料注明「化太岁」，岁运逢太岁时常见咨询类别。' },
    { no: '16', name: '钟馗符', cat: 'health', catLabel: '安康祈福', use: '传统民俗中钟馗主镇宅护身、驱邪祈安，具体适用场景请微信沟通。' },
    { no: '17', name: '青龙符', cat: 'health', catLabel: '安康祈福', use: '传统民俗中多与东方青龙、镇宅护身与家宅祈安相关，细节请微信确认。' },
    { no: '18', name: '生意兴隆符', cat: 'fortune', catLabel: '财运岁运', use: '多用于商铺开业、经营顺遂与生意兴隆的传统祈愿，可结合财神符咨询。' },
    { no: '19', name: '百解消灾符', cat: 'health', catLabel: '安康祈福', use: '传统民俗中用于化解诸多禁忌、祈求消灾平安，适用场景请微信沟通。' },
    { no: '20', name: '成功符', cat: 'career', catLabel: '事业学业', use: '多与事业推进、考试求职、心想事成的传统祈愿相关，具体请微信咨询。' }
  ];

  var grid = document.getElementById('talismanGrid');
  var filterBar = document.getElementById('filterBar');

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderTalismans(filter) {
    if (!grid) return;
    var list = filter === 'all' ? TALISMANS : TALISMANS.filter(function (t) { return t.cat === filter; });
    grid.innerHTML = list.map(function (t, i) {
      return '<article class="talisman-card" style="animation-delay:' + (i * 0.035).toFixed(2) + 's">' +
        '<div class="talisman-meta"><span class="talisman-no">' + t.no + '</span>' +
        '<span class="talisman-cat">' + escapeHtml(t.catLabel) + '</span></div>' +
        '<h3 class="talisman-name">' + escapeHtml(t.name) + '</h3>' +
        '<p class="talisman-use">' + escapeHtml(t.use) + '</p>' +
        '<button class="talisman-ask" type="button" data-inquire="' + escapeHtml(t.name) + '">微信咨询此符 <span aria-hidden="true">→</span></button>' +
        '</article>';
    }).join('');
  }
  renderTalismans('all');

  if (filterBar) {
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-tab');
      if (!btn) return;
      filterBar.querySelectorAll('.filter-tab').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderTalismans(btn.getAttribute('data-filter'));
    });
  }

  /* ---------- 微信二维码卡片 ---------- */
  function qrMarkup() {
    if (wechatQr) {
      return '<div class="qr-box"><img src="' + escapeHtml(wechatQr) + '" alt="元符道场请符对接微信二维码"></div>';
    }
    return '<div class="qr-box"><div class="qr-placeholder"><strong>微信二维码</strong><small>将二维码图片放入 assets/images/ 并在 site.config.js 中填写路径即可显示</small></div></div>';
  }

  function contactCardMarkup(showHint) {
    return '<div class="qr-card">' +
      '<p class="qr-card-head">' + escapeHtml(wechatName) + '</p>' +
      '<p class="qr-card-sub">扫码添加 · 一对一沟通</p>' +
      qrMarkup() +
      (showWechatId ? '<div class="qr-id-row"><span>微信号</span><strong>' + (wechatId ? escapeHtml(wechatId) : '待填写') + '</strong>' +
      (wechatId ? '<button class="btn-copy" type="button" data-copy-wechat>复制</button>' : '') + '</div>' : '') +
      '<p class="qr-note">' + escapeHtml(note) + '</p>' +
      (showHint && !wechatId ? '<p class="qr-config-hint">配置提示：在 site.config.js 填写 wechatId 与 wechatQr 后，此处将自动替换为真实微信信息。</p>' : '') +
      '</div>';
  }

  var contactCard = document.getElementById('contactCard');
  if (contactCard) contactCard.innerHTML = contactCardMarkup(true);
  if (showWechatId) {
    document.querySelectorAll('[data-copy-wechat][hidden], .modal-id-row[hidden]').forEach(function (el) {
      el.removeAttribute('hidden');
    });
  }

  /* ---------- 通用提示 ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-show'); }, 2600);
  }

  function copyText(text, successMsg) {
    if (!text) { showToast('请先在 site.config.js 中填写微信号'); return; }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(successMsg); }
      catch (err) { showToast('复制失败，请手动复制：' + text); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { showToast(successMsg); }, fallback);
    } else {
      fallback();
    }
  }

  function buildInquiry(topic) {
    return inquiryPrefix + (topic ? '：想了解【' + topic + '】的相关情况，请道长答疑。' : '，请道长答疑。');
  }

  /* ---------- 微信弹窗 ---------- */
  var modal = document.getElementById('wechatModal');
  var modalQr = document.getElementById('modalQr');
  var modalId = document.getElementById('modalWechatId');
  var modalNote = document.getElementById('modalNote');
  var modalTemplate = document.getElementById('modalTemplate');
  var lastFocused = null;

  function openWechatModal(topic) {
    if (!modal) return;
    lastFocused = document.activeElement;
    if (modalQr) modalQr.innerHTML = qrMarkup();
    if (modalId && showWechatId) modalId.textContent = wechatId || '待填写（见 site.config.js）';
    if (modalNote) modalNote.textContent = note;
    if (modalTemplate) modalTemplate.textContent = buildInquiry(topic);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }
  function closeWechatModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  document.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-open-wechat]');
    if (openBtn) { openWechatModal(); return; }

    var inquireBtn = e.target.closest('[data-inquire]');
    if (inquireBtn) { openWechatModal(inquireBtn.getAttribute('data-inquire')); return; }

    var copyWechatBtn = e.target.closest('[data-copy-wechat]');
    if (copyWechatBtn) { if (showWechatId) copyText(wechatId, '微信号已复制：' + wechatId); return; }

    var copyTemplateBtn = e.target.closest('[data-copy-template]');
    if (copyTemplateBtn && modalTemplate) { copyText(modalTemplate.textContent, '咨询开场语已复制'); return; }

    if (e.target.closest('[data-close-modal]')) { closeWechatModal(); return; }
  });

  /* ---------- 图片灯箱 ---------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxItems = [];
  var lightboxIndex = 0;

  function collectLightboxItems() {
    lightboxItems = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  }
  collectLightboxItems();

  function showLightbox(index) {
    if (!lightboxItems.length || !lightbox) return;
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    var item = lightboxItems[lightboxIndex];
    lightboxImg.src = item.getAttribute('data-lightbox');
    lightboxImg.alt = item.getAttribute('data-caption') || '展示图片';
    lightboxCaption.textContent = item.getAttribute('data-caption') || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lightboxImg.removeAttribute('src');
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-lightbox]');
    if (trigger) {
      collectLightboxItems();
      showLightbox(lightboxItems.indexOf(trigger));
      return;
    }
    if (e.target.closest('.lightbox-prev')) { showLightbox(lightboxIndex - 1); return; }
    if (e.target.closest('.lightbox-next')) { showLightbox(lightboxIndex + 1); return; }
    if (e.target.closest('[data-close-lightbox]')) { closeLightbox(); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeWechatModal(); closeLightbox(); }
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
    }
  });

  /* ---------- FAQ 折叠 ---------- */
  var faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.addEventListener('click', function (e) {
      var q = e.target.closest('.faq-q');
      if (!q) return;
      var item = q.closest('.faq-item');
      var willOpen = !item.classList.contains('is-open');
      faqList.querySelectorAll('.faq-item').forEach(function (el) {
        el.classList.remove('is-open');
        var btn = el.querySelector('.faq-q');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* ---------- 移动端菜单 ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 导航滚动状态与高亮 ---------- */
  var header = document.getElementById('siteHeader');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    var y = window.scrollY + 140;
    var current = '';
    document.querySelectorAll('main section[id]').forEach(function (sec) {
      if (sec.offsetTop <= y) current = sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---------- 滚动显现 ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.06 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
