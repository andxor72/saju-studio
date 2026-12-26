/* Saju Studio — English interpretation text.
   Keys mirror the rule codes and Korean keys the engine already uses, so only wording changes:
   every number, table and calculation stays identical across languages. */
window.SAJU_EN_TEXT = {
  ganRom: {
    '甲': 'Gap', '乙': 'Eul', '丙': 'Byeong', '丁': 'Jeong', '戊': 'Mu',
    '己': 'Gi', '庚': 'Gyeong', '辛': 'Sin', '壬': 'Im', '癸': 'Gye'
  },
  elementHanja: { '木': 'Wood', '火': 'Fire', '土': 'Earth', '金': 'Metal', '水': 'Water' },
  elementKo: { '목': 'Wood', '화': 'Fire', '토': 'Earth', '금': 'Metal', '수': 'Water' },
  category: {
    '비겁': 'peer group', '식상': 'expression group', '재성': 'wealth group',
    '관살': 'authority group', '인성': 'resource group'
  },
  solarTerm: {
    '입춘': 'Ipchun (Start of Spring)', '경칩': 'Gyeongchip (Awakening of Insects)',
    '청명': 'Cheongmyeong (Clear and Bright)', '입하': 'Ipha (Start of Summer)',
    '망종': 'Mangjong (Grain in Ear)', '소서': 'Soseo (Minor Heat)',
    '입추': 'Ipchu (Start of Autumn)', '백로': 'Baekro (White Dew)',
    '한로': 'Hanro (Cold Dew)', '입동': 'Ipdong (Start of Winter)',
    '대설': 'Daeseol (Major Snow)', '소한': 'Sohan (Minor Cold)'
  },
  monthName: {
    '자월': 'Jawol (Rat month)', '축월': 'Chugwol (Ox month)', '인월': 'Inwol (Tiger month)',
    '묘월': 'Myowol (Rabbit month)', '진월': 'Jinwol (Dragon month)', '사월': 'Sawol (Snake month)',
    '오월': 'Owol (Horse month)', '미월': 'Miwol (Goat month)', '신월': 'Sinwol (Monkey month)',
    '유월': 'Yuwol (Rooster month)', '술월': 'Sulwol (Dog month)', '해월': 'Haewol (Pig month)'
  },
  soundRelation: {
    forward: 'generating (forward)', reverse: 'generating (reverse)', same: 'same element',
    control: 'overcoming', controlled: 'overcoming'
  },
  strengthFactor: {
    '득령': 'Deukryeong (month-branch support)', '득지': 'Deukji (rooted in a branch)',
    '득세': 'Deukse (stem allies)', '조후': 'Johu (seasonal balance)'
  },
  suri: {
    labels: { '원격': 'Won grid', '형격': 'Hyeong grid', '이격': 'I grid', '정격': 'Jeong grid' },
    stages: { '초년': 'early years', '청년·중년': 'youth and middle age', '중년·장년': 'middle and mature years', '말년·총운': 'later years and overall' },
    grades: { '대길': 'great fortune', '길': 'good fortune', '반길': 'mixed-good', '평': 'neutral', '반흉': 'mixed-ill', '흉': 'ill fortune' },
    classes: { '길': 'good', '반길': 'mixed-good', '평': 'neutral', '반흉': 'mixed-ill', '흉': 'ill' },
    names: {
      '태초격': 'Taecho-gyeok', '분리격': 'Bunri-gyeok', '명예격': 'Myeongye-gyeok', '부정격': 'Bujeong-gyeok',
      '복록격': 'Bokrok-gyeok', '계승격': 'Gyeseung-gyeok', '독립격': 'Dongnip-gyeok', '발전격': 'Baljeon-gyeok',
      '궁박격': 'Gungbak-gyeok', '공허격': 'Gongheo-gyeok', '신성격': 'Sinseong-gyeok', '박약격': 'Bagyak-gyeok',
      '지모격': 'Jimo-gyeok', '이산격': 'Isan-gyeok', '통솔격': 'Tongsol-gyeok', '덕망격': 'Deokmang-gyeok',
      '건창격': 'Geonchang-gyeok', '중고격': 'Junggo-gyeok', '허망격': 'Heomang-gyeok', '두령격': 'Duryeong-gyeok',
      '중절격': 'Jungjeol-gyeok', '혁신격': 'Hyeoksin-gyeok', '입신격': 'Ipshin-gyeok', '건실격': 'Geonsil-gyeok',
      '영웅격': 'Yeongung-gyeok', '중단격': 'Jungdan-gyeok', '파란격': 'Paran-gyeok', '지혜격': 'Jihye-gyeok',
      '부몽격': 'Bumong-gyeok', '온옥격': 'Onok-gyeok', '요행격': 'Yohaeng-gyeok', '승천격': 'Seungcheon-gyeok',
      '파멸격': 'Pamyeol-gyeok', '평범격': 'Pyeongbeom-gyeok', '의협격': 'Uihyeop-gyeok', '인덕격': 'Indeok-gyeok',
      '문예격': 'Munye-gyeok', '장성격': 'Jangseong-gyeok', '무능격': 'Muneung-gyeok', '고행격': 'Gohaeng-gyeok',
      '산재격': 'Sanjae-gyeok', '마장격': 'Majang-gyeok', '순풍격': 'Sunpung-gyeok', '부지격': 'Buji-gyeok',
      '출세격': 'Chulse-gyeok', '유덕격': 'Yudeok-gyeok', '은퇴격': 'Euntoe-gyeok', '불우격': 'Buru-gyeok',
      '춘추격': 'Chunchu-gyeok', '시승격': 'Siseung-gyeok', '내허격': 'Naeheo-gyeok', '무공격': 'Mugong-gyeok',
      '외길격': 'Oegil-gyeok', '한탄격': 'Hantan-gyeok', '노력격': 'Noryeok-gyeok', '후영격': 'Huyeong-gyeok',
      '암흑격': 'Amheuk-gyeok', '영화격': 'Yeonghwa-gyeok', '고독격': 'Godok-gyeok', '호운격': 'Houn-gyeok',
      '침체격': 'Chimche-gyeok', '휘양격': 'Hwiyang-gyeok', '망세격': 'Mangse-gyeok', '통달격': 'Tongdal-gyeok',
      '명지격': 'Myeongji-gyeok', '종말격': 'Jongmal-gyeok', '만달격': 'Mandal-gyeok', '상반격': 'Sangban-gyeok',
      '평길격': 'Pyeonggil-gyeok', '우매격': 'Umae-gyeok', '정수격': 'Jeongsu-gyeok', '선곤격': 'Seongon-gyeok',
      '전후격': 'Jeonhu-gyeok', '무력격': 'Muryeok-gyeok', '종극격': 'Jonggeuk-gyeok', '은둔격': 'Eundun-gyeok',
      '환원격': 'Hwanwon-gyeok'
    }
  },
  sinsal: {
    names: {
      '도화': 'Dohwa', '역마': 'Yeokma', '화개': 'Hwagae', '겁살': 'Geopsal', '망신': 'Mangsin',
      '천을귀인': 'Cheoneul-gwiin', '문창귀인': 'Munchang-gwiin',
      '천덕귀인': 'Cheondeok-gwiin', '월덕귀인': 'Woldeok-gwiin', '양인': 'Yangin'
    },
    notes: {
      '전통적으로 인기·매력·인연의 기질로 봄': 'Traditionally read as a temperament of popularity, charm and attraction',
      '전통적으로 이동·변화·출장의 기회로 봄': 'Traditionally read as chances for movement, change and travel',
      '전통적으로 예술·학문·영성의 기질로 봄': 'Traditionally read as a temperament for art, learning and spirituality',
      '전통적으로 돌발 변화에 대한 주의 신호로 봄': 'Traditionally read as a caution signal for sudden change',
      '전통적으로 실수·구설에 대한 주의 신호로 봄': 'Traditionally read as a caution signal for slips and gossip',
      '전통적으로 귀인·도움의 기회로 봄': 'Traditionally read as chances for a benefactor and help',
      '전통적으로 학문·글재주의 기질로 봄': 'Traditionally read as a temperament for scholarship and writing',
      '전통적으로 덕·복의 기회로 봄 (卯·午·酉·子월은 지지, 나머지는 천간에서 찾음)': 'Traditionally read as a chance for virtue and good fortune (in 卯·午·酉·子 months it is found in the branch, otherwise in the stem)',
      '전통적으로 덕·복의 기회로 봄 (월지 삼합의 양간을 천간에서 찾음)': 'Traditionally read as a chance for virtue and good fortune (found when the yang stem of the month branch’s triple-harmony element appears among the chart’s stems)',
      '전통적으로 추진력·고집의 기질로 봄': 'Traditionally read as a temperament of drive and stubbornness'
    },
    variantsNotes: {
      '庚 일간 천을귀인은 丑未(甲戊庚牛羊) 주설과 寅午(庚辛逢馬虎) 일설이 갈림': 'For a 庚 day master, Cheoneul-gwiin is read as 丑未 in the majority view (甲戊庚牛羊) and 寅午 in another (庚辛逢馬虎); the two differ',
      '음간 양인은 학파 차이가 커 양간(甲丙戊庚壬)만 산출': 'Yin-stem Yangin varies widely by school, so only yang stems (甲丙戊庚壬) are derived'
    }
  },
  fortune: {
    disclaimer: 'A reference from traditional interpretation; it does not determine the future. It does not replace investment, medical or legal advice.',
    summaries: {
      wealth: {
        '상승': 'This year’s wealth and expression stars (Jaeseong · Siksang) line up with your yongsin and heesin candidates — money opportunities grow.',
        '안정': 'Few strong triggers in money matters — a good year to hold steady and review your plans.',
        '변화': 'Money comes in and goes out together, so it is a year to check priorities and cash flow.',
        '주의': 'Signs of spending and leakage risk suggest holding back on large expenses and avoiding co-signing loans.'
      },
      career: {
        '상승': 'Support from authority stars (Gwansal) and resource stars (Inseong) opens a path for stability and growth.',
        '안정': 'Work flows smoothly — a good year to consolidate what you are responsible for.',
        '변화': 'Signals of movement, contracts or role changes — a year to keep new options open.',
        '주의': 'Signs of change and friction at work — check contract terms and schedules carefully.'
      },
      health: {
        '상승': 'The five elements flow evenly, making it easy to look after your condition.',
        '안정': 'Few signs of excess or deficiency — a good year to keep your usual habits.',
        '변화': 'Your condition may rise and fall with the seasons and activity, so keep a rest rhythm.',
        '주의': 'Element imbalance and clash/punishment signals — avoid overwork and take regular rest.'
      },
      relationships: {
        '상승': 'Combination, benefactor and charm signals support you — ties and harmony grow.',
        '안정': 'Few strong triggers in relationships — a good year to deepen valued ties.',
        '변화': 'Changes in meetings and roles — adjusting how you communicate will help.',
        '주의': 'Clash, punishment and harm signals — be careful with words and promises.'
      }
    },
    defaults: {
      wealth: 'The year does not strongly trigger the money area, so the flow favors keeping your existing plan.',
      career: 'The year brings no clear change to work, so the flow favors strengthening your current work.',
      health: 'No strong excess, deficiency or clash signals — usual care should be enough this year.',
      relationships: 'The year does not strongly trigger relationships, so keeping up your usual communication works well.'
    },
    rules: {
      wealth_star_yongsin: { text: 'The annual wealth stars (Jaeseong) line up with the yongsin (the element your chart needs most) and heesin candidates — a flow that opens money opportunities.', basis: 'Annual wealth stars (Jaeseong) + yongsin/heesin candidates' },
      wealth_star: { text: 'Wealth stars (Jaeseong) arrive in the annual chart, so income and transaction opportunities may increase this year.', basis: 'Annual wealth stars (Jaeseong)' },
      wealth_bijeok_excess: { text: 'Peer stars (Bigeop, same element) are excessive in your birth chart — a sign to watch spending and leakage.', basis: 'Natal peer stars (Bigeop) excess' },
      wealth_bijeok_year: { text: 'Friend and Rob Wealth (peer stars) arrive this year, so competition and spending may rise — double-check large expenses.', basis: 'Annual Friend · Rob Wealth' },
      wealth_siksaeng: { text: 'Annual expression stars (Siksang) generate the wealth stars (Jaeseong) in your chart — activity and skills are likely to turn into income.', basis: 'Annual expression stars (Siksang) + natal wealth stars (Jaeseong)' },
      wealth_day_chung: { text: 'The annual branch clashes with your day branch, so money plans may wobble — setting spending priorities in advance helps.', basis: 'Annual branch ↔ day branch clash' },
      wealth_day_hab: { text: 'The annual branch combines with your day branch, so money transactions tend to flow steadily.', basis: 'Annual branch ↔ day branch combination' },
      career_gwan_insung: { text: 'Annual authority stars (Gwansal) and natal resource stars (Inseong) work together — a flow of stability, promotion and broader responsibility.', basis: 'Annual authority stars (Gwansal) + natal resource stars (Inseong)' },
      career_gwan_yongsin: { text: 'Annual authority stars (Gwansal) match your yongsin and heesin candidates, opening opportunities in work and business.', basis: 'Annual authority stars (Gwansal) + yongsin/heesin candidates' },
      career_move: { text: 'Yeokma (the movement star) plus clash and punishment signals overlap — check terms carefully before moving, changing or signing.', basis: 'Annual Yeokma · clash · punishment' },
      career_insung: { text: 'Annual resource stars (Inseong) support study, qualifications and paperwork.', basis: 'Annual resource stars (Inseong)' },
      career_daewun_change: { text: 'A turning point as the daewun (ten-year flow) changes — a good year to review the direction and role of your work.', basis: 'Daewun turning point' },
      career_sik_sang: { text: 'Annual expression stars (Siksang) back expression, planning and technical work.', basis: 'Annual expression stars (Siksang)' },
      health_excess_wood: { text: 'Wood energy is excessive ({ratio_pct}%) — traditionally it is advised to look after the liver, muscles and nervous tension, and to stretch.', basis: 'Natal Wood excess {ratio_pct}%' },
      health_excess_fire: { text: 'Fire energy is excessive ({ratio_pct}%) — traditionally it is advised to keep hydrated, rest and avoid overwork.', basis: 'Natal Fire excess {ratio_pct}%' },
      health_excess_earth: { text: 'Earth energy is excessive ({ratio_pct}%) — traditionally it is advised to look after digestion and eat regularly.', basis: 'Natal Earth excess {ratio_pct}%' },
      health_excess_metal: { text: 'Metal energy is excessive ({ratio_pct}%) — traditionally it is advised to look after breathing and skin, and to air rooms out.', basis: 'Natal Metal excess {ratio_pct}%' },
      health_excess_water: { text: 'Water energy is excessive ({ratio_pct}%) — traditionally it is advised to guard against cold and swelling and keep warm.', basis: 'Natal Water excess {ratio_pct}%' },
      health_deficient_wood: { text: 'Wood energy is deficient — traditionally, it is advised to look after the liver, muscles and tired eyes, and to make time to stretch as the seasons change.', basis: 'Natal Wood deficiency' },
      health_deficient_fire: { text: 'Fire energy is deficient — traditionally, it is advised to look after circulation and body warmth, and to get sunlight and activity.', basis: 'Natal Fire deficiency' },
      health_deficient_earth: { text: 'Earth energy is deficient — traditionally, it is advised to look after digestion and keep regular meals.', basis: 'Natal Earth deficiency' },
      health_deficient_metal: { text: 'Metal energy is deficient — traditionally, it is advised to look after the lungs, breathing and skin.', basis: 'Natal Metal deficiency' },
      health_deficient_water: { text: 'Water energy is deficient — traditionally, seasonal care for the kidneys, bladder and cold sensitivity is advised.', basis: 'Natal Water deficiency' },
      health_johu_summer: { text: 'Born in summer (巳午未) with excess Fire — traditionally, it is advised to keep hydrated and make time to rest.', basis: 'Summer birth + Fire excess' },
      health_johu_winter: { text: 'Born in winter (亥子丑) with excess Water — traditionally, it is advised to stay warm and look after your body heat.', basis: 'Winter birth + Water excess' },
      health_chung_hyeong: { text: 'Clash and punishment signals between the annual chart and your natal chart — avoid rushed schedules and overwork.', basis: 'Annual clash · punishment' },
      health_balanced: { text: 'No notable excess, deficiency or clash/punishment signals — a good year to keep your usual healthy habits.', basis: 'No marked imbalance' },
      rel_day_yukhap: { text: 'The annual branch forms a six-harmony (yukhap) with your day branch (spouse palace) — chances for bonds and harmony grow.', basis: 'Annual branch ↔ day branch six-harmony' },
      rel_day_chung: { text: 'The annual branch clashes with your day branch (spouse palace) — close relationships may shift and need careful communication.', basis: 'Annual branch ↔ day branch clash' },
      rel_dohwa: { text: 'Dohwa (the charm star) arrives this year — popularity and new meetings increase.', basis: 'Annual Dohwa' },
      rel_cheonul: { text: 'Cheoneul-gwiin (a helpful benefactor) arrives this year — easier to meet people who help you.', basis: 'Annual Cheoneul-gwiin' },
      rel_bijeok_siksang: { text: 'Peer stars (Bigeop) and expression stars (Siksang) this year support sociability and self-expression.', basis: 'Annual peer stars (Bigeop) · expression stars (Siksang)' },
      rel_hyeong_hae: { text: 'Punishment and harm signals on the annual chart and day branch — be careful with words and promises.', basis: 'Annual branch ↔ day branch punishment · harm' },
      rel_samhap: { text: 'The annual branch forms a triple or directional harmony (samhap · banghap) with your natal chart — bonds and cooperation grow.', basis: 'Annual branch + natal samhap · banghap' },
      rel_yeokma: { text: 'Yeokma (the movement star) arrives this year — more movement in meetings and activities.', basis: 'Annual Yeokma' }
    }
  },
  match: {
    disclaimer: 'A reference from traditional interpretation; it does not determine the future. It does not replace investment, medical or legal advice.',
    rules: {
      match_day_hab: {
        love: 'The two day masters form a stem combination ({detail}) — a pairing with a strong emotional pull.',
        business: 'The two day masters form a stem combination ({detail}) — a partnership with a firm basis of trust and cooperation.',
        general: 'The two day masters form a stem combination ({detail}) — the kind of pairing that grows close naturally.'
      },
      match_day_chung: {
        love: 'The two day masters are in a stem clash ({detail}) — thoughts and ways of expressing may collide head-on, so easy, unhurried communication is needed.',
        business: 'The two day masters are in a stem clash ({detail}) — decision directions may diverge, so it helps to divide roles and decision rights in advance.',
        general: 'The two day masters are in a stem clash ({detail}) — opinions may clash easily, so checking the other person’s viewpoint out of habit helps.'
      },
      match_day_saeng: {
        love: 'The two day masters are in a generating relation ({detail}) — one naturally cares for and replenishes the other.',
        business: 'The two day masters are in a generating relation ({detail}) — a good pairing for covering each other’s weak points at work.',
        general: 'The two day masters are in a generating relation ({detail}) — together they add energy to each other.'
      },
      match_day_geuk: {
        love: 'The two day masters are in an overcoming relation ({detail}) — differences in initiative and taste may cause friction, so consideration and clear boundaries are needed.',
        business: 'The two day masters are in an overcoming relation ({detail}) — different working styles may collide, so divide tasks and rules in writing.',
        general: 'The two day masters are in an overcoming relation ({detail}) — views differ greatly, but each gives the other a different kind of stimulus.'
      },
      match_day_same: {
        love: 'The two day masters share the same element ({detail}) — similar natures feel comfortable, though change may come slowly.',
        business: 'The two day masters share the same element ({detail}) — interests and strengths overlap, so dividing roles makes the partnership efficient.',
        general: 'The two day masters share the same element ({detail}) — easy empathy, like comfortable friends.'
      },
      match_branch_day_yukhap: {
        love: 'The day branches (spouse palaces) form a six-harmony ({detail}) — good emotional bonding and a shared daily rhythm.',
        business: 'The day branches form a six-harmony ({detail}) — practical pace and trust tend to align easily.',
        general: 'The day branches form a six-harmony ({detail}) — an easy tie to stay close with.'
      },
      match_branch_day_chung: {
        love: 'The day branches are in a clash ({detail}) — daily rhythms and values may collide, so differences need to be talked through.',
        business: 'The day branches are in a clash ({detail}) — pace and methods may diverge, so clarifying schedules and lines of authority helps.',
        general: 'The day branches are in a clash ({detail}) — the closer you get, the more differences may show, so adjust distance while communicating.'
      },
      match_branch_day_hyeong: {
        love: 'The day branches form a punishment ({detail}) — take care that excessive expectations or nagging do not wound each other.',
        business: 'The day branches form a punishment ({detail}) — unclear responsibility or rules tend to cause friction.',
        general: 'The day branches form a punishment ({detail}) — keeping courtesy and boundaries helps sustain a long tie.'
      },
      match_branch_day_wonjin: {
        love: 'The day branches form a wonjin ({detail}), a subtle mutual aversion — silent hurt can pile up for no clear reason, so share feelings openly.',
        business: 'The day branches form a wonjin ({detail}), a subtle mutual aversion — keep records and check points so emotional misunderstanding does not build.',
        general: 'The day branches form a wonjin ({detail}), a subtle mutual aversion — honest talk helps keep small misunderstandings from growing.'
      },
      match_branch_day_hae: {
        love: 'The day branches form a harm ({detail}) — quiet resentment can arise, so expressing small considerations helps.',
        business: 'The day branches form a harm ({detail}) — checking promises and deadlines in detail is better.',
        general: 'The day branches form a harm ({detail}) — a single word can cause misunderstanding, so double-check that you understood each other.'
      },
      match_branch_day_pa: {
        love: 'The day branches form a break ({detail}) — plans may change often and bring hurt, so allow room and adjust together.',
        business: 'The day branches form a break ({detail}) — schedules may change often, so keep contracts and plans in writing.',
        general: 'The day branches form a break ({detail}) — check once more so promises do not slip.'
      },
      match_branch_day_banhap: {
        love: 'The day branches form a half triple harmony ({detail}) — an emotional link that complements each other.',
        business: 'The day branches form a half triple harmony ({detail}) — practical cooperation and backup work well.',
        general: 'The day branches form a half triple harmony ({detail}) — comfortable when together.'
      },
      match_branch_day_jahyeong: {
        love: 'The day branches are the same character, forming self-punishment ({detail}) — similar stubbornness may clash, so practice stepping back.',
        business: 'The day branches are the same character, forming self-punishment ({detail}) — the same weakness may overlap, so separating roles helps.',
        general: 'The day branches are the same character, forming self-punishment ({detail}) — much in common, yet stubbornness may clash.'
      },
      match_branch_day_none: {
        love: 'No notable combination or clash between the day branches — a calm flow; respecting each other’s lifestyle works well.',
        business: 'No notable combination or clash between the day branches — cooperation can proceed smoothly.',
        general: 'No notable combination or clash between the day branches — easy to get along with.'
      },
      match_branch_month_yukhap: {
        love: 'The month branches form a six-harmony ({detail}) — helpful for harmony with living environment, family and those around you.',
        business: 'The month branches form a six-harmony ({detail}) — cooperation in the organization or industry is easier.',
        general: 'The month branches form a six-harmony ({detail}) — comfortable in relations with people around you.'
      },
      match_branch_month_chung: {
        love: 'The month branches are in a clash ({detail}) — differences in upbringing and lifestyle may show, so effort to understand each other’s background is needed.',
        business: 'The month branches are in a clash ({detail}) — expectations about working style and environment differ, so align conditions in advance.',
        general: 'The month branches are in a clash ({detail}) — different environments and lifestyles, and just as much to learn from each other.'
      },
      match_branch_month_hyeong: {
        love: 'The month branches form a punishment ({detail}) — ties with people around you may affect the couple, so boundaries help.',
        business: 'The month branches form a punishment ({detail}) — interests between organizations can entangle, so make the contract scope clear.',
        general: 'The month branches form a punishment ({detail}) — build trust so misunderstandings around you do not grow.'
      },
      match_branch_month_wonjin: {
        love: 'The month branches form a wonjin ({detail}), a subtle mutual aversion — talk so that hurt from family or surroundings does not seep into the relationship.',
        business: 'The month branches form a wonjin ({detail}), a subtle mutual aversion — keep communication records so stakeholders are not misunderstood.',
        general: 'The month branches form a wonjin ({detail}), a subtle mutual aversion — check in so small misunderstandings around you do not accumulate.'
      },
      match_branch_month_hae: {
        love: 'The month branches form a harm ({detail}) — be careful that small words do not become misunderstandings through people around you.',
        business: 'The month branches form a harm ({detail}) — communicate transparently to guard against rumors or misunderstanding inside the industry or organization.',
        general: 'The month branches form a harm ({detail}) — confirm once more so nothing is misheard as it passes along.'
      },
      match_branch_month_pa: {
        love: 'The month branches form a break ({detail}) — changes around you may shake relationship plans, so adjust flexibly.',
        business: 'The month branches form a break ({detail}) — prepare alternatives for changes in environment or schedule.',
        general: 'The month branches form a break ({detail}) — accept changed plans flexibly.'
      },
      match_branch_month_banhap: {
        love: 'The month branches form a half triple harmony ({detail}) — natural cooperation arises in your living environment.',
        business: 'The month branches form a half triple harmony ({detail}) — synergy in industry or organizational ties comes easily.',
        general: 'The month branches form a half triple harmony ({detail}) — natural ease with people around you.'
      },
      match_branch_month_jahyeong: {
        love: 'The month branches are the same character, forming self-punishment ({detail}) — similar environmental stubbornness may clash.',
        business: 'The month branches are the same character, forming self-punishment ({detail}) — split roles so similar work styles do not collide.',
        general: 'The month branches are the same character, forming self-punishment ({detail}) — similar surroundings make stubbornness clash.'
      },
      match_branch_month_none: {
        love: 'No notable combination or clash between the month branches — living environments are not very different.',
        business: 'No notable combination or clash between the month branches — easy to adapt to the work environment.',
        general: 'No notable combination or clash between the month branches — comfortable in your surroundings.'
      },
      match_branch_year_yukhap: {
        love: 'The year branches form a six-harmony ({detail}) — easy to find support from family and social background.',
        business: 'The year branches form a six-harmony ({detail}) — helpful for external relations and reputation.',
        general: 'The year branches form a six-harmony ({detail}) — ties tend to last a long time.'
      },
      match_branch_year_chung: {
        love: 'The year branches are in a clash ({detail}) — generational or value differences may surface, so respecting each other’s background is better.',
        business: 'The year branches are in a clash ({detail}) — old practice may meet new methods, so adjust the pace of change.',
        general: 'The year branches are in a clash ({detail}) — different backgrounds, but a relationship where you can learn different views.'
      },
      match_branch_year_hyeong: {
        love: 'The year branches form a punishment ({detail}) — check often so long-term expectations do not diverge.',
        business: 'The year branches form a punishment ({detail}) — set long-term goals and rules in writing.',
        general: 'The year branches form a punishment ({detail}) — value the promises kept over a long time.'
      },
      match_branch_year_wonjin: {
        love: 'The year branches form a wonjin ({detail}), a subtle mutual aversion — practice expressing feelings so old hurt does not pile up.',
        business: 'The year branches form a wonjin ({detail}), a subtle mutual aversion — review regularly so discontent with old practice does not build.',
        general: 'The year branches form a wonjin ({detail}), a subtle mutual aversion — the longer the tie, the more talk that clears misunderstanding matters.'
      },
      match_branch_year_hae: {
        love: 'The year branches form a harm ({detail}) — be mindful of outside eyes and talk.',
        business: 'The year branches form a harm ({detail}) — managing external reputation is better.',
        general: 'The year branches form a harm ({detail}) — trust that does not waver with rumor or misunderstanding matters.'
      },
      match_branch_year_pa: {
        love: 'The year branches form a break ({detail}) — even if long-term plans change, adjusting together works well.',
        business: 'The year branches form a break ({detail}) — leave room for long-term plans to change.',
        general: 'The year branches form a break ({detail}) — accept changes to old plans flexibly.'
      },
      match_branch_year_banhap: {
        love: 'The year branches form a half triple harmony ({detail}) — a long-term connecting link in the tie.',
        business: 'The year branches form a half triple harmony ({detail}) — good for carrying a long-term cooperation forward.',
        general: 'The year branches form a half triple harmony ({detail}) — a tie that is easy to stay with for long.'
      },
      match_branch_year_jahyeong: {
        love: 'The year branches are the same character, forming self-punishment ({detail}) — long-held stubbornness may clash.',
        business: 'The year branches are the same character, forming self-punishment ({detail}) — take care not to be bound by old practice.',
        general: 'The year branches are the same character, forming self-punishment ({detail}) — old stubbornness may clash.'
      },
      match_branch_year_none: {
        love: 'No notable combination or clash between the year branches — the long-term flow is smooth.',
        business: 'No notable combination or clash between the year branches — long-term cooperation is smooth.',
        general: 'No notable combination or clash between the year branches — an old tie tends to stay calm.'
      },
      match_group_samhap: {
        love: 'Together your branches form a triple harmony ({detail}) — energy grows and the bond deepens when you are together.',
        business: 'Together your branches form a triple harmony ({detail}) — drive toward shared goals grows stronger.',
        general: 'Together your branches form a triple harmony ({detail}) — being together doubles the strength.'
      },
      match_group_banghap: {
        love: 'Together your branches form a directional harmony ({detail}) — you tend to head the same way in life.',
        business: 'Together your branches form a directional harmony ({detail}) — good for heading toward the same goal.',
        general: 'Together your branches form a directional harmony ({detail}) — easy to belong to the same circle naturally.'
      },
      match_elements_a_filled: {
        love: 'B fills the elements A lacks, so A tends to feel at ease when together.',
        business: 'B fills the elements A lacks — B covers A’s weak points in a partnership.',
        general: 'B fills the elements A lacks, so being together fills what was missing.'
      },
      match_elements_b_filled: {
        love: 'A fills the elements B lacks — a balanced pairing that complements each other.',
        business: 'A fills the elements B lacks — each mends the other’s gaps in a partnership.',
        general: 'A fills the elements B lacks — a good stimulus for each other.'
      },
      match_elements_conflict: {
        love: 'Your excess elements are the same — similar tendencies overlap and feelings may heat up easily, so taking breaks and giving each other space helps.',
        business: 'Your excess elements are the same — the same strengths overlap and decisions may lean one way, so a voice from another angle helps.',
        general: 'Your excess elements are the same — similar tendencies may overlap, so trying different activities together helps.'
      },
      match_elements_balanced: {
        love: 'Your elements are not strongly skewed and complement each other — a balanced relationship.',
        business: 'Your elements are not strongly skewed and blend evenly — stable cooperation is possible.',
        general: 'Your elements blend evenly — comfortable to be around each other.'
      },
      match_names_good: {
        love: 'The sound elements and hanja elements of both names combine in generating harmony — harmonious both to speak and emotionally.',
        business: 'The sound elements and hanja elements of both names combine in generating harmony — good for putting both names to work together.',
        general: 'The sound elements and hanja elements of both names combine in generating harmony — the names sit well side by side.'
      },
      match_names_conflict: {
        love: 'There is overcoming among the sound elements and hanja elements of both names — a traditional reading says the names may sound slightly at odds when spoken together.',
        business: 'There is overcoming among the sound elements and hanja elements of both names — a traditional reading says to look once more at name harmony when sharing a sign or business name.',
        general: 'There is overcoming among the sound elements and hanja elements of both names — a traditional reading says friction from names is possible.'
      },
      match_names_neutral: {
        love: 'The sound elements and hanja elements of both names sit together reasonably well.',
        business: 'The sound elements and hanja elements of both names sit together reasonably well.',
        general: 'The sound elements and hanja elements of both names sit together reasonably well.'
      }
    },
    advice: {
      love: {
        high: 'Do not take each other’s comfort for granted — saying thanks and affection out loud keeps a good flow lasting.',
        good: 'Keep what fits well and talk through differences in daily rhythm — that keeps the relationship steady.',
        mid: 'Rather than rushing feelings, respect each other’s time and boundaries and build trust slowly.',
        low: 'A pairing where differences in temperament show strongly — when feelings rise, pause and practice speaking in facts and requests.'
      },
      business: {
        high: 'Write down role division and profit sharing from the start and review regularly — the partnership lasts.',
        good: 'The strengths complement each other — divide decision rights and responsibilities clearly and you can produce steady results.',
        mid: 'Put differences in working style into contract terms and a schedule — it reduces misunderstanding and keeps collaboration going.',
        low: 'A pairing where judgment may often diverge — for big decisions, written agreement and third-party review are safer.'
      },
      general: {
        high: 'A tie that gives each other good stimulus — value the time you share.',
        good: 'An easy tie — respect each other’s space and it can last long.',
        mid: 'A relationship with both likeness and difference — accept differences as learning.',
        low: 'Some friction is possible — keeping courtesy and boundaries and adjusting distance makes it comfortable.'
      }
    },
    tips: {
      love: ['Keeping small promises that care for each other, like anniversaries and birthdays, helps.', 'Don’t let hurt feelings build up — talk about them as they come.'],
      business: ['Leave important agreements in writing or message records, not only in speech.', 'Agree roles and profit sharing at the start, and update them as soon as they change.'],
      general: ['Rather than comparing differences, look for topics you can learn together.', 'The longer the acquaintance, the more a short word of thanks helps.']
    },
    notes: {
      disclaimer: 'A reference from traditional interpretation; it does not determine the future. It does not replace investment, medical or legal advice.',
      score: 'The compatibility score adds up traditional interpretation factors by rules; it is a reference and does not determine the success or failure of a relationship.',
      mode: 'The same calculation is phrased from a different angle depending on the relationship mode (love, business, general).',
      privacy: 'Birth date, time and name are used only for the calculation and are not stored.',
      namesNA: 'Both names were not entered, so name harmony was left out and the remaining factors were normalized to 100.',
      dayMasterNote: 'Stem combination and clash are checked first; if none, the elements are read as generating, overcoming or same element.',
      branchesNote: 'Day branch (spouse palace) 60% · month branch 20% · year branch 20%; a triple or directional harmony formed by both charts together adds +0.05 each.',
      elementsNote: 'When the other person’s element ratio is 12% or more and higher than yours, it counts as “filling a lacking element”. Overlapping excess elements are deducted.',
      namesNote: 'The average over all pairs of sound elements (initials) and hanja character elements in both names — a supporting reference score.'
    }
  }
};
