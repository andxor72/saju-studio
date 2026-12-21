/* Saju Studio UI: tabs, forms, i18n, result rendering.
   All calculation happens in the browser via window.SajuEngine.
   User input is never sent anywhere and never stored. */
(function () {
  'use strict';

  var STR = {
    ko: {
      brandSub: '사주 · 이름 · 운세 · 궁합 스튜디오',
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
      pillarYear: '년주', pillarMonth: '월주', pillarDay: '일주', pillarHour: '시주',
      pillarNatal: '원국', dayMaster: '일간', tenGod: '십성',
      yang: '양간', yin: '음간',
      season: '태어난 계절', monthBranch: '월지', solarTerm: '절입',
      fourPillars: '사주 4주', noHourPillar: '시주 없음 — 출생 시각 미상',
      dayMasterTemperament: '일간 기질', symbol: '상징',
      elementsTitle: '오행 분포', deficient: '부족한 오행', excess: '과다한 오행',
      primaryDeficient: '가장 부족한 오행', noExcess: '과다한 오행 없음',
      tenGodsTitle: '십성', tenGodsByPillar: '뼈대별 십성', tenGodsWeighted: '가중 십성 합계',
      stemTenGod: '천간 십성', hiddenTenGods: '지장간 십성',
      strengthTitle: '일간 강약', strengthScore: '강약 점수', confidence: '신뢰도',
      confHigh: '높음 (high)', confMedium: '보통 (medium)', confLow: '낮음 (low)',
      strengthWeak: '신약', strengthBalanced: '중화', strengthStrong: '신강',
      ratioPercent: '같은 오행+생하는 오행 비율',
      gongmangTitle: '공망', gongmangDay: '일주 기준 공망', gongmangYear: '연주 기준 공망',
      hitPillars: '걸린 뼈대', noHit: '걸린 뼈대 없음',
      sinsalTitle: '신살', noSinsal: '해당하는 신살이 없습니다.',
      yongsinTitle: '용신·희신 후보', yongsinCandidate: '용신 후보', heesinCandidate: '희신 후보',
      gisin: '기신', noGisin: '기신으로 꼽힌 오행 없음',
      hiddenStemsTitle: '지장간', hiddenStemWeight: '가중치',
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
      daewunTitle: '대운', daewunDirection: '방향', daewunSu: '대운수',
      daewunCurrent: '현재 대운', daewunAge: '시작 나이', daewunPeriod: '기간',
      daewunNoGender: '성별을 입력하면 대운을 계산합니다. 성별 미입력 시 대운은 제외됩니다.',
      sewunTitle: '세운', sewunSummary: '세운 요약', natalRelations: '원국과의 관계',
      sewunSinsal: '세운 신살', noRelations: '두드러진 관계가 없습니다.',
      monthlyTitle: '월운 12개월', monthUnit: '월', monthlyRelation: '원국 관계 요약',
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
      pillarYear: 'Year pillar', pillarMonth: 'Month pillar', pillarDay: 'Day pillar', pillarHour: 'Hour pillar',
      pillarNatal: 'Natal chart', dayMaster: 'Day master', tenGod: 'Ten god',
      yang: 'Yang stem', yin: 'Yin stem',
      season: 'Birth season', monthBranch: 'Month branch', solarTerm: 'Solar term',
      fourPillars: 'Four pillars', noHourPillar: 'No hour pillar — birth time unknown',
      dayMasterTemperament: 'Day-master temperament', symbol: 'Symbol',
      elementsTitle: 'Five-element balance', deficient: 'Deficient elements', excess: 'Excess elements',
      primaryDeficient: 'Most deficient element', noExcess: 'No excess element',
      tenGodsTitle: 'Ten gods', tenGodsByPillar: 'Ten gods by pillar', tenGodsWeighted: 'Weighted ten-god totals',
      stemTenGod: 'Stem ten god', hiddenTenGods: 'Hidden-stem ten gods',
      strengthTitle: 'Day-master strength', strengthScore: 'Strength score', confidence: 'Confidence',
      confHigh: 'High', confMedium: 'Medium', confLow: 'Low',
      strengthWeak: 'Weak', strengthBalanced: 'Balanced', strengthStrong: 'Strong',
      ratioPercent: 'Same + generating element ratio',
      gongmangTitle: 'Gongmang (void branches)', gongmangDay: 'Gongmang by day pillar', gongmangYear: 'Gongmang by year pillar',
      hitPillars: 'Pillars hit', noHit: 'No pillar hit',
      sinsalTitle: 'Sinsal (special stars)', noSinsal: 'No matching sinsal.',
      yongsinTitle: 'Yongsin / heesin candidates', yongsinCandidate: 'Yongsin candidate', heesinCandidate: 'Heesin candidate',
      gisin: 'Gisin (unfavorable)', noGisin: 'No gisin element',
      hiddenStemsTitle: 'Hidden stems', hiddenStemWeight: 'weight',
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
      daewunTitle: 'Daewun (ten-year periods)', daewunDirection: 'Direction', daewunSu: 'Daewun number',
      daewunCurrent: 'Current period', daewunAge: 'Starting age', daewunPeriod: 'Period',
      daewunNoGender: 'Enter a gender to calculate daewun. Without it, daewun is excluded.',
      sewunTitle: 'Year flow (sewun)', sewunSummary: 'Year summary', natalRelations: 'Relations to the natal chart',
      sewunSinsal: 'Year sinsal', noRelations: 'No prominent relations.',
      monthlyTitle: 'Monthly flow (12 months)', monthUnit: '', monthlyRelation: 'Natal relations',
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
      return '<li>' + esc(x) + '</li>';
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
    html += '<div class="result-head"><div><h3>' + esc(t('dayMaster')) + ' ' + esc(dm.gan || '') +
      ' ' + esc(dm.ko || '') + '</h3><p class="sub">' +
      esc(dm.yin_yang === 'yang' ? t('yang') : t('yin')) + ' · ' + elementLabel(dm.element) +
      (symbol ? ' · ' + esc(t('symbol')) + ': ' + esc(symbol) : '') + '</p>' +
      '<p class="sub">' + esc(t('season')) + ': ' + esc(season) +
      ' (' + esc(t('monthBranch')) + ' ' + esc(monthBranch) + ')' +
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
      var stemGod = key === 'day' ? t('dayMaster') : (bp.stem || '');
      return '<div class="card pillar-card' + (key === 'day' ? ' is-day' : '') + '">' +
        '<div class="pillar-label">' + esc(pillarLabel(key)) + '</div>' +
        '<div class="pillar-ganji">' + esc(gz) + '</div>' +
        '<div class="pillar-meta">' + elementLabel(stemEl) + ' · ' + elementLabel(branchEl) + '</div>' +
        '<div class="pillar-meta">' + esc(t('tenGod')) + ': ' + esc(stemGod) +
        (arr(bp.hidden).length ? ' / ' + esc(arr(bp.hidden).join(' · ')) : '') + '</div></div>';
    }).join('');
    html += cardHtml(t('fourPillars'), '<div class="grid-4">' + pillarCards + '</div>');

    /* 일간 기질 + 계절 */
    html += cardHtml(t('dayMasterTemperament'),
      '<p><strong>' + esc(t('dayMaster')) + ' ' + esc(dm.gan || '') + ' (' + esc(dm.ko || '') + ')</strong> — ' +
      esc(dm.yin_yang === 'yang' ? t('yang') : t('yin')) + ', ' + elementLabel(dm.element) +
      (symbol ? ', ' + esc(t('symbol')) + ' ' + esc(symbol) : '') + '</p>' +
      '<p>' + esc(t('season')) + ': ' + esc(season) + ' (' + esc(t('monthBranch')) + ' ' +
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
    html += cardHtml(t('elementsTitle'), bars +
      '<p>' + esc(t('deficient')) + ': <strong>' + elementList(saju.deficient_ordered || saju.deficient) + '</strong>' +
      (saju.primary_deficient ? ' (' + esc(t('primaryDeficient')) + ' ' + elementLabel(saju.primary_deficient) + ')' : '') + '</p>' +
      '<p>' + esc(t('excess')) + ': <strong>' +
      (arr(saju.excess).length ? elementList(saju.excess) : esc(t('noExcess'))) + '</strong></p>' +
      (saju.method ? '<p class="muted small">' + esc(saju.method) + '</p>' : '') +
      (saju.simple_strength_note ? '<p class="small">' + esc(saju.simple_strength_note) + '</p>' : ''));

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
    html += cardHtml(t('tenGodsTitle'),
      '<h4>' + esc(t('tenGodsByPillar')) + '</h4><div class="table-wrap"><table><thead><tr><th>' +
      esc(t('fourPillars')) + '</th><th>' + esc(t('stemTenGod')) + '</th><th>' +
      esc(t('hiddenTenGods')) + '</th></tr></thead><tbody>' + tgRows + '</tbody></table></div>' +
      '<h4>' + esc(t('tenGodsWeighted')) + '</h4><div class="chip-list">' + weightedChips + '</div>' +
      (saju.ten_gods && saju.ten_gods.method
        ? '<p class="muted small">' + esc(saju.ten_gods.method) + '</p>' : ''));

    /* 강약 */
    var strength = saju.strength || {};
    var score = Number(strength.score);
    var marker = isNaN(score) ? 50 : Math.max(0, Math.min(100, score));
    var factors = arr(strength.factors).map(function (f) {
      var delta = Number(f.delta);
      var sign = delta > 0 ? '+' : '';
      return '<li><strong>' + esc(f.name || '') + ' ' + sign + numTrim(delta) + '</strong> — ' +
        esc(f.reason || '') + '</li>';
    }).join('');
    html += cardHtml(t('strengthTitle'),
      '<p><strong>' + esc(t('strengthScore')) + ' ' + num1(strength.score) + '</strong> · ' +
      '<span class="badge badge-seal">' + esc(strengthLabel(strength.label)) +
      (lang === 'en' && strength.label ? ' (' + esc(strength.label) + ')' : '') + '</span> · ' +
      esc(t('confidence')) + ' ' + esc(confidenceLabel(strength.confidence)) + '</p>' +
      '<div class="gauge-track"><span class="gauge-marker" style="left:' + marker.toFixed(1) + '%"></span></div>' +
      '<div class="gauge-labels"><span>' + esc(t('strengthWeak')) + '</span><span>' +
      esc(t('strengthBalanced')) + '</span><span>' + esc(t('strengthStrong')) + '</span></div>' +
      (factors ? '<ul class="tight">' + factors + '</ul>' : '') +
      (strength.ratio_percent !== undefined
        ? '<p class="small">' + esc(t('ratioPercent')) + ': ' + num1(strength.ratio_percent) + '%</p>' : '') +
      (strength.note ? '<p class="small">' + esc(strength.note) + '</p>' : ''));

    /* 공망 */
    var gongmang = saju.gongmang || {};
    function gongmangCard(title, g) {
      if (!g) return '';
      var hits = arr(g.hit_pillars).map(pillarLabel).join(' · ');
      return '<div class="mini-card"><h4>' + esc(title) + '</h4>' +
        '<p><strong>' + esc(g.xun || '') + '</strong> · ' + esc(arr(g.branches).join('')) + '</p>' +
        '<p>' + esc(t('hitPillars')) + ': ' + (hits ? esc(hits) : esc(t('noHit'))) + '</p>' +
        (g.note ? '<p class="muted small">' + esc(g.note) + '</p>' : '') + '</div>';
    }
    html += cardHtml(t('gongmangTitle'),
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
          ' <span class="badge">' + esc(pillarLabel(s.pillar)) + ' ' + esc(s.matched || '') + '</span></h4>' +
          (s.basis ? '<p class="small">' + esc(t('basis')) + ': ' + esc(s.basis) + '</p>' : '') +
          (s.note ? '<p class="small">' + esc(s.note) + '</p>' : '') +
          (variants ? '<p class="small muted">' + esc(variants) + '</p>' : '') +
          (s.variants_note ? '<p class="small muted">' + esc(s.variants_note) + '</p>' : '') +
          '</div>';
      }).join('') + '</div>';
    }
    html += cardHtml(t('sinsalTitle'), sinsalBody);

    /* 용신 후보 */
    var yongsin = saju.yongsin || {};
    var candidates = arr(yongsin.candidates).map(function (c) {
      return '<div class="mini-card"><h4><span class="badge badge-seal">' + esc(roleLabel(c.role)) +
        '</span> ' + esc(c.hanja || '') + ' ' + esc(c.element_ko || '') +
        ' <span class="muted small">(' + elementLabel(c.element) + ' · ' + numTrim(c.score) + ')</span></h4>' +
        listHtml(c.reasons) + '</div>';
    }).join('');
    html += cardHtml(t('yongsinTitle'),
      '<div class="grid-2 section-gap">' + candidates + '</div>' +
      '<p>' + esc(t('gisin')) + ': <strong>' +
      (arr(yongsin.gisin).length ? elementList(yongsin.gisin) : esc(t('noGisin'))) + '</strong></p>' +
      (yongsin.note ? '<p class="small">' + esc(yongsin.note) + '</p>' : '') +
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
      '<div class="table-wrap"><table><tbody>' + hiddenRows + '</tbody></table></div>');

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

    html += cardHtml(t('breakdownTitle'), breakdownHtml(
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
        '<p class="small">' + esc(t('suriBasis')) + ': ' +
        esc(suri.basis === 'fil' ? t('strokesFil') : t('strokesWon')) +
        ' · ' + esc(t('fraction')) + ' ' + numTrim(suri.fraction) + '</p>' +
        '<div class="grid-4 section-gap">' + gridCards + '</div>' + otherHtml +
        (arr(suri.disputed_numbers).length
          ? '<p class="warn-text small">disputed: ' + esc(arr(suri.disputed_numbers).join(', ')) + '</p>' : ''));
    } else {
      html += cardHtml(t('suriTitle'),
        '<p>' + esc(suri.note || t('notApplicable')) + '</p>' +
        '<p class="muted small">' + esc(t('excluded')) + ' (not_applicable)</p>');
    }

    /* 사주 보완 */
    var sm = name.saju_match;
    if (sm && (sm.deficient_ordered || sm.covered_by_sound || sm.missed)) {
      html += cardHtml(t('sajuMatchTitle'),
        '<p>' + esc(t('deficient')) + ': <strong>' + elementList(sm.deficient_ordered) + '</strong>' +
        ' · ' + esc(t('excess')) + ': ' + elementList(sm.excess) + '</p>' +
        '<p>' + esc(t('coveredBySound')) + ': ' + elementList(sm.covered_by_sound) +
        ' · ' + esc(t('coveredByElement')) + ': ' + elementList(sm.covered_by_element) + '</p>' +
        '<p>' + esc(t('missed')) + ': <strong>' + elementList(sm.missed) + '</strong></p>' +
        '<p class="small">' + esc(t('rawScore')) + ' ' + numTrim(sm.raw) +
        ' · ' + esc(t('fraction')) + ' ' + numTrim(sm.fraction) + '</p>');
    } else {
      html += cardHtml(t('sajuMatchTitle'),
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
        '<p>' + esc(t('meaningFilled')) + ' ' + esc(meaning.filled) + ' / ' + esc(meaning.total) +
        ' · ' + esc(t('elementsKnown')) + ' ' + esc(meaning.elements_known) +
        ' · ' + esc(t('elementsUnknown')) + ' ' + esc(meaning.elements_unknown) + '</p>' +
        '<div class="table-wrap"><table><thead><tr><th>' + esc(t('charCol')) + '</th><th>' +
        esc(t('hunCol')) + '</th><th>' + esc(t('elementCol')) + '</th></tr></thead><tbody>' +
        meaningRows + '</tbody></table></div>');
    } else {
      html += cardHtml(t('meaningTitle'),
        '<p class="muted">' + esc(t('excluded')) + ' (not_applicable)</p>');
    }

    /* 발음 용이성 */
    var fluency = name.fluency || {};
    var penalties = arr(fluency.penalties).map(function (p) {
      return '<li>' + esc(p.pair || '') + ' ' + numTrim(p.delta) + ' — ' + esc(p.reason || '') + '</li>';
    }).join('');
    html += cardHtml(t('fluencyTitle'),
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
    html += '<p><a class="kname-cta" href="https://knamestudio.pages.dev/" target="_blank" ' +
      'rel="noopener noreferrer">' + esc(t('knameCta')) + ' →</a></p>';
    html += resultFoot(res.disclaimer);
    return html;
  }

  /* ---------- 운세 렌더링 ---------- */
  function relationLine(r) {
    var target = r.pillar_stem || r.pillar_branch ||
      (arr(r.members).length ? arr(r.members).join('·') : '');
    return pillarLabel(r.with) + (target ? ' ' + target : '') + ' ' +
      (r.relation || '') + (r.detail ? '(' + r.detail + ')' : '');
  }

  function renderFortune(res) {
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

    /* 대운 */
    var daewun = fortune.daewun;
    if (!daewun || fortune.daewun_status === 'not_applicable') {
      html += cardHtml(t('daewunTitle'), '<p>' + esc(t('daewunNoGender')) + '</p>');
    } else {
      var start = daewun.start || {};
      var currentIndex = daewun.current ? daewun.current.index : null;
      var periodCards = arr(daewun.periods).map(function (p) {
        var isCurrent = currentIndex !== null && p.index === currentIndex;
        return '<div class="mini-card' + (isCurrent ? ' is-current' : '') + '">' +
          '<p class="small muted">' + esc(p.index) + ' · ' + esc(p.start_year) + '–' + esc(p.end_year) +
          (isCurrent ? ' <span class="badge badge-seal">' + esc(t('daewunCurrent')) + '</span>' : '') + '</p>' +
          '<p class="daewun-pillar">' + esc(p.pillar || '') + '</p>' +
          '<p class="small">' + esc(p.stem_ten_god || '') + ' · ' + esc(p.branch_ten_god || '') +
          ' · ' + esc(t('daewunAge')) + ' ' + esc(p.start_age) + '</p></div>';
      }).join('');
      html += cardHtml(t('daewunTitle'),
        '<p>' + esc(t('daewunDirection')) + ': <strong>' +
        esc(lang === 'en' ? (daewun.direction || '') : (daewun.direction_ko || daewun.direction || '')) +
        '</strong> · ' + esc(t('daewunSu')) + ' ' + esc(start.daewun_su) +
        ' (' + esc(start.years) + (lang === 'en' ? 'y ' : '년 ') + esc(start.months) +
        (lang === 'en' ? 'm' : '개월') + ')</p>' +
        (start.note ? '<p class="small">' + esc(start.note) + '</p>' : '') +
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
      '<p><strong>' + esc(sewun.pillar || fortune.year_pillar || '') + '</strong> · ' +
      esc(t('stemTenGod')) + ' ' + esc(sewun.stem_ten_god || fortune.year_stem_ten_god || '') +
      ' · ' + esc(t('hiddenTenGods')) + ' ' +
      esc(sewun.branch_ten_god || fortune.year_branch_ten_god || '') + '</p>' +
      (sewun.summary ? '<p>' + esc(sewun.summary) + '</p>' : '') +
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
        '<p class="small">' + esc(m.stem_ten_god || '') + ' · ' + esc(m.branch_ten_god || '') + '</p>' +
        '<p class="small">' + esc(t('monthlyRelation')) + ': ' +
        esc(rels.length ? rels.join(', ') : t('noRelations')) + '</p>' +
        (m.note ? '<p class="small muted">' + esc(m.note) + '</p>' : '') + '</div>';
    }).join('');
    html += cardHtml(t('monthlyTitle'), '<div class="month-grid">' + monthCards + '</div>');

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
        (d.summary ? '<p>' + esc(d.summary) + '</p>' : '') +
        listHtml(d.points) +
        '<p class="small muted">' + esc(t('basis')) + ': ' +
        esc(arr(d.basis).join(' · ') || '-') + ' · ' + esc(t('domainScore')) + ' ' +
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

    html += cardHtml(t('matchBreakdownTitle'), breakdownHtml(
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
      '<div class="grid-2 section-gap">' + personDm(t('personA'), dm.a) +
      personDm(t('personB'), dm.b) + '</div>' +
      '<p>' + esc(t('relationWord')) + ': <strong>' + esc(dm.relation || '') + '</strong>' +
      (dm.detail ? ' · ' + esc(dm.detail) : '') +
      ' · ' + esc(t('fraction')) + ' ' + numTrim(dm.fraction) + '</p>' +
      (dm.note ? '<p class="small muted">' + esc(dm.note) + '</p>' : ''));

    /* 지지 관계 */
    var branches = match.branches || {};
    var pairCards = arr(branches.pairs).map(function (p) {
      var rels = arr(p.relations).map(function (r) {
        return (r.name || '') + (r.detail ? '(' + r.detail + ')' : '');
      });
      return '<div class="mini-card"><h4>' + esc(p.label || '') + ' ' +
        esc(p.a || '') + '·' + esc(p.b || '') + '</h4>' +
        '<p>' + esc(rels.length ? rels.join(', ') : t('noRelations')) + '</p>' +
        '<p class="small">' + esc(t('pairScore')) + ' ' + numTrim(p.score) +
        ' · ' + esc(t('weight')) + ' ' + numTrim(p.weight) + '</p></div>';
    }).join('');
    var groups = arr(branches.group_relations).map(function (g) {
      return (g.type || '') + ' ' + (g.name || g.detail || '') +
        (arr(g.members).length ? ' (' + arr(g.members).join('·') + ')' : '');
    });
    html += cardHtml(t('branchesTitle'),
      '<div class="grid-3 section-gap">' + pairCards + '</div>' +
      '<p>' + esc(t('groupRelations')) + ': <strong>' +
      esc(groups.length ? groups.join(', ') : t('none')) + '</strong></p>' +
      '<p class="small">' + esc(t('fraction')) + ' ' + numTrim(branches.fraction) + '</p>' +
      (branches.note ? '<p class="small muted">' + esc(branches.note) + '</p>' : ''));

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
      '<div class="grid-2 section-gap">' + personElements(t('personA'), elements.a) +
      personElements(t('personB'), elements.b) + '</div>' +
      '<p>' + esc(t('aFilledByB')) + ': <strong>' + filledList(elements.a_filled_by_b) + '</strong></p>' +
      '<p>' + esc(t('bFilledByA')) + ': <strong>' + filledList(elements.b_filled_by_a) + '</strong></p>' +
      '<p>' + esc(t('excessConflict')) + ': <strong>' +
      (arr(elements.excess_conflict).length ? elementList(elements.excess_conflict) : esc(t('noConflict'))) +
      '</strong> · ' + esc(t('fraction')) + ' ' + numTrim(elements.fraction) + '</p>' +
      (elements.note ? '<p class="small muted">' + esc(elements.note) + '</p>' : ''));

    /* 이름 조화 */
    var names = match.names;
    if (!names) {
      html += cardHtml(t('namesMatchTitle'), '<p>' + esc(t('namesNA')) + '</p>');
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
        '<div class="grid-2 section-gap">' + personNames(t('personA'), names.a) +
        personNames(t('personB'), names.b) + '</div>' +
        '<p>' + esc(t('pairCount')) + ' ' + esc(names.pair_count) +
        ' · ' + esc(t('countsForward')) + ' ' + esc(counts.forward) +
        ' · ' + esc(t('countsReverse')) + ' ' + esc(counts.reverse) +
        ' · ' + esc(t('countsSame')) + ' ' + esc(counts.same) +
        ' · ' + esc(t('countsControl')) + ' ' + esc(counts.control) + '</p>' +
        '<p class="small">' + esc(t('average')) + ' ' + numTrim(names.average) +
        ' · ' + esc(t('fraction')) + ' ' + numTrim(names.fraction) + '</p>' +
        (names.note ? '<p class="small muted">' + esc(names.note) + '</p>' : ''));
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
    var birth = val('read-birth'), time = val('read-time'), gender = val('read-gender');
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
    var birth = val('name-birth'), time = val('name-time');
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
    var birth = val('fortune-birth'), time = val('fortune-time');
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
    var person = { birth: val(prefix + '-birth') };
    addIf(addIf(addIf(addIf(person, 'time', val(prefix + '-time')),
      'gender', val(prefix + '-gender')), 'name', val(prefix + '-name')),
      'hanja', val(prefix + '-hanja'));
    return person;
  }
  function submitMatch() {
    var aBirth = val('match-a-birth'), bBirth = val('match-b-birth');
    var error = checkBirth(aBirth, 'errBirthARequired') ||
      checkTime(val('match-a-time'), aBirth) ||
      checkName(val('match-a-name'), false) ||
      checkHanja(val('match-a-name'), val('match-a-hanja')) ||
      checkBirth(bBirth, 'errBirthBRequired') ||
      checkTime(val('match-b-time'), bBirth) ||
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
    if (toggle) toggle.textContent = lang === 'ko' ? 'EN' : 'KO';
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-i18n-placeholder]'), function (el) {
        var text = t(el.getAttribute('data-i18n-placeholder'));
        el.placeholder = text;
        if (el.setAttribute) el.setAttribute('placeholder', text);
      });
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
    var toggle = byId('lang-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        lang = lang === 'ko' ? 'en' : 'ko';
        applyLang();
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
