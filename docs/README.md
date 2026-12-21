# docs — 구현 참고 자료

이 폴더는 Saju Studio 웹 데모의 JS 엔진을 구현하고 검증할 때 쓰는 공개 참고 자료입니다.

| 경로 | 내용 |
|---|---|
| `data/hanja_inyeong.json` | 인명용 한자 536자 — 음(`reading`), 훈(`hun`), 영문 뜻(`meaning_en`), 필획/원획(`strokes`), 부수(`radical`), 자원오행(`element`, 265자만 값 있음), 태그 |
| `data/surnames_ko.json` | 한국 성씨 26개 — 한자·이형 한자 후보, 획수, 음령오행, 로마자 |
| `data/stroke81.json` | 81수리 81개 등급표 — `name`, `grade`, `class`, `disputed`(51·55·71·78) |
| `data/sinsal.json` | 공망 6旬 표 + 신살 10종 규칙표(`도화`·`역마`·`화개`·`겁살`·`망신`·`천을귀인`·`문창귀인`·`천덕귀인`·`월덕귀인`·`양인`) |
| `data/relations.json` | 천간 합·충, 지지 육합·충·형·파·해·원진·삼합·방합 규칙표 |
| `data/interpretations_ko.json` | 운세 4분야 해석 문구 템플릿과 궁합 규칙·조언 템플릿(고정 문구, 난수 없음) |
| `reference-outputs/` | 기준 구현의 출력 JSON 스냅샷 6개 — 출력 스키마와 필드명의 기준 |
| `parity-vectors.json` | JS 엔진이 맞춰야 할 검증 벡터 42개 — `tools/parity_test.py`가 사용 |

`assets/data.js`는 위 `docs/data/*.json`을 브라우저용 전역 객체(`window.SAJU_RAW_DATA`) 하나로 묶은 파일입니다.
`docs/data/*.json`의 값은 수정하지 말고 그대로 번들하세요.
