#!/usr/bin/env python3
"""P0-3 (Issue #9) checks: canonical/hreflang, JSON-LD FAQ, robots/sitemap, landings."""
import json, os, re, struct, subprocess, sys
import xml.etree.ElementTree as ET
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fails = []
def check(name, cond):
    print(('OK  ' if cond else 'FAIL') + ' ' + name)
    if not cond: fails.append(name)
def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f: return f.read()
idx = read('index.html')
for token in ['rel="canonical"','hreflang="ko"','hreflang="en"','hreflang="x-default"',
              'assets/deeplink.js','assets/landing.css']:
    check('index has ' + token, token in idx)
# JSON-LD on home parses; FAQ text matches visible FAQ
lds = re.findall(r'<script type="application/ld\+json">(.*?)</script>', idx, re.S)
check('home JSON-LD present', len(lds) == 1)
data = json.loads(lds[0])
types = [d.get('@type') for d in data]
check('WebApplication + FAQPage', types == ['WebApplication', 'FAQPage'])
faq = data[1]['mainEntity']
check('FAQ 5-8 items', 5 <= len(faq) <= 8)
for q in faq:
    check('FAQ visible: ' + q['name'][:18],
          q['name'] in idx and q['acceptedAnswer']['text'] in idx)
# robots / sitemap
check('robots sitemap line', 'Sitemap: https://saju.chorokong.com/sitemap.xml' in read('robots.txt'))
tree = ET.parse(os.path.join(ROOT, 'sitemap.xml'))
ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
locs = [e.text for e in tree.getroot().findall('.//s:loc', ns)]
check('sitemap 9 urls', len(locs) == 9)
# Legal-page URLs (/terms/ /privacy/ /disclaimer/) land with Issue #8's PR;
# until then only check targets this PR itself adds.
for loc in locs:
    path = loc.replace('https://saju.chorokong.com', '').strip('/')
    if path in ('terms', 'privacy', 'disclaimer'):
        continue
    fp = os.path.join(ROOT, path, 'index.html') if path else os.path.join(ROOT, 'index.html')
    check('sitemap target exists ' + loc, os.path.exists(fp))
# Landings: canonical, FAQ JSON-LD, deeplink, internal links
for slug, tab in [('fortune-2027','fortune'),('compatibility','match'),
                  ('name-check','name'),('what-is-saju','read')]:
    body = read(slug + '/index.html')
    check(slug + ' canonical', f'href="https://saju.chorokong.com/{slug}/"' in body)
    check(slug + ' deeplink', f'#tab={tab}' in body)
    lds = re.findall(r'<script type="application/ld\+json">(.*?)</script>', body, re.S)
    ok = bool(lds) and json.loads(lds[0]).get('@type') == 'FAQPage'
    check(slug + ' FAQ JSON-LD', ok)
    check(slug + ' internal links >=2', body.count('href="/') >= 3)
print(f'\n{len(fails)} FAIL' if fails else '\nALL PASSED')
sys.exit(1 if fails else 0)
