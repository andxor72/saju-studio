#!/usr/bin/env python3
"""DOM-shim UI smoke test for Saju Studio (needs the Python `quickjs` package).

Parses the real index.html into a tiny fake DOM, loads the real
assets/app.js in QuickJS with a fetch mock (docs/reference-outputs/*.json
as API responses), then drives the four tabs, samples, language toggle,
error paths, remaining-quota display, and the 429 -> free-key claim flow
(Issue #5).
Prints OK/FAIL per check and ALL PASSED; exits 1 on any failure. While
API_BASE in assets/app.js is empty (mock mode) the mock answers with a
fixed sample regardless of input, so the two input-dependent EN checks
print SKIP instead of running; they run again once API_BASE is set.
"""
import json
import os
import re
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
skips = []


def check(cond, label):
    print(("OK   " if cond else "FAIL ") + label)
    if not cond:
        fails.append(label)


def read_file(*parts):
    with open(os.path.join(SITE, *parts), encoding="utf-8") as f:
        return f.read()


# Mock mode = API_BASE still empty in assets/app.js. The mock returns the
# same docs/reference-outputs sample for every input, so a check whose
# expected text depends on the specific input (EN regression cases below)
# cannot pass against it. Skip those two checks with the reason printed;
# with a real API_BASE they run as normal checks again.
_api_base_match = re.search(r"""var API_BASE = ['"]([^'"]*)['"];""",
                            read_file("assets", "app.js"))
MOCK_MODE = not (_api_base_match and _api_base_match.group(1))


def check_input_dependent(cond, label):
    if MOCK_MODE:
        print("SKIP " + label +
              " (mock mode: API_BASE is empty, mock returns a fixed sample regardless of input)")
        skips.append(label)
    else:
        check(cond, label)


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
for asset in ["assets/style.css", "assets/en.js", "assets/app.js"]:
    check(asset + "?v=0.1.6" in index_html, asset + " linked with ?v=0.1.6")
check(index_html.count("?v=0.1.6") >= 3, "?v=0.1.6 appears at least 3 times")
for gone in ["assets/engine.js", "assets/data.js"]:
    check(gone not in index_html, gone + " script tag removed from index.html")
    check(not os.path.exists(os.path.join(SITE, gone)), gone + " file removed")
for needle in ["100회까지 무료", "로그인 없음", "K-Name Studio와 따로 셈",
               'id="quota-status"', 'id="claim-panel"', 'id="claim-email"',
               'id="claim-submit"', 'id="claim-key"', 'id="claim-copy"',
               'id="api-key-input"']:
    check(needle in index_html, "index.html contains " + needle)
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

for asset in [("assets", "en.js"), ("assets", "app.js")]:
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


# ------------------------------------------------------------- fetch mock
def _load_json(*parts):
    with open(os.path.join(SITE, *parts), encoding="utf-8") as f:
        return json.load(f)


_refs = {
    "read": _load_json("docs", "reference-outputs", "read_1990-05-17_0730.json"),
    "name": _load_json("docs", "reference-outputs", "name_kimseoyeon_1990-05-17_0730.json"),
    "fortune_female": _load_json("docs", "reference-outputs", "fortune_1990-05-17_0730_female_2027.json"),
    "fortune_male": _load_json("docs", "reference-outputs", "fortune_1990-05-17_0730_male_2027.json"),
    "match": _load_json("docs", "reference-outputs", "match_kimseoyeon_vs_ijihun_love.json"),
    "match_1992": _load_json("docs", "reference-outputs", "match_kimseoyeon_vs_1992-01-01_love.json"),
}
_interp = _load_json("docs", "data", "interpretations_ko.json")
_meta_ui = {"interpretations": {
    "fortune": {"rules": _interp["fortune"]["rules"],
                "defaults": _interp["fortune"]["defaults"]},
    "match": {"rules": _interp["match"]["rules"]},
}}

MOCK = r"""
var __refs = __REFS__;
var __metaUi = __META_UI__;
var __calls = [];
var __mockUsed = 0;
var __mockKeyUsed = 0;
var __mockRateLimited = false;
var __mockErrorCode = '';
var __mockQuotaUnauthorized = false;
var __storage = {};
globalThis.localStorage = {
  getItem: function (k) { return __storage[k] !== undefined ? __storage[k] : null; },
  setItem: function (k, v) { __storage[k] = String(v); },
  removeItem: function (k) { delete __storage[k]; }
};
globalThis.crypto = { getRandomValues: function (buf) {
  for (var i = 0; i < buf.length; i++) buf[i] = (i * 37 + 11) % 256;
  return buf;
} };
globalThis.navigator = { clipboard: { writeText: function (text) {
  globalThis.__copied = text; return Promise.resolve();
} } };
function __mockResponse(status, body, remaining, mode) {
  return {
    status: status, ok: status >= 200 && status < 300,
    headers: { get: function (name) {
      var n = String(name).toLowerCase();
      if (n === 'x-quota-remaining') return String(remaining);
      if (n === 'x-quota-mode') return mode || 'trial';
      if (n === 'x-quota-app') return 'saju';
      if (n === 'x-quota-limit') return '100';
      if (n === 'x-quota-used') return String(100 - remaining);
      return null;
    } },
    json: function () { return Promise.resolve(body); }
  };
}
function __clone(x) { return JSON.parse(JSON.stringify(x)); }
globalThis.__SAJU_MOCK_FETCH__ = function (url, options) {
  /* With a real API_BASE the app calls absolute URLs; match on the path. */
  url = String(url).replace(/^https?:\/\/[^/]+/, '');
  options = options || {};
  var input = {};
  try { input = options.body ? JSON.parse(options.body) : {}; } catch (e) { input = {}; }
  __calls.push({ url: url, method: options.method || 'GET',
                 headers: options.headers || {}, body: input });
  var usingKey = !!(options.headers && options.headers.Authorization);
  var remaining = usingKey ? 100 - __mockKeyUsed : 100 - __mockUsed;
  var mode = usingKey ? 'key' : 'trial';
  if (url.indexOf('/v1/quota') === 0) {
    if (__mockQuotaUnauthorized) {
      /* Rejected key: error headers carry 0/trial on purpose, so the test
         proves applyApiKey restores the previous mode and count. */
      return Promise.resolve(__mockResponse(401,
        { error: { code: 'INVALID_KEY', message: 'API 키가 올바르지 않습니다.' } },
        0, 'trial'));
    }
    return Promise.resolve(__mockResponse(200, {
      mode: mode, tier: usingKey ? 'free' : 'trial', app: 'saju', limit: 100,
      limit_base: 100, bonus: 0, used: 100 - remaining, remaining: remaining,
      trial_exhausted: !usingKey && remaining <= 0,
      claim: { available: !usingKey && remaining <= 0,
               endpoint: '/v1/keys/claim', method: 'POST', fields: ['email', 'app'] }
    }, remaining, mode));
  }
  if (url === '/v1/saju/meta/ui') {
    return Promise.resolve(__mockResponse(200, __clone(__metaUi), remaining, mode));
  }
  if (url === '/v1/keys/claim') {
    if (!input.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.email)) {
      return Promise.resolve(__mockResponse(400,
        { error: { code: 'INVALID_EMAIL', message: '이메일 주소를 확인해 주세요.' } }, remaining, mode));
    }
    if (__mockUsed < 100) {
      return Promise.resolve(__mockResponse(409,
        { error: { code: 'TRIAL_NOT_EXHAUSTED', message: '아직 무료 체험 횟수가 남아 있습니다.',
                   remaining: 100 - __mockUsed } }, remaining, mode));
    }
    __mockKeyUsed = 0;
    return Promise.resolve(__mockResponse(201, {
      key: 'ck_free_mocktest_0123456789abcdef0123456789abcdef',
      key_id: 'key_free_mocktest', tier: 'free', app: 'all', limit: 100,
      bonus: 0, used: 0, remaining: 100, email: input.email,
      delivery: { sent: false, provider: 'none', reason: 'mock' },
      note: '키는 이 응답에 한 번만 표시됩니다. 안전하게 보관해 주세요.'
    }, 100, 'key'));
  }
  if (__mockRateLimited) {
    return Promise.resolve(__mockResponse(429,
      { error: { code: 'RATE_LIMITED', message: '요청이 너무 잦아요.' } }, remaining, mode));
  }
  if (__mockErrorCode) {
    return Promise.resolve(__mockResponse(400,
      { error: { code: __mockErrorCode, message: '존재하지 않는 날짜입니다.', source: 'engine' } },
      remaining, mode));
  }
  var body = null;
  if (url === '/v1/saju/read') body = __clone(__refs.read);
  else if (url === '/v1/saju/name') {
    body = __clone(__refs.name);
    if (!input.birth) {
      body.name.status.saju = 'not_applicable';
      delete body.name.breakdown_100.saju;
      delete body.name.max_100.saju;
      body.name.saju_match = null;
      delete body.birth_info;
    }
    if (input.name && input.name.charAt(0) === '정') {
      body.name.full_hangul = input.name;
      body.name.surname.hangul = '정';
      body.name.surname.hanja = '';
      body.name.surname.hanja_status = 'ambiguous';
      body.name.surname.hanja_candidates = ['鄭', '丁'];
    }
  } else if (url === '/v1/saju/fortune') {
    body = __clone(input.gender === 'male' ? __refs.fortune_male : __refs.fortune_female);
    if (!input.gender) {
      body.fortune.daewun_status = 'not_applicable';
      body.fortune.daewun = { applicable: false, status: 'not_applicable', periods: [] };
    }
  } else if (url === '/v1/saju/match') {
    body = __clone(input.b && input.b.birth === '1992-01-01' ? __refs.match_1992 : __refs.match);
    if (input.relation && input.relation !== 'love') {
      body.match.relation = input.relation;
      body.match.relation_ko = input.relation === 'business'
        ? '비즈니스·동업 궁합' : '일반 궁합';
      if (input.relation === 'business') {
        body.match.advice = { summary: '신뢰와 협력을 바탕으로 역할을 나누세요.',
                              tips: (body.match.advice && body.match.advice.tips) || [] };
      }
    }
  }
  if (!body) {
    return Promise.resolve(__mockResponse(404,
      { error: { code: 'NOT_FOUND', message: '없는 경로입니다.' } }, remaining, mode));
  }
  if (remaining <= 0) {
    return Promise.resolve(__mockResponse(429, { error: {
      code: 'QUOTA_EXCEEDED', message: '무료 체험 100회를 다 쓰셨습니다.',
      claim_endpoint: '/v1/keys/claim' } }, 0, mode));
  }
  if (usingKey) __mockKeyUsed += 1; else __mockUsed += 1;
  return Promise.resolve(__mockResponse(200, body, remaining - 1, mode));
};
globalThis.fetch = globalThis.__SAJU_MOCK_FETCH__;
"""

ctx = quickjs.Context()
ctx.eval(HARNESS.replace("__SPECS__", json.dumps(specs, ensure_ascii=False))
         .replace("__TITLE__", json.dumps(parser.title, ensure_ascii=False)))
ctx.eval(MOCK.replace("__REFS__", json.dumps(_refs, ensure_ascii=False))
         .replace("__META_UI__", json.dumps(_meta_ui, ensure_ascii=False)))
for asset in [("assets", "en.js"), ("assets", "app.js")]:
    try:
        ctx.eval(read_file(*asset))
        check(True, "/".join(asset) + " loads")
    except Exception as exc:  # noqa: BLE001 - report and stop
        check(False, "/".join(asset) + " loads (%s)" % exc)
        print("\nFAILED: %d" % len(fails))
        sys.exit(1)


def js(expr):
    result = ctx.eval(expr)
    for _ in range(50):
        if not ctx.execute_pending_job():
            break
    return result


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

# §7-3 meta/ui load, quota display, anonymous ID (Issue #5)
check(js("!!(window.SAJU_RAW_DATA && window.SAJU_RAW_DATA.interpretations)"),
      "meta/ui interpretations loaded into memory at startup")
check(js("Object.keys(window.SAJU_RAW_DATA.interpretations.fortune.rules).length") > 0,
      "fortune interpretation rules loaded")
check(js("Object.keys(window.SAJU_RAW_DATA.interpretations.fortune.defaults).length") > 0,
      "fortune interpretation defaults loaded")
check(js("Object.keys(window.SAJU_RAW_DATA.interpretations.match.rules).length") > 0,
      "match interpretation rules loaded")
check("100" in js("document.getElementById('quota-status').textContent"),
      "remaining free uses shown on first screen (100)")
check("100회까지 무료" in js("__byI18n('trialNotice').textContent")
      and "로그인 없음" in js("__byI18n('trialNotice').textContent")
      and "K-Name Studio와 따로 셈" in js("__byI18n('trialNotice').textContent"),
      "trial notice states 100 free / no login / counted separately")
_client_id = js("__storage['saju-studio-client-id'] || ''")
check(16 <= len(_client_id) <= 64
      and all(c.isalnum() or c in "_-" for c in _client_id),
      "anonymous client ID stored in localStorage (16-64 chars)")
check(js("__calls.some(function(c){return c.url.indexOf('/v1/quota?app=saju')===0;})"),
      "quota fetched on page load")
check(js("__calls.some(function(c){return c.url==='/v1/saju/meta/ui';})"),
      "meta/ui fetched on page load")
check(js("__calls.every(function(c){return /^[A-Za-z0-9_-]{16,64}$/.test(c.headers['X-Client-Id']||'');})"),
      "every API call carries X-Client-Id")

privacy_ko = "계산을 위해 생년월일·시각·이름이 API로 전송되고 서버에 저장되지 않습니다. 이 브라우저에는 익명 ID만 보관합니다."

# §7-4 read sample
js("__click('tab-read'); __click('read-sample'); __submit('read-form');")
res = js("__html('read-results')")
check(not js("__hidden('read-results')") and len(res) > 1500,
      "read results rendered (len %d)" % len(res))
for needle in ["庚午", "壬午", "중화", "천을귀인", "용신 후보", "일간"]:
    check(needle in res, "read result contains " + needle)
check(privacy_ko in res, "read results contain privacy note")

# §7-4b easy summary + plain-language term help (read)
for needle in ["한눈에 보는 쉬운 요약", "타고난 기질", "오행 균형", "일간 강약",
               "채우면 좋은 기운", "큰 바다·강물처럼 넓고 유연하게 흐르는 기질",
               "세상과 나 사이 힘의 균형이 고른 상태예요", "용신 후보", "희신 후보"]:
    check(needle in res, "read easy summary contains " + needle)
check(res.find("easy-summary") >= 0 and res.find("easy-summary") < res.find("사주 4주"),
      "read easy summary is at the top of the result cards")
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
check("한눈에 보는 쉬운 요약" in res_nohour and "타고난 기질" in res_nohour,
      "read no-hour chart still shows easy summary")
js("__click('read-sample');")

# §7-5 name sample + variants
js("__click('tab-name'); __click('name-sample'); __submit('name-form');")
res = js("__html('name-results')")
check(not js("__hidden('name-results')"), "name results visible")
for needle in ["김서연", "55.4", "보완 여지", "개명을 권하지 않습니다", "형격 22", "음령오행"]:
    check(needle in res, "name result contains " + needle)
check(privacy_ko in res, "name results contain privacy note")
for needle in ["한눈에 보는 쉬운 요약", "총점", "55.4 / 100", "강점", "보완 포인트",
               "<strong>사주 보완</strong> 6.0/30.0", "水 수 오행은 이름이 채우지 못했어요"]:
    check(needle in res, "name easy summary contains " + needle)

# §7-5b inline term glosses (KO name)
for term in ["음령오행", "자원오행", "초성", "수리", "원격", "형격", "이격", "정격", "원획", "획수"]:
    n = res.count('data-gloss="%s"' % term)
    check(n <= 1, "name gloss '%s' appears at most once (got %d)" % (term, n))
for term in ["음령오행", "자원오행", "초성", "수리", "원격", "형격", "이격", "정격"]:
    check('data-gloss="%s"' % term in res, "name result has an inline gloss for " + term)
check(res.find("easy-summary") < res.find("5요소 점수"),
      "name easy summary is above the detail cards")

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
for needle in ["한눈에 보는 쉬운 요약", "전반 흐름", "좋은 분야·주의 분야", "대운 흐름",
               "2024~2033년", "천간 <strong>정재</strong>", "상승</strong>: 직장·사업, 관계",
               "대운 (10년 큰 흐름)", "세운 (올해 흐름)", "월운 (달별 흐름)",
               "대운은 10년마다 바뀌는 큰 흐름이에요", "세운은 대상 연도 한 해의 흐름이에요"]:
    check(needle in res, "fortune easy summary/term help contains " + needle)

# §7-6b inline term glosses (KO fortune)
for term in ["대운", "세운", "월운", "대운수", "원국", "육합", "삼합", "방합", "반합", "천간 합",
             "천간 충", "자형", "원진", "도화", "역마", "배우자궁"]:
    n = res.count('data-gloss="%s"' % term)
    check(n <= 1, "fortune gloss '%s' appears at most once (got %d)" % (term, n))
for term in ["대운", "세운", "월운", "원국", "육합", "방합", "천간 합", "반합"]:
    check('data-gloss="%s"' % term in res, "fortune result has an inline gloss for " + term)
check('data-gloss="반합"' in res and '삼합 중 두 글자가 만난 합' in res,
      "fortune result explains 반합 inline")
check(res.find("easy-summary") < res.find("분야별 해석"),
      "fortune easy summary is above the detail cards")

# fortune without gender explains that daewun needs gender
js("__set('fortune-gender',''); __submit('fortune-form');")
res_nogender = js("__html('fortune-results')")
check("성별을 입력하면 10년마다 바뀌는 큰 흐름(대운)도 함께 볼 수 있어요" in res_nogender,
      "fortune no-gender summary explains daewun")
js("__click('fortune-sample');")

# §7-7 match sample + relation modes
js("__click('tab-match'); __click('match-sample'); __submit('match-form');")
res_love = js("__html('match-results')")
check(not js("__hidden('match-results')"), "match results visible")
for needle in ["84.5", "양호", "천간 합", "丁壬 합목", "午未", "巳午未 화방", "연애·부부 궁합"]:
    check(needle in res_love, "match result contains " + needle)
check(privacy_ko in res_love, "match results contain privacy note")
for needle in ["한눈에 보는 쉬운 요약", "궁합 점수", "84.5 / 100", "잘 맞는 이유",
               "일간 천간 합(丁壬 합목)", "일지(배우자궁) 육합(午未)",
               "B의 부족 오행(木 목 · 水 수)을 A가 채워 줌", "방합(巳午未 화방)",
               "조율 포인트", "크게 부딪히는 요소는 없어요",
               "두 사람의 일간(타고난 기질)이 서로 어떤 관계인지 봐요"]:
    check(needle in res_love, "match easy summary/term help contains " + needle)

# §7-7b inline term glosses (KO match)
for term in ["일간", "천간 합", "일지", "배우자궁", "육합", "연지", "월지", "방합", "삼합",
             "비화", "상생", "상극", "음령오행", "자원오행"]:
    n = res_love.count('data-gloss="%s"' % term)
    check(n <= 1, "match gloss '%s' appears at most once (got %d)" % (term, n))
for term in ["일간", "천간 합", "일지", "육합", "연지", "방합", "오행"]:
    check('data-gloss="%s"' % term in res_love, "match result has an inline gloss for " + term)
check('data-gloss="비화"' in res_love and '같은 글자가 겹쳐 힘이 세짐' in res_love,
      "match result explains 비화 inline")
check(res_love.find("easy-summary") < res_love.find("4요소 점수"),
      "match easy summary is above the detail cards")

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
for needle in ["At-a-glance summary", "Compatibility score", "Why you fit", "To harmonize",
               "Stem combination of the day masters"]:
    check(needle in en_match, "EN match easy summary contains " + needle)
en_read = js("__html('read-results')")
for needle in ["At-a-glance summary", "Innate temperament", "Element balance",
               "Day-master strength", "Elements to add", "Year pillar (birth year)",
               "Day pillar (birth day · you)", "The ten gods in plain words",
               "Yongsin / heesin (elements to add)", "Sinsal are named",
               "How the strength score is built"]:
    check(needle in en_read, "EN read easy summary/term help contains " + needle)
en_name = js("__html('name-results')")
for needle in ["At-a-glance summary", "Overall score", "Strengths", "To improve"]:
    check(needle in en_name, "EN name easy summary contains " + needle)
en_fortune = js("__html('fortune-results')")
for needle in ["At-a-glance summary", "Overall flow", "Favorable &amp; watch areas",
               "Ten-year flow", "Daewun (10-year flow)"]:
    check(needle in en_fortune, "EN fortune easy summary/term help contains " + needle)
check(js("__val('match-a-name')") == saved_name and saved_name == "김서연",
      "input preserved across language toggle")
# EN form controls: format placeholders, meta description, toggle aria-label
check(js("document.getElementById('read-birth').placeholder") == "YYYY-MM-DD",
      "EN birth date placeholder is YYYY-MM-DD")
check(js("document.getElementById('read-time').placeholder") == "HH:MM",
      "EN birth time placeholder is HH:MM")
check(js("document.getElementById('name-birth').placeholder") == "YYYY-MM-DD"
      and js("document.getElementById('fortune-time').placeholder") == "HH:MM",
      "EN placeholders applied to all date/time fields")
check(js("document.getElementById('name-full').placeholder") == "e.g. 김서연"
      and js("document.getElementById('name-hanja').placeholder") == "e.g. 金瑞妍",
      "EN name/hanja examples stay in Hangul/hanja")
check(js("document.getElementById('match-b-name').placeholder") == "e.g. 이지훈"
      and js("document.getElementById('match-b-hanja').placeholder") == "e.g. 李智勳",
      "EN person B placeholders are translated (no 예: left)")
_en_meta = js("document.querySelector('meta[name=\"description\"]').getAttribute('content')")
check("100 uses" in _en_meta and "no login" in _en_meta, "EN meta description is translated")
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
check(js("document.getElementById('read-birth').placeholder") == "예: 1990-05-17"
      and js("document.getElementById('read-time').placeholder") == "예: 07:30",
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
check("The ten gods, strength (strength-v1), gongmang, sinsal and yongsin candidates are rule-based reference indicators" in en_html["read"],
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
check("No major clashes. Keep what works well and talk through differences in daily rhythm." in en_html["match"],
      "EN match summary is translated")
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
check_input_dependent(
      "hour pillar 亥 half triple harmony (亥卯 · 亥卯未 → Wood triple)" in res_repro1,
      "EN sewun summary translates a nested half-triple relation")
js("__click('tab-read'); __set('read-birth','1988-02-05'); __set('read-time',''); __submit('read-form');")
res_repro2 = js("__html('read-results')")
leaks_repro2 = _re.findall(r'[\uac00-\ud7a3]+', res_repro2)
check(not leaks_repro2,
      "EN read 1988-02-05 without time has no Korean text left (leaks: %s)" % sorted(set(leaks_repro2))[:8])
check_input_dependent(
      "falls just before midnight (23:30–24:00)" in res_repro2,
      "EN birth note explains the 23:30~24:00 boundary in English")
js("__click('lang-toggle');")
check(js("document.documentElement.lang") == "ko", "KO mode restored after EN interpretation checks")
check("한눈에 보는 쉬운 요약" in js("__html('read-results')"), "KO read result restored after EN round trip")

# §7-10 privacy / static checks
# §7-10 quota / 429 claim flow (Issue #5)
js("__mockUsed = 100; __mockKeyUsed = 0; __mockRateLimited = false; __mockErrorCode = '';"
   " __mockQuotaUnauthorized = false;")
js("__click('tab-read'); __click('read-sample');")
check(not js("__hidden('claim-panel')"), "429 QUOTA_EXCEEDED shows the key claim panel")
check("100회" in js("__err('read-error')"), "quota-exceeded error explains the 100 free uses")
check("0" in js("document.getElementById('quota-status').textContent"),
      "remaining uses show 0 after quota exceeded")
js("__set('claim-email','not-an-email'); __click('claim-submit');")
check("이메일" in js("__err('claim-error')"), "invalid claim email is rejected")
js("__set('claim-email','user@example.com'); __click('claim-submit');")
_claimed_key = js("document.getElementById('claim-key').textContent")
check(_claimed_key.startswith("ck_free_"), "free API key issued and shown once")
check(not js("__hidden('claim-result')"), "claim result (key + copy) is visible")
check("다시 보이지 않습니다" in js("__byI18n('claimKeyOnce').textContent"),
      "key shown-once warning present")
js("__click('claim-copy');")
check(js("globalThis.__copied") == _claimed_key, "copy button copies the issued key")
# The issued key is active immediately: no separate apply step (PR #6 review 2)
js("__click('read-sample');")
check(not js("__hidden('read-results')") and "庚午" in js("__html('read-results')"),
      "calculation works with the issued key without a separate apply step")
check(js("__calls.some(function(c){return c.url==='/v1/saju/read' && "
         "(c.headers.Authorization||'').indexOf('Bearer ck_free_')===0;})"),
      "issued API key sent as Authorization Bearer header")
check("99" in js("document.getElementById('quota-status').textContent"),
      "remaining uses decrement from X-Quota-Remaining header")
js("__click('api-key-apply');")
check("99" in js("document.getElementById('quota-status').textContent")
      and "API 키 남은 횟수" in js("document.getElementById('quota-status').textContent"),
      "applying the key refreshes remaining uses from quota (99 left, key mode)")
check("API 키를 적용했습니다" in js("document.getElementById('claim-copy-status').textContent"),
      "key-applied message shows after a successful quota check")
# A rejected key must not look applied, and the previous key stays (review 3)
js("__mockQuotaUnauthorized = true;"
   " __set('api-key-input','ck_free_invalid_0000000000000000'); __click('api-key-apply');")
check("API 키를 확인해 주세요" in js("__err('claim-error')"),
      "401 quota response shows an invalid-key error")
check("API 키를 적용했습니다" not in js("document.getElementById('claim-copy-status').textContent"),
      "no key-applied message when quota rejects the key")
check("99" in js("document.getElementById('quota-status').textContent")
      and "API 키 남은 횟수" in js("document.getElementById('quota-status').textContent"),
      "rejected key restores previous key mode and remaining uses")
js("__mockQuotaUnauthorized = false; __click('read-sample');")
check(js("(function(){var reads=__calls.filter(function(c){return c.url==='/v1/saju/read';});"
         " return reads[reads.length-1].headers.Authorization;})()") == "Bearer " + _claimed_key,
      "previous key is sent again after a rejected key attempt")
check("98" in js("document.getElementById('quota-status').textContent"),
      "remaining uses decrement again with the restored key")
js("__mockRateLimited = true; __click('read-sample');")
check("잠시 후 다시 시도" in js("__err('read-error')"),
      "429 RATE_LIMITED shows retry-later message")
js("__mockRateLimited = false; __mockErrorCode = 'BAD_DATE'; __click('read-sample');")
check("날짜" in js("__err('read-error')"),
      "server 400 error.code mapped to Korean message")
js("__mockErrorCode = ''; __click('read-sample');")

for panel in ["read", "name", "fortune", "match"]:
    check(privacy_ko in js("__html('%s-results')" % panel),
          "%s result panel contains privacy note" % panel)
sources = {
    "index.html": index_html,
    "assets/app.js": read_file("assets", "app.js"),
    "assets/en.js": read_file("assets", "en.js"),
}
for path, text in sources.items():
    for needle in ["XMLHttpRequest", "sendBeacon", "sessionStorage", "document.cookie"]:
        check(needle not in text, "%s has no %s" % (path, needle))
app_js = sources["assets/app.js"]
check("var API_BASE = '';" in app_js, "API_BASE is the single empty-string constant")
check("SajuEngine" not in app_js, "app.js no longer references the client engine")
check("fetch(" in app_js or "__SAJU_MOCK_FETCH__" in app_js, "app.js calls the API via fetch")
check("localStorage" in app_js and "saju-studio-client-id" in app_js,
      "only the anonymous ID is kept in localStorage")
for endpoint in ["/v1/saju/read", "/v1/saju/name", "/v1/saju/fortune",
                 "/v1/saju/match", "/v1/saju/meta/ui", "/v1/quota?app=saju",
                 "/v1/keys/claim"]:
    check(endpoint in app_js, "app.js uses endpoint " + endpoint)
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

print("\n%s" % (("ALL PASSED" + (" (%d skipped in mock mode)" % len(skips) if skips else ""))
                if not fails else "FAILED: %d" % len(fails)))
sys.exit(1 if fails else 0)
