#!/usr/bin/env python3
"""P0-1 (Issue #7) checks: og meta, og-card, share module privacy."""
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
for token in ['og:title','og:description','og:image','og:url','twitter:card',
              'assets/share-card.js','assets/share-card.css']:
    check('index has ' + token, token in idx)
# OG image 1200x630
with open(os.path.join(ROOT, 'assets/og-card.png'), 'rb') as f:
    head = f.read(24)
w, h = struct.unpack('>II', head[16:24])
check('og-card.png 1200x630', (w, h) == (1200, 630))
# Share module privacy: encode/decode round-trip strips dates/times (node)
harness = r'''
global.window = { location: { hash: '', search: '' }, addEventListener: function(){} };
global.document = { readyState: 'complete', documentElement: { getAttribute: function(){ return 'ko'; } },
  getElementById: function(){ return null; }, querySelector: function(){ return null; },
  addEventListener: function(){} };
global.navigator = {};
require(process.argv[1]);
var S = window.SajuShare;
var s = { kind: 'read', title: '壬 임수 1990-05-17 07:30',
  lines: ['일간 강약 중화 1990년 5월 17일', '오행 균형 고름'], pillars: ['庚午','辛巳','壬午','甲辰'] };
var enc = S.encode(s), dec = S.decode(enc);
var blob = enc + JSON.stringify(dec) + S.shareText(s) + S.inviteUrl(s);
if (/1990|07:30|05-17/.test(blob)) { console.error('LEAK', blob); process.exit(1); }
if (dec.pillars.length !== 4 || dec.kind !== 'read') { console.error('BAD', dec); process.exit(1); }
if (!S.shareUrl(s).includes('#share=') || !S.inviteUrl(s).includes('#match-invite=')) process.exit(1);
console.log('share-module OK');
'''
r = subprocess.run(['node', '-e', harness, os.path.join(ROOT, 'assets/share-card.js')],
                   capture_output=True, text=True)
check('share encode strips birth date/time', r.returncode == 0)
if r.returncode: print(r.stdout, r.stderr)

print(f'\n{len(fails)} FAIL' if fails else '\nALL PASSED')
sys.exit(1 if fails else 0)
