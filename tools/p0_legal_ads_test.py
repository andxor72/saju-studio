#!/usr/bin/env python3
"""P0-2 (Issue #8) checks: legal pages, ad slots, empty GA/ads config."""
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
for token in ['/terms/','/privacy/','/disclaimer/',
              'data-ad-slot="result-summary-below"','data-ad-slot="between-panels"',
              'assets/analytics.js','assets/ads-config.js']:
    check('index has ' + token, token in idx)
check('ad slots hidden', idx.count('class="ad-slot"') == 2 and 'hidden></aside>' in idx)

# No real ad/analytics identifiers anywhere in the new surface
surface = idx + read('assets/analytics.js') + read('assets/ads-config.js')
for bad in ['ca-pub-', 'adsbygoogle', 'G-XXXX']:
    check('no ' + bad, bad not in surface)
check('no ads.txt', not os.path.exists(os.path.join(ROOT, 'ads.txt')))
check('GA4 id empty', "SAJU_GA4_ID = ''" in read('assets/analytics.js'))
# Legal pages ko/en + TODO markers, no invented contact
for slug in ['terms', 'privacy', 'disclaimer']:
    body = read(slug + '/index.html')
    check(slug + ' canonical', f'rel="canonical" href="https://saju.chorokong.com/{slug}/"' in body)
    check(slug + ' en summary', 'lang="en"' in body)
    check(slug + ' home link', 'https://saju.chorokong.com/' in body)
check('privacy TODO contact', 'TODO(사장님 확인: 문의처)' in read('privacy/index.html'))
check('privacy ad-cookie TODO', '광고 승인 후 작성' in read('privacy/index.html'))
check('terms no no-ads promise', '광고가 도입되면' in read('terms/index.html'))
print(f'\n{len(fails)} FAIL' if fails else '\nALL PASSED')
sys.exit(1 if fails else 0)
