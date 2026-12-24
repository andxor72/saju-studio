/* Saju Studio UI: tabs, forms, i18n, result rendering.
   Calculation is done by the API (API_BASE); while API_BASE is empty a
   local mock based on docs/reference-outputs/*.json is used instead.
   Input is sent to the API for calculation and is not stored server-side;
   only an anonymous client ID is kept in localStorage. */
(function () {
  'use strict';

  var STR = {
    ko: {
      brandSub: '사주 · 이름 · 운세 · 궁합 스튜디오',
      metaDescription: '생년월일시로 사주풀이, 내 이름 진단, 2027 운세, 궁합을 계산하는 무료 데모입니다. 100회까지 무료 · 로그인 없음 · 이 사이트에서 100회(K-Name Studio와 따로 셈). 입력한 내용은 계산을 위해 API로 전송되고 서버에 저장되지 않습니다.',
      langToggleAria: 'Switch to English',
      heroEyebrow: '전통 사주·성명학 참고 데모',
      heroTitle: '내 사주와 이름, 2027년의 흐름을 한자리에서',
      heroLead: '생년월일시와 이름을 입력하면 사주 4주부터 이름 진단, 2027 운세, 두 사람의 궁합까지 바로 계산합니다.',
      tabRead: '사주풀이', tabName: '내 이름 진단', tabFortune: '2027 운세', tabMatch: '궁합',
      readTitle: '사주풀이',
      readLead: '태어난 날짜와 시각으로 연·월·일·시 4주와 오행 분포, 십성, 강약, 공망·신살, 용신 후보를 살펴봅니다.',
      nameTitle: '내 이름 진단',
      nameLead: '지금 쓰고 있는 이름의 음령오행, 수리 4격, 한자 뜻, 발음과 사주 보완을 전통 성명학 기준으로 진단합니다.',
      fortuneTitle: '2027 운세',
      fortuneLead: '대상 연도의 세운과 월운, 대운 흐름, 재물·직장·건강·관계 네 분야를 전통 해석 규칙으로 살펴봅니다.',
      matchTitle: '궁합',
      matchLead: '두 사람의 일간·지지·오행·이름 조화를 합산해 관계 모드별 문구로 풀어 드립니다.',
      birthLabel: '생년월일', birthOptionalLabel: '생년월일 (선택, 사주 보완용)',
      timeOptionalLabel: '태어난 시각 (선택)',
      genderOptionalLabel: '성별 (선택)', genderDaewunLabel: '성별 (대운 계산용)',
      genderNone: '선택 안 함', genderFemale: '여성', genderMale: '남성',
      fullNameLabel: '한글 이름 (성 포함)', fullNamePlaceholder: '예: 김서연',
      hanjaOptionalLabel: '한자 이름 (선택)', hanjaPlaceholder: '예: 金瑞妍',
      nameOptionalLabel: '한글 이름 (선택)',
      nameBPlaceholder: '예: 이지훈', hanjaBPlaceholder: '예: 李智勳',
      birthDatePlaceholder: '예: 1990-05-17', birthTimePlaceholder: '예: 07:30',
      strokesLabel: '획수 기준', strokesWon: '원획', strokesFil: '필획',
      dialectLabel: '음령오행 표', dialectMainstream: '통용', dialectHaerye: '훈민정음 해례',
      pronunciationLabel: '발음 기준', pronunciationLink: '연음 적용', pronunciationSurface: '표기 그대로',
      targetYearLabel: '대상 연도',
      personALegend: '첫 번째 사람 (A)', personBLegend: '두 번째 사람 (B)',
      relationLabel: '관계 모드', relationLove: '연애·부부 궁합',
      relationBusiness: '비즈니스·동업 궁합', relationGeneral: '일반 궁합',
      readSubmit: '사주풀이 보기', nameSubmit: '이름 진단하기',
      fortuneSubmit: '운세 보기', matchSubmit: '궁합 보기',
      sampleButton: '샘플로 바로 보기',
      privacyNote: '계산을 위해 생년월일·시각·이름이 API로 전송되고 서버에 저장되지 않습니다. 이 브라우저에는 익명 ID만 보관합니다.',
      trialNotice: '안내 없이 바로 쓸 수 있습니다. 100회까지 무료 · 로그인 없음 · 이 사이트에서 100회(K-Name Studio와 따로 셈)',
      quotaRemaining: '남은 무료 체험 {n}회', quotaKeyRemaining: 'API 키 남은 횟수 {n}회',
      quotaUnknown: '남은 무료 체험 횟수를 확인하는 중입니다.',
      loading: '계산 중입니다…',
      claimTitle: '무료 체험 100회를 다 쓰셨습니다',
      claimLead: '이메일을 넣으면 무료 API 키(100회)를 발급해 드립니다. 이 키를 넣으면 계속 쓸 수 있습니다.',
      claimEmailLabel: '이메일', claimEmailPlaceholder: '예: user@example.com',
      apiKeyLabel: 'API 키 (이미 받았다면)', apiKeyPlaceholder: 'ck_free_...',
      claimSubmit: '무료 API 키 발급받기', apiKeyApply: '이 키로 계속 쓰기',
      claimKeyOnce: '이 키는 다시 보이지 않습니다. 지금 복사해 안전하게 보관해 주세요.',
      claimCopy: '키 복사', claimCopied: '키를 복사했습니다.',
      claimCopyFailed: '자동 복사가 안 됐습니다. 키를 직접 선택해 복사해 주세요.',
      keyApplied: 'API 키를 적용했습니다. 이제 계속 쓸 수 있습니다.',
      errRateLimited: '요청이 너무 잦아요. 잠시 후 다시 시도해 주세요.',
      errQuotaExceeded: '무료 체험 100회를 다 쓰셨습니다. 이메일을 넣으면 무료 API 키(100회)를 발급해 드립니다.',
      errNetwork: '계산 서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.',
      errInvalidEmail: '이메일 주소를 확인해 주세요.',
      errInvalidKey: 'API 키를 확인해 주세요.',
      errTrialNotExhausted: '아직 무료 체험 횟수가 남아 있습니다.',
      footerDisclaimer: '이 도구는 전통 사주·성명학 요소를 문화적으로 안내하는 참고 도구입니다. 전문적인 작명·개명·의료·투자·법률 조언이 아닙니다. 해석은 유파에 따라 다릅니다.',
      footerKNameLead: '새 이름을 짓고 싶다면',
      /* errors */
      errBirthRequired: '생년월일을 입력해 주세요.',
      errBirthARequired: '첫 번째 사람(A)의 생년월일을 입력해 주세요.',
      errBirthBRequired: '두 번째 사람(B)의 생년월일을 입력해 주세요.',
      errNameRequired: '이름을 입력해 주세요.',
      errDateFormat: '날짜는 YYYY-MM-DD 형식으로 입력해 주세요.',
      errDateInvalid: '존재하지 않는 날짜입니다. 날짜를 확인해 주세요.',
      errTimeFormat: '시각은 HH:MM 형식으로 입력해 주세요.',
      errTimeWithoutBirth: '시각만으로는 계산할 수 없습니다. 생년월일을 함께 입력해 주세요.',
      errNameHangul: '한글 이름만 입력해 주세요.',
      errNameShort: '이름은 성을 포함해 두 글자 이상 입력해 주세요.',
      errHanjaLength: '한자 길이가 이름과 같아야 합니다.',
      errHanjaInvalid: '한자 입력칸에는 한자만 입력해 주세요.',
      errHanjaWithoutName: '한자만으로는 진단할 수 없습니다. 한글 이름을 함께 입력해 주세요.',
      errYear: '대상 연도는 1900부터 2100 사이의 숫자로 입력해 주세요.',
      errEngine: '계산 서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.',
      errGeneric: '입력값을 확인해 주세요.',
      err_BAD_DATE: '날짜는 YYYY-MM-DD 형식으로 입력해 주세요.',
      err_BAD_TIME: '시각은 HH:MM 형식으로 입력해 주세요.',
      err_BAD_NAME: '한글 이름만 입력해 주세요.',
      err_BAD_HANJA: '한자 길이가 이름과 같아야 합니다.',
      err_BAD_RELATION: '관계 모드를 확인해 주세요.',
      err_MISSING_BIRTH: '생년월일을 입력해 주세요.',
      err_INVALID_EMAIL: '이메일 주소를 확인해 주세요.',
      err_INVALID_KEY: 'API 키를 확인해 주세요.',
      err_KEY_INACTIVE: 'API 키를 확인해 주세요.',
      err_KEY_EXPIRED: 'API 키를 확인해 주세요.',
      err_TRIAL_NOT_EXHAUSTED: '아직 무료 체험 횟수가 남아 있습니다.',
      /* common result labels */
      none: '없음', excluded: '제외(재정규화)', notApplicable: '해당 없음',
      disclaimerHead: '안내', basis: '근거', note: '참고',
      pillarNatal: '원국', dayMaster: '일간', tenGod: '십성',
      /* easy summary */
      summaryTitle: '한눈에 보는 쉬운 요약', summaryHint: '전문 용어 없이 먼저 핵심만 읽어 보세요.',
      summaryTemperament: '타고난 기질', summaryBalance: '오행 균형',
      summaryStrength: '일간 강약', summaryYongsin: '채우면 좋은 기운',
      summaryScore: '총점', summaryScoreSuffix: '등급이에요.', gradeWord: '등급',
      summaryStrengths: '강점', summaryImprove: '보완 포인트',
      summaryNoWeak: '크게 약한 요소는 없어요.',
      summarySajuNA: '생년월일을 입력하면 사주 보완 점수까지 함께 나와요.',
      summaryMissedSuffix: '오행은 이름이 채우지 못했어요.',
      summaryFlow: '전반 흐름', summaryAreas: '좋은 분야·주의 분야', summaryDaewun: '대운 흐름',
      summaryDaewunNA: '성별을 입력하면 10년마다 바뀌는 큰 흐름(대운)도 함께 볼 수 있어요.',
      summaryDaewunSee: '아래 대운 표에서 10년 흐름을 확인해 보세요.',
      summaryNoRelations: '원국과 두드러지게 합·충하는 관계는 없어요.',
      summarySinsalPrefix: '신살로는',
      summaryCautionTip: '주의 분야는 무리하지 말고 충분히 쉬어 가는 게 좋아요.',
      summaryMatchScore: '궁합 점수', summaryGoodFit: '잘 맞는 이유', summaryTune: '조율 포인트',
      summaryNoClash: '크게 부딪히는 요소는 없어요. 잘 맞는 부분은 살리고 서로 다른 생활 리듬은 대화로 조율해 보세요.',
      summaryClashTip: '감정이 올라오면 잠시 쉬고 차분히 대화로 풀어 보세요.',
      summaryNamesNA: '두 사람 이름이 모두 입력되지 않아 이름 조화는 빼고 계산했어요.',
      summaryBalanceTip: '이 기운을 곁들이면 균형이 좋아져요:',
      summaryReduceTip: '이 기운을 덜어내면 균형이 좋아져요:',
      summaryEven: '다섯 오행이 비교적 고르게 있어요.',
      summaryReduce: '덜어낼 기운', summaryNone: '두드러진 후보가 없어요.',
      /* section hints & term help */
      secFourPillars: '태어난 해·달·날·시각을 두 글자씩 나타낸 4개의 뼈대예요. 일주(태어난 날 · 나)가 바로 나 자신을 뜻해요.',
      secElements: '木·火·土·金·水 다섯 기운이 사주에서 차지하는 비율이에요. 부족한 기운은 채우고 과다한 기운은 덜어내면 균형이 좋아져요.',
      secTenGods: '십성은 일간(나)을 기준으로 다른 기운이 나에게 어떤 역할을 하는지 열 가지 이름으로 나눈 거예요.',
      tenGodsLegend: '십성 10가지 뜻',
      secStrength: '일간(나)의 힘이 사주 안에서 강한지 약한지 보는 지표예요. 신강은 스스로 밀고 나가는 힘이 강한 편, 중화는 균형 잡힌 상태, 신약은 주변의 도움과 지지가 있을 때 힘이 잘 나는 편이에요.',
      strengthBasis: '강약 점수 계산 근거 펼쳐 보기',
      secGongmang: '공망은 사주에서 비어 있는 기운으로 보는 글자예요. 그 자리의 기운이 기대만큼 채워지지 않는다고 해석해요.',
      secSinsal: '신살은 특별한 별 이름이에요. 예: 역마(이동·활동), 도화(매력·인기), 화개(예술·학문), 천을귀인(도와주는 귀인).',
      secYongsin: '용신은 사주에 가장 필요한 기운, 희신은 용신을 도와주는 기운이에요. 기신은 반대로 덜어내면 좋은 기운이에요.',
      moreSee: '펼쳐 보기',
      hiddenStemsOpen: '지장간 표 펼쳐 보기',
      secDaewun: '대운은 10년마다 바뀌는 큰 흐름이에요.',
      secSewun: '세운은 대상 연도 한 해의 흐름이에요.',
      secMonthly: '월운은 한 해를 절기 기준으로 달별로 나눈 흐름이에요.',
      secNameBreakdown: '사주 보완·음령오행·수리·한자 뜻·발음 다섯 요소를 각각 점수로 환산했어요.',
      secSound: '이름 글자의 첫소리(초성)를 오행으로 바꿔 서로 잘 이어지는지 보는 표예요.',
      secSuri: '이름 획수로 원·형·이·정 네 격의 수리를 구해 길흉을 보는 전통 방식이에요.',
      secSajuMatch: '이름의 초성(음령오행)과 한자 자원오행이 사주에서 부족한 오행을 채워 주는지 봐요.',
      secMeaning: '한자 각각의 뜻(훈)과 자원오행이 확인됐는지 보여 줘요.',
      secFluency: '이름을 소리 내어 읽을 때 부드러운지 보는 점수예요.',
      secMatchBreakdown: '일간·지지 관계·오행 보완·이름 조화 네 요소를 각각 점수로 환산했어요.',
      secDayMasterCard: '두 사람의 일간(타고난 기질)이 서로 어떤 관계인지 봐요. 합이면 잘 맞고 충이면 부딪치기 쉬워요.',
      secBranches: '일지(배우자궁)·월지·연지가 합(육합·삼합)인지 충·형·해인지 봐요. 합이면 서로 잘 맞는다고 해석해요.',
      secElementsMatch: '한 사람에게 부족한 오행을 상대가 채워 주는지, 과다한 오행이 겹치는지 봐요.',
      secNamesMatch: '두 사람 이름의 초성과 한자 자원오행이 서로 잘 어울리는지 봐요.',
      yang: '양간', yin: '음간',
      season: '태어난 계절', monthBranch: '월지', solarTerm: '절입',
      fourPillars: '사주 4주', noHourPillar: '시주 없음 — 출생 시각 미상',
      dayMasterTemperament: '일간 기질', symbol: '상징',
      elementsTitle: '오행 분포', deficient: '부족한 오행', excess: '과다한 오행',
      primaryDeficient: '가장 부족한 오행', noExcess: '과다한 오행 없음',
      tenGodsTitle: '십성', tenGodsByPillar: '뼈대별 십성', tenGodsWeighted: '가중 십성 합계',
      tenGodsWeightedOpen: '가중 십성 합계 펼쳐 보기',
      stemTenGod: '천간 십성', hiddenTenGods: '지장간 십성',
      strengthTitle: '일간 강약', strengthScore: '강약 점수', confidence: '신뢰도',
      confHigh: '높음 (high)', confMedium: '보통 (medium)', confLow: '낮음 (low)',
      strengthWeak: '신약', strengthBalanced: '중화', strengthStrong: '신강',
      ratioPercent: '같은 오행+생하는 오행 비율',
      gongmangTitle: '공망', gongmangDay: '일주 기준 공망', gongmangYear: '연주 기준 공망',
      hitPillars: '걸린 뼈대', noHit: '걸린 뼈대 없음',
      sinsalTitle: '신살', noSinsal: '해당하는 신살이 없습니다.',
      yongsinCandidate: '용신 후보', heesinCandidate: '희신 후보',
      noGisin: '따로 없음',
      hiddenStemWeight: '가중치',
      birthInfoTitle: '출생 정보·계산 기준', sajuYear: '사주년', utcOffset: '적용 표준시',
      timeIncluded: '출생 시각 반영', yes: '예', no: '아니오',
      boundaryWarn: '절입 경계와 가까운 출생입니다. 시각에 따라 월주·연주가 달라질 수 있어 해석에 주의가 필요합니다.',
      /* name */
      nameScoreHead: '이름 진단 결과', breakdownTitle: '5요소 점수',
      factorSaju: '사주 보완', factorSound: '음령오행', factorSuri: '원형이정 수리',
      factorMeaning: '한자 뜻·자원오행', factorFluency: '발음 용이성',
      surnameTitle: '성씨', surnameHanja: '성씨 한자', hanjaUnconfirmed: '한자 미확정',
      hanjaCandidates: '한자 후보', surnameCho: '성씨 초성', surnameStrokes: '성씨 획수',
      surnameElement: '성씨 자원오행', surnameSoundElement: '성씨 음령오행',
      statusSpecified: '입력한 한자 사용', statusResolved: '후보가 하나라 확정',
      statusAmbiguous: '한자 미확정 — 후보가 여럿', statusUnknown: '성씨 표에 없음',
      soundTitle: '음령오행 사슬', soundAverage: '쌍 평균', fraction: '환산 비율',
      suriTitle: '원형이정 수리 4격', suriBasis: '획수 기준',
      otherBasis: '다른 획수 기준', disputedBadge: 'disputed (갈리는 수)',
      sajuMatchTitle: '사주 보완', coveredBySound: '초성으로 보완', coveredByElement: '자원오행으로 보완',
      missed: '채우지 못한 부족 오행', rawScore: '원점수',
      sajuMatchNA: '생년월일 미입력 — 사주 보완 제외(재정규화)',
      meaningTitle: '한자 뜻·자원오행', meaningFilled: '훈·뜻 확인',
      elementsKnown: '자원오행 확인', elementsUnknown: '자원오행 미상', unknownElement: '미상',
      fluencyTitle: '발음 용이성', fluencySmooth: '발음이 부드러워 걸림이 없습니다.',
      charsTitle: '한자 풀이', charCol: '한자', readingCol: '음', hunCol: '훈·뜻',
      strokesCol: '획수 (필획/원획)', elementCol: '자원오행', poolCol: '인명용 한자 풀',
      inPool: '풀 안', outOfPool: '풀 밖',
      strengthsTitle: '강점', issuesTitle: '주의할 점', improvementsTitle: '참고 포인트',
      warningsTitle: '알림', cautionsTitle: '주의할 점', adviceTitle: '조언',
      noRename: '이 진단은 이미 쓰고 있는 이름의 해석 참고이며 개명을 권하지 않습니다.',
      knameCta: 'K-Name Studio에서 새 이름 짓기',
      /* fortune */
      fortuneHeadSuffix: '년 운세', yearPillar: '세운 간지',
      daewunDirection: '방향', daewunSu: '대운수',
      daewunCurrent: '현재 대운', daewunAge: '시작 나이', daewunPeriod: '기간',
      daewunNoGender: '성별을 입력하면 대운을 계산합니다. 성별 미입력 시 대운은 제외됩니다.',
      sewunSummary: '세운 요약', natalRelations: '원국과의 관계',
      sewunSinsal: '세운 신살', noRelations: '두드러진 관계가 없습니다.',
      monthUnit: '월', monthlyRelation: '원국 관계 요약',
      domainsTitle: '분야별 해석', domainWealth: '재물', domainCareer: '직장·사업',
      domainHealth: '건강', domainRelationships: '관계',
      levelUp: '상승', levelStable: '안정', levelCaution: '주의', levelChange: '변화',
      domainScore: '규칙 점수', notesTitle: '참고 사항',
      /* match */
      matchScoreHead: '궁합 결과', gradeKey: '등급 키', matchBreakdownTitle: '4요소 점수',
      factorDayMaster: '일간', factorBranches: '지지 관계',
      factorElements: '오행 상호 보완', factorNames: '이름 조화',
      dayMasterCardTitle: '일간 카드', relationWord: '관계',
      branchesTitle: '지지 관계', groupRelations: '삼합·방합 그룹', pairScore: '쌍 점수', weight: '가중치',
      elementsMatchTitle: '오행 상호 보완',
      aFilledByB: 'A의 부족 오행을 B가 채움', bFilledByA: 'B의 부족 오행을 A가 채움',
      excessConflict: '과다 오행 충돌', noFilled: '채워 주는 부족 오행 없음', noConflict: '충돌 없음',
      namesMatchTitle: '이름 조화', namesNA: '두 사람 이름이 모두 입력되지 않아 이름 조화를 제외(재정규화)했습니다. (not_applicable)',
      pairCount: '비교한 쌍', countsForward: '순방향 상생', countsReverse: '역방향 상생',
      countsSame: '같은 오행', countsControl: '상극', average: '평균',
      personA: 'A', personB: 'B'
    },
    en: {
      brandSub: 'Saju · Name · Fortune · Compatibility Studio',
      metaDescription: 'Calculate your saju reading, name diagnosis, 2027 fortune, and compatibility — free for 100 uses, no login, counted separately from K-Name Studio. Your input is sent to the API for calculation and is not stored on the server.',
      langToggleAria: 'Switch to Korean',
      heroEyebrow: 'Traditional saju & name-study reference demo',
      heroTitle: 'Your saju, your name, and the flow of 2027 in one place',
      heroLead: 'Enter a birth date and name to calculate the four pillars, a name diagnosis, the 2027 fortune, and compatibility.',
      tabRead: 'Saju Reading', tabName: 'Name Diagnosis', tabFortune: '2027 Fortune', tabMatch: 'Compatibility',
      readTitle: 'Saju Reading',
      readLead: 'See the four pillars (year, month, day, hour), five-element balance, ten gods, day-master strength, gongmang, sinsal, and yongsin candidates.',
      nameTitle: 'Name Diagnosis',
      nameLead: 'Diagnose the name you already use: sound elements, the four numerology grids, hanja meanings, pronunciation, and saju balance.',
      fortuneTitle: '2027 Fortune',
      fortuneLead: 'Look at the target year, monthly flow, ten-year daewun periods, and four life domains through traditional interpretation rules.',
      matchTitle: 'Compatibility',
      matchLead: 'Combine day masters, branches, five elements, and name harmony, explained in the tone of the relationship mode you choose.',
      birthLabel: 'Birth date', birthOptionalLabel: 'Birth date (optional, for saju balance)',
      timeOptionalLabel: 'Birth time (optional)',
      genderOptionalLabel: 'Gender (optional)', genderDaewunLabel: 'Gender (for daewun)',
      genderNone: 'Not specified', genderFemale: 'Female', genderMale: 'Male',
      fullNameLabel: 'Korean name (including surname)', fullNamePlaceholder: 'e.g. 김서연',
      hanjaOptionalLabel: 'Hanja name (optional)', hanjaPlaceholder: 'e.g. 金瑞妍',
      nameOptionalLabel: 'Korean name (optional)',
      nameBPlaceholder: 'e.g. 이지훈', hanjaBPlaceholder: 'e.g. 李智勳',
      birthDatePlaceholder: 'YYYY-MM-DD', birthTimePlaceholder: 'HH:MM',
      strokesLabel: 'Stroke basis', strokesWon: 'Original strokes (won)', strokesFil: 'Written strokes (fil)',
      dialectLabel: 'Sound-element table', dialectMainstream: 'Mainstream', dialectHaerye: 'Hunminjeongeum Haerye',
      pronunciationLabel: 'Pronunciation basis', pronunciationLink: 'With linking', pronunciationSurface: 'As written',
      targetYearLabel: 'Target year',
      personALegend: 'First person (A)', personBLegend: 'Second person (B)',
      relationLabel: 'Relationship mode', relationLove: 'Love / married compatibility',
      relationBusiness: 'Business / partnership compatibility', relationGeneral: 'General compatibility',
      readSubmit: 'Read my saju', nameSubmit: 'Diagnose name',
      fortuneSubmit: 'See fortune', matchSubmit: 'Check compatibility',
      sampleButton: 'Try the sample',
      privacyNote: 'Your birth date, time, and name are sent to the API for calculation and are not stored on the server. Only an anonymous ID is kept in this browser.',
      trialNotice: 'Start right away — free for 100 uses · no login · 100 uses on this site (counted separately from K-Name Studio)',
      quotaRemaining: '{n} free uses left', quotaKeyRemaining: '{n} API-key uses left',
      quotaUnknown: 'Checking your remaining free uses…',
      loading: 'Calculating…',
      claimTitle: 'You have used all 100 free uses',
      claimLead: 'Enter your email to get a free API key (100 uses). Enter that key to keep going.',
      claimEmailLabel: 'Email', claimEmailPlaceholder: 'e.g. user@example.com',
      apiKeyLabel: 'API key (if you already have one)', apiKeyPlaceholder: 'ck_free_...',
      claimSubmit: 'Get my free API key', apiKeyApply: 'Continue with this key',
      claimKeyOnce: 'This key will not be shown again. Copy it now and keep it safe.',
      claimCopy: 'Copy key', claimCopied: 'Key copied.',
      claimCopyFailed: 'Copy failed. Please select the key and copy it manually.',
      keyApplied: 'API key applied. You can keep going now.',
      errRateLimited: 'Too many requests. Please try again in a moment.',
      errQuotaExceeded: 'You have used all 100 free uses. Enter your email to get a free API key (100 uses).',
      errNetwork: 'Could not reach the calculation server. Please try again in a moment.',
      errInvalidEmail: 'Please check your email address.',
      errInvalidKey: 'Please check your API key.',
      errTrialNotExhausted: 'You still have free uses left.',
      footerDisclaimer: 'This tool is a cultural reference to traditional saju and name-study elements. It is not professional naming, medical, investment, or legal advice. Interpretations differ by school.',
      footerKNameLead: 'Looking for a new name?',
      errBirthRequired: 'Please enter your birth date.',
      errBirthARequired: 'Please enter the birth date of person A.',
      errBirthBRequired: 'Please enter the birth date of person B.',
      errNameRequired: 'Please enter a name.',
      errDateFormat: 'Please enter a valid date (YYYY-MM-DD).',
      errDateInvalid: 'That date does not exist. Please check the date.',
      errTimeFormat: 'Please enter a valid time (HH:MM).',
      errTimeWithoutBirth: 'A time alone is not enough. Please also enter the birth date.',
      errNameHangul: 'Please enter a Korean (Hangul) name only.',
      errNameShort: 'Please enter at least two syllables, including the surname.',
      errHanjaLength: 'The hanja must have the same length as the name.',
      errHanjaInvalid: 'Please enter hanja characters only in the hanja field.',
      errHanjaWithoutName: 'Hanja alone is not enough. Please also enter the Korean name.',
      errYear: 'Please enter a target year between 1900 and 2100.',
      errEngine: 'Could not reach the calculation server. Please try again in a moment.',
      errGeneric: 'Please check your input.',
      err_BAD_DATE: 'Please enter a valid date (YYYY-MM-DD).',
      err_BAD_TIME: 'Please enter a valid time (HH:MM).',
      err_BAD_NAME: 'Please enter a Korean (Hangul) name only.',
      err_BAD_HANJA: 'The hanja must have the same length as the name.',
      err_BAD_RELATION: 'Please check the relationship mode.',
      err_MISSING_BIRTH: 'Please enter your birth date.',
      err_INVALID_EMAIL: 'Please check your email address.',
      err_INVALID_KEY: 'Please check your API key.',
      err_KEY_INACTIVE: 'Please check your API key.',
      err_KEY_EXPIRED: 'Please check your API key.',
      err_TRIAL_NOT_EXHAUSTED: 'You still have free uses left.',
      none: 'None', excluded: 'Excluded (renormalized)', notApplicable: 'Not applicable',
      disclaimerHead: 'Please note', basis: 'Basis', note: 'Note',
      pillarYear: 'Year pillar (birth year)', pillarMonth: 'Month pillar (birth month)', pillarDay: 'Day pillar (birth day · you)', pillarHour: 'Hour pillar (birth hour)',
      pillarNatal: 'Natal chart', dayMaster: 'Day master', tenGod: 'Ten god',
      /* easy summary */
      summaryTitle: 'At-a-glance summary', summaryHint: 'The key points first, in plain words — no jargon.',
      summaryTemperament: 'Innate temperament', summaryBalance: 'Element balance',
      summaryStrength: 'Day-master strength', summaryYongsin: 'Elements to add',
      summaryScore: 'Overall score', summaryScoreSuffix: 'grade.', gradeWord: 'Grade',
      summaryStrengths: 'Strengths', summaryImprove: 'To improve',
      summaryNoWeak: 'No major weak spot.',
      summarySajuNA: 'Add a birth date to include the saju-balance score.',
      summaryMissedSuffix: 'is not covered by the name.',
      summaryFlow: 'Overall flow', summaryAreas: 'Favorable & watch areas', summaryDaewun: 'Ten-year flow',
      summaryDaewunNA: 'Enter a gender to see the ten-year flow (daewun) as well.',
      summaryDaewunSee: 'See the daewun table below for the ten-year flow.',
      summaryNoRelations: 'No notable combinations or clashes with your natal chart.',
      summarySinsalPrefix: 'Year stars:',
      summaryCautionTip: 'Take it easy in the watch area and get enough rest.',
      summaryMatchScore: 'Compatibility score', summaryGoodFit: 'Why you fit', summaryTune: 'To harmonize',
      summaryNoClash: 'No major clashes. Keep what works well and talk through differences in daily rhythm.',
      summaryClashTip: 'When feelings rise, take a pause and talk it through calmly.',
      summaryNamesNA: 'No names were entered, so name harmony was left out of the score.',
      summaryBalanceTip: 'Adding this brings better balance:',
      summaryReduceTip: 'Easing this brings better balance:',
      summaryEven: 'The five elements are fairly even.',
      summaryReduce: 'Element to reduce', summaryNone: 'No clear candidate.',
      /* section hints & term help */
      secFourPillars: 'Four pillars — two characters each for your birth year, month, day, and hour. The day pillar (birth day · you) represents you.',
      secElements: 'How much of each of the five elements (Wood, Fire, Earth, Metal, Water) your chart holds. Adding what is low and easing what is high brings balance.',
      secTenGods: 'The ten gods name the role each element plays relative to your day master (you).',
      tenGodsLegend: 'The ten gods in plain words',
      secStrength: 'How much strength your day master has in the chart. Strong means you push forward on your own; balanced means an even footing; weak means you shine with support and backing around you.',
      strengthBasis: 'How the strength score is built',
      secGongmang: 'Gongmang are “empty” branches — places where the energy there is read as not fully filled in.',
      secSinsal: 'Sinsal are named “stars” that flag traits or tendencies. E.g. Yeokma (movement, activity), Dohwa (charm, popularity), Hwagae (art, learning), Cheoneul-gwigin (a helpful benefactor).',
      secYongsin: 'Yongsin is the element your chart needs most, and heesin supports it. Gisin is the element it is better to reduce.',
      moreSee: 'show',
      hiddenStemsOpen: 'Show the hidden-stems table',
      secDaewun: 'Daewun is the ten-year flow that changes every decade.',
      secSewun: 'Sewun is the flow of the target year.',
      secMonthly: 'Monthly flow splits the year into months by solar terms.',
      secNameBreakdown: 'Five factors — saju balance, sound elements, numerology, hanja meaning, and fluency — are each scored out of their maximum.',
      secSound: 'Converts the first sound (initial consonant) of each syllable into an element and shows how smoothly they connect.',
      secSuri: 'The traditional stroke-count numerology, read through the four grids won, hyeong, i, and jeong.',
      secSajuMatch: 'Checks whether your name’s initials and hanja elements fill the elements your chart lacks.',
      secMeaning: 'Shows whether each hanja’s meaning and element are confirmed.',
      secFluency: 'Scores how smoothly the name is pronounced aloud.',
      secMatchBreakdown: 'Day masters, branch relations, element complement, and name harmony are each scored.',
      secDayMasterCard: 'Shows how the two day masters (innate temperaments) relate. Combination fits well; clash meets more friction.',
      secBranches: 'Checks whether the day branch (spouse palace), month branch, and year branch form harmony (six-harmony, triple) or clash (clash, punishment, harm). Harmony reads as a good match.',
      secElementsMatch: 'Checks whether one person fills the elements the other lacks, or whether excess elements pile up.',
      secNamesMatch: 'Checks whether the initials and hanja elements of both names fit well together.',
      yang: 'Yang stem', yin: 'Yin stem',
      season: 'Birth season', monthBranch: 'Month branch', solarTerm: 'Solar term',
      fourPillars: 'Four pillars', noHourPillar: 'No hour pillar — birth time unknown',
      dayMasterTemperament: 'Day-master temperament', symbol: 'Symbol',
      elementsTitle: 'Five-element balance', deficient: 'Deficient elements', excess: 'Excess elements',
      primaryDeficient: 'Most deficient element', noExcess: 'No excess element',
      tenGodsTitle: 'Ten gods', tenGodsByPillar: 'Ten gods by pillar', tenGodsWeighted: 'Weighted ten-god totals',
      tenGodsWeightedOpen: 'Show weighted ten-god totals',
      stemTenGod: 'Stem ten god', hiddenTenGods: 'Hidden-stem ten gods',
      strengthTitle: 'Day-master strength', strengthScore: 'Strength score', confidence: 'Confidence',
      confHigh: 'High', confMedium: 'Medium', confLow: 'Low',
      strengthWeak: 'Weak', strengthBalanced: 'Balanced', strengthStrong: 'Strong',
      ratioPercent: 'Same + generating element ratio',
      gongmangTitle: 'Gongmang (void branches)', gongmangDay: 'Gongmang by day pillar', gongmangYear: 'Gongmang by year pillar',
      hitPillars: 'Pillars hit', noHit: 'No pillar hit',
      sinsalTitle: 'Sinsal (special stars)', noSinsal: 'No matching sinsal.',
      yongsinTitle: 'Yongsin / heesin (elements to add)', yongsinCandidate: 'Yongsin candidate', heesinCandidate: 'Heesin candidate',
      gisin: 'Gisin (element to reduce)', noGisin: 'None',
      hiddenStemsTitle: 'Hidden stems (energy inside the branches)', hiddenStemWeight: 'weight',
      birthInfoTitle: 'Birth info & calculation basis', sajuYear: 'Saju year', utcOffset: 'Applied time standard',
      timeIncluded: 'Birth time included', yes: 'Yes', no: 'No',
      boundaryWarn: 'This birth is close to a solar-term boundary. The month or year pillar may change with the exact time, so interpret with care.',
      nameScoreHead: 'Name diagnosis', breakdownTitle: 'Five-factor score',
      factorSaju: 'Saju balance', factorSound: 'Sound elements', factorSuri: 'Numerology grids',
      factorMeaning: 'Hanja meaning & element', factorFluency: 'Pronunciation fluency',
      surnameTitle: 'Surname', surnameHanja: 'Surname hanja', hanjaUnconfirmed: 'Hanja unconfirmed',
      hanjaCandidates: 'Hanja candidates', surnameCho: 'Surname initial', surnameStrokes: 'Surname strokes',
      surnameElement: 'Surname element', surnameSoundElement: 'Surname sound element',
      statusSpecified: 'Using the hanja you entered', statusResolved: 'Confirmed — single candidate',
      statusAmbiguous: 'Hanja unconfirmed — several candidates', statusUnknown: 'Not in the surname table',
      soundTitle: 'Sound-element chain', soundAverage: 'Pair average', fraction: 'Converted ratio',
      suriTitle: 'Four numerology grids', suriBasis: 'Stroke basis',
      otherBasis: 'Other stroke basis', disputedBadge: 'disputed',
      sajuMatchTitle: 'Saju balance', coveredBySound: 'Covered by initials', coveredByElement: 'Covered by hanja elements',
      missed: 'Deficient elements not covered', rawScore: 'Raw score',
      sajuMatchNA: 'No birth date — saju balance excluded (renormalized)',
      meaningTitle: 'Hanja meaning & element', meaningFilled: 'Meanings confirmed',
      elementsKnown: 'Elements known', elementsUnknown: 'Elements unknown', unknownElement: 'unknown',
      fluencyTitle: 'Pronunciation fluency', fluencySmooth: 'The pronunciation flows smoothly.',
      charsTitle: 'Hanja breakdown', charCol: 'Hanja', readingCol: 'Reading', hunCol: 'Meaning',
      strokesCol: 'Strokes (written/original)', elementCol: 'Element', poolCol: 'Name-hanja pool',
      inPool: 'In pool', outOfPool: 'Outside pool',
      strengthsTitle: 'Strengths', issuesTitle: 'Points to note', improvementsTitle: 'Reference points',
      warningsTitle: 'Notices', cautionsTitle: 'Points to note', adviceTitle: 'Advice',
      noRename: 'This diagnosis is a reference for a name already in use and does not recommend renaming.',
      knameCta: 'Create a new name at K-Name Studio',
      fortuneHeadSuffix: ' fortune', yearPillar: 'Year pillar',
      daewunTitle: 'Daewun (10-year flow)', daewunDirection: 'Direction', daewunSu: 'Daewun number',
      daewunCurrent: 'Current period', daewunAge: 'Starting age', daewunPeriod: 'Period',
      daewunNoGender: 'Enter a gender to calculate daewun. Without it, daewun is excluded.',
      sewunTitle: "Sewun (this year's flow)", sewunSummary: 'Year summary', natalRelations: 'Relations to the natal chart',
      sewunSinsal: 'Year sinsal', noRelations: 'No prominent relations.',
      monthlyTitle: 'Monthly flow (month by month)', monthUnit: '', monthlyRelation: 'Natal relations',
      domainsTitle: 'Life domains', domainWealth: 'Wealth', domainCareer: 'Career & business',
      domainHealth: 'Health', domainRelationships: 'Relationships',
      levelUp: 'Rising', levelStable: 'Stable', levelCaution: 'Caution', levelChange: 'Change',
      domainScore: 'Rule score', notesTitle: 'Notes',
      matchScoreHead: 'Compatibility result', gradeKey: 'Grade key', matchBreakdownTitle: 'Four-factor score',
      factorDayMaster: 'Day masters', factorBranches: 'Branch relations',
      factorElements: 'Element complement', factorNames: 'Name harmony',
      dayMasterCardTitle: 'Day-master card', relationWord: 'Relation',
      branchesTitle: 'Branch relations', groupRelations: 'Triple / directional groups', pairScore: 'Pair score', weight: 'weight',
      elementsMatchTitle: 'Element complement',
      aFilledByB: "B fills A's deficient elements", bFilledByA: "A fills B's deficient elements",
      excessConflict: 'Excess-element conflict', noFilled: 'No deficient element filled', noConflict: 'No conflict',
      namesMatchTitle: 'Name harmony', namesNA: 'Both names are needed, so name harmony was excluded (renormalized). (not_applicable)',
      pairCount: 'Pairs compared', countsForward: 'Generating (forward)', countsReverse: 'Generating (reverse)',
      countsSame: 'Same element', countsControl: 'Controlling', average: 'Average',
      personA: 'A', personB: 'B'
    }
  };

  var ELEMENTS = ['wood', 'fire', 'earth', 'metal', 'water'];
  var ELEMENT_HANJA = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
  var ELEMENT_KO = { wood: '목', fire: '화', earth: '토', metal: '금', water: '수' };
  var ELEMENT_EN = { wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water' };
  var GAN_ELEMENT = { '甲': 'wood', '乙': 'wood', '丙': 'fire', '丁': 'fire', '戊': 'earth', '己': 'earth', '庚': 'metal', '辛': 'metal', '壬': 'water', '癸': 'water' };
  var JI_ELEMENT = { '子': 'water', '丑': 'earth', '寅': 'wood', '卯': 'wood', '辰': 'earth', '巳': 'fire', '午': 'fire', '未': 'earth', '申': 'metal', '酉': 'metal', '戌': 'earth', '亥': 'water' };
  var GAN_SYMBOL = {
    '甲': { ko: '큰 나무', en: 'a tall tree' }, '乙': { ko: '풀과 덩굴', en: 'grass and vines' },
    '丙': { ko: '태양', en: 'the sun' }, '丁': { ko: '촛불과 등불', en: 'a candle flame' },
    '戊': { ko: '큰 산과 대지', en: 'a great mountain' }, '己': { ko: '논밭과 정원의 흙', en: 'garden soil' },
    '庚': { ko: '바위와 큰 쇠', en: 'rock and raw metal' }, '辛': { ko: '보석과 날카로운 칼', en: 'a jewel or sharp blade' },
    '壬': { ko: '바다와 큰 강', en: 'the sea and great rivers' }, '癸': { ko: '비와 이슬', en: 'rain and dew' }
  };
  var SEASON_BY_BRANCH = {
    '寅': 'spring', '卯': 'spring', '辰': 'spring', '巳': 'summer', '午': 'summer', '未': 'summer',
    '申': 'autumn', '酉': 'autumn', '戌': 'autumn', '亥': 'winter', '子': 'winter', '丑': 'winter'
  };
  var SEASON_LABEL = {
    spring: { ko: '봄', en: 'Spring' }, summer: { ko: '여름', en: 'Summer' },
    autumn: { ko: '가을', en: 'Autumn' }, winter: { ko: '겨울', en: 'Winter' }
  };
  var GRADE_EN = { '매우 조화': 'Top', '양호': 'Good', '보완 여지': 'Needs balance', '상충 요소 있음': 'Conflicts' };
  var LEVEL_EN = { '상승': 'levelUp', '안정': 'levelStable', '주의': 'levelCaution', '변화': 'levelChange' };
  var PILLAR_KEYS = ['year', 'month', 'day', 'hour'];

  /* Easy-language lookups for the plain summary and term explanations */
  var DAY_MASTER_EASY = {
    '甲': { ko: '큰 나무처럼 곧고 위로 뻗으려는 기질', en: 'like a tall tree — upright and always growing upward' },
    '乙': { ko: '풀과 덩굴처럼 부드럽고 유연하게 적응하는 기질', en: 'like grass and vines — soft, flexible and adaptable' },
    '丙': { ko: '태양처럼 밝고 활기찬 기질', en: 'like the sun — bright, warm and full of energy' },
    '丁': { ko: '촛불·등불처럼 따뜻하고 섬세한 기질', en: 'like a candle flame — warm, gentle and attentive' },
    '戊': { ko: '큰 산·대지처럼 든든하고 믿음직한 기질', en: 'like a great mountain — steady and dependable' },
    '己': { ko: '논밭·정원의 흙처럼 잘 품고 실용적인 기질', en: 'like garden soil — nurturing and practical' },
    '庚': { ko: '바위·큰 쇠처럼 단단하고 결단력 있는 기질', en: 'like rock and raw metal — firm and decisive' },
    '辛': { ko: '보석·날카로운 칼처럼 섬세하고 예리한 기질', en: 'like a jewel or sharp blade — delicate and precise' },
    '壬': { ko: '큰 바다·강물처럼 넓고 유연하게 흐르는 기질', en: 'like the sea and great rivers — broad and freely flowing' },
    '癸': { ko: '비·이슬처럼 촉촉하고 섬세하게 스며드는 기질', en: 'like rain and dew — gentle, delicate and quietly pervasive' }
  };
  var ELEMENT_TIP = {
    wood: { ko: '나무·풀 같은 초록색, 아침 산책·성장 활동', en: 'green like trees and grass, morning walks and growing activities' },
    fire: { ko: '불·빛 같은 붉은색, 햇볕 쬐기와 밝은 활동', en: 'red like fire and light, sunlight and lively activity' },
    earth: { ko: '흙 같은 노란색·베이지색, 규칙적인 생활', en: 'yellow and beige like soil, a regular routine' },
    metal: { ko: '쇠 같은 흰색·회색, 정리 정돈과 단단한 루틴', en: 'white and gray like metal, tidying up and steady habits' },
    water: { ko: '물 같은 검은색·파란색, 조용한 휴식과 충분한 수분', en: 'black and blue like water, quiet rest and plenty of water' }
  };
  var STRENGTH_EASY = {
    '신강': { ko: '스스로 밀고 나가는 힘이 강해 주도적으로 움직이는 편이에요', en: 'you push forward on your own energy' },
    '중화': { ko: '세상과 나 사이 힘의 균형이 고른 상태예요', en: 'an even balance between you and the world around you' },
    '신약': { ko: '주변의 도움과 지지가 있을 때 힘이 잘 나는 편이에요', en: 'you shine most with support and backing around you' }
  };
  /* Single source for the plain-language meaning of every technical term.
     Inline popovers, the term tables and the parenthetical titles all read from here. */
  var GLOSSARY = {
    /* core saju */
    '사주': { ko: '태어난 해·달·날·시의 네 간지', en: 'the four pillars of your birth' },
    '원국': { ko: '태어난 순간의 사주 네 뼈대', en: 'your natal chart — the four birth pillars' },
    '천간': { ko: '하늘 기운을 나타내는 열 글자', en: 'the ten heavenly stems' },
    '지지': { ko: '땅 기운을 나타내는 열두 글자', en: 'the twelve earthly branches' },
    '일간': { ko: '태어난 날의 천간 — 나 자신', en: 'day master — the stem of your birth day' },
    '일지': { ko: '태어난 날의 지지 — 배우자궁', en: 'day branch — the spouse palace' },
    '월지': { ko: '태어난 달의 지지', en: 'month branch — the branch of your birth month' },
    '연지': { ko: '태어난 해의 지지', en: 'year branch — the branch of your birth year' },
    '시지': { ko: '태어난 시각의 지지', en: 'hour branch — the branch of your birth hour' },
    '배우자궁': { ko: '배우자 인연을 보는 자리', en: 'the spouse palace' },
    '년주': { ko: '태어난 해', en: 'year pillar — your birth year' },
    '월주': { ko: '태어난 달', en: 'month pillar — your birth month' },
    '일주': { ko: '태어난 날 · 나', en: 'day pillar — your birth day' },
    '시주': { ko: '태어난 시각', en: 'hour pillar — your birth hour' },
    '지장간': { ko: '지지 속 숨은 기운', en: 'hidden stems inside a branch' },
    '통근': { ko: '지장간에 뿌리를 내려 힘이 있음', en: 'rooted in a hidden stem — the element has support' },
    '절입': { ko: '절기가 들어오는 시각', en: 'the moment a solar term begins' },
    '사주년': { ko: '입춘부터 시작하는 사주 한 해', en: 'the saju year, beginning at the start of spring' },
    '양간': { ko: '양의 성질을 띤 천간', en: 'a yang heavenly stem' },
    '오행': { ko: '木·火·土·金·水 다섯 기운', en: 'the five elements: Wood, Fire, Earth, Metal, Water' },
    /* ten gods */
    '십성': { ko: '일간 기준으로 나눈 열 가지 역할', en: 'the ten gods — ten roles relative to your day master' },
    '비견': { ko: '나와 같은 기운', en: 'same element as you' },
    '겁재': { ko: '나와 같은데 주도권을 다투는 기운', en: 'same element, competing for the lead' },
    '식신': { ko: '내가 낳아 주는 기운', en: 'what you produce — expression and talent' },
    '상관': { ko: '내가 낳아 밖으로 드러내는 기운', en: 'what you produce outwardly — creativity and speech' },
    '편재': { ko: '내가 다루는 큰·유동 재물', en: 'large, mobile wealth' },
    '정재': { ko: '내가 다루는 안정된 재물', en: 'steady wealth' },
    '편관': { ko: '나를 누르는 강한 기운', en: 'strong pressure on you' },
    '정관': { ko: '나를 바르게 다스리는 기운', en: 'orderly control and discipline' },
    '편인': { ko: '치우친 듯 나를 돕는 기운', en: 'unconventional support' },
    '정인': { ko: '바르게 나를 돕는 기운', en: 'proper support — learning and help' },
    '비겁': { ko: '나와 같은 편(비견·겁재)', en: 'peer group — friend and rival' },
    '식상': { ko: '표현·활동 쪽(식신·상관)', en: 'expression group — output and creativity' },
    '재성': { ko: '재물 쪽(편재·정재)', en: 'wealth group' },
    '관살': { ko: '나를 누르는 쪽(편관·정관)', en: 'authority group — pressure and discipline' },
    '인성': { ko: '나를 돕는 쪽(편인·정인)', en: 'resource group — support and learning' },
    /* strength & yongsin */
    '득령': { ko: '월지에서 힘을 얻음', en: 'gaining strength from the month branch' },
    '득지': { ko: '일지·시지·년지에서 힘을 얻음', en: 'gaining support from a branch' },
    '득세': { ko: '천간에 같은 편이 많아 힘을 얻음', en: 'gaining strength from allies on the stems' },
    '조후': { ko: '계절 더위·추위의 균형', en: 'seasonal balance of heat and cold' },
    '신강': { ko: '스스로 밀고 나가는 힘이 강함', en: 'strong — plenty of self-driven energy' },
    '중화': { ko: '힘의 균형이 고른 상태', en: 'balanced strength' },
    '신약': { ko: '주변 도움이 있을 때 힘이 남', en: 'weak — shines with support around' },
    '용신': { ko: '채우면 좋은 기운', en: 'yongsin — the element your chart needs most' },
    '희신': { ko: '용신을 도와주는 기운', en: 'heesin — the element that supports yongsin' },
    '기신': { ko: '덜어내면 좋은 기운', en: 'gisin — the element better eased or reduced' },
    /* gongmang & sinsal */
    '공망': { ko: '비어 있는 기운으로 보는 글자', en: 'gongmang — branches read as “empty” or unfilled' },
    '신살': { ko: '특별한 별 이름으로 보는 기운', en: 'sinsal — named “stars” marking traits or events' },
    '도화': { ko: '매력·인기·인연', en: 'charm, popularity, attraction' },
    '역마': { ko: '이동·변화·활동', en: 'movement, change, activity' },
    '화개': { ko: '예술·학문·영성', en: 'art, learning, spirituality' },
    '겁살': { ko: '돌발 변화 주의', en: 'watch for sudden change' },
    '망신': { ko: '실수·구설 주의', en: 'watch for slips and gossip' },
    '천을귀인': { ko: '도와주는 귀인', en: 'a helpful benefactor' },
    '문창귀인': { ko: '학문·글재주', en: 'scholarship and writing talent' },
    '천덕귀인': { ko: '덕·복', en: 'virtue and good fortune' },
    '월덕귀인': { ko: '덕·복', en: 'virtue and good fortune' },
    '양인': { ko: '추진력·고집', en: 'drive and stubbornness' },
    /* fortune flow */
    '대운': { ko: '10년 큰 흐름', en: 'daewun — the ten-year flow' },
    '세운': { ko: '올해 흐름', en: 'sewun — the flow of the target year' },
    '월운': { ko: '달별 흐름', en: 'monthly flow, month by month' },
    '대운수': { ko: '대운이 시작되는 나이', en: 'the age when the first daewun period begins' },
    '순행': { ko: '대운이 순서대로 흐르는 방향', en: 'forward direction of daewun' },
    '역행': { ko: '대운이 거꾸로 흐르는 방향', en: 'backward direction of daewun' },
    /* branch relations */
    '육합': { ko: '두 지지가 짝을 이뤄 합함', en: 'six-harmony — two branches paired in harmony' },
    '삼합': { ko: '세 지지가 모여 한 오행을 이룸', en: 'triple harmony — three branches forming one element' },
    '방합': { ko: '같은 계절 세 지지가 뭉침', en: 'directional harmony — three branches of one season' },
    '반합': { ko: '삼합 중 두 글자가 만난 합', en: 'half triple harmony — two of the three branches' },
    '비화': { ko: '같은 글자가 겹쳐 힘이 세짐', en: 'same element reinforced by repetition' },
    '천간 합': { ko: '두 천간이 서로 합하는 관계', en: 'stem combination' },
    '천간 충': { ko: '두 천간이 서로 부딪히는 관계', en: 'stem clash' },
    '상생': { ko: '서로 북돋아 주는 관계', en: 'mutual generation — one feeds the other' },
    '상극': { ko: '서로 누르고 깎는 관계', en: 'overcoming — one controls the other' },
    '상비': { ko: '같은 오행끼리 나란히 있음', en: 'same element side by side' },
    '원진': { ko: '서로 꺼리는 미묘한 관계', en: 'wongjin — a subtle mutual aversion' },
    '자형': { ko: '같은 글자끼리 부딪히는 형', en: 'self-punishment — a branch clashing with itself' },
    /* name study */
    '음령오행': { ko: '이름 첫소리(초성)로 정하는 오행', en: 'sound elements — the five elements of a name’s initial sounds' },
    '자원오행': { ko: '한자 글자 속에 담긴 오행', en: 'character elements — the element inside each hanja' },
    '수리': { ko: '이름 획수로 보는 전통 운수', en: 'numerology read from stroke counts' },
    '원격': { ko: '이름 두 글자 획수의 합', en: 'won grid — strokes of the given name' },
    '형격': { ko: '성과 이름 앞 글자의 획수 합', en: 'hyeong grid — surname plus first given syllable' },
    '이격': { ko: '성과 이름 끝 글자의 획수 합', en: 'i grid — surname plus last given syllable' },
    '정격': { ko: '이름 전체 획수의 합', en: 'jeong grid — total strokes of the full name' },
    '초성': { ko: '한글 음절의 첫 자음', en: 'the first consonant of a syllable' },
    '획수': { ko: '한자를 쓸 때의 획 수', en: 'the number of strokes in a hanja' },
    '원획': { ko: '원래 글자 본래의 획수', en: 'original stroke count' },
    '필획': { ko: '실제로 쓰는 획수', en: 'written stroke count' },
    '인명용 한자': { ko: '이름에 쓸 수 있는 한자', en: 'hanja permitted in names' }
  };
  var GLOSSARY_ALIAS = { '칠살': '편관', '년지': '연지', '연주': '년주' };
  var GLOSSARY_KEYS = Object.keys(GLOSSARY).sort(function (a, b) { return b.length - a.length; });

  /* Term tables are built from the one glossary, with the longer plain-language detail appended. */
  var TEN_GOD_DETAIL = {
    '비견': { ko: '자립심·자존심, 동료·경쟁', en: 'independence, self-respect, peers and friendly rivalry' },
    '겁재': { ko: '추진력·경쟁, 지출 주의', en: 'drive and rivalry; watch the spending' },
    '식신': { ko: '표현·재능, 여유와 복', en: 'expression, talent, ease and good fortune' },
    '상관': { ko: '창의·표현, 말조심', en: 'creativity, expression; watch your words' },
    '편재': { ko: '사업·활동, 기회', en: 'business, activity and opportunity' },
    '정재': { ko: '성실한 소득·관리', en: 'dependable income and management' },
    '편관': { ko: '책임·추진력, 압박감', en: 'responsibility and drive, with stress' },
    '정관': { ko: '규율·직장·명예', en: 'discipline, career and reputation' },
    '편인': { ko: '직관·전문성, 생각 많음', en: 'intuition, expertise, overthinking' },
    '정인': { ko: '학문·도움·안정', en: 'learning, help and stability' }
  };
  var TEN_GOD_GLOSS = [['비견'], ['겁재'], ['식신'], ['상관'], ['편재'], ['정재'],
    ['편관', '칠살'], ['정관'], ['편인'], ['정인']].map(function (names) {
    var g = GLOSSARY[names[0]], d = TEN_GOD_DETAIL[names[0]];
    return { names: names, ko: g.ko + ' — ' + d.ko, en: g.en + ' — ' + d.en };
  });
  var TEN_GOD_EN = {
    '비견': 'Friend', '겁재': 'Rob Wealth', '식신': 'Eating God', '상관': 'Hurting Officer',
    '편재': 'Indirect Wealth', '정재': 'Direct Wealth', '편관': 'Seven Killings', '칠살': 'Seven Killings',
    '정관': 'Direct Officer', '편인': 'Indirect Resource', '정인': 'Direct Resource'
  };
  var SINSAL_EASY = {};
  ['도화', '역마', '화개', '겁살', '망신', '천을귀인', '문창귀인', '천덕귀인', '월덕귀인', '양인']
    .forEach(function (name) { SINSAL_EASY[name] = GLOSSARY[name]; });
  /* Korean titles that pair a term with its plain meaning use the same glossary wording. */
  function glossKo(key) { return GLOSSARY[key].ko; }
  STR.ko.pillarYear = '년주 (' + glossKo('년주') + ')';
  STR.ko.pillarMonth = '월주 (' + glossKo('월주') + ')';
  STR.ko.pillarDay = '일주 (' + glossKo('일주') + ')';
  STR.ko.pillarHour = '시주 (' + glossKo('시주') + ')';
  STR.ko.yongsinTitle = '용신·희신 (' + glossKo('용신') + ')';
  STR.ko.gisin = '기신 (' + glossKo('기신') + ')';
  STR.ko.hiddenStemsTitle = '지장간 (' + glossKo('지장간') + ')';
  STR.ko.daewunTitle = '대운 (' + glossKo('대운') + ')';
  STR.ko.sewunTitle = '세운 (' + glossKo('세운') + ')';
  STR.ko.monthlyTitle = '월운 (' + glossKo('월운') + ')';

  var FACTOR_EASY = {
    saju: { ko: '사주에서 부족한 오행을 이름이 채워 주는지 보는 점수예요.', en: 'how much the name fills the elements your chart lacks.' },
    sound: { ko: '이름 첫소리(초성) 오행이 서로 잘 이어지는지 보는 점수예요.', en: 'how smoothly the initial-sound elements flow.' },
    suri: { ko: '획수로 보는 원·형·이·정 수리의 점수예요.', en: 'the stroke-numerology grids.' },
    meaning: { ko: '한자 뜻과 자원오행이 얼마나 채워졌는지 보는 점수예요.', en: 'how well hanja meanings and elements are known.' },
    fluency: { ko: '이름이 부드럽게 발음되는지 보는 점수예요.', en: 'how smoothly the name is pronounced.' }
  };
  var REL_EN = {
    '육합': 'six-harmony', '삼합': 'triple harmony', '반합': 'half triple', '방합': 'directional harmony',
    '천간 합': 'stem combination', '천간 충': 'stem clash', '상생': 'mutual generation', '상극': 'overcoming',
    '같은 오행': 'same element', '충': 'clash', '형': 'punishment', '원진': 'wongjin', '해': 'harm',
    '파': 'break', '비화': 'same element'
  };
  var BRANCH_LABEL_EN = {
    '일지(배우자궁)': 'day branch (spouse palace)', '일지': 'day branch',
    '월지': 'month branch', '연지': 'year branch'
  };

  var lang = 'ko';
  var lastResults = {};
  var lastErrors = {};

  function t(key) {
    return (STR[lang] && STR[lang][key]) || STR.ko[key] || key;
  }
  function byId(id) { return document.getElementById(id); }
  function esc(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function arr(value) { return Array.isArray(value) ? value : []; }
  function num1(value) {
    var n = Number(value);
    return isNaN(n) ? '-' : n.toFixed(1);
  }
  function numTrim(value) {
    var n = Number(value);
    if (isNaN(n)) return '-';
    return String(Math.round(n * 100) / 100);
  }
  function pct(ratio) {
    var n = Number(ratio);
    return isNaN(n) ? '-' : (n * 100).toFixed(1) + '%';
  }
  function elementLabel(el) {
    if (!el || !ELEMENT_HANJA[el]) return esc(el || '-');
    return lang === 'en'
      ? ELEMENT_EN[el] + ' ' + ELEMENT_HANJA[el]
      : ELEMENT_HANJA[el] + ' ' + ELEMENT_KO[el];
  }
  function elementList(list) {
    var items = arr(list);
    if (!items.length) return t('none');
    return items.map(elementLabel).join(' · ');
  }
  function pillarLabel(key) {
    if (key === 'year') return t('pillarYear');
    if (key === 'month') return t('pillarMonth');
    if (key === 'day') return t('pillarDay');
    if (key === 'hour') return t('pillarHour');
    if (key === 'natal') return t('pillarNatal');
    return esc(key || '');
  }
  function pillarShort(key) {
    if (lang === 'en') {
      if (key === 'year') return 'Year pillar';
      if (key === 'month') return 'Month pillar';
      if (key === 'day') return 'Day pillar';
      if (key === 'hour') return 'Hour pillar';
      if (key === 'natal') return t('pillarNatal');
      return esc(key || '');
    }
    if (key === 'year') return '년주';
    if (key === 'month') return '월주';
    if (key === 'day') return '일주';
    if (key === 'hour') return '시주';
    if (key === 'natal') return '원국';
    return esc(key || '');
  }
  function tenGodText(name) {
    if (!name) return '';
    return lang === 'en' ? (TEN_GOD_EN[name] || name) : name;
  }
  function tenGodGlossLabel(entry) {
    if (lang === 'en') {
      var base = TEN_GOD_EN[entry.names[0]] || entry.names[0];
      return base + ' (' + entry.names.join('·') + ')';
    }
    return entry.names[0] + (entry.names.length > 1 ? ' (' + entry.names[1] + ')' : '');
  }
  function relText(name) {
    return lang === 'en' ? (REL_EN[name] || name || '') : (name || '');
  }
  function branchLabelText(label) {
    return lang === 'en' ? (BRANCH_LABEL_EN[label] || label || '') : (label || '');
  }
  function secHint(key) {
    return '<p class="sec-hint">' + esc(t(key)) + '</p>';
  }
  /* Inline term help: each glossary term is explained once, where it first appears in a result. */
  var glossUsed = {};
  function resetGloss() { glossUsed = {}; }
  function glossaryEntry(term) {
    var key = GLOSSARY_ALIAS[term] || term;
    var entry = GLOSSARY[key];
    if (!entry) return null;
    return { key: key, text: lang === 'en' ? (entry.en || entry.ko) : entry.ko };
  }
  function glossSpan(term) {
    var entry = glossaryEntry(term);
    if (!entry || lang !== 'ko' || glossUsed[entry.key]) return esc(term);
    glossUsed[entry.key] = true;
    return '<span class="gloss-term" tabindex="0" role="button" data-gloss="' + esc(term) +
      '" aria-label="' + esc(term + ' — ' + entry.text) + '">' + esc(term) +
      '<span class="gloss-tip" aria-hidden="true">' + esc(entry.text) + '</span></span>';
  }
  /* Wraps a short label that contains a glossary term (e.g. '대운 흐름') while keeping its text intact. */
  function glossLabel(displayText, term) {
    var entry = glossaryEntry(term);
    if (!entry || lang !== 'ko' || glossUsed[entry.key] || displayText.indexOf(term) < 0) return esc(displayText);
    glossUsed[entry.key] = true;
    return '<span class="gloss-term" tabindex="0" role="button" data-gloss="' + esc(term) +
      '" aria-label="' + esc(term + ' — ' + entry.text) + '">' + esc(displayText) +
      '<span class="gloss-tip" aria-hidden="true">' + esc(entry.text) + '</span></span>';
  }
  function glossEsc(value) {
    var text = String(value === null || value === undefined ? '' : value);
    if (lang !== 'ko' || !text) return esc(text);
    var out = '', i = 0;
    while (i < text.length) {
      var matched = null;
      for (var k = 0; k < GLOSSARY_KEYS.length; k++) {
        var term = GLOSSARY_KEYS[k];
        if (text.substr(i, term.length) === term) { matched = term; break; }
      }
      if (matched) { out += glossSpan(matched); i += matched.length; }
      else { out += esc(text.charAt(i)); i += 1; }
    }
    return out;
  }
  function easySummaryCard(items) {
    var lis = items.map(function (it) {
      var label = String(it[0] === null || it[0] === undefined ? '' : it[0]);
      return '<li><span class="easy-label">' + (label.charAt(0) === '<' ? label : esc(label)) + '</span>' +
        '<span class="easy-text">' + it[1] + '</span></li>';
    }).join('');
    return '<section class="card easy-summary"><h3>' + esc(t('summaryTitle')) + '</h3>' +
      '<p class="sec-hint">' + esc(t('summaryHint')) + '</p>' +
      '<ul class="easy-list">' + lis + '</ul></section>';
  }
  function gradeLabel(grade) {
    if (lang === 'en' && GRADE_EN[grade]) return GRADE_EN[grade];
    return grade || '';
  }
  function levelLabel(level) {
    if (lang === 'en' && LEVEL_EN[level]) return t(LEVEL_EN[level]);
    return level || '';
  }
  function strengthLabel(label) {
    if (label === '신강') return t('strengthStrong');
    if (label === '신약') return t('strengthWeak');
    if (label === '중화') return t('strengthBalanced');
    return label || '';
  }
  function confidenceLabel(conf) {
    if (conf === 'high') return t('confHigh');
    if (conf === 'medium') return t('confMedium');
    if (conf === 'low') return t('confLow');
    return conf || '';
  }
  function roleLabel(role) {
    if (role === '용신 후보') return t('yongsinCandidate');
    if (role === '희신 후보') return t('heesinCandidate');
    return role || '';
  }
  function listHtml(items) {
    var list = arr(items).filter(function (x) { return x !== null && x !== undefined && x !== ''; });
    if (!list.length) return '<p class="muted">' + esc(t('none')) + '</p>';
    return '<ul class="tight">' + list.map(function (x) {
      return '<li>' + glossEsc(x) + '</li>';
    }).join('') + '</ul>';
  }
  function cardHtml(title, body, extraClass) {
    return '<section class="card' + (extraClass ? ' ' + extraClass : '') + '"><h3>' +
      esc(title) + '</h3>' + body + '</section>';
  }
  function resultFoot(disclaimer) {
    var text = lang === 'en' ? t('footerDisclaimer') : (disclaimer || t('footerDisclaimer'));
    return '<div class="result-foot"><p>' + esc(t('privacyNote')) + '</p><p>' +
      esc(text) + '</p></div>';
  }
  function gradeLine(score, scoreMax, grade) {
    var gradeText = gradeLabel(grade);
    return '<strong>' + num1(score) + ' / ' + esc(scoreMax || 100) + '</strong> — ' +
      (lang === 'en'
        ? esc(t('gradeWord')) + ' “' + esc(gradeText) + '”.'
        : '‘' + esc(gradeText) + '’ ' + esc(t('summaryScoreSuffix')));
  }
  function easySummaryRead(res) {
    var saju = res.saju || {};
    var dm = saju.day_master || {};
    var items = [];
    var easy = DAY_MASTER_EASY[dm.gan] ? DAY_MASTER_EASY[dm.gan][lang] : '';
    var symbol = GAN_SYMBOL[dm.gan] ? GAN_SYMBOL[dm.gan][lang] : '';
    items.push([t('summaryTemperament'),
      '<strong>' + esc(t('dayMaster')) + ' ' + esc(dm.gan || '') + (dm.ko ? ' (' + esc(dm.ko) + ')' : '') + '</strong> — ' +
      esc(easy || (symbol ? t('symbol') + ': ' + symbol : ''))]);

    var deficient = arr(saju.deficient_ordered).length ? arr(saju.deficient_ordered) : arr(saju.deficient);
    var excess = arr(saju.excess);
    var balance;
    if (deficient.length) {
      balance = esc(t('deficient')) + ' <strong>' + elementList(deficient) + '</strong> · ' +
        esc(t('summaryBalanceTip')) + ' ' + esc(ELEMENT_TIP[deficient[0]] ? ELEMENT_TIP[deficient[0]][lang] : '');
    } else if (excess.length) {
      balance = esc(t('excess')) + ' <strong>' + elementList(excess) + '</strong> · ' +
        esc(t('summaryReduceTip')) + ' ' + esc(ELEMENT_TIP[excess[0]] ? ELEMENT_TIP[excess[0]][lang] : '');
    } else {
      balance = esc(t('summaryEven'));
    }
    if (deficient.length && excess.length) {
      balance += ' · ' + esc(t('excess')) + ' <strong>' + elementList(excess) + '</strong>';
    }
    items.push([t('summaryBalance'), balance]);

    var strength = saju.strength || {};
    var rawLabel = strength.label || '';
    var strEasy = STRENGTH_EASY[rawLabel] ? STRENGTH_EASY[rawLabel][lang] : '';
    items.push([t('summaryStrength'),
      '<strong>' + esc(strengthLabel(rawLabel)) + '</strong>' + (strEasy ? ' — ' + esc(strEasy) : '')]);

    var yongsin = saju.yongsin || {};
    var cands = arr(yongsin.candidates);
    var gisin = arr(yongsin.gisin);
    var yongLine = cands.length ? cands.map(function (c) {
      return '<strong>' + elementLabel(c.element) + '</strong> (' + esc(roleLabel(c.role)) + ')';
    }).join(' · ') : esc(t('summaryNone'));
    if (gisin.length) {
      yongLine += ' · ' + esc(t('summaryReduce')) + ' ' + elementList(gisin);
    }
    items.push([t('summaryYongsin'), yongLine]);
    return easySummaryCard(items);
  }
  function easySummaryName(res) {
    var name = res.name || {};
    var items = [];
    items.push([t('summaryScore'), gradeLine(name.score, name.score_max, name.grade)]);

    var defs = [['saju', 'factorSaju'], ['sound', 'factorSound'], ['suri', 'factorSuri'],
      ['meaning', 'factorMeaning'], ['fluency', 'factorFluency']];
    var status = name.status || {};
    var bd = name.breakdown_100 || {};
    var max = name.max_100 || {};
    var active = [];
    defs.forEach(function (d) {
      var key = d[0];
      var score = Number(bd[key]);
      var mx = Number(max[key]);
      if (status[key] === 'not_applicable' || bd[key] === undefined || bd[key] === null) return;
      if (!isFinite(score) || !isFinite(mx) || mx <= 0) return;
      active.push({ key: key, label: t(d[1]), score: score, max: mx, ratio: score / mx });
    });
    var byRatio = active.slice().sort(function (a, b) { return b.ratio - a.ratio; });
    var strong = byRatio.filter(function (f) { return f.ratio >= 0.7; });
    if (!strong.length && byRatio.length) strong = [byRatio[0]];
    items.push([t('summaryStrengths'), strong.length ? strong.slice(0, 3).map(function (f) {
      return '<strong>' + esc(f.label) + '</strong> ' + num1(f.score) + '/' + num1(f.max);
    }).join(' · ') : esc(t('none'))]);

    var weak = byRatio.length ? byRatio[byRatio.length - 1] : null;
    var weakText;
    if (weak && weak.ratio < 0.6) {
      weakText = '<strong>' + esc(weak.label) + '</strong> ' + num1(weak.score) + '/' + num1(weak.max) + ' — ' +
        esc(FACTOR_EASY[weak.key] ? FACTOR_EASY[weak.key][lang] : '');
      if (weak.key === 'saju' && arr((name.saju_match || {}).missed).length) {
        weakText += ' ' + elementList(name.saju_match.missed) + ' ' + esc(t('summaryMissedSuffix'));
      }
    } else {
      weakText = esc(t('summaryNoWeak'));
    }
    if (status.saju === 'not_applicable') {
      weakText += (weakText ? ' ' : '') + esc(t('summarySajuNA'));
    }
    items.push([t('summaryImprove'), weakText]);
    return easySummaryCard(items);
  }
  function easySummaryFortune(res) {
    var fortune = res.fortune || {};
    var items = [];
    var sewun = fortune.sewun || {};
    var stemGod = tenGodText(fortune.year_stem_ten_god || sewun.stem_ten_god || '');
    var branchGod = tenGodText(fortune.year_branch_ten_god || sewun.branch_ten_god || '');
    var flow = '<strong>' + esc(fortune.target_year || '') + ' ' + esc(fortune.year_pillar || sewun.pillar || '') + '</strong> — ' +
      (lang === 'en'
        ? 'a year bringing <strong>' + esc(stemGod) + '</strong> on the stem and <strong>' + esc(branchGod) + '</strong> on the branch.'
        : '천간 <strong>' + esc(stemGod) + '</strong> · 지지 <strong>' + esc(branchGod) + '</strong> 기운이 들어오는 해예요.');
    var relNames = [];
    arr(sewun.relations).forEach(function (r) {
      var n = relText(r.relation);
      if (n && relNames.indexOf(n) < 0) relNames.push(n);
    });
    if (relNames.length) {
      flow += lang === 'en'
        ? ' Connected to your natal chart by ' + esc(relNames.join(', ')) + '.'
        : ' 원국과는 ' + glossEsc(relNames.join('·')) + '으로 이어져요.';
    } else {
      flow += ' ' + esc(t('summaryNoRelations'));
    }
    var sinNames = arr(sewun.sinsal).map(function (s) { return s.name; }).filter(Boolean);
    if (sinNames.length) {
      flow += ' ' + esc(t('summarySinsalPrefix')) + ' ' + glossEsc(sinNames.join('·')) + '.';
    }
    items.push([t('summaryFlow'), flow]);

    var domains = fortune.domains || {};
    var dkeys = [['wealth', 'domainWealth'], ['career', 'domainCareer'],
      ['health', 'domainHealth'], ['relationships', 'domainRelationships']];
    var groups = { '상승': [], '안정': [], '주의': [], '변화': [] };
    dkeys.forEach(function (p) {
      var d = domains[p[0]] || {};
      if (d.level && groups[d.level]) groups[d.level].push(t(p[1]));
    });
    var areaParts = [];
    ['상승', '안정', '변화', '주의'].forEach(function (lv) {
      if (groups[lv].length) {
        areaParts.push('<strong>' + esc(levelLabel(lv)) + '</strong>: ' + esc(groups[lv].join(', ')));
      }
    });
    var areas = areaParts.length ? areaParts.join(' · ') : esc(t('none'));
    if (groups['주의'].length) areas += ' — ' + esc(t('summaryCautionTip'));
    items.push([t('summaryAreas'), areas]);

    var daewun = fortune.daewun;
    var daeLine;
    if (!daewun || fortune.daewun_status === 'not_applicable' || daewun.applicable === false) {
      daeLine = esc(t('summaryDaewunNA'));
    } else if (daewun.current) {
      var cur = daewun.current;
      var curStem = tenGodText(cur.stem_ten_god || '');
      var curBranch = tenGodText(cur.branch_ten_god || '');
      daeLine = '<strong>' + esc(cur.start_year) + (lang === 'en' ? '–' : '~') + esc(cur.end_year) +
        (lang === 'en' ? ' ' : '년 ') + esc(cur.pillar || '') + '</strong> — ' +
        (lang === 'en'
          ? 'a ten-year flow of <strong>' + esc(curStem) + '</strong> and <strong>' + esc(curBranch) + '</strong>.'
          : '천간 <strong>' + esc(curStem) + '</strong> · 지지 <strong>' + esc(curBranch) + '</strong>의 10년 흐름이에요' +
            (cur.start_age !== undefined ? ' (' + esc(cur.start_age) + '세 시작)' : '') + '.');
    } else {
      daeLine = esc(t('summaryDaewunSee'));
    }
    items.push([lang === 'ko' ? glossLabel(t('summaryDaewun'), '대운') : t('summaryDaewun'), daeLine]);
    return easySummaryCard(items);
  }
  function easySummaryMatch(res) {
    var match = res.match || {};
    var items = [];
    var relWord = lang === 'en'
      ? t(match.relation === 'business' ? 'relationBusiness' : match.relation === 'general' ? 'relationGeneral' : 'relationLove')
      : (match.relation_ko || '');
    items.push([t('summaryMatchScore'), gradeLine(match.score, match.score_max, match.grade) +
      (relWord ? ' (' + esc(relWord) + (lang === 'en' ? ')' : ' 기준)') : '')]);

    var good = [], tune = [];
    var dm = match.day_master || {};
    if (dm.relation === '천간 합') {
      good.push(lang === 'en' ? 'stem combination of the day masters (' + esc(dm.detail || '') + ')' : '일간 천간 합(' + esc(dm.detail || '') + ')');
    } else if (dm.relation === '상생') {
      good.push(lang === 'en' ? 'day masters that generate each other' : '일간 상생(서로 북돋아 줌)');
    } else if (dm.relation === '같은 오행') {
      good.push(lang === 'en' ? 'day masters of the same element' : '일간 같은 오행(호흡이 비슷함)');
    } else if (dm.relation === '천간 충') {
      tune.push(lang === 'en' ? 'day-master clash (' + esc(dm.detail || '') + ')' : '일간 천간 충(' + esc(dm.detail || '') + ')');
    } else if (dm.relation === '상극') {
      tune.push(lang === 'en' ? 'day masters in an overcoming relation' : '일간 상극(서로 여유가 필요)');
    }
    var branches = match.branches || {};
    arr(branches.pairs).forEach(function (p) {
      if (p.level !== 'day') return;
      arr(p.relations).forEach(function (r) {
        var nm = r.name || '';
        var lab = branchLabelText(p.label);
        if (nm === '육합' || nm === '삼합' || nm === '반합') {
          good.push(lang === 'en' ? lab + ' ' + relText(nm) + ' (' + esc(r.detail || '') + ')' : lab + ' ' + esc(nm) + '(' + esc(r.detail || '') + ')');
        } else if (nm === '충' || nm === '형' || nm === '원진' || nm === '해' || nm === '파') {
          tune.push(lang === 'en' ? lab + ' ' + relText(nm) + ' (' + esc(r.detail || '') + ')' : lab + ' ' + esc(nm) + '(' + esc(r.detail || '') + ')');
        } else if (nm === '비화') {
          good.push(lang === 'en' ? lab + ' same element' : lab + ' 같은 오행');
        }
      });
    });
    var elements = match.elements || {};
    var filledA = arr(elements.a_filled_by_b).map(function (f) { return f.element; });
    var filledB = arr(elements.b_filled_by_a).map(function (f) { return f.element; });
    if (filledA.length || filledB.length) {
      var fillParts = [];
      if (filledA.length) {
        fillParts.push(lang === 'en'
          ? "B fills A's lacking elements (" + elementList(filledA) + ')'
          : 'A의 부족 오행(' + elementList(filledA) + ')을 B가 채워 줌');
      }
      if (filledB.length) {
        fillParts.push(lang === 'en'
          ? "A fills B's lacking elements (" + elementList(filledB) + ')'
          : 'B의 부족 오행(' + elementList(filledB) + ')을 A가 채워 줌');
      }
      good.push(fillParts.join(' · '));
    }
    if (arr(elements.excess_conflict).length) {
      tune.push((lang === 'en' ? 'excess elements overlap: ' : '과다 오행이 겹침: ') + elementList(elements.excess_conflict));
    }
    arr(branches.group_relations).forEach(function (g) {
      good.push(lang === 'en'
        ? relText(g.type) + ' (' + esc(g.name || g.detail || '') + ')'
        : esc(g.type || '') + '(' + esc(g.name || g.detail || '') + ')');
    });
    var names = match.names;
    var namesStatus = match.status && match.status.names;
    if (names && namesStatus !== 'not_applicable') {
      var nf = Number(names.fraction);
      if (isFinite(nf) && nf >= 0.7) good.push(lang === 'en' ? 'harmonious names' : '이름 조화도 좋음');
      else if (isFinite(nf) && nf <= 0.4) tune.push(lang === 'en' ? 'name harmony is weak' : '이름 조화가 약함');
    }
    items.push([t('summaryGoodFit'), good.length ? good.slice(0, 4).join(' · ') : esc(t('summaryNoClash'))]);
    var tuneText;
    if (tune.length) {
      tuneText = tune.slice(0, 3).join(' · ') + ' — ' + esc(t('summaryClashTip'));
    } else {
      tuneText = esc(t('summaryNoClash'));
    }
    if (namesStatus === 'not_applicable') {
      tuneText += ' ' + esc(t('summaryNamesNA'));
    }
    items.push([t('summaryTune'), tuneText]);
    return easySummaryCard(items);
  }
  function breakdownHtml(factors, breakdown, maxes, status) {
    var html = '';
    factors.forEach(function (f) {
      var key = f[0];
      var label = t(f[1]);
      var st = status && status[key];
      var score = breakdown ? breakdown[key] : undefined;
      var max = maxes ? maxes[key] : undefined;
      if (st === 'not_applicable' || score === undefined || score === null) {
        html += '<div class="bar-row"><span>' + esc(label) + '</span>' +
          '<span class="muted">' + esc(t('excluded')) + ' (not_applicable)</span>' +
          '<span class="bar-value">-</span></div>';
      } else {
        var width = max ? Math.max(0, Math.min(100, (Number(score) / Number(max)) * 100)) : 0;
        html += '<div class="bar-row"><span>' + esc(label) + '</span>' +
          '<span class="bar-track"><span class="bar-fill el-seal" style="display:block;width:' +
          width.toFixed(1) + '%"></span></span>' +
          '<span class="bar-value">' + num1(score) + ' / ' + num1(max) + '</span></div>';
      }
    });
    return html;
  }

  /* ---------- 사주풀이 렌더링 ---------- */
  function renderRead(res) {
    resetGloss();
    var saju = res.saju || {};
    var info = res.birth_info || {};
    var pillars = saju.pillars || {};
    var dm = saju.day_master || {};
    var byPillar = (saju.ten_gods && saju.ten_gods.by_pillar) || {};
    var html = '';

    var symbol = GAN_SYMBOL[dm.gan] ? GAN_SYMBOL[dm.gan][lang] : '';
    var monthBranch = pillars.month ? pillars.month.charAt(1) : '';
    var seasonKey = SEASON_BY_BRANCH[monthBranch];
    var season = seasonKey ? SEASON_LABEL[seasonKey][lang] : '';
    html += '<div class="result-head"><div><h3>' + glossSpan(t('dayMaster')) + ' ' + esc(dm.gan || '') +
      ' ' + esc(dm.ko || '') + '</h3><p class="sub">' +
      esc(dm.yin_yang === 'yang' ? t('yang') : t('yin')) + ' · ' + elementLabel(dm.element) +
      (symbol ? ' · ' + esc(t('symbol')) + ': ' + esc(symbol) : '') + '</p>' +
      '<p class="sub">' + esc(t('season')) + ': ' + esc(season) +
      ' (' + glossSpan(t('monthBranch')) + ' ' + esc(monthBranch) + ')' +
      (info.month_term ? ' · ' + esc(t('solarTerm')) + ' ' + esc(info.month_term.name || '') +
        ' ' + esc(info.month_term.month || '') + ' ' + esc(info.month_term.at || '') : '') +
      '</p></div></div>';

    html += easySummaryRead(res);

    /* 4주 카드 */
    var pillarCards = PILLAR_KEYS.map(function (key) {
      var gz = pillars[key];
      var bp = byPillar[key] || {};
      if (!gz) {
        return '<div class="card pillar-card is-empty"><div class="pillar-label">' +
          esc(pillarLabel(key)) + '</div><div class="pillar-ganji">—</div>' +
          '<div class="pillar-meta">' + esc(t('noHourPillar')) + '</div></div>';
      }
      var stemEl = GAN_ELEMENT[gz.charAt(0)];
      var branchEl = JI_ELEMENT[gz.charAt(1)];
      var stemGod = key === 'day' ? t('dayMaster') : (bp.stem || '');
      return '<div class="card pillar-card' + (key === 'day' ? ' is-day' : '') + '">' +
        '<div class="pillar-label">' + esc(pillarLabel(key)) + '</div>' +
        '<div class="pillar-ganji">' + esc(gz) + '</div>' +
        '<div class="pillar-meta">' + elementLabel(stemEl) + ' · ' + elementLabel(branchEl) + '</div>' +
        '<div class="pillar-meta">' + esc(t('tenGod')) + ': ' + esc(stemGod) +
        (arr(bp.hidden).length ? ' / ' + esc(arr(bp.hidden).join(' · ')) : '') + '</div></div>';
    }).join('');
    html += cardHtml(t('fourPillars'), secHint('secFourPillars') +
      '<div class="grid-4">' + pillarCards + '</div>');

    /* 일간 기질 + 계절 */
    html += cardHtml(t('dayMasterTemperament'),
      '<p><strong>' + glossSpan(t('dayMaster')) + ' ' + esc(dm.gan || '') + ' (' + esc(dm.ko || '') + ')</strong> — ' +
      esc(dm.yin_yang === 'yang' ? t('yang') : t('yin')) + ', ' + elementLabel(dm.element) +
      (symbol ? ', ' + esc(t('symbol')) + ' ' + esc(symbol) : '') + '</p>' +
      '<p>' + esc(t('season')) + ': ' + esc(season) + ' (' + glossSpan(t('monthBranch')) + ' ' +
      esc(monthBranch) + ', ' + elementLabel(JI_ELEMENT[monthBranch]) + ')</p>');

    /* 오행 분포 */
    var ratios = saju.ratios || {};
    var elements = saju.elements || {};
    var bars = ELEMENTS.map(function (el) {
      var ratio = Number(ratios[el]) || 0;
      var width = Math.max(0, Math.min(100, (ratio / 0.4) * 100));
      return '<div class="bar-row"><span>' + elementLabel(el) + '</span>' +
        '<span class="bar-track"><span class="bar-fill el-' + el + '" style="display:block;width:' +
        width.toFixed(1) + '%"></span></span>' +
        '<span class="bar-value">' + numTrim(elements[el]) + ' · ' + pct(ratio) + '</span></div>';
    }).join('');
    html += cardHtml(t('elementsTitle'), secHint('secElements') + bars +
      '<p>' + esc(t('deficient')) + ': <strong>' + elementList(saju.deficient_ordered || saju.deficient) + '</strong>' +
      (saju.primary_deficient ? ' (' + esc(t('primaryDeficient')) + ' ' + elementLabel(saju.primary_deficient) + ')' : '') + '</p>' +
      '<p>' + esc(t('excess')) + ': <strong>' +
      (arr(saju.excess).length ? elementList(saju.excess) : esc(t('noExcess'))) + '</strong></p>' +
      (saju.method ? '<p class="muted small">' + glossEsc(saju.method) + '</p>' : '') +
      (saju.simple_strength_note ? '<p class="small">' + glossEsc(saju.simple_strength_note) + '</p>' : ''));

    /* 십성 */
    var tgRows = PILLAR_KEYS.map(function (key) {
      var bp = byPillar[key] || {};
      return '<tr><td>' + esc(pillarLabel(key)) + ' ' + esc(pillars[key] || '—') + '</td><td>' +
        esc(key === 'day' ? t('dayMaster') : (bp.stem || '-')) + '</td><td>' +
        esc(arr(bp.hidden).join(' · ') || '-') + '</td></tr>';
    }).join('');
    var weighted = (saju.ten_gods && saju.ten_gods.weighted) || {};
    var weightedSorted = Object.keys(weighted).sort(function (a, b) {
      return (Number(weighted[b]) || 0) - (Number(weighted[a]) || 0);
    });
    var weightedChips = weightedSorted.map(function (name) {
      return '<span class="chip">' + esc(name) + ' ' + numTrim(weighted[name]) + '</span>';
    }).join('');
    var tenGodLegend = '<dl class="term-grid">' + TEN_GOD_GLOSS.map(function (g) {
      return '<div class="term-item"><dt>' + esc(tenGodGlossLabel(g)) + '</dt><dd>' + esc(g[lang]) + '</dd></div>';
    }).join('') + '</dl>';
    html += cardHtml(t('tenGodsTitle'),
      secHint('secTenGods') +
      '<h4>' + esc(t('tenGodsByPillar')) + '</h4><div class="table-wrap"><table><thead><tr><th>' +
      esc(t('fourPillars')) + '</th><th>' + esc(t('stemTenGod')) + '</th><th>' +
      esc(t('hiddenTenGods')) + '</th></tr></thead><tbody>' + tgRows + '</tbody></table></div>' +
      '<h4>' + esc(t('tenGodsLegend')) + '</h4>' + tenGodLegend +
      '<details class="more"><summary>' + esc(t('tenGodsWeightedOpen')) +
      '</summary><div class="details-body"><div class="chip-list">' + weightedChips + '</div>' +
      (saju.ten_gods && saju.ten_gods.method
        ? '<p class="muted small">' + glossEsc(saju.ten_gods.method) + '</p>' : '') + '</div></details>');

    /* 강약 */
    var strength = saju.strength || {};
    var score = Number(strength.score);
    var marker = isNaN(score) ? 50 : Math.max(0, Math.min(100, score));
    var factors = arr(strength.factors).map(function (f) {
      var delta = Number(f.delta);
      var sign = delta > 0 ? '+' : '';
      return '<li><strong>' + glossSpan(f.name || '') + ' ' + sign + numTrim(delta) + '</strong> — ' +
        glossEsc(f.reason || '') + '</li>';
    }).join('');
    var strengthDetail = (factors ? '<ul class="tight">' + factors + '</ul>' : '') +
      (strength.ratio_percent !== undefined
        ? '<p class="small">' + esc(t('ratioPercent')) + ': ' + num1(strength.ratio_percent) + '%</p>' : '') +
      (strength.note ? '<p class="small">' + glossEsc(strength.note) + '</p>' : '');
    html += cardHtml(t('strengthTitle'),
      secHint('secStrength') +
      '<p><strong>' + esc(t('strengthScore')) + ' ' + num1(strength.score) + '</strong> · ' +
      '<span class="badge badge-seal">' + esc(strengthLabel(strength.label)) +
      (lang === 'en' && strength.label ? ' (' + esc(strength.label) + ')' : '') + '</span> · ' +
      esc(t('confidence')) + ' ' + esc(confidenceLabel(strength.confidence)) + '</p>' +
      '<div class="gauge-track"><span class="gauge-marker" style="left:' + marker.toFixed(1) + '%"></span></div>' +
      '<div class="gauge-labels"><span>' + esc(t('strengthWeak')) + '</span><span>' +
      esc(t('strengthBalanced')) + '</span><span>' + esc(t('strengthStrong')) + '</span></div>' +
      (strengthDetail.trim() ? '<details class="more"><summary>' + esc(t('strengthBasis')) +
        '</summary><div class="details-body">' + strengthDetail + '</div></details>' : ''));

    /* 공망 */
    var gongmang = saju.gongmang || {};
    function gongmangCard(title, g) {
      if (!g) return '';
      var hits = arr(g.hit_pillars).map(pillarShort).join(' · ');
      return '<div class="mini-card"><h4>' + esc(title) + '</h4>' +
        '<p><strong>' + esc(g.xun || '') + '</strong> · ' + esc(arr(g.branches).join('')) + '</p>' +
        '<p>' + esc(t('hitPillars')) + ': ' + (hits ? esc(hits) : esc(t('noHit'))) + '</p>' +
        (g.note ? '<p class="muted small">' + glossEsc(g.note) + '</p>' : '') + '</div>';
    }
    html += cardHtml(t('gongmangTitle'), secHint('secGongmang') +
      '<div class="grid-2">' + gongmangCard(t('gongmangDay'), gongmang.day) +
      gongmangCard(t('gongmangYear'), gongmang.year) + '</div>');

    /* 신살 */
    var sinsal = arr(saju.sinsal);
    var sinsalBody;
    if (!sinsal.length) {
      sinsalBody = '<p class="muted">' + esc(t('noSinsal')) + '</p>';
    } else {
      sinsalBody = '<div class="sinsal-grid">' + sinsal.map(function (s) {
        var variants = '';
        if (s.variants) {
          variants = Object.keys(s.variants).map(function (k) {
            return k + ': ' + arr(s.variants[k]).join('');
          }).join(' · ');
        }
        return '<div class="mini-card"><h4>' + esc(s.name || '') + ' ' + esc(s.hanja || '') +
          (SINSAL_EASY[s.name] ? ' <span class="term-easy">' + esc(SINSAL_EASY[s.name][lang]) + '</span>' : '') +
          ' <span class="badge">' + esc(pillarShort(s.pillar)) + ' ' + esc(s.matched || '') + '</span></h4>' +
          (s.basis ? '<p class="small">' + esc(t('basis')) + ': ' + glossEsc(s.basis) + '</p>' : '') +
          (s.note ? '<p class="small">' + glossEsc(s.note) + '</p>' : '') +
          (variants ? '<p class="small muted">' + esc(variants) + '</p>' : '') +
          (s.variants_note ? '<p class="small muted">' + esc(s.variants_note) + '</p>' : '') +
          '</div>';
      }).join('') + '</div>';
    }
    html += cardHtml(t('sinsalTitle'), secHint('secSinsal') + sinsalBody);

    /* 용신 후보 */
    var yongsin = saju.yongsin || {};
    var candidates = arr(yongsin.candidates).map(function (c) {
      return '<div class="mini-card"><h4><span class="badge badge-seal">' + esc(roleLabel(c.role)) +
        '</span> ' + esc(c.hanja || '') + ' ' + esc(c.element_ko || '') +
        ' <span class="muted small">(' + elementLabel(c.element) + ' · ' + numTrim(c.score) + ')</span></h4>' +
        listHtml(c.reasons) + '</div>';
    }).join('');
    html += cardHtml(t('yongsinTitle'),
      secHint('secYongsin') +
      '<div class="grid-2 section-gap">' + candidates + '</div>' +
      '<p>' + esc(t('gisin')) + ': <strong>' +
      (arr(yongsin.gisin).length ? elementList(yongsin.gisin) : esc(t('noGisin'))) + '</strong></p>' +
      (yongsin.note ? '<p class="small">' + glossEsc(yongsin.note) + '</p>' : '') +
      (yongsin.method ? '<p class="muted small">' + esc(yongsin.method) + '</p>' : ''));

    /* 지장간 표 */
    var hidden = saju.hidden_stems || {};
    var hiddenRows = PILLAR_KEYS.map(function (key) {
      var list = hidden[key];
      var cell = arr(list).map(function (h) {
        return esc(h.gan || '') + ' (' + elementLabel(h.element) + ', ' + esc(h.ten_god || '') +
          ', ' + esc(t('hiddenStemWeight')) + ' ' + numTrim(h.weight) + ')';
      }).join(' · ');
      return '<tr><td>' + esc(pillarLabel(key)) + ' ' + esc(pillars[key] || '—') + '</td><td>' +
        (cell || esc(t('noHourPillar'))) + '</td></tr>';
    }).join('');
    html += cardHtml(t('hiddenStemsTitle'),
      '<details class="more"><summary>' + esc(t('hiddenStemsOpen')) +
      '</summary><div class="details-body"><div class="table-wrap"><table><tbody>' +
      hiddenRows + '</tbody></table></div></div></details>');

    /* birth_info */
    var notes = arr(info.notes).concat(arr(saju.notes));
    html += cardHtml(t('birthInfoTitle'),
      '<p>' + esc(t('sajuYear')) + ': ' + esc(info.saju_year !== undefined ? info.saju_year : '-') +
      ' · ' + esc(t('utcOffset')) + ': ' + esc(info.utc_offset || '-') +
      ' · ' + esc(t('timeIncluded')) + ': ' + esc(info.time_included ? t('yes') : t('no')) + '</p>' +
      (info.month_term ? '<p>' + esc(t('solarTerm')) + ': ' + esc(info.month_term.name || '') +
        ' (' + esc(info.month_term.month || '') + ') ' + esc(info.month_term.at || '') + '</p>' : '') +
      (info.boundary ? '<p class="warn-text">' + esc(t('boundaryWarn')) + '</p>' : '') +
      (notes.length ? listHtml(notes) : ''));

    html += resultFoot(res.disclaimer);
    return html;
  }

  /* ---------- 내 이름 진단 렌더링 ---------- */
  function renderName(res) {
    resetGloss();
    var name = res.name || {};
    var html = '';
    html += '<div class="result-head"><div><h3>' + esc(name.full_hangul || '') +
      (name.full_hanja ? ' ' + esc(name.full_hanja) : '') + '</h3>' +
      '<p class="sub">' + esc(t('nameScoreHead')) + '</p>' +
      '<p class="sub small">' + esc(t('noRename')) + '</p></div>' +
      '<div class="score-box"><div class="score-num">' + num1(name.score) + '</div>' +
      '<div class="score-grade">' + esc(gradeLabel(name.grade)) +
      (lang === 'en' && name.grade ? ' (' + esc(name.grade) + ')' : '') +
      ' / ' + esc(name.score_max || 100) + '</div></div></div>';

    html += easySummaryName(res);

    html += cardHtml(t('breakdownTitle'), secHint('secNameBreakdown') + breakdownHtml(
      [['saju', 'factorSaju'], ['sound', 'factorSound'], ['suri', 'factorSuri'],
       ['meaning', 'factorMeaning'], ['fluency', 'factorFluency']],
      name.breakdown_100, name.max_100, name.status));

    /* 성씨 카드 */
    var surname = name.surname || {};
    var statusMap = {
      specified: 'statusSpecified', resolved_unique: 'statusResolved',
      ambiguous: 'statusAmbiguous', unknown: 'statusUnknown'
    };
    var surnameHanja = surname.hanja
      ? esc(surname.hanja)
      : '<span class="warn-text">' + esc(t('hanjaUnconfirmed')) + '</span>';
    html += cardHtml(t('surnameTitle'),
      '<p><strong>' + esc(surname.hangul || '') + '</strong> · ' + esc(t('surnameHanja')) + ': ' +
      surnameHanja +
      (surname.hanja_status ? ' <span class="badge">' +
        esc(t(statusMap[surname.hanja_status] || 'notApplicable')) + '</span>' : '') + '</p>' +
      (arr(surname.hanja_candidates).length
        ? '<p>' + esc(t('hanjaCandidates')) + ': <strong>' +
          esc(arr(surname.hanja_candidates).join('·')) + '</strong></p>' : '') +
      '<p class="small">' + esc(t('surnameCho')) + ' ' + esc(surname.cho || '-') +
      (surname.strokes ? ' · ' + esc(t('surnameStrokes')) + ' ' +
        esc(t('strokesFil')) + ' ' + esc(surname.strokes.fil) + ' / ' +
        esc(t('strokesWon')) + ' ' + esc(surname.strokes.won) : '') +
      ' · ' + esc(t('surnameElement')) + ' ' + elementLabel(surname.element) +
      ' · ' + esc(t('surnameSoundElement')) + ' ' + elementLabel(surname.sound_element) + '</p>');

    /* 음령오행 사슬 */
    var sound = name.sound || {};
    var syllables = String(name.full_hangul || '').split('');
    var chain = '';
    syllables.forEach(function (syl, i) {
      var cho = arr(sound.effective_chosung)[i] || arr(sound.chosung)[i] || '';
      var el = arr(sound.elements)[i];
      if (i > 0) {
        var pair = arr(sound.pairs)[i - 1] || {};
        chain += '<span class="arrow">→<br>' + esc(pair.relation_ko || pair.relation || '') +
          (pair.score !== undefined ? ' ' + numTrim(pair.score) : '') + '</span>';
      }
      chain += '<span class="node">' + esc(syl) + ' ' + esc(cho) +
        '<span class="node-sub">' + elementLabel(el) + '</span></span>';
    });
    html += cardHtml(t('soundTitle'),
      secHint('secSound') +
      '<div class="chain">' + chain + '</div>' +
      '<p class="small">' + esc(t('soundAverage')) + ' ' + numTrim(sound.average) +
      ' · ' + esc(t('fraction')) + ' ' + numTrim(sound.fraction) + '</p>');

    /* 수리 4격 */
    var suri = name.suri || {};
    if (suri.grids) {
      var gridCards = ['won', 'hyeong', 'i', 'jeong'].map(function (key) {
        var g = suri.grids[key] || {};
        return '<div class="mini-card"><h4>' + esc(g.label || key) + ' ' + esc(g.number) +
          (g.disputed ? ' <span class="badge badge-warn">' + esc(t('disputedBadge')) + '</span>' : '') +
          '</h4><p><strong>' + esc(g.name || '') + '</strong> · ' + esc(g.grade || '') +
          ' (' + esc(g.class || '') + ')</p>' +
          (g.stage ? '<p class="muted small">' + esc(g.stage) + '</p>' : '') + '</div>';
      }).join('');
      var other = suri.other_basis;
      var otherHtml = '';
      if (other) {
        var nums = other.numbers || {};
        otherHtml = '<p class="small">' + esc(t('otherBasis')) + ' (' +
          esc(other.basis === 'fil' ? t('strokesFil') : t('strokesWon')) + '): ' +
          ['won', 'hyeong', 'i', 'jeong'].map(function (k) { return esc(nums[k]); }).join(' · ') +
          ' · ' + esc(t('fraction')) + ' ' + numTrim(other.fraction) + '</p>';
      }
      html += cardHtml(t('suriTitle'),
        secHint('secSuri') +
        '<p class="small">' + esc(t('suriBasis')) + ': ' +
        esc(suri.basis === 'fil' ? t('strokesFil') : t('strokesWon')) +
        ' · ' + esc(t('fraction')) + ' ' + numTrim(suri.fraction) + '</p>' +
        '<div class="grid-4 section-gap">' + gridCards + '</div>' + otherHtml +
        (arr(suri.disputed_numbers).length
          ? '<p class="warn-text small">disputed: ' + esc(arr(suri.disputed_numbers).join(', ')) + '</p>' : ''));
    } else {
      html += cardHtml(t('suriTitle'),
        secHint('secSuri') +
        '<p>' + esc(suri.note || t('notApplicable')) + '</p>' +
        '<p class="muted small">' + esc(t('excluded')) + ' (not_applicable)</p>');
    }

    /* 사주 보완 */
    var sm = name.saju_match;
    if (sm && (sm.deficient_ordered || sm.covered_by_sound || sm.missed)) {
      html += cardHtml(t('sajuMatchTitle'),
        secHint('secSajuMatch') +
        '<p>' + esc(t('deficient')) + ': <strong>' + elementList(sm.deficient_ordered) + '</strong>' +
        ' · ' + esc(t('excess')) + ': ' + elementList(sm.excess) + '</p>' +
        '<p>' + esc(t('coveredBySound')) + ': ' + elementList(sm.covered_by_sound) +
        ' · ' + esc(t('coveredByElement')) + ': ' + elementList(sm.covered_by_element) + '</p>' +
        '<p>' + esc(t('missed')) + ': <strong>' + elementList(sm.missed) + '</strong></p>' +
        '<p class="small">' + esc(t('rawScore')) + ' ' + numTrim(sm.raw) +
        ' · ' + esc(t('fraction')) + ' ' + numTrim(sm.fraction) + '</p>');
    } else {
      html += cardHtml(t('sajuMatchTitle'),
        secHint('secSajuMatch') +
        '<p>' + esc((sm && sm.note) || t('sajuMatchNA')) + '</p>' +
        '<p class="muted small">' + esc(t('excluded')) + ' (not_applicable)</p>');
    }

    /* 한자 뜻·자원오행 */
    var meaning = name.meaning || {};
    if (meaning.total) {
      var meaningRows = arr(meaning.chars).map(function (c) {
        var el = c.element ? elementLabel(c.element) : esc(t('unknownElement'));
        return '<tr><td>' + esc(c.char || '') + '</td><td>' +
          esc([c.hun, c.meaning_en].filter(Boolean).join(' · ') || '-') + '</td><td>' +
          el + '</td></tr>';
      }).join('');
      html += cardHtml(t('meaningTitle'),
        secHint('secMeaning') +
        '<p>' + esc(t('meaningFilled')) + ' ' + esc(meaning.filled) + ' / ' + esc(meaning.total) +
        ' · ' + esc(t('elementsKnown')) + ' ' + esc(meaning.elements_known) +
        ' · ' + esc(t('elementsUnknown')) + ' ' + esc(meaning.elements_unknown) + '</p>' +
        '<div class="table-wrap"><table><thead><tr><th>' + esc(t('charCol')) + '</th><th>' +
        esc(t('hunCol')) + '</th><th>' + esc(t('elementCol')) + '</th></tr></thead><tbody>' +
        meaningRows + '</tbody></table></div>');
    } else {
      html += cardHtml(t('meaningTitle'),
        secHint('secMeaning') +
        '<p class="muted">' + esc(t('excluded')) + ' (not_applicable)</p>');
    }

    /* 발음 용이성 */
    var fluency = name.fluency || {};
    var penalties = arr(fluency.penalties).map(function (p) {
      return '<li>' + esc(p.pair || '') + ' ' + numTrim(p.delta) + ' — ' + glossEsc(p.reason || '') + '</li>';
    }).join('');
    html += cardHtml(t('fluencyTitle'),
      secHint('secFluency') +
      '<p>' + esc(t('rawScore')) + ' ' + numTrim(fluency.raw) + ' / 10 · ' +
      esc(t('fraction')) + ' ' + numTrim(fluency.fraction) + '</p>' +
      (penalties ? '<ul class="tight">' + penalties + '</ul>'
        : '<p>' + esc(t('fluencySmooth')) + '</p>'));

    /* 한자 풀이 */
    if (arr(name.chars).length) {
      var charRows = arr(name.chars).map(function (c) {
        return '<tr><td><strong>' + esc(c.char || '') + '</strong> ' + esc(c.hangul || '') +
          '</td><td>' + esc(c.reading || '-') + '</td><td>' +
          esc([c.hun, c.meaning_en].filter(Boolean).join(' · ') || '-') + '</td><td>' +
          (c.strokes ? esc(c.strokes.fil) + ' / ' + esc(c.strokes.won) : '-') + '</td><td>' +
          (c.element ? elementLabel(c.element) : esc(t('unknownElement'))) + '</td><td>' +
          esc(c.in_pool ? t('inPool') : t('outOfPool')) + '</td></tr>';
      }).join('');
      html += cardHtml(t('charsTitle'),
        '<div class="table-wrap"><table><thead><tr><th>' + esc(t('charCol')) + '</th><th>' +
        esc(t('readingCol')) + '</th><th>' + esc(t('hunCol')) + '</th><th>' +
        esc(t('strokesCol')) + '</th><th>' + esc(t('elementCol')) + '</th><th>' +
        esc(t('poolCol')) + '</th></tr></thead><tbody>' + charRows + '</tbody></table></div>');
    }

    html += '<div class="grid-2 section-gap">' +
      cardHtml(t('strengthsTitle'), listHtml(name.strengths)) +
      cardHtml(t('issuesTitle'), listHtml(name.issues)) + '</div>';
    html += cardHtml(t('improvementsTitle'), listHtml(name.improvements));
    if (arr(name.warnings).length) {
      html += cardHtml(t('warningsTitle'), listHtml(name.warnings));
    }
    if (arr(name.notes).length) {
      html += cardHtml(t('notesTitle'), listHtml(name.notes));
    }
    html += '<p><a class="kname-cta" href="https://kname.chorokong.com/" target="_blank" ' +
      'rel="noopener noreferrer">' + esc(t('knameCta')) + ' →</a></p>';
    html += resultFoot(res.disclaimer);
    return html;
  }

  /* ---------- 운세 렌더링 ---------- */
  function relationLine(r) {
    var target = r.pillar_stem || r.pillar_branch ||
      (arr(r.members).length ? arr(r.members).join('·') : '');
    return pillarShort(r.with) + (target ? ' ' + target : '') + ' ' +
      (r.relation || '') + (r.detail ? '(' + r.detail + ')' : '');
  }

  function renderFortune(res) {
    resetGloss();
    var fortune = res.fortune || {};
    var info = res.birth_info || {};
    var html = '';
    html += '<div class="result-head"><div><h3>' + esc(fortune.target_year) + ' ' +
      esc(fortune.year_pillar || '') + esc(t('fortuneHeadSuffix')) + '</h3>' +
      '<p class="sub">' + esc(t('yearPillar')) + ' ' + esc(fortune.year_pillar || '') +
      ' · ' + esc(t('stemTenGod')) + ' ' + esc(fortune.year_stem_ten_god || '') +
      ' · ' + esc(t('hiddenTenGods')) + ' ' + esc(fortune.year_branch_ten_god || '') + '</p>' +
      (info.month_term ? '<p class="sub small">' + esc(t('solarTerm')) + ' ' +
        esc(info.month_term.name || '') + ' ' + esc(info.month_term.at || '') + '</p>' : '') +
      '</div></div>';

    html += easySummaryFortune(res);

    /* 대운 */
    var daewun = fortune.daewun;
    if (!daewun || fortune.daewun_status === 'not_applicable') {
      html += cardHtml(t('daewunTitle'), secHint('secDaewun') + '<p>' + esc(t('daewunNoGender')) + '</p>');
    } else {
      var start = daewun.start || {};
      var currentIndex = daewun.current ? daewun.current.index : null;
      var periodCards = arr(daewun.periods).map(function (p) {
        var isCurrent = currentIndex !== null && p.index === currentIndex;
        return '<div class="mini-card' + (isCurrent ? ' is-current' : '') + '">' +
          '<p class="small muted">' + esc(p.index) + ' · ' + esc(p.start_year) + '–' + esc(p.end_year) +
          (isCurrent ? ' <span class="badge badge-seal">' + esc(t('daewunCurrent')) + '</span>' : '') + '</p>' +
          '<p class="daewun-pillar">' + esc(p.pillar || '') + '</p>' +
          '<p class="small">' + glossEsc(p.stem_ten_god || '') + ' · ' + glossEsc(p.branch_ten_god || '') +
          ' · ' + esc(t('daewunAge')) + ' ' + esc(p.start_age) + '</p></div>';
      }).join('');
      html += cardHtml(t('daewunTitle'),
        secHint('secDaewun') +
        '<p>' + esc(t('daewunDirection')) + ': <strong>' +
        esc(lang === 'en' ? (daewun.direction || '') : (daewun.direction_ko || daewun.direction || '')) +
        '</strong> · ' + esc(t('daewunSu')) + ' ' + esc(start.daewun_su) +
        ' (' + esc(start.years) + (lang === 'en' ? 'y ' : '년 ') + esc(start.months) +
        (lang === 'en' ? 'm' : '개월') + ')</p>' +
        (start.note ? '<p class="small">' + glossEsc(start.note) + '</p>' : '') +
        '<div class="daewun-grid section-gap">' + periodCards + '</div>' +
        (arr(daewun.notes).length ? listHtml(daewun.notes) : ''));
    }

    /* 세운 */
    var sewun = fortune.sewun || {};
    var sewunRelations = arr(sewun.relations).map(relationLine);
    var sewunSinsal = arr(sewun.sinsal).map(function (s) {
      return (s.name || '') + ' ' + (s.hanja || '') + ' ' + (s.matched || '') +
        (s.basis ? ' — ' + s.basis : '') + (s.note ? ' (' + s.note + ')' : '');
    });
    html += cardHtml(t('sewunTitle'),
      secHint('secSewun') +
      '<p><strong>' + esc(sewun.pillar || fortune.year_pillar || '') + '</strong> · ' +
      esc(t('stemTenGod')) + ' ' + glossEsc(sewun.stem_ten_god || fortune.year_stem_ten_god || '') +
      ' · ' + esc(t('hiddenTenGods')) + ' ' +
      glossEsc(sewun.branch_ten_god || fortune.year_branch_ten_god || '') + '</p>' +
      (sewun.summary ? '<p>' + glossEsc(sewun.summary) + '</p>' : '') +
      '<h4>' + esc(t('natalRelations')) + '</h4>' +
      (sewunRelations.length ? listHtml(sewunRelations)
        : '<p class="muted">' + esc(t('noRelations')) + '</p>') +
      '<h4>' + esc(t('sewunSinsal')) + '</h4>' +
      (sewunSinsal.length ? listHtml(sewunSinsal)
        : '<p class="muted">' + esc(t('noSinsal')) + '</p>'));

    /* 월운 */
    var monthCards = arr(fortune.monthly).map(function (m) {
      var rels = arr(m.relations_to_natal).map(relationLine);
      return '<div class="mini-card"><p class="small muted">' + esc(m.month) + esc(t('monthUnit')) +
        ' · ' + esc(m.term || '') + '</p>' +
        '<p class="month-pillar">' + esc(m.pillar || '') + '</p>' +
        '<p class="small">' + esc(m.start || '') + ' ~ ' + esc(m.end || '') + '</p>' +
        '<p class="small">' + glossEsc(m.stem_ten_god || '') + ' · ' + glossEsc(m.branch_ten_god || '') + '</p>' +
        '<p class="small">' + esc(t('monthlyRelation')) + ': ' +
        glossEsc(rels.length ? rels.join(', ') : t('noRelations')) + '</p>' +
        (m.note ? '<p class="small muted">' + glossEsc(m.note) + '</p>' : '') + '</div>';
    }).join('');
    html += cardHtml(t('monthlyTitle'), secHint('secMonthly') + '<div class="month-grid">' + monthCards + '</div>');

    /* 분야별 */
    var domains = fortune.domains || {};
    var domainKeys = [
      ['wealth', 'domainWealth'], ['career', 'domainCareer'],
      ['health', 'domainHealth'], ['relationships', 'domainRelationships']
    ];
    var domainCards = domainKeys.map(function (pair) {
      var d = domains[pair[0]] || {};
      var levelClass = d.level === '상승' ? 'badge-level-up'
        : (d.level === '주의' ? 'badge-level-warn' : '');
      return '<div class="card"><h3>' + esc(lang === 'en' ? t(pair[1]) : (d.title || t(pair[1]))) +
        ' <span class="badge ' + levelClass + '">' + esc(levelLabel(d.level)) +
        (lang === 'en' && d.level ? ' (' + esc(d.level) + ')' : '') + '</span></h3>' +
        (d.summary ? '<p>' + glossEsc(d.summary) + '</p>' : '') +
        listHtml(d.points) +
        '<p class="small muted">' + esc(t('basis')) + ': ' +
        glossEsc(arr(d.basis).join(' · ') || '-') + ' · ' + esc(t('domainScore')) + ' ' +
        esc(d.score !== undefined ? d.score : '-') + '</p>' +
        (d.disclaimer ? '<p class="small muted">' +
          esc(lang === 'en' ? t('footerDisclaimer') : d.disclaimer) + '</p>' : '') + '</div>';
    }).join('');
    html += '<section class="card"><h3>' + esc(t('domainsTitle')) + '</h3>' +
      '<div class="grid-2">' + domainCards + '</div></section>';

    if (arr(fortune.notes).length) {
      html += cardHtml(t('notesTitle'), listHtml(fortune.notes));
    }
    html += resultFoot(res.disclaimer);
    return html;
  }

  /* ---------- 궁합 렌더링 ---------- */
  function renderMatch(res) {
    resetGloss();
    var match = res.match || {};
    var html = '';
    var relationLabel = lang === 'en'
      ? t(match.relation === 'business' ? 'relationBusiness'
        : match.relation === 'general' ? 'relationGeneral' : 'relationLove')
      : (match.relation_ko || '');
    html += '<div class="result-head"><div><h3>' + esc(relationLabel) + '</h3>' +
      '<p class="sub">' + esc(t('matchScoreHead')) + ' · ' + esc(t('gradeKey')) + ': ' +
      esc(match.grade_key || '') + '</p></div>' +
      '<div class="score-box"><div class="score-num">' + num1(match.score) + '</div>' +
      '<div class="score-grade">' + esc(gradeLabel(match.grade)) +
      (lang === 'en' && match.grade ? ' (' + esc(match.grade) + ')' : '') +
      ' / ' + esc(match.score_max || 100) + '</div></div></div>';

    html += easySummaryMatch(res);

    html += cardHtml(t('matchBreakdownTitle'), secHint('secMatchBreakdown') + breakdownHtml(
      [['day_master', 'factorDayMaster'], ['branches', 'factorBranches'],
       ['elements', 'factorElements'], ['names', 'factorNames']],
      match.breakdown_100, match.max_100, match.status));

    /* 일간 카드 */
    var dm = match.day_master || {};
    function personDm(label, p) {
      p = p || {};
      return '<div class="mini-card"><h4>' + esc(label) + ' ' + esc(p.gan || '') +
        ' ' + esc(p.ko || '') + '</h4><p>' + elementLabel(p.element) + ' · ' +
        esc(p.yin_yang === 'yang' ? t('yang') : t('yin')) + '</p></div>';
    }
    html += cardHtml(t('dayMasterCardTitle'),
      secHint('secDayMasterCard') +
      '<div class="grid-2 section-gap">' + personDm(t('personA'), dm.a) +
      personDm(t('personB'), dm.b) + '</div>' +
      '<p>' + esc(t('relationWord')) + ': <strong>' + glossSpan(dm.relation || '') + '</strong>' +
      (dm.detail ? ' · ' + esc(dm.detail) : '') +
      ' · ' + esc(t('fraction')) + ' ' + numTrim(dm.fraction) + '</p>' +
      (dm.note ? '<p class="small muted">' + glossEsc(dm.note) + '</p>' : ''));

    /* 지지 관계 */
    var branches = match.branches || {};
    var pairCards = arr(branches.pairs).map(function (p) {
      var rels = arr(p.relations).map(function (r) {
        return glossSpan(r.name || '') + (r.detail ? esc('(' + r.detail + ')') : '');
      });
      return '<div class="mini-card"><h4>' + esc(p.label || '') + ' ' +
        esc(p.a || '') + '·' + esc(p.b || '') + '</h4>' +
        '<p>' + (rels.length ? rels.join(', ') : esc(t('noRelations'))) + '</p>' +
        '<p class="small">' + esc(t('pairScore')) + ' ' + numTrim(p.score) +
        ' · ' + esc(t('weight')) + ' ' + numTrim(p.weight) + '</p></div>';
    }).join('');
    var groups = arr(branches.group_relations).map(function (g) {
      return glossSpan(g.type || '') + ' ' + esc(g.name || g.detail || '') +
        (arr(g.members).length ? esc(' (' + arr(g.members).join('·') + ')') : '');
    });
    html += cardHtml(t('branchesTitle'),
      secHint('secBranches') +
      '<div class="grid-3 section-gap">' + pairCards + '</div>' +
      '<p>' + esc(t('groupRelations')) + ': <strong>' +
      (groups.length ? groups.join(', ') : esc(t('none'))) + '</strong></p>' +
      '<p class="small">' + esc(t('fraction')) + ' ' + numTrim(branches.fraction) + '</p>' +
      (branches.note ? '<p class="small muted">' + glossEsc(branches.note) + '</p>' : ''));

    /* 오행 보완 */
    var elements = match.elements || {};
    function filledList(list) {
      var items = arr(list).map(function (f) {
        return elementLabel(f.element) + ' (A ' + pct(f.a_ratio) + ' · B ' + pct(f.b_ratio) + ')';
      });
      return items.length ? items.join(', ') : t('noFilled');
    }
    function personElements(label, p) {
      p = p || {};
      var ratios = p.ratios || {};
      var ratioText = ELEMENTS.map(function (el) {
        return elementLabel(el) + ' ' + pct(ratios[el]);
      }).join(' · ');
      return '<div class="mini-card"><h4>' + esc(label) + ' · ' + elementLabel(p.day_element) +
        '</h4><p class="small">' + esc(t('deficient')) + ': ' + elementList(p.deficient_ordered) +
        ' · ' + esc(t('excess')) + ': ' + elementList(p.excess) + '</p>' +
        '<p class="small muted">' + ratioText + '</p></div>';
    }
    html += cardHtml(t('elementsMatchTitle'),
      secHint('secElementsMatch') +
      '<div class="grid-2 section-gap">' + personElements(t('personA'), elements.a) +
      personElements(t('personB'), elements.b) + '</div>' +
      '<p>' + esc(t('aFilledByB')) + ': <strong>' + filledList(elements.a_filled_by_b) + '</strong></p>' +
      '<p>' + esc(t('bFilledByA')) + ': <strong>' + filledList(elements.b_filled_by_a) + '</strong></p>' +
      '<p>' + esc(t('excessConflict')) + ': <strong>' +
      (arr(elements.excess_conflict).length ? elementList(elements.excess_conflict) : esc(t('noConflict'))) +
      '</strong> · ' + esc(t('fraction')) + ' ' + numTrim(elements.fraction) + '</p>' +
      (elements.note ? '<p class="small muted">' + glossEsc(elements.note) + '</p>' : ''));

    /* 이름 조화 */
    var names = match.names;
    if (!names) {
      html += cardHtml(t('namesMatchTitle'), secHint('secNamesMatch') + '<p>' + esc(t('namesNA')) + '</p>');
    } else {
      function personNames(label, p) {
        p = p || {};
        return '<div class="mini-card"><h4>' + esc(label) + ' ' + esc(p.name || '') +
          (p.hanja ? ' ' + esc(p.hanja) : '') + '</h4>' +
          '<p class="small">' + esc(t('factorSound')) + ': ' + elementList(p.sound_elements) +
          '<br>' + esc(t('elementCol')) + ': ' + elementList(p.hanja_elements) + '</p></div>';
      }
      var counts = names.counts || {};
      html += cardHtml(t('namesMatchTitle'),
        secHint('secNamesMatch') +
        '<div class="grid-2 section-gap">' + personNames(t('personA'), names.a) +
        personNames(t('personB'), names.b) + '</div>' +
        '<p>' + esc(t('pairCount')) + ' ' + esc(names.pair_count) +
        ' · ' + esc(t('countsForward')) + ' ' + esc(counts.forward) +
        ' · ' + esc(t('countsReverse')) + ' ' + esc(counts.reverse) +
        ' · ' + esc(t('countsSame')) + ' ' + esc(counts.same) +
        ' · ' + esc(t('countsControl')) + ' ' + esc(counts.control) + '</p>' +
        '<p class="small">' + esc(t('average')) + ' ' + numTrim(names.average) +
        ' · ' + esc(t('fraction')) + ' ' + numTrim(names.fraction) + '</p>' +
        (names.note ? '<p class="small muted">' + glossEsc(names.note) + '</p>' : ''));
    }

    html += '<div class="grid-2 section-gap">' +
      cardHtml(t('strengthsTitle'), listHtml(match.strengths)) +
      cardHtml(t('cautionsTitle'), listHtml(match.cautions)) + '</div>';
    var advice = match.advice || {};
    html += cardHtml(t('adviceTitle'),
      (advice.summary ? '<p>' + esc(advice.summary) + '</p>' : '') + listHtml(advice.tips));
    if (arr(match.notes).length) {
      html += cardHtml(t('notesTitle'), listHtml(match.notes));
    }
    html += resultFoot(match.disclaimer || res.disclaimer);
    return html;
  }

  /* ---------- 입력 검증·오류 처리 ---------- */
  function isValidDate(value) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    if (!m) return false;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
    var dt = new Date(Date.UTC(y, mo - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
  }
  function isValidTime(value) {
    var m = /^(\d{2}):(\d{2})$/.exec(value || '');
    if (!m) return false;
    return Number(m[1]) <= 23 && Number(m[2]) <= 59;
  }
  function checkBirth(value, requiredKey) {
    if (!value) return requiredKey || null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'errDateFormat';
    if (!isValidDate(value)) return 'errDateInvalid';
    return null;
  }
  function checkTime(value, birthValue) {
    if (!value) return null;
    if (!isValidTime(value)) return 'errTimeFormat';
    if (!birthValue) return 'errTimeWithoutBirth';
    return null;
  }
  function checkName(value, required) {
    if (!value) return required ? 'errNameRequired' : null;
    if (!/^[가-힣]+$/.test(value)) return 'errNameHangul';
    if (value.length < 2) return 'errNameShort';
    return null;
  }
  function checkHanja(nameValue, hanjaValue) {
    if (!hanjaValue) return null;
    if (!nameValue) return 'errHanjaWithoutName';
    if (!/^[㐀-䶿一-鿿豈-﫿]+$/.test(hanjaValue)) return 'errHanjaInvalid';
    if (hanjaValue.length !== nameValue.length) return 'errHanjaLength';
    return null;
  }
  function val(id) {
    var el = byId(id);
    return el ? String(el.value || '').trim() : '';
  }
  function setVal(id, value) {
    var el = byId(id);
    if (el) el.value = value;
  }

  /* Date and time fields are plain text inputs so the browser's native picker
     never shows a Korean-locale format (연도-월-일 / 오전·오후) in EN mode.
     Shorthand entries like 19900517 or 1990-5-7 are normalized to YYYY-MM-DD / HH:MM. */
  var DATE_FIELD_IDS = ['read-birth', 'name-birth', 'fortune-birth', 'match-a-birth', 'match-b-birth'];
  var TIME_FIELD_IDS = ['read-time', 'name-time', 'fortune-time', 'match-a-time', 'match-b-time'];
  function pad2(value) {
    return String(value).length < 2 ? '0' + value : String(value);
  }
  function normalizeDateValue(value) {
    var s = String(value || '').trim();
    if (!s) return '';
    var m = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/.exec(s);
    if (m) return m[1] + '-' + pad2(m[2]) + '-' + pad2(m[3]);
    if (/^\d{8}$/.test(s)) return s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6);
    return s;
  }
  function normalizeTimeValue(value) {
    var s = String(value || '').trim();
    if (!s) return '';
    var m = /^(\d{1,2})[:.](\d{1,2})$/.exec(s);
    if (m) return pad2(m[1]) + ':' + pad2(m[2]);
    if (/^\d{4}$/.test(s)) return s.slice(0, 2) + ':' + s.slice(2);
    if (/^\d{3}$/.test(s)) return '0' + s.charAt(0) + ':' + s.slice(1);
    return s;
  }
  function dateVal(id) { return normalizeDateValue(val(id)); }
  function timeVal(id) { return normalizeTimeValue(val(id)); }

  var RENDERERS = { read: renderRead, name: renderName, fortune: renderFortune, match: renderMatch };

  function showError(panel, error) {
    lastErrors[panel] = error;
    renderError(panel);
  }
  function renderError(panel) {
    var el = byId(panel + '-error');
    if (!el) return;
    var error = lastErrors[panel];
    if (!error) {
      el.textContent = '';
      el.hidden = true;
      return;
    }
    var message;
    if (error.key) {
      message = t(error.key);
    } else if (lang === 'ko' && error.koMessage) {
      message = error.koMessage;
    } else {
      message = t('err_' + (error.code || '')) !== 'err_' + (error.code || '')
        ? t('err_' + error.code) : t('errGeneric');
    }
    el.textContent = message;
    el.hidden = false;
  }
  function clearError(panel) {
    delete lastErrors[panel];
    renderError(panel);
  }
  function handleEngineError(panel, err) {
    showError(panel, {
      code: err && err.code ? err.code : null,
      koMessage: err && err.message ? err.message : null
    });
  }
  function showResult(panel, result) {
    lastResults[panel] = result;
    clearError(panel);
    var el = byId(panel + '-results');
    if (el) {
      el.innerHTML = RENDERERS[panel](result);
      el.hidden = false;
    }
  }
  /* ---------- API client (Issue #5) ----------
     API_BASE is the only place the API address lives. While it is empty the
     local mock below answers from docs/reference-outputs/*.json, so the four
     tabs work before deployment; set API_BASE to the deployed address and
     nothing else changes. */
  var API_BASE = '';
  var CLIENT_ID_KEY = 'saju-studio-client-id';
  var apiKey = '';
  var quotaRemaining = null;
  var quotaMode = 'trial';

  function randomId() {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
    var out = '';
    var cryptoObj = window.crypto || window.msCrypto;
    if (cryptoObj && cryptoObj.getRandomValues) {
      var buf = new Uint8Array(32);
      cryptoObj.getRandomValues(buf);
      for (var i = 0; i < buf.length; i++) out += chars.charAt(buf[i] % chars.length);
    } else {
      for (var j = 0; j < 32; j++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return out;
  }
  function clientId() {
    var id = null;
    try { id = window.localStorage && window.localStorage.getItem(CLIENT_ID_KEY); } catch (e) { id = null; }
    if (!id || !/^[A-Za-z0-9_-]{16,64}$/.test(id)) {
      id = randomId();
      try { if (window.localStorage) window.localStorage.setItem(CLIENT_ID_KEY, id); } catch (e2) { /* private mode */ }
    }
    return id;
  }
  function apiHeaders(hasBody) {
    var headers = { 'X-Client-Id': clientId() };
    if (hasBody) headers['Content-Type'] = 'application/json';
    if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;
    return headers;
  }
  function renderQuota() {
    var el = byId('quota-status');
    if (!el) return;
    if (quotaRemaining === null || quotaRemaining === undefined || isNaN(Number(quotaRemaining))) {
      el.textContent = t('quotaUnknown');
      return;
    }
    var key = quotaMode === 'key' ? 'quotaKeyRemaining' : 'quotaRemaining';
    el.textContent = t(key).replace('{n}', String(quotaRemaining));
  }
  function updateQuotaFromHeaders(headers) {
    if (!headers || !headers.get) return;
    var remaining = headers.get('X-Quota-Remaining');
    var mode = headers.get('X-Quota-Mode');
    if (remaining !== null && remaining !== undefined && remaining !== '') {
      quotaRemaining = Number(remaining);
    }
    if (mode) quotaMode = mode;
    renderQuota();
  }

  /* --- local mock (API_BASE === '') --- */
  var mockState = { used: 0, keyUsed: 0, key: '' };
  function mockResponse(status, body, remaining, mode) {
    return {
      status: status,
      ok: status >= 200 && status < 300,
      headers: {
        get: function (name) {
          var n = String(name).toLowerCase();
          if (n === 'x-quota-remaining') return String(remaining);
          if (n === 'x-quota-mode') return mode || 'trial';
          if (n === 'x-quota-app') return 'saju';
          if (n === 'x-quota-limit') return '100';
          if (n === 'x-quota-used') return String(100 - remaining);
          return null;
        }
      },
      json: function () { return Promise.resolve(body); }
    };
  }
  function mockReferenceFile(path, input) {
    if (path === '/v1/saju/read') return 'docs/reference-outputs/read_1990-05-17_0730.json';
    if (path === '/v1/saju/name') return 'docs/reference-outputs/name_kimseoyeon_1990-05-17_0730.json';
    if (path === '/v1/saju/fortune') {
      return input && input.gender === 'male'
        ? 'docs/reference-outputs/fortune_1990-05-17_0730_male_2027.json'
        : 'docs/reference-outputs/fortune_1990-05-17_0730_female_2027.json';
    }
    if (path === '/v1/saju/match') {
      return input && input.b && input.b.birth === '1992-01-01'
        ? 'docs/reference-outputs/match_kimseoyeon_vs_1992-01-01_love.json'
        : 'docs/reference-outputs/match_kimseoyeon_vs_ijihun_love.json';
    }
    return null;
  }
  function mockFetch(path, options) {
    options = options || {};
    var input = {};
    try { input = options.body ? JSON.parse(options.body) : {}; } catch (e) { input = {}; }
    var usingKey = !!(options.headers && options.headers.Authorization);
    var remaining = usingKey ? 100 - mockState.keyUsed : 100 - mockState.used;
    var mode = usingKey ? 'key' : 'trial';
    if (path.indexOf('/v1/quota') === 0) {
      return Promise.resolve(mockResponse(200, {
        mode: mode, tier: usingKey ? 'free' : 'trial', app: 'saju',
        limit: 100, limit_base: 100, bonus: 0, used: 100 - remaining,
        remaining: remaining, trial_exhausted: !usingKey && remaining <= 0,
        claim: { available: !usingKey && remaining <= 0, endpoint: '/v1/keys/claim', method: 'POST', fields: ['email', 'app'] }
      }, remaining, mode));
    }
    if (path === '/v1/saju/meta/ui') {
      return window.fetch('docs/data/interpretations_ko.json').then(function (res) {
        return res.json();
      }).then(function (data) {
        return mockResponse(200, { interpretations: {
          fortune: { rules: (data.fortune || {}).rules || {}, defaults: (data.fortune || {}).defaults || {} },
          match: { rules: (data.match || {}).rules || {} }
        } }, remaining, mode);
      });
    }
    if (path === '/v1/keys/claim') {
      if (!input.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.email)) {
        return Promise.resolve(mockResponse(400,
          { error: { code: 'INVALID_EMAIL', message: '이메일 주소를 확인해 주세요.' } }, remaining, mode));
      }
      if (mockState.used < 100) {
        return Promise.resolve(mockResponse(409,
          { error: { code: 'TRIAL_NOT_EXHAUSTED', message: '아직 무료 체험 횟수가 남아 있습니다.', remaining: 100 - mockState.used } },
          remaining, mode));
      }
      mockState.key = 'ck_free_mock_' + randomId().slice(0, 32);
      mockState.keyUsed = 0;
      return Promise.resolve(mockResponse(201, {
        key: mockState.key, key_id: 'key_free_mock', tier: 'free', app: 'all',
        limit: 100, bonus: 0, used: 0, remaining: 100, email: input.email,
        delivery: { sent: false, provider: 'none', reason: 'mock' },
        note: '키는 이 응답에 한 번만 표시됩니다. 안전하게 보관해 주세요.'
      }, 100, 'key'));
    }
    var file = mockReferenceFile(path, input);
    if (!file) {
      return Promise.resolve(mockResponse(404,
        { error: { code: 'NOT_FOUND', message: '없는 경로입니다.' } }, remaining, mode));
    }
    if (remaining <= 0) {
      return Promise.resolve(mockResponse(429, { error: {
        code: 'QUOTA_EXCEEDED', message: '무료 체험 100회를 다 쓰셨습니다.',
        claim_endpoint: '/v1/keys/claim'
      } }, 0, mode));
    }
    return window.fetch(file).then(function (res) { return res.json(); }).then(function (body) {
      if (usingKey) mockState.keyUsed += 1; else mockState.used += 1;
      return mockResponse(200, body, remaining - 1, mode);
    });
  }

  function apiFetch(path, options) {
    options = options || {};
    var headers = apiHeaders(!!options.body);
    var fetcher = window.__SAJU_MOCK_FETCH__ ||
      (API_BASE ? window.fetch : mockFetch);
    var url = API_BASE ? API_BASE + path : path;
    return fetcher(url, {
      method: options.method || (options.body ? 'POST' : 'GET'),
      headers: headers,
      body: options.body
    }).then(function (res) {
      updateQuotaFromHeaders(res && res.headers);
      return res.json().then(function (body) {
        if (res.status >= 200 && res.status < 300) return body;
        var err = (body && body.error) || {};
        var error = new Error(err.message || 'API error');
        error.code = err.code || null;
        error.status = res.status;
        error.body = body;
        throw error;
      });
    });
  }
  function refreshQuota() {
    return apiFetch('/v1/quota?app=saju').then(function (body) {
      if (body && body.remaining !== undefined) quotaRemaining = Number(body.remaining);
      if (body && body.mode) quotaMode = body.mode;
      renderQuota();
      return body;
    }).catch(function () { renderQuota(); });
  }
  function loadMetaUi() {
    return apiFetch('/v1/saju/meta/ui').then(function (body) {
      if (body && body.interpretations) {
        window.SAJU_RAW_DATA = window.SAJU_RAW_DATA || {};
        window.SAJU_RAW_DATA.interpretations = body.interpretations;
      }
      return body;
    }).catch(function () { return null; });
  }
  function showClaimPanel() {
    var panel = byId('claim-panel');
    if (panel) {
      panel.hidden = false;
      if (panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    var email = byId('claim-email');
    if (email && email.focus) email.focus();
  }
  function claimError(messageKey) {
    var el = byId('claim-error');
    if (!el) return;
    el.textContent = messageKey ? t(messageKey) : '';
    el.hidden = !messageKey;
  }
  function submitClaim() {
    var email = val('claim-email');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { claimError('errInvalidEmail'); return; }
    claimError(null);
    apiFetch('/v1/keys/claim', { body: JSON.stringify({ email: email, app: 'saju' }) })
      .then(function (body) {
        var result = byId('claim-result');
        var keyEl = byId('claim-key');
        if (keyEl) keyEl.textContent = body.key || '';
        if (result) result.hidden = false;
        setVal('api-key-input', body.key || '');
        if (body.remaining !== undefined) quotaRemaining = Number(body.remaining);
        quotaMode = 'key';
        renderQuota();
      })
      .catch(function (err) {
        if (err && err.code === 'RATE_LIMITED') claimError('errRateLimited');
        else if (err && err.code === 'INVALID_EMAIL') claimError('errInvalidEmail');
        else if (err && err.code === 'TRIAL_NOT_EXHAUSTED') claimError('errTrialNotExhausted');
        else claimError('errNetwork');
      });
  }
  function applyApiKey() {
    var key = val('api-key-input');
    if (!key) { claimError('errInvalidKey'); return; }
    apiKey = key;
    claimError(null);
    refreshQuota().then(function () {
      var status = byId('claim-copy-status');
      if (status) status.textContent = t('keyApplied');
      var result = byId('claim-result');
      if (result && byId('claim-key') && byId('claim-key').textContent) result.hidden = false;
    });
  }
  function copyClaimKey() {
    var keyEl = byId('claim-key');
    var key = keyEl ? keyEl.textContent : '';
    var status = byId('claim-copy-status');
    function done(ok) { if (status) status.textContent = t(ok ? 'claimCopied' : 'claimCopyFailed'); }
    if (window.navigator && window.navigator.clipboard && window.navigator.clipboard.writeText) {
      window.navigator.clipboard.writeText(key).then(function () { done(true); },
        function () { done(false); });
    } else {
      done(false);
    }
  }
  function setLoading(panel, loading) {
    var btn = byId(panel + '-submit');
    if (btn) {
      btn.disabled = !!loading;
      if (loading) {
        if (!btn.dataset) btn.dataset = {};
        if (!btn.dataset.label) btn.dataset.label = btn.textContent;
        btn.textContent = t('loading');
      } else if (btn.dataset && btn.dataset.label) {
        btn.textContent = btn.dataset.label;
      }
    }
    var results = byId(panel + '-results');
    if (loading && results) {
      results.innerHTML = '<p class="loading-note" role="status">' + esc(t('loading')) + '</p>';
      results.hidden = false;
    }
  }
  function submitApi(panel, path, input) {
    clearError(panel);
    setLoading(panel, true);
    return apiFetch(path, { body: JSON.stringify(input) })
      .then(function (result) {
        setLoading(panel, false);
        showResult(panel, result);
        return result;
      })
      .catch(function (err) {
        setLoading(panel, false);
        var results = byId(panel + '-results');
        if (results) { results.innerHTML = ''; results.hidden = true; }
        if (err && err.code === 'QUOTA_EXCEEDED') {
          quotaRemaining = 0;
          renderQuota();
          showError(panel, { key: 'errQuotaExceeded' });
          showClaimPanel();
        } else if (err && err.code === 'RATE_LIMITED') {
          showError(panel, { key: 'errRateLimited' });
        } else if (err && err.code && (err.status === 401 || err.status === 403)) {
          showError(panel, { key: 'errInvalidKey' });
          showClaimPanel();
        } else if (err && err.code) {
          handleEngineError(panel, err);
        } else {
          showError(panel, { key: 'errNetwork' });
        }
        return null;
      });
  }

  function addIf(obj, key, value) {
    if (value !== '' && value !== null && value !== undefined) obj[key] = value;
    return obj;
  }

  function submitRead() {
    var birth = dateVal('read-birth'), time = timeVal('read-time'), gender = val('read-gender');
    var error = checkBirth(birth, 'errBirthRequired') || checkTime(time, birth);
    if (error) { showError('read', { key: error }); return; }
    var input = addIf(addIf({ birth: birth }, 'time', time), 'gender', gender);
    return submitApi('read', '/v1/saju/read', input);
  }

  function submitName() {
    var name = val('name-full'), hanja = val('name-hanja');
    var birth = dateVal('name-birth'), time = timeVal('name-time');
    var error = checkName(name, true) || checkHanja(name, hanja) ||
      checkBirth(birth, null) || checkTime(time, birth);
    if (error) { showError('name', { key: error }); return; }
    var input = { name: name, strokes: val('name-strokes') || 'won',
      dialect: val('name-dialect') || 'mainstream',
      pronunciation: val('name-pronunciation') || 'link' };
    addIf(addIf(addIf(input, 'hanja', hanja), 'birth', birth), 'time', time);
    return submitApi('name', '/v1/saju/name', input);
  }

  function submitFortune() {
    var birth = dateVal('fortune-birth'), time = timeVal('fortune-time');
    var gender = val('fortune-gender'), yearText = val('fortune-year');
    var error = checkBirth(birth, 'errBirthRequired') || checkTime(time, birth);
    var year = yearText === '' ? 2027 : Number(yearText);
    if (!error && (!/^\d+$/.test(yearText || '2027') || year < 1900 || year > 2100)) {
      error = 'errYear';
    }
    if (error) { showError('fortune', { key: error }); return; }
    var input = addIf(addIf({ birth: birth, year: year }, 'time', time), 'gender', gender);
    return submitApi('fortune', '/v1/saju/fortune', input);
  }

  function personInput(prefix) {
    var person = { birth: dateVal(prefix + '-birth') };
    addIf(addIf(addIf(addIf(person, 'time', timeVal(prefix + '-time')),
      'gender', val(prefix + '-gender')), 'name', val(prefix + '-name')),
      'hanja', val(prefix + '-hanja'));
    return person;
  }
  function submitMatch() {
    var aBirth = dateVal('match-a-birth'), bBirth = dateVal('match-b-birth');
    var error = checkBirth(aBirth, 'errBirthARequired') ||
      checkTime(timeVal('match-a-time'), aBirth) ||
      checkName(val('match-a-name'), false) ||
      checkHanja(val('match-a-name'), val('match-a-hanja')) ||
      checkBirth(bBirth, 'errBirthBRequired') ||
      checkTime(timeVal('match-b-time'), bBirth) ||
      checkName(val('match-b-name'), false) ||
      checkHanja(val('match-b-name'), val('match-b-hanja'));
    if (error) { showError('match', { key: error }); return; }
    return submitApi('match', '/v1/saju/match', {
      a: personInput('match-a'), b: personInput('match-b'),
      relation: val('match-relation') || 'love',
      dialect: val('match-dialect') || 'mainstream',
      pronunciation: val('match-pronunciation') || 'link'
    });
  }

  var SUBMITS = { read: submitRead, name: submitName, fortune: submitFortune, match: submitMatch };

  function fillSample(panel) {
    if (panel === 'read') {
      setVal('read-birth', '1990-05-17'); setVal('read-time', '07:30');
      setVal('read-gender', 'female');
    } else if (panel === 'name') {
      setVal('name-full', '김서연'); setVal('name-hanja', '金瑞妍');
      setVal('name-birth', '1990-05-17'); setVal('name-time', '07:30');
      setVal('name-strokes', 'won'); setVal('name-dialect', 'mainstream');
      setVal('name-pronunciation', 'link');
    } else if (panel === 'fortune') {
      setVal('fortune-birth', '1990-05-17'); setVal('fortune-time', '07:30');
      setVal('fortune-gender', 'female'); setVal('fortune-year', '2027');
    } else if (panel === 'match') {
      setVal('match-a-birth', '1990-05-17'); setVal('match-a-time', '07:30');
      setVal('match-a-gender', 'female'); setVal('match-a-name', '김서연');
      setVal('match-a-hanja', '金瑞妍');
      setVal('match-b-birth', '1992-02-01'); setVal('match-b-time', '12:00');
      setVal('match-b-gender', 'male'); setVal('match-b-name', '이지훈');
      setVal('match-b-hanja', '李智勳');
      setVal('match-relation', 'love'); setVal('match-dialect', 'mainstream');
      setVal('match-pronunciation', 'link');
    }
    SUBMITS[panel]();
  }

  /* ---------- 탭·언어 ---------- */
  function activateTab(tabName) {
    var tabs = document.querySelectorAll('.studio-tab');
    Array.prototype.forEach.call(tabs, function (tab) {
      var isActive = tab.getAttribute('data-tab') === tabName;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    ['read', 'name', 'fortune', 'match'].forEach(function (panel) {
      var el = byId('panel-' + panel);
      if (el) el.hidden = panel !== tabName;
    });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = lang === 'en'
      ? 'Saju Studio — Saju Reading · Name Diagnosis · 2027 Fortune · Compatibility'
      : 'Saju Studio — 사주풀이 · 내 이름 진단 · 2027 운세 · 궁합 무료 데모';
    var toggle = byId('lang-toggle');
    if (toggle) {
      toggle.textContent = lang === 'ko' ? 'EN' : 'KO';
      if (toggle.setAttribute) toggle.setAttribute('aria-label', t('langToggleAria'));
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta && meta.setAttribute) meta.setAttribute('content', t('metaDescription'));
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-i18n-placeholder]'), function (el) {
        var text = t(el.getAttribute('data-i18n-placeholder'));
        el.placeholder = text;
        if (el.setAttribute) el.setAttribute('placeholder', text);
      });
    renderQuota();
    ['read', 'name', 'fortune', 'match'].forEach(function (panel) {
      var submitBtn = byId(panel + '-submit');
      if (submitBtn && submitBtn.dataset) delete submitBtn.dataset.label;
      renderError(panel);
      if (lastResults[panel]) {
        var el = byId(panel + '-results');
        if (el) {
          el.innerHTML = RENDERERS[panel](lastResults[panel]);
          el.hidden = false;
        }
      }
    });
  }

  function init() {
    var tabs = document.querySelectorAll('.studio-tab');
    Array.prototype.forEach.call(tabs, function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-tab'));
      });
      tab.addEventListener('keydown', function (event) {
        var names = ['read', 'name', 'fortune', 'match'];
        var next = null;
        if (event.key === 'ArrowRight') next = names[(index + 1) % names.length];
        if (event.key === 'ArrowLeft') next = names[(index + names.length - 1) % names.length];
        if (event.key === 'Home') next = names[0];
        if (event.key === 'End') next = names[names.length - 1];
        if (next) {
          event.preventDefault();
          activateTab(next);
          var nextTab = byId('tab-' + next);
          if (nextTab && nextTab.focus) nextTab.focus();
        }
      });
    });
    ['read', 'name', 'fortune', 'match'].forEach(function (panel) {
      var form = byId(panel + '-form');
      if (form) {
        form.addEventListener('submit', function (event) {
          if (event && event.preventDefault) event.preventDefault();
          SUBMITS[panel]();
        });
      }
      var sample = byId(panel + '-sample');
      if (sample) {
        sample.addEventListener('click', function () { fillSample(panel); });
      }
    });
    DATE_FIELD_IDS.forEach(function (id) {
      var el = byId(id);
      if (el && el.addEventListener) {
        el.addEventListener('blur', function () {
          var normalized = normalizeDateValue(el.value);
          if (normalized !== el.value) el.value = normalized;
        });
      }
    });
    TIME_FIELD_IDS.forEach(function (id) {
      var el = byId(id);
      if (el && el.addEventListener) {
        el.addEventListener('blur', function () {
          var normalized = normalizeTimeValue(el.value);
          if (normalized !== el.value) el.value = normalized;
        });
      }
    });
    var toggle = byId('lang-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        lang = lang === 'ko' ? 'en' : 'ko';
        applyLang();
      });
    }
    /* Inline term help: hover/focus shows on desktop, tap toggles on touch. */
    function closeGloss(except) {
      Array.prototype.forEach.call(document.querySelectorAll('.gloss-term.is-open'), function (el) {
        if (el !== except) {
          el.classList.remove('is-open');
          el.removeAttribute('aria-expanded');
        }
      });
    }
    function placeGloss(el) {
      var tip = el.querySelector ? el.querySelector('.gloss-tip') : null;
      if (!tip || !tip.getBoundingClientRect) return;
      tip.style.left = '50%';
      el.classList.remove('is-below');
      var rect = tip.getBoundingClientRect();
      var vw = document.documentElement.clientWidth || window.innerWidth || 0;
      if (rect.top < 4) el.classList.add('is-below');
      if (rect.left < 8) tip.style.left = 'calc(50% + ' + Math.round(8 - rect.left) + 'px)';
      else if (rect.right > vw - 8) tip.style.left = 'calc(50% - ' + Math.round(rect.right - (vw - 8)) + 'px)';
    }
    function glossTarget(event) {
      var node = event && event.target;
      if (!node || !node.closest) return null;
      return node.closest('.gloss-term');
    }
    function toggleGloss(el, event) {
      if (event && event.preventDefault) event.preventDefault();
      var open = el.classList.toggle('is-open');
      if (open) {
        closeGloss(el);
        el.setAttribute('aria-expanded', 'true');
        placeGloss(el);
      } else {
        el.removeAttribute('aria-expanded');
      }
    }
    if (document.addEventListener) {
      document.addEventListener('click', function (event) {
        var el = glossTarget(event);
        if (!el) { closeGloss(null); return; }
        toggleGloss(el, event);
      });
      document.addEventListener('keydown', function (event) {
        var el = glossTarget(event);
        if (!el) return;
        if (event.key === 'Enter' || event.key === ' ') toggleGloss(el, event);
        else if (event.key === 'Escape') { el.classList.remove('is-open'); el.removeAttribute('aria-expanded'); }
      });
      document.addEventListener('mouseover', function (event) {
        var el = glossTarget(event);
        if (el) placeGloss(el);
      });
      document.addEventListener('focusin', function (event) {
        var el = glossTarget(event);
        if (el) placeGloss(el);
      });
    }
    var claimBtn = byId('claim-submit');
    if (claimBtn) claimBtn.addEventListener('click', submitClaim);
    var applyBtn = byId('api-key-apply');
    if (applyBtn) applyBtn.addEventListener('click', applyApiKey);
    var copyBtn = byId('claim-copy');
    if (copyBtn) copyBtn.addEventListener('click', copyClaimKey);
    activateTab('read');
    applyLang();
    loadMetaUi();
    refreshQuota();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
