# docs — 목 전용 참고 자료

이 폴더의 파일(`data/` 6종, `reference-outputs/` 6건, `parity-vectors.json`)은
`assets/app.js`의 `API_BASE`가 비어 있는 목 모드에서만 쓰입니다. 실제 API 주소를
`API_BASE`에 넣는 커밋에서 목 경로 제거와 함께 이 폴더도 정리(삭제) 대상입니다.

| 경로 | 내용 |
|---|---|
| `data/hanja_inyeong.json` | 인명용 한자 536자 — 음(`reading`), 훈(`hun`), 영문 뜻(`meaning_en`), 필획/원획(`strokes`), 부수(`radical`), 자원오행(`element`, 265자만 값 있음), 태그 |
| `data/surnames_ko.json` | 한국 성씨 26개 — 한자·이형 한자 후보, 획수, 음령오행, 로마자 |
| `data/stroke81.json` | 81수리 81개 등급표 — `name`, `grade`, `class`, `disputed`(51·55·71·78) |
| `data/sinsal.json` | 공망 6旬 표 + 신살 10종 규칙표(`도화`·`역마`·`화개`·`겁살`·`망신`·`천을귀인`·`문창귀인`·`천덕귀인`·`월덕귀인`·`양인`) |
| `data/relations.json` | 천간 합·충, 지지 육합·충·형·파·해·원진·삼합·방합 규칙표 |
| `data/interpretations_ko.json` | 운세 4분야 해석 문구 템플릿과 궁합 규칙·조언 템플릿(고정 문구, 난수 없음) |
| `reference-outputs/` | 기준 구현의 출력 JSON 스냅샷 6개 — 출력 스키마와 필드명의 기준 |
| `parity-vectors.json` | 검증 벡터 42개 — 목 모드 참고용으로만 유지(클라이언트 엔진 제거로 `tools/parity_test.py`는 삭제됨, 검증은 서버 쪽으로 이동) |

목 모드에서는 `assets/app.js`의 목이 `reference-outputs/*.json`을 응답으로 쓰고
`data/interpretations_ko.json`을 메타 UI 응답으로 읽습니다.
