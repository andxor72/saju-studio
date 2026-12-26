# 분석 이벤트와 광고 슬롯 원칙 (P0-2)

## GA4
- 측정 ID 자리: `assets/analytics.js`의 `window.SAJU_GA4_ID` (빈 문자열이면 아무것도 로드하지 않음).
- 사장님이 실제 측정 ID를 발급하면 그 값만 채우면 `gtag('config', id)`까지 동작한다. 임의 ID 금지.

## 이벤트 이름 초안
| 이벤트 | 시점 | 파라미터 |
| --- | --- | --- |
| `tool_submit` | 탭별 계산 제출 | `tab`: read/name/fortune/match |
| `result_view` | 결과 렌더 완료 | `tab` |
| `card_save` | 결과 카드 PNG 저장 | `tab` |
| `share_click` | 공유 문구 복사·공유하기·초대 링크 | `tab` |
| `cross_link_click` | K-Name Studio 등 자매 도구 이동 | `target` |

`card_save`·`share_click`은 PR #10 머지 후 `assets/share-card.js`가 `SajuAnalytics.track()`으로 호출한다(ID가 비어 있으면 무동작). 나머지는 PR #6 머지 뒤 app.js 훅에서 붙인다.

## 광고 슬롯 원칙
- 자리 2곳만: 결과 요약 아래 1개(`result-summary-below`), 탭 패널 사이 1개(`between-panels`).
- 입력 폼 위 금지. 결과처럼 위장되는 위치·스타일 금지. 클릭 유도 문구 금지. "광고" 표시 필수.
- 저장되는 결과 카드 이미지에는 광고 없음.
- 승인 전에는 `ads.txt`·`ca-pub-` 메타·`adsbygoogle` 스크립트를 넣지 않는다.
  설정 자리: `assets/ads-config.js`의 `window.SAJU_ADS` (비어 있으면 무동작).
  슬롯 컨테이너는 index.html에 `hidden` 상태로만 둔다.
