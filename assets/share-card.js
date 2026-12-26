/* Saju Studio share loop (P0-1). Standalone: does not edit app.js.
   Privacy: summaries only. Birth date/time, gender and raw names are
   stripped before anything reaches a card, clipboard text or URL hash. */
(function () {
  'use strict';
  var SITE = 'https://saju.chorokong.com/';
  var KINDS = { read: 1, name: 1, fortune: 1, match: 1 };

  function lang() {
    return (document.documentElement.getAttribute('lang') || 'ko').indexOf('en') === 0 ? 'en' : 'ko';
  }
  var STR = {
    ko: { save: '카드 이미지 저장', copy: '공유 문구 복사', share: '공유하기',
      copied: '복사했습니다.', copyFail: '복사에 실패했습니다. 주소창의 링크를 직접 복사해 주세요.',
      invite: '친구에게 궁합 초대 링크 보내기',
      inviteNote: '생년월일 대신 사주 요약만 담깁니다. 다만 링크에는 4주 간지가 담겨 있어 받은 사람이 출생 시점을 좁힐 수 있습니다.',
      shareNote: '이 링크에는 결과 요약만 담겨 있고, 생년월일·시각·입력 원문은 담겨 있지 않습니다. 다만 링크에는 4주 간지가 담겨 있어 받은 사람이 출생 시점을 좁힐 수 있습니다. 링크를 아무에게나 공유하면 이 요약은 보입니다.',
      mine: '나도 내 사주 보기', sharedTitle: '공유된 결과 요약',
      inviteTitle: '궁합 초대', friendBirth: '내 생년월일 (양력)', friendTime: '태어난 시각 (선택)',
      friendName: '상대 이름 (선택)', friendGo: '내 정보로 궁합 보기',
      inviteLimit: '초대 링크에는 보낸 사람의 사주 요약만 있어, 두 사람 점수는 보낸 사람의 입력이 있어야 정확히 계산됩니다. 아래에는 두 사람의 요약을 나란히 보여 드립니다.',
      sender: '보낸 사람 요약', friend: '내 요약', disclaimer: '전통 사주·성명학 참고용 결과입니다.',
      cardTitle: { read: '사주풀이 요약', name: '이름 진단 요약', fortune: '운세 요약', match: '궁합 요약' } },
    en: { save: 'Save card image', copy: 'Copy share text', share: 'Share',
      copied: 'Copied.', copyFail: 'Copy failed. Please copy the link from the address bar.',
      invite: 'Send a compatibility invite link',
      inviteNote: 'Only a saju summary is included, not your birth date. The link does include your four pillars, so whoever receives it can narrow down when you were born.',
      shareNote: 'This link contains only a result summary — no birth date, time, or raw input. The link does include your four pillars, so whoever receives it can narrow down when you were born. Anyone with the link can see this summary.',
      mine: 'See my own saju', sharedTitle: 'Shared result summary',
      inviteTitle: 'Compatibility invite', friendBirth: 'My birth date (solar)', friendTime: 'Birth time (optional)',
      friendName: 'Partner name (optional)', friendGo: 'See compatibility with my details',
      inviteLimit: 'The invite link holds only the sender summary, so an exact two-person score needs the sender input. Both summaries are shown side by side below.',
      sender: 'Sender summary', friend: 'My summary', disclaimer: 'For reference, based on traditional saju and name studies.',
      cardTitle: { read: 'Saju summary', name: 'Name check summary', fortune: 'Fortune summary', match: 'Compatibility summary' } }
  };
  function t(k) { return STR[lang()][k]; }

  /* Strip anything that looks like a birth date/time from summary text. */
  function sanitize(text) {
    return String(text || '')
      .replace(/\d{4}[-./]\d{1,2}[-./]\d{1,2}/g, '')
      .replace(/\d{4}년\s*\d{1,2}월\s*\d{1,2}일/g, '')
      .replace(/\b\d{1,2}:\d{2}\b/g, '')
      .replace(/\s{2,}/g, ' ').trim();
  }
  function cleanSummary(s) {
    s = s || {};
    return {
      v: 1,
      kind: KINDS[s.kind] ? s.kind : 'read',
      title: sanitize(s.title).slice(0, 80),
      lines: (s.lines || []).map(function (l) { return sanitize(l).slice(0, 160); })
        .filter(Boolean).slice(0, 6),
      pillars: (s.pillars || []).map(function (p) { return sanitize(p).slice(0, 4); })
        .filter(Boolean).slice(0, 4)
    };
  }
  function encode(s) {
    var json = JSON.stringify(cleanSummary(s));
    var b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(str) {
    try {
      var b64 = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      return cleanSummary(JSON.parse(decodeURIComponent(escape(atob(b64)))));
    } catch (e) { return null; }
  }
  function shareUrl(s) { return SITE + '#share=' + encode(s); }
  function inviteUrl(s) { return SITE + '#match-invite=' + encode(s); }
  function shareText(s) {
    s = cleanSummary(s);
    return [s.title].concat(s.lines.slice(0, 2)).filter(Boolean).join('\n') + '\n' + shareUrl(s);
  }

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta); done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
  }

  function wrap(ctx, text, x, y, maxW, lh, maxLines) {
    var words = String(text).split(' '), line = '', n = 0;
    for (var i = 0; i < words.length && n < maxLines; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, y); y += lh; n++; line = words[i];
      } else line = test;
    }
    if (line && n < maxLines) { ctx.fillText(line, x, y); y += lh; }
    return y;
  }
  function drawCard(s) {
    s = cleanSummary(s);
    var c = document.createElement('canvas'); c.width = 1200; c.height = 630;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#f6f1e8'; ctx.fillRect(0, 0, 1200, 630);
    ctx.strokeStyle = '#e3d9ca'; ctx.lineWidth = 2; ctx.strokeRect(36, 36, 1128, 558);
    ctx.fillStyle = '#b8342a'; ctx.fillRect(72, 72, 84, 84);
    ctx.fillStyle = '#fffdf8'; ctx.font = '700 52px "Noto Serif KR", serif';
    ctx.textAlign = 'center'; ctx.fillText('命', 114, 132); ctx.textAlign = 'left';
    ctx.fillStyle = '#221c17'; ctx.font = '700 40px "Noto Serif KR", serif';
    ctx.fillText('Saju Studio', 184, 112);
    ctx.font = '28px sans-serif'; ctx.fillStyle = '#574d43';
    ctx.fillText(t('cardTitle')[s.kind] || s.title, 184, 150);
    ctx.fillStyle = '#221c17'; ctx.font = '700 44px "Noto Serif KR", serif';
    var y = wrap(ctx, s.title, 72, 248, 1056, 56, 2);
    ctx.font = '32px sans-serif'; ctx.fillStyle = '#574d43'; y += 14;
    s.lines.slice(0, 4).forEach(function (l) { y = wrap(ctx, '· ' + l, 72, y, 1056, 44, 2); });
    ctx.font = '26px sans-serif'; ctx.fillStyle = '#8b8073';
    ctx.fillText('saju.chorokong.com · ' + t('disclaimer'), 72, 556);
    return c;
  }
  function saveCard(s) {
    var c = drawCard(s);
    function go(url) {
      var a = document.createElement('a');
      a.href = url; a.download = 'saju-studio-card.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    }
    if (c.toBlob) c.toBlob(function (b) { go(URL.createObjectURL(b)); }, 'image/png');
    else go(c.toDataURL('image/png'));
  }

  /* Visible text only: drop hidden .gloss-tip term explanations. */
  function visibleText(el) {
    if (!el) return '';
    var clone = el.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll('.gloss-tip'), function (tip) {
      tip.parentNode.removeChild(tip);
    });
    return clone.textContent;
  }
  function summaryFromDom(kind, container) {
    var lines = [];
    var items = container.querySelectorAll('.easy-summary .easy-list li');
    Array.prototype.forEach.call(items, function (li) {
      var label = li.querySelector('.easy-label'), text = li.querySelector('.easy-text');
      lines.push((visibleText(label) + ' ' + (text ? visibleText(text) : visibleText(li))).trim());
    });
    var head = container.querySelector('.result-head h3');
    var pillars = [];
    Array.prototype.forEach.call(container.querySelectorAll('.pillar-ganji'), function (el) {
      var v = visibleText(el).trim(); if (v && v !== '—') pillars.push(v);
    });
    /* Name tab head contains the raw name: never put it in a summary. */
    var title = kind === 'name' ? t('cardTitle').name
      : sanitize(head ? visibleText(head) : t('cardTitle')[kind]);
    return cleanSummary({ kind: kind, title: title, lines: lines, pillars: pillars });
  }

  function button(label, cls, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'share-btn ' + (cls || ''); b.textContent = label;
    b.addEventListener('click', fn); return b;
  }
  function mount(kind, container) {
    if (!container || container.querySelector('.share-bar')) return;
    var anchor = container.querySelector('.easy-summary');
    if (!anchor) return;
    var s = summaryFromDom(kind, container);
    var bar = document.createElement('div'); bar.className = 'share-bar';
    var status = document.createElement('p');
    status.className = 'share-status'; status.setAttribute('role', 'status');
    bar.appendChild(button(t('save'), '', function () {
      saveCard(s); track('card_save', kind);
    }));
    bar.appendChild(button(t('copy'), '', function () {
      copyText(shareText(s), function (ok) { status.textContent = ok ? t('copied') : t('copyFail'); });
      track('share_click', kind);
    }));
    if (navigator.share) {
      bar.appendChild(button(t('share'), '', function () {
        navigator.share({ title: s.title, text: shareText(s), url: shareUrl(s) }).catch(function () {});
        track('share_click', kind);
      }));
    }
    if (kind === 'read' || kind === 'match') {
      bar.appendChild(button(t('invite'), 'share-btn-invite', function () {
        copyText(inviteUrl(s), function (ok) {
          status.textContent = (ok ? t('copied') + ' ' : '') + t('inviteNote');
        });
        track('share_click', 'match-invite');
      }));
    }
    bar.appendChild(status);
    anchor.parentNode.insertBefore(bar, anchor.nextSibling);
  }
  function track(name, kind) {
    if (window.SajuAnalytics && window.SajuAnalytics.track) window.SajuAnalytics.track(name, { tab: kind });
  }

  function esc(v) {
    return String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function summaryHtml(s, heading) {
    return '<section class="card share-view"><h3>' + esc(heading) + '</h3>' +
      '<p class="share-view-title">' + esc(s.title) + '</p><ul class="easy-list">' +
      s.lines.map(function (l) { return '<li><span class="easy-text">' + esc(l) + '</span></li>'; }).join('') +
      '</ul>' + (s.pillars.length ? '<p class="share-pillars">' + esc(s.pillars.join(' · ')) + '</p>' : '') +
      '</section>';
  }
  function overlay(html) {
    var old = document.getElementById('share-overlay');
    if (old) old.parentNode.removeChild(old);
    var d = document.createElement('div');
    d.id = 'share-overlay'; d.className = 'share-overlay'; d.innerHTML = html;
    var main = document.querySelector('main') || document.body;
    main.insertBefore(d, main.firstChild);
    return d;
  }
  function showShared(s) {
    var d = overlay(summaryHtml(s, t('sharedTitle')) +
      '<p class="share-note">' + esc(t('shareNote')) + '</p>' +
      '<p><a class="share-btn share-btn-link" href="' + SITE + '#tab=read">' + esc(t('mine')) + '</a></p>');
    var bar = document.createElement('div'); bar.className = 'share-bar';
    bar.appendChild(button(t('save'), '', function () { saveCard(s); }));
    d.appendChild(bar);
  }
  function showInvite(s) {
    var d = overlay(summaryHtml(s, t('inviteTitle') + ' — ' + t('sender')) +
      '<p class="share-note">' + esc(t('shareNote')) + ' ' + esc(t('inviteLimit')) + '</p>' +
      '<form id="invite-form" class="share-invite-form" autocomplete="off">' +
      '<label>' + esc(t('friendBirth')) + ' <input id="invite-birth" type="text" inputmode="numeric" maxlength="10" placeholder="1990-05-17" required></label>' +
      '<label>' + esc(t('friendTime')) + ' <input id="invite-time" type="text" inputmode="numeric" maxlength="5" placeholder="07:30"></label>' +
      '<label>' + esc(t('friendName')) + ' <input id="invite-name" type="text"></label>' +
      '<button class="share-btn" type="submit">' + esc(t('friendGo')) + '</button>' +
      '<p class="share-status" role="alert"></p></form><div id="invite-result"></div>');
    d.querySelector('#invite-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var birth = d.querySelector('#invite-birth').value.trim();
      var time = d.querySelector('#invite-time').value.trim();
      var out = d.querySelector('#invite-result');
      var status = d.querySelector('.share-status');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(birth)) { status.textContent = t('friendBirth'); return; }
      var engine = window.SajuEngine;
      if (!engine || !engine.read) { status.textContent = t('inviteLimit'); return; }
      try {
        var res = engine.read({ birth: birth, time: time || undefined });
        var pillars = (res.saju && res.saju.pillars) || {};
        var dm = (res.saju && res.saju.day_master) || {};
        var friend = cleanSummary({ kind: 'match', title: t('friend'),
          lines: [(dm.gan || '') + ' ' + (dm.ko || '')],
          pillars: [pillars.year, pillars.month, pillars.day, pillars.hour].filter(Boolean) });
        out.innerHTML = summaryHtml(friend, t('friend')) +
          '<p class="share-note">' + esc(t('inviteLimit')) + '</p>' +
          '<p><a class="share-btn share-btn-link" href="' + SITE + '#tab=match">' + esc(t('mine')) + '</a></p>';
      } catch (e) { status.textContent = String(e && e.message || e); }
    });
  }
  function handleHash() {
    var h = window.location.hash || '';
    var m = h.match(/^#share=([A-Za-z0-9_-]+)/);
    if (m) { var s = decode(m[1]); if (s) showShared(s); return; }
    m = h.match(/^#match-invite=([A-Za-z0-9_-]+)/);
    if (m) { var s2 = decode(m[1]); if (s2) showInvite(s2); }
  }
  function watch() {
    ['read', 'name', 'fortune', 'match'].forEach(function (kind) {
      var el = document.getElementById(kind + '-results');
      if (!el) return;
      mount(kind, el);
      if (window.MutationObserver) {
        new MutationObserver(function () { mount(kind, el); })
          .observe(el, { childList: true });
      }
    });
    handleHash();
    window.addEventListener('hashchange', handleHash);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();

  window.SajuShare = { encode: encode, decode: decode, cleanSummary: cleanSummary,
    sanitize: sanitize, shareUrl: shareUrl, inviteUrl: inviteUrl,
    shareText: shareText, drawCard: drawCard, mount: mount };
})();
