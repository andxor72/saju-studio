#!/usr/bin/env python3
"""DOM-shim UI smoke test for Saju Studio (needs the Python `quickjs` package).

Parses the real index.html into a tiny fake DOM, loads the real
assets/data.js + assets/engine.js + assets/app.js in QuickJS, then drives
the four tabs, samples, language toggle, and error paths (Issue #1 §7).
Prints OK/FAIL per check and ALL PASSED; exits 1 on any failure.
"""
import json
import os
import sys
from html.parser import HTMLParser

try:
    import quickjs
except ImportError:
    print("FAIL quickjs package is required: pip install quickjs")
    sys.exit(1)

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)

fails = []


def check(cond, label):
    print(("OK   " if cond else "FAIL ") + label)
    if not cond:
        fails.append(label)


def read_file(*parts):
    with open(os.path.join(SITE, *parts), encoding="utf-8") as f:
        return f.read()


# ---------------------------------------------------------------- index.html
VOID = {"meta", "link", "input", "br", "hr", "img", "source"}


class Collector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.elements = []
        self.stack = []
        self.title = ""

    def handle_starttag(self, tag, attrs):
        el = {"tag": tag, "attrs": dict(attrs), "text": "", "options": []}
        self.elements.append(el)
        if tag == "option":
            for parent in reversed(self.stack):
                if parent["tag"] == "select":
                    parent["options"].append(el)
                    break
        if tag not in VOID:
            self.stack.append(el)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if self.stack and self.stack[-1]["tag"] == tag:
            self.stack.pop()

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i]["tag"] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if self.stack:
            self.stack[-1]["text"] += data
            if self.stack[-1]["tag"] == "title":
                self.title += data


index_html = read_file("index.html")
parser = Collector()
parser.feed(index_html)
elements = parser.elements
by_id = {e["attrs"]["id"]: e for e in elements if "id" in e["attrs"]}

# §7-1 document basics
check("Saju Studio" in parser.title, "document title contains Saju Studio")
for needle in ["Noto+Serif+KR", "Song+Myung", "Nanum+Brush+Script"]:
    check(needle in index_html, "Google Fonts includes " + needle)
for asset in ["assets/style.css", "assets/data.js", "assets/engine.js", "assets/en.js", "assets/app.js"]:
    check(asset + "?v=0.1.5" in index_html, asset + " linked with ?v=0.1.5")
check(index_html.count("?v=0.1.5") >= 5, "?v=0.1.5 appears at least 5 times")
check('lang="ko"' in index_html, "html lang=ko")
kname_links = [e for e in elements if e["tag"] == "a"
               and e["attrs"].get("href") == "https://kname.chorokong.com/"]
check(bool(kname_links) and all(e["attrs"].get("target") == "_blank" for e in kname_links),
      "K-Name Studio link opens in a new tab")
check(len(kname_links) >= 2, "K-Name Studio links point to kname.chorokong.com (header + footer)")
check("pages.dev" not in index_html and "github.io" not in index_html,
      "no old K-Name Studio / github.io links left in index.html")
# Native date/time inputs follow the OS/browser locale (연도-월-일, 오전/오후), so they are plain text fields
check('type="date"' not in index_html and 'type="time"' not in index_html,
      "index.html has no native date/time inputs (locale leak)")
for _fid in ["read-birth", "name-birth", "fortune-birth", "match-a-birth", "match-b-birth"]:
    _el = by_id.get(_fid, {})
    _a = _el.get("attrs", {})
    check(_el.get("tag") == "input" and _a.get("type") == "text" and _a.get("inputmode") == "numeric"
          and _a.get("data-i18n-placeholder") == "birthDatePlaceholder" and _a.get("placeholder"),
          "%s is a text date field with an i18n placeholder" % _fid)
for _fid in ["read-time", "name-time", "fortune-time", "match-a-time", "match-b-time"]:
    _el = by_id.get(_fid, {})
    _a = _el.get("attrs", {})
    check(_el.get("tag") == "input" and _a.get("type") == "text" and _a.get("inputmode") == "numeric"
          and _a.get("data-i18n-placeholder") == "birthTimePlaceholder" and _a.get("placeholder"),
          "%s is a text time field with an i18n placeholder" % _fid)
for _fid, _key in [("match-b-name", "nameBPlaceholder"), ("match-b-hanja", "hanjaBPlaceholder")]:
    check(by_id.get(_fid, {}).get("attrs", {}).get("data-i18n-placeholder") == _key,
          "%s placeholder is bound to i18n" % _fid)

for asset in [("assets", "data.js"), ("assets", "engine.js"), ("assets", "en.js"), ("assets", "app.js")]:
    if not os.path.exists(os.path.join(SITE, *asset)):
        check(False, "/".join(asset) + " exists")
        print("\nFAILED: %d" % len(fails))
        sys.exit(1)

# ------------------------------------------------------------- fake DOM shim
def element_spec(el):
    attrs = el["attrs"]
    value = attrs.get("value", "")
    if el["tag"] == "select" and el["options"]:
        chosen = next((o for o in el["options"] if "selected" in o["attrs"]),
                      el["options"][0])
        value = chosen["attrs"].get("value", "")
    return {
        "tag": el["tag"],
        "id": attrs.get("id", ""),
        "attrs": {k: ("" if v is None else v) for k, v in attrs.items()},
        "text": el["text"].strip(),
        "value": value,
        "hidden": "hidden" in attrs,
    }


specs = [element_spec(e) for e in elements if e["tag"] not in ("html", "head", "body")]

HARNESS = r"""
var __specs = __SPECS__;
var __els = [];
var __byId = {};
function __mkEl(spec) {
  var el = {
    tagName: (spec.tag || 'div').toUpperCase(), id: spec.id || '',
    value: spec.value || '', checked: false, hidden: !!spec.hidden,
    disabled: false, innerHTML: '', textContent: spec.text || '',
    type: (spec.attrs && spec.attrs.type) || '', placeholder: '',
    attrs: {}, dataset: {}, listeners: {}, _classes: []
  };
  Object.keys(spec.attrs || {}).forEach(function (k) {
    el.attrs[k] = spec.attrs[k];
    if (k.indexOf('data-') === 0) {
      var camel = k.slice(5).replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
      el.dataset[camel] = spec.attrs[k];
    }
  });
  el._classes = (el.attrs['class'] || '').split(/\s+/).filter(Boolean);
  el.classList = {
    add: function (c) { if (el._classes.indexOf(c) < 0) el._classes.push(c); },
    remove: function (c) { el._classes = el._classes.filter(function (x) { return x !== c; }); },
    contains: function (c) { return el._classes.indexOf(c) >= 0; },
    toggle: function (c, force) {
      var on = force === undefined ? !el.classList.contains(c) : !!force;
      if (on) el.classList.add(c); else el.classList.remove(c);
      return on;
    }
  };
  el.addEventListener = function (ev, fn) { el.listeners[ev] = fn; };
  el.getAttribute = function (k) {
    return el.attrs[k] !== undefined ? el.attrs[k] : null;
  };
  el.setAttribute = function (k, v) { el.attrs[k] = String(v); };
  el.removeAttribute = function (k) { delete el.attrs[k]; };
  el.focus = function () {};
  el.scrollIntoView = function () {};
  el.querySelector = function () { return null; };
  el.querySelectorAll = function () { return []; };
  el.getBoundingClientRect = function () { return { top: 100 }; };
  return el;
}
__specs.forEach(function (spec) {
  var el = __mkEl(spec);
  __els.push(el);
  if (el.id) __byId[el.id] = el;
});
function __getEl(id) {
  if (!__byId[id]) {
    var el = __mkEl({ tag: 'div', id: id, attrs: {}, text: '', value: '', hidden: false });
    __els.push(el);
    __byId[id] = el;
  }
  return __byId[id];
}
function __byI18n(key) {
  for (var i = 0; i < __els.length; i++) {
    if (__els[i].attrs['data-i18n'] === key) return __els[i];
  }
  return null;
}
var document = {
  readyState: 'complete',
  documentElement: { lang: 'ko' },
  title: __TITLE__,
  getElementById: __getEl,
  querySelector: function (sel) {
    var found = document.querySelectorAll(sel);
    return found.length ? found[0] : null;
  },
  querySelectorAll: function (sel) {
    if (sel.charAt(0) === '.') {
      var cls = sel.slice(1);
      return __els.filter(function (el) { return el.classList.contains(cls); });
    }
    if (sel.charAt(0) === '[' && sel.charAt(sel.length - 1) === ']') {
      var attr = sel.slice(1, -1);
      return __els.filter(function (el) { return el.attrs[attr] !== undefined; });
    }
    var _m = /^([a-zA-Z]+)\[([^=\]]+)="([^"]*)"\]$/.exec(sel);
    if (_m) {
      return __els.filter(function (el) {
        return el.tagName === _m[1].toUpperCase() && el.attrs[_m[2]] === _m[3];
      });
    }
    return [];
  },
  addEventListener: function () {}
};
globalThis.document = document;
globalThis.setTimeout = function (fn) { fn(); };
globalThis.scrollTo = function () {};
globalThis.pageYOffset = 0;
globalThis.window = globalThis;
function __click(id) { document.getElementById(id).listeners.click(); }
function __submit(id) {
  document.getElementById(id).listeners.submit({ preventDefault: function () {} });
}
function __set(id, value) { document.getElementById(id).value = value; }
function __val(id) { return document.getElementById(id).value; }
function __html(id) { return document.getElementById(id).innerHTML; }
function __hidden(id) { return document.getElementById(id).hidden; }
function __err(id) { return document.getElementById(id).textContent; }
"""

ctx = quickjs.Context()
ctx.eval(HARNESS.replace("__SPECS__", json.dumps(specs, ensure_ascii=False))
         .replace("__TITLE__", json.dumps(parser.title, ensure_ascii=False)))
for asset in [("assets", "data.js"), ("assets", "engine.js"), ("assets", "en.js"), ("assets", "app.js")]:
    try:
        ctx.eval(read_file(*asset))
        check(True, "/".join(asset) + " loads")
    except Exception as exc:  # noqa: BLE001 - report and stop
        check(False, "/".join(asset) + " loads (%s)" % exc)
        print("\nFAILED: %d" % len(fails))
        sys.exit(1)


def js(expr):
    return ctx.eval(expr)


# §7-2 tabs
check(js("document.querySelectorAll('.studio-tab').length") == 4, "4 studio tabs")
check(js("document.querySelectorAll('.studio-tab').map(function(t){return t.getAttribute('data-tab');}).join(',')")
      == "read,name,fortune,match", "tab data-tab order read/name/fortune/match")
check(js("document.querySelectorAll('.studio-tab').every(function(t){return t.getAttribute('role')==='tab';})"),
      "tabs have role=tab")
check(js("document.getElementById('tab-read').getAttribute('aria-selected')") == "true"
      and js("document.getElementById('tab-read').classList.contains('active')"),
      "read tab initially active")
for tab in ["name", "fortune", "match", "read"]:
    js("__click('tab-%s')" % tab)
    visible = [p for p in ["read", "name", "fortune", "match"]
               if not js("__hidden('panel-%s')" % p)]
    check(visible == [tab], "clicking %s tab shows only its panel" % tab)
    check(js("document.getElementById('tab-%s').getAttribute('aria-selected')" % tab) == "true",
          "%s tab aria-selected=true" % tab)

# §7-3 data bundle
counts = json.loads(js(r"""
(function () {
  var d = window.SAJU_RAW_DATA || {};
  function size(x) {
    if (!x) return 0;
    return Array.isArray(x) ? x.length : Object.keys(x).length;
  }
  function values(x) {
    if (!x) return [];
    return Array.isArray(x) ? x : Object.keys(x).map(function (k) { return x[k]; });
  }
  var hanja = d.hanja || d.hanja_inyeong;
  var surnames = d.surnames || d.surnames_ko;
  var sinsal = d.sinsal || {};
  return JSON.stringify({
    hanja: size(hanja),
    hanjaElement: values(hanja).filter(function (h) { return h && h.element; }).length,
    surnames: size(surnames),
    stroke81: size(d.stroke81),
    sinsal: size(sinsal.sinsal),
    gongmang: size(sinsal.gongmang)
  });
})()
"""))
check(counts["hanja"] == 536, "SAJU_RAW_DATA hanja = 536 (got %s)" % counts["hanja"])
check(counts["hanjaElement"] == 265, "hanja with element = 265 (got %s)" % counts["hanjaElement"])
check(counts["surnames"] == 26, "surnames = 26 (got %s)" % counts["surnames"])
check(counts["stroke81"] == 81, "stroke81 = 81 (got %s)" % counts["stroke81"])
check(counts["sinsal"] == 10, "sinsal.sinsal = 10 (got %s)" % counts["sinsal"])
check(counts["gongmang"] == 6, "sinsal.gongmang = 6 (got %s)" % counts["gongmang"])

privacy_ko = "입력한 내용은 브라우저 밖으로 전송되지 않고 어디에도 저장되지 않습니다."

# §7-4 read sample
js("__click('tab-read'); __click('read-sample'); __submit('read-form');")
res = js("__html('read-results')")
check(not js("__hidden('read-results')") and len(res) > 1500,
      "read results rendered (len %d)" % len(res))
for needle in ["庚午", "壬午", "중화", "천을귀인", "용신 후보", "일간"]:
    check(needle in res, "read result contains " + needle)
check(privacy_ko in res, "read results contain privacy note")

# §7-4b easy summary + plain-language term help (read)
for needle in ["3컷 요약", "여름의 바다 같은 전략가", "#바다같은전략가", "#균형잡힌페이스",
               "#수기운필요", "잘하는 것", "조심할 것", "오늘 바로 할 1가지",
               "성격", "돈", "일·공부", "관계", "기운 균형 팁",
               "큰 바다·강물처럼 넓고 유연하게 흐르는 기질", "용신 후보", "희신 후보"]:
    check(needle in res, "read 3-cut summary contains " + needle)
check(res.find('class="shorts"') >= 0 and res.find('class="shorts"') < res.find("사주 4주"),
      "read 3-cut summary is at the top of the result")
for needle in ["년주 (태어난 해)", "월주 (태어난 달)", "일주 (태어난 날 · 나)",
               "시주 (태어난 시각)", "sec-hint", "십성 10가지 뜻", "비견",
               "편관 (칠살)", "정인", "4개의 뼈대", "뼈대별 십성",
               "용신·희신 (채우면 좋은 기운)", "기신 (덜어내면 좋은 기운)",
               "지장간 (지지 속 숨은 기운)", "공망은 사주에서 비어 있는",
               "신살은 특별한 별 이름이에요", "신강은 스스로 밀고 나가는 힘이 강한 편",
               "<details class=\"more\"><summary>지장간 표 펼쳐 보기</summary>",
               "<details class=\"more\"><summary>가중 십성 합계 펼쳐 보기</summary>",
               "<details class=\"more\"><summary>강약 점수 계산 근거 펼쳐 보기</summary>"]:
    check(needle in res, "read result term help contains " + needle)

# §7-4c inline term glosses (KO read): dotted-underline term + one-line popover, once per term
check('class="gloss-term"' in res and 'tabindex="0"' in res and 'role="button"' in res,
      "read result has focusable inline gloss terms")
check('aria-label="일간 — 태어난 날의 천간 — 나 자신"' in res,
      "gloss term carries an aria-label with its meaning")
check('data-gloss="지장간"' in res and
      '<span class="gloss-tip" aria-hidden="true">지지 속 숨은 기운</span>' in res,
      "지장간 gloss uses the shared glossary wording")
check('data-gloss="통근"' in res and '지장간에 뿌리를 내려 힘이 있음' in res,
      "read result explains 통근 inline")
for term in ["일간", "천간", "지장간", "십성", "신살", "공망", "용신", "희신", "기신",
             "사주", "원국", "오행", "통근", "월지", "일지", "연지", "시지", "양간",
             "득령", "득지", "득세", "조후", "신강", "중화", "신약", "비겁", "식상", "재성", "관살", "인성"]:
    n = res.count('data-gloss="%s"' % term)
    check(n <= 1, "read gloss '%s' appears at most once (got %d)" % (term, n))
for term in ["지장간", "통근", "월지", "일지", "용신", "희신", "십성", "공망", "신살", "오행"]:
    check('data-gloss="%s"' % term in res, "read result has an inline gloss for " + term)
check(res.find('data-gloss="월지"') >= 0 and
      res.find('월지') == res.find('data-gloss="월지"') + len('data-gloss="'),
      "월지 is explained where it first appears in the body")

# read without a birth time still renders a summary
js("__set('read-birth','1995-03-12'); __set('read-time',''); __set('read-gender','');"
   "__submit('read-form');")
res_nohour = js("__html('read-results')")
check("3컷 요약" in res_nohour and "잘하는 것" in res_nohour,
      "read no-hour chart still shows the 3-cut summary")
js("__click('read-sample');")

# §7-5 name sample + variants
js("__click('tab-name'); __click('name-sample'); __submit('name-form');")
res = js("__html('name-results')")
check(not js("__hidden('name-results')"), "name results visible")
for needle in ["김서연", "55.4", "보완 여지", "개명을 권하지 않습니다", "형격 22", "음령오행"]:
    check(needle in res, "name result contains " + needle)
check(privacy_ko in res, "name results contain privacy note")
for needle in ["3컷 요약", "김서연, 빛날 여지가 있는 이름", "총점", "55.4 / 100",
               "좋은 점", "아쉬운 점", "사주 균형 6.0/30.0",
               "부족한 촉촉한 기운을 이름이 채우지 못해요"]:
    check(needle in res, "name 3-cut summary contains " + needle)

# §7-5b inline term glosses (KO name)
for term in ["음령오행", "자원오행", "초성", "수리", "원격", "형격", "이격", "정격", "원획", "획수"]:
    n = res.count('data-gloss="%s"' % term)
    check(n <= 1, "name gloss '%s' appears at most once (got %d)" % (term, n))
for term in ["음령오행", "자원오행", "초성", "수리", "원격", "형격", "이격", "정격"]:
    check('data-gloss="%s"' % term in res, "name result has an inline gloss for " + term)
check(res.find('class="shorts"') < res.find("5요소 점수"),
      "name 3-cut summary is above the detail cards")

js("__set('name-full','김서연'); __set('name-hanja',''); __set('name-birth','');"
   "__set('name-time',''); __submit('name-form');")
res = js("__html('name-results')")
check("재정규화" in res and "제외" in res, "hangul-only name shows renormalize/excluded note")

js("__set('name-full','정서연'); __set('name-hanja',''); __submit('name-form');")
res = js("__html('name-results')")
check("한자 미확정" in res or "鄭·丁" in res or "ambiguous" in res,
      "ambiguous surname 정 shows unconfirmed hanja note")

# §7-6 fortune sample
js("__click('tab-fortune'); __click('fortune-sample'); __submit('fortune-form');")
res = js("__html('fortune-results')")
check(not js("__hidden('fortune-results')"), "fortune results visible")
for needle in ["2027", "丁未", "대운", "입춘", "재물", "관계", "정재", "정관"]:
    check(needle in res, "fortune result contains " + needle)
check("상승" in res or "안정" in res, "fortune result contains a domain level")
check(privacy_ko in res, "fortune results contain privacy note")
for needle in ["3컷 요약", "2027년, 기회가 모이는 해", "한 줄 총평",
               "일·관계 쪽은 오르는 해, 건강 쪽은 쉬어 가는 해예요",
               "재물", "직장·사업", "건강", "관계", "상승", "주의",
               "베스트 3개월", "조심 3개월", "실천 팁",
               "대운 (10년 큰 흐름)", "세운 (올해 흐름)", "월운 (달별 흐름)",
               "대운은 10년마다 바뀌는 큰 흐름이에요", "세운은 대상 연도 한 해의 흐름이에요"]:
    check(needle in res, "fortune 3-cut summary/term help contains " + needle)

# §7-6b inline term glosses (KO fortune)
for term in ["대운", "세운", "월운", "대운수", "원국", "육합", "삼합", "방합", "반합", "천간 합",
             "천간 충", "자형", "원진", "도화", "역마", "배우자궁"]:
    n = res.count('data-gloss="%s"' % term)
    check(n <= 1, "fortune gloss '%s' appears at most once (got %d)" % (term, n))
for term in ["대운", "세운", "월운", "원국", "육합", "방합", "천간 합", "반합"]:
    check('data-gloss="%s"' % term in res, "fortune result has an inline gloss for " + term)
check('data-gloss="반합"' in res and '삼합 중 두 글자가 만난 합' in res,
      "fortune result explains 반합 inline")
check(res.find('class="shorts"') < res.find("분야별 해석"),
      "fortune 3-cut summary is above the detail cards")

# fortune without gender explains that daewun needs gender
js("__set('fortune-gender',''); __submit('fortune-form');")
res_nogender = js("__html('fortune-results')")
check("성별을 입력하면 대운을 계산합니다" in res_nogender and "3컷 요약" in res_nogender,
      "fortune no-gender result still shows 3 cuts and explains daewun in details")
js("__click('fortune-sample');")

# §7-7 match sample + relation modes
js("__click('tab-match'); __click('match-sample'); __submit('match-form');")
res_love = js("__html('match-results')")
check(not js("__hidden('match-results')"), "match results visible")
for needle in ["84.5", "양호", "천간 합", "丁壬 합목", "午未", "巳午未 화방", "연애·부부 궁합"]:
    check(needle in res_love, "match result contains " + needle)
check(privacy_ko in res_love, "match results contain privacy note")
for needle in ["3컷 요약", "척하면 척, 잘 맞는 한 쌍", "궁합 점수", "84.5 / 100",
               "잘 맞는 점", "부딪히는 점", "관계 팁",
               "만나면 자연스럽게 통하는 사이예요", "서로 부족한 부분을 채워 줘요",
               "크게 부딪히는 요소는 없어요",
               "두 사람의 일간(타고난 기질)이 서로 어떤 관계인지 봐요"]:
    check(needle in res_love, "match 3-cut summary/term help contains " + needle)

# §7-7b inline term glosses (KO match)
for term in ["일간", "천간 합", "일지", "배우자궁", "육합", "연지", "월지", "방합", "삼합",
             "비화", "상생", "상극", "음령오행", "자원오행"]:
    n = res_love.count('data-gloss="%s"' % term)
    check(n <= 1, "match gloss '%s' appears at most once (got %d)" % (term, n))
for term in ["일간", "천간 합", "일지", "육합", "연지", "방합", "오행"]:
    check('data-gloss="%s"' % term in res_love, "match result has an inline gloss for " + term)
check('data-gloss="비화"' in res_love and '같은 글자가 겹쳐 힘이 세짐' in res_love,
      "match result explains 비화 inline")
check(res_love.find('class="shorts"') < res_love.find("4요소 점수"),
      "match 3-cut summary is above the detail cards")

js("__set('match-relation','business'); __submit('match-form');")
res_biz = js("__html('match-results')")
check("84.5" in res_biz and "비즈니스·동업 궁합" in res_biz and "신뢰와 협력" in res_biz,
      "business mode keeps score, changes wording")
check(res_biz != res_love, "business wording differs from love")

js("__set('match-relation','general'); __submit('match-form');")
res_gen = js("__html('match-results')")
check("84.5" in res_gen and "일반 궁합" in res_gen, "general mode keeps score")

# §7-8 language toggle
js("__set('match-relation','love'); __submit('match-form');")
saved_name = js("__val('match-a-name')")
js("__click('lang-toggle');")
check(js("document.documentElement.lang") == "en", "html lang switches to en")
for tab_id, label in [("tab-read", "Saju Reading"), ("tab-name", "Name Diagnosis"),
                      ("tab-fortune", "2027 Fortune"), ("tab-match", "Compatibility")]:
    check(js("document.getElementById('%s').textContent" % tab_id) == label,
          "EN tab label " + label)
check(js("__byI18n('readTitle').textContent") == "Saju Reading", "EN section heading")
check(js("document.getElementById('read-submit').textContent") == "Read my saju",
      "EN submit button")
check("not professional" in js("__byI18n('footerDisclaimer').textContent"),
      "EN footer disclaimer")
check("Good" in js("__html('match-results')"), "EN grade in re-rendered match results")
en_match = js("__html('match-results')")
for needle in ["Your 3-cut summary", "Compatibility score", "What fits well",
               "Where you clash", "What you&#39;re good at", "Watch out for", "Do this today"]:
    check(needle in en_match, "EN match 3-cut summary contains " + needle)
en_read = js("__html('read-results')")
for needle in ["Your 3-cut summary", "Summer Ocean Strategist", "#OceanStrategist",
               "Personality", "Money", "Work &amp; study", "Balance tip",
               "Year pillar (birth year)",
               "Day pillar (birth day · you)", "The ten gods in plain words",
               "Yongsin / heesin (elements to add)", "Sinsal are named",
               "How the strength score is built"]:
    check(needle in en_read, "EN read 3-cut summary/term help contains " + needle)
en_name = js("__html('name-results')")
for needle in ["Your 3-cut summary", "Overall score", "Good points", "Weaker points"]:
    check(needle in en_name, "EN name 3-cut summary contains " + needle)
en_fortune = js("__html('fortune-results')")
for needle in ["Your 3-cut summary", "The year in one line", "Best months",
               "Months to be careful", "Rising", "Caution", "Daewun (10-year flow)"]:
    check(needle in en_fortune, "EN fortune 3-cut summary/term help contains " + needle)
check(js("__val('match-a-name')") == saved_name and saved_name == "김서연",
      "input preserved across language toggle")
# EN form controls: format placeholders, meta description, toggle aria-label
check(js("document.getElementById('read-birth').placeholder") == "e.g. 19900517 (digits only)",
      "EN birth date placeholder says digits only")
check(js("document.getElementById('read-time').placeholder") == "e.g. 0730 (digits only)",
      "EN birth time placeholder says digits only")
check(js("document.getElementById('name-birth').placeholder") == "e.g. 19900517 (digits only)"
      and js("document.getElementById('fortune-time').placeholder") == "e.g. 0730 (digits only)",
      "EN placeholders applied to all date/time fields")
check(js("document.getElementById('name-full').placeholder") == "e.g. 김서연"
      and js("document.getElementById('name-hanja').placeholder") == "e.g. 金瑞妍",
      "EN name/hanja examples stay in Hangul/hanja")
check(js("document.getElementById('match-b-name').placeholder") == "e.g. 이지훈"
      and js("document.getElementById('match-b-hanja').placeholder") == "e.g. 李智勳",
      "EN person B placeholders are translated (no 예: left)")
_en_meta = js("document.querySelector('meta[name=\"description\"]').getAttribute('content')")
check("free demo" in _en_meta and "browser" in _en_meta, "EN meta description is translated")
check(js("document.getElementById('lang-toggle').getAttribute('aria-label')") == "Switch to Korean",
      "EN language toggle aria-label")
check("Show weighted ten-god totals" in en_read and "Weighted ten-god totals show" not in en_read,
      "EN weighted ten-gods summary label reads naturally")
# EN error messages for date/time text fields
js("__click('tab-read'); __set('read-birth','2026-13-99'); __set('read-time',''); __submit('read-form');")
check(js("__err('read-error')") == "That date does not exist. Please check the date.",
      "EN invalid date error")
js("__set('read-birth','17/05/1990'); __submit('read-form');")
check(js("__err('read-error')") == "Please enter a valid date (YYYY-MM-DD).",
      "EN date format error")
js("__set('read-birth','1990-05-17'); __set('read-time','25:00'); __submit('read-form');")
check(js("__err('read-error')") == "Please enter a valid time (HH:MM).",
      "EN time format error")
js("__set('read-birth',''); __set('read-time','07:30'); __submit('read-form');")
check(js("__err('read-error')") == "Please enter your birth date.",
      "EN time-without-birth error")
js("__set('read-birth','19900517'); __set('read-time','0730'); __submit('read-form');")
check(js("__err('read-error')") == "" and not js("__hidden('read-results')"),
      "EN accepts 8-digit date and 4-digit time shorthand")
js("__set('read-birth','1990-5-7'); __set('read-time','7:30'); __submit('read-form');")
check(js("__err('read-error')") == "" and "1990" in js("__html('read-results')"),
      "EN accepts single-digit month/day and hour")
js("document.getElementById('read-birth').value='19900517'; document.getElementById('read-birth').listeners.blur();")
check(js("__val('read-birth')") == "1990-05-17", "date field normalized on blur")
js("document.getElementById('read-time').value='730'; document.getElementById('read-time').listeners.blur();")
check(js("__val('read-time')") == "07:30", "time field normalized on blur")
js("__click('tab-read'); __set('read-birth','1990-05-17'); __set('read-time','07:30'); __click('read-sample');")
# Inline KO glosses do not leak into the EN screen (EN body text is handled separately)
for en_label, en_html in [("read", en_read), ("name", en_name), ("fortune", en_fortune), ("match", en_match)]:
    check("gloss-term" not in en_html and "gloss-tip" not in en_html,
          "EN %s screen has no Korean gloss popovers" % en_label)

js("__click('tab-read'); __set('read-birth',''); __submit('read-form');")
check(js("__err('read-error')") == "Please enter your birth date.",
      "EN empty-form error message")
js("__click('lang-toggle');")
check(js("document.documentElement.lang") == "ko", "html lang back to ko")
check(js("document.getElementById('tab-read').textContent") == "사주풀이", "KO tab label restored")
check("생년월일을 입력해 주세요" in js("__err('read-error')"),
      "error re-rendered in Korean after toggle back")
check(js("document.getElementById('read-birth').placeholder") == "예: 19900517 (숫자만 입력)"
      and js("document.getElementById('read-time').placeholder") == "예: 0730 (숫자만 입력)",
      "KO date/time placeholders restored")
check(js("document.getElementById('match-b-name').placeholder") == "예: 이지훈",
      "KO person B name placeholder restored")
_ko_meta = js("document.querySelector('meta[name=\"description\"]').getAttribute('content')")
check("무료 데모" in _ko_meta, "KO meta description restored")
check(js("document.getElementById('lang-toggle').getAttribute('aria-label')") == "Switch to English",
      "KO language toggle aria-label")

# §7-9 error paths (KO)
js("__click('tab-name'); __set('name-full',''); __set('name-hanja',''); __submit('name-form');")
check("이름을 입력해 주세요" in js("__err('name-error')"), "empty name error")
js("__click('tab-read'); __set('read-birth',''); __submit('read-form');")
check("생년월일을 입력해 주세요" in js("__err('read-error')"), "empty birth error")
js("__set('read-birth','2026-13-99'); __submit('read-form');")
check(len(js("__err('read-error')")) > 0, "invalid date 2026-13-99 error")
js("__click('tab-name'); __set('name-full','김'); __submit('name-form');")
check(len(js("__err('name-error')")) > 0, "one-syllable name error")
js("__set('name-full','김2연'); __submit('name-form');")
check(len(js("__err('name-error')")) > 0, "name with digit error")
js("__set('name-full','김서연'); __set('name-hanja','金瑞'); __submit('name-form');")
check("한자 길이가 이름과 같아야 합니다" in js("__err('name-error')"),
      "hanja length mismatch error")
js("__click('name-sample');")
check("55.4" in js("__html('name-results')"), "app still works after errors")

# §7-9b English interpretation (EN mode): English body text, no Korean leak, identical numbers
import collections
import re as _re

def _dec_tokens(text):
    return collections.Counter(_re.findall(r'-?\d+\.\d+', text))

ko_html = {}
for _k in ["read", "name", "fortune", "match"]:
    js("__click('tab-%s'); __click('%s-sample');" % (_k, _k))
    ko_html[_k] = js("__html('%s-results')" % _k)
js("__click('lang-toggle');")
check(js("document.documentElement.lang") == "en", "EN mode on for interpretation checks")
en_html = {}
for _k in ["read", "name", "fortune", "match"]:
    en_html[_k] = js("__html('%s-results')" % _k)
ALLOWED_EN = {"name": ["김서연"], "match": ["김서연", "이지훈"]}
for _k in ["read", "name", "fortune", "match"]:
    _txt = en_html[_k]
    for _name in ALLOWED_EN.get(_k, []):
        _txt = _txt.replace(_name, "")
        for _ch in _name:
            _txt = _txt.replace(_ch, "")
    _leaks = _re.findall(r'[\uac00-\ud7a3]+', _txt)
    check(not _leaks, "EN %s result has no Korean text left (leaks: %s)" % (_k, sorted(set(_leaks))[:8]))
    check(_dec_tokens(en_html[_k]) == _dec_tokens(ko_html[_k]),
          "EN %s keeps every decimal value of KO (%d values)" % (_k, sum(_dec_tokens(en_html[_k]).values())))
check("Day master" in en_html["read"] and "root (tonggeun) in hidden stem" in en_html["read"],
      "EN read explains strength reasons in English")
check("The ten gods, strength (strength rules v1), gongmang, sinsal and yongsin candidates are rule-based reference indicators" in en_html["read"],
      "EN read notes are translated")
check("Traditionally read as a caution signal for slips and gossip" in en_html["read"],
      "EN read sinsal note is translated")
check("Yongsin candidate" in en_html["read"] and "Seasonal (johu): summer" in en_html["read"],
      "EN read yongsin reasons are translated")
check("Original strokes basis: Won grid 23 (Hyeoksin-gyeok)" in en_html["name"],
      "EN name strengths are translated")
check("The name’s initials and hanja character elements do not supply the deficient Water energy" in en_html["name"],
      "EN name issues are translated")
check("The pronunciation flows smoothly without catches." in en_html["name"],
      "EN name fluency sentence is translated")
check("Converts the first sound (initial consonant)" in en_html["name"] and "gold; metals in general" in en_html["name"],
      "EN name result keeps English hints and hanja meanings")
check("a year in which, relative to day master" in en_html["fortune"] and
      "The annual branch combines with your day branch" in en_html["fortune"],
      "EN fortune sewun summary and domain points are translated")
check("First month of the saju year — starts at Ipchun (Start of Spring)" in en_html["fortune"] and
      "Daewunsu (the starting age of the daewun period)" in en_html["fortune"],
      "EN fortune monthly note and daewun notes are translated")
check("The two day masters form a stem combination" in en_html["match"] and
      "The day branches (spouse palaces) form a six-harmony" in en_html["match"],
      "EN match strengths are translated")
check("No major clashes. Keep what works." in en_html["match"],
      "EN match 3-cut summary is translated")
check("The compatibility score adds up traditional interpretation factors" in en_html["match"] and
      "Birth date, time and name are used only for the calculation" in en_html["match"],
      "EN match notes are translated")
# §7-9c English regression inputs (Korean-leak reproduction cases from the 2026-12-24 review)
js("__click('tab-fortune'); __set('fortune-birth','1945-05-16'); __set('fortune-time','21:10');"
   "__set('fortune-gender','female'); __set('fortune-year','2035'); __submit('fortune-form');")
res_repro1 = js("__html('fortune-results')")
leaks_repro1 = _re.findall(r'[\uac00-\ud7a3]+', res_repro1)
check(not leaks_repro1,
      "EN fortune 1945-05-16 21:10 female / 2035 has no Korean text left (leaks: %s)" % sorted(set(leaks_repro1))[:8])
check("hour pillar 亥 half triple harmony (亥卯 · 亥卯未 → Wood triple)" in res_repro1,
      "EN sewun summary translates a nested half-triple relation")
js("__click('tab-read'); __set('read-birth','1988-02-05'); __set('read-time',''); __submit('read-form');")
res_repro2 = js("__html('read-results')")
leaks_repro2 = _re.findall(r'[\uac00-\ud7a3]+', res_repro2)
check(not leaks_repro2,
      "EN read 1988-02-05 without time has no Korean text left (leaks: %s)" % sorted(set(leaks_repro2))[:8])
check("falls just before midnight (23:30–24:00)" in res_repro2,
      "EN birth note explains the 23:30~24:00 boundary in English")
js("__click('lang-toggle');")
check(js("document.documentElement.lang") == "ko", "KO mode restored after EN interpretation checks")
check("3컷 요약" in js("__html('read-results')"), "KO read result restored after EN round trip")

# §7-10 privacy / static checks
for panel in ["read", "name", "fortune", "match"]:
    check(privacy_ko in js("__html('%s-results')" % panel),
          "%s result panel contains privacy note" % panel)
banned = ["fetch(", "XMLHttpRequest", "sendBeacon", "localStorage",
          "sessionStorage", "document.cookie"]
sources = {
    "index.html": index_html,
    "assets/app.js": read_file("assets", "app.js"),
    "assets/engine.js": read_file("assets", "engine.js"),
    "assets/data.js": read_file("assets", "data.js"),
    "assets/en.js": read_file("assets", "en.js"),
}
for path, text in sources.items():
    for needle in banned:
        check(needle not in text, "%s has no %s" % (path, needle))
check("Math.random" not in sources["assets/engine.js"], "engine.js has no Math.random")
# §7-10b glossary single source + gloss stylesheet
css_text = read_file("assets", "style.css")
for needle in [".gloss-term", ".gloss-tip", ".gloss-term:focus", "focus-visible",
               ".gloss-term.is-open", ".gloss-term.is-below", "text-decoration: underline dotted"]:
    check(needle in css_text, "style.css defines " + needle)
app_js = sources["assets/app.js"]
check("var GLOSSARY = {" in app_js and app_js.count("var GLOSSARY = {") == 1,
      "one glossary data block manages every term explanation")
check("TEN_GOD_GLOSS = [['비견']" in app_js and "SINSAL_EASY[name] = GLOSSARY[name]" in app_js,
      "ten-god and sinsal tables are derived from the glossary")
check("STR.ko.hiddenStemsTitle = '지장간 (' + glossKo('지장간') + ')'" in app_js,
      "parenthetical titles reuse the glossary wording")
check("document.addEventListener('click'" in app_js and
      "document.addEventListener('keydown'" in app_js,
      "tap/click and keyboard toggles are wired for gloss terms")

# §7-11 accessibility
label_fors = {e["attrs"].get("for") for e in elements if e["tag"] == "label"}
field_ids = [e["attrs"]["id"] for e in elements
             if e["tag"] in ("input", "select") and "id" in e["attrs"]]
missing_labels = [i for i in field_ids if i not in label_fors]
check(not missing_labels, "every form field has a label (missing: %s)" % missing_labels)
for panel in ["read", "name", "fortune", "match"]:
    el = by_id.get(panel + "-results", {})
    check(el.get("attrs", {}).get("aria-live") is not None,
          panel + "-results has aria-live")
roles = [e["attrs"].get("role") for e in elements]
check(roles.count("tablist") == 1 and roles.count("tab") == 4
      and roles.count("tabpanel") == 4, "tablist/tab/tabpanel roles present")
forms = [e for e in elements if e["tag"] == "form"]
check(len(forms) == 4 and all("novalidate" in f["attrs"]
      and f["attrs"].get("autocomplete") == "off" for f in forms),
      "forms are novalidate autocomplete=off")

# §7-12 mobile input UX (Issue #13): digit auto-format + hanja picker
for _hid in ["name-hanja", "match-a-hanja", "match-b-hanja"]:
    _btn = by_id.get(_hid + "-pick", {})
    check(_btn.get("tag") == "button" and _btn.get("attrs", {}).get("type") == "button"
          and _btn.get("attrs", {}).get("data-i18n") == "hanjaPickButton"
          and "hidden" in _btn.get("attrs", {}),
          _hid + " has a hidden-by-default hanja picker button")
    check(by_id.get(_hid + "-picker", {}).get("tag") == "div",
          _hid + " has a hanja picker panel")
check(".hanja-candidate" in css_text and "min-height: 44px" in css_text,
      "style.css sizes hanja picker touch targets")

js(r"""
function __type(id, text) {
  var el = document.getElementById(id);
  el.value = '';
  for (var i = 0; i < text.length; i++) {
    el.value += text.charAt(i);
    el.selectionStart = el.value.length;
    el.listeners.input({ target: el, inputType: 'insertText', data: text.charAt(i) });
  }
  return el.value;
}
function __backspace(id) {
  var el = document.getElementById(id);
  var caret = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
  el.value = el.value.slice(0, caret - 1) + el.value.slice(caret);
  el.selectionStart = caret - 1;
  el.listeners.input({ target: el, inputType: 'deleteContentBackward' });
  return el.value;
}
function __paste(id, text) {
  var el = document.getElementById(id);
  el.value = text;
  el.selectionStart = text.length;
  el.listeners.input({ target: el, inputType: 'insertFromPaste' });
  return el.value;
}
function __fireInput(id) {
  var el = document.getElementById(id);
  el.listeners.input({ target: el });
}
function __pickClick(panelId, attr, value) {
  var btn = { getAttribute: function (k) { return k === attr ? value : null; } };
  document.getElementById(panelId).listeners.click({
    target: { closest: function (sel) { return sel === '[' + attr + ']' ? btn : null; } }
  });
}
""")

# typing digits only formats date/time in all 10 fields
check(js("__type('read-time','930')") == "09:30", "typing 930 formats to 09:30")
check(js("__type('read-time','0730')") == "07:30", "typing 0730 formats to 07:30")
check(js("__type('read-birth','19900517')") == "1990-05-17",
      "typing 19900517 formats to 1990-05-17")
_all_fields = js(r"""
(function () {
  var dates = ['read-birth','name-birth','fortune-birth','match-a-birth','match-b-birth'];
  var times = ['read-time','name-time','fortune-time','match-a-time','match-b-time'];
  var out = dates.map(function (id) { return __type(id, '19900517'); })
    .concat(times.map(function (id) { return __type(id, '0730'); }));
  return out.join('|');
})()
""")
check(_all_fields == "|".join(["1990-05-17"] * 5 + ["07:30"] * 5),
      "all 10 date/time fields auto-format digit entry")
# backspace removes one digit at a time, caret stays by digit index
js("__type('read-time','0730'); document.getElementById('read-time').selectionStart = 5;")
check(js("__backspace('read-time')") == "07:3", "backspace at end removes one digit (07:3)")
check(js("__backspace('read-time')") == "07", "next backspace removes one more digit (07)")
js("__type('read-birth','19900517'); document.getElementById('read-birth').selectionStart = 10;")
check(js("__backspace('read-birth')") == "1990-05-1",
      "date backspace at end removes one digit")
js(r"""
__type('read-time','0730');
var _el = document.getElementById('read-time');
_el.selectionStart = 2;
""")
check(js("__backspace('read-time')") == "03:0"
      and js("document.getElementById('read-time').selectionStart") == 1,
      "middle backspace removes one digit and keeps caret by digit index")
# paste / legacy formats still pass through, non-digits are dropped
check(js("__paste('read-birth','1990.5.7')") == "1990-05-07",
      "pasted 1990.5.7 keeps its grouping as 1990-05-07")
check(js("__paste('read-time','7:30')") == "07:30", "pasted 7:30 formats to 07:30")
check(js("__paste('read-time','7.30')") == "07:30", "pasted 7.30 formats to 07:30")
check(js("__paste('read-time','07a30')") == "07:30", "non-digit input is dropped")
check(js("__paste('read-birth','1990-05-17')") == "1990-05-17",
      "pasted full date stays intact")
# legacy separator shorthand typed by hand on a keyboard (single-digit month/day):
# the typed separators stay while focused and blur finishes the value
js("""
function __blur(id) { document.getElementById(id).listeners.blur(); }
""")
check(js("__type('read-birth','1990-5-7')") == "1990-5-7"
      and js("__blur('read-birth') || document.getElementById('read-birth').value") == "1990-05-07",
      "typed 1990-5-7 keeps its separators and normalizes to 1990-05-07 on blur")
check(js("__type('read-birth','1990.5.7')") == "1990.5.7"
      and js("__blur('read-birth') || document.getElementById('read-birth').value") == "1990-05-07",
      "typed 1990.5.7 normalizes to 1990-05-07 on blur")
check(js("__type('read-birth','1990-05-17')") == "1990-05-17",
      "typed 1990-05-17 stays intact")
check(js("__type('read-time','7:30')") == "07:30",
      "typed 7:30 formats to 07:30")
check(js("__type('name-birth','1990-5-7')") == "1990-5-7"
      and js("__blur('name-birth') || document.getElementById('name-birth').value") == "1990-05-07"
      and js("__type('match-a-birth','1990.5.7')") == "1990.5.7"
      and js("__blur('match-a-birth') || document.getElementById('match-a-birth').value") == "1990-05-07",
      "typed separator dates work in the optional and match date fields")
check(js("__type('read-time','0730')") == "07:30"
      and js("__type('read-time','9')") == "9",
      "digits-only time typing still auto-formats after separator checks")

# hanja picker: 김서연 candidates, selection fills the field position by position
js("__click('tab-name'); __set('name-full','김서연'); __set('name-hanja',''); __fireInput('name-full');")
check(not js("__hidden('name-hanja-pick')"), "picker button shows for a Hangul name")
check(js("document.getElementById('name-hanja-pick').textContent") == "한자 고르기",
      "KO picker button label")
js("__click('name-hanja-pick');")
_panel = js("__html('name-hanja-picker')")
check(not js("__hidden('name-hanja-picker')") and "金" in _panel,
      "picker opens with surname candidate 金 for 김")
check("아직 고르지 않은 음절: 김, 서, 연" in _panel,
      "picker lists unpicked syllables")
js("__pickClick('name-hanja-picker','data-pick-char','金');")
check(js("__val('name-hanja')") == "金", "picking 金 fills first position")
_panel = js("__html('name-hanja-picker')")
check("瑞" in _panel and "상서" in _panel, "서 candidates include 瑞 with its hun")
js("__pickClick('name-hanja-picker','data-pick-char','瑞');")
_panel = js("__html('name-hanja-picker')")
check("妍" in _panel and "beautiful" in _panel,
      "연 candidates include 妍 with meaning fallback (empty hun)")
js("__pickClick('name-hanja-picker','data-pick-char','妍');")
check(js("__val('name-hanja')") == "金瑞妍"
      and js("__val('name-hanja').length") == js("__val('name-full').length"),
      "all picks fill name-hanja to the name length")
check("모든 음절을 골랐습니다" in js("__html('name-hanja-picker')"),
      "picker reports all syllables picked")
js("__pickClick('name-hanja-picker','data-pick-clear','1');")
check(js("__val('name-hanja')") == "", "clear button empties the hanja field")
# reopening pre-selects existing field value
js("__set('name-hanja','金瑞妍'); __pickClick('name-hanja-picker','data-pick-close','1'); __click('name-hanja-pick');")
check("is-picked" in js("__html('name-hanja-picker')"),
      "reopening pre-selects the existing hanja value")
# picks made out of order keep their syllable positions across close/reopen
js(r"""
__pickClick('name-hanja-picker','data-pick-close','1');
__set('name-full','김서연'); __set('name-hanja',''); __fireInput('name-full');
__click('name-hanja-pick');
__pickClick('name-hanja-picker','data-pick-syllable','2');
__pickClick('name-hanja-picker','data-pick-char','妍');
__pickClick('name-hanja-picker','data-pick-close','1');
__click('name-hanja-pick');
""")
check("아직 고르지 않은 음절: 김, 서" in js("__html('name-hanja-picker')"),
      "reopening keeps an out-of-order pick on its own syllable")
js("__pickClick('name-hanja-picker','data-pick-close','1');")
# no-candidate syllable falls back to direct typing guidance
js("__set('name-full','김영수'); __fireInput('name-full'); __pickClick('name-hanja-picker','data-pick-syllable','1');")
check("이 음의 후보 한자가 표에 없습니다" in js("__html('name-hanja-picker')"),
      "영 has no table candidates and shows direct-input guidance")
# button hides when the name is not Hangul
js("__set('name-full','Kim'); __fireInput('name-full');")
check(js("__hidden('name-hanja-pick')") and js("__hidden('name-hanja-picker')"),
      "picker button/panel hide for a non-Hangul name")
# match A/B pickers work too
js("__click('tab-match'); __set('match-a-name','이지훈'); __set('match-a-hanja',''); __fireInput('match-a-name');")
check(not js("__hidden('match-a-hanja-pick')"), "match-a picker button shows")
js("__click('match-a-hanja-pick');")
check("李" in js("__html('match-a-hanja-picker')"),
      "match-a surname candidate 李 for 이")
js("__pickClick('match-a-hanja-picker','data-pick-char','李');")
check(js("__val('match-a-hanja')") == "李", "match-a pick fills match-a-hanja")
js("__set('match-b-name','김서연'); __set('match-b-hanja',''); __fireInput('match-b-name'); __click('match-b-hanja-pick');")
js("__pickClick('match-b-hanja-picker','data-pick-char','金');")
check(js("__val('match-b-hanja')") == "金", "match-b pick fills match-b-hanja")
# EN mode: picker labels/guidance are English, no Korean guidance left
js("__click('tab-name'); __set('name-full','김영수'); __set('name-hanja',''); __fireInput('name-full'); __click('lang-toggle');")
check(js("document.getElementById('name-hanja-pick').textContent") == "Pick Hanja",
      "EN picker button label")
js("__click('name-hanja-pick'); __pickClick('name-hanja-picker','data-pick-syllable','1');")
_panel_en = js("__html('name-hanja-picker')")
check("No candidate hanja for this syllable" in _panel_en
      and "Syllables not picked yet" in _panel_en,
      "EN picker guidance is English")
check("한자 고르기" not in _panel_en and "직접 입력" not in _panel_en
      and "아직 고르지 않은" not in _panel_en,
      "EN picker has no Korean guidance left")
js("__pickClick('name-hanja-picker','data-pick-syllable','0');")
check("gold" in js("__html('name-hanja-picker')"),
      "EN surname candidate shows English meaning")
js("__click('lang-toggle');")
check(js("document.documentElement.lang") == "ko", "lang restored to ko after picker checks")


# §7-13 shorts 3-cut result + folded details (Issue #14)
import re as _re2

def _first_screen(html):
    marker = '<details class="more result-details">'
    idx = html.find(marker)
    return html[:idx] if idx >= 0 else html

def _shorts_part(html):
    start = html.find('<section class="shorts"')
    end = html.find('<details class="more result-details">')
    return html[start:end] if start >= 0 and end > start else ""

_ko_shorts = {}
for _k in ["read", "name", "fortune", "match"]:
    js("__click('tab-%s'); __click('%s-sample');" % (_k, _k))
    _ko_shorts[_k] = js("__html('%s-results')" % _k)
js("__click('lang-toggle');")
_en_shorts = {k: js("__html('%s-results')" % k) for k in ["read", "name", "fortune", "match"]}
js("__click('lang-toggle');")

_FORBIDDEN_KO = ["일간", "월지", "절입", "십성", "환산 비율", "원점수", "규칙 점수",
                 "등급 키", "not_applicable", "simple-v1", "disputed"]
_FORBIDDEN_EN = ["Grade key", "Converted ratio", "Raw score", "Rule score",
                 "Ten god", "ten god", "not_applicable", "simple-v1", "disputed"]
for _k in ["read", "name", "fortune", "match"]:
    for _lang, _html, _forbidden in [("KO", _ko_shorts[_k], _FORBIDDEN_KO),
                                     ("EN", _en_shorts[_k], _FORBIDDEN_EN)]:
        _first = _first_screen(_html)
        check('class="shorts"' in _first and 'class="shorts-nickname"' in _first,
              "%s %s first screen has the 3-cut nickname" % (_lang, _k))
        check(_first.count('class="shorts-tag"') == 3,
              "%s %s first screen has exactly 3 hashtags" % (_lang, _k))
        check(_first.count('class="shorts-line-label"') == 3,
              "%s %s first screen has exactly 3 plain lines" % (_lang, _k))
        check(_first.count('class="shorts-topic"') >= 3,
              "%s %s first screen has topic cards" % (_lang, _k))
        _leaked = [w for w in _forbidden if w in _first]
        check(not _leaked,
              "%s %s first screen has no technical/raw terms (leaked: %s)" % (_lang, _k, _leaked))
        check('<details class="more result-details">' in _html
              and '<details class="more result-details" open' not in _html,
              "%s %s details are folded by default" % (_lang, _k))
    _tags = _re2.findall(r'class="shorts-tag">#([^<]+)</span>', _ko_shorts[_k])
    check(len(_tags) == 3 and all(" " not in t for t in _tags),
          "KO %s hashtags are 3 space-free tags (%s)" % (_k, _tags))
    check(_ko_shorts[_k].count('class="shorts-topic"') == _en_shorts[_k].count('class="shorts-topic"'),
          "KO/EN %s topic card counts match" % _k)
# determinism: same input renders the identical 3 cuts twice
js("__click('tab-read'); __click('read-sample');")
_first_render = _shorts_part(js("__html('read-results')"))
js("__submit('read-form');")
check(_shorts_part(js("__html('read-results')")) == _first_render and _first_render,
      "read 3 cuts are deterministic across renders")
# fortune order: domains + best/careful months before details; daewun/sewun/monthly inside
for _lang, _html, _domain_words, _detail_words in [
        ("KO", _ko_shorts["fortune"], ["재물", "직장·사업", "건강", "관계", "베스트 3개월", "조심 3개월"],
         ["대운 (10년 큰 흐름)", "세운 (올해 흐름)", "월운 (달별 흐름)", "규칙 점수"]),
        ("EN", _en_shorts["fortune"], ["Wealth", "Career &amp; business", "Health", "Relationships",
                                       "Best months", "Months to be careful", "Rising", "Caution"],
         ["Daewun (10-year flow)", "Rule score"])]:
    _first = _first_screen(_html)
    _details = _html[_html.find('<details class="more result-details">'):]
    check(all(w in _first for w in _domain_words),
          "%s fortune first screen shows domains and best/careful months" % _lang)
    check(all(w in _details for w in _detail_words),
          "%s fortune details keep daewun/sewun/monthly/rule score" % _lang)
    check(_first.count('class="shorts-month"') == 6,
          "%s fortune shows exactly 3 best + 3 careful months" % _lang)
_en_fortune_first = _first_screen(_en_shorts["fortune"])
_ten_god_names = ["Direct Wealth", "Direct Officer", "Indirect Wealth", "Seven Killings",
                  "Eating God", "Hurting Officer", "Rob Wealth"]
check(not [w for w in _ten_god_names if w in _en_fortune_first],
      "EN fortune first screen has no ten-god names")
# raw/internal values are gone from the whole sample results, not just the first screen
for _k in ["read", "name", "fortune", "match"]:
    for _lang, _html in [("KO", _ko_shorts[_k]), ("EN", _en_shorts[_k])]:
        check("not_applicable" not in _html and "simple-v1" not in _html
              and "disputed:" not in _html,
              "%s %s result has no raw status codes" % (_lang, _k))
check("등급 키" not in _ko_shorts["match"] and "Grade key" not in _en_shorts["match"],
      "match result no longer exposes the grade key")
check("2027 Fortune · 丁未" in _en_shorts["fortune"]
      and "Branch ten god: Direct Officer" in _en_shorts["fortune"]
      and "Born at solar term" in _en_shorts["fortune"],
      "EN fortune details title/branch label/birth term read naturally")
check("지지 십성: 정관" in _ko_shorts["fortune"] and "출생 절입" in _ko_shorts["fortune"],
      "KO fortune details use 지지 십성 and 출생 절입 labels")
check("점수는 문화적 참고일 뿐" in _ko_shorts["name"]
      and "scores are a cultural reference" not in _ko_shorts["name"],
      "KO name notes no longer leak the English cultural-reference line")
check("cultural reference, not a judgment" in _en_shorts["name"],
      "EN name notes keep the cultural-reference line in English")
# EN jamo always carry a romanization
_bare_jamo = _re2.findall(r'[ㄱ-ㅎ](?!\s\()', _en_shorts["name"])
check(not _bare_jamo,
      "EN name result has no bare jamo without romanization (%s)" % sorted(set(_bare_jamo))[:6])
check("ㄱ (g/k)" in _en_shorts["name"], "EN surname initial carries its romanization")
# gloss popovers live inside the folded details (KO)
for _k, _term in [("read", "지장간"), ("fortune", "대운"), ("match", "육합")]:
    _html = _ko_shorts[_k]
    check(_html.find('data-gloss="%s"' % _term) > _html.find('<details class="more result-details">'),
          "KO %s gloss for %s is inside the folded details" % (_k, _term))
check(".shorts-nickname" in css_text and ".shorts-tag" in css_text
      and ".result-details" in css_text,
      "style.css defines the 3-cut and folded-details styles")


print("\n%s" % ("ALL PASSED" if not fails else "FAILED: %d" % len(fails)))
sys.exit(1 if fails else 0)
