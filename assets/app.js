/* Saju Studio UI: tabs, forms, i18n, result rendering.
   All calculation happens in the browser via window.SajuEngine.
   User input is never sent anywhere and never stored. */
(function () {
  'use strict';

  var STR = {
    ko: {
      brandSub: '사주 · 이름 · 운세 · 궁합 스튜디오',
      metaDescription: '생년월일시로 사주풀이, 내 이름 진단, 2027 운세, 궁합을 브라우저 안에서 바로 계산하는 무료 데모입니다. 입력한 내용은 전송·저장되지 않습니다.',
      langToggleAria: 'Switch to English',
      heroEyebrow: '전통 사주·성명학 참고 데모',
      heroTitle: '내 사주와 이름, 2027년의 흐름을 한자리에서',
      heroLead: '생년월일시와 이름을 입력하면 사주 4주부터 이름 진단, 2027 운세, 두 사람의 궁합까지 브라우저 안에서 바로 계산합니다.',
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
      birthDatePlaceholder: '예: 19900517 (숫자만 입력)', birthTimePlaceholder: '예: 0730 (숫자만 입력)',
      hanjaPickButton: '한자 고르기', hanjaPickClear: '지우기', hanjaPickClose: '닫기',
      hanjaPickSurname: '성', hanjaPickHint: '음절을 눌러 후보를 보고, 한자를 누르면 입력칸에 바로 들어갑니다.',
      hanjaPickRemaining: '아직 고르지 않은 음절: ', hanjaPickDone: '모든 음절을 골랐습니다.',
      hanjaPickNoCandidate: '이 음의 후보 한자가 표에 없습니다 — 직접 입력해 주세요.',
      hanjaPickAria: '한자 고르기 패널', hanjaPickStrokes: '획',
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
      privacyNote: '입력한 내용은 브라우저 밖으로 전송되지 않고 어디에도 저장되지 않습니다.',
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
      errEngine: '계산 엔진을 불러오지 못했습니다. 페이지를 새로고침해 주세요.',
      errGeneric: '입력값을 확인해 주세요.',
      err_BAD_DATE: '날짜는 YYYY-MM-DD 형식으로 입력해 주세요.',
      err_BAD_TIME: '시각은 HH:MM 형식으로 입력해 주세요.',
      err_BAD_NAME: '한글 이름만 입력해 주세요.',
      err_BAD_HANJA: '한자 길이가 이름과 같아야 합니다.',
      err_BAD_RELATION: '관계 모드를 확인해 주세요.',
      err_MISSING_BIRTH: '생년월일을 입력해 주세요.',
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
      /* shorts 3-cut result */
      shortsTitle: '3컷 요약', shortsGood: '잘하는 것', shortsWatch: '조심할 것',
      shortsToday: '오늘 바로 할 1가지',
      detailsSummary: '원국표·십성·대운·전문 근거 자세히 보기',
      topicPersonality: '성격', topicMoney: '돈', topicWork: '일·공부',
      topicRelations: '관계', topicBalanceTip: '기운 균형 팁',
      nameGood: '좋은 점', nameWeak: '아쉬운 점',
      matchGood: '잘 맞는 점', matchClash: '부딪히는 점', matchTip: '관계 팁',
      bestMonths: '베스트 3개월', carefulMonths: '조심 3개월',
      monthSummaryNote: '12개월 전체는 아래 접힌 영역에서 달별로 볼 수 있어요.',
      practicalTips: '실천 팁', yearOneLine: '한 줄 총평',
      disputedNumbers: '출처가 갈리는 수', branchTenGod: '지지 십성',
      birthSolarTerm: '출생 절입', primaryDeficientMain: '가장 부족',
      methodSimple: '간단 가중 방식 v1',
      culturalNote: '점수는 문화적 참고일 뿐, 이름의 가치를 판단하지 않습니다.',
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
      otherBasis: '다른 획수 기준', disputedBadge: '출처가 갈리는 수',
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
      matchScoreHead: '궁합 결과', matchBreakdownTitle: '4요소 점수',
      factorDayMaster: '일간', factorBranches: '지지 관계',
      factorElements: '오행 상호 보완', factorNames: '이름 조화',
      dayMasterCardTitle: '일간 카드', relationWord: '관계',
      branchesTitle: '지지 관계', groupRelations: '삼합·방합 그룹', pairScore: '쌍 점수', weight: '가중치',
      elementsMatchTitle: '오행 상호 보완',
      aFilledByB: 'A의 부족 오행을 B가 채움', bFilledByA: 'B의 부족 오행을 A가 채움',
      excessConflict: '과다 오행 충돌', noFilled: '채워 주는 부족 오행 없음', noConflict: '충돌 없음',
      namesMatchTitle: '이름 조화', namesNA: '두 사람 이름이 모두 입력되지 않아 이름 조화를 제외(재정규화)했습니다.',
      pairCount: '비교한 쌍', countsForward: '순방향 상생', countsReverse: '역방향 상생',
      countsSame: '같은 오행', countsControl: '상극', average: '평균',
      personA: 'A', personB: 'B'
    },
    en: {
      brandSub: 'Saju · Name · Fortune · Compatibility Studio',
      metaDescription: 'Calculate your saju reading, name diagnosis, 2027 fortune, and compatibility right in your browser — a free demo. Your input is never sent or stored.',
      langToggleAria: 'Switch to Korean',
      heroEyebrow: 'Traditional saju & name-study reference demo',
      heroTitle: 'Your saju, your name, and the flow of 2027 in one place',
      heroLead: 'Enter a birth date and name to calculate the four pillars, a name diagnosis, the 2027 fortune, and compatibility — entirely inside your browser.',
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
      birthDatePlaceholder: 'e.g. 19900517 (digits only)', birthTimePlaceholder: 'e.g. 0730 (digits only)',
      hanjaPickButton: 'Pick Hanja', hanjaPickClear: 'Clear', hanjaPickClose: 'Close',
      hanjaPickSurname: 'surname', hanjaPickHint: 'Tap a syllable to see candidates, then tap a hanja to fill the field.',
      hanjaPickRemaining: 'Syllables not picked yet: ', hanjaPickDone: 'All syllables picked.',
      hanjaPickNoCandidate: 'No candidate hanja for this syllable in the table — please type it directly.',
      hanjaPickAria: 'Hanja picker panel', hanjaPickStrokes: ' strokes',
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
      privacyNote: 'Your input is never sent outside your browser and is not stored anywhere.',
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
      errEngine: 'The calculation engine could not be loaded. Please refresh the page.',
      errGeneric: 'Please check your input.',
      err_BAD_DATE: 'Please enter a valid date (YYYY-MM-DD).',
      err_BAD_TIME: 'Please enter a valid time (HH:MM).',
      err_BAD_NAME: 'Please enter a Korean (Hangul) name only.',
      err_BAD_HANJA: 'The hanja must have the same length as the name.',
      err_BAD_RELATION: 'Please check the relationship mode.',
      err_MISSING_BIRTH: 'Please enter your birth date.',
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
      /* shorts 3-cut result */
      shortsTitle: 'Your 3-cut summary', shortsGood: "What you're good at", shortsWatch: 'Watch out for',
      shortsToday: 'Do this today',
      detailsSummary: 'See the full chart, ten gods, daewun and technical details',
      topicPersonality: 'Personality', topicMoney: 'Money', topicWork: 'Work & study',
      topicRelations: 'Relationships', topicBalanceTip: 'Balance tip',
      nameGood: 'Good points', nameWeak: 'Weaker points',
      matchGood: 'What fits well', matchClash: 'Where you clash', matchTip: 'Relationship tips',
      bestMonths: 'Best months', carefulMonths: 'Months to be careful',
      monthSummaryNote: 'All 12 months are listed month by month in the folded section below.',
      practicalTips: 'Practical tips', yearOneLine: 'The year in one line',
      disputedNumbers: 'Counts disputed across sources', branchTenGod: 'Branch ten god',
      birthSolarTerm: 'Born at solar term', primaryDeficientMain: 'main',
      methodSimple: 'Simple weighting v1',
      culturalNote: 'Scores are a cultural reference, not a judgment of a name’s worth.',
      /* section hints & term help */
      secFourPillars: 'Four pillars — two characters each for your birth year, month, day, and hour. The day pillar (birth day · you) represents you.',
      secElements: 'How much of each of the five elements (Wood, Fire, Earth, Metal, Water) your chart holds. Adding what is low and easing what is high brings balance.',
      secTenGods: 'The ten gods name the role each element plays relative to your day master (you).',
      tenGodsLegend: 'The ten gods in plain words',
      secStrength: 'How much strength your day master has in the chart. Strong means you push forward on your own; balanced means an even footing; weak means you shine with support and backing around you.',
      strengthBasis: 'How the strength score is built',
      secGongmang: 'Gongmang are “empty” branches — places where the energy there is read as not fully filled in.',
      secSinsal: 'Sinsal are named “stars” that flag traits or tendencies. E.g. Yeokma (movement, activity), Dohwa (charm, popularity), Hwagae (art, learning), Cheoneul-gwiin (a helpful benefactor).',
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
      relationLegend: 'Terms at a glance — six-harmony, triple harmony and directional harmony are harmonious pairings; clash, punishment, harm and break are friction signals; wonjin is a subtle mutual aversion.',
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
      fortuneHeadSuffix: ' Fortune', yearPillar: 'Year pillar',
      daewunTitle: 'Daewun (10-year flow)', daewunDirection: 'Direction', daewunSu: 'Daewun number',
      daewunCurrent: 'Current period', daewunAge: 'Starting age', daewunPeriod: 'Period',
      daewunNoGender: 'Enter a gender to calculate daewun. Without it, daewun is excluded.',
      sewunTitle: "Sewun (this year's flow)", sewunSummary: 'Year summary', natalRelations: 'Relations to the natal chart',
      sewunSinsal: 'Year sinsal', noRelations: 'No prominent relations.',
      monthlyTitle: 'Monthly flow (month by month)', monthUnit: '', monthlyRelation: 'Natal relations',
      domainsTitle: 'Life domains', domainWealth: 'Wealth', domainCareer: 'Career & business',
      domainHealth: 'Health', domainRelationships: 'Relationships',
      levelUp: 'Rising', levelStable: 'Stable', levelCaution: 'Caution', levelChange: 'Changing',
      domainScore: 'Rule score', notesTitle: 'Notes',
      matchScoreHead: 'Compatibility result', matchBreakdownTitle: 'Four-factor score',
      factorDayMaster: 'Day masters', factorBranches: 'Branch relations',
      factorElements: 'Element complement', factorNames: 'Name harmony',
      dayMasterCardTitle: 'Day-master card', relationWord: 'Relation',
      branchesTitle: 'Branch relations', groupRelations: 'Triple / directional groups', pairScore: 'Pair score', weight: 'weight',
      elementsMatchTitle: 'Element complement',
      aFilledByB: "B fills A's deficient elements", bFilledByA: "A fills B's deficient elements",
      excessConflict: 'Excess-element conflict', noFilled: 'No deficient element filled', noConflict: 'No conflict',
      namesMatchTitle: 'Name harmony', namesNA: 'Both names are needed, so name harmony was excluded (renormalized).',
      pairCount: 'Pairs compared', countsForward: 'Generating (forward)', countsReverse: 'Generating (reverse)',
      countsSame: 'Same element', countsControl: 'Overcoming', average: 'Average',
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
    '겁재': { ko: '나와 같은데 주도권을 다투는 기운', en: 'same element, competing' },
    '식신': { ko: '내가 낳아 주는 기운', en: 'what you produce' },
    '상관': { ko: '내가 낳아 밖으로 드러내는 기운', en: 'what you produce outwardly' },
    '편재': { ko: '내가 다루는 큰·유동 재물', en: 'large, mobile wealth' },
    '정재': { ko: '내가 다루는 안정된 재물', en: 'steady wealth' },
    '편관': { ko: '나를 누르는 강한 기운', en: 'strong pressure on you' },
    '정관': { ko: '나를 바르게 다스리는 기운', en: 'orderly control' },
    '편인': { ko: '치우친 듯 나를 돕는 기운', en: 'unconventional support' },
    '정인': { ko: '바르게 나를 돕는 기운', en: 'proper support' },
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
    '상생': { ko: '서로 북돋아 주는 관계', en: 'generating — one feeds the other' },
    '상극': { ko: '서로 누르고 깎는 관계', en: 'overcoming — one controls the other' },
    '상비': { ko: '같은 오행끼리 나란히 있음', en: 'same element side by side' },
    '원진': { ko: '서로 꺼리는 미묘한 관계', en: 'wonjin — a subtle mutual aversion' },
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
    '육합': 'six-harmony', '삼합': 'triple harmony', '반합': 'half triple harmony', '방합': 'directional harmony',
    '천간 합': 'stem combination', '천간 충': 'stem clash', '상생': 'generating', '상극': 'overcoming',
    '같은 오행': 'same element', '충': 'clash', '형': 'punishment', '원진': 'wonjin', '해': 'harm',
    '파': 'break', '비화': 'same element'
  };
  var BRANCH_LABEL_EN = {
    '일지(배우자궁)': 'Day branch (spouse palace)', '일지': 'Day branch',
    '월지': 'Month branch', '연지': 'Year branch'
  };
  function capFirst(text) {
    var s = String(text || '');
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }
  var JAMO_ROM = {
    'ㄱ': 'g/k', 'ㄲ': 'kk', 'ㄴ': 'n', 'ㄷ': 'd/t', 'ㄸ': 'tt', 'ㄹ': 'r/l',
    'ㅁ': 'm', 'ㅂ': 'b/p', 'ㅃ': 'pp', 'ㅅ': 's', 'ㅆ': 'ss', 'ㅇ': 'ng',
    'ㅈ': 'j', 'ㅉ': 'jj', 'ㅊ': 'ch', 'ㅋ': 'k', 'ㅌ': 't', 'ㅍ': 'p', 'ㅎ': 'h'
  };
  function jamoRomList(list) {
    return String(list || '').split('·').map(function (j) {
      return JAMO_ROM[j] ? j + ' (' + JAMO_ROM[j] + ')' : j;
    }).join('·');
  }
  function choText(cho) {
    if (lang === 'en' && JAMO_ROM[cho]) return cho + ' (' + JAMO_ROM[cho] + ')';
    return cho || '';
  }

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
      return TEN_GOD_EN[entry.names[0]] || entry.names[0];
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
  function cardHtmlRich(titleHtml, body) {
    return '<section class="card"><h3>' + titleHtml + '</h3>' + body + '</section>';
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

  /* ================= Shorts-style 3-cut result (Issue #14) =================
     Cut 1: deterministic nickname + exactly 3 hashtags.
     Cut 2: three plain lines (good at / watch out / do today).
     Cut 3: fixed topic cards per tab.
     No hanja or technical terms on this first screen; every detail card
     moves into the folded <details> below (see detailsWrap). All wording
     is derived from the current result object only — no randomness, no
     network, no new data. KO and EN share the same structure and numbers. */
  var GAN_NICK = {
    '甲': { ko: '곧은 개척자', en: 'Straightforward Pioneer', tagKo: '곧은개척자', tagEn: 'StraightforwardPioneer' },
    '乙': { ko: '유연한 적응왕', en: 'Flexible Adapter', tagKo: '유연한적응왕', tagEn: 'FlexibleAdapter' },
    '丙': { ko: '밝은 분위기메이커', en: 'Bright Mood-Maker', tagKo: '밝은분위기메이커', tagEn: 'BrightMoodMaker' },
    '丁': { ko: '따뜻한 촛불', en: 'Warm Candlelight', tagKo: '따뜻한촛불', tagEn: 'WarmCandlelight' },
    '戊': { ko: '든든한 산', en: 'Steady Mountain', tagKo: '든든한산', tagEn: 'SteadyMountain' },
    '己': { ko: '품어 주는 정원', en: 'Nurturing Garden', tagKo: '품어주는정원', tagEn: 'NurturingGarden' },
    '庚': { ko: '단단한 바위', en: 'Solid Rock', tagKo: '단단한바위', tagEn: 'SolidRock' },
    '辛': { ko: '빛나는 보석', en: 'Shining Jewel', tagKo: '빛나는보석', tagEn: 'ShiningJewel' },
    '壬': { ko: '바다 같은 전략가', en: 'Ocean Strategist', tagKo: '바다같은전략가', tagEn: 'OceanStrategist' },
    '癸': { ko: '촉촉한 이슬', en: 'Gentle Dew', tagKo: '촉촉한이슬', tagEn: 'GentleDew' }
  };
  var SEASON_NICK = {
    spring: { ko: '봄의 ', en: 'Spring ' }, summer: { ko: '여름의 ', en: 'Summer ' },
    autumn: { ko: '가을의 ', en: 'Autumn ' }, winter: { ko: '겨울의 ', en: 'Winter ' }
  };
  var STRENGTH_TAG = {
    '신강': { ko: '한번꽂히면끝', en: 'AllOrNothing' },
    '중화': { ko: '균형잡힌페이스', en: 'SteadyPace' },
    '신약': { ko: '함께할때강함', en: 'StrongerTogether' }
  };
  var ELEMENT_TAG = {
    wood: { ko: '목기운필요', en: 'AddWood' }, fire: { ko: '화기운필요', en: 'AddFire' },
    earth: { ko: '토기운필요', en: 'AddEarth' }, metal: { ko: '금기운필요', en: 'AddMetal' },
    water: { ko: '수기운필요', en: 'AddWater' }
  };
  var ELEMENT_PLAIN = {
    wood: { ko: '초록 기운', en: 'green, growing energy' },
    fire: { ko: '밝은 기운', en: 'bright, warm energy' },
    earth: { ko: '차분한 기운', en: 'calm, grounded energy' },
    metal: { ko: '단단한 기운', en: 'firm, tidy energy' },
    water: { ko: '촉촉한 기운', en: 'cool, flowing energy' }
  };
  var ELEMENT_TODAY = {
    wood: { ko: '오늘 아침 10분만 걸어 보세요.', en: 'Take a 10-minute walk this morning.' },
    fire: { ko: '오늘 햇볕 10분만 쬐어 보세요.', en: 'Get 10 minutes of sunlight today.' },
    earth: { ko: '오늘 끼니 시간을 맞춰 드세요.', en: 'Eat your meals on time today.' },
    metal: { ko: '오늘 책상 한 곳만 정리해 보세요.', en: 'Tidy one corner of your desk today.' },
    water: { ko: '오늘 물 한 잔 더 마시고 자정 전에 누우세요.', en: 'Drink one more glass of water and get to bed before midnight.' }
  };
  var DOMAIN_SHORT = {
    wealth: { ko: '돈', en: 'Money' }, career: { ko: '일', en: 'Work' },
    health: { ko: '건강', en: 'Health' }, relationships: { ko: '관계', en: 'Relationships' }
  };
  var DOMAIN_PLAIN = {
    wealth: {
      '상승': { ko: '돈 들어올 기회가 보여요. 작게라도 시작해 보세요.', en: 'Money chances are opening up. Start small, but start.' },
      '안정': { ko: '큰 변화 없이 지켜지는 해예요. 계획만 점검하세요.', en: 'A steady year for money. Just review your plans.' },
      '변화': { ko: '돈 흐름이 바뀌는 해예요. 고정 지출부터 정리하세요.', en: 'Money flow is shifting. Sort your fixed spending first.' },
      '주의': { ko: '돈 새기 쉬운 해예요. 큰 지출은 미루세요.', en: 'Money leaks easily this year. Postpone big spending.' }
    },
    career: {
      '상승': { ko: '일에서 인정받을 기회가 와요. 먼저 손 들어 보세요.', en: 'A year to be noticed at work. Volunteer first.' },
      '안정': { ko: '하던 일을 꾸준히 하면 되는 해예요.', en: 'Keep doing what you do, steadily.' },
      '변화': { ko: '자리나 일이 바뀌기 쉬운 해예요. 준비해 두세요.', en: 'Your role or job may change. Be ready.' },
      '주의': { ko: '일에서 무리하기 쉬운 해예요. 속도를 줄이세요.', en: 'Easy to overdo it at work. Slow down.' }
    },
    health: {
      '상승': { ko: '몸이 가벼워지는 해예요. 운동 시작하기 좋아요.', en: 'Your body feels lighter. A good year to start exercising.' },
      '안정': { ko: '큰 탈 없이 지나는 해예요. 잠만 잘 챙기세요.', en: 'No big health issues. Just sleep well.' },
      '변화': { ko: '생활 리듬이 바뀌는 해예요. 무리한 일정은 피하세요.', en: 'Your daily rhythm shifts. Avoid packed schedules.' },
      '주의': { ko: '쉬어 가야 하는 해예요. 과로는 피하세요.', en: 'A year to rest. Avoid overworking.' }
    },
    relationships: {
      '상승': { ko: '좋은 인연이 모이는 해예요. 먼저 연락해 보세요.', en: 'Good people gather around you. Reach out first.' },
      '안정': { ko: '가까운 사람들과 편하게 지내는 해예요.', en: 'An easy year with the people close to you.' },
      '변화': { ko: '사람 관계가 정리되는 해예요. 억지로 붙잡지 마세요.', en: 'Relationships sort themselves out. Do not force them.' },
      '주의': { ko: '말로 서운해지기 쉬운 해예요. 한 번 더 생각하고 말하세요.', en: 'Words can sting this year. Think once more before speaking.' }
    }
  };
  var FACTOR_PLAIN = {
    saju: { ko: '사주 균형', en: 'Chart balance' },
    sound: { ko: '이름 소리 흐름', en: 'Sound flow' },
    suri: { ko: '획수 운', en: 'Stroke luck' },
    meaning: { ko: '한자 뜻', en: 'Hanja meaning' },
    fluency: { ko: '발음', en: 'Pronunciation' }
  };
  var FACTOR_TAG = {
    saju: { ko: '균형이필요한이름', en: 'NeedsBalance' },
    sound: { ko: '소리흐름아쉬움', en: 'SoundFlowCheck' },
    suri: { ko: '획수운아쉬움', en: 'StrokeLuckCheck' },
    meaning: { ko: '뜻이아쉬운이름', en: 'MeaningCheck' },
    fluency: { ko: '발음아쉬움', en: 'SayItSlowly' }
  };

  function shortsHtml(title, nickname, tags, lines, topicsHtml) {
    var tagHtml = tags.slice(0, 3).map(function (tag) {
      return '<span class="shorts-tag">#' + esc(tag) + '</span>';
    }).join('');
    var lineHtml = lines.map(function (line) {
      return '<li><span class="shorts-line-label">' + esc(line[0]) + '</span>' +
        '<span class="shorts-line-text">' + esc(line[1]) + '</span></li>';
    }).join('');
    return '<section class="shorts" aria-label="' + esc(t('shortsTitle')) + '">' +
      '<div class="shorts-cut shorts-nick"><p class="shorts-kicker">' + esc(title) + '</p>' +
      '<h3 class="shorts-nickname">' + esc(nickname) + '</h3>' +
      '<p class="shorts-tags">' + tagHtml + '</p></div>' +
      '<div class="shorts-cut shorts-lines"><ul>' + lineHtml + '</ul></div>' +
      '<div class="shorts-cut shorts-topics">' + topicsHtml + '</div></section>';
  }
  function topicCard(title, bodyHtml, badgeHtml) {
    return '<div class="shorts-topic"><h4>' + esc(title) + (badgeHtml || '') +
      '</h4><p>' + bodyHtml + '</p></div>';
  }
  function detailsWrap(innerHtml) {
    return '<details class="more result-details"><summary>' + esc(t('detailsSummary')) +
      '</summary><div class="details-body">' + innerHtml + '</div></details>';
  }
  function weightedSum(weighted, names) {
    var sum = 0;
    names.forEach(function (n) { sum += Number(weighted[n]) || 0; });
    return sum;
  }

  function shortsRead(res) {
    var saju = res.saju || {};
    var dm = saju.day_master || {};
    var pillars = saju.pillars || {};
    var nick = GAN_NICK[dm.gan] || { ko: '나만의 기질', en: 'One of a Kind', tagKo: '나만의기질', tagEn: 'OneOfAKind' };
    var seasonKey = SEASON_BY_BRANCH[pillars.month ? pillars.month.charAt(1) : ''];
    var nickname = (seasonKey ? SEASON_NICK[seasonKey][lang] : '') + nick[lang];
    var strength = saju.strength || {};
    var deficient = arr(saju.deficient_ordered).length ? arr(saju.deficient_ordered) : arr(saju.deficient);
    var excess = arr(saju.excess);
    var yongsin = arr((saju.yongsin || {}).candidates);
    var needEl = deficient[0] || (yongsin[0] && yongsin[0].element) || '';
    var tags = [lang === 'en' ? nick.tagEn : nick.tagKo,
      (STRENGTH_TAG[strength.label] || STRENGTH_TAG['중화'])[lang],
      needEl && ELEMENT_TAG[needEl] ? ELEMENT_TAG[needEl][lang]
        : (lang === 'en' ? 'EvenEnergy' : '고른기운')];

    var goodLine = strength.label === '신강'
      ? (lang === 'en' ? 'Once you decide, you push it through to the end.' : '한번 정하면 끝까지 밀고 가요.')
      : strength.label === '신약'
        ? (lang === 'en' ? 'You shine brightest with good people around you.' : '좋은 사람들과 함께할 때 힘이 나요.')
        : (lang === 'en' ? 'You adjust your pace to fit the situation.' : '상황에 맞춰 속도를 조절해요.');
    var watchLine;
    if (deficient.length) {
      watchLine = lang === 'en'
        ? 'You run low on ' + ELEMENT_PLAIN[deficient[0]].en + '. Top it up on purpose.'
        : ELEMENT_PLAIN[deficient[0]].ko + '이 부족해요. 일부러 채워 주세요.';
    } else if (excess.length) {
      watchLine = lang === 'en'
        ? 'Too much ' + ELEMENT_PLAIN[excess[0]].en + '. Ease off a little.'
        : ELEMENT_PLAIN[excess[0]].ko + '이 넘쳐요. 조금 덜어내세요.';
    } else {
      watchLine = lang === 'en' ? 'Nothing is badly off balance. Keep your rhythm.'
        : '크게 치우친 곳은 없어요. 리듬만 지키세요.';
    }
    var todayEl = needEl || excess[0] || 'water';
    var lines = [[t('shortsGood'), goodLine], [t('shortsWatch'), watchLine],
      [t('shortsToday'), ELEMENT_TODAY[todayEl][lang]]];

    var weighted = (saju.ten_gods && saju.ten_gods.weighted) || {};
    var wealth = weightedSum(weighted, ['편재', '정재']);
    var peer = weightedSum(weighted, ['비견', '겁재']);
    var moneyText = wealth >= 1.5
      ? (lang === 'en' ? 'You have a good nose for money. When a chance shows, move.' : '돈 감각이 좋아요. 기회가 보이면 바로 움직이세요.')
      : wealth >= 0.5
        ? (lang === 'en' ? 'Steady saving suits you. Set up an automatic transfer first.' : '돈은 꾸준히 모으는 쪽이 맞아요. 자동이체부터 걸어 두세요.')
        : (lang === 'en' ? 'Money slips away easily. Put big spending off by a day.' : '돈이 새기 쉬워요. 큰 지출은 하루 미루세요.');
    if (peer > wealth) {
      moneyText += lang === 'en' ? ' Be careful mixing money with friends or coworkers.'
        : ' 친구·동료와 돈 섞는 일은 조심하세요.';
    }
    var authority = weightedSum(weighted, ['편관', '칠살', '정관']);
    var output = weightedSum(weighted, ['식신', '상관']);
    var resource = weightedSum(weighted, ['편인', '정인']);
    var workText;
    if (authority >= output && authority >= resource && authority >= 0.5) {
      workText = lang === 'en' ? 'You get recognized where you carry responsibility.'
        : '책임지는 자리에서 인정받아요.';
    } else if (output >= resource && output >= 0.5) {
      workText = lang === 'en' ? 'Making and expressing things suits you best.'
        : '만들고 표현하는 일이 잘 맞아요.';
    } else if (resource >= 0.5) {
      workText = lang === 'en' ? 'You are strong at studying and digging deep.'
        : '공부하고 파고드는 힘이 세요.';
    } else {
      workText = lang === 'en' ? 'Focus on one thing and your skill grows fast.'
        : '한 가지에 집중하면 실력이 빨리 늘어요.';
    }
    var sinsalNames = arr(saju.sinsal).map(function (s) { return s.ko_name || s.name; });
    var relationText;
    if (sinsalNames.indexOf('도화') >= 0) {
      relationText = lang === 'en' ? 'People find you charming. Use it kindly.'
        : '사람들에게 매력으로 보여요. 따뜻하게 쓰세요.';
    } else if (sinsalNames.indexOf('역마') >= 0) {
      relationText = lang === 'en' ? 'Chances come when you move and meet people.'
        : '움직이고 만날수록 기회가 생겨요.';
    } else if (strength.label === '신강') {
      relationText = lang === 'en' ? 'Reach out first and relationships loosen up.'
        : '먼저 다가가면 관계가 풀려요.';
    } else if (strength.label === '신약') {
      relationText = lang === 'en' ? 'One person you can lean on is enough.'
        : '기댈 사람 한 명이면 충분해요.';
    } else {
      relationText = lang === 'en' ? 'Match pace with the people close to you and life gets easy.'
        : '가까운 사람과 속도를 맞추면 편해요.';
    }
    var tipText = needEl
      ? esc(lang === 'en' ? 'Add this: ' : '채우면 좋아요: ') + esc(ELEMENT_TIP[needEl][lang]) + '.'
      : esc(t('summaryEven'));
    var easy = DAY_MASTER_EASY[dm.gan] ? DAY_MASTER_EASY[dm.gan][lang] : '';
    var topics = topicCard(t('topicPersonality'), esc(capFirst(easy)) + '. ' + esc(goodLine)) +
      topicCard(t('topicMoney'), esc(moneyText)) +
      topicCard(t('topicWork'), esc(workText)) +
      topicCard(t('topicRelations'), esc(relationText)) +
      topicCard(t('topicBalanceTip'), tipText);
    return shortsHtml(t('tabRead'), nickname, tags, lines, topics);
  }

  function nameFactors(name) {
    var defs = ['saju', 'sound', 'suri', 'meaning', 'fluency'];
    var status = name.status || {};
    var bd = name.breakdown_100 || {};
    var max = name.max_100 || {};
    var active = [];
    defs.forEach(function (key) {
      var score = Number(bd[key]);
      var mx = Number(max[key]);
      if (status[key] === 'not_applicable' || bd[key] === undefined || bd[key] === null) return;
      if (!isFinite(score) || !isFinite(mx) || mx <= 0) return;
      active.push({ key: key, score: score, max: mx, ratio: score / mx });
    });
    return active.sort(function (a, b) { return b.ratio - a.ratio; });
  }

  function shortsName(res) {
    var name = res.name || {};
    var score = Number(name.score) || 0;
    var factors = nameFactors(name);
    var strong = factors[0];
    var weak = factors.length ? factors[factors.length - 1] : null;
    var band = score >= 80 ? 0 : score >= 60 ? 1 : 2;
    var nickname = lang === 'en'
      ? ['A solid, well-balanced name', 'A steady, easygoing name', 'A name with room to shine'][band]
      : ['탄탄하고 균형 잡힌 이름', '무난하고 편안한 이름', '빛날 여지가 있는 이름'][band];
    if (lang === 'ko' && name.full_hangul) nickname = name.full_hangul + ', ' + nickname;
    var soundEls = arr((name.sound || {}).elements);
    var dominant = soundEls[0] || '';
    var tags = [
      dominant && ELEMENT_TAG[dominant] ? ELEMENT_TAG[dominant][lang].replace(/필요$/, '이름').replace(/^Add/, '')
        : (lang === 'en' ? 'KoreanName' : '한글이름'),
      [lang === 'en' ? 'SolidName' : '탄탄한이름', lang === 'en' ? 'SteadyName' : '무난한이름',
        lang === 'en' ? 'NeedsTweaks' : '아쉬움있는이름'][band],
      weak ? FACTOR_TAG[weak.key][lang] : (lang === 'en' ? 'WellBalanced' : '고른이름')];
    if (lang === 'en' && dominant) tags[0] = ELEMENT_EN[dominant] + 'Name';
    var goodLine = strong
      ? (lang === 'en'
        ? FACTOR_PLAIN[strong.key].en + ' is this name’s strong suit.'
        : FACTOR_PLAIN[strong.key].ko + '이 이 이름의 강점이에요.')
      : (lang === 'en' ? 'No single weak spot stands out.' : '두드러지게 약한 곳은 없어요.');
    var missed = arr((name.saju_match || {}).missed);
    var watchLine;
    if (missed.length && ELEMENT_PLAIN[missed[0]]) {
      watchLine = lang === 'en'
        ? 'The name does not add the ' + ELEMENT_PLAIN[missed[0]].en + ' you run low on.'
        : '부족한 ' + ELEMENT_PLAIN[missed[0]].ko + '을 이름이 채우지 못해요.';
    } else if (weak && weak.ratio < 0.6) {
      watchLine = lang === 'en'
        ? FACTOR_PLAIN[weak.key].en + ' is the weaker side. Check the details below.'
        : FACTOR_PLAIN[weak.key].ko + ' 쪽이 아쉬워요. 아래 자세한 내용을 보세요.';
    } else {
      watchLine = lang === 'en' ? 'No major weak spot. Use the name with confidence.'
        : '크게 약한 요소는 없어요. 자신 있게 쓰세요.';
    }
    var todayLine = missed.length && ELEMENT_TODAY[missed[0]]
      ? ELEMENT_TODAY[missed[0]][lang]
      : (lang === 'en' ? 'Say your name out loud three times today.'
        : '오늘 이름을 세 번 소리 내어 불러 보세요.');
    var lines = [[t('shortsGood'), goodLine], [t('shortsWatch'), watchLine],
      [t('shortsToday'), todayLine]];
    function factorLine(f) {
      return esc(FACTOR_PLAIN[f.key][lang]) + ' ' + num1(f.score) + '/' + num1(f.max);
    }
    var goodFactors = factors.filter(function (f) { return f.ratio >= 0.7; }).slice(0, 2);
    if (!goodFactors.length && strong) goodFactors = [strong];
    var weakFactors = factors.filter(function (f) { return f.ratio < 0.6; }).slice(-2);
    var topics = topicCard(t('summaryScore'), gradeLine(name.score, name.score_max, name.grade)) +
      topicCard(t('nameGood'), goodFactors.length ? goodFactors.map(factorLine).join(' · ') : esc(t('none'))) +
      topicCard(t('nameWeak'), weakFactors.length ? weakFactors.map(factorLine).join(' · ')
        : esc(t('summaryNoWeak')));
    if ((name.status || {}).saju === 'not_applicable') {
      topics += topicCard(t('topicBalanceTip'), esc(t('summarySajuNA')));
    }
    return shortsHtml(t('nameTitle'), nickname, tags, lines, topics);
  }

  /* Deterministic month score from relation names only (KO or EN).
     Harmony +3/+2, clash -3/-2, friction -1; ties keep month order. */
  var MONTH_REL_SCORE = {
    '육합': 3, '삼합': 3, '방합': 3, '반합': 2, '천간 합': 2, '비화': 1,
    '충': -3, '천간 충': -2, '형': -2, '해': -1, '파': -1, '원진': -1,
    'six-harmony': 3, 'triple harmony': 3, 'directional harmony': 3,
    'half triple harmony': 2, 'stem combination': 2, 'same element': 1,
    'clash': -3, 'stem clash': -2, 'punishment': -2, 'harm': -1, 'break': -1, 'wonjin': -1
  };
  function monthScore(m) {
    var score = 0;
    arr(m.relations_to_natal).forEach(function (r) {
      score += MONTH_REL_SCORE[r.relation] || 0;
    });
    return score;
  }
  var MONTH_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function monthLabel(m) {
    var start = String(m.start || '');
    var end = String(m.end || '');
    var sm = /^(\d{4})-(\d{2})-(\d{2})/.exec(start);
    var em = /^(\d{4})-(\d{2})-(\d{2})/.exec(end);
    var label = sm
      ? (lang === 'en' ? MONTH_EN[Number(sm[2]) - 1] : Number(sm[2]) + '월')
      : String(m.month || '');
    var period = '';
    if (sm && em) {
      period = sm[1] + '-' + sm[2] + '-' + sm[3] + '~' +
        (em[1] === sm[1] ? em[2] + '-' + em[3] : em[1] + '-' + em[2] + '-' + em[3]);
    }
    return { label: label, period: period };
  }

  function shortsFortune(res) {
    var fortune = res.fortune || {};
    var year = fortune.target_year || 2027;
    var domains = fortune.domains || {};
    var dkeys = ['wealth', 'career', 'health', 'relationships'];
    var rising = dkeys.filter(function (k) { return (domains[k] || {}).level === '상승'; });
    var caution = dkeys.filter(function (k) { return (domains[k] || {}).level === '주의'; });
    var nickname = lang === 'en'
      ? (rising.length >= 2 ? year + ', a year of openings'
        : caution.length >= 2 ? year + ', a year to pace yourself'
        : year + ', a year of steady steps')
      : (rising.length >= 2 ? year + '년, 기회가 모이는 해'
        : caution.length >= 2 ? year + '년, 속도 조절하는 해'
        : year + '년, 차분히 쌓아 가는 해');
    var relNames = arr((fortune.sewun || {}).relations).map(function (r) { return r.relation; });
    var hasHarmony = relNames.some(function (n) {
      return ['육합', '삼합', '방합', '천간 합', 'six-harmony', 'triple harmony',
        'directional harmony', 'stem combination'].indexOf(n) >= 0;
    });
    var hasClash = relNames.some(function (n) {
      return ['충', '천간 충', 'clash', 'stem clash'].indexOf(n) >= 0;
    });
    var tags = [
      lang === 'en' ? 'Fortune' + year : year + '운세',
      hasHarmony ? (lang === 'en' ? 'PeopleGather' : '인연이모이는해')
        : hasClash ? (lang === 'en' ? 'YearOfChange' : '변화의해')
        : (lang === 'en' ? 'CalmYear' : '차분한해'),
      rising.length ? (lang === 'en' ? DOMAIN_SHORT[rising[0]].en + 'Rising' : DOMAIN_SHORT[rising[0]].ko + '상승')
        : caution.length ? (lang === 'en' ? 'CareFor' + DOMAIN_SHORT[caution[0]].en : DOMAIN_SHORT[caution[0]].ko + '챙기기')
        : (lang === 'en' ? 'SteadyYear' : '안정한해')];
    function domainNames(keys) {
      return keys.map(function (k) { return DOMAIN_SHORT[k][lang]; }).join(lang === 'en' ? ' and ' : '·');
    }
    var oneLine;
    if (rising.length && caution.length) {
      oneLine = lang === 'en'
        ? domainNames(rising) + ' rise this year; ' + domainNames(caution).toLowerCase() + ' needs rest.'
        : domainNames(rising) + ' 쪽은 오르는 해, ' + domainNames(caution) + ' 쪽은 쉬어 가는 해예요.';
    } else if (rising.length) {
      oneLine = lang === 'en'
        ? domainNames(rising) + ' rise this year. Ride the wave.'
        : domainNames(rising) + ' 쪽이 오르는 해예요. 흐름을 타세요.';
    } else if (caution.length) {
      oneLine = lang === 'en'
        ? 'A year to go gently, especially with ' + domainNames(caution).toLowerCase() + '.'
        : domainNames(caution) + ' 쪽을 조심하며 천천히 가는 해예요.';
    } else {
      oneLine = lang === 'en' ? 'No big waves this year. Steady wins.'
        : '큰 파도 없이 차분히 가는 해예요.';
    }
    var goodLine = rising.length
      ? (lang === 'en' ? domainNames(rising) + ' are on your side this year.'
        : domainNames(rising) + ' 쪽 운이 받쳐 주는 해예요.')
      : (lang === 'en' ? 'A calm year — good for building habits.' : '차분한 해라 습관 만들기 좋아요.');
    var watchLine = caution.length
      ? (lang === 'en' ? 'Take ' + domainNames(caution).toLowerCase() + ' gently. Do not overdo it.'
        : domainNames(caution) + ' 쪽은 무리하지 마세요. 쉬어 가세요.')
      : (lang === 'en' ? 'Nothing needs special caution. Keep your pace.'
        : '특별히 조심할 분야는 없어요. 속도만 지키세요.');
    var todayLine = caution.indexOf('health') >= 0
      ? (lang === 'en' ? 'Go to bed 30 minutes earlier tonight.' : '오늘은 30분 일찍 누우세요.')
      : rising.indexOf('relationships') >= 0
        ? (lang === 'en' ? 'Message someone you like first today.' : '오늘 좋아하는 사람에게 먼저 연락해 보세요.')
        : (lang === 'en' ? 'Write down one goal for this year today.' : '오늘 올해 목표 하나만 적어 보세요.');
    var lines = [[t('shortsGood'), goodLine], [t('shortsWatch'), watchLine],
      [t('shortsToday'), todayLine]];

    var domainCards = dkeys.map(function (k) {
      var d = domains[k] || {};
      var levelClass = d.level === '상승' ? 'badge-level-up'
        : (d.level === '주의' ? 'badge-level-warn' : '');
      var badge = ' <span class="badge ' + levelClass + '">' + esc(levelLabel(d.level)) + '</span>';
      var plain = (DOMAIN_PLAIN[k][d.level] || {})[lang] || '';
      return topicCard(t('domain' + capFirst(k)), esc(plain), badge);
    }).join('');

    var scored = arr(fortune.monthly).map(function (m, i) {
      return { m: m, i: i, score: monthScore(m) };
    });
    var best = scored.slice().sort(function (a, b) {
      return b.score - a.score || a.i - b.i;
    }).slice(0, 3);
    var bestIdx = {};
    best.forEach(function (x) { bestIdx[x.i] = true; });
    var careful = scored.filter(function (x) { return !bestIdx[x.i]; })
      .sort(function (a, b) { return a.score - b.score || a.i - b.i; }).slice(0, 3);
    function monthItems(list, kind) {
      return '<ul class="shorts-months">' + list.map(function (x) {
        var info = monthLabel(x.m);
        var reason = kind === 'best'
          ? (x.score > 0 ? (lang === 'en' ? 'chances gather' : '기회가 모이는 달')
            : (lang === 'en' ? 'a calm, steady month' : '차분히 보낼 달'))
          : (x.score < 0 ? (lang === 'en' ? 'do not overdo it' : '무리하지 말 달')
            : (lang === 'en' ? 'take it slow' : '천천히 보낼 달'));
        return '<li class="shorts-month"><strong>' + esc(info.label) + '</strong>' +
          (info.period ? ' <span class="muted small">(' + esc(info.period) + ')</span>' : '') +
          ' — ' + esc(reason) + '</li>';
      }).join('') + '</ul>';
    }
    var tips = [];
    if (caution.indexOf('health') >= 0) {
      tips.push(lang === 'en' ? 'Protect your sleep before anything else.' : '잠부터 챙기세요. 그게 제일 큰 운이에요.');
    }
    if (rising.indexOf('career') >= 0) {
      tips.push(lang === 'en' ? 'Say yes to one new task this year.' : '올해 새 일 하나는 먼저 맡아 보세요.');
    }
    if (rising.indexOf('relationships') >= 0) {
      tips.push(lang === 'en' ? 'Meet people in person, not only by message.' : '메시지보다 직접 만나 보세요.');
    }
    if (caution.indexOf('wealth') >= 0) {
      tips.push(lang === 'en' ? 'Check big spending twice before you pay.' : '큰 지출은 결제 전에 두 번 확인하세요.');
    }
    if (!tips.length) {
      tips.push(lang === 'en' ? 'Keep a steady routine and review plans each season.'
        : '생활 리듬을 지키고 계절마다 계획을 점검하세요.');
    }
    var topics = topicCard(t('yearOneLine'), esc(oneLine)) + domainCards +
      '<div class="shorts-topic"><h4>' + esc(t('bestMonths')) + '</h4>' + monthItems(best, 'best') + '</div>' +
      '<div class="shorts-topic"><h4>' + esc(t('carefulMonths')) + '</h4>' + monthItems(careful, 'careful') + '</div>' +
      topicCard(t('practicalTips'), tips.slice(0, 3).map(esc).join('<br>')) +
      '<p class="muted small shorts-note">' + esc(t('monthSummaryNote')) + '</p>';
    return shortsHtml(year + (lang === 'en' ? ' Fortune' : ' 운세'), nickname, tags, lines, topics);
  }

  function shortsMatch(res) {
    var match = res.match || {};
    var score = Number(match.score) || 0;
    var band = score >= 80 ? 0 : score >= 60 ? 1 : 2;
    var nickname = lang === 'en'
      ? ['A pair that clicks', 'A pair that balances out', 'A pair that needs tuning'][band]
      : ['척하면 척, 잘 맞는 한 쌍', '서로 채워 주는 한 쌍', '조율이 필요한 한 쌍'][band];
    var dm = match.day_master || {};
    var elements = match.elements || {};
    var filled = arr(elements.a_filled_by_b).length + arr(elements.b_filled_by_a).length;
    var relTag = dm.relation === '천간 합' ? (lang === 'en' ? 'NaturalClick' : '천생연분각')
      : dm.relation === '상생' ? (lang === 'en' ? 'LiftEachOther' : '서로북돋는사이')
      : dm.relation === '같은 오행' ? (lang === 'en' ? 'SameWavelength' : '호흡이비슷해요')
      : dm.relation === '천간 충' ? (lang === 'en' ? 'SparksFly' : '불꽃튀는사이')
      : (lang === 'en' ? 'DifferentPaces' : '속도가다른사이');
    var tags = [relTag,
      filled ? (lang === 'en' ? 'FillEachOther' : '서로채워줘요')
        : (lang === 'en' ? 'OwnColors' : '각자의색깔'),
      [lang === 'en' ? 'GreatMatch' : '잘맞는궁합', lang === 'en' ? 'GoodMatch' : '무난한궁합',
        lang === 'en' ? 'NeedsTalking' : '대화가필요해요'][band]];
    var good = [];
    if (dm.relation === '천간 합') {
      good.push(lang === 'en' ? 'You click naturally, like you were made to meet.'
        : '만나면 자연스럽게 통하는 사이예요.');
    } else if (dm.relation === '상생') {
      good.push(lang === 'en' ? 'One of you lifts the other up.' : '한쪽이 다른 쪽을 북돋아 줘요.');
    } else if (dm.relation === '같은 오행') {
      good.push(lang === 'en' ? 'You run on a similar wavelength.' : '호흡과 속도가 비슷해요.');
    }
    if (filled) {
      good.push(lang === 'en' ? 'Each of you fills what the other lacks.'
        : '서로 부족한 부분을 채워 줘요.');
    }
    var names = match.names;
    var namesStatus = match.status && match.status.names;
    if (names && namesStatus !== 'not_applicable' && Number(names.fraction) >= 0.7) {
      good.push(lang === 'en' ? 'Even your names sound good together.'
        : '이름 소리까지 잘 어울려요.');
    }
    if (!good.length) {
      good.push(lang === 'en' ? 'Differences can become strengths with talking.'
        : '다름이 대화로 강점이 될 수 있어요.');
    }
    var clash = [];
    if (dm.relation === '천간 충') {
      clash.push(lang === 'en' ? 'Strong opinions can collide head-on.'
        : '고집이 정면으로 부딪히기 쉬워요.');
    } else if (dm.relation === '상극') {
      clash.push(lang === 'en' ? 'You need to give each other room.'
        : '서로 여유를 주는 게 필요해요.');
    }
    if (arr(elements.excess_conflict).length) {
      clash.push(lang === 'en' ? 'The same strong trait overlaps and can grate.'
        : '강한 기질이 겹쳐 부딪히기 쉬워요.');
    }
    if (!clash.length && arr(match.cautions).length) {
      clash.push(lang === 'en' ? 'Small hurts can pile up. Say it the same day.'
        : '서운함이 쌓이기 쉬워요. 그날 바로 말하세요.');
    }
    if (!clash.length) {
      clash.push(lang === 'en' ? 'No major clashes. Keep what works.'
        : '크게 부딪히는 요소는 없어요. 잘 맞는 부분은 살리세요.');
    }
    var advice = match.advice || {};
    var tips = arr(advice.tips).slice(0, 2);
    var todayLine = match.relation === 'business'
      ? (lang === 'en' ? 'Write down who does what, in one line, and share it today.'
        : '오늘 역할 분담을 한 줄로 적어 공유하세요.')
      : match.relation === 'general'
        ? (lang === 'en' ? 'Say thank you first, once, today.' : '오늘 고맙다는 말 한 번 먼저 하세요.')
        : (lang === 'en' ? 'Send one short message first today.' : '오늘 먼저 한 줄 보내 보세요.');
    var lines = [[t('shortsGood'), good[0]], [t('shortsWatch'), clash[0]],
      [t('shortsToday'), todayLine]];
    var topics = topicCard(t('summaryMatchScore'), gradeLine(match.score, match.score_max, match.grade)) +
      topicCard(t('matchGood'), good.slice(0, 3).map(esc).join('<br>')) +
      topicCard(t('matchClash'), clash.slice(0, 2).map(esc).join('<br>')) +
      topicCard(t('matchTip'), tips.length ? tips.map(esc).join('<br>') : esc(todayLine));
    if (namesStatus === 'not_applicable') {
      topics += topicCard(t('topicBalanceTip'), esc(t('summaryNamesNA')));
    }
    return shortsHtml(t('tabMatch'), nickname, tags, lines, topics);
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
          '<span class="muted">' + esc(t('excluded')) + '</span>' +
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

  /* ================= English interpretation (engine text -> English) =================
     Engine output is the single source of numbers and structure. In EN mode the result
     object is deep-copied and only its wording is replaced; calculation fields are untouched. */
  function enData() { return window.SAJU_EN_TEXT || null; }
  function enGanRom(gan) { var E = enData(); return (E && E.ganRom && E.ganRom[gan]) || gan || ''; }
  function enElHanja(h) { var E = enData(); return (E && E.elementHanja && E.elementHanja[h]) || h || ''; }
  function enElKo(k) { var E = enData(); return (E && E.elementKo && E.elementKo[k]) || k || ''; }
  function enTerm(term) { var E = enData(); return (E && E.solarTerm && E.solarTerm[term]) || term || ''; }
  function enMonthName(name) { var E = enData(); return (E && E.monthName && E.monthName[name]) || name || ''; }
  function enCategory(cat) { var E = enData(); return (E && E.category && E.category[cat]) || cat || ''; }
  function enTenGod(name) {
    if (!name) return '';
    if (name === '일간') return 'Day master';
    return TEN_GOD_EN[name] || name;
  }
  function enElementsHanja(list) {
    return arr(list).map(enElHanja).join(' / ');
  }
  function enGroupName(name) {
    var m = /^(.*) (화|수|목|금|토)(국|방)$/.exec(name || '');
    if (!m) return name || '';
    return m[1] + ' → ' + enElKo(m[2]) + (m[3] === '국' ? ' triple' : ' direction');
  }
  function enGanPair(pair) {
    var a = pair.charAt(0), b = pair.charAt(1);
    return enGanRom(a) + '–' + enGanRom(b) + ' (' + pair + ')';
  }
  function enRelationDetail(detail, noLabel) {
    var s = String(detail || '');
    if (!s) return '';
    var prefix = '';
    var labels = [['일지(배우자궁)', 'day branch (spouse palace)'], ['일지', 'day branch'], ['월지', 'month branch'], ['연지', 'year branch']];
    for (var i = 0; i < labels.length; i++) {
      if (s.indexOf(labels[i][0] + ' ') === 0) {
        if (!noLabel) prefix = labels[i][1] + ' ';
        s = s.slice(labels[i][0].length + 1);
        break;
      }
    }
    var m;
    if ((m = /^(.*) 반합\((.+)\)$/.exec(s))) {
      return prefix + m[1] + ' · ' + enGroupName(m[2]);
    }
    if ((m = /^(.*) 반합$/.exec(s))) return prefix + m[1] + ' half triple harmony';
    if ((m = /^(.*) (화|수|목|금|토)(국|방)$/.exec(s))) return prefix + enGroupName(s);
    if ((m = /^(\S+) (상형|자형|삼형)$/.exec(s))) {
      var kind = m[2] === '상형' ? 'mutual punishment' : (m[2] === '자형' ? 'self-punishment' : 'triple punishment');
      return prefix + m[1] + ' ' + kind;
    }
    if (/^[子丑寅卯辰巳午未申酉戌亥子·\s]+$/.test(s)) return prefix + s;
    if ((m = /^(\S{2}) 합(목|화|토|금|수)$/.exec(s))) {
      return prefix + m[1] + ' → ' + enElKo(m[2]);
    }
    if ((m = /^(\S{2}) 충$/.exec(s))) return prefix + m[1] + ' clash';
    if ((m = /^(\S)\((\S)\) · (\S)\((\S)\) (상생|상극|같은 오행)$/.exec(s))) {
      var relWord = m[5] === '상생' ? 'generating' : (m[5] === '상극' ? 'overcoming' : 'same element');
      return prefix + m[1] + ' (' + enElHanja(m[2]) + ') · ' + m[3] + ' (' + enElHanja(m[4]) + ') — ' + relWord;
    }
    return prefix + s;
  }

  /* ---- birth info notes ---- */
  function enBirthNote(note) {
    var m;
    if (!note) return note;
    if (note.indexOf('23시생') === 0) return 'Born in the 23:00 hour — calculated by the convention that the day changes at midnight (jeongjasi). Under the yajasi view the day and hour pillars would fall on the next day.';
    if (note.indexOf('시주 제외') === 0) return 'Hour pillar excluded (birth time unknown) — only the year, month and day pillars are calculated.';
    if ((m = /^한국 표준시 이력 보정 — 출생 당시 법정 표준시는 (.+)로 현행 UTC\+9:00과 (\d+)분 차이\. 입력 시각을 당시 표준시로 보고 절입 비교에 반영함\.$/.exec(note))) {
      return 'Korean standard time history adjustment — the legal standard time at birth was ' + m[1].replace('서머타임', 'daylight saving time') + ', ' + m[2] + ' minutes from today’s UTC+9:00. The entered time is treated as that standard time and reflected in the solar-term comparison.';
    }
    if ((m = /^한국 표준시 이력 — 출생 날짜가 현행 UTC\+9:00이 아니던 기간\((.+)\)에 해당\. 출생 시각을 입력하면 그때 표준시로 오프셋을 보정함\.$/.exec(note))) {
      return 'Korean standard time history — the birth date falls in a period when the legal standard was not today’s UTC+9:00 (' + m[1].replace('서머타임', 'daylight saving time') + '). Enter a birth time and the offset will be corrected to that standard.';
    }
    if ((m = /^서머타임 전환일\((.+)\) — 전환은 당일 00:00~03:00 사이에 있었고 이 계산은 날짜 단위로 오프셋을 적용함\. 시각이 전환 시각과 가까우면 ±1시간 오차가 있을 수 있음\.$/.exec(note))) {
      return 'Daylight saving switch date (' + m[1] + ') — the switch occurred between 00:00 and 03:00 that day and this calculation applies the offset by date. A time close to the switch may be off by ±1 hour.';
    }
    if ((m = /^절입 경계일 — (.+) 절입 시각\((.+) KST\)과 (\d+)분 차이\. 시각에 따라 월주가 달라질 수 있음\.$/.exec(note))) {
      return 'Solar-term boundary day — ' + m[3] + ' minutes from the ' + enTerm(m[1]) + ' entry time (' + m[2] + ' KST). The month pillar may differ with the exact time.';
    }
    if ((m = /^절입 경계일 — (.+) 절입일\((.+) KST 무렵\)에 태어남\. 출생 시각을 모르면 월주\(필요하면 년주도\)가 달라질 수 있음\.$/.exec(note))) {
      return 'Solar-term boundary day — born around the ' + enTerm(m[1]) + ' entry (' + m[2] + ' KST). Without a birth time the month pillar (and possibly the year pillar) may differ.';
    }
    if ((m = /^절입 시각과 가까움\((.+), (\d+)분 차이\) — 월주가 달라질 수 있음\.$/.exec(note))) {
      return 'Close to a solar-term entry (' + enTerm(m[1]) + ', ' + m[2] + ' minutes apart) — the month pillar may differ.';
    }
    if ((m = /^이웃 날짜 절입 경계 — (.+) 절입\((.+) KST\)이 자정 직후\(00:00~00:30\)라 전날 출생도 절입 경계로 표시함\. 시각을 모르면 월주가 달라질 수 있음\.$/.exec(note))) {
      return 'Neighboring-day solar-term boundary — the ' + enTerm(m[1]) + ' entry (' + m[2] + ' KST) falls just after midnight (00:00–00:30), so a birth the day before is also marked as a boundary. Without a time the month pillar may differ.';
    }
    if ((m = /^이웃 날짜 절입 경계 — (.+) 절입\((.+) KST\)이 자정 직전\(23:30~24:00\)이라 다음 날 출생도 절입 경계로 표시함\. 시각을 모르면 월주가 달라질 수 있음\.$/.exec(note))) {
      return 'Neighboring-day solar-term boundary — the ' + enTerm(m[1]) + ' entry (' + m[2] + ' KST) falls just before midnight (23:30–24:00), so a birth the next day is also marked as a boundary. Without a time the month pillar may differ.';
    }
    return note;
  }
  function enBirthInfo(info) {
    if (!info) return;
    if (info.month_term) {
      info.month_term.name = enTerm(info.month_term.name);
      info.month_term.month = enMonthName(info.month_term.month);
    }
    if (arr(info.notes).length) info.notes = arr(info.notes).map(enBirthNote);
  }

  /* ---- read ---- */
  function enStrengthReason(reason) {
    var m;
    if (!reason) return reason;
    if ((m = /^월지 (\S+)\((\S)·(\S)\) 본기가 (\S+)$/.exec(reason))) {
      return 'Month branch ' + m[1] + ' (' + enElKo(m[3]) + ') — its main stem is in the ' + enCategory(m[4]) + ' (ten-god category)';
    }
    if ((m = /^(\S+) (\S+) 지장간 (\S+)\((.+), (.+)\)에 통근$/.exec(reason))) {
      var labels = { '일지': 'day branch', '시지': 'hour branch', '년지': 'year branch', '월지': 'month branch' };
      var kinds = { '본기': 'main stem', '중기': 'middle stem', '여기': 'residual stem' };
      return (labels[m[1]] || m[1]) + ' ' + m[2] + ' — root (tonggeun) in hidden stem ' + m[3] + ' (' + enElKo(m[4]) + ', ' + (kinds[m[5]] || m[5]) + ')';
    }
    if (/개\([+-]?\d+\)/.test(reason)) {
      return reason.replace(/([가-힣]+) (\d+)개\(([+-]?\d+)\)/g, function (_, c, n, v) {
        return enCategory(c) + ' ×' + n + ' (' + v + ')';
      }).replace(/·/g, ' · ');
    }
    if ((m = /^여름\((\S+)\) 출생에 火 과다 — 조후상 열기 편중 감점$/.exec(reason))) {
      return 'Summer (' + m[1] + ') birth with excess Fire — seasonal balance (johu) penalty for heat bias';
    }
    if ((m = /^겨울\((\S+)\) 출생에 水 과다 — 조후상 한기 편중 감점$/.exec(reason))) {
      return 'Winter (' + m[1] + ') birth with excess Water — seasonal balance (johu) penalty for cold bias';
    }
    return reason;
  }
  function enStrengthNote(note) {
    var m = /^비율 지표: 같은 오행\+생하는 오행 ([\d.]+)% — 신강\/신약은 참고 지표이며 용신을 확정하지 않음$/.exec(note || '');
    if (m) return 'Ratio indicator: same + generating elements ' + m[1] + '% — strong/weak (singang/sinyak) is a reference indicator and does not fix the yongsin.';
    return note;
  }
  function enSimpleStrengthNote(note) {
    var m = /^신강 쪽\(같은 오행 \+ 생하는 오행 비율이 40% 이상\) — 참고 지표이며 용신을 확정하지 않음$/.exec(note || '');
    if (m) return 'Leaning strong (same + generating elements at 40% or more) — a reference indicator; it does not fix the yongsin.';
    if (/^신약 쪽/.test(note || '')) return 'Leaning weak (same + generating elements under 40%) — a reference indicator; it does not fix the yongsin.';
    return note;
  }
  function enWeightMethod(method) {
    var s = String(method || '').replace('simple-v1', 'Simple weighting v1');
    s = s.replace('천간 1.0', 'stems 1.0').replace('지장간 본기 0.8', 'hidden stems main 0.8')
      .replace('중기 0.2', 'middle 0.2').replace('여기 0.1', 'residual 0.1');
    return s;
  }
  function enYongsinReason(reason) {
    var m;
    if (!reason) return reason;
    if ((m = /^억부: (신강|신약) → (\S+)\((\S+)\) (설기·소모·극제|억제 대상|보강|부담)$/.exec(reason))) {
      var parts = { '설기·소모·극제': 'outlet, spend or control', '억제 대상': 'to restrain', '보강': 'to support', '부담': 'adds strain' };
      var label = m[1] === '신강' ? 'Balancing: strong' : 'Balancing: weak';
      return label + ' → ' + enCategory(m[2]) + ' (' + enElHanja(m[3]) + ') — ' + (parts[m[4]] || m[4]);
    }
    if ((m = /^조후: (여름|겨울|봄|가을)\((\S+)\) → (\S+)( 보조)?$/.exec(reason))) {
      var seasons = { '여름': 'summer', '겨울': 'winter', '봄': 'spring', '가을': 'autumn' };
      return 'Seasonal (johu): ' + seasons[m[1]] + ' (' + m[2] + ') → ' + enElHanja(m[3]) + (m[4] ? ' (support)' : '');
    }
    if ((m = /^부족 오행: (\S+) 보완$/.exec(reason))) return 'Deficient element: ' + enElHanja(m[1]) + ' supplemented';
    if ((m = /^과다 오행: (\S+) 주의$/.exec(reason))) return 'Excess element: ' + enElHanja(m[1]) + ' (caution)';
    if ((m = /^희신 보조: (\S+)을 생하는 (\S+)$/.exec(reason))) return 'Heesin support: ' + enElHanja(m[2]) + ' generates ' + enElHanja(m[1]);
    if (reason === '부족 오행 기준 참고 후보(가점 규칙 없음)') return 'Reference candidate from the deficient element (no scoring rule)';
    if ((m = /^일간 (\S+)\((\S+)\) 기준 (\S+) 계열$/.exec(reason))) {
      return 'Relative to day master ' + m[1] + ' (' + enElHanja(m[2]) + '): ' + enCategory(m[3]);
    }
    return reason;
  }
  function enSinsalNote(note) {
    var E = enData();
    if (!note) return note;
    if (E && E.sinsal && E.sinsal.notes && E.sinsal.notes[note]) return E.sinsal.notes[note];
    return note;
  }
  function enSinsalBasis(basis) {
    return String(basis || '').split('; ').map(function (part) {
      var m = /^(년지|일지|월지|일간) (.*)$/.exec(part);
      if (!m) return part;
      var labels = { '년지': 'Year branch', '일지': 'Day branch', '월지': 'Month branch', '일간': 'Day stem' };
      return labels[m[1]] + ' ' + m[2];
    }).join('; ');
  }
  function enRead(out) {
    enBirthInfo(out.birth_info);
    var saju = out.saju || {};
    if (saju.day_master) saju.day_master.ko = enGanRom(saju.day_master.gan);
    if (saju.hidden_stems) {
      ['year', 'month', 'day', 'hour'].forEach(function (k) {
        if (Array.isArray(saju.hidden_stems[k])) saju.hidden_stems[k].forEach(function (h) { h.ten_god = enTenGod(h.ten_god); });
      });
    }
    if (saju.ten_gods) {
      var by = saju.ten_gods.by_pillar || {};
      Object.keys(by).forEach(function (k) {
        if (!by[k]) return;
        if (by[k].stem) by[k].stem = enTenGod(by[k].stem);
        by[k].hidden = arr(by[k].hidden).map(enTenGod);
      });
      var w = saju.ten_gods.weighted || {}, w2 = {};
      Object.keys(w).forEach(function (k) { w2[enTenGod(k)] = w[k]; });
      saju.ten_gods.weighted = w2;
      saju.ten_gods.method = enWeightMethod(saju.ten_gods.method);
    }
    saju.method = enWeightMethod(saju.method);
    saju.simple_strength_note = enSimpleStrengthNote(saju.simple_strength_note);
    if (saju.strength) {
      saju.strength.factors = arr(saju.strength.factors).map(function (f) {
        var E = enData();
        return { name: (E && E.strengthFactor && E.strengthFactor[f.name]) || f.name, delta: f.delta, reason: enStrengthReason(f.reason) };
      });
      saju.strength.note = enStrengthNote(saju.strength.note);
    }
    if (saju.gongmang) {
      ['day', 'year'].forEach(function (k) {
        if (saju.gongmang[k]) saju.gongmang[k].note = 'Traditionally read as empty energy — a reference indicator, not a certainty.';
      });
    }
    if (arr(saju.sinsal).length) {
      var E2 = enData();
      saju.sinsal.forEach(function (s) {
        s.ko_name = s.name;
        s.name = (E2 && E2.sinsal && E2.sinsal.names && E2.sinsal.names[s.name]) || s.name;
        s.note = enSinsalNote(s.note);
        s.basis = enSinsalBasis(s.basis);
        if (s.variants_note) s.variants_note = (E2 && E2.sinsal && E2.sinsal.variantsNotes && E2.sinsal.variantsNotes[s.variants_note]) || s.variants_note;
      });
    }
    if (saju.yongsin) {
      arr(saju.yongsin.candidates).forEach(function (c) {
        c.element_ko = '';
        c.reasons = arr(c.reasons).map(enYongsinReason);
      });
      saju.yongsin.note = 'Candidates from balancing (eokbu) and seasonal (johu) rules — they differ by school and are not fixed; a reference ranking.';
    }
    saju.notes = arr(saju.notes).map(function (n) {
      if (n.indexOf('십성·강약') === 0) return 'The ten gods, strength (strength rules v1), gongmang, sinsal and yongsin candidates are rule-based reference indicators and may differ by school.';
      return enBirthNote(n);
    });
    if (out.footerDisclaimer) out.footerDisclaimer = t('footerDisclaimer');
  }

  /* ---- name ---- */
  function enPenaltyReason(reason) {
    var map = {
      '인접 음절 모두 받침': 'both adjacent syllables end in a final consonant',
      'ㄴ 받침 뒤 ㄹ 초성': 'ㄹ (r/l) initial after a ㄴ (n) final',
      'ㄹ 받침 뒤 ㄴ 초성': 'ㄴ (n) initial after a ㄹ (r/l) final',
      '인접 음절 같은 모음': 'adjacent syllables share the same vowel'
    };
    return map[reason] || reason;
  }
  function enPenaltyText(inner) {
    return inner.replace(/인접 음절 모두 받침|ㄴ 받침 뒤 ㄹ 초성|ㄹ 받침 뒤 ㄴ 초성|인접 음절 같은 모음/g, function (m) { return enPenaltyReason(m); });
  }
  function enNameSentence(s, name) {
    var E = enData(), m;
    var basis = { '원획': 'Original strokes', '필획': 'Written strokes' };
    var grids = { '원격': 'Won grid', '형격': 'Hyeong grid', '이격': 'I grid', '정격': 'Jeong grid' };
    var grades = { '대길': 'great-fortune', '길': 'good-fortune', '반길': 'mixed-good', '평': 'neutral', '반흉': 'mixed-ill', '흉': 'ill-fortune' };
    var suriName = function (n) { return (E && E.suri && E.suri.names && E.suri.names[n]) || n; };
    if ((m = /^음령오행 (.+)→(.+)이 (\S+)→(\S+) 순방향 상생으로 자연스럽습니다\.$/.exec(s))) {
      return 'Sound elements ' + m[1] + '→' + m[2] + ' (' + enElHanja(m[3]) + '→' + enElHanja(m[4]) + ') flow naturally in a forward generating relation.';
    }
    if ((m = /^(원획|필획) 기준 (원격|형격|이격|정격) (\d+)\(([^)]+)\) — 전통 수리 (대길|길|반길|평|반흉|흉)수\.$/.exec(s))) {
      return basis[m[1]] + ' basis: ' + grids[m[2]] + ' ' + m[3] + ' (' + suriName(m[4]) + ') — traditionally a ' + (grades[m[5]] || m[5]) + ' number.';
    }
    if ((m = /^사주에서 부족한 (.+) 기운을 이름의 초성·자원오행이 보완합니다\.$/.exec(s))) {
      return 'The name’s initials and hanja character elements supply ' + enElementsHanja(m[1].split('·')) + ' — the energy your chart lacks.';
    }
    if (s === '사주 오행 분포에 뚜렷한 부족 오행이 없어 이름이 균형을 해치지 않습니다.') return 'Your chart has no clearly deficient element, so the name does not disturb the balance.';
    if (s === '이름 한자의 훈·뜻이 모두 확인됩니다.') return 'The meaning of every hanja in the name is confirmed.';
    if (s === '발음이 부드러워 걸림이 없습니다.') return 'The pronunciation flows smoothly without catches.';
    if (s === '두드러진 강점 규칙은 없지만 치명적인 상충 요소도 확인되지 않았습니다.') return 'No standout strength rule was triggered, and no serious conflict was found either.';
    if ((m = /^발음 걸림이 있습니다: (.+)\.$/.exec(s))) return 'Pronunciation catches: ' + enPenaltyText(m[1]) + '.';
    if ((m = /^음령오행 (.+)→(.+)\((\S+)→(\S+)\)이 상극입니다 — 전통 음령오행 기준 주의\.$/.exec(s))) {
      return 'Sound elements ' + m[1] + '→' + m[2] + ' (' + enElHanja(m[3]) + '→' + enElHanja(m[4]) + ') are in an overcoming relation — a caution under traditional sound-element reading.';
    }
    if ((m = /^(원획|필획) 기준 (원격|형격|이격|정격) (\d+)\(([^)]+)\) — 전통 수리 기준 주의\(예측 아님\)\.$/.exec(s))) {
      return basis[m[1]] + ' basis: ' + grids[m[2]] + ' ' + m[3] + ' (' + suriName(m[4]) + ') — a caution under traditional numerology (not a prediction).';
    }
    if ((m = /^81수리 (.+)은 출처에 따라 길·흉 분류가 갈리는 수\(disputed\) — 단정하지 않습니다\.$/.exec(s))) {
      return 'Stroke number ' + m[1] + ' is disputed across sources as good or ill — not stated as certain.';
    }
    if ((m = /^81수리 (.+)은 출처가 갈리는 수\(disputed\) — 길·흉을 단정하지 않음$/.exec(s))) {
      return 'Stroke number ' + m[1] + ' is disputed across sources — good or ill is not stated as certain.';
    }
    if ((m = /^사주에서 부족한 (.+) 오행을 이름의 초성·자원오행이 채우지 못했습니다\.$/.exec(s))) {
      return 'The name’s initials and hanja character elements do not supply the deficient ' + enElementsHanja(m[1].split('·')) + ' energy in your chart.';
    }
    if (s === '훈·뜻 정보가 비어 있는 한자가 있습니다.') return 'Some hanja have no recorded meaning.';
    if (s === '전통 성명학 기준에서 두드러진 주의 항목은 확인되지 않았습니다.') return 'No notable caution item was found under traditional name study.';
    if ((m = /^부족 오행 (\S+)를 채우려면 초성 (.+) 계열이나 자원오행 \S+ 한자가 전통적으로 보완으로 봅니다 — 해석 참고 포인트입니다\.$/.exec(s))) {
      return 'To add the deficient ' + enElHanja(m[1]) + ', initials in the ' + jamoRomList(m[2]) + ' group or hanja with the ' + enElHanja(m[1]) + ' element are traditionally seen as balancing — a reference point for reading.';
    }
    if (s === "scores are a cultural reference, not a judgment of a name's worth") return t('culturalNote');
    if (s === '발음이 걸리는 구간은 천천히 또박또박 부르는 연습이 도움이 됩니다.') return 'For spots where pronunciation catches, practicing slowly and clearly helps.';
    if (s === '이 진단은 이미 쓰고 있는 이름의 해석 참고이며 개명을 권하지 않습니다.') return 'This diagnosis is a reference reading of the name already in use and does not recommend changing it.';
    if (s === '성씨가 표(26개 성씨)에 없어 성씨 한자·수리가 해당 없습니다.') return 'The surname is not in the table of 26 surnames, so surname hanja and numerology do not apply.';
    if ((m = /^성씨 한자 미확정 — (.+)의 한자 후보: (.+)\. 한자 입력칸에 성씨 한자를 직접 입력하기 전에는 수리\(원형이정\)를 계산하지 않습니다\.$/.exec(s))) {
      return 'Surname hanja unconfirmed — candidates for ' + m[1] + ': ' + m[2] + '. Numerology (won-hyeong-i-jeong) is not calculated until the surname hanja is entered.';
    }
    if ((m = /^인명용 한자 536자 풀 밖 글자: (.+) — 수리·자원오행 제외\(한자 뜻은 있는 그대로 표시\)$/.exec(s))) {
      return 'Characters outside the 536-hanja name pool: ' + m[1] + ' — excluded from numerology and character elements (meanings shown as given).';
    }
    if (s === '한글만 입력 — 한자 뜻·수리(4격) 제외, 나머지 항목으로 100점 정규화') return 'Hangul only — hanja meanings and numerology (four grids) excluded; the remaining factors are normalized to 100.';
    if (s === '한글만 입력 — 한자 획수·수리 제외, 나머지 항목으로 100점 정규화') return 'Hangul only — hanja strokes and numerology excluded; the remaining factors are normalized to 100.';
    if (s === '원형이정 4격은 성 1자 + 이름 2자만 계산 — 외자 이름·복성은 해당 없음(제외 후 100점 정규화)') return 'The four won-hyeong-i-jeong grids are calculated only for a one-syllable surname plus a two-syllable given name — not applicable to one-syllable or compound-surname names (excluded, normalized to 100).';
    if (s === '원형이정 4격은 성 1자 + 이름 2자만 계산 — 해당 없음') return 'The four won-hyeong-i-jeong grids are calculated only for a one-syllable surname plus a two-syllable given name — not applicable.';
    if (s === '성씨 한자 미확정 — 수리 제외, 나머지 항목으로 100점 정규화') return 'Surname hanja unconfirmed — numerology excluded; the remaining factors are normalized to 100.';
    if (s === '획수 정보가 없는 한자 포함 — 수리 제외, 나머지 항목으로 100점 정규화') return 'Includes hanja without stroke data — numerology excluded; the remaining factors are normalized to 100.';
    if ((m = /^획수 기준에 따라 수리가 달라집니다 — (won|fil) 기준 ([\d.]+) \/ (won|fil) 기준 ([\d.]+) \((원획|필획) 기준으로 계산, 기준 차이 참고\)$/.exec(s))) {
      var b1 = m[1] === 'won' ? 'original strokes' : 'written strokes';
      var b2 = m[3] === 'won' ? 'original strokes' : 'written strokes';
      return 'Numerology differs by stroke basis — ' + b1 + ' basis ' + m[2] + ' / ' + b2 + ' basis ' + m[4] + ' (calculated on the ' + basis[m[5]].toLowerCase() + ' basis; note the difference between bases).';
    }
    if ((m = /^자원오행 값이 없는 한자\(미상\): (.+) — 감점하지 않음$/.exec(s))) {
      return 'Hanja without a character-element value (unknown): ' + m[1] + ' — not deducted.';
    }
    if (s === '생년월일 미입력 — 사주 보완 제외, 나머지 항목으로 100점 정규화') return 'No birth date — saju balance excluded; the remaining factors are normalized to 100.';
    return s;
  }
  function enName(out) {
    enBirthInfo(out.birth_info);
    var name = out.name || {};
    var E = enData();
    arr(name.sound && name.sound.pairs).forEach(function (p) {
      p.relation_ko = (E && E.soundRelation && E.soundRelation[p.relation]) || p.relation_ko;
    });
    if (name.suri) {
      name.suri.note = name.suri.note ? enNameSentence(name.suri.note, name) : name.suri.note;
      if (name.suri.grids) {
        ['won', 'hyeong', 'i', 'jeong'].forEach(function (k) {
          var g = name.suri.grids[k];
          if (!g) return;
          g.label = (E && E.suri.labels[g.label]) || g.label;
          g.stage = (E && E.suri.stages[g.stage]) || g.stage;
          g.name = (E && E.suri.names[g.name]) || g.name;
          g.grade = (E && E.suri.grades[g.grade]) || g.grade;
          g.class = (E && E.suri.classes[g.class]) || g.class;
        });
      }
      if (name.suri.other_basis && name.suri.other_basis.grids) {
        ['won', 'hyeong', 'i', 'jeong'].forEach(function (k) {
          var g = name.suri.other_basis.grids[k];
          if (!g) return;
          g.name = (E && E.suri.names[g.name]) || g.name;
          g.grade = (E && E.suri.grades[g.grade]) || g.grade;
        });
      }
    }
    function stripHun(list) {
      arr(list).forEach(function (c) {
        if (c.meaning_en) c.hun = '';
        if (c.reading !== undefined) c.reading = '';
      });
    }
    stripHun(name.chars);
    if (name.meaning) stripHun(name.meaning.chars);
    arr(name.fluency && name.fluency.penalties).forEach(function (p) { p.reason = enPenaltyReason(p.reason); });
    ['strengths', 'issues', 'improvements', 'warnings', 'notes'].forEach(function (k) {
      if (arr(name[k]).length) name[k] = name[k].map(function (s) { return enNameSentence(s, name); });
    });
    if (out.footerDisclaimer) out.footerDisclaimer = t('footerDisclaimer');
  }

  /* ---- fortune ---- */
  function enFortuneRuleRegex(ko) {
    var parts = String(ko || '').split(/(\{[a-z_]+\})/);
    var src = parts.map(function (p) {
      if (/^\{[a-z_]+\}$/.test(p)) return '([0-9]+(?:\\.[0-9]+)?|[\\s\\S]+?)';
      return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('');
    return new RegExp('^' + src + '$');
  }
  function enFortuneRuleLookup() {
    var raw = (window.SAJU_RAW_DATA && window.SAJU_RAW_DATA.interpretations && window.SAJU_RAW_DATA.interpretations.fortune) || {};
    var E = enData();
    var rules = (raw.rules || {});
    return Object.keys(rules).map(function (code) {
      var r = rules[code];
      var en = E && E.fortune && E.fortune.rules && E.fortune.rules[code];
      if (!en) return null;
      return {
        code: code, domain: r.domain,
        textRe: enFortuneRuleRegex(r.text), basisRe: enFortuneRuleRegex(r.basis),
        textEn: en.text, basisEn: en.basis
      };
    }).filter(Boolean);
  }
  function fillEnTemplate(tpl, captured) {
    var i = 0;
    return String(tpl || '').replace(/\{[a-z_]+\}/g, function () { return captured[i++] !== undefined ? captured[i - 1] : ''; });
  }
  function enFortuneText(text, lookup, field) {
    for (var i = 0; i < lookup.length; i++) {
      var re = field === 'basis' ? lookup[i].basisRe : lookup[i].textRe;
      var m = re.exec(text);
      if (m) return fillEnTemplate(field === 'basis' ? lookup[i].basisEn : lookup[i].textEn, m.slice(1));
    }
    return text;
  }
  function enFortuneRelations(list) {
    arr(list).forEach(function (r) {
      if (r.relation) r.relation = REL_EN[r.relation] || r.relation;
      if (r.detail) r.detail = enRelationDetail(r.detail);
    });
    return list;
  }
  function enPillarWord(k) {
    return { '년주': 'year pillar', '월주': 'month pillar', '일주': 'day pillar', '시주': 'hour pillar', '원국': 'natal chart' }[k] || k;
  }
  function enSewunSummary(summary) {
    var m = /^(\d+) (\S+)년은 일간 (\S+) 기준 천간 (\S+)·지지 본기 (\S+)의 기운이 들어오는 해입니다\./.exec(summary || '');
    if (!m) return summary;
    var out = m[1] + ' ' + m[2] + ' — a year in which, relative to day master ' + m[3] + ' (' + enGanRom(m[3]) +
      '), the stem brings ' + enTenGod(m[4]) + ' and the branch’s main stem brings ' + enTenGod(m[5]) + '.';
    var rest = summary.slice(m[0].length);
    var rel = / 원국과의 관계: (.*?)\.(?= 세운 신살:|$)/.exec(rest);
    if (rel) {
      var parts = rel[1].split(', ').map(function (item) {
        var mm = /^(\S+) (\S+) ([^(]+)\((.*)\)$/.exec(item);
        if (!mm) return item;
        return enPillarWord(mm[1]) + ' ' + mm[2] + ' ' + (REL_EN[mm[3]] || mm[3]) + ' (' + enRelationDetail(mm[4]) + ')';
      });
      out += ' Relations to the natal chart: ' + parts.join(', ') + '.';
    }
    var sinsal = / 세운 신살: (.*?)\.$/.exec(rest);
    if (sinsal) {
      var E = enData();
      out += ' Year sinsal: ' + sinsal[1].split(', ').map(function (n) { return (E && E.sinsal.names[n]) || n; }).join(', ') + '.';
    }
    return out;
  }
  function enMonthlyNote(note) {
    if (!note) return note;
    if (note === '사주년 첫 달 — 입춘부터 시작') return 'First month of the saju year — starts at Ipchun (Start of Spring)';
    if (note === '달력상 다음 해 1월(소한~입춘) 구간') return 'Calendar January of the following year (Sohan to Ipchun)';
    return note;
  }
  function enDaewunNote(note) {
    var m;
    if (!note) return note;
    if (note.indexOf('대운수는 3일=1년') === 0) return 'Daewunsu (the starting age of the daewun period) follows the convention 3 days = 1 year and 1 day = 4 months (rounded). Rounding conventions differ by school.';
    if ((m = /^(양간|음간) (\S+) · (남|여) → (forward|backward)$/.exec(note))) {
      return (m[1] === '양간' ? 'Yang stem ' : 'Yin stem ') + m[2] + ' · ' + (m[3] === '남' ? 'male' : 'female') + ' → ' + m[4];
    }
    if (note.indexOf('출생 시각 미입력 — 정오(12:00)') === 0) return 'Birth time not entered — daewunsu is approximated from the distance to noon (12:00); it may differ by about ±1 year.';
    if ((m = /^대상 연도 (\d+)년은 1~10대운 기간 밖 — 현재 대운 없음$/.exec(note))) return 'The target year ' + m[1] + ' falls outside the 1st–10th daewun periods — no current daewun.';
    if (note.indexOf('성별 미입력') === 0) return 'Gender not entered — forward or backward cannot be set, so daewun is excluded.';
    if (note.indexOf('전통 해석의 참고이며') === 0) return (enData().fortune || {}).disclaimer || note;
    return note;
  }
  function enDaewunStartNote(note) {
    var m = /^(다음 절|이전 절) (.+)까지 ([\d.]+)일 ÷ 3 → (\d+)년 (\d+)개월\(대운수 (\d+)\)$/.exec(note || '');
    if (!m) return note;
    return (m[1] === '다음 절' ? 'Next' : 'Previous') + ' term ' + enTerm(m[2]) + ': ' + m[3] + ' days ÷ 3 → ' + m[4] + ' years ' + m[5] + ' months (daewunsu ' + m[6] + ')';
  }
  function enFortuneNote(note) {
    var m;
    if (!note) return note;
    if ((m = /^(\d+)년 1월\(소한 (.+) ~ 입춘 (.+)\)은 (\d+) (\S+)년 (\S+)월에 해당 — (\d+) 사주년 월운은 입춘\(寅月\)부터 12개월\.$/.exec(note))) {
      return 'January ' + m[1] + ' (Sohan ' + m[2] + ' – Ipchun ' + m[3] + ') belongs to the ' + m[4] + ' ' + m[5] + ' saju year, ' + m[6].replace('월', ' month') + ' — the monthly flow for the ' + m[7] + ' saju year runs 12 months from Ipchun (寅 month).';
    }
    return enDaewunNote(note);
  }
  function enFortune(out) {
    enBirthInfo(out.birth_info);
    var f = out.fortune || {};
    var E = enData();
    var lookup = enFortuneRuleLookup();
    f.year_stem_ten_god = enTenGod(f.year_stem_ten_god);
    f.year_branch_ten_god = enTenGod(f.year_branch_ten_god);
    if (f.daewun) {
      var d = f.daewun;
      d.direction_ko = d.direction === 'forward' ? 'Forward' : 'Backward';
      if (d.start) {
        d.start.term = enTerm(d.start.term);
        d.start.note = enDaewunStartNote(d.start.note);
      }
      arr(d.periods).forEach(function (p) {
        p.stem_ten_god = enTenGod(p.stem_ten_god);
        p.branch_ten_god = enTenGod(p.branch_ten_god);
      });
      if (d.current) {
        d.current.stem_ten_god = enTenGod(d.current.stem_ten_god);
        d.current.branch_ten_god = enTenGod(d.current.branch_ten_god);
      }
      d.notes = arr(d.notes).map(enDaewunNote);
    }
    if (f.sewun) {
      var s = f.sewun;
      s.stem_ten_god = enTenGod(s.stem_ten_god);
      s.branch_ten_god = enTenGod(s.branch_ten_god);
      enFortuneRelations(s.relations);
      arr(s.sinsal).forEach(function (x) {
        x.ko_name = x.name;
        x.name = (E && E.sinsal.names[x.name]) || x.name;
        x.note = enSinsalNote(x.note);
        x.basis = enSinsalBasis(x.basis);
      });
      s.summary = enSewunSummary(s.summary);
    }
    arr(f.monthly).forEach(function (mo) {
      mo.term = enTerm(mo.term);
      mo.stem_ten_god = enTenGod(mo.stem_ten_god);
      mo.branch_ten_god = enTenGod(mo.branch_ten_god);
      enFortuneRelations(mo.relations_to_natal);
      mo.note = enMonthlyNote(mo.note);
    });
    if (f.domains) {
      Object.keys(f.domains).forEach(function (key) {
        var dom = f.domains[key];
        if (!dom) return;
        var sumEn = E && E.fortune && E.fortune.summaries && E.fortune.summaries[key] && E.fortune.summaries[key][dom.level];
        if (sumEn) dom.summary = sumEn;
        var defEn = E && E.fortune && E.fortune.defaults && E.fortune.defaults[key];
        dom.points = arr(dom.points).map(function (p) {
          if (defEn) {
            var rawDef = (window.SAJU_RAW_DATA.interpretations.fortune.defaults || {})[key];
            if (p === rawDef) return defEn;
          }
          return enFortuneText(p, lookup, 'text');
        });
        dom.basis = arr(dom.basis).map(function (b) {
          if (b === '두드러진 자극 규칙 없음') return 'No notable trigger rule';
          return enFortuneText(b, lookup, 'basis');
        });
      });
    }
    f.notes = arr(f.notes).map(enFortuneNote);
    if (out.footerDisclaimer) out.footerDisclaimer = t('footerDisclaimer');
  }

  /* ---- match ---- */
  function enMatchRuleLookup() {
    var raw = (window.SAJU_RAW_DATA && window.SAJU_RAW_DATA.interpretations && window.SAJU_RAW_DATA.interpretations.match && window.SAJU_RAW_DATA.interpretations.match.rules) || {};
    var E = enData();
    var list = [];
    Object.keys(raw).forEach(function (code) {
      var r = raw[code];
      var en = E && E.match && E.match.rules && E.match.rules[code];
      if (!en) return;
      Object.keys(r.texts || {}).forEach(function (rel) {
        list.push({ code: code, rel: rel, kind: r.kind, re: enFortuneRuleRegex(r.texts[rel]), en: en[rel] });
      });
    });
    return list;
  }
  function enMatchText(text, relation, lookup) {
    for (var i = 0; i < lookup.length; i++) {
      if (lookup[i].rel !== relation) continue;
      var m = lookup[i].re.exec(text);
      if (m) {
        var caps = m.slice(1).map(function (c) { return enRelationDetail(c, true); });
        return fillEnTemplate(lookup[i].en, caps);
      }
    }
    return text;
  }
  function enMatchDetail(detail) {
    return enRelationDetail(detail);
  }
  function enMatchNote(note) {
    var E = enData(), m;
    var N = (E && E.match && E.match.notes) || {};
    if (!note) return note;
    if (note.indexOf('궁합 점수는') === 0) return N.score || note;
    if (note.indexOf('관계 모드') === 0) return N.mode || note;
    if (note.indexOf('생년월일시·이름은') === 0) return N.privacy || note;
    if (note.indexOf('두 사람 이름이 모두 입력되지 않아') === 0) return N.namesNA || note;
    if ((m = /^([AB]) 이름 한자 중 인명용 536자 풀 밖 글자 (.+) — 자원오행 제외$/.exec(note))) {
      return m[1] + ' name: hanja outside the 536-character name pool: ' + m[2] + ' — character element excluded';
    }
    return note;
  }
  function enMatch(out) {
    if (out.birth_info) { enBirthInfo(out.birth_info.a); enBirthInfo(out.birth_info.b); }
    var m = out.match || {};
    var E = enData();
    var lookup = enMatchRuleLookup();
    var rel = m.relation || 'love';
    if (m.relation_ko) m.relation_ko = t(rel === 'business' ? 'relationBusiness' : rel === 'general' ? 'relationGeneral' : 'relationLove');
    if (m.day_master) {
      ['a', 'b'].forEach(function (k) {
        if (m.day_master[k]) m.day_master[k].ko = enGanRom(m.day_master[k].gan);
      });
      m.day_master.detail = enMatchDetail(m.day_master.detail);
      m.day_master.note = (E.match.notes || {}).dayMasterNote || m.day_master.note;
    }
    if (m.branches) {
      arr(m.branches.pairs).forEach(function (p) {
        p.a = p.a || p.a;
        arr(p.relations).forEach(function (r) { r.detail = enMatchDetail(r.detail); });
      });
      arr(m.branches.group_relations).forEach(function (g) {
        g.name = enGroupName(g.name || g.detail || '');
        if (g.detail) g.detail = g.name;
      });
      m.branches.note = (E.match.notes || {}).branchesNote || m.branches.note;
    }
    if (m.elements) m.elements.note = (E.match.notes || {}).elementsNote || m.elements.note;
    if (m.names) m.names.note = (E.match.notes || {}).namesNote || m.names.note;
    m.strengths = arr(m.strengths).map(function (s) { return enMatchText(s, rel, lookup); });
    m.cautions = arr(m.cautions).map(function (s) { return enMatchText(s, rel, lookup); });
    m.notes = arr(m.notes).map(function (n) {
      var fixed = enMatchNote(n);
      if (fixed !== n) return fixed;
      return enMatchText(n, rel, lookup);
    });
    if (m.advice) {
      var advEn = E && E.match && E.match.advice && E.match.advice[rel] && E.match.advice[rel][m.grade_key];
      if (advEn) m.advice.summary = advEn;
      var tipsEn = E && E.match && E.match.tips && E.match.tips[rel];
      if (tipsEn) m.advice.tips = tipsEn.slice();
    }
    if (out.footerDisclaimer) out.footerDisclaimer = t('footerDisclaimer');
  }

  function localizeEn(panel, res) {
    if (!enData()) return res;
    var out = JSON.parse(JSON.stringify(res));
    if (panel === 'read') enRead(out);
    else if (panel === 'name') enName(out);
    else if (panel === 'fortune') enFortune(out);
    else if (panel === 'match') enMatch(out);
    return out;
  }

  /* ---------- 사주풀이 렌더링 ---------- */
  function renderRead(res) {
    resetGloss();
    if (lang === 'en') res = localizeEn('read', res);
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
      var stemGod = key === 'day' ? t('dayMaster') : tenGodText(bp.stem || '');
      return '<div class="card pillar-card' + (key === 'day' ? ' is-day' : '') + '">' +
        '<div class="pillar-label">' + esc(pillarLabel(key)) + '</div>' +
        '<div class="pillar-ganji">' + esc(gz) + '</div>' +
        '<div class="pillar-meta">' + elementLabel(stemEl) + ' · ' + elementLabel(branchEl) + '</div>' +
        '<div class="pillar-meta">' + esc(t('tenGod')) + ': ' + esc(stemGod) +
        (arr(bp.hidden).length ? ' / ' + esc(arr(bp.hidden).map(tenGodText).join(' · ')) : '') + '</div></div>';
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
      (saju.primary_deficient ? ' (' + esc(t('primaryDeficientMain')) + ')' : '') + '</p>' +
      '<p>' + esc(t('excess')) + ': <strong>' +
      (arr(saju.excess).length ? elementList(saju.excess) : esc(t('noExcess'))) + '</strong></p>' +
      (saju.method ? '<p class="muted small">' + glossEsc(String(saju.method).replace('simple-v1', t('methodSimple'))) + '</p>' : '') +
      (saju.simple_strength_note ? '<p class="small">' + glossEsc(saju.simple_strength_note) + '</p>' : ''));

    /* 십성 */
    var tgRows = PILLAR_KEYS.map(function (key) {
      var bp = byPillar[key] || {};
      return '<tr><td>' + esc(pillarLabel(key)) + ' ' + esc(pillars[key] || '—') + '</td><td>' +
        esc(key === 'day' ? t('dayMaster') : tenGodText(bp.stem || '-')) + '</td><td>' +
        esc(arr(bp.hidden).map(tenGodText).join(' · ') || '-') + '</td></tr>';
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
      (lang === 'en' && strength.label ? '' : '') + '</span> · ' +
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
          (SINSAL_EASY[s.ko_name || s.name] ? ' <span class="term-easy">' + esc(SINSAL_EASY[s.ko_name || s.name][lang]) + '</span>' : '') +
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
        return esc(h.gan || '') + ' (' + elementLabel(h.element) + ', ' + esc(tenGodText(h.ten_god || '')) +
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
    var notes = arr(info.notes).concat(arr(saju.notes)).map(function (n) {
      return String(n).replace('(strength-v1)', lang === 'en' ? '(strength rules v1)' : '(강약 규칙 v1)');
    });
    html += cardHtml(t('birthInfoTitle'),
      '<p>' + esc(t('sajuYear')) + ': ' + esc(info.saju_year !== undefined ? info.saju_year : '-') +
      ' · ' + esc(t('utcOffset')) + ': ' + esc(info.utc_offset || '-') +
      ' · ' + esc(t('timeIncluded')) + ': ' + esc(info.time_included ? t('yes') : t('no')) + '</p>' +
      (info.month_term ? '<p>' + esc(t('solarTerm')) + ': ' + esc(info.month_term.name || '') +
        ' (' + esc(info.month_term.month || '') + ') ' + esc(info.month_term.at || '') + '</p>' : '') +
      (info.boundary ? '<p class="warn-text">' + esc(t('boundaryWarn')) + '</p>' : '') +
      (notes.length ? listHtml(notes) : ''));

    return shortsRead(res) + detailsWrap(html) + resultFoot(res.disclaimer);
  }

  /* ---------- 내 이름 진단 렌더링 ---------- */
  function renderName(res) {
    resetGloss();
    if (lang === 'en') res = localizeEn('name', res);
    var name = res.name || {};
    var html = '';
    html += '<div class="result-head"><div><h3>' + esc(name.full_hangul || '') +
      (name.full_hanja ? ' ' + esc(name.full_hanja) : '') + '</h3>' +
      '<p class="sub">' + esc(t('nameScoreHead')) + '</p>' +
      '<p class="sub small">' + esc(t('noRename')) + '</p></div>' +
      '<div class="score-box"><div class="score-num">' + num1(name.score) + '</div>' +
      '<div class="score-grade">' + esc(gradeLabel(name.grade)) +
      ' / ' + esc(name.score_max || 100) + '</div></div></div>';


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
      '<p class="small">' + esc(t('surnameCho')) + ' ' + esc(choText(surname.cho) || '-') +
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
      chain += '<span class="node">' + esc(syl) + ' ' + esc(choText(cho)) +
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
        otherHtml = '<p class="small">' + esc(t('otherBasis')) + (lang === 'en' ? ' — ' : ' (') +
          esc(other.basis === 'fil' ? t('strokesFil') : t('strokesWon')) + (lang === 'en' ? ': ' : '): ') +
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
          ? '<p class="warn-text small">' + esc(t('disputedNumbers')) + ': ' + esc(arr(suri.disputed_numbers).join(', ')) + '</p>' : ''));
    } else {
      html += cardHtml(t('suriTitle'),
        secHint('secSuri') +
        '<p>' + esc(suri.note || t('notApplicable')) + '</p>' +
        '<p class="muted small">' + esc(t('excluded')) + '</p>');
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
        '<p class="muted small">' + esc(t('excluded')) + '</p>');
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
        '<p class="muted">' + esc(t('excluded')) + '</p>');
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
      html += cardHtml(t('notesTitle'), listHtml(arr(name.notes).map(function (n) {
        return n === "scores are a cultural reference, not a judgment of a name's worth"
          ? t('culturalNote') : n;
      })));
    }
    var cta = '<p><a class="kname-cta" href="https://kname.chorokong.com/" target="_blank" ' +
      'rel="noopener noreferrer">' + esc(t('knameCta')) + ' →</a></p>';
    return shortsName(res) + detailsWrap(html) + cta + resultFoot(res.disclaimer);
  }

  /* ---------- 운세 렌더링 ---------- */
  function relationLine(r) {
    var target = r.pillar_stem || r.pillar_branch ||
      (arr(r.members).length ? arr(r.members).join('·') : '');
    return pillarShort(r.with) + (target ? ' ' + target : '') + ' ' +
      (r.relation || '') + (r.detail ? (lang === 'en' ? ' (' : '(') + r.detail + ')' : '');
  }

  function renderFortune(res) {
    resetGloss();
    if (lang === 'en') res = localizeEn('fortune', res);
    var fortune = res.fortune || {};
    var info = res.birth_info || {};
    var html = '';
    html += '<div class="result-head"><div><h3>' + esc(fortune.target_year) +
      (lang === 'en'
        ? esc(t('fortuneHeadSuffix')) + ' · ' + esc(fortune.year_pillar || '')
        : ' ' + esc(fortune.year_pillar || '') + esc(t('fortuneHeadSuffix'))) + '</h3>' +
      '<p class="sub">' + esc(t('yearPillar')) + ' ' + esc(fortune.year_pillar || '') +
      ' · ' + esc(t('stemTenGod')) + ': ' + esc(fortune.year_stem_ten_god || '') +
      ' · ' + esc(t('branchTenGod')) + ': ' + esc(fortune.year_branch_ten_god || '') + '</p>' +
      (info.month_term ? '<p class="sub small">' + esc(t('birthSolarTerm')) + ' ' +
        esc(info.month_term.name || '') + ' ' + esc(info.month_term.at || '') + '</p>' : '') +
      '</div></div>';

    /* 대운 */
    var daewun = fortune.daewun;
    if (!daewun || fortune.daewun_status === 'not_applicable') {
      html += cardHtmlRich(glossLabel(t('daewunTitle'), '대운'), secHint('secDaewun') + '<p>' + esc(t('daewunNoGender')) + '</p>');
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
      html += cardHtmlRich(glossLabel(t('daewunTitle'), '대운'),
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
    html += cardHtmlRich(glossLabel(t('sewunTitle'), '세운'),
      secHint('secSewun') +
      '<p><strong>' + esc(sewun.pillar || fortune.year_pillar || '') + '</strong> · ' +
      esc(t('stemTenGod')) + ' ' + glossEsc(sewun.stem_ten_god || fortune.year_stem_ten_god || '') +
      ' · ' + esc(t('branchTenGod')) + ': ' +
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
      return '<div class="mini-card"><p class="small muted">' + esc(m.month) + (lang === 'en' ? '' : esc(t('monthUnit'))) +
        ' · ' + esc(m.term || '') + '</p>' +
        '<p class="month-pillar">' + esc(m.pillar || '') + '</p>' +
        '<p class="small">' + esc(m.start || '') + ' ~ ' + esc(m.end || '') + '</p>' +
        '<p class="small">' + glossEsc(m.stem_ten_god || '') + ' · ' + glossEsc(m.branch_ten_god || '') + '</p>' +
        '<p class="small">' + esc(t('monthlyRelation')) + ': ' +
        glossEsc(rels.length ? rels.join(', ') : t('noRelations')) + '</p>' +
        (m.note ? '<p class="small muted">' + glossEsc(m.note) + '</p>' : '') + '</div>';
    }).join('');
    html += cardHtmlRich(glossLabel(t('monthlyTitle'), '월운'), secHint('secMonthly') + '<div class="month-grid">' + monthCards + '</div>');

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
        (lang === 'ko' && d.level ? '' : '') + '</span></h3>' +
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
    return shortsFortune(res) + detailsWrap(html) + resultFoot(res.disclaimer);
  }

  /* ---------- 궁합 렌더링 ---------- */
  function renderMatch(res) {
    resetGloss();
    if (lang === 'en') res = localizeEn('match', res);
    var match = res.match || {};
    var html = '';
    var relationLabel = lang === 'en'
      ? t(match.relation === 'business' ? 'relationBusiness'
        : match.relation === 'general' ? 'relationGeneral' : 'relationLove')
      : (match.relation_ko || '');
    html += '<div class="result-head"><div><h3>' + esc(relationLabel) + '</h3>' +
      '<p class="sub">' + esc(t('matchScoreHead')) + '</p></div>' +
      '<div class="score-box"><div class="score-num">' + num1(match.score) + '</div>' +
      '<div class="score-grade">' + esc(gradeLabel(match.grade)) +
      ' / ' + esc(match.score_max || 100) + '</div></div></div>';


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
      '<p>' + esc(t('relationWord')) + ': <strong>' + glossSpan(relText(dm.relation || '')) + '</strong>' +
      (dm.detail ? ' · ' + esc(dm.detail) : '') +
      ' · ' + esc(t('fraction')) + ' ' + numTrim(dm.fraction) + '</p>' +
      (dm.note ? '<p class="small muted">' + glossEsc(dm.note) + '</p>' : ''));

    /* 지지 관계 */
    var branches = match.branches || {};
    var pairCards = arr(branches.pairs).map(function (p) {
      var rels = arr(p.relations).map(function (r) {
        return glossSpan(relText(r.name || '')) + (r.detail ? esc((lang === 'en' ? ' (' : '(') + r.detail + ')') : '');
      });
      return '<div class="mini-card"><h4>' + esc(branchLabelText(p.label || '')) + ' ' +
        esc(p.a || '') + '·' + esc(p.b || '') + '</h4>' +
        '<p>' + (rels.length ? rels.join(', ') : esc(t('noRelations'))) + '</p>' +
        '<p class="small">' + esc(t('pairScore')) + ' ' + numTrim(p.score) +
        ' · ' + esc(t('weight')) + ' ' + numTrim(p.weight) + '</p></div>';
    }).join('');
    var groups = arr(branches.group_relations).map(function (g) {
      return glossSpan(relText(g.type || '')) + ' ' + esc(g.name || g.detail || '') +
        (arr(g.members).length ? esc(' (' + arr(g.members).join('·') + ')') : '');
    });
    html += cardHtml(t('branchesTitle'),
      secHint('secBranches') +
      (lang === 'en' ? '<p class="small muted">' + esc(t('relationLegend')) + '</p>' : '') +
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
    return shortsMatch(res) + detailsWrap(html) + resultFoot(match.disclaimer || res.disclaimer);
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

  /* Mobile numeric entry (Issue #13): phone numeric keypads have no ':' or
     '-', so the user types digits only and separators are inserted while
     typing. The digit buffer is the source of truth; the caret is restored
     by digit index so backspace removes one digit at a time and editing in
     the middle keeps the caret in place. Blur/submit still finish partial
     values through normalizeDateValue()/normalizeTimeValue() above. */
  function formatDateDigits(digits) {
    if (digits.length <= 4) return digits;
    if (digits.length <= 6) return digits.slice(0, 4) + '-' + digits.slice(4);
    return digits.slice(0, 4) + '-' + digits.slice(4, 6) + '-' + digits.slice(6);
  }
  function formatTimeDigits(digits) {
    if (digits.length <= 2) return digits;
    /* 930 is a finished 9:30 (93 cannot be an hour); 073 is 07:3 on its way
       to 0730. A 1-digit hour is typed with a leading zero (0123 = 01:23). */
    if (digits.length === 3 && Number(digits.slice(0, 2)) > 23) {
      return '0' + digits.charAt(0) + ':' + digits.slice(1);
    }
    return digits.slice(0, 2) + ':' + digits.slice(2);
  }
  function attachNumericField(id, kind) {
    var el = byId(id);
    if (!el || !el.addEventListener) return;
    var maxDigits = kind === 'date' ? 8 : 4;
    var format = kind === 'date' ? formatDateDigits : formatTimeDigits;
    el.addEventListener('input', function (event) {
      if (event && event.isComposing) return;
      var raw = String(el.value || '');
      var caret = typeof el.selectionStart === 'number' ? el.selectionStart : raw.length;
      var trimmed = raw.trim();
      var inputType = event && typeof event.inputType === 'string' ? event.inputType : '';
      var pasted = inputType === 'insertFromPaste';
      var deleting = inputType.indexOf('delete') === 0;
      /* A date typed with its own separators (1990-5-7 / 1990.5.7) keeps
         that shape while focused: dropping the separator would merge a
         single-digit month with the day (1990-57). Blur normalizes it.
         Digits-only entry still gets its separators inserted below. */
      if (kind === 'date' && !pasted && !deleting && trimmed.length > 4
        && /^\d{4}[-./]\d{0,2}([-./]\d{0,2})?$/.test(trimmed)) {
        return;
      }
      var digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, '').length;
      var digits = raw.replace(/\D/g, '').slice(0, maxDigits);
      var formatted = format(digits);
      /* A pasted value that already carries separators keeps its own
         grouping (1990.5.7 -> 1990-05-07), which digits alone cannot tell. */
      if (pasted && kind === 'date' && /^\d{4}[-./]\d{1,2}[-./]\d{1,2}$/.test(trimmed)) {
        formatted = normalizeDateValue(trimmed);
        digitsBeforeCaret = formatted.replace(/\D/g, '').length;
      } else if (pasted && kind === 'time' && /^\d{1,2}[:.]\d{1,2}$/.test(trimmed)) {
        formatted = normalizeTimeValue(trimmed);
        digitsBeforeCaret = formatted.replace(/\D/g, '').length;
      }
      if (formatted !== raw) el.value = formatted;
      if (el.setSelectionRange) {
        var pos = 0;
        var seen = 0;
        while (pos < formatted.length && seen < digitsBeforeCaret) {
          if (/\d/.test(formatted.charAt(pos))) seen += 1;
          pos += 1;
        }
        try { el.setSelectionRange(pos, pos); } catch (err) { /* caret is best-effort */ }
      }
    });
    el.addEventListener('blur', function () {
      var normalized = kind === 'date' ? normalizeDateValue(el.value) : normalizeTimeValue(el.value);
      if (normalized !== el.value) el.value = normalized;
    });
  }

  /* Hanja picker (Issue #13): phones have no hanja conversion key, so each
     hanja field gets a syllable-by-syllable picker fed only by the data
     already loaded in window.SAJU_RAW_DATA (surnames + the 536-char
     inmyeong table). Direct typing/pasting in the field always still works. */
  var HANJA_PICKER_PAIRS = [
    { nameId: 'name-full', hanjaId: 'name-hanja' },
    { nameId: 'match-a-name', hanjaId: 'match-a-hanja' },
    { nameId: 'match-b-name', hanjaId: 'match-b-hanja' }
  ];
  var hanjaPickers = {};
  var hanjaReadingIndex = null;

  function hanjaCandidatesFor(syllable, isSurname) {
    var raw = window.SAJU_RAW_DATA || {};
    var seen = {};
    var out = [];
    function push(ch, meta) {
      if (!ch || seen[ch]) return;
      seen[ch] = true;
      out.push({ ch: ch, meta: meta || {} });
    }
    if (isSurname) {
      var surnames = raw.surnames || [];
      for (var i = 0; i < surnames.length; i += 1) {
        if (surnames[i].hangul === syllable) {
          push(surnames[i].hanja, {
            hun: surnames[i].meaning_ko || '',
            meaningEn: (surnames[i].meaning_en || []).join(', '),
            element: surnames[i].element || '',
            strokes: surnames[i].strokes || {}
          });
          (surnames[i].hanja_alt || []).forEach(function (ch) { push(ch, null); });
          break;
        }
      }
    }
    if (!hanjaReadingIndex) {
      hanjaReadingIndex = {};
      var table = raw.hanja || {};
      Object.keys(table).forEach(function (ch) {
        (table[ch].reading || []).forEach(function (reading) {
          if (!hanjaReadingIndex[reading]) hanjaReadingIndex[reading] = [];
          hanjaReadingIndex[reading].push(ch);
        });
      });
    }
    (hanjaReadingIndex[syllable] || []).forEach(function (ch) {
      var info = (raw.hanja || {})[ch] || {};
      push(ch, {
        hun: info.hun || '',
        meaningEn: String(info.meaning_en || '').split(';')[0].trim(),
        element: info.element || '',
        strokes: info.strokes || {}
      });
    });
    /* Surname alt chars pushed without meta get table meta when available. */
    out.forEach(function (cand) {
      if (!cand.meta.hun && !cand.meta.meaningEn) {
        var info = (raw.hanja || {})[cand.ch];
        if (info) {
          cand.meta = {
            hun: info.hun || '',
            meaningEn: String(info.meaning_en || '').split(';')[0].trim(),
            element: info.element || '',
            strokes: info.strokes || {}
          };
        }
      }
    });
    return out;
  }

  function hanjaMetaText(meta) {
    var parts = [];
    if (lang === 'en') {
      if (meta.meaningEn) parts.push(meta.meaningEn);
      else if (meta.hun) parts.push(meta.hun);
      if (meta.element && ELEMENT_EN[meta.element]) parts.push(ELEMENT_EN[meta.element]);
    } else {
      if (meta.hun) parts.push(meta.hun);
      else if (meta.meaningEn) parts.push(meta.meaningEn);
      if (meta.element && ELEMENT_KO[meta.element]) parts.push(ELEMENT_KO[meta.element]);
    }
    var strokes = meta.strokes && (meta.strokes.won || meta.strokes.fil);
    if (strokes) parts.push(strokes + t('hanjaPickStrokes'));
    return parts.join(' · ');
  }

  function pickerName(picker) {
    return val(picker.nameId);
  }
  function pickerNameValid(picker) {
    var name = pickerName(picker);
    return name.length >= 2 && /^[가-힣]+$/.test(name);
  }
  /* Keep picks that still fit the (possibly edited) name, clear the rest. */
  function syncPickerPicks(picker) {
    var name = pickerName(picker);
    var next = [];
    for (var i = 0; i < name.length; i += 1) {
      var picked = picker.picks[i] || '';
      if (picked) {
        var cands = hanjaCandidatesFor(name.charAt(i), i === 0);
        var fits = cands.some(function (cand) { return cand.ch === picked; });
        /* A directly typed char outside the table is kept as-is. */
        if (!fits && picker.typedDirectly) fits = true;
        if (!fits) picked = '';
      }
      next.push(picked);
    }
    picker.picks = next;
    if (picker.active >= name.length) picker.active = Math.max(0, name.length - 1);
  }
  function writePickerValue(picker) {
    var el = byId(picker.hanjaId);
    if (!el) return;
    el.value = picker.picks.join('');
    picker.lastWritten = el.value;
  }
  function renderHanjaPicker(picker) {
    var panel = byId(picker.panelId);
    if (!panel) return;
    var name = pickerName(picker);
    var html = '<div class="hanja-picker-head">'
      + '<span class="hanja-picker-hint">' + esc(t('hanjaPickHint')) + '</span>'
      + '<button type="button" class="hanja-picker-tool" data-pick-clear="1">' + esc(t('hanjaPickClear')) + '</button>'
      + '<button type="button" class="hanja-picker-tool" data-pick-close="1">' + esc(t('hanjaPickClose')) + '</button>'
      + '</div>';
    html += '<div class="hanja-syllables" role="tablist" aria-label="' + esc(t('hanjaPickAria')) + '">';
    for (var i = 0; i < name.length; i += 1) {
      var sub = (i === 0 ? t('hanjaPickSurname') : '') + (picker.picks[i] ? (i === 0 ? ' · ' : '') + picker.picks[i] : '');
      html += '<button type="button" role="tab" class="hanja-syllable'
        + (i === picker.active ? ' is-active' : '') + (picker.picks[i] ? ' is-picked' : '')
        + '" data-pick-syllable="' + i + '" aria-selected="' + (i === picker.active ? 'true' : 'false') + '">'
        + esc(name.charAt(i))
        + (sub ? '<span class="hanja-syllable-sub">' + esc(sub) + '</span>' : '')
        + '</button>';
    }
    html += '</div>';
    var syllable = name.charAt(picker.active);
    var candidates = hanjaCandidatesFor(syllable, picker.active === 0);
    if (!candidates.length) {
      html += '<p class="hanja-picker-empty">' + esc(t('hanjaPickNoCandidate')) + '</p>';
    } else {
      html += '<div class="hanja-candidates">';
      candidates.forEach(function (cand) {
        var meta = hanjaMetaText(cand.meta);
        html += '<button type="button" class="hanja-candidate'
          + (picker.picks[picker.active] === cand.ch ? ' is-picked' : '')
          + '" data-pick-char="' + esc(cand.ch) + '" aria-pressed="'
          + (picker.picks[picker.active] === cand.ch ? 'true' : 'false') + '">'
          + '<span class="hanja-char">' + esc(cand.ch) + '</span>'
          + (meta ? '<span class="hanja-meta">' + esc(meta) + '</span>' : '')
          + '</button>';
      });
      html += '</div>';
    }
    var remaining = [];
    for (var j = 0; j < name.length; j += 1) {
      if (!picker.picks[j]) remaining.push(name.charAt(j));
    }
    html += '<p class="hanja-picker-status">'
      + esc(remaining.length ? t('hanjaPickRemaining') + remaining.join(', ') : t('hanjaPickDone'))
      + '</p>';
    panel.innerHTML = html;
  }
  function setPickerOpen(picker, open) {
    picker.open = open;
    var panel = byId(picker.panelId);
    var btn = byId(picker.btnId);
    if (panel) panel.hidden = !open;
    if (btn && btn.setAttribute) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      /* Pre-select whatever is already in the field, position by position.
         Picks the picker itself wrote keep their syllable positions, so a
         name picked out of order survives closing and reopening the panel. */
      var current = val(picker.hanjaId);
      var name = pickerName(picker);
      var keepPicks = picker.lastWritten !== null && picker.lastWritten === current
        && picker.picks.length === name.length;
      if (!keepPicks) {
        picker.picks = [];
        for (var i = 0; i < name.length; i += 1) picker.picks.push(current.charAt(i) || '');
        picker.typedDirectly = true;
        syncPickerPicks(picker);
        picker.typedDirectly = false;
        picker.lastWritten = current;
      }
      var firstEmpty = picker.picks.indexOf('');
      picker.active = firstEmpty >= 0 ? firstEmpty : 0;
      renderHanjaPicker(picker);
    }
  }
  function refreshHanjaPickers() {
    HANJA_PICKER_PAIRS.forEach(function (pair) {
      var picker = hanjaPickers[pair.hanjaId];
      if (!picker) return;
      var btn = byId(picker.btnId);
      var valid = pickerNameValid(picker);
      if (btn) btn.hidden = !valid;
      if (!valid) {
        if (picker.open) setPickerOpen(picker, false);
        return;
      }
      if (picker.open) {
        syncPickerPicks(picker);
        renderHanjaPicker(picker);
      }
    });
  }
  function initHanjaPickers() {
    HANJA_PICKER_PAIRS.forEach(function (pair) {
      var picker = {
        nameId: pair.nameId,
        hanjaId: pair.hanjaId,
        btnId: pair.hanjaId + '-pick',
        panelId: pair.hanjaId + '-picker',
        open: false,
        active: 0,
        picks: [],
        lastWritten: null,
        typedDirectly: false
      };
      hanjaPickers[pair.hanjaId] = picker;
      var btn = byId(picker.btnId);
      var panel = byId(picker.panelId);
      var nameEl = byId(pair.nameId);
      var hanjaEl = byId(pair.hanjaId);
      if (btn && btn.addEventListener) {
        btn.addEventListener('click', function (event) {
          if (event && event.stopPropagation) event.stopPropagation();
          setPickerOpen(picker, !picker.open);
        });
      }
      if (panel && panel.addEventListener) {
        panel.addEventListener('click', function (event) {
          /* Re-rendering detaches the clicked node; keep the document-level
             outside-tap handler from treating it as an outside tap. */
          if (event && event.stopPropagation) event.stopPropagation();
          var target = event && event.target;
          if (!target || !target.closest) return;
          var charBtn = target.closest('[data-pick-char]');
          var syllableBtn = target.closest('[data-pick-syllable]');
          if (target.closest('[data-pick-clear]')) {
            picker.picks = picker.picks.map(function () { return ''; });
            writePickerValue(picker);
            renderHanjaPicker(picker);
          } else if (target.closest('[data-pick-close]')) {
            setPickerOpen(picker, false);
          } else if (charBtn) {
            picker.picks[picker.active] = charBtn.getAttribute('data-pick-char');
            writePickerValue(picker);
            var nextEmpty = picker.picks.indexOf('');
            if (nextEmpty >= 0) picker.active = nextEmpty;
            renderHanjaPicker(picker);
          } else if (syllableBtn) {
            picker.active = Number(syllableBtn.getAttribute('data-pick-syllable')) || 0;
            renderHanjaPicker(picker);
          }
        });
      }
      if (nameEl && nameEl.addEventListener) {
        nameEl.addEventListener('input', refreshHanjaPickers);
      }
      if (hanjaEl && hanjaEl.addEventListener) {
        hanjaEl.addEventListener('input', function () {
          if (!picker.open) return;
          /* Direct typing while open: re-read positions, keep the panel. */
          var current = val(picker.hanjaId);
          var name = pickerName(picker);
          picker.picks = [];
          for (var i = 0; i < name.length; i += 1) picker.picks.push(current.charAt(i) || '');
          picker.lastWritten = current;
          renderHanjaPicker(picker);
        });
      }
    });
    if (document.addEventListener) {
      document.addEventListener('click', function (event) {
        var target = event && event.target;
        if (!target || !target.closest) return;
        if (document.contains && !document.contains(target)) return;
        if (target.closest('.hanja-picker') || target.closest('.hanja-pick-btn')) return;
        HANJA_PICKER_PAIRS.forEach(function (pair) {
          var picker = hanjaPickers[pair.hanjaId];
          if (picker && picker.open
            && target !== byId(pair.nameId) && target !== byId(pair.hanjaId)) {
            setPickerOpen(picker, false);
          }
        });
      });
      document.addEventListener('keydown', function (event) {
        if (!event || event.key !== 'Escape') return;
        HANJA_PICKER_PAIRS.forEach(function (pair) {
          var picker = hanjaPickers[pair.hanjaId];
          if (picker && picker.open) setPickerOpen(picker, false);
        });
      });
    }
    refreshHanjaPickers();
  }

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
  function engineFn(name) {
    var engine = window.SajuEngine;
    return engine && typeof engine[name] === 'function' ? engine[name] : null;
  }
  function addIf(obj, key, value) {
    if (value !== '' && value !== null && value !== undefined) obj[key] = value;
    return obj;
  }

  function submitRead() {
    var birth = dateVal('read-birth'), time = timeVal('read-time'), gender = val('read-gender');
    var error = checkBirth(birth, 'errBirthRequired') || checkTime(time, birth);
    if (error) { showError('read', { key: error }); return; }
    var fn = engineFn('read');
    if (!fn) { showError('read', { key: 'errEngine' }); return; }
    try {
      var input = addIf(addIf({ birth: birth }, 'time', time), 'gender', gender);
      showResult('read', fn(input));
    } catch (err) { handleEngineError('read', err); }
  }

  function submitName() {
    var name = val('name-full'), hanja = val('name-hanja');
    var birth = dateVal('name-birth'), time = timeVal('name-time');
    var error = checkName(name, true) || checkHanja(name, hanja) ||
      checkBirth(birth, null) || checkTime(time, birth);
    if (error) { showError('name', { key: error }); return; }
    var fn = engineFn('name');
    if (!fn) { showError('name', { key: 'errEngine' }); return; }
    try {
      var input = { name: name, strokes: val('name-strokes') || 'won',
        dialect: val('name-dialect') || 'mainstream',
        pronunciation: val('name-pronunciation') || 'link' };
      addIf(addIf(addIf(input, 'hanja', hanja), 'birth', birth), 'time', time);
      showResult('name', fn(input));
    } catch (err) { handleEngineError('name', err); }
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
    var fn = engineFn('fortune');
    if (!fn) { showError('fortune', { key: 'errEngine' }); return; }
    try {
      var input = addIf(addIf({ birth: birth, year: year }, 'time', time), 'gender', gender);
      showResult('fortune', fn(input));
    } catch (err) { handleEngineError('fortune', err); }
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
    var fn = engineFn('match');
    if (!fn) { showError('match', { key: 'errEngine' }); return; }
    try {
      showResult('match', fn({
        a: personInput('match-a'), b: personInput('match-b'),
        relation: val('match-relation') || 'love',
        dialect: val('match-dialect') || 'mainstream',
        pronunciation: val('match-pronunciation') || 'link'
      }));
    } catch (err) { handleEngineError('match', err); }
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
    refreshHanjaPickers();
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
    refreshHanjaPickers();
    ['read', 'name', 'fortune', 'match'].forEach(function (panel) {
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
    DATE_FIELD_IDS.forEach(function (id) { attachNumericField(id, 'date'); });
    TIME_FIELD_IDS.forEach(function (id) { attachNumericField(id, 'time'); });
    initHanjaPickers();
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
    activateTab('read');
    applyLang();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
