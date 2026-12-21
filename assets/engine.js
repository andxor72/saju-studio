// Saju Studio engine — deterministic, browser-only. Data: window.SAJU_RAW_DATA (assets/data.js).
(function () {
'use strict';
var RAW = (typeof window !== 'undefined' && window.SAJU_RAW_DATA) || {};
var GAN = '甲乙丙丁戊己庚辛壬癸', JI = '子丑寅卯辰巳午未申酉戌亥';
var GAN_ELEMENT = {甲:'wood',乙:'wood',丙:'fire',丁:'fire',戊:'earth',己:'earth',庚:'metal',辛:'metal',壬:'water',癸:'water'};
var JI_ELEMENT = {子:'water',丑:'earth',寅:'wood',卯:'wood',辰:'earth',巳:'fire',午:'fire',未:'earth',申:'metal',酉:'metal',戌:'earth',亥:'water'};
var GAN_KO = {甲:'갑목',乙:'을목',丙:'병화',丁:'정화',戊:'무토',己:'기토',庚:'경금',辛:'신금',壬:'임수',癸:'계수'};
var ELEMENTS = ['wood','fire','earth','metal','water'];
var EL_HANJA = {wood:'木',fire:'火',earth:'土',metal:'金',water:'水'};
var EL_KO = {wood:'목',fire:'화',earth:'토',metal:'금',water:'수'};
var GENERATES = {wood:'fire',fire:'earth',earth:'metal',metal:'water',water:'wood'};
var CONTROLS = {wood:'earth',earth:'water',water:'fire',fire:'metal',metal:'wood'};
var YANG_GAN = '甲丙戊庚壬';
var HIDDEN = {子:[['癸',0.8]],丑:[['己',0.8],['癸',0.2],['辛',0.1]],寅:[['甲',0.8],['丙',0.2],['戊',0.1]],卯:[['乙',0.8]],辰:[['戊',0.8],['乙',0.2],['癸',0.1]],巳:[['丙',0.8],['庚',0.2],['戊',0.1]],午:[['丁',0.8],['己',0.2]],未:[['己',0.8],['丁',0.2],['乙',0.1]],申:[['庚',0.8],['壬',0.2],['戊',0.1]],酉:[['辛',0.8]],戌:[['戊',0.8],['辛',0.2],['丁',0.1]],亥:[['壬',0.8],['甲',0.2]]};
var JIE = [[285,1,11,'소한','축월'],[315,2,0,'입춘','인월'],[345,3,1,'경칩','묘월'],[15,4,2,'청명','진월'],[45,5,3,'입하','사월'],[75,6,4,'망종','오월'],[105,7,5,'소서','미월'],[135,8,6,'입추','신월'],[165,9,7,'백로','유월'],[195,10,8,'한로','술월'],[225,11,9,'입동','해월'],[255,0,10,'대설','자월']];
var DISCLAIMER = '이 결과는 전통 사주·성명학 요소를 참고한 문화적 안내이며, 전문적인 작명·개명·의료·투자·법률 조언이 아닙니다. 유파에 따라 해석이 다릅니다.';
function round(x, n) {
  if (!isFinite(x) || x === 0) return x;
  var neg = x < 0, s = Math.abs(x).toFixed(100);
  var dot = s.indexOf('.'), intPart = dot >= 0 ? s.slice(0, dot) : s;
  var frac = dot >= 0 ? s.slice(dot + 1) : '';
  while (frac.length < n) frac += '0';
  var keep = frac.slice(0, n), rest = frac.slice(n);
  var up = false;
  if (rest.length) {
    if (rest[0] > '5') up = true;
    else if (rest[0] === '5') {
      if (/[1-9]/.test(rest.slice(1))) up = true;
      else {
        var last = keep.length ? keep.charAt(keep.length - 1) : intPart.charAt(intPart.length - 1);
        up = ((+last) % 2) === 1;
      }
    }
  }
  var digits = intPart + keep;
  if (up) {
    var arr = digits.split(''), carry = 1;
    for (var i = arr.length - 1; i >= 0 && carry; i--) {
      var d = (+arr[i]) + carry;
      arr[i] = String(d % 10); carry = Math.floor(d / 10);
    }
    digits = (carry ? '1' : '') + arr.join('');
  }
  var outInt = digits.slice(0, digits.length - n) || '0';
  var outFrac = n ? digits.slice(digits.length - n) : '';
  var res = Number(outInt + (n ? '.' + outFrac : ''));
  return neg ? -res : res;
}
function clamp(x, lo, hi) { return Math.max(lo, Math.min(hi, x)); }
function err(code, msg) { var e = new Error(msg); e.code = code; return e; }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function ganzhi(idx) { idx = ((idx % 60) + 60) % 60; return GAN[idx % 10] + JI[idx % 12]; }
function jdn(y, m, d) { var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045; }
var DELTA_T = [[1900,-2.8],[1910,10.4],[1920,21.2],[1930,24.0],[1940,24.3],[1950,29.1],[1960,33.2],[1970,40.2],[1980,50.5],[1990,56.9],[2000,63.8],[2005,64.7],[2010,66.1],[2015,67.6],[2020,69.4],[2025,69.2],[2050,72.0],[2100,80.0]];
function deltaT(yearDec) {
  if (yearDec <= DELTA_T[0][0]) return DELTA_T[0][1];
  for (var i = 1; i < DELTA_T.length; i++) if (yearDec <= DELTA_T[i][0]) {
    var a = DELTA_T[i-1], b = DELTA_T[i]; return a[1] + (b[1] - a[1]) * (yearDec - a[0]) / (b[0] - a[0]); }
  return DELTA_T[DELTA_T.length - 1][1];
}
function solarLongitude(jde) {
  var t = (jde - 2451545) / 36525, rad = Math.PI / 180;
  var L0 = 280.46646 + 36000.76983 * t + 0.0003032 * t * t;
  var M = 357.52911 + 35999.05029 * t - 0.0001537 * t * t;
  var C = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(M * rad)
        + (0.019993 - 0.000101 * t) * Math.sin(2 * M * rad) + 0.000289 * Math.sin(3 * M * rad);
  var Om = 125.04 - 1934.136 * t;
  var lam = (L0 + C) - 0.00569 - 0.00478 * Math.sin(Om * rad);
  return ((lam % 360) + 360) % 360;
}
function signedDiff(jdUt, target) {
  var yearDec = 2000 + (jdUt - 2451544.5) / 365.25;
  var jde = jdUt + deltaT(yearDec) / 86400;
  return (((solarLongitude(jde) - target + 180) % 360) + 360) % 360 - 180;
}
// JD (UT) of term crossing in given calendar year; cached.
var termCache = {};
function termCrossingUTC(year, deg) {
  var key = year + ':' + deg;
  if (termCache[key] !== undefined) return termCache[key];
  // search around approximate date: start Jan 1 of year, scan 0.5d steps up to 400d
  var start = jdn(year, 1, 1) - 0.5; // JD at 00:00 UT Jan 1
  var prevJd = start, prev = signedDiff(start, deg), found = null;
  for (var i = 1; i <= 800; i++) {
    var jd = start + i * 0.5, cur = signedDiff(jd, deg);
    if (prev < 0 && cur >= 0) { found = [prevJd, jd]; break; }
    prevJd = jd; prev = cur;
  }
  var lo = found[0], hi = found[1];
  for (var k = 0; k < 60; k++) { var mid = (lo + hi) / 2; if (signedDiff(mid, deg) < 0) lo = mid; else hi = mid; }
  var res = (lo + hi) / 2;
  termCache[key] = res;
  return res;
}
function jdToParts(jd) { // JD -> {y,m,d,hh,mm} naive (UT-based clock)
  var z = Math.floor(jd + 0.5), f = jd + 0.5 - z;
  var a = z;
  if (z >= 2299161) { var alpha = Math.floor((z - 1867216.25) / 36524.25); a = z + 1 + alpha - Math.floor(alpha / 4); }
  var b = a + 1524, c = Math.floor((b - 122.1) / 365.25), dd = Math.floor(365.25 * c), e = Math.floor((b - dd) / 30.6001);
  var day = b - dd - Math.floor(30.6001 * e);
  var month = e < 14 ? e - 1 : e - 13;
  var year = month > 2 ? c - 4716 : c - 4715;
  var mins = Math.floor(f * 1440);
  if (mins >= 1440) { mins -= 1440; var nx = jdToParts(jdn(year, month, day) - 0.5 + 1); return {y:nx.y,m:nx.m,d:nx.d,hh:0,mm:0}; }
  return {y:year, m:month, d:day, hh:Math.floor(mins/60), mm:mins%60};
}
function fmtParts(p) { return p.y + '-' + pad(p.m) + '-' + pad(p.d) + ' ' + pad(p.hh) + ':' + pad(p.mm); }
function toLocalJd(jdUtc) {
  var approx = jdToParts(jdUtc + 9/24);
  return jdUtc + utcOffsetAt(approx.y, approx.m, approx.d).hours / 24;
}
function toLocalParts(jdUtc) { return jdToParts(toLocalJd(jdUtc)); }
function toLocalStr(jdUtc) { return fmtParts(toLocalParts(jdUtc)); }
function termCrossingKST(year, deg) { return fmtParts(jdToParts(termCrossingUTC(year, deg) + 9/24)); }
var DST = [['1948-06-01','1948-09-13'],['1949-04-03','1949-09-11'],['1950-04-01','1950-09-10'],['1951-05-06','1951-09-09'],['1955-05-05','1955-09-09'],['1956-05-20','1956-09-30'],['1957-05-05','1957-09-22'],['1958-05-04','1958-09-21'],['1959-05-03','1959-09-20'],['1960-05-01','1960-09-18'],['1987-05-10','1987-10-11'],['1988-05-08','1988-10-09']];
var DST_SWITCH_DATES = {};
DST.forEach(function (r) { DST_SWITCH_DATES[r[0]] = true; DST_SWITCH_DATES[r[1]] = true; });
function utcOffsetAt(y, m, d) {
  var ds = y + '-' + pad(m) + '-' + pad(d), off, histLabel;
  if (ds < '1908-04-01') { off = 8 + 27/60 + 52/3600; histLabel = 'UTC+8:27:52 (표준시 이전 지방평균시)'; }
  else if (ds <= '1911-12-31') { off = 8.5; histLabel = 'UTC+8:30'; }
  else if (ds <= '1954-03-20') { off = 9; histLabel = 'UTC+9:00'; }
  else if (ds <= '1961-08-09') { off = 8.5; histLabel = 'UTC+8:30'; }
  else { off = 9; histLabel = 'UTC+9:00'; }
  var dst = false;
  for (var i = 0; i < DST.length; i++) if (ds >= DST[i][0] && ds < DST[i][1]) { dst = true; break; }
  if (dst) { off += 1; histLabel += ' + 서머타임'; }
  var totalSec = Math.round(off * 3600), h = Math.floor(totalSec / 3600), mi = Math.floor((totalSec % 3600) / 60), se = totalSec % 60;
  var label = 'UTC+' + pad(h) + ':' + pad(mi) + (se ? ':' + pad(se) : '');
  return {hours: off, label: label, histLabel: histLabel, dst: dst};
}
function parseBirth(birth, time) {
  if (!birth) throw err('MISSING_BIRTH', '생년월일을 입력해 주세요.');
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
  if (!m) throw err('BAD_DATE', '날짜는 YYYY-MM-DD 형식으로 입력해 주세요.');
  var y = +m[1], mo = +m[2], d = +m[3];
  var dim = [31, (y%4===0 && (y%100!==0 || y%400===0)) ? 29 : 28,31,30,31,30,31,31,30,31,30,31][mo-1];
  if (mo < 1 || mo > 12 || d < 1 || d > dim) throw err('BAD_DATE', '존재하지 않는 날짜입니다.');
  var hh = 12, mm = 0, timeIncluded = false;
  if (time) {
    var tm = /^(\d{2}):(\d{2})$/.exec(time);
    if (!tm || +tm[1] > 23 || +tm[2] > 59) throw err('BAD_TIME', '시각은 HH:MM 형식으로 입력해 주세요.');
    hh = +tm[1]; mm = +tm[2]; timeIncluded = true;
  }
  return {y:y, m:mo, d:d, hh:hh, mm:mm, timeIncluded:timeIncluded};
}
function jieList(year) { // sorted [{jdUtc, deg, branch, offset, name, monthName}]
  var out = [];
  [year - 1, year].forEach(function (yy) {
    JIE.forEach(function (j) { out.push({jd: termCrossingUTC(yy, j[0]), deg:j[0], branch:j[1], offset:j[2], name:j[3], monthName:j[4]}); });
  });
  out.sort(function (a, b) { return a.jd - b.jd; });
  return out;
}
function computeSaju(birth, time) {
  var p = parseBirth(birth, time);
  var off = utcOffsetAt(p.y, p.m, p.d);
  var jdLocal = jdn(p.y, p.m, p.d) - 0.5 + (p.hh + p.mm / 60) / 24;
  var jdUtc = jdLocal - off.hours / 24;
  var notes = [];
  if (p.timeIncluded && p.hh === 23) notes.push('23시생 — 자정에 일자가 바뀐다는 관례(정자시)로 계산함. 야자시설을 따르면 일주·시주가 다음 날이 됨.');
  else if (!p.timeIncluded) notes.push('시주 제외(출생 시각 미상) — 연·월·일 3주만 계산함.');
  var timeAdjusted = Math.abs(off.hours - 9) > 1e-9;
  if (timeAdjusted) {
    var offDesc = off.dst ? off.histLabel + ' = ' + off.label : off.histLabel;
    if (p.timeIncluded) {
      var diffMin = Math.round(Math.abs(off.hours - 9) * 60);
      notes.push('한국 표준시 이력 보정 — 출생 당시 법정 표준시는 ' + offDesc + '로 현행 UTC+9:00과 ' + diffMin + '분 차이. 입력 시각을 당시 표준시로 보고 절입 비교에 반영함.');
    } else {
      notes.push('한국 표준시 이력 — 출생 날짜가 현행 UTC+9:00이 아니던 기간(' + offDesc + ')에 해당. 출생 시각을 입력하면 그때 표준시로 오프셋을 보정함.');
    }
  }
  var dateStr = p.y + '-' + pad(p.m) + '-' + pad(p.d);
  if (DST_SWITCH_DATES[dateStr]) notes.push('서머타임 전환일(' + dateStr + ') — 전환은 당일 00:00~03:00 사이에 있었고 이 계산은 날짜 단위로 오프셋을 적용함. 시각이 전환 시각과 가까우면 ±1시간 오차가 있을 수 있음.');
  var ipchun = termCrossingUTC(p.y, 315);
  var sajuYear = jdUtc >= ipchun ? p.y : p.y - 1;
  var yearIdx = ((sajuYear - 4) % 60 + 60) % 60;
  var list = jieList(p.y), cur = null, next = null;
  for (var i = 0; i < list.length; i++) { if (list[i].jd <= jdUtc) cur = list[i]; else { next = list[i]; break; } }
  var yearStem = ((sajuYear - 4) % 10 + 10) % 10;
  var monthStem = ((yearStem % 5) * 2 + 2 + cur.offset) % 10;
  var monthPillar = GAN[monthStem] + JI[cur.branch];
  var dayIdx = ((jdn(p.y, p.m, p.d) + 49) % 60 + 60) % 60;
  var hourPillar = null;
  if (p.timeIncluded) {
    var hb = Math.floor((p.hh + 1) / 2) % 12;
    var hStem = (((dayIdx % 10) % 5) * 2 + hb) % 10;
    hourPillar = GAN[hStem] + JI[hb];
  }
  // boundary
  var boundary = false;
  var nearest = null, bestMin = Infinity;
  list.forEach(function (t) { var dm = Math.abs((t.jd - jdUtc) * 1440); if (dm < bestMin) { bestMin = dm; nearest = t; } });
  if (nearest) {
    var nlParts = toLocalParts(nearest.jd);
    var deltaMin = (jdUtc - nearest.jd) * 1440;
    var sameDay = nlParts.y === p.y && nlParts.m === p.m && nlParts.d === p.d;
    if (sameDay) {
      boundary = true;
      if (p.timeIncluded) notes.push('절입 경계일 — ' + nearest.name + ' 절입 시각(' + fmtParts(nlParts) + ' KST)과 ' + Math.round(Math.abs(deltaMin)) + '분 차이. 시각에 따라 월주가 달라질 수 있음.');
      else notes.push('절입 경계일 — ' + nearest.name + ' 절입일(' + pad(nlParts.m) + '-' + pad(nlParts.d) + ' ' + pad(nlParts.hh) + ':' + pad(nlParts.mm) + ' KST 무렵)에 태어남. 출생 시각을 모르면 월주(필요하면 년주도)가 달라질 수 있음.');
    } else if (p.timeIncluded && Math.abs(deltaMin) <= 30) {
      boundary = true;
      notes.push('절입 시각과 가까움(' + nearest.name + ', ' + Math.round(Math.abs(deltaMin)) + '분 차이) — 월주가 달라질 수 있음.');
    } else if (!p.timeIncluded) {
      var bJdn = jdn(p.y, p.m, p.d);
      for (var bi = 0; bi < list.length; bi++) {
        var tj = list[bi], ljd = toLocalJd(tj.jd), lp = jdToParts(ljd);
        var z = Math.floor(ljd + 0.5);
        var todMin = ((ljd + 0.5) - z) * 1440;
        if (z === bJdn + 1 && todMin <= 30 + 1e-6) {
          boundary = true;
          notes.push('이웃 날짜 절입 경계 — ' + tj.name + ' 절입(' + fmtParts(lp) + ' KST)이 자정 직후(00:00~00:30)라 전날 출생도 절입 경계로 표시함. 시각을 모르면 월주가 달라질 수 있음.');
          break;
        }
        if (z === bJdn - 1 && todMin >= 1410 - 1e-6) {
          boundary = true;
          notes.push('이웃 날짜 절입 경계 — ' + tj.name + ' 절입(' + fmtParts(lp) + ' KST)이 자정 직전(23:30~24:00)이라 다음 날 출생도 절입 경계로 표시함. 시각을 모르면 월주가 달라질 수 있음.');
          break;
        }
      }
    }
  }
  var pillars = {year: ganzhi(yearIdx), month: monthPillar, day: ganzhi(dayIdx), hour: hourPillar};
  var birthInfo = {
    time_included: p.timeIncluded, saju_year: sajuYear,
    month_term: {name: cur.name, month: cur.monthName, at: toLocalStr(cur.jd)},
    boundary: boundary, utc_offset: off.label, time_adjusted: timeAdjusted, dst_applied: off.dst,
    notes: notes
  };
  return {p:p, off:off, jdUtc:jdUtc, jdLocal:jdLocal, pillars:pillars, birthInfo:birthInfo, curJie:cur, nextJie:next, dayIdx:dayIdx, yearIdx:yearIdx};
}
function tenGod(dayGan, targetGan) {
  var de = GAN_ELEMENT[dayGan], te = GAN_ELEMENT[targetGan];
  var sameYY = (YANG_GAN.indexOf(dayGan) >= 0) === (YANG_GAN.indexOf(targetGan) >= 0);
  if (de === te) return sameYY ? '비견' : '겁재';
  if (GENERATES[de] === te) return sameYY ? '식신' : '상관';
  if (CONTROLS[de] === te) return sameYY ? '편재' : '정재';
  if (CONTROLS[te] === de) return sameYY ? '칠살' : '정관';
  return sameYY ? '편인' : '정인';
}
function categoryOf(tg) {
  return {'비견':'비겁','겁재':'비겁','식신':'식상','상관':'식상','편재':'재성','정재':'재성','칠살':'관살','정관':'관살','편인':'인성','정인':'인성'}[tg];
}
function elementForCategory(dayEl, cat) {
  if (cat === '비겁') return dayEl;
  if (cat === '식상') return GENERATES[dayEl];
  if (cat === '재성') return CONTROLS[dayEl];
  if (cat === '관살') { for (var e in CONTROLS) if (CONTROLS[e] === dayEl) return e; }
  for (var e2 in GENERATES) if (GENERATES[e2] === dayEl) return e2; // 인성
}
var PILLAR_KEYS = ['year','month','day','hour'];
function buildSaju(ctx) {
  var pillars = ctx.pillars, dayGan = pillars.day[0], dayEl = GAN_ELEMENT[dayGan];
  var hidden = {}, byPillar = {}, weighted = {};
  ['비견','겁재','식신','상관','편재','정재','칠살','정관','편인','정인'].forEach(function (t) { weighted[t] = 0; });
  var elements = {}; ELEMENTS.forEach(function (e) { elements[e] = 0; });
  PILLAR_KEYS.forEach(function (k) {
    var pil = pillars[k];
    if (!pil) { hidden[k] = null; byPillar[k] = null; return; }
    elements[GAN_ELEMENT[pil[0]]] += 1.0;
    hidden[k] = HIDDEN[pil[1]].map(function (h) {
      elements[GAN_ELEMENT[h[0]]] += h[1];
      var tg = tenGod(dayGan, h[0]); weighted[tg] += h[1];
      return {gan:h[0], element:GAN_ELEMENT[h[0]], ten_god:tg, weight:h[1]};
    });
    var stemTg = k === 'day' ? '일간' : tenGod(dayGan, pil[0]);
    if (k !== 'day') weighted[stemTg] += 1.0;
    byPillar[k] = {stem: stemTg, hidden: hidden[k].map(function (h) { return h.ten_god; })};
  });
  var total = ELEMENTS.reduce(function (s, e) { return s + elements[e]; }, 0);
  var rawRatios = {}, ratios = {}, els = {};
  ELEMENTS.forEach(function (e) { els[e] = round(elements[e], 2); rawRatios[e] = elements[e] / total; ratios[e] = round(rawRatios[e], 3); });
  Object.keys(weighted).forEach(function (t) { weighted[t] = round(weighted[t], 2); });
  var zeros = ELEMENTS.filter(function (e) { return elements[e] === 0; });
  var deficient;
  if (zeros.length) deficient = zeros;
  else { var mn = Math.min.apply(null, ELEMENTS.map(function (e) { return elements[e]; }));
    deficient = ELEMENTS.filter(function (e) { return Math.abs(elements[e] - mn) < 1e-9; }); }
  var excess = ELEMENTS.filter(function (e) { return rawRatios[e] >= 0.30; });
  var monthBranch = pillars.month[1];
  var ordered = [];
  function pushEl(e) { if (e && deficient.indexOf(e) >= 0 && ordered.indexOf(e) < 0) ordered.push(e); }
  // ① generates month branch element ② generates day element ③ season ④ rest
  ELEMENTS.forEach(function (e) { if (GENERATES[e] === JI_ELEMENT[monthBranch]) pushEl(e); });
  ELEMENTS.forEach(function (e) { if (GENERATES[e] === dayEl) pushEl(e); });
  var monthIdxForOrder = JI.indexOf(monthBranch);
  if (monthIdxForOrder === 5 || monthIdxForOrder === 6 || monthIdxForOrder === 7) pushEl('water');
  if (monthIdxForOrder === 10 || monthIdxForOrder === 11 || monthIdxForOrder === 0) pushEl('fire');
  deficient.forEach(pushEl);
  var genDay = elementForCategory(dayEl, '인성');
  var ratioPct = round((ratios[dayEl] + ratios[genDay]) * 100, 1);
  var simpleNote = (rawRatios[dayEl] + rawRatios[genDay] >= 0.40)
    ? '신강 쪽(같은 오행 + 생하는 오행 비율이 40% 이상) — 참고 지표이며 용신을 확정하지 않음'
    : '신약 쪽(같은 오행 + 생하는 오행 비율이 40% 미만) — 참고 지표이며 용신을 확정하지 않음';
  var strength = buildStrength(ctx, pillars, dayGan, dayEl, excess, ratioPct);
  var gongmang = buildGongmang(ctx, pillars);
  var sinsal = buildSinsal(pillars, dayGan);
  var yongsin = buildYongsin(strength.label, monthBranch, ordered, excess, dayGan, dayEl);
  return {
    pillars: pillars,
    day_master: {gan:dayGan, ko:GAN_KO[dayGan], element:dayEl, yin_yang: YANG_GAN.indexOf(dayGan) >= 0 ? 'yang' : 'yin'},
    hidden_stems: hidden,
    ten_gods: {by_pillar: byPillar, weighted: weighted, method: '천간 1.0 · 지장간 본기 0.8 / 중기 0.2 / 여기 0.1'},
    elements: els, ratios: ratios, deficient: deficient, deficient_ordered: ordered,
    primary_deficient: ordered[0], excess: excess,
    strength: strength, gongmang: gongmang, sinsal: sinsal, yongsin: yongsin,
    method: 'simple-v1 (천간 1.0 · 지장간 본기 0.8 / 중기 0.2 / 여기 0.1)',
    simple_strength_note: simpleNote,
    notes: ctx.birthInfo.notes.concat(['십성·강약(strength-v1)·공망·신살·용신 후보는 규칙 기반 참고 지표이며 유파에 따라 다를 수 있습니다.'])
  };
}
function buildStrength(ctx, pillars, dayGan, dayEl, excess, ratioPct) {
  var factors = [], score = 50;
  var monthBranch = pillars.month[1];
  var mainGan = HIDDEN[monthBranch][0][0];
  var cat = categoryOf(tenGod(dayGan, mainGan));
  var deukryeong = {'비겁':20,'인성':15,'식상':-10,'재성':-10,'관살':-15}[cat];
  score += deukryeong;
  factors.push({name:'득령', delta:deukryeong * 1.0, reason:'월지 ' + monthBranch + '(' + EL_HANJA[JI_ELEMENT[monthBranch]] + '·' + EL_KO[JI_ELEMENT[monthBranch]] + ') 본기가 ' + cat});
  var order = [['day','일지'],['hour','시지'],['year','년지']];
  order.forEach(function (ok) {
    var pil = pillars[ok[0]]; if (!pil) return;
    var hs = HIDDEN[pil[1]];
    for (var j = 0; j < hs.length; j++) {
      if (GAN_ELEMENT[hs[j][0]] === dayEl) {
        var w = hs[j][1];
        var kind = w >= 0.8 ? '본기' : w >= 0.2 ? '중기' : '여기';
        var delta = w >= 0.8 ? 10 : w >= 0.2 ? 8 : 6;
        score += delta;
        factors.push({name:'득지', delta:delta * 1.0, reason:ok[1] + ' ' + pil[1] + ' 지장간 ' + hs[j][0] + '(' + EL_KO[dayEl] + ', ' + kind + ')에 통근'});
        break;
      }
    }
  });
  var counts = {'비겁':0,'인성':0,'식상':0,'재성':0,'관살':0};
  ['year','month','hour'].forEach(function (k) { if (pillars[k]) counts[categoryOf(tenGod(dayGan, pillars[k][0]))]++; });
  var per = {'비겁':5,'인성':4,'식상':-4,'재성':-3,'관살':-4}, dse = 0, parts = [];
  ['비겁','인성','식상','재성','관살'].forEach(function (c) {
    if (counts[c]) { var v = counts[c] * per[c]; dse += v; parts.push(c + ' ' + counts[c] + '개(' + (v > 0 ? '+' : '') + v + ')'); }
  });
  if (parts.length) { score += dse; factors.push({name:'득세', delta:dse * 1.0, reason:parts.join('·')}); }
  if ('巳午未'.indexOf(monthBranch) >= 0 && excess.indexOf('fire') >= 0) {
    score -= 5; factors.push({name:'조후', delta:-5.0, reason:'여름(' + monthBranch + ') 출생에 火 과다 — 조후상 열기 편중 감점'});
  } else if ('亥子丑'.indexOf(monthBranch) >= 0 && excess.indexOf('water') >= 0) {
    score -= 5; factors.push({name:'조후', delta:-5.0, reason:'겨울(' + monthBranch + ') 출생에 水 과다 — 조후상 한기 편중 감점'});
  }
  score = round(clamp(score, 0, 100), 1);
  var label = score >= 60 ? '신강' : score >= 40 ? '중화' : '신약';
  var confidence = ctx.birthInfo.boundary ? 'low' : !ctx.p.timeIncluded ? 'medium' : 'high';
  return {method:'strength-v1', score:score, label:label, confidence:confidence, factors:factors,
    ratio_percent:ratioPct,
    note:'비율 지표: 같은 오행+생하는 오행 ' + ratioPct.toFixed(1) + '% — 신강/신약은 참고 지표이며 용신을 확정하지 않음'};
}
function buildGongmang(ctx, pillars) {
  var table = RAW.sinsal.gongmang;
  function one(idx) {
    var row = table[Math.floor((((idx % 60) + 60) % 60) / 10)];
    var hits = PILLAR_KEYS.filter(function (k) { return pillars[k] && row.branches.indexOf(pillars[k][1]) >= 0; });
    return {xun:row.xun, branches:row.branches.slice(), hit_pillars:hits,
      note:'전통적으로 비어 있는 기운으로 보는 참고 지표 — 단정하지 않음'};
  }
  return {day: one(ctx.dayIdx), year: one(ctx.yearIdx)};
}
function trineOf(branch) {
  var trines = ['申子辰','寅午戌','巳酉丑','亥卯未'];
  for (var i = 0; i < trines.length; i++) if (trines[i].indexOf(branch) >= 0) return trines[i];
  return null;
}
function buildSinsal(pillars, dayGan) {
  var rules = RAW.sinsal.sinsal, out = [], seen = {};
  var yearBranch = pillars.year[1], dayBranch = pillars.day[1], monthBranch = pillars.month[1];
  rules.forEach(function (rule) {
    var targets = [], basis = '';
    if (rule.basis === 'year_day_trine') {
      var ty = trineOf(yearBranch), td = trineOf(dayBranch);
      var vy = rule.table[ty], vd = rule.table[td];
      if (vy) targets.push(vy);
      if (vd && targets.indexOf(vd) < 0) targets.push(vd);
      basis = null; var segs = {};
      segs[vy] = '년지 ' + yearBranch + '(' + ty + ') → ' + vy;
      segs[vd] = (segs[vd] ? segs[vd] + '; ' : '') + '일지 ' + dayBranch + '(' + td + ') → ' + vd;
      basis = segs;
    } else if (rule.basis === 'day_gan') {
      targets = (rule.table[dayGan] || []).slice();
      basis = '일간 ' + dayGan + ' → ' + targets.join('');
    } else if (rule.basis === 'month_branch') {
      targets = [rule.table[monthBranch]];
      basis = '월지 ' + monthBranch + ' → ' + targets[0];
    } else if (rule.basis === 'month_trine') {
      var tm = trineOf(monthBranch);
      targets = [rule.table[tm]];
      basis = '월지 ' + monthBranch + '(' + tm + ') → ' + targets[0];
    }
    PILLAR_KEYS.forEach(function (k) {
      var pil = pillars[k]; if (!pil) return;
      targets.forEach(function (t) {
        var isBranch = JI.indexOf(t) >= 0;
        var matched = isBranch ? pil[1] === t : pil[0] === t;
        if (!matched) return;
        var key = rule.name + '|' + k + '|' + t;
        if (seen[key]) return; seen[key] = true;
        var rec = {name:rule.name, hanja:rule.hanja, pillar:k,
          branch: isBranch ? t : null, stem: isBranch ? null : t, matched:t,
          note:rule.note, basis:(basis && typeof basis === 'object') ? basis[t] : basis};
        if (rule.variants && rule.variants[dayGan]) { rec.variants = rule.variants; rec.variants_note = rule.variants_note; }
        else if (rule.variants_note && rule.name === '양인') { /* only when applicable below */ }
        out.push(rec);
      });
    });
  });
  return out;
}
function buildYongsin(label, monthBranch, deficientOrdered, excess, dayGan, dayEl) {
  var scores = {}, reasons = {};
  ELEMENTS.forEach(function (e) { scores[e] = 0; reasons[e] = []; });
  function add(e, v, r) { scores[e] += v; if (r) reasons[e].push(r); }
  var catEl = {}; ['비겁','식상','재성','관살','인성'].forEach(function (c) { catEl[c] = elementForCategory(dayEl, c); });
  if (label === '신강') {
    [['식상',2.0],['재성',2.5],['관살',2.0]].forEach(function (x) {
      add(catEl[x[0]], x[1], '억부: 신강 → ' + x[0] + '(' + EL_HANJA[catEl[x[0]]] + ') 설기·소모·극제'); });
    ['비겁','인성'].forEach(function (c) { add(catEl[c], -2.0, '억부: 신강 → ' + c + '(' + EL_HANJA[catEl[c]] + ') 억제 대상'); });
  } else if (label === '신약') {
    add(catEl['인성'], 2.5, '억부: 신약 → 인성(' + EL_HANJA[catEl['인성']] + ') 보강');
    add(catEl['비겁'], 2.0, '억부: 신약 → 비겁(' + EL_HANJA[catEl['비겁']] + ') 보강');
    ['식상','재성','관살'].forEach(function (c) { add(catEl[c], -1.5, '억부: 신약 → ' + c + '(' + EL_HANJA[catEl[c]] + ') 부담'); });
  }
  var mi = JI.indexOf(monthBranch);
  if (mi === 5 || mi === 6 || mi === 7) add('water', 3.0, '조후: 여름(' + monthBranch + ') → 水');
  else if (mi === 10 || mi === 11 || mi === 0) add('fire', 3.0, '조후: 겨울(' + monthBranch + ') → 火');
  else if (mi === 2 || mi === 3 || mi === 4) { add('fire', 1.0, '조후: 봄(' + monthBranch + ') → 火 보조'); add('metal', 1.0, '조후: 봄(' + monthBranch + ') → 金 보조'); }
  else if (mi === 8 || mi === 9 || mi === 10) { add('fire', 0.5, '조후: 가을(' + monthBranch + ') → 火 보조'); add('water', 0.5, '조후: 가을(' + monthBranch + ') → 水 보조'); }
  deficientOrdered.forEach(function (e, i) { add(e, i === 0 ? 2.0 : 1.0, '부족 오행: ' + EL_HANJA[e] + ' 보완'); });
  excess.forEach(function (e) { add(e, -2.0, '과다 오행: ' + EL_HANJA[e] + ' 주의'); });
  var positives = ELEMENTS.filter(function (e) { return scores[e] > 0; });
  if (positives.length === 1) {
    var src = null; ELEMENTS.forEach(function (e) { if (GENERATES[e] === positives[0]) src = e; });
    if (src && scores[src] <= 0) add(src, 0.5, '희신 보조: ' + EL_HANJA[positives[0]] + '을 생하는 ' + EL_HANJA[src]);
  }
  var gisin = [];
  if (label === '신강') gisin = [catEl['비겁'], catEl['인성']];
  else if (label === '신약') gisin = [catEl['식상'], catEl['재성'], catEl['관살']];
  else gisin = excess.slice();
  gisin = gisin.filter(function (g, idx, arr) { return arr.indexOf(g) === idx; });
  positives = ELEMENTS.filter(function (e) { return scores[e] > 0; })
    .sort(function (a, b) { return scores[b] - scores[a] || ELEMENTS.indexOf(a) - ELEMENTS.indexOf(b); });
  if (!positives.length) {
    var fb = deficientOrdered[0] || catEl['인성'];
    scores[fb] = 0.5;
    reasons[fb].push('부족 오행 기준 참고 후보(가점 규칙 없음)');
    positives = [fb];
  }
  var candidates = [];
  positives.slice(0, 3).forEach(function (e, i) {
    candidates.push({element:e, element_ko:EL_KO[e], hanja:EL_HANJA[e],
      role: i === 0 ? '용신 후보' : '희신 후보', score:round(scores[e], 2),
      reasons: reasons[e].concat([catReason(dayGan, dayEl, e)])});
  });
  return {method:'eokbu+johu-v1', strength_label:label, candidates:candidates, gisin:gisin,
    note:'억부·조후 규칙 기반 후보이며 유파·학파에 따라 달라 확정하지 않음 — 참고용 순위'};
}
function catReason(dayGan, dayEl, e) {
  var cat = '비겁';
  ['비겁','식상','재성','관살','인성'].forEach(function (c) { if (elementForCategory(dayEl, c) === e) cat = c; });
  return '일간 ' + dayGan + '(' + EL_HANJA[dayEl] + ') 기준 ' + cat + ' 계열';
}

// ---- relations ----
function pairEq(pair, a, b) { return (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a); }
function ganRelations(a, b) {
  var out = [], R = RAW.relations;
  R.gan_combine.forEach(function (e) { if (pairEq(e.pair, a, b)) out.push({relation:'천간 합', detail:e.name, result_element:e.result_element}); });
  R.gan_clash.forEach(function (e) { if (pairEq(e.pair, a, b)) out.push({relation:'천간 충', detail:e.name}); });
  return out;
}
function branchPairRelations(a, b) {
  var out = [], R = RAW.relations;
  if (a !== b) R.branch_six_combine.forEach(function (e) { if (pairEq(e.pair, a, b)) out.push({relation:'육합', detail:e.pair.join('')}); });
  R.branch_clash.forEach(function (e) { if (pairEq(e.pair, a, b)) out.push({relation:'충', detail:e.pair.join('')}); });
  R.branch_punishment.forEach(function (e) {
    if (e.kind === '자형') { if (a === b && e.members.indexOf(a) >= 0) out.push({relation:'형', detail:e.name, kind:'자형'}); }
    else if (e.members.indexOf(a) >= 0 && e.members.indexOf(b) >= 0 && a !== b) out.push({relation:'형', detail:e.name});
  });
  R.branch_break.forEach(function (e) { if (pairEq(e.pair, a, b)) out.push({relation:'파', detail:e.pair.join('')}); });
  R.branch_harm.forEach(function (e) { if (pairEq(e.pair, a, b)) out.push({relation:'해', detail:e.pair.join('')}); });
  R.branch_wonjin.forEach(function (e) { if (pairEq(e.pair, a, b)) out.push({relation:'원진', detail:e.pair.join('')}); });
  return out;
}
function branchGroupRelations(branches) {
  var out = [], R = RAW.relations, present = {};
  branches.forEach(function (b) { present[b] = true; });
  R.branch_trine.forEach(function (e) {
    if (e.members.every(function (m) { return present[m]; }))
      out.push({relation:'삼합', name:e.name, detail:e.name, members:e.members.slice(), element:e.element});
  });
  R.branch_direction.forEach(function (e) {
    if (e.members.every(function (m) { return present[m]; }))
      out.push({relation:'방합', name:e.name, detail:e.name, members:e.members.slice(), element:e.element});
  });
  return out;
}
function halfCombinations(a, b) {
  var out = [];
  if (a === b) return out;
  RAW.relations.branch_trine.forEach(function (e) {
    if (e.members.indexOf(a) >= 0 && e.members.indexOf(b) >= 0 && (e.middle === a || e.middle === b)) {
      var pair = [a, b].sort(function (x, y) { return e.members.indexOf(x) - e.members.indexOf(y); }).join('');
      out.push({relation:'반합', detail:pair, name:pair + ' 반합(' + e.name + ')', element:e.element});
    }
  });
  return out;
}
function sewunRelations(gan, branch, pillars) {
  var out = [];
  PILLAR_KEYS.forEach(function (k) {
    var pil = pillars[k]; if (!pil) return;
    ganRelations(gan, pil[0]).forEach(function (r) {
      var rec = {with:k, pillar_stem:pil[0], relation:r.relation, detail:r.detail};
      if (r.result_element) rec.result_element = r.result_element;
      out.push(rec);
    });
    branchPairRelations(branch, pil[1]).forEach(function (r) {
      out.push({with:k, pillar_branch:pil[1], relation:r.relation, detail:r.detail});
    });
  });
  var natalBranches = PILLAR_KEYS.filter(function (k) { return pillars[k]; }).map(function (k) { return pillars[k][1]; });
  var groups = branchGroupRelations(natalBranches.concat([branch]))
    .filter(function (g) { return g.members.indexOf(branch) >= 0 && g.members.some(function (m) { return natalBranches.indexOf(m) >= 0; }); });
  groups.forEach(function (g) { out.push({with:'natal', relation:g.relation, detail:g.detail, members:g.members, element:g.element}); });
  PILLAR_KEYS.forEach(function (k) {
    var pil = pillars[k]; if (!pil) return;
    halfCombinations(branch, pil[1]).forEach(function (h) {
      var inGroup = groups.some(function (g) { return g.members.indexOf(branch) >= 0 && g.members.indexOf(pil[1]) >= 0; });
      if (!inGroup) out.push({with:k, pillar_branch:pil[1], relation:'반합', detail:h.name});
    });
  });
  return out;
}
function sinsalForTarget(gan, branch, pillars, dayGan) {
  var out = [], rules = RAW.sinsal.sinsal;
  var yearBranch = pillars.year[1], dayBranch = pillars.day[1], monthBranch = pillars.month[1];
  rules.forEach(function (rule) {
    var hits = [], matched = null;
    if (rule.basis === 'year_day_trine') {
      [[yearBranch, '년지'], [dayBranch, '일지']].forEach(function (pair) {
        var group = trineOf(pair[0]);
        if (group && rule.table[group] === branch) hits.push(pair[1] + ' ' + pair[0] + '(' + group + ') → ' + branch);
      });
      matched = branch;
    } else if (rule.basis === 'day_gan') {
      var targets = rule.table[dayGan] || [];
      if (targets.indexOf(branch) >= 0) hits.push('일간 ' + dayGan + ' → ' + targets.join(''));
      matched = branch;
    } else if (rule.basis === 'month_branch') {
      var t = rule.table[monthBranch];
      if (t === gan || t === branch) hits.push('월지 ' + monthBranch + ' → ' + t);
      matched = (rule.target_kind === 'branch') ? branch : gan;
    } else if (rule.basis === 'month_trine') {
      var tm = trineOf(monthBranch);
      if (tm && rule.table[tm] === gan) hits.push('월지 ' + monthBranch + '(' + tm + ') → ' + gan);
      matched = gan;
    }
    if (hits.length) out.push({name:rule.name, hanja:rule.hanja, matched:matched, basis:hits.join('; '), note:rule.note});
  });
  return out;
}
function monthPillar(sajuYear, offset, branchIdx) {
  var yearStem = ((sajuYear - 4) % 10 + 10) % 10;
  return GAN[((yearStem % 5) * 2 + 2 + offset) % 10] + JI[branchIdx];
}
function yearPillar(year) { return ganzhi(year - 4); }
function branchTenGod(dayGan, branch) { return tenGod(dayGan, HIDDEN[branch][0][0]); }
// ---- fortune ----
function buildDaewun(ctx, saju, gender, targetYear) {
  if (!gender) return null;
  var yearGan = ctx.pillars.year[0], yang = YANG_GAN.indexOf(yearGan) >= 0;
  var forward = (yang && gender === 'male') || (!yang && gender === 'female');
  var events = [];
  [ctx.p.y - 1, ctx.p.y, ctx.p.y + 1].forEach(function (yy) {
    JIE.forEach(function (j) { events.push({jd: termCrossingUTC(yy, j[0]), name: j[3]}); });
  });
  events.sort(function (a, b) { return a.jd - b.jd; });
  var term = null;
  if (forward) { for (var i = 0; i < events.length; i++) if (events[i].jd > ctx.jdUtc) { term = events[i]; break; } }
  else { for (var j = events.length - 1; j >= 0; j--) if (events[j].jd <= ctx.jdUtc) { term = events[j]; break; } }
  var daysRaw = Math.abs(term.jd - ctx.jdUtc);
  var days = round(daysRaw, 2);
  var totalMonths = round(daysRaw / 3 * 12, 0);
  var years = Math.floor(totalMonths / 12), months = totalMonths % 12;
  var sm = ctx.p.m + months, sy = ctx.p.y + years + Math.floor((sm - 1) / 12); sm = ((sm - 1) % 12) + 1;
  var dim = [31,(sy%4===0&&(sy%100!==0||sy%400===0))?29:28,31,30,31,30,31,31,30,31,30,31][sm-1];
  var sd = Math.min(ctx.p.d, dim);
  var startDate = sy + '-' + pad(sm) + '-' + pad(sd);
  var monthIdx = -1;
  for (var k = 0; k < 60; k++) if (ganzhi(k) === ctx.pillars.month) monthIdx = k;
  var dayGan = ctx.pillars.day[0], periods = [];
  for (var n = 1; n <= 10; n++) {
    var pil = ganzhi(monthIdx + (forward ? n : -n));
    periods.push({index:n, start_year:sy + (n-1)*10, end_year:sy + (n-1)*10 + 9,
      start_age:sy + (n-1)*10 - ctx.p.y, pillar:pil,
      stem_ten_god:tenGod(dayGan, pil[0]), branch_ten_god:branchTenGod(dayGan, pil[1])});
  }
  var current = null;
  periods.forEach(function (pr) { if (targetYear >= pr.start_year && targetYear <= pr.end_year) current = pr; });
  var notes = ['대운수는 3일=1년 · 1일=4개월 관례(소수점 반올림). 절상·반올림 관례는 학파에 따라 차이가 있음.',
    (yang ? '양간 ' : '음간 ') + yearGan + ' · ' + (gender === 'male' ? '남' : '여') + ' → ' + (forward ? 'forward' : 'backward')];
  if (!ctx.p.timeIncluded) notes.push('출생 시각 미입력 — 정오(12:00) 기준 거리로 대운수 근사(±1년 정도 차이 가능)');
  if (!current) notes.push('대상 연도 ' + targetYear + '년은 1~10대운 기간 밖 — 현재 대운 없음');
  return {applicable:true, status:'ok', direction:forward ? 'forward' : 'backward',
    direction_ko:forward ? '순행' : '역행',
    start:{years:years, months:months, daewun_su:years, days:days, term:term.name,
      term_at:fmtParts(jdToParts(term.jd + 9/24)), start_date:startDate, start_year:sy,
      note:(forward ? '다음 절 ' : '이전 절 ') + term.name + '까지 ' + days.toFixed(2) + '일 ÷ 3 → ' + years + '년 ' + months + '개월(대운수 ' + years + ')'},
    periods:periods, current:current, time_included:ctx.p.timeIncluded,
    approximate:!ctx.p.timeIncluded, notes:notes};
}
var MONTH_SPECS = [[0,315,2,'입춘'],[1,345,3,'경칩'],[2,15,4,'청명'],[3,45,5,'입하'],[4,75,6,'망종'],[5,105,7,'소서'],[6,135,8,'입추'],[7,165,9,'백로'],[8,195,10,'한로'],[9,225,11,'입동'],[10,255,0,'대설'],[11,285,1,'소한']];
function buildFortune(ctx, saju, gender, targetYear) {
  var dayGan = ctx.pillars.day[0];
  var yp = yearPillar(targetYear);
  var stemTg = tenGod(dayGan, yp[0]), branchTg = branchTenGod(dayGan, yp[1]);
  var relations = sewunRelations(yp[0], yp[1], ctx.pillars);
  var sinsal = sinsalForTarget(yp[0], yp[1], ctx.pillars, dayGan);
  var pillarKo = {year:'년주',month:'월주',day:'일주',hour:'시주',natal:'원국'};
  var summary = targetYear + ' ' + yp + '년은 일간 ' + dayGan + ' 기준 천간 ' + stemTg + '·지지 본기 ' + branchTg + '의 기운이 들어오는 해입니다.';
  if (relations.length) {
    summary += ' 원국과의 관계: ' + relations.slice(0, 5).map(function (r) {
      var target = r.pillar_stem || r.pillar_branch || (r.members || []).join('·');
      return pillarKo[r.with] + ' ' + target + ' ' + r.relation + '(' + r.detail + ')';
    }).join(', ') + '.';
  }
  if (sinsal.length) summary += ' 세운 신살: ' + sinsal.slice(0, 4).map(function (s) { return s.name; }).join(', ') + '.';
  var sewun = {pillar:yp, stem_ten_god:stemTg, branch_ten_god:branchTg, relations:relations, sinsal:sinsal, summary:summary};
  var monthly = MONTH_SPECS.map(function (spec, idx) {
    var offset = spec[0], deg = spec[1], branchIdx = spec[2], termName = spec[3];
    var startYear = offset === 11 ? targetYear + 1 : targetYear;
    var startJd = termCrossingUTC(startYear, deg);
    var endJd;
    if (idx < 11) { var nx = MONTH_SPECS[idx+1]; endJd = termCrossingUTC(nx[0] === 11 ? targetYear + 1 : targetYear, nx[1]); }
    else endJd = termCrossingUTC(targetYear + 1, 315);
    var pil = monthPillar(targetYear, offset, branchIdx);
    return {month:offset+1, term:termName,
      start:fmtParts(jdToParts(startJd + 9/24)), end:fmtParts(jdToParts(endJd + 9/24)),
      pillar:pil, stem_ten_god:tenGod(dayGan, pil[0]), branch_ten_god:branchTenGod(dayGan, pil[1]),
      relations_to_natal:sewunRelations(pil[0], pil[1], ctx.pillars),
      note: offset === 0 ? '사주년 첫 달 — 입춘부터 시작' : offset === 11 ? '달력상 다음 해 1월(소한~입춘) 구간' : ''};
  });
  var janStart = termCrossingKST(targetYear, 285), ipchun = termCrossingKST(targetYear, 315);
  var monthlyNote = targetYear + '년 1월(소한 ' + janStart + ' ~ 입춘 ' + ipchun + ')은 ' + (targetYear-1) + ' ' +
    yearPillar(targetYear-1) + '년 ' + monthPillar(targetYear-1, 11, 1) + '월에 해당 — ' + targetYear + ' 사주년 월운은 입춘(寅月)부터 12개월.';
  var daewun = buildDaewun(ctx, saju, gender, targetYear);
  var domains = buildDomains(ctx, saju, sewun, daewun, targetYear);
  var notes = [monthlyNote]
    .concat(daewun ? daewun.notes : ['성별 미입력 — 순행/역행을 정할 수 없어 대운 제외'])
    .concat([RAW.interpretations.disclaimer]);
  return {target_year:targetYear, year_pillar:yp, year_stem_ten_god:stemTg, year_branch_ten_god:branchTg,
    daewun:daewun, daewun_status:daewun ? 'ok' : 'not_applicable', sewun:sewun, monthly:monthly,
    domains:domains, notes:notes};
}
function buildDomains(ctx, saju, sewun, daewun, targetYear) {
  var I = RAW.interpretations.fortune, rules = I.rules;
  var hits = {wealth:[], career:[], health:[], relationships:[]};
  function hit(domain, code, vars) {
    var r = rules[code]; if (!r) return;
    var text = r.text, basis = r.basis;
    if (vars) Object.keys(vars).forEach(function (k) {
      text = text.split('{' + k + '}').join(vars[k]); basis = basis.split('{' + k + '}').join(vars[k]); });
    hits[domain].push({code:code, delta:r.delta, level_hint:r.level_hint, text:text, basis:basis});
  }
  var tgs = [sewun.stem_ten_god, sewun.branch_ten_god];
  var dayEl = saju.day_master.element;
  var yongsinEls = saju.yongsin.candidates.map(function (c) { return c.element; });
  function hasTg(list) { return tgs.some(function (t) { return list.indexOf(t) >= 0; }); }
  function relHas(relation, withKey) { return sewun.relations.some(function (r) {
    return r.relation === relation && (!withKey || r.with === withKey); }); }
  function sinsalHas(name) { return sewun.sinsal.some(function (s) { return s.name === name; }); }
  // wealth
  if (hasTg(['편재','정재'])) hit('wealth', yongsinEls.indexOf(elementForCategory(dayEl,'재성')) >= 0 ? 'wealth_star_yongsin' : 'wealth_star');
  if (saju.excess.indexOf(dayEl) >= 0) hit('wealth', 'wealth_bijeok_excess');
  if (hasTg(['비견','겁재'])) hit('wealth', 'wealth_bijeok_year');
  if (hasTg(['식신','상관']) && saju.ratios[elementForCategory(dayEl,'재성')] > 0) hit('wealth', 'wealth_siksaeng');
  if (relHas('충','day')) hit('wealth', 'wealth_day_chung');
  if (relHas('육합','day')) hit('wealth', 'wealth_day_hab');
  // career
  if (hasTg(['정관','칠살']) && saju.ratios[elementForCategory(dayEl,'인성')] > 0) hit('career', 'career_gwan_insung');
  if (hasTg(['정관','칠살']) && yongsinEls.indexOf(elementForCategory(dayEl,'관살')) >= 0) hit('career', 'career_gwan_yongsin');
  if (sinsalHas('역마') || relHas('충') || relHas('형')) hit('career', 'career_move');
  if (hasTg(['정인','편인'])) hit('career', 'career_insung');
  if (daewun && daewun.current && daewun.current.start_year === targetYear) hit('career', 'career_daewun_change');
  if (hasTg(['식신','상관'])) hit('career', 'career_sik_sang');
  // health
  saju.excess.forEach(function (e) { hit('health', 'health_excess_' + e, {ratio_pct: String(round(saju.ratios[e]*100,1))}); });
  saju.deficient_ordered.forEach(function (e) { hit('health', 'health_deficient_' + e); });
  var monthBranch = ctx.pillars.month[1];
  var monthIdxForHealth = JI.indexOf(monthBranch);
  if ((monthIdxForHealth === 5 || monthIdxForHealth === 6 || monthIdxForHealth === 7) && saju.excess.indexOf('fire') >= 0) hit('health', 'health_johu_summer');
  if ((monthIdxForHealth === 10 || monthIdxForHealth === 11 || monthIdxForHealth === 0) && saju.excess.indexOf('water') >= 0) hit('health', 'health_johu_winter');
  if (relHas('충') || relHas('형')) hit('health', 'health_chung_hyeong');
  if (!hits.health.length) hit('health', 'health_balanced');
  // relationships
  if (relHas('육합','day')) hit('relationships', 'rel_day_yukhap');
  if (relHas('충','day')) hit('relationships', 'rel_day_chung');
  if (sinsalHas('도화')) hit('relationships', 'rel_dohwa');
  if (sinsalHas('천을귀인')) hit('relationships', 'rel_cheonul');
  if (hasTg(['비견','겁재','식신','상관'])) hit('relationships', 'rel_bijeok_siksang');
  if (relHas('형','day') || relHas('해','day')) hit('relationships', 'rel_hyeong_hae');
  if (relHas('삼합') || relHas('방합')) hit('relationships', 'rel_samhap');
  if (sinsalHas('역마')) hit('relationships', 'rel_yeokma');
  var out = {};
  ['wealth','career','health','relationships'].forEach(function (domain) {
    var hs = hits[domain];
    var score = hs.reduce(function (s, h) { return s + h.delta; }, 0);
    var hints = hs.map(function (h) { return h.level_hint; });
    var level;
    if (domain === 'health') level = hints.indexOf('주의') >= 0 ? '주의' : hints.indexOf('변화') >= 0 ? '변화' : '안정';
    else if (hints.indexOf('주의') >= 0 && score <= 0) level = '주의';
    else if (score >= 3) level = '상승';
    else if (hints.indexOf('주의') >= 0 && score < 2) level = '주의';
    else if (hints.indexOf('변화') >= 0) level = '변화';
    else if (hints.indexOf('상승') >= 0 && score >= 1) level = '상승';
    else if (score <= -2) level = '주의';
    else level = '안정';
    out[domain] = {title:I.domain_titles[domain], level:level, summary:I.summaries[domain][level],
      points: hs.length ? hs.slice(0,3).map(function (h) { return h.text; }) : [I.defaults[domain]],
      basis: hs.length ? hs.map(function (h) { return h.basis; }) : ['두드러진 자극 규칙 없음'],
      score:score, disclaimer:RAW.interpretations.disclaimer};
  });
  return out;
}

// ---- name ----
var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
var JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
var JONG = ['', 'ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function decompose(syl) {
  var code = syl.charCodeAt(0) - 0xAC00;
  return {cho:CHO[Math.floor(code/588)], jung:JUNG[Math.floor((code%588)/28)], jong:JONG[code%28]};
}
var SOUND_MAIN = {'ㄱ':'wood','ㅋ':'wood','ㄲ':'wood','ㄴ':'fire','ㄷ':'fire','ㄹ':'fire','ㅌ':'fire','ㄸ':'fire','ㅇ':'earth','ㅎ':'earth','ㅅ':'metal','ㅈ':'metal','ㅊ':'metal','ㅆ':'metal','ㅉ':'metal','ㅁ':'water','ㅂ':'water','ㅍ':'water','ㅃ':'water'};
var SOUND_HAERYE = Object.assign({}, SOUND_MAIN, {'ㅁ':'earth','ㅂ':'earth','ㅍ':'earth','ㅃ':'earth','ㅇ':'water','ㅎ':'water'});
function pairScore(a, b) {
  if (GENERATES[a] === b) return {score:2, relation:'forward', relation_ko:'상생(순방향)'};
  if (GENERATES[b] === a) return {score:1, relation:'reverse', relation_ko:'상생(역방향)'};
  if (a === b) return (a === 'earth' || a === 'water')
    ? {score:1, relation:'same', relation_ko:'상비'} : {score:0, relation:'same', relation_ko:'상비'};
  if (CONTROLS[a] === b) return {score:-2, relation:'control', relation_ko:'상극'};
  return {score:-2, relation:'controlled', relation_ko:'상극'};
}
var JONG_REP = {'ㄱ':'ㄱ','ㄲ':'ㄱ','ㄳ':'ㄱ','ㄴ':'ㄴ','ㄵ':'ㄴ','ㄶ':'ㄴ','ㄷ':'ㄷ','ㄹ':'ㄹ','ㄺ':'ㄱ','ㄻ':'ㅁ','ㄼ':'ㄹ','ㄽ':'ㄹ','ㄾ':'ㄹ','ㄿ':'ㅂ','ㅀ':'ㄹ','ㅁ':'ㅁ','ㅂ':'ㅂ','ㅄ':'ㅂ','ㅅ':'ㄷ','ㅆ':'ㄷ','ㅇ':'ㅇ','ㅈ':'ㄷ','ㅊ':'ㄷ','ㅋ':'ㄱ','ㅌ':'ㄷ','ㅍ':'ㅂ','ㅎ':'ㄷ'};
function effectiveChosung(name, pronunciation) {
  var parts = name.split('').map(decompose);
  var eff = parts.map(function (p) { return p.cho; });
  if (pronunciation === 'link') {
    for (var i = 1; i < parts.length; i++) {
      var prevJong = parts[i-1].jong;
      if (!prevJong) continue;
      if (parts[i].cho === 'ㅇ') eff[i] = JONG_REP[prevJong] || eff[i];
      else if (parts[i].cho === 'ㅎ') {
        var rep = JONG_REP[prevJong];
        if (rep === 'ㄱ') eff[i] = 'ㅋ';
        else if (rep === 'ㄷ') eff[i] = 'ㅌ';
        else if (rep === 'ㅂ') eff[i] = 'ㅍ';
        else if ('ㅈㅅㅆ'.indexOf(prevJong) >= 0) eff[i] = 'ㅊ';
      }
    }
  }
  return {parts:parts, chosung:parts.map(function (p) { return p.cho; }), effective:eff};
}
function validateName(name, hanja) {
  if (!name) throw err('BAD_NAME', '이름을 입력해 주세요.');
  var syls = name.split('');
  if (syls.length < 2 || syls.some(function (s) { var c = s.charCodeAt(0); return c < 0xAC00 || c > 0xD7A3; }))
    throw err('BAD_NAME', '한글 이름만 입력해 주세요. (성 포함 2음절 이상)');
  if (hanja) {
    var hs = hanja.split('');
    if (hs.length !== syls.length) throw err('BAD_HANJA', '한자 길이가 이름과 같아야 합니다.');
    if (hs.some(function (h) { var c = h.charCodeAt(0);
      return !((c >= 0x3400 && c <= 0x4DBF) || (c >= 0x4E00 && c <= 0x9FFF) || (c >= 0xF900 && c <= 0xFAFF)); }))
      throw err('BAD_HANJA', '한자만 입력해 주세요.');
  }
}
function surnameBlock(name, hanja, dialect) {
  var first = name[0];
  var row = null;
  RAW.surnames.forEach(function (s) { if (s.hangul === first) row = s; });
  var cho = decompose(first).cho;
  var table = dialect === 'haerye' ? SOUND_HAERYE : SOUND_MAIN;
  if (!row) {
    var uStrokes = hanja && RAW.hanja[hanja[0]] ? RAW.hanja[hanja[0]].strokes : null;
    var uEl = hanja && RAW.hanja[hanja[0]] && RAW.hanja[hanja[0]].element ? RAW.hanja[hanja[0]].element : table[cho];
    return {hangul:first, hanja:hanja ? hanja[0] : '', hanja_status:hanja ? 'specified' : 'unknown',
      hanja_candidates:hanja ? [hanja[0]] : [], in_table:false, cho:cho, strokes:uStrokes,
      element:uEl, sound_element:table[cho], _row:null};
  }
  var candidates = [row.hanja].concat(row.hanja_alt || []);
  var status, hanjaOut, strokes;
  if (hanja) { status = 'specified'; hanjaOut = hanja[0];
    strokes = (RAW.hanja[hanja[0]] && RAW.hanja[hanja[0]].strokes) ? RAW.hanja[hanja[0]].strokes : row.strokes; }
  else if (candidates.length > 1) { status = 'ambiguous'; hanjaOut = ''; strokes = null; }
  else { status = 'resolved_unique'; hanjaOut = row.hanja; strokes = row.strokes; }
  var el = hanjaOut && RAW.hanja[hanjaOut] && RAW.hanja[hanjaOut].element
    ? RAW.hanja[hanjaOut].element : table[cho];
  return {hangul:first, hanja:hanjaOut, hanja_status:status, hanja_candidates:candidates,
    in_table:true, cho:cho, strokes:strokes, element:el, sound_element:table[cho], _row:row};
}
function gradeOf(score) { return score >= 85 ? '매우 조화' : score >= 70 ? '양호' : score >= 55 ? '보완 여지' : '상충 요소 있음'; }
function normalize(weights, fracs) {
  var applied = Object.keys(weights).filter(function (k) { return fracs[k] !== null && fracs[k] !== undefined; });
  var den = applied.reduce(function (s, k) { return s + weights[k]; }, 0);
  var breakdown = {}, max = {}, status = {};
  Object.keys(weights).forEach(function (k) {
    status[k] = applied.indexOf(k) >= 0 ? 'ok' : 'not_applicable';
    if (applied.indexOf(k) >= 0) {
      breakdown[k] = round(100 * weights[k] * fracs[k] / den, 1);
      max[k] = round(100 * weights[k] / den, 1);
    }
  });
  var score = round(100 * applied.reduce(function (s, k) { return s + weights[k] * fracs[k]; }, 0) / den, 1);
  return {score:score, breakdown_100:breakdown, max_100:max, status:status};
}
function buildName(opts, sajuCtx, saju) {
  var name = opts.name, hanja = opts.hanja || '';
  validateName(name, hanja);
  var strokesBasis = opts.strokes || 'won', dialect = opts.dialect || 'mainstream',
      pronunciation = opts.pronunciation || 'link';
  var table = dialect === 'haerye' ? SOUND_HAERYE : SOUND_MAIN;
  var warnings = [];
  function warn(w, prio) { if (!warnings.some(function (x) { return x.w === w; })) warnings.push({w:w, p:prio || 5}); }
  var sb = surnameBlock(name, hanja, dialect);
  var surname = {hangul:sb.hangul, hanja:sb.hanja, hanja_status:sb.hanja_status,
    hanja_candidates:sb.hanja_candidates, in_table:sb.in_table, cho:sb.cho, strokes:sb.strokes,
    element:sb.element, sound_element:sb.sound_element};
  if (sb.hanja_status === 'unknown' && !sb.in_table) warn('성씨가 표(26개 성씨)에 없어 성씨 한자·수리가 해당 없습니다.', 6);
  if (sb.hanja_status === 'ambiguous')
    warn('성씨 한자 미확정 — ' + sb.hangul + '의 한자 후보: ' + sb.hanja_candidates.join('·') +
      '. 한자 입력칸에 성씨 한자를 직접 입력하기 전에는 수리(원형이정)를 계산하지 않습니다.', 6);
  var chars = [];
  if (hanja) {
    chars = hanja.split('').map(function (ch, i) {
      var info = RAW.hanja[ch];
      if (!info) return {char:ch, hangul:name[i], kind:i === 0 ? 'surname' : 'given', reading:name[i],
        hun:'', meaning_en:'', strokes:null, element:null, in_pool:false};
      return {char:ch, hangul:name[i], kind:i === 0 ? 'surname' : 'given',
        reading:(info.reading && info.reading[0]) || name[i], hun:info.hun || '',
        meaning_en:info.meaning_en || '', strokes:info.strokes, element:info.element, in_pool:true};
    });
    var outPool = chars.filter(function (c) { return !c.in_pool; }).map(function (c) { return c.char; });
    if (outPool.length) warn('인명용 한자 536자 풀 밖 글자: ' + outPool.join('') + ' — 수리·자원오행 제외(한자 뜻은 있는 그대로 표시)', 1);
  } else warn('한글만 입력 — 한자 뜻·수리(4격) 제외, 나머지 항목으로 100점 정규화', 7);
  // sound
  var ec = effectiveChosung(name, pronunciation);
  var soundEls = ec.effective.map(function (c) { return table[c]; });
  var pairs = [], pairSum = 0;
  for (var i = 0; i < name.length - 1; i++) {
    var ps = pairScore(soundEls[i], soundEls[i+1]);
    pairSum += ps.score;
    pairs.push({from:name[i], to:name[i+1], relation:ps.relation, relation_ko:ps.relation_ko, score:ps.score * 1.0});
  }
  var avg = pairs.length ? pairSum / pairs.length : 0;
  var sound = {chosung:ec.chosung, effective_chosung:ec.effective, elements:soundEls, pairs:pairs,
    average:round(avg, 4), fraction:round(clamp((avg + 2) / 4, 0, 1), 4)};
  // suri
  var suri = null, suriFrac = null;
  function suriNA(note) { return {status:'not_applicable', note:note, fraction:null, basis:strokesBasis}; }
  if (!hanja) suri = suriNA('한글만 입력 — 한자 획수·수리 제외, 나머지 항목으로 100점 정규화');
  else if (name.length !== 3) { suri = suriNA('원형이정 4격은 성 1자 + 이름 2자만 계산 — 외자 이름·복성은 해당 없음(제외 후 100점 정규화)');
    warn('원형이정 4격은 성 1자 + 이름 2자만 계산 — 해당 없음', 8); }
  else if (!sb.hanja) suri = suriNA('성씨 한자 미확정 — 수리 제외, 나머지 항목으로 100점 정규화');
  else if (chars.some(function (c) { return !c.strokes; })) suri = suriNA('획수 정보가 없는 한자 포함 — 수리 제외, 나머지 항목으로 100점 정규화');
  else {
    suri = computeSuri(chars, strokesBasis);
    suriFrac = suri.fraction;
    if (suri.disputed_numbers.length)
      warn('81수리 ' + suri.disputed_numbers.join('·') + '은 출처가 갈리는 수(disputed) — 길·흉을 단정하지 않음', 5);
    if (suri.other_basis && Math.abs(suri.other_basis.fraction - suri.fraction) > 1e-9)
      warn('획수 기준에 따라 수리가 달라집니다 — ' + strokesBasis + ' 기준 ' + suri.fraction.toFixed(2) +
        ' / ' + suri.other_basis.basis + ' 기준 ' + suri.other_basis.fraction.toFixed(2) +
        ' (' + (strokesBasis === 'won' ? '원획' : '필획') + ' 기준으로 계산, 기준 차이 참고)', 2);
  }
  // saju match
  var sajuMatch = null, sajuFrac = null;
  if (saju) {
    var raw = 5, coveredSound = [], coveredEl = [];
    var givenSoundEls = soundEls.slice(1);
    var primary = saju.primary_deficient;
    givenSoundEls.forEach(function (e) {
      if (e === primary) { raw += 4; if (coveredSound.indexOf(e) < 0) coveredSound.push(e); }
      else if (saju.deficient.indexOf(e) >= 0) { raw += 3; if (coveredSound.indexOf(e) < 0) coveredSound.push(e); }
      else if (saju.excess.indexOf(e) >= 0) raw -= 3;
    });
    chars.slice(1).forEach(function (c) {
      if (!c.element) return;
      if (c.element === primary) { raw += 8; if (coveredEl.indexOf(c.element) < 0) coveredEl.push(c.element); }
      else if (saju.deficient.indexOf(c.element) >= 0) { raw += 5; if (coveredEl.indexOf(c.element) < 0) coveredEl.push(c.element); }
      else if (saju.excess.indexOf(c.element) >= 0) raw -= 5;
    });
    raw = clamp(raw, 0, 25);
    var missed = saju.deficient.filter(function (e) {
      return coveredSound.indexOf(e) < 0 && coveredEl.indexOf(e) < 0; });
    sajuFrac = round(raw / 25, 4);
    sajuMatch = {deficient_ordered:saju.deficient_ordered, excess:saju.excess,
      covered_by_sound:coveredSound, covered_by_element:coveredEl, missed:missed,
      raw:raw * 1.0, fraction:sajuFrac};
  } else warn('생년월일 미입력 — 사주 보완 제외, 나머지 항목으로 100점 정규화', 4);
  // meaning
  var meaning = null, meaningFrac = null;
  if (hanja) {
    var filled = chars.filter(function (c) { return c.hun || c.meaning_en; }).length;
    var unknownInPool = chars.filter(function (c) { return c.in_pool && !c.element; });
    meaningFrac = round(filled / chars.length, 4);
    meaning = {filled:filled, total:chars.length, fraction:meaningFrac,
      chars:chars.map(function (c) { return {char:c.char, hun:c.hun, meaning_en:c.meaning_en,
        element:c.element, element_status:c.element ? 'known' : (c.in_pool ? 'unknown' : 'not_applicable')}; }),
      elements_known:chars.length - unknownInPool.length, elements_unknown:unknownInPool.length};
    if (unknownInPool.length) warn('자원오행 값이 없는 한자(미상): ' + unknownInPool.map(function (c) { return c.char; }).join('') + ' — 감점하지 않음', 3);
  }
  // fluency
  var fluRaw = 10, penalties = [];
  for (var j = 0; j < name.length - 1; j++) {
    var a = ec.parts[j], b = ec.parts[j+1], pair = name[j] + name[j+1];
    if (a.jong && b.jong) { fluRaw -= 2; penalties.push({pair:pair, delta:-2, reason:'인접 음절 모두 받침'}); }
    if (a.jong === 'ㄴ' && b.cho === 'ㄹ') { fluRaw -= 2; penalties.push({pair:pair, delta:-2, reason:'ㄴ 받침 뒤 ㄹ 초성'}); }
    if (a.jong === 'ㄹ' && b.cho === 'ㄴ') { fluRaw -= 2; penalties.push({pair:pair, delta:-2, reason:'ㄹ 받침 뒤 ㄴ 초성'}); }
    if (a.jung === b.jung) { fluRaw -= 1; penalties.push({pair:pair, delta:-1, reason:'인접 음절 같은 모음'}); }
  }
  fluRaw = clamp(fluRaw, 0, 10);
  var fluency = {raw:fluRaw * 1.0, fraction:round(fluRaw / 10, 4), penalties:penalties};
  var weights = {saju:30, sound:25, suri:20, meaning:15, fluency:10};
  var fracs = {saju:sajuFrac, sound:sound.fraction, suri:suriFrac, meaning:meaningFrac, fluency:fluency.fraction};
  var norm = normalize(weights, fracs);
  // sentences
  var strengths = [], issues = [], improvements = [];
  var basisKo = strokesBasis === 'won' ? '원획' : '필획';
  pairs.forEach(function (pr, idx) {
    if (pr.relation === 'forward')
      strengths.push('음령오행 ' + pr.from + '→' + pr.to + '이 ' + EL_HANJA[soundEls[idx]] + '→' + EL_HANJA[soundEls[idx+1]] + ' 순방향 상생으로 자연스럽습니다.');
  });
  if (suri && suri.grids) ['won','hyeong','i','jeong'].forEach(function (g) {
    var gr = suri.grids[g];
    if (gr.class === '길') strengths.push(basisKo + ' 기준 ' + gr.label + ' ' + gr.number + '(' + gr.name + ') — 전통 수리 ' + gr.grade + '수.');
  });
  if (sajuMatch && (sajuMatch.covered_by_sound.length || sajuMatch.covered_by_element.length)) {
    var covered = sajuMatch.covered_by_sound.concat(sajuMatch.covered_by_element)
      .filter(function (e, i, arr) { return arr.indexOf(e) === i; });
    strengths.push('사주에서 부족한 ' + covered.map(function (e) { return EL_HANJA[e]; }).join('·') + ' 기운을 이름의 초성·자원오행이 보완합니다.');
  }
  if (saju && !saju.deficient.length) strengths.push('사주 오행 분포에 뚜렷한 부족 오행이 없어 이름이 균형을 해치지 않습니다.');
  if (meaning && meaning.filled === meaning.total) strengths.push('이름 한자의 훈·뜻이 모두 확인됩니다.');
  if (fluency.raw >= 10) strengths.push('발음이 부드러워 걸림이 없습니다.');
  if (!strengths.length) strengths.push('두드러진 강점 규칙은 없지만 치명적인 상충 요소도 확인되지 않았습니다.');
  pairs.forEach(function (pr, idx) {
    if (pr.relation === 'control' || pr.relation === 'controlled')
      issues.push('음령오행 ' + pr.from + '→' + pr.to + '(' + EL_HANJA[soundEls[idx]] + '→' + EL_HANJA[soundEls[idx+1]] + ')이 상극입니다 — 전통 음령오행 기준 주의.');
  });
  if (suri && suri.grids) ['won','hyeong','i','jeong'].forEach(function (g) {
    var gr = suri.grids[g];
    if (gr.class === '흉' || gr.class === '반흉')
      issues.push(basisKo + ' 기준 ' + gr.label + ' ' + gr.number + '(' + gr.name + ') — 전통 수리 기준 주의(예측 아님).');
  });
  if (suri && suri.disputed_numbers && suri.disputed_numbers.length)
    issues.push('81수리 ' + suri.disputed_numbers.join('·') + '은 출처에 따라 길·흉 분류가 갈리는 수(disputed) — 단정하지 않습니다.');
  if (sajuMatch && sajuMatch.missed.length)
    issues.push('사주에서 부족한 ' + sajuMatch.missed.map(function (e) { return EL_HANJA[e]; }).join('·') + ' 오행을 이름의 초성·자원오행이 채우지 못했습니다.');
  if (meaning && meaning.filled < meaning.total) issues.push('훈·뜻 정보가 비어 있는 한자가 있습니다.');
  if (penalties.length) issues.push('발음 걸림이 있습니다: ' + penalties.slice(0,3).map(function (p) {
    return p.pair + '(' + p.reason + ')'; }).join('; ') + '.');
  if (!issues.length) issues.push('전통 성명학 기준에서 두드러진 주의 항목은 확인되지 않았습니다.');
  if (sajuMatch) sajuMatch.missed.forEach(function (e) {
    var chos = Object.keys(table).filter(function (c) { return table[c] === e && 'ㄲㄸㅃㅆㅉ'.indexOf(c) < 0; });
    improvements.push('부족 오행 ' + EL_HANJA[e] + '를 채우려면 초성 ' + chos.join('·') +
      ' 계열이나 자원오행 ' + EL_HANJA[e] + ' 한자가 전통적으로 보완으로 봅니다 — 해석 참고 포인트입니다.');
  });
  if (penalties.length) improvements.push('발음이 걸리는 구간은 천천히 또박또박 부르는 연습이 도움이 됩니다.');
  improvements.push('이 진단은 이미 쓰고 있는 이름의 해석 참고이며 개명을 권하지 않습니다.');
  return {full_hangul:name, full_hanja:hanja, surname:surname,
    given:{hangul:name.slice(1), hanja:hanja ? hanja.slice(1) : ''}, chars:chars,
    sound:sound, suri:suri, saju_match:sajuMatch, meaning:meaning, fluency:fluency,
    score:norm.score, score_max:100, grade:gradeOf(norm.score),
    breakdown_100:norm.breakdown_100, max_100:norm.max_100, status:norm.status,
    strengths:strengths, issues:issues, improvements:improvements,
    warnings:warnings.slice().sort(function (a,b) { return a.p - b.p; }).map(function (x) { return x.w; }),
    notes:['이 진단은 이미 쓰고 있는 이름의 해석 참고이며 개명을 권하지 않습니다.',
      "scores are a cultural reference, not a judgment of a name's worth"]};
}
function computeSuri(chars, basis) {
  var other = basis === 'won' ? 'fil' : 'won';
  function gridsFor(b) {
    var s = chars[0].strokes[b], n1 = chars[1].strokes[b], n2 = chars[2].strokes[b];
    function red(x) { while (x > 81) x -= 80; return x; }
    return {won:red(n1+n2), hyeong:red(s+n1), i:red(s+n2), jeong:red(s+n1+n2)};
  }
  var labels = {won:['원격','초년'], hyeong:['형격','청년·중년'], i:['이격','중년·장년'], jeong:['정격','말년·총운']};
  var points = {'길':1.0,'반길':0.5,'평':0.25,'반흉':0,'흉':0};
  function build(b, full) {
    var nums = gridsFor(b), grids = {}, sum = 0, disputed = [];
    ['won','hyeong','i','jeong'].forEach(function (g) {
      var row = RAW.stroke81[String(nums[g])];
      sum += points[row.class];
      if (row.disputed && disputed.indexOf(nums[g]) < 0) disputed.push(nums[g]);
      grids[g] = full
        ? {label:labels[g][0], stage:labels[g][1], number:nums[g], name:row.name, grade:row.grade, class:row.class, disputed:!!row.disputed}
        : {number:nums[g], name:row.name, grade:row.grade};
    });
    return {numbers:nums, grids:grids, fraction:round(sum/4, 4), disputed:disputed};
  }
  var main = build(basis, true), alt = build(other, false);
  return {basis:basis, grids:main.grids, fraction:main.fraction, disputed_numbers:main.disputed,
    other_basis:{basis:other, numbers:alt.numbers, grids:alt.grids, fraction:alt.fraction}};
}
// ---- match ----
function nameElements(name, hanja, dialect, pronunciation) {
  var table = dialect === 'haerye' ? SOUND_HAERYE : SOUND_MAIN;
  var ec = effectiveChosung(name, pronunciation);
  var soundEls = ec.effective.map(function (c) { return table[c]; });
  var hanjaEls = [];
  if (hanja) hanja.split('').forEach(function (ch) {
    var info = RAW.hanja[ch]; if (info && info.element) hanjaEls.push(info.element); });
  return {name:name, hanja:hanja || '', elements:soundEls.concat(hanjaEls),
    sound_elements:soundEls, hanja_elements:hanjaEls};
}
function buildMatch(opts, ctxA, sajuA, ctxB, sajuB) {
  var relation = opts.relation || 'love';
  if (['love','business','general'].indexOf(relation) < 0) throw err('BAD_RELATION', '관계 모드는 love/business/general 중 하나여야 합니다.');
  var dialect = opts.dialect || 'mainstream', pronunciation = opts.pronunciation || 'link';
  var ganA = ctxA.pillars.day[0], ganB = ctxB.pillars.day[0];
  var elA = GAN_ELEMENT[ganA], elB = GAN_ELEMENT[ganB];
  var dmRelation, dmDetail, dmFrac;
  var combine = RAW.relations.gan_combine.filter(function (e) { return pairEq(e.pair, ganA, ganB); })[0];
  var clash = RAW.relations.gan_clash.filter(function (e) { return pairEq(e.pair, ganA, ganB); })[0];
  if (combine) { dmRelation = '천간 합'; dmDetail = combine.name; dmFrac = 1.0; }
  else if (clash) { dmRelation = '천간 충'; dmDetail = clash.name; dmFrac = 0.1; }
  else if (GENERATES[elA] === elB) { dmRelation = '상생'; dmFrac = 0.85; dmDetail = ganA + '(' + EL_HANJA[elA] + ') · ' + ganB + '(' + EL_HANJA[elB] + ') 상생'; }
  else if (GENERATES[elB] === elA) { dmRelation = '상생'; dmFrac = 0.80; dmDetail = ganA + '(' + EL_HANJA[elA] + ') · ' + ganB + '(' + EL_HANJA[elB] + ') 상생'; }
  else if (elA === elB) { dmRelation = '같은 오행'; dmFrac = 0.6; dmDetail = ganA + '(' + EL_HANJA[elA] + ') · ' + ganB + '(' + EL_HANJA[elB] + ') 같은 오행'; }
  else { dmRelation = '상극'; dmFrac = 0.2; dmDetail = ganA + '(' + EL_HANJA[elA] + ') · ' + ganB + '(' + EL_HANJA[elB] + ') 상극'; }
  var dayMaster = {a:{gan:ganA, ko:GAN_KO[ganA], element:elA, yin_yang:YANG_GAN.indexOf(ganA)>=0?'yang':'yin'},
    b:{gan:ganB, ko:GAN_KO[ganB], element:elB, yin_yang:YANG_GAN.indexOf(ganB)>=0?'yang':'yin'},
    relation:dmRelation, detail:dmDetail, fraction:dmFrac,
    note:'천간 합·충을 먼저 보고, 없으면 오행 상생·상극·비화로 본다.'};
  // branches
  var levels = [['day','일지(배우자궁)',0.6],['month','월지',0.2],['year','연지',0.2]];
  var pairs = [], weighted = 0;
  levels.forEach(function (lv) {
    var a = ctxA.pillars[lv[0]][1], b = ctxB.pillars[lv[0]][1];
    var rels = branchPairRelations(a, b).map(function (r) {
      return {name:r.relation, detail:r.detail, kind:r.kind}; });
    halfCombinations(a, b).forEach(function (h) {
      if (!rels.some(function (r) { return r.name === '반합'; })) rels.push({name:'반합', detail:h.detail}); });
    var selfPunish = a === b && '辰午酉亥'.indexOf(a) >= 0;
    if (a === b && !selfPunish) rels.push({name:'비화', detail:a + b});
    var score;
    if (a === b && !selfPunish) score = 0.55;
    else {
      score = 0.5;
      rels.forEach(function (r) {
        if (r.name === '육합') score += 0.5;
        else if (r.name === '반합') score += 0.25;
        else if (r.name === '충') score -= 0.4;
        else if (r.name === '형') score -= 0.3;
        else if (r.name === '원진') score -= 0.35;
        else if (r.name === '해') score -= 0.25;
        else if (r.name === '파') score -= 0.2;
      });
      score = clamp(score, 0, 1);
    }
    weighted += lv[2] * score;
    pairs.push({level:lv[0], label:lv[1], weight:lv[2], a:a, b:b,
      relations:rels.map(function (r) { return {name:r.name, detail:r.detail}; }), score:round(score,4), _raw:rels});
  });
  var branchesA = ['year','month','day'].map(function (k) { return ctxA.pillars[k][1]; });
  var branchesB = ['year','month','day'].map(function (k) { return ctxB.pillars[k][1]; });
  var groupsA = branchGroupRelations(branchesA).map(function (g) { return g.name; });
  var groupsB = branchGroupRelations(branchesB).map(function (g) { return g.name; });
  var groupRels = branchGroupRelations(branchesA.concat(branchesB))
    .filter(function (g) { return groupsA.indexOf(g.name) < 0 && groupsB.indexOf(g.name) < 0; })
    .map(function (g) { return {type:g.relation, name:g.name, detail:g.detail, members:g.members}; });
  var branchesFrac = round(clamp(weighted + 0.05 * groupRels.length, 0, 1), 4);
  var branches = {pairs:pairs.map(function (p) { return {level:p.level, label:p.label, weight:p.weight,
      a:p.a, b:p.b, relations:p.relations, score:p.score}; }),
    group_relations:groupRels, fraction:branchesFrac,
    note:'일지(배우자궁) 60% · 월지 20% · 연지 20%, 두 사람 지지가 합쳐 만든 삼합·방합은 각 +0.05 보조.'};
  // elements
  function filledBy(deficientOrdered, mine, other) {
    return deficientOrdered.filter(function (e) { return other[e] > mine[e] && other[e] >= 0.12; })
      .map(function (e) { return {element:e, element_ko:EL_KO[e], a_ratio:mine[e], b_ratio:other[e]}; });
  }
  var aFilled = sajuA.deficient_ordered.filter(function (e) { return sajuB.ratios[e] > sajuA.ratios[e] && sajuB.ratios[e] >= 0.12; })
    .map(function (e) { return {element:e, element_ko:EL_KO[e], a_ratio:sajuA.ratios[e], b_ratio:sajuB.ratios[e]}; });
  var bFilled = sajuB.deficient_ordered.filter(function (e) { return sajuA.ratios[e] > sajuB.ratios[e] && sajuA.ratios[e] >= 0.12; })
    .map(function (e) { return {element:e, element_ko:EL_KO[e], a_ratio:sajuA.ratios[e], b_ratio:sajuB.ratios[e]}; });
  var conflict = sajuA.excess.filter(function (e) { return sajuB.excess.indexOf(e) >= 0; });
  var elScore = 0.5 + 0.15 * Math.min(aFilled.length + bFilled.length, 3) - 0.15 * conflict.length;
  var balanced = !aFilled.length && !bFilled.length && !conflict.length;
  if (balanced && !sajuA.deficient.length && !sajuB.deficient.length) elScore += 0.15;
  var elements = {a:{day_element:elA, deficient_ordered:sajuA.deficient_ordered, excess:sajuA.excess, ratios:sajuA.ratios},
    b:{day_element:elB, deficient_ordered:sajuB.deficient_ordered, excess:sajuB.excess, ratios:sajuB.ratios},
    a_filled_by_b:aFilled, b_filled_by_a:bFilled, excess_conflict:conflict,
    fraction:round(clamp(elScore, 0, 1), 4),
    note:"상대의 오행 비율이 12% 이상이고 내 비율보다 높을 때 '부족 오행을 채워 준다'로 계산. 과다 오행이 겹치면 감점."};
  // names
  var names = null, namesFrac = null, nameWarnings = [];
  if (opts.a.name && opts.b.name) {
    validateName(opts.a.name, opts.a.hanja || ''); validateName(opts.b.name, opts.b.hanja || '');
    var na = nameElements(opts.a.name, opts.a.hanja, dialect, pronunciation);
    var nb = nameElements(opts.b.name, opts.b.hanja, dialect, pronunciation);
    [['A', opts.a], ['B', opts.b]].forEach(function (pair) {
      var p = pair[1];
      if (p.hanja) {
        var oop = p.hanja.split('').filter(function (ch) { return !RAW.hanja[ch]; });
        if (oop.length) nameWarnings.push(pair[0] + ' 이름 한자 중 인명용 536자 풀 밖 글자 ' + oop.join('') + ' — 자원오행 제외');
      }
    });
    var counts = {forward:0, reverse:0, same:0, control:0}, sum = 0, cnt = 0;
    na.elements.forEach(function (ea) { nb.elements.forEach(function (eb) {
      var ps = pairScore(ea, eb); sum += ps.score; cnt++;
      counts[ps.relation === 'controlled' ? 'control' : ps.relation]++;
    }); });
    var avg = cnt ? sum / cnt : 0;
    namesFrac = round(clamp((avg + 2) / 4, 0, 1), 4);
    names = {applicable:true, a:na, b:nb, pair_count:cnt, counts:counts,
      average:round(avg, 4), fraction:namesFrac,
      note:'두 사람 이름의 음령오행(초성)과 한자 자원오행 쌍을 모두 비교한 평균 — 참고 보조 점수.'};
  }
  var weights = {day_master:25, branches:30, elements:30, names:15};
  var fracs = {day_master:dmFrac, branches:branchesFrac, elements:elements.fraction, names:namesFrac};
  var norm = normalize(weights, fracs);
  var gradeKey = norm.score >= 85 ? 'high' : norm.score >= 70 ? 'good' : norm.score >= 55 ? 'mid' : 'low';
  // texts
  var M = RAW.interpretations.match;
  var strengths = [], cautions = [], notes = [
    '궁합 점수는 전통 해석 요소를 규칙 기반으로 합산한 참고 지표이며 관계의 성패를 단정하지 않습니다.',
    '관계 모드(연애·비즈니스·일반)에 따라 같은 계산 결과를 다른 관점의 문구로 풀어냅니다.',
    '생년월일시·이름은 계산에만 쓰고 저장하지 않습니다.'];
  if (!names) notes.push('두 사람 이름이 모두 입력되지 않아 이름 조화를 제외하고 나머지 항목으로 100점 정규화했습니다.');
  nameWarnings.forEach(function (w) { if (notes.indexOf(w) < 0) notes.push(w); });
  function applyRule(code, detail) {
    var r = M.rules[code]; if (!r) return;
    var text = (r.texts[relation] || '').split('{detail}').join(detail || '');
    if (!text) return;
    if (r.kind === 'strength') strengths.push(text);
    else if (r.kind === 'caution') cautions.push(text);
    else notes.push(text);
  }
  var dmCode = {'천간 합':'match_day_hab','천간 충':'match_day_chung','상생':'match_day_saeng','같은 오행':'match_day_same','상극':'match_day_geuk'}[dmRelation];
  applyRule(dmCode, dmDetail);
  var relCode = {'육합':'yukhap','반합':'banhap','충':'chung','형':'hyeong','원진':'wonjin','해':'hae','파':'pa'};
  pairs.forEach(function (p) {
    var real = p._raw.filter(function (r) { return r.name !== '비화'; });
    if (!p._raw.length) applyRule('match_branch_' + p.level + '_none', p.label + ' ' + p.a + '·' + p.b);
    real.forEach(function (r) {
      var code = r.name === '형' && r.kind === '자형' ? 'jahyeong' : relCode[r.name];
      if (code) applyRule('match_branch_' + p.level + '_' + code, p.label + ' ' + r.detail);
    });
  });
  groupRels.forEach(function (g) { applyRule(g.type === '삼합' ? 'match_group_samhap' : 'match_group_banghap', g.name); });
  if (aFilled.length) applyRule('match_elements_a_filled', '');
  if (bFilled.length) applyRule('match_elements_b_filled', '');
  if (conflict.length) applyRule('match_elements_conflict', '');
  if (balanced) applyRule('match_elements_balanced', '');
  if (names) applyRule(namesFrac >= 0.7 ? 'match_names_good' : namesFrac <= 0.4 ? 'match_names_conflict' : 'match_names_neutral', '');
  return {relation:relation, relation_ko:M.relations[relation], score:norm.score, score_max:100,
    grade:gradeOf(norm.score), grade_key:gradeKey, breakdown_100:norm.breakdown_100,
    max_100:norm.max_100, status:norm.status, day_master:dayMaster, branches:branches,
    elements:elements, names:names, strengths:strengths, cautions:cautions, notes:notes,
    advice:{summary:M.advice[relation][gradeKey], tips:M.tips[relation]},
    disclaimer:RAW.interpretations.disclaimer};
}
// ---- API ----
function envelope(command, input, blocks) {
  var out = {schema_version:'1.0', rules_version:'saju-v1', score_max:100, command:command,
    input:input, disclaimer:DISCLAIMER};
  Object.keys(blocks).forEach(function (k) { out[k] = blocks[k]; });
  return out;
}
function echoBirth(input, opts) {
  if (opts.echoInput) { if (opts.birth) input.birth = opts.birth; if (opts.time) input.time = opts.time; if (opts.gender) input.gender = opts.gender; }
  return input;
}
var SajuEngine = {
  version: '0.1.0',
  tenGod: tenGod,
  yearPillar: yearPillar,
  doctor: function () {
    var counts = {hanja:Object.keys(RAW.hanja).length,
      hanjaElement:Object.keys(RAW.hanja).filter(function (k) { return RAW.hanja[k].element; }).length,
      surnames:RAW.surnames.length, stroke81:Object.keys(RAW.stroke81).length,
      sinsal:RAW.sinsal.sinsal.length, gongmang:RAW.sinsal.gongmang.length};
    var checks = [
      {name:'hanja', ok:counts.hanja === 536, count:counts.hanja},
      {name:'hanjaElement', ok:counts.hanjaElement === 265, count:counts.hanjaElement},
      {name:'surnames', ok:counts.surnames === 26, count:counts.surnames},
      {name:'stroke81', ok:counts.stroke81 === 81, count:counts.stroke81},
      {name:'sinsal', ok:counts.sinsal === 10, count:counts.sinsal},
      {name:'gongmang', ok:counts.gongmang === 6, count:counts.gongmang}];
    return {ok:checks.every(function (c) { return c.ok; }), counts:counts, checks:checks};
  },
  read: function (opts) {
    opts = opts || {};
    if (opts.time && !opts.birth) throw err('MISSING_BIRTH', '생년월일을 입력해 주세요.');
    var ctx = computeSaju(opts.birth, opts.time);
    return envelope('read', echoBirth({}, opts), {birth_info:ctx.birthInfo, saju:buildSaju(ctx)});
  },
  name: function (opts) {
    opts = opts || {};
    if (opts.time && !opts.birth) throw err('MISSING_BIRTH', '생년월일을 입력해 주세요.');
    validateName(opts.name, opts.hanja || '');
    var ctx = null, saju = null, blocks = {};
    if (opts.birth) { ctx = computeSaju(opts.birth, opts.time); saju = buildSaju(ctx); blocks.birth_info = ctx.birthInfo; }
    blocks.name = buildName(opts, ctx, saju);
    var input = {name:opts.name}; if (opts.hanja) input.hanja = opts.hanja;
    return envelope('name', echoBirth(input, opts), blocks);
  },
  fortune: function (opts) {
    opts = opts || {};
    if (opts.time && !opts.birth) throw err('MISSING_BIRTH', '생년월일을 입력해 주세요.');
    var ctx = computeSaju(opts.birth, opts.time);
    var saju = buildSaju(ctx);
    var year = opts.year || 2027;
    return envelope('fortune', echoBirth({}, opts),
      {birth_info:ctx.birthInfo, fortune:buildFortune(ctx, saju, opts.gender, year)});
  },
  match: function (opts) {
    opts = opts || {};
    if (!opts.a || !opts.b) throw err('MISSING_BIRTH', '두 사람의 생년월일을 입력해 주세요.');
    var ctxA = computeSaju(opts.a.birth, opts.a.time);
    var ctxB = computeSaju(opts.b.birth, opts.b.time);
    var aIn = {}, bIn = {};
    if (opts.a.name) aIn.name = opts.a.name;
    if (opts.a.hanja) aIn.hanja = opts.a.hanja;
    if (opts.b.name) bIn.name = opts.b.name;
    if (opts.b.hanja) bIn.hanja = opts.b.hanja;
    if (opts.echoInput) {
      if (opts.a.birth) aIn.birth = opts.a.birth; if (opts.a.time) aIn.time = opts.a.time; if (opts.a.gender) aIn.gender = opts.a.gender;
      if (opts.b.birth) bIn.birth = opts.b.birth; if (opts.b.time) bIn.time = opts.b.time; if (opts.b.gender) bIn.gender = opts.b.gender;
    }
    var input = {relation:opts.relation || 'love', a:aIn, b:bIn};
    return envelope('match', input, {
      birth_info:{a:ctxA.birthInfo, b:ctxB.birthInfo},
      match:buildMatch(opts, ctxA, buildSaju(ctxA), ctxB, buildSaju(ctxB))});
  }
};
if (typeof window !== 'undefined') window.SajuEngine = SajuEngine;
if (typeof globalThis !== 'undefined') globalThis.SajuEngine = SajuEngine;
})();
