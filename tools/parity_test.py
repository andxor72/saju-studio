#!/usr/bin/env python3
"""Parity test: JS engine vs docs/parity-vectors.json (42 vectors).

Usage: python3 tools/parity_test.py   (requires the `quickjs` package)
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

try:
    import quickjs
except ImportError:
    print("quickjs package is required: pip install quickjs", file=sys.stderr)
    sys.exit(2)


def load_engine():
    ctx = quickjs.Context()
    ctx.eval("var window = {};")
    ctx.eval((ROOT / "assets" / "data.js").read_text(encoding="utf-8"))
    ctx.eval((ROOT / "assets" / "engine.js").read_text(encoding="utf-8"))
    return ctx


def call(ctx, fn, inp):
    expr = f"JSON.stringify(window.SajuEngine.{fn}({json.dumps(inp, ensure_ascii=False)}))"
    return json.loads(ctx.eval(expr))


def get_path(obj, path):
    cur = obj
    for part in path.split("."):
        if part == "__compact":
            return [[s["name"], s["pillar"], s["matched"], s["basis"]] for s in cur]
        if part == "__pillars":
            return [m["pillar"] for m in cur]
        if part == "__bounds":
            return [[m["start"], m["end"], m["term"]] for m in cur]
        if part == "notes_has_23시":
            notes = cur.get("notes", []) if isinstance(cur, dict) else []
            return any("23시" in n for n in notes)
        if isinstance(cur, list):
            cur = cur[int(part)]
        else:
            cur = cur[part]
    return cur


def compare(exp, got, path, failures, vid):
    if isinstance(exp, bool) or isinstance(got, bool):
        if exp is not got:
            failures.append((vid, path, exp, got))
    elif isinstance(exp, (int, float)) and isinstance(got, (int, float)):
        if abs(exp - got) > 0.05:
            failures.append((vid, path, exp, got))
    elif isinstance(exp, list) and isinstance(got, list):
        if len(exp) != len(got):
            failures.append((vid, path, exp, got))
        else:
            for i, (e, g) in enumerate(zip(exp, got)):
                compare(e, g, f"{path}.{i}", failures, vid)
    elif isinstance(exp, dict) and isinstance(got, dict):
        for k, e in exp.items():
            if k not in got:
                failures.append((vid, f"{path}.{k}", e, "<missing>"))
            else:
                compare(e, got[k], f"{path}.{k}", failures, vid)
    elif exp != got:
        failures.append((vid, path, exp, got))


def main():
    ctx = load_engine()
    vectors = json.loads((ROOT / "docs" / "parity-vectors.json").read_text(encoding="utf-8"))["vectors"]
    failures = []
    passed = 0
    for vec in vectors:
        vid, fn, inp = vec["id"], vec["fn"], vec.get("input", {})
        before = len(failures)
        try:
            if fn == "tenGod":
                got = json.loads(ctx.eval(
                    "JSON.stringify('甲乙丙丁戊己庚辛壬癸'.split('').map(function(g){"
                    f"return window.SajuEngine.tenGod({json.dumps(inp['day'], ensure_ascii=False)}, g);}}))"))
                compare(vec["expected_array"], got, "expected_array", failures, vid)
            elif fn == "yearPillar":
                got = [ctx.eval(f"window.SajuEngine.yearPillar({y})") for y in inp["years"]]
                compare(vec["expected_array"], got, "expected_array", failures, vid)
            else:
                result = call(ctx, fn, inp)
                for path, expected in vec.get("checks", {}).items():
                    try:
                        got = get_path(result, path)
                    except (KeyError, IndexError, TypeError, ValueError):
                        failures.append((vid, path, expected, "<missing>"))
                        continue
                    compare(expected, got, path, failures, vid)
        except Exception as exc:  # engine threw
            failures.append((vid, fn, "no error", str(exc)))
        if len(failures) == before:
            passed += 1
    # determinism: same input twice -> identical output
    inp = {"birth": "1990-05-17", "time": "07:30", "gender": "female", "year": 2027}
    a = call(ctx, "fortune", inp)
    b = call(ctx, "fortune", inp)
    if a != b:
        failures.append(("determinism", "fortune", "identical", "differs"))
    for vid, path, exp, got in failures:
        print(f"FAIL {vid} {path} expected={exp!r} got={got!r}")
    print(f"{passed}/{len(vectors)} vectors passed")
    return 0 if not failures and passed == len(vectors) else 1


if __name__ == "__main__":
    sys.exit(main())
