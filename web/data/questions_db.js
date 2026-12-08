// OPIc Combo Studio — Authentic ACTFL OPIc Past-Exam Question Bank (Difficulty 5-6 / IH-AL Target)
// Categories: intro (1 fixed) | survey (16 topics × 9 = 144) | unexpected (15 topics × 9 = 135) | roleplay (10 chains × 3 = 30) | issue (8 pairs × 2 = 16)
// Total: 326 Authentic Eva-Style Spoken Prompts

(function (global) {
  const SLOT_META = {
    intro: { short: "Intro", label: "Q1 자기소개", targetSec: [50, 80], badgeColor: "#6366f1" },
    slot1: { short: "Slot1", label: "Slot 1 · 묘사/비교", targetSec: [65, 95], badgeColor: "#3b82f6" },
    slot2: { short: "Slot2", label: "Slot 2 · 루틴/변화/계기", targetSec: [75, 110], badgeColor: "#10b981" },
    slot3: { short: "Slot3", label: "Slot 3 · 과거 경험/돌발사건", targetSec: [90, 120], badgeColor: "#8b5cf6" },
    rp11: { short: "RP11", label: "RP 11 · 질문하기", targetSec: [60, 90], badgeColor: "#f59e0b" },
    rp12: { short: "RP12", label: "RP 12 · 문제 해결/대안", targetSec: [80, 115], badgeColor: "#ef4444" },
    rp13: { short: "RP13", label: "RP 13 · 유사 실제 경험", targetSec: [90, 120], badgeColor: "#ec4899" },
    adv14: { short: "Adv14", label: "Adv 14 · 비교/시대·세대 변화", targetSec: [85, 120], badgeColor: "#06b6d4" },
    adv15: { short: "Adv15", label: "Adv 15 · 뉴스·이슈 / 에바 질문", targetSec: [90, 125], badgeColor: "#f97316" }
  };

  const OPIC_TOPICS = [
    // Intro (Fixed Q1)
    { id: "self_intro", slug: "SelfIntro", ko: "자기소개", icon: "👋", category: "intro" },

    // 16 Official Background Survey Topics
    { id: "housing", slug: "Housing", ko: "집 · 거주지", icon: "🏠", category: "survey", defaultSelected: true },
    { id: "neighborhood", slug: "Neighborhood", ko: "동네 · 이웃", icon: "🏘️", category: "survey", defaultSelected: true },
    { id: "movies", slug: "Movies", ko: "영화 보기", icon: "🎬", category: "survey", defaultSelected: true },
    { id: "concerts_shows", slug: "ConcertsShows", ko: "공연 · 콘서트 보기", icon: "🎤", category: "survey", defaultSelected: true },
    { id: "music", slug: "Music", ko: "음악 감상하기", icon: "🎧", category: "survey", defaultSelected: true },
    { id: "park", slug: "ParkWalk", ko: "공원 가기", icon: "🌳", category: "survey", defaultSelected: true },
    { id: "jogging_walking", slug: "JoggingWalking", ko: "조깅 · 걷기", icon: "🏃", category: "survey", defaultSelected: true },
    { id: "beach_camping", slug: "BeachCamping", ko: "해변 가기 · 캠핑", icon: "🏖️", category: "survey", defaultSelected: true },
    { id: "cafe", slug: "Cafe", ko: "카페 · 커피전문점", icon: "☕", category: "survey", defaultSelected: true },
    { id: "shopping", slug: "Shopping", ko: "쇼핑하기", icon: "🛍️", category: "survey", defaultSelected: true },
    { id: "domestic_travel", slug: "DomesticTravel", ko: "국내 여행", icon: "🚄", category: "survey", defaultSelected: true },
    { id: "overseas_travel", slug: "OverseasTravel", ko: "해외 여행", icon: "✈️", category: "survey", defaultSelected: true },
    { id: "staycation", slug: "Staycation", ko: "집에서 보내는 휴가", icon: "🛋️", category: "survey", defaultSelected: true },
    { id: "fitness", slug: "FitnessGym", ko: "헬스 · 운동", icon: "💪", category: "survey", defaultSelected: false },
    { id: "food_cooking", slug: "FoodCooking", ko: "요리하기", icon: "🍳", category: "survey", defaultSelected: false },
    { id: "tv_reality", slug: "TVShows", ko: "TV · 리얼리티쇼 시청", icon: "📺", category: "survey", defaultSelected: false },

    // 15 High-Frequency Unexpected Topics (돌발 기출)
    { id: "restaurants", slug: "Restaurants", ko: "외식 · 식당 (돌발)", icon: "🍽️", category: "unexpected" },
    { id: "furniture", slug: "Furniture", ko: "가구 · 인테리어 (돌발)", icon: "🪑", category: "unexpected" },
    { id: "fashion", slug: "Fashion", ko: "패션 · 의류 (돌발)", icon: "👔", category: "unexpected" },
    { id: "internet", slug: "Internet", ko: "인터넷 · 웹사이트 (돌발)", icon: "🌐", category: "unexpected" },
    { id: "industry", slug: "Industry", ko: "산업 · 자국 기업 (돌발)", icon: "🏭", category: "unexpected" },
    { id: "hotel", slug: "Hotel", ko: "호텔 · 숙박 (돌발)", icon: "🏨", category: "unexpected" },
    { id: "bank", slug: "Bank", ko: "은행 · 금융 (돌발)", icon: "🏦", category: "unexpected" },
    { id: "technology", slug: "TechPhone", ko: "전화기 · 전자기기 (돌발)", icon: "📱", category: "unexpected" },
    { id: "weather", slug: "Weather", ko: "날씨 · 계절 (돌발)", icon: "🌦️", category: "unexpected" },
    { id: "recycling", slug: "Recycling", ko: "재활용 · 환경 (돌발)", icon: "♻️", category: "unexpected" },
    { id: "health", slug: "HealthClinic", ko: "건강 · 병원/치과 (돌발)", icon: "🩺", category: "unexpected" },
    { id: "gatherings", slug: "Appointments", ko: "약속 · 모임 (돌발)", icon: "🤝", category: "unexpected" },
    { id: "holidays", slug: "Holidays", ko: "명절 · 공휴일 (돌발)", icon: "🎉", category: "unexpected" },
    { id: "transit", slug: "PublicTransit", ko: "교통 · 대중교통 (돌발)", icon: "🚇", category: "unexpected" },
    { id: "geography", slug: "Geography", ko: "지형 · 국가 묘사 (돌발)", icon: "🗺️", category: "unexpected" },

    // 10 Authentic Roleplay Chains (Q11-Q13)
    { id: "rp_ticket", slug: "RPTicket", ko: "콘서트 · 영화 티켓 문의/취소", icon: "🎟️", category: "roleplay" },
    { id: "rp_store", slug: "RPStore", ko: "전자기기 매장 구매/불량 교환", icon: "🧾", category: "roleplay" },
    { id: "rp_hotel_trip", slug: "RPHotelTrip", ko: "호텔 예약 문의/객실 문제 해결", icon: "🧳", category: "roleplay" },
    { id: "rp_borrowed_item", slug: "RPBorrowed", ko: "친구 카메라 대여/파손 음성메시지", icon: "📷", category: "roleplay" },
    { id: "rp_realestate", slug: "RPRealEstate", ko: "부동산 집 구하기/입주 일정 차질", icon: "🔑", category: "roleplay" },
    { id: "rp_party", slug: "RPParty", ko: "파티 초대 문의/당일 불참 대안", icon: "🎂", category: "roleplay" },
    { id: "rp_gym_class", slug: "RPGymClass", ko: "피트니스 센터 등록/출장 홀딩", icon: "🏋️", category: "roleplay" },
    { id: "rp_clinic", slug: "RPClinic", ko: "치과 진료 예약/긴급 일정 변경", icon: "🏥", category: "roleplay" },
    { id: "rp_home_repair", slug: "RPHomeRepair", ko: "집 창문·에어컨 고장 수리 조율", icon: "🛠️", category: "roleplay" },
    { id: "rp_transit_lost", slug: "RPTransitLost", ko: "기차표 문의/하차 직후 분실 신고", icon: "🚆", category: "roleplay" },

    // 8 Authentic Advanced / Social Issue & "Ask Eva" Pairs (Q14-Q15)
    { id: "iss_housing_tech", slug: "IssueHomeTech", ko: "주거·가전 시대 변화 & 주거 이슈", icon: "🏡", category: "issue" },
    { id: "iss_travel_leisure", slug: "IssueTravel", ko: "세대별 여행 비교 & 관광지 이슈", icon: "🌏", category: "issue" },
    { id: "iss_digital_sns", slug: "IssueDigital", ko: "소통·인터넷 변화 & 보안/중독 이슈", icon: "📡", category: "issue" },
    { id: "iss_eco_recycle", slug: "IssueEnvironment", ko: "환경 인식 변화 & 재활용/기후 뉴스", icon: "🌱", category: "issue" },
    { id: "iss_health_work", slug: "IssueHealthWork", ko: "건강·워라밸 변화 & 현대인 건강 이슈", icon: "⚖️", category: "issue" },
    { id: "iss_shopping_pay", slug: "IssueShopping", ko: "전통 상점 vs 온라인 & 무인화 이슈", icon: "💳", category: "issue" },
    { id: "iss_ask_eva_leisure", slug: "IssueAskEvaLeisure", ko: "음악·영화 트렌드 & 에바에게 질문(15번)", icon: "💬", category: "issue" },
    { id: "iss_ask_eva_food_hol", slug: "IssueAskEvaHoliday", ko: "명절·음식 문화 & 에바에게 질문(15번)", icon: "🌍", category: "issue" }
  ];

  const OPIC_SURVEY_PRESETS = [
    {
      id: "kukrul_13",
      label: "🏆 실전 오픽 '국룰 서베이' 정석 조합 (13종)",
      topics: [
        "housing", "neighborhood", "movies", "concerts_shows", "music",
        "park", "jogging_walking", "beach_camping", "cafe", "shopping",
        "domestic_travel", "overseas_travel", "staycation"
      ]
    },
    {
      id: "indoor_chill",
      label: "🏠 집돌이·실내 여가 서베이 조합 (10종)",
      topics: [
        "housing", "neighborhood", "cafe", "movies", "music",
        "tv_reality", "shopping", "food_cooking", "staycation", "domestic_travel"
      ]
    },
    {
      id: "fitness_active",
      label: "💪 헬스·액티브 포함 조합 (12종)",
      topics: [
        "housing", "neighborhood", "movies", "concerts_shows", "music",
        "park", "jogging_walking", "fitness", "cafe",
        "domestic_travel", "overseas_travel", "staycation"
      ]
    },
    {
      id: "all_16",
      label: "🌟 서베이 16종 전체 풀 가동",
      topics: [
        "housing", "neighborhood", "movies", "concerts_shows", "music",
        "park", "jogging_walking", "beach_camping", "cafe", "shopping",
        "domestic_travel", "overseas_travel", "staycation", "fitness", "food_cooking", "tv_reality"
      ]
    }
  ];

  const TOPIC_MAP = {};
  OPIC_TOPICS.forEach((t) => {
    TOPIC_MAP[t.id] = t;
  });

  function q(id, topicId, slot, promptEn, promptKo, tip, groupId) {
    const t = TOPIC_MAP[topicId];
    const s = SLOT_META[slot];
    return {
      id,
      category: t.category,
      topicId: t.id,
      topicSlug: t.slug,
      topicKo: t.ko,
      topicIcon: t.icon,
      slot,
      slotShort: s.short,
      slotLabel: s.label,
      targetSec: s.targetSec,
      difficulty: "5-6",
      groupId: groupId || null,
      promptEn,
      promptKo,
      tip
    };
  }

  const RAW_QUESTIONS = [
    // ==================== 0. SELF INTRODUCTION (100% Fixed Official Q1) ====================
    q(
      "intro_01",
      "self_intro",
      "intro",
      "Let's start the interview now. Tell me something about yourself.",
      "이제 인터뷰를 시작하겠습니다. 본인에 대해 이야기해 주세요.",
      "실제 오픽 Q1은 언제나 이 한 문장으로 고정 출제됩니다! 외운 티가 나는 거창한 서론 대신 이름·현재 일상·성격·요즘 빠져 있는 여가를 1분 내외로 편안하게 풀어내세요."
    ),

    // ==================== SURVEY 1: 집 · 거주지 (housing) ====================
    q(
      "sur_housing_s1_1",
      "housing",
      "slot1",
      "I'd like to know about where you live. Please describe your home in detail. What does it look like, and what kinds of rooms does it have? Give me as many details as possible.",
      "살고 계신 곳에 대해 알고 싶습니다. 집을 자세히 묘사해 주세요. 어떻게 생겼고 어떤 방들이 있는지 최대한 자세히 말씀해 주세요.",
      "거주 형태(아파트/원룸 등) → 전체 구조와 분위기(채광, 인테리어) → 방 구성 → 집에서 느끼는 편안함 순으로 현재 시제로 묘사하세요."
    ),
    q(
      "sur_housing_s1_2",
      "housing",
      "slot1",
      "What is your favorite room in your home? Tell me what that room looks like, what is in it, and why you like spending time there so much.",
      "집 안에서 가장 좋아하는 방은 어디인가요? 그 방이 어떻게 생겼고 안에 무엇이 있으며, 왜 그곳에서 시간 보내기를 좋아하는지 말해주세요.",
      "침실이나 거실 한 곳을 정해 침대·조명·창문 등 가구 배치를 묘사하고, 퇴근 후 혼자 힐링하는 공간인 이유를 덧붙이세요."
    ),
    q(
      "sur_housing_s1_3",
      "housing",
      "slot1",
      "Think about the home you live in now and compare it with a home you lived in when you were younger. How are the two places similar, and how are they different?",
      "현재 살고 있는 집과 어렸을 때(또는 이전에) 살았던 집을 떠올려 비교해 보세요. 두 집은 어떤 점이 비슷하고 어떤 점이 다른가요?",
      "실제 오픽 단골 비교 기출입니다. 과거 집(부모님 댁/오래된 구조)은 과거 시제로, 현재 집(역세권/스마트 도어락/내 취향 공간)은 현재 시제로 대비하세요."
    ),
    q(
      "sur_housing_s2_1",
      "housing",
      "slot2",
      "What do you and your family usually do when you are at home? Tell me about your typical daily routine at home on weekdays and on weekends.",
      "집에 있을 때 본인(또는 가족)은 주로 무엇을 하나요? 평일과 주말에 집에서 보내는 전형적인 일과를 말해주세요.",
      "평일 밤(샤워 후 가벼운 영상 시청과 휴식)과 주말(늦잠, 환기, 커피 내리기, 밀린 청소)을 대조하면 말할 거리가 풍부해집니다."
    ),
    q(
      "sur_housing_s2_2",
      "housing",
      "slot2",
      "People have many responsibilities to keep their homes clean. What kinds of household chores do you usually do at home, and how often do you do them?",
      "집을 깨끗하게 유지하려면 할 일이 많습니다. 평소 집에서 어떤 집안일을 하시며, 얼마나 자주 하시나요?",
      "청소기 돌리기·빨래·설거지·분리수거 빈도를 현재 시제로 말하고, 그중 가장 귀찮아하는 집안일 하나를 감정 표현과 함께 덧붙이세요."
    ),
    q(
      "sur_housing_s2_3",
      "housing",
      "slot2",
      "How have homes in your country changed over the years compared to the past? Tell me about the changes in housing styles or features.",
      "과거와 비교해 우리나라의 집들이 세월에 따라 어떻게 변했나요? 주거 형태나 집 내부 기능들의 변화를 말해주세요.",
      "마당 있는 단독주택에서 보안·편의시설을 갖춘 고층 아파트·오피스텔로의 변화, 번호키와 빌트인 스마트 가전 보편화를 현재완료 시제로 설명하세요."
    ),
    q(
      "sur_housing_s3_1",
      "housing",
      "slot3",
      "Have you ever made any changes to your home to make it nicer or more comfortable, such as redecorating or rearranging the furniture? Tell me everything you did and how it turned out.",
      "집을 더 보기 좋거나 편안하게 만들기 위해 인테리어를 바꾸거나 가구 배치를 새로 해본 적이 있나요? 무엇을 했고 결과는 어땠는지 자세히 말해주세요.",
      "오픽 '주거 개선' 대표 기출! 방 분위기를 바꾸고 싶었던 계기 → 조명·책상·침대 재배치 과정 → 바뀐 뒤 엄청 만족했던 감정을 과거 시제로 말하세요."
    ),
    q(
      "sur_housing_s3_2",
      "housing",
      "slot3",
      "Sometimes things break down at home. Tell me about a memorable problem you once had in your home, such as a broken appliance, plumbing issue, or power outage. How did you deal with it?",
      "살다 보면 집 안 시설이 고장 나곤 합니다. 가전 고장, 배관 문제, 정전 등 집에서 겪었던 기억에 남는 문제와 해결 과정을 말해주세요.",
      "한여름 에어컨 고장이나 한겨울 보일러 먹통 에피소드가 만능입니다. 당시 당황했던 속마음 대사를 한마디 넣으면 AL 표현력이 살아납니다."
    ),
    q(
      "sur_housing_s3_3",
      "housing",
      "slot3",
      "Tell me about the last time you moved into your current home. How did you find the place, and what happened on moving day? Give me all the details.",
      "현재 집으로 이사 왔던 경험을 말해주세요. 집을 어떻게 구했고 이삿날에는 어떤 일들이 있었는지 모든 세부 사항을 들려주세요.",
      "부동산 앱과 발품 → 짐 정리 → 이삿날 박스 더미 속 정신없던 풍경 → 첫날 저녁 배달 음식 시켜 먹으며 뿌듯했던 기억으로 마무리하세요."
    ),

    // ==================== SURVEY 2: 동네 · 이웃 (neighborhood) ====================
    q(
      "sur_neigh_s1_1",
      "neighborhood",
      "slot1",
      "Now, let's talk about your neighborhood. Where is it located, and what does it look like? What kinds of places or facilities are near your home? Describe your neighborhood in detail.",
      "이제 살고 계신 동네에 대해 이야기해 봅시다. 어디에 있고 어떤 모습인가요? 집 근처에 어떤 장소나 시설들이 있는지 동네를 자세히 묘사해 주세요.",
      "조용한 주거단지인지 역세권인지 먼저 밝히고, 도보 5분 거리의 편의점·단골 카페·마트·산책로를 묶어 살기 편한 이유를 묘사하세요."
    ),
    q(
      "sur_neigh_s1_2",
      "neighborhood",
      "slot1",
      "Tell me about your neighbors. Who lives next door or in your building, and what are the people in your neighborhood like?",
      "이웃들에 대해 말해주세요. 옆집이나 같은 건물에 누가 살고 있으며, 동네 주민들은 주로 어떤 분들인가요?",
      "출퇴근하는 젊은 직장인, 강아지 산책시키는 부부, 어르신 등 다양한 주민 구성을 소개하고 엘리베이터에서 가볍게 인사 나누는 분위기를 그리세요."
    ),
    q(
      "sur_neigh_s1_3",
      "neighborhood",
      "slot1",
      "Tell me about two places in your neighborhood that you visit most often, such as stores, parks, or community facilities. Describe both places and why they are useful to you.",
      "가게, 공원, 편의시설 등 동네에서 가장 자주 가는 장소 두 곳을 골라 묘사하고, 왜 본인에게 유용한지 말해주세요.",
      "단순 A vs B 선호 대신 실제 오픽처럼 '자주 가는 동네 장소 2곳'(예: 대형 슈퍼마켓 + 집 앞 로컬 카페/공원)을 골라 각각의 매력을 설명하세요."
    ),
    q(
      "sur_neigh_s2_1",
      "neighborhood",
      "slot2",
      "What do people in your neighborhood usually do in their free time or on weekends? Describe a typical weekend scene in your neighborhood.",
      "동네 주민들은 여가 시간이나 주말에 주로 무엇을 하나요? 주말 동네의 전형적인 풍경을 묘사해 주세요.",
      "운동복 차림으로 산책·조깅하는 사람들, 반려견과 놀아주는 이웃, 카페 테라스에서 커피 마시는 여유로운 주말 풍경을 현재 시제로 그려주세요."
    ),
    q(
      "sur_neigh_s2_2",
      "neighborhood",
      "slot2",
      "How has your neighborhood changed since you first moved there, or over the past several years? Tell me about the differences between the past and the present.",
      "처음 이사 왔을 때나 몇 년 전과 비교해 동네가 어떻게 변했나요? 과거와 현재의 차이점을 말해주세요.",
      "새 지하철역·버스 노선 확충, 오래된 상가 자리에 세련된 프랜차이즈 카페·무인 매장이 들어선 변화 등을 현재완료(has changed)로 설명하세요."
    ),
    q(
      "sur_neigh_s2_3",
      "neighborhood",
      "slot2",
      "How often do you see or talk to your neighbors? Tell me what usually happens when you run into your neighbors.",
      "이웃들을 얼마나 자주 보거나 대화를 나누시나요? 이웃과 마주칠 때 주로 어떤 상황인지 말해주세요.",
      "바쁜 현대 사회라 집까지 왕래하진 않지만, 엘리베이터·로비·분리수거장에서 마주치면 눈인사하고 날씨나 반려동물 안부를 묻는 현실 루틴을 말하세요."
    ),
    q(
      "sur_neigh_s3_1",
      "neighborhood",
      "slot3",
      "Tell me about a memorable event or incident that happened in your neighborhood. When did it happen, what was going on, and why do you still remember it?",
      "동네에서 있었던 기억에 남는 행사나 사건에 대해 말해주세요. 언제였고 무슨 일이 있었으며 왜 아직도 기억에 남나요?",
      "동네 벚꽃/야시장 플리마켓 행사나 갑작스러운 아파트 정전·소방 점검 해프닝을 과거 시제로 생생하게 들려주세요."
    ),
    q(
      "sur_neigh_s3_2",
      "neighborhood",
      "slot3",
      "Have you ever helped a neighbor, or has a neighbor ever helped you? Tell me the whole story of what happened from beginning to end.",
      "이웃을 도와주었거나 반대로 이웃에게 도움을 받았던 적이 있나요? 처음부터 끝까지 무슨 일이 있었는지 말해주세요.",
      "옆집으로 잘못 배송된 택배를 찾아다 준 일, 비 오는 날 우산을 같이 쓴 일, 무거운 장바구니로 엘리베이터 버튼을 잡아준 일화가 자연스럽습니다."
    ),
    q(
      "sur_neigh_s3_3",
      "neighborhood",
      "slot3",
      "Sometimes living close to other people causes minor problems, like noise or parking. Tell me about an uncomfortable situation you experienced in your neighborhood and how it was resolved.",
      "사람들과 가까이 살다 보면 소음이나 주차 같은 사소한 문제가 생기기도 합니다. 동네나 건물에서 겪었던 불편한 상황과 해결 과정을 말해주세요.",
      "밤늦은 층간소음이나 이중주차 문제를 감정 싸움 대신 관리사무소 중재나 정중한 메모로 깔끔히 해결한 경험으로 풀어내세요."
    ),

    // ==================== SURVEY 3: 영화 보기 (movies) ====================
    q(
      "sur_movie_s1_1",
      "movies",
      "slot1",
      "You indicated in the survey that you like to go to the movies. What kinds of movies do you like to watch, and why do you enjoy those genres? Who is your favorite actor or director?",
      "설문에서 영화 보기를 좋아한다고 답하셨습니다. 어떤 종류의 영화를 즐겨 보고 왜 그 장르를 좋아하시나요? 좋아하는 배우나 감독도 말해주세요.",
      "실제 오픽 에바의 연쇄 질문 패턴입니다! 좋아하는 장르 1~2개(액션/SF, 스릴러 등)와 이유 + 믿고 보는 배우 한 명을 자연스럽게 묶어 답하세요."
    ),
    q(
      "sur_movie_s1_2",
      "movies",
      "slot1",
      "Please describe the movie theater you usually go to. Where is it located, what does it look like inside, and why do you like going to that particular theater?",
      "주로 가시는 영화관을 묘사해 주세요. 어디에 있고 내부 모습은 어떠하며, 왜 특히 그 영화관에 가는 것을 좋아하시나요?",
      "대형 쇼핑몰 안 멀티플렉스 위치, 로비의 키오스크와 고소한 팝콘 냄새, 편안한 리클라이너 좌석과 웅장한 사운드를 오감으로 묘사하세요."
    ),
    q(
      "sur_movie_s1_3",
      "movies",
      "slot1",
      "Compare watching a movie at a movie theater with watching a movie at home. What are the advantages and disadvantages of each, and which way do you prefer?",
      "영화관에서 영화를 보는 것과 집에서 영화를 보는 것을 비교해 주세요. 각각의 장단점은 무엇이며 어느 쪽을 더 선호하시나요?",
      "압도적 스크린과 사운드 몰입감(영화관) vs 티켓값 절약·일시정지 자유·편안한 소파(집 OTT)를 대조하고 본인의 결론을 덧붙이세요."
    ),
    q(
      "sur_movie_s2_1",
      "movies",
      "slot2",
      "How often do you go to the movies, and who do you usually go with? Tell me everything you normally do before and after watching a movie.",
      "얼마나 자주 영화를 보러 가고 주로 누구와 가시나요? 영화를 보기 전과 본 후에 보통 무엇을 하는지 전부 말해주세요.",
      "오픽 필수 기출(Before & After)! 스마트폰 앱 좌석 예매 → 팝콘·음료 구매 → 영화 관람 → 끝난 뒤 카페나 식당에서 명장면 감상평 나누기 순으로 말하세요."
    ),
    q(
      "sur_movie_s2_2",
      "movies",
      "slot2",
      "Think about the movies you watched when you were a child and compare them with the movies you watch nowadays. How has your taste in movies changed over time?",
      "어렸을 때 보던 영화들과 요즘 보는 영화를 비교해 보세요. 시간이 흐르면서 본인의 영화 취향이 어떻게 변했나요?",
      "어릴 땐 애니메이션이나 단순한 영웅물을 좋아했지만, 성인이 된 지금은 탄탄한 실화 바탕 드라마나 심리 스릴러를 좋아하게 된 변화를 대조하세요."
    ),
    q(
      "sur_movie_s2_3",
      "movies",
      "slot2",
      "How has the way people watch movies changed over the past decade? Tell me how new technology or streaming services have changed people's movie-watching habits.",
      "지난 10년간 사람들이 영화를 보는 방식이 어떻게 달라졌나요? 새로운 기술이나 스트리밍 서비스가 영화 관람 습관을 어떻게 바꾸었는지 말해주세요.",
      "과거 현장 매표소 줄 서기에서 모바일 예매, 그리고 넷플릭스 등 OTT 보급으로 블록버스터만 극장에 가고 평소엔 폰·태블릿으로 보는 변화를 짚으세요."
    ),
    q(
      "sur_movie_s3_1",
      "movies",
      "slot3",
      "I'd like to know about the most recent movie you have seen. When and where did you watch it, who were you with, and what was the overall plotline? How did you like it?",
      "가장 최근에 보신 영화에 대해 알고 싶습니다. 언제 어디서 누구와 봤고 전체적인 줄거리는 무엇이었나요? 영화는 어땠는지도 말해주세요.",
      "줄거리에 매몰돼 시제가 꼬이지 않도록 줄거리는 2~3문장으로 핵심만 요약하고, 누구와 보며 얼마나 몰입했는지 감상 위주로 말하세요."
    ),
    q(
      "sur_movie_s3_2",
      "movies",
      "slot3",
      "Tell me about the most memorable movie you have ever watched in your life, or a movie that turned out very different from your expectations.",
      "인생에서 가장 기억에 남는 영화, 혹은 기대했던 것과 전혀 달랐던(기대 이상이거나 실망했던) 영화 경험을 말해주세요.",
      "큰 기대 없이 보러 갔다가 연출·OST·반전에 완전히 빠져 여운이 며칠간 남았던 인생 영화 에피소드가 감정을 싣기 가장 좋습니다."
    ),
    q(
      "sur_movie_s3_3",
      "movies",
      "slot3",
      "Tell me about an unexpected incident or memorable problem that happened while you were at a movie theater. What happened, and how did you react?",
      "영화관에 갔을 때 겪었던 예상치 못한 해프닝이나 문제에 대해 말해주세요. 무슨 일이 있었고 어떻게 대처했나요?",
      "상영 직전 팝콘을 쏟았거나, 옆·뒷자리 관객의 휴대폰 불빛/소음 때문에 몰입이 깨져 정중히 양해를 구하거나 자리를 옮긴 일화를 풀어보세요."
    ),

    // ==================== SURVEY 4: 공연 · 콘서트 보기 (concerts_shows) [NEW 국룰 서베이] ====================
    q(
      "sur_conc_s1_1",
      "concerts_shows",
      "slot1",
      "You indicated in the survey that you go to concerts or live performances. What kinds of concerts or shows do you enjoy watching, and why do you like live events?",
      "설문에서 콘서트나 공연을 보러 간다고 답하셨습니다. 어떤 종류의 콘서트나 공연을 좋아하며, 라이브 공연만의 매력은 무엇인가요?",
      "좋아하는 밴드·가수의 라이브 콘서트나 뮤지컬을 꼽고, 음원으로는 절대 느낄 수 없는 현장 사운드·조명·관객 떼창 에너지를 강조하세요."
    ),
    q(
      "sur_conc_s1_2",
      "concerts_shows",
      "slot1",
      "Describe a concert hall, stadium, or theater you have visited to see a performance. Where is it, and what is the atmosphere like inside?",
      "공연을 보러 가본 적이 있는 콘서트홀, 경기장 또는 극장을 묘사해 주세요. 어디에 있고 내부 분위기는 어떤가요?",
      "올림픽공원 공연장이나 대극장을 떠올려 거대한 무대 스크린, 응원봉 불빛, 굿즈 부스와 공연 시작 직전 설레는 관객들의 열기를 그려주세요."
    ),
    q(
      "sur_conc_s1_3",
      "concerts_shows",
      "slot1",
      "Compare going to a live concert or stage performance with watching a movie at a cinema. How are the two experiences different for you?",
      "라이브 콘서트·무대 공연에 가는 것과 영화관에서 영화를 보는 것을 비교해 주세요. 두 경험은 본인에게 어떻게 다른가요?",
      "국룰 서베이(영화+공연+콘서트) 대표 연계 기출! 티켓 가격·예매 난이도·현장 호흡(생생한 현장감 vs 저렴하고 언제든 볼 수 있는 영화)으로 비교하세요."
    ),
    q(
      "sur_conc_s2_1",
      "concerts_shows",
      "slot2",
      "What do you usually do to prepare before going to a concert or live show, and what do you normally do during and after the event?",
      "콘서트나 공연에 가기 전에는 주로 어떤 준비를 하며, 공연 도중과 끝난 후에는 무엇을 하시나요?",
      "치열한 온라인 티켓팅 → 셋리스트(대표곡) 예습 및 편한 신발 착용 → 공연 중 떼창과 환호 → 끝난 뒤 목이 쉰 채로 야식 먹으며 여운 나누기 순으로 말하세요."
    ),
    q(
      "sur_conc_s2_2",
      "concerts_shows",
      "slot2",
      "How did you first become interested in going to concerts or live performances? Have the types of shows you enjoy changed over the years?",
      "처음 콘서트나 라이브 공연에 관심을 갖게 된 계기는 무엇인가요? 시간이 지나면서 즐겨 보는 공연 종류에도 변화가 있었나요?",
      "대학 축제나 친구를 따라 우연히 간 첫 콘서트에서 소름 돋는 현장감에 반해 시작되었고, 최근에는 페스티벌이나 뮤지컬까지 폭이 넓어졌다고 답하세요."
    ),
    q(
      "sur_conc_s2_3",
      "concerts_shows",
      "slot2",
      "How has concert culture or the way people buy tickets for performances changed compared to the past?",
      "과거와 비교해 공연 문화나 사람들이 공연 티켓을 예매하는 방식이 어떻게 달라졌나요?",
      "종이 티켓 대신 QR 모바일 티켓·본인 인증 강화, 블루투스 연동 응원봉 연출, 그리고 1초 만에 매진되는 치열한 온라인 피켓팅 문화를 소개하세요."
    ),
    q(
      "sur_conc_s3_1",
      "concerts_shows",
      "slot3",
      "Tell me about the most recent concert or live performance you attended. Who performed, who did you go with, and what was the highlight of the show?",
      "가장 최근에 다녀온 콘서트나 라이브 공연에 대해 말해주세요. 누구의 공연이었고 누구와 갔으며, 가장 하이라이트였던 순간은 무엇이었나요?",
      "음악 감상(Music) Slot 3 에피소드와 100% 공유 가능합니다! 앵콜 무대에서 좋아하는 곡을 다 같이 따라 불렀던 전율의 순간을 과거 시제로 묘사하세요."
    ),
    q(
      "sur_conc_s3_2",
      "concerts_shows",
      "slot3",
      "Tell me about an unforgettable outdoor music festival, street performance, or special show you happened to watch.",
      "야외 뮤직 페스티벌이나 길거리 버스킹 공연, 혹은 우연히 보게 되어 잊히지 않는 특별한 공연 경험을 말해주세요.",
      "선선한 저녁 공원이나 한강, 혹은 여행지 거리에서 수준급 버스킹 공연을 우연히 만나 발걸음을 멈추고 한참 감상했던 감성 에피소드가 좋습니다."
    ),
    q(
      "sur_conc_s3_3",
      "concerts_shows",
      "slot3",
      "Have you ever had a problem related to a concert or show, such as failing to get tickets, arriving late, bad seats, or a canceled event? Tell me what happened.",
      "티켓팅 실패, 지각, 시야 제한석, 공연 취소 등 콘서트나 공연과 관련해 겪었던 난감한 문제와 당시 상황을 말해주세요.",
      "인기 콘서트 예매 시각에 맞춰 대기했지만 서버가 멈춰 매진되었다가 밤새 취소표(취켓팅)를 노려 극적으로 성공한 스토리가 몰입감이 높습니다."
    ),

    // ==================== SURVEY 5: 음악 감상하기 (music) ====================
    q(
      "sur_music_s1_1",
      "music",
      "slot1",
      "You indicated in the survey that you like listening to music. Tell me about two different genres of music that you enjoy. Why do you like them, and how are they different?",
      "설문에서 음악 감상을 좋아한다고 하셨습니다. 즐겨 듣는 서로 다른 음악 장르 두 가지를 소개하고, 왜 좋아하는지 그리고 두 장르가 어떻게 다른지 말해주세요.",
      "실제 오픽 음악 최다 빈출 원문입니다! 출퇴근/운동할 때 텐션 높이는 신나는 팝·K-Pop vs 밤에 쉬거나 집중할 때 듣는 잔잔한 R&B·어쿠스틱으로 대조하세요."
    ),
    q(
      "sur_music_s1_2",
      "music",
      "slot1",
      "Who is your favorite singer, band, or composer? Describe their music style, your favorite song by them, and why you became a big fan.",
      "가장 좋아하는 가수, 밴드 또는 작곡가는 누구인가요? 그들의 음악 스타일과 가장 좋아하는 대표곡, 그리고 팬이 된 이유를 설명해 주세요.",
      "독보적인 음색, 공감 가는 가사, 탄탄한 라이브 실력을 언급하고 힘들 때 위로받았던 대표곡 하나를 구체적으로 소개하세요."
    ),
    q(
      "sur_music_s1_3",
      "music",
      "slot1",
      "What devices or apps do you usually use to listen to music? Describe your earphones, speakers, or streaming app and why you like using them.",
      "음악을 들을 때 주로 어떤 기기나 앱을 사용하시나요? 사용하는 이어폰, 스피커, 또는 스트리밍 앱을 묘사하고 왜 좋아하는지 말해주세요.",
      "지하철 소음을 완벽히 차단해 주는 노이즈 캔슬링 무선 이어폰과 내 기분에 맞춰 선곡해 주는 유튜브 뮤직/스포티파이의 조합을 묘사하세요."
    ),
    q(
      "sur_music_s2_1",
      "music",
      "slot2",
      "When and where do you usually listen to music? Tell me about your daily habits of listening to music from morning to night.",
      "주로 언제, 어디서 음악을 들으시나요? 아침부터 밤까지 일상 속에서 음악을 듣는 습관을 자세히 말해주세요.",
      "출근 준비할 때 → 대중교통 이동 중 → 헬스장/산책할 때 → 잠들기 전 침대에서 등 상황별로 달라지는 음악 감상 루틴을 그리세요."
    ),
    q(
      "sur_music_s2_2",
      "music",
      "slot2",
      "How did you first get interested in your favorite genre of music or musician? Also, has your taste in music changed from when you were young to now?",
      "좋아하는 음악 장르나 뮤지션에 처음 빠지게 된 계기는 무엇인가요? 어렸을 때부터 지금까지 음악 취향이 어떻게 변했는지도 말해주세요.",
      "학창 시절엔 친구들 따라 빠른 아이돌 댄스곡만 들었지만, 드라마 OST나 알고리즘 추천을 계기로 지금은 가사가 깊은 인디·재즈·팝까지 즐긴다고 연결하세요."
    ),
    q(
      "sur_music_s2_3",
      "music",
      "slot2",
      "Think about how people listened to music in the past and compare it with how people listen to music today. How has technology changed the way we enjoy music?",
      "과거에 사람들이 음악을 듣던 방식과 오늘날 음악을 듣는 방식을 비교해 보세요. 기술 발전이 음악 감상 방식을 어떻게 바꾸었나요?",
      "카세트테이프·CD 플레이어·MP3 파일 일일이 다운받던 시절에서 스마트폰 스트리밍 앱과 블루투스 이어폰으로 수천만 곡을 즉시 듣는 변화를 대조하세요."
    ),
    q(
      "sur_music_s3_1",
      "music",
      "slot3",
      "Tell me about a memorable experience when you listened to live music in person, such as at a concert, festival, or club. What was it like? Give me all the details.",
      "콘서트, 페스티벌 등 현장에서 라이브로 음악을 들었던 기억에 남는 경험에 대해 모든 세부 사항을 말해주세요.",
      "공연장의 화려한 조명, 심장을 울리는 베이스 사운드, 수천 명의 관객이 한목소리로 후렴구를 따라 부르던 감동을 과거 시제로 풀어내세요."
    ),
    q(
      "sur_music_s3_2",
      "music",
      "slot3",
      "Is there a special song that brings back vivid memories whenever you hear it? Tell me the story behind that song and why it means so much to you.",
      "들을 때마다 생생한 추억을 떠올리게 하는 특별한 노래가 있나요? 그 노래에 얽힌 사연과 본인에게 왜 소중한지 말해주세요.",
      "해변 드라이브 여행 중 창문을 열고 들었던 노래나, 시험/취업 준비로 지쳤을 때 매일 밤 들으며 힘을 냈던 인생곡 사연을 감성적으로 들려주세요."
    ),
    q(
      "sur_music_s3_3",
      "music",
      "slot3",
      "Tell me about an unexpected situation related to listening to music, such as forgetting your earphones on a long commute or discovering an amazing song by chance.",
      "장거리 이동 중 이어폰을 두고 왔거나 우연히 인생곡을 발견했던 일 등 음악 감상과 관련된 뜻밖의 에피소드를 말해주세요.",
      "출근길 만원 지하철에서 무선 이어폰 배터리가 방전돼 적막 속에 갔던 일이나, 카페에서 흘러나온 노래가 너무 좋아 음악 검색 앱(Shazam)으로 찾아낸 일화가 좋습니다."
    ),

    // ==================== SURVEY 6: 공원 가기 (park) ====================
    q(
      "sur_park_s1_1",
      "park",
      "slot1",
      "You indicated in the survey that you enjoy going to parks. Which park do you like to go to? Where is it located, what does it look like, and who do you usually go with? Please describe your favorite park in detail.",
      "설문에서 공원에 가는 것을 좋아한다고 답하셨습니다. 주로 어느 공원에 가시나요? 어디에 있고 어떻게 생겼으며 누구와 함께 가는지 가장 좋아하는 공원을 자세히 묘사해 주세요.",
      "실제 에바 공원 묘사 100% 기출 원문입니다! 집 근처 공원이나 한강공원의 위치, 나무 산책로·자전거길·벤치 풍경, 혼자 또는 친구와 가는 이유를 차근차근 답하세요."
    ),
    q(
      "sur_park_s1_2",
      "park",
      "slot1",
      "Compare two different parks you have been to, such as a small neighborhood park and a large famous park in the city. How are they similar and different?",
      "동네의 작은 공원과 도심의 크고 유명한 공원처럼 가보셨던 서로 다른 공원 두 곳을 비교해 주세요. 어떤 점이 비슷하고 다른가요?",
      "오픽 단골 비교 기출! 슬리퍼 신고 밤마다 가볍게 걷기 좋은 집 앞 소공원 vs 돗자리 펴고 치맥 피크닉과 강변 뷰를 즐기는 대형 공원으로 선명히 대조하세요."
    ),
    q(
      "sur_park_s1_3",
      "park",
      "slot1",
      "Why do you like going to parks? Tell me what you like most about spending time at a park and how it makes you feel.",
      "공원에 가는 것을 왜 좋아하시나요? 공원에서 시간을 보낼 때 가장 좋은 점과 기분이 어떻게 달라지는지 말해주세요.",
      "실내에서 하루 종일 모니터만 보며 쌓인 답답함과 스트레스가 초록빛 나무와 선선한 바람을 쐬면 싹 날아간다는 힐링 포인트를 강조하세요."
    ),
    q(
      "sur_park_s2_1",
      "park",
      "slot2",
      "How often do you go to a park, and what do you usually do when you are there? Walk me through a typical visit to the park from start to finish.",
      "얼마나 자주 공원에 가며, 거기서 주로 무엇을 하시나요? 공원에 갈 때의 평범한 일과를 처음부터 끝까지 설명해 주세요.",
      "편한 복장과 운동화 착용 → 근처 카페에서 아이스 커피 테이크아웃 → 이어폰 끼고 산책로 한 바퀴 걷기 → 벤치에 앉아 노을 감상 후 귀가 순으로 구성하세요."
    ),
    q(
      "sur_park_s2_2",
      "park",
      "slot2",
      "Does what people do at the park change depending on the season? Describe how parks in your country look and how people use them across different seasons.",
      "계절에 따라 사람들이 공원에서 하는 활동이 달라지나요? 사계절에 따라 공원의 풍경과 이용 모습이 어떻게 변하는지 묘사해 주세요.",
      "봄 벚꽃·가을 단풍철 낮 나들이 인파, 무더운 여름밤 열대야를 피해 나온 야간 산책객, 추운 겨울 조용한 산책로 모습을 계절별로 그려주세요."
    ),
    q(
      "sur_park_s2_3",
      "park",
      "slot2",
      "How have public parks in your city changed compared to the past? Tell me about any improvements or new facilities you have noticed.",
      "과거와 비교해 살고 계신 도시의 공원들이 어떻게 변했나요? 눈에 띄는 개선 사항이나 새로운 시설들을 말해주세요.",
      "잘 정비된 우레탄 러닝 트랙, 무료 야외 운동기구, 반려견 놀이터, 밝아진 야간 가로등과 깨끗한 공중화장실 등 쾌적해진 변화를 짚어주세요."
    ),
    q(
      "sur_park_s3_1",
      "park",
      "slot3",
      "Tell me about a memorable experience you had at a park recently. Who were you with, what did you do there, and why is that day so memorable to you? Give me all the details.",
      "최근 공원에서 겪었던 기억에 남는 경험에 대해 말해주세요. 누구와 함께였고 무엇을 했으며 왜 그날이 그렇게 기억에 남는지 자세히 들려주세요.",
      "날씨 좋던 주말 친구들과 한강공원에 돗자리를 펴고 배달 음식과 음료를 먹으며 해 질 녘 노을과 밤 야경까지 만끽했던 피크닉 스토리가 최고입니다."
    ),
    q(
      "sur_park_s3_2",
      "park",
      "slot3",
      "Tell me about something unexpected that happened while you were visiting a park, such as sudden bad weather, getting lost, or seeing something unusual.",
      "갑작스러운 악천후, 길 잃음, 혹은 특이한 광경 등 공원에 갔다가 겪었던 예상치 못한 사건에 대해 말해주세요.",
      "맑던 하늘에서 갑자기 소나기가 쏟아져 돗자리와 음식을 급히 싸 들고 정자(pavilion) 밑으로 뛰어 들어가 빗소리를 들으며 웃었던 일화는 날씨·조깅에도 호환됩니다!"
    ),
    q(
      "sur_park_s3_3",
      "park",
      "slot3",
      "Have you ever visited a famous park in another city or foreign country during a trip? Describe what that park was like and what you did there.",
      "여행 중 다른 도시나 해외의 유명한 공원에 가본 적이 있나요? 그 공원은 어떤 모습이었고 거기서 무엇을 했는지 말해주세요.",
      "도심 한복판에 숲처럼 펼쳐진 대형 공원(센트럴파크, 나라공원, 제주 자연공원 등)의 이국적인 풍경과 현지인들의 여유로운 분위기를 묘사하세요."
    ),

    // ==================== SURVEY 7: 조깅 · 걷기 (jogging_walking) [NEW 국룰 서베이 필수] ====================
    q(
      "sur_jog_s1_1",
      "jogging_walking",
      "slot1",
      "You indicated in the survey that you go jogging or walking. Where do you usually go to walk or jog? Describe your favorite route and what the scenery looks like.",
      "설문에서 조깅이나 걷기를 한다고 답하셨습니다. 주로 어디로 걷거나 뛰러 가시나요? 가장 좋아하는 코스와 주변 풍경을 묘사해 주세요.",
      "공원 가기(Park) 스크립트와 100% 연동되는 국룰 효자 문항입니다! 집 근처 천변이나 공원 산책로, 가로수, 평탄한 트랙과 밤 조명을 그대로 묘사하세요."
    ),
    q(
      "sur_jog_s1_2",
      "jogging_walking",
      "slot1",
      "Why do you enjoy walking or jogging instead of playing other sports? Tell me about the benefits it brings to your physical and mental health.",
      "다른 스포츠 대신 걷기나 조깅을 즐기는 이유는 무엇인가요? 신체적·정신적 건강에 어떤 도움이 되는지 말해주세요.",
      "비싼 장비나 예약 없이 운동화 한 켤레만 있으면 언제든 나갈 수 있고, 유산소 체력 향상은 물론 복잡한 머릿속을 비우는 데 최고라고 답하세요."
    ),
    q(
      "sur_jog_s1_3",
      "jogging_walking",
      "slot1",
      "What items or gear do you usually wear and bring with you when you go jogging or walking? Describe them and explain why you need them.",
      "조깅이나 산책을 나갈 때 주로 어떤 복장과 물품을 챙기시나요? 그것들을 묘사하고 왜 필요한지 설명해 주세요.",
      "발목 충격을 흡수하는 쿠션 좋은 러닝화, 가벼운 기능성 운동복, 무선 이어폰, 그리고 심박수·걸음 수를 측정하는 스마트워치(또는 휴대폰 앱)를 소개하세요."
    ),
    q(
      "sur_jog_s2_1",
      "jogging_walking",
      "slot2",
      "How often do you go jogging or walking, and what time of day do you prefer? Walk me through everything you do before, during, and after your walk or run.",
      "얼마나 자주 조깅이나 걷기를 하시며, 하루 중 어느 시간대를 선호하시나요? 시작 전 준비부터 도중, 끝난 후까지 하는 행동을 순서대로 말해주세요.",
      "퇴근 후 선선한 저녁 시간 선호 → 가벼운 발목·무릎 스트레칭 → 신나는 플레이리스트 틀고 40분 걷기/달리기 → 귀가 후 시원한 물 한 잔과 샤워 순으로 전개하세요."
    ),
    q(
      "sur_jog_s2_2",
      "jogging_walking",
      "slot2",
      "When and how did you first start walking or jogging regularly? Have your habits or stamina changed since you first started?",
      "언제, 어떤 계기로 처음 규칙적인 걷기나 조깅을 시작하게 되었나요? 처음 시작했을 때와 비교해 습관이나 체력이 어떻게 달라졌나요?",
      "오래 앉아 일하다 보니 체력이 떨어져 하루 20분 걷기부터 시작했는데, 이제는 숨도 덜 차고 밤에 잠도 훨씬 깊게 자게 된 긍정적 변화를 말하세요."
    ),
    q(
      "sur_jog_s2_3",
      "jogging_walking",
      "slot2",
      "Nowadays, running crews and walking apps are very popular. How has the culture of jogging or walking in your country changed in recent years?",
      "요즘 러닝크루나 만보기·러닝 앱이 큰 인기를 끌고 있습니다. 최근 몇 년간 우리나라의 조깅·걷기 문화가 어떻게 변했나요?",
      "혼자 조용히 걷던 운동에서 도심 밤거리를 함께 뛰는 젊은 러닝크루 열풍, 스마트워치 기록 SNS 인증, 걸음 수 포인트 적립 앱 유행으로 확장해 보세요."
    ),
    q(
      "sur_jog_s3_1",
      "jogging_walking",
      "slot3",
      "Tell me about a memorable time when you went for a walk or jog in a really nice place, or when you felt proud of reaching a distance goal.",
      "아주 멋진 장소에서 산책·조깅을 했거나, 목표 거리를 완주해 뿌듯했던 기억에 남는 경험을 말해주세요.",
      "선선한 가을 저녁 강변이나 여행지 해안 산책로를 끝까지 걸으며 아름다운 노을을 봤던 기억, 혹은 처음으로 5km를 쉬지 않고 달렸던 성취감을 풀어내세요."
    ),
    q(
      "sur_jog_s3_2",
      "jogging_walking",
      "slot3",
      "Have you ever experienced an unexpected problem while out walking or jogging, such as sudden rain, twisting your ankle, or losing your way? What happened?",
      "갑작스러운 비, 발목 삐끗함, 길 잃음 등 산책이나 조깅 도중 겪었던 예상치 못한 돌발 상황에 대해 말해주세요.",
      "우산 없이 동네 멀리까지 걸어 나갔다가 갑자기 소나기를 만나 편의점 처마 밑으로 대피해 비가 그칠 때까지 기다렸던 현실 에피소드가 말하기 아주 편합니다."
    ),
    q(
      "sur_jog_s3_3",
      "jogging_walking",
      "slot3",
      "Tell me about an interesting sight you saw or someone you unexpectedly ran into while taking a walk in your neighborhood or park.",
      "동네나 공원을 산책하다가 목격한 흥미로운 광경이나 우연히 반가운 사람을 마주쳤던 경험을 말해주세요.",
      "저녁 산책 중 귀여운 강아지를 데리고 나온 동네 친구를 우연히 마주쳐 벤치에서 한참 수다를 떨고 같이 걸어 돌아온 따뜻한 일화를 활용하세요."
    ),

    // ==================== SURVEY 8: 해변 가기 · 캠핑 (beach_camping) [NEW 국룰 서베이] ====================
    q(
      "sur_beach_s1_1",
      "beach_camping",
      "slot1",
      "You indicated in the survey that you enjoy going to the beach or camping. Describe your favorite beach or campsite in detail. Where is it and what does the scenery look like?",
      "설문에서 해변에 가거나 캠핑을 즐긴다고 답하셨습니다. 가장 좋아하는 해변이나 캠핑장이 어디에 있고 풍경은 어떤지 자세히 묘사해 주세요.",
      "국내여행(제주 협재/강릉 경포대/부산 해운대) 스크립트를 그대로 쓸 수 있습니다! 에메랄드빛 맑은 바다, 고운 모래사장, 파도 소리와 해변 카페 거리를 그리세요."
    ),
    q(
      "sur_beach_s1_2",
      "beach_camping",
      "slot1",
      "What activities do you like to do when you are at the beach or out camping in nature? Explain why you enjoy spending outdoor time there.",
      "해변이나 자연 속 캠핑장에 가면 주로 어떤 활동을 즐기시나요? 왜 그곳에서 야외 시간을 보내는 것을 좋아하는지 설명해 주세요.",
      "격렬한 물놀이보다 바닷가 모래사장 맨발 산책, 오션뷰 카페에서 바다 멍(staring at the waves), 혹은 저녁 바비큐와 불멍의 힐링을 묘사하세요."
    ),
    q(
      "sur_beach_s1_3",
      "beach_camping",
      "slot1",
      "Compare visiting the beach in the summer with visiting the beach in another season like winter, or compare relaxing at a beach with camping in the mountains.",
      "여름 바다와 겨울 바다를 비교하거나, 해변에서 쉬는 것과 산으로 캠핑 가는 것을 비교해 차이점을 말해주세요.",
      "북적북적하고 활기찬 여름 해수욕장 vs 조용하고 낭만적인 파도 소리를 들을 수 있는 겨울 바다(또는 시원한 숲속 캠핑)의 분위기 차이를 대조하세요."
    ),
    q(
      "sur_beach_s2_1",
      "beach_camping",
      "slot2",
      "What do you usually pack and prepare before heading to the beach or going on a camping trip? Tell me about your preparation routine.",
      "해변이나 캠핑을 떠나기 전 주로 무엇을 챙기고 준비하시나요? 출발 전 준비 루틴을 자세히 말해주세요.",
      "날씨 예보 확인 → 선크림·선글라스·모자·돗자리(또는 캠핑 의자)·여벌 옷·블루투스 스피커와 시원한 음료 및 바비큐 식재료 챙기기 순으로 말하세요."
    ),
    q(
      "sur_beach_s2_2",
      "beach_camping",
      "slot2",
      "Nowadays, glamping, car camping, and beachside cafes are huge trends. How has the way people enjoy beaches or camping changed compared to the past?",
      "요즘 글램핑, 차박, 해변 카페 투어가 큰 인기입니다. 과거와 비교해 사람들이 해변이나 캠핑을 즐기는 방식이 어떻게 달라졌나요?",
      "무거운 텐트를 직접 치고 고생하던 캠핑에서 모든 시설이 갖춰진 감성 글램핑·차박으로, 해변도 수영 대신 서핑과 오션뷰 브런치 문화로 바뀐 점을 짚으세요."
    ),
    q(
      "sur_beach_s2_3",
      "beach_camping",
      "slot2",
      "How often do you go to the beach or go camping, and who do you usually go with? Describe how you typically spend the whole day there.",
      "얼마나 자주 해변이나 캠핑을 가며 주로 누구와 함께 가시나요? 도착해서부터 하루를 어떻게 보내는지 말해주세요.",
      "낮에는 바다 산책과 사진 촬영 → 해 질 무렵 붉은 노을 감상 → 저녁에는 신선한 해산물 회나 야외 바비큐를 구워 먹으며 담소 나누는 일과를 그리세요."
    ),
    q(
      "sur_beach_s3_1",
      "beach_camping",
      "slot3",
      "Tell me about the most memorable trip you ever took to a beach or a campsite. Where did you go, who were you with, and what made it unforgettable?",
      "지금까지 다녀온 해변이나 캠핑 중 가장 잊지 못할 경험에 대해 말해주세요. 어디에 누구와 갔고 무엇이 그날을 특별하게 만들었나요?",
      "맑은 밤하늘 아래 파도 소리(또는 모닥불 타는 소리)를 들으며 친구·가족과 진솔한 이야기를 나누고 스트레스가 싹 풀렸던 밤 풍경을 묘사하세요."
    ),
    q(
      "sur_beach_s3_2",
      "beach_camping",
      "slot3",
      "Have you ever had an unexpected problem at the beach or while camping, such as strong wind, rain, sunburn, or forgetting important gear? Tell me what happened.",
      "강풍, 비, 햇볕 화상, 중요 준비물 누락 등 해변이나 캠핑장에서 겪었던 예상치 못한 돌발 상황과 대처 과정을 말해주세요.",
      "선크림을 깜빡해 어깨가 빨갛게 익었거나, 바닷바람이 너무 세서 파라솔/텐트가 날아갈 뻔해 근처 실내 맛집 먹방으로 전환했던 에피소드가 생생합니다."
    ),
    q(
      "sur_beach_s3_3",
      "beach_camping",
      "slot3",
      "Tell me about a breathtaking beach or natural outdoor spot you visited for the very first time and how you reacted when you saw it.",
      "처음 방문했을 때 풍경이 너무 아름다워 감탄했던 해변이나 자연 명소에 대한 기억을 말해주세요.",
      "제주도나 해외 휴양지 바다를 처음 마주했을 때 물빛이 너무 투명해서 친구와 동시에 탄성을 지르며 사진을 수십 장 찍었던 순간을 살려보세요."
    ),

    // ==================== SURVEY 9: 카페 · 커피전문점 (cafe) ====================
    q(
      "sur_cafe_s1_1",
      "cafe",
      "slot1",
      "You indicated in the survey that you go to cafes or coffee shops. Tell me about your favorite cafe. Where is it located, what does it look like, and why do you like going there?",
      "설문에서 카페나 커피전문점에 간다고 답하셨습니다. 가장 좋아하는 카페는 어디에 있고 어떻게 생겼으며, 왜 그곳을 좋아하는지 자세히 말해주세요.",
      "집이나 역 근처 위치, 따뜻한 우드톤 조명, 고소한 원두 향기, 잔잔한 배경음악과 콘센트가 넉넉한 편안한 좌석을 오감으로 묘사하세요."
    ),
    q(
      "sur_cafe_s1_2",
      "cafe",
      "slot1",
      "What kinds of drinks or bakery items do you usually order when you visit a coffee shop? Describe your favorite menu items and why you always choose them.",
      "커피전문점에 가면 주로 어떤 음료나 베이커리 메뉴를 주문하시나요? 가장 좋아하는 메뉴를 묘사하고 왜 늘 그것을 고르는지 말해주세요.",
      "사계절 내내 마시는 아이스 아메리카노(깔끔하고 잠이 확 깨는 맛)와 달콤한 치즈케이크·소금빵 조합을 소개하면 자연스럽고 분량도 잘 나옵니다."
    ),
    q(
      "sur_cafe_s1_3",
      "cafe",
      "slot1",
      "Compare two different types of coffee shops you go to, such as a big franchise coffee chain and a small independent local cafe. How are they different?",
      "대형 프랜차이즈 커피전문점과 아담한 개인 로컬 카페처럼 방문하시는 서로 다른 유형의 카페 두 곳을 비교해 차이점을 말해주세요.",
      "넓은 좌석·모바일 앱 주문·일정한 맛으로 공부/작업하기 좋은 프랜차이즈 vs 개성 있는 인테리어와 시그니처 디저트로 사진 찍고 수다 떨기 좋은 개인 카페를 대조하세요."
    ),
    q(
      "sur_cafe_s2_1",
      "cafe",
      "slot2",
      "How often do you go to coffee shops, who do you usually go with, and what do you normally do while spending time there?",
      "얼마나 자주 카페에 가고 주로 누구와 가며, 카페에 머무는 동안 보통 무엇을 하시나요?",
      "평일/주말 혼자 갈 때(노트북 작업, 영어 공부, 독서)와 친구들과 만날 때(식사 후 2차로 디저트 먹으며 근황 토크) 두 상황으로 나누어 설명하세요."
    ),
    q(
      "sur_cafe_s2_2",
      "cafe",
      "slot2",
      "Coffee shops are on almost every street corner nowadays. How have coffee shops and coffee culture in your country changed compared to the past?",
      "요즘은 거의 모든 거리마다 카페가 있습니다. 과거와 비교해 우리나라의 카페 모습과 커피 문화가 어떻게 달라졌나요?",
      "예전 다방·인스턴트 믹스커피에서 스페셜티 원두와 테이크아웃 저가 커피로의 분화, 키오스크·사이렌오더 주문, 카페에서 공부하는 '카공' 문화를 설명하세요."
    ),
    q(
      "sur_cafe_s2_3",
      "cafe",
      "slot2",
      "When did you first start going to cafes regularly, and has the kind of drinks you order changed over time?",
      "언제부터 카페에 자주 다니기 시작하셨나요? 시간이 지나면서 주로 주문하는 음료 취향도 바뀌었는지 말해주세요.",
      "대학생/사회초년생 때는 쓴맛이 싫어 휘핑크림 올린 달달한 모카만 마셨지만, 직장인이 된 지금은 매일 깔끔한 아메리카노를 찾게 된 변화 스토리가 공감도 최고입니다."
    ),
    q(
      "sur_cafe_s3_1",
      "cafe",
      "slot3",
      "Tell me about the most recent time you went to a coffee shop. When did you go, who were you with, and what did you talk about or do there?",
      "가장 최근에 카페에 갔던 경험을 말해주세요. 언제 누구와 갔고, 그곳에서 어떤 이야기를 나누거나 무엇을 했나요?",
      "지난 주말 오후 친한 친구와 동네 신상 카페에 가서 아이스 라떼와 케이크를 시켜놓고 요즘 일상과 여행 계획을 이야기하며 힐링한 하루를 그리세요."
    ),
    q(
      "sur_cafe_s3_2",
      "cafe",
      "slot3",
      "Tell me about a memorable or unexpected incident that happened at a cafe, such as spilling a drink, getting the wrong order, or having trouble finding a seat.",
      "음료를 쏟았거나, 주문이 잘못 나왔거나, 자리가 없어 애먹었던 일 등 카페에서 겪었던 기억에 남는 해프닝을 말해주세요.",
      "실수로 커피를 테이블에 쏟았는데 직원분이 짜증 한 번 안 내고 냅킨으로 함께 닦아주며 새 음료까지 다시 만들어 줘서 감동하고 단골이 된 에피소드가 만점짜리입니다."
    ),
    q(
      "sur_cafe_s3_3",
      "cafe",
      "slot3",
      "Tell me about a really special or unique cafe you visited, perhaps during a trip or in a trendy neighborhood. What made it stand out from ordinary cafes?",
      "여행지나 핫한 동네에서 방문했던 아주 특별하거나 독특한 카페에 대해 말해주세요. 일반 카페들과 무엇이 달랐나요?",
      "바다가 통창으로 한눈에 보이는 대형 베이커리 카페나 고즈넉한 한옥 개조 카페를 방문해 분위기에 압도되었던 경험을 생생히 묘사하세요."
    ),

    // ==================== SURVEY 10: 쇼핑하기 (shopping) ====================
    q(
      "sur_shop_s1_1",
      "shopping",
      "slot1",
      "You indicated in the survey that you enjoy shopping. Tell me about your favorite place to shop, whether it is a shopping mall, department store, or online store. What does it offer, and why do you like shopping there?",
      "설문에서 쇼핑을 즐긴다고 답하셨습니다. 쇼핑몰, 백화점, 온라인 스토어 중 가장 즐겨 찾는 쇼핑 장소를 소개하고, 무엇을 팔며 왜 좋아하는지 말해주세요.",
      "대형 복합쇼핑몰(옷·맛집·영화관이 한 건물에 있어 날씨 무관하게 쾌적함)이나 새벽배송·무료반품이 되는 단골 온라인 쇼핑몰을 자세히 묘사하세요."
    ),
    q(
      "sur_shop_s1_2",
      "shopping",
      "slot1",
      "People shop in different ways nowadays, such as visiting offline stores in person or shopping online. Compare shopping at offline stores with shopping online, and tell me which one you prefer and why.",
      "오늘날 사람들은 오프라인 매장에 직접 가거나 온라인으로 주문하는 등 다양한 방식으로 쇼핑합니다. 오프라인 쇼핑과 온라인 쇼핑을 비교하고 어느 쪽을 왜 더 선호하는지 말해주세요.",
      "기존 녹음 문항과 완벽 호환되는 실전 비교 기출입니다! 직접 입어보고 바로 가져오는 오프라인 장점 vs 가격 비교·리뷰 확인·문 앞 배송이 편한 온라인 장점을 대조하세요."
    ),
    q(
      "sur_shop_s1_3",
      "shopping",
      "slot1",
      "What kinds of items do you usually enjoy shopping for the most? Tell me what factors you consider most important when deciding whether to buy something.",
      "주로 어떤 종류의 물건을 쇼핑하는 것을 가장 좋아하시나요? 물건을 살지 말지 결정할 때 가장 중요하게 보는 기준은 무엇인가요?",
      "계절 옷·신발이나 실용적인 전자기기/생필품을 꼽고, 충동구매 대신 디자인·가성비·실제 구매자 후기 3가지를 꼼꼼히 본다고 답하세요."
    ),
    q(
      "sur_shop_s2_1",
      "shopping",
      "slot2",
      "How often do you go shopping, and who do you usually shop with? Walk me through your typical shopping routine from searching for an item to paying for it.",
      "얼마나 자주 쇼핑을 하고 주로 누구와 함께 하시나요? 물건을 고르는 순간부터 결제하기까지의 평소 쇼핑 과정을 순서대로 말해주세요.",
      "장바구니 담아두기 → 포토 리뷰와 최저가 쿠폰 비교 → 간편결제(페이)로 3초 결제(오프라인일 땐 매장 둘러보기 → 피팅룸 착용 → 결제) 순으로 설명하세요."
    ),
    q(
      "sur_shop_s2_2",
      "shopping",
      "slot2",
      "How have people's shopping habits in your country changed compared to ten years ago? Tell me about the major changes between shopping in the past and today.",
      "10년 전과 비교해 우리나라 사람들의 쇼핑 습관이 어떻게 달라졌나요? 과거와 오늘날 쇼핑 방식의 주요 변화들을 말해주세요.",
      "주말마다 대형마트 카트를 밀던 풍경에서 스마트폰 터치 몇 번으로 밤에 주문해 다음 날 아침 문 앞에서 받는 로켓/새벽배송과 모바일 페이로의 변화를 구체적 예시와 함께 들려주세요."
    ),
    q(
      "sur_shop_s2_3",
      "shopping",
      "slot2",
      "Compare going shopping alone with going shopping with friends or family. When do you prefer shopping by yourself, and when is it better to go with others?",
      "혼자 쇼핑할 때와 친구나 가족과 함께 쇼핑할 때를 비교해 보세요. 언제 혼자가 편하고 언제 같이 가는 것이 더 좋은가요?",
      "눈치 안 보고 내 속도로 필요한 것만 빨리 살 땐 혼자, 비싼 아우터를 사거나 주말 아울렛 나들이 겸 객관적인 핏 평가를 받고 싶을 땐 친구와 간다고 대조하세요."
    ),
    q(
      "sur_shop_s3_1",
      "shopping",
      "slot3",
      "Tell me about a memorable shopping experience or the best purchase you have made recently. Where did you buy it, what did you get, and why were you so happy with it?",
      "기억에 남는 쇼핑 경험이나 최근 가장 만족스러웠던 구매에 대해 말해주세요. 어디서 무엇을 샀고 왜 그렇게 마음에 들었나요?",
      "큰맘 먹고 장만한 노이즈 캔슬링 이어폰, 커피머신, 혹은 발 편한 운동화를 예로 들어 고민했던 과정과 삶의 질이 수직 상승한 만족감을 풀어내세요."
    ),
    q(
      "sur_shop_s3_2",
      "shopping",
      "slot3",
      "Have you ever had a problem with something you bought, such as getting the wrong size, receiving a defective item, or losing a receipt? How did you resolve the issue?",
      "사이즈가 안 맞거나, 불량품을 받았거나, 영수증을 분실하는 등 구매한 물건에 문제가 생겼던 적이 있나요? 어떻게 해결했는지 자세히 말해주세요.",
      "롤플레이 13번과도 직결되는 필수 스토리! 온라인으로 산 옷 사이즈 실패나 전자기기 불량을 앱 교환 신청(또는 매장 카드 내역 조회)으로 깔끔히 교환한 경험을 말하세요."
    ),
    q(
      "sur_shop_s3_3",
      "shopping",
      "slot3",
      "Tell me about a time when you went shopping during a big sale event and the store or website was extremely crowded, or the item you wanted was sold out. What happened?",
      "대형 세일 기간에 쇼핑을 하러 갔다가 매장이나 사이트에 사람이 너무 몰렸거나 원하는 상품이 품절되었던 경험을 말해주세요.",
      "연말 블랙프라이데이나 아울렛 정기 세일 때 엄청난 인파와 긴 계산 줄에 지쳤거나 내 사이즈만 딱 품절돼 다른 지점 재고/온라인 주문으로 구했던 일화를 살려보세요."
    ),

    // ==================== SURVEY 11: 국내 여행 (domestic_travel) ====================
    q(
      "sur_dom_s1_1",
      "domestic_travel",
      "slot1",
      "You indicated in the survey that you take domestic trips. Tell me about a famous or favorite place people like to visit in your country. Where is it, what can you see there, and why do you like it?",
      "설문에서 국내 여행을 다닌다고 답하셨습니다. 국내에서 사람들이 즐겨 찾거나 본인이 가장 좋아하는 여행지를 한 곳 소개해 주세요. 어디에 있고 무엇을 볼 수 있으며 왜 좋아하시나요?",
      "제주도, 부산, 강릉 중 한 곳을 골라 탁 트인 에메랄드 바다, 신선한 해산물 로컬 맛집, 해안 드라이브 코스와 오션뷰 카페의 매력을 그려주세요."
    ),
    q(
      "sur_dom_s1_2",
      "domestic_travel",
      "slot1",
      "Compare two different domestic travel destinations you have visited, such as a coastal city and a mountain area or historic town. How are they different?",
      "해안 도시와 산간 지역 또는 전통 역사 도시처럼 방문해 본 서로 다른 국내 여행지 두 곳을 비교해 주세요. 어떤 차이가 있나요?",
      "활기찬 해변·야경·해산물 먹거리가 풍부한 부산/강릉 vs 고즈넉한 한옥과 역사 유적지 중심인 경주/전주의 분위기 차이를 대조하면 아주 깔끔합니다."
    ),
    q(
      "sur_dom_s1_3",
      "domestic_travel",
      "slot1",
      "Why do you enjoy traveling domestically within your country? Tell me what makes domestic trips convenient or enjoyable compared to traveling abroad.",
      "국내 여행을 즐기는 이유는 무엇인가요? 해외여행과 비교했을 때 국내 여행만의 편리하거나 즐거운 점들을 말해주세요.",
      "비싼 항공권·환전·언어 장벽 부담 없이 KTX나 자가용으로 2~3시간이면 도착해 주말 1박 2일로도 부담 없이 재충전할 수 있다는 장점을 강조하세요."
    ),
    q(
      "sur_dom_s2_1",
      "domestic_travel",
      "slot2",
      "What do you usually do to prepare before going on a domestic trip? Tell me everything you plan, book, and pack in your bag before leaving.",
      "국내 여행을 떠나기 전 주로 어떤 준비를 하시나요? 출발 전 계획하고 예약하는 것들과 가방에 챙기는 물품들을 자세히 말해주세요.",
      "KTX/기차표와 숙소 앱 예약 → 지도 앱에 현지인 맛집·카페 저장 → 충전기·보조배터리·세면도구·편한 신발과 여벌 옷 패킹 순으로 설명하세요."
    ),
    q(
      "sur_dom_s2_2",
      "domestic_travel",
      "slot2",
      "How has the way people travel within your country changed compared to the past? Tell me about recent domestic travel trends.",
      "과거와 비교해 우리나라 사람들이 국내 여행을 즐기는 방식이 어떻게 변했나요? 최근의 국내 여행 트렌드를 말해주세요.",
      "유명 관광지 단체 사진만 찍고 오던 바쁜 일정에서 감성 숙소·호캉스·로컬 골목 빵집/맛집 투어 중심의 여유로운 힐링 여행으로 바뀐 흐름을 짚으세요."
    ),
    q(
      "sur_dom_s2_3",
      "domestic_travel",
      "slot2",
      "When you travel to other cities in your country, what kinds of transportation do you usually take? Compare traveling by car with taking a train or bus.",
      "국내 다른 도시로 여행 갈 때 주로 어떤 교통수단을 이용하시나요? 자동차로 가는 것과 기차나 버스를 타는 것을 비교해 주세요.",
      "교통체증 걱정 없이 정확하고 빠르게 가는 고속열차(KTX) vs 무거운 짐을 싣고 현지 해안도로 구석구석을 자유롭게 누비는 자동차의 장단점을 비교하세요."
    ),
    q(
      "sur_dom_s3_1",
      "domestic_travel",
      "slot3",
      "Tell me about a memorable domestic trip you took recently. Where did you go, who did you go with, and what did you do there? Why was it so special to you?",
      "최근에 다녀온 기억에 남는 국내 여행에 대해 말해주세요. 어디에 누구와 갔고 거기서 무엇을 했으며, 왜 본인에게 특별했나요?",
      "동행과 목적지 → 바다 산책 및 야경 감상 → 현지에서 먹은 잊지 못할 음식 → 일상의 피로가 풀렸던 소감 순으로 과거 시제 스토리텔링을 펼치세요."
    ),
    q(
      "sur_dom_s3_2",
      "domestic_travel",
      "slot3",
      "Sometimes things don't go as planned when traveling. Tell me about an unexpected problem you faced during a domestic trip, such as bad weather, heavy traffic, or a reservation mistake.",
      "여행을 하다 보면 계획대로 안 될 때가 있습니다. 악천후, 극심한 교통체증, 예약 실수 등 국내 여행 중 겪었던 돌발 상황과 대처 과정을 말해주세요.",
      "바다를 보러 갔는데 종일 폭우가 쏟아져 야외 코스를 접고 통창 오션뷰 카페와 실내 수산시장 먹방으로 바꿨더니 오히려 더 기억에 남았다는 반전 스토리가 유용합니다."
    ),
    q(
      "sur_dom_s3_3",
      "domestic_travel",
      "slot3",
      "Have you ever gone on an unplanned, spontaneous trip within your country? Tell me why you suddenly decided to leave and how the trip turned out.",
      "사전 계획 없이 즉흥적으로 국내 여행을 떠났던 적이 있나요? 왜 갑자기 떠나게 되었고 여행 결과는 어땠는지 말해주세요.",
      "바쁜 한 주를 보낸 뒤 금요일 밤 갑자기 바다가 보고 싶어 기차표를 끊어 당일치기로 겨울 바다를 보고 맛있는 회만 먹고 돌아온 에피소드를 생생히 들려주세요."
    ),

    // ==================== SURVEY 12: 해외 여행 (overseas_travel) ====================
    q(
      "sur_ovr_s1_1",
      "overseas_travel",
      "slot1",
      "You indicated in the survey that you take overseas trips. If you could visit any foreign country or city next, where would you like to go and why?",
      "설문에서 해외 여행을 다닌다고 답하셨습니다. 다음에 해외 국가나 도시 한 곳을 갈 수 있다면 어디에 가고 싶고 그 이유는 무엇인가요?",
      "가깝고 미식·쇼핑이 뛰어난 일본(도쿄/오사카), 에메랄드 휴양지 동남아, 혹은 고풍스러운 건축물의 유럽 중 한 곳을 골라 하고 싶은 활동을 묘사하세요."
    ),
    q(
      "sur_ovr_s1_2",
      "overseas_travel",
      "slot1",
      "What do you enjoy doing the most when you travel to another country? Describe the activities that make international travel exciting for you.",
      "다른 나라로 여행을 갔을 때 가장 즐겨 하는 활동은 무엇인가요? 해외 여행을 설레게 만드는 요소들을 설명해 주세요.",
      "유명 랜드마크 구경뿐 아니라 현지 야시장·로컬 식당 음식 맛보기, 그리고 현지 편의점·슈퍼마켓에서 이색 간식 구경하는 소소한 즐거움을 말해보세요."
    ),
    q(
      "sur_ovr_s1_3",
      "overseas_travel",
      "slot1",
      "Compare two foreign countries or cities you have visited or want to visit, or compare traveling independently on your own with joining a guided package tour.",
      "방문해 본 해외 두 곳을 비교하거나, 스스로 일정을 짜는 자유여행과 가이드가 인솔하는 패키지여행을 비교해 장단점을 말해주세요.",
      "원하는 골목과 카페에 마음껏 머무는 자유여행 선호 + 부모님을 모시고 갈 땐 이동과 안전이 보장되는 패키지여행도 좋다는 양면 비교로 답변을 풍성하게 만드세요."
    ),
    q(
      "sur_ovr_s2_1",
      "overseas_travel",
      "slot2",
      "There are many things to prepare before traveling abroad. Tell me step by step what you usually do from booking your flight to boarding the plane.",
      "해외 여행을 가기 전에는 준비할 것이 많습니다. 항공권을 예매할 때부터 비행기에 탑승하기까지 평소 준비 과정을 순서대로 말해주세요.",
      "여권 만료일 확인 → 항공권·호텔 예약 → 트래블카드 환전 및 eSIM/로밍 신청 → 멀티 어댑터·상비약 챙겨 공항 3시간 전 도착하기 순으로 말하세요."
    ),
    q(
      "sur_ovr_s2_2",
      "overseas_travel",
      "slot2",
      "How has traveling overseas changed compared to the past? Think about how technology, smartphones, or airport systems have made international trips different.",
      "과거와 비교해 해외 여행 방식이 어떻게 달라졌나요? 기술, 스마트폰, 공항 수속 시스템 등이 해외 여행을 어떻게 바꾸었는지 말해주세요.",
      "두꺼운 종이 가이드북과 현금 환전 봉투 대신 구글맵·AI 실시간 통번역 앱·eSIM·자동출입국심사·트래블월렛 카드로 누구나 쉽게 떠나게 된 변화를 짚으세요."
    ),
    q(
      "sur_ovr_s2_3",
      "overseas_travel",
      "slot2",
      "What do you usually do while waiting at the airport and during a flight? Walk me through how you spend your time at the airport and on the airplane.",
      "공항에서 대기하는 동안과 비행기 안에서 주로 무엇을 하시나요? 공항과 기내에서 시간을 보내는 루틴을 설명해 주세요.",
      "체크인 및 수하물 위탁 → 면세점 구경 및 커피·식사 → 탑승 후 미리 다운받은 넷플릭스 영화 시청, 기내식 먹기, 목베개 끼고 눈 붙이기 순으로 그리세요."
    ),
    q(
      "sur_ovr_s3_1",
      "overseas_travel",
      "slot3",
      "Tell me about the very first overseas trip you ever took, or the most unforgettable trip abroad in your life. Where did you go, and why left it such a strong impression?",
      "생애 첫 해외 여행이나 가장 잊지 못할 해외 여행에 대해 말해주세요. 어디로 갔고 왜 그렇게 강렬한 인상을 남겼나요?",
      "비행기에서 내렸을 때 느껴지던 낯선 공기와 외국어 간판의 설렘, 현지에서 처음 맛본 음식의 충격적 맛있음을 감각적으로 스토리텔링하세요."
    ),
    q(
      "sur_ovr_s3_2",
      "overseas_travel",
      "slot3",
      "Tell me about a difficult or unexpected situation you experienced while traveling in a foreign country, such as a language barrier, getting lost, or losing something. How did you handle it?",
      "언어 장벽, 길 잃음, 물건 분실 등 해외 여행 도중 겪었던 당황스럽거나 예상치 못한 문제와 해결 과정을 자세히 말해주세요.",
      "지하철 노선이 복잡해 반대 방향 열차를 탔거나 현지어로만 된 식당 메뉴판 앞에서 당황했지만 번역 앱 카메라 기능과 친절한 직원의 도움으로 해결한 일화가 좋습니다."
    ),
    q(
      "sur_ovr_s3_3",
      "overseas_travel",
      "slot3",
      "Tell me about a memorable person you met or a cultural difference that surprised you while traveling overseas.",
      "해외 여행 중 만났던 기억에 남는 사람이나, 직접 경험하고 놀랐던 문화적 차이에 대해 말해주세요.",
      "길을 헤매고 있을 때 자기 갈 길을 멈추고 목적지까지 직접 데려다준 친절한 현지인 덕분에 그 나라 전체에 따뜻한 인상을 갖게 된 이야기를 풀어보세요."
    ),

    // ==================== SURVEY 13: 집에서 보내는 휴가 (staycation) ====================
    q(
      "sur_stay_s1_1",
      "staycation",
      "slot1",
      "You indicated in the survey that you spend your vacations at home. Why do you like spending your vacation at home instead of going away on a trip?",
      "설문에서 집에서 휴가를 보낸다고 답하셨습니다. 멀리 여행을 떠나는 대신 집에서 휴가를 보내는 것을 왜 좋아하시는지 설명해 주세요.",
      "성수기 비싼 숙박비·공항 인파·짐 싸는 스트레스 없이 가장 편안한 내 방에서 돈도 아끼고 에너지를 100% 재충전할 수 있다는 현실적 이유를 들어보세요."
    ),
    q(
      "sur_stay_s1_2",
      "staycation",
      "slot1",
      "Describe what an ideal vacation day at home looks like for you. What kinds of things make staying home feel like a real break?",
      "집에서 보내는 이상적인 휴가 하루는 어떤 모습인지 묘사해 주세요. 어떤 요소들이 집콕 휴식을 진짜 휴가처럼 느껴지게 하나요?",
      "알람 없는 늦잠, 시원한 에어컨(또는 따뜻한 전기장판), 푹신한 소파에서 평소 못 봤던 드라마 시리즈 정주행과 맛있는 배달 음식 조합을 생생히 그리세요."
    ),
    q(
      "sur_stay_s1_3",
      "staycation",
      "slot1",
      "Compare going away on a busy trip during a vacation with taking a relaxing staycation at home. What are the pros and cons of each?",
      "휴가 때 바쁘게 여행을 떠나는 것과 집에서 여유롭게 쉬는 홈캉스를 비교해 각각의 장단점을 말해주세요.",
      "새로운 풍경과 추억을 남기지만 다녀오면 오히려 몸이 피곤한 여행 vs 특별하진 않아도 비용이 거의 안 들고 체력이 완벽히 회복되는 집콕 휴가를 대조하세요."
    ),
    q(
      "sur_stay_s2_1",
      "staycation",
      "slot2",
      "When you have several days off and stay at home, what do you usually do from morning until night? Describe your typical staycation routine.",
      "며칠간 휴가를 내어 집에 머물 때 아침부터 밤까지 주로 무엇을 하시나요? 전형적인 집콕 휴가 일과를 말해주세요.",
      "오전(정오까지 늦잠 후 브런치와 커피) → 오후(밀린 방 청소·독서·낮잠이나 가벼운 동네 산책) → 밤(조명 낮추고 치킨/맥주와 영화 감상) 순서로 구성하세요."
    ),
    q(
      "sur_stay_s2_2",
      "staycation",
      "slot2",
      "How has the way people spend vacations at home changed compared to the past? Think about home entertainment, food delivery, or lifestyle changes.",
      "과거와 비교해 사람들이 집에서 휴가를 보내는 모습이 어떻게 달라졌나요? 홈 엔터테인먼트나 배달 서비스, 라이프스타일 변화를 떠올려 말해주세요.",
      "예전엔 집에 있으면 할 게 없어 심심했지만, 요즘은 대형 스마트TV·OTT·초고속 배달앱·홈카페 머신 덕분에 집이 영화관이자 카페가 된 변화를 설명하세요."
    ),
    q(
      "sur_stay_s2_3",
      "staycation",
      "slot2",
      "Do you do anything to prepare before starting a vacation at home? Tell me what you clean, buy, or plan ahead of your days off.",
      "집에서 휴가를 시작하기 전에 미리 준비하는 것들이 있나요? 쉬는 날 앞두고 청소하거나 사두거나 계획하는 것들을 말해주세요.",
      "휴가 전날 침구 세탁과 청소를 미리 끝내두고, 마트·새벽배송으로 좋아하는 과일·간식·음료를 냉장고에 가득 채운 뒤 볼 영화 목록을 찜해둔다고 답하세요."
    ),
    q(
      "sur_stay_s3_1",
      "staycation",
      "slot3",
      "Tell me about the most memorable or relaxing vacation you spent at home recently. When was it, what did you do, and how did you feel afterward?",
      "최근 집에서 보냈던 가장 기억에 남거나 편안했던 휴가 경험을 말해주세요. 언제였고 무엇을 했으며 쉬고 난 뒤 기분은 어땠나요?",
      "고되었던 업무/시험 기간 직후 사흘 동안 휴대폰 알림을 꺼두고 아무 약속도 잡지 않은 채 먹고 자고 영화만 보며 완전히 살아났던 경험을 들려주세요."
    ),
    q(
      "sur_stay_s3_2",
      "staycation",
      "slot3",
      "Tell me about a time when you had planned to go somewhere for a vacation, but your plans fell through so you ended up staying at home instead. What happened?",
      "원래 휴가 때 어딘가 가기로 계획했다가 사정이 생겨 취소하고 집에서 보내게 되었던 경험을 말해주세요. 무슨 일이 있었나요?",
      "실제 오픽 초빈출 문항! 태풍·폭우 예보나 동행의 갑작스러운 감기/일정 때문에 취소하고 집에서 배달 맛집 파티를 열었는데 오히려 전화위복이었다고 풀어보세요."
    ),
    q(
      "sur_stay_s3_3",
      "staycation",
      "slot3",
      "Have you ever had something unexpected interrupt your quiet vacation at home, like loud construction noise next door or a sudden call, or regretted sleeping the whole break away?",
      "옆집 공사 소음이나 갑작스러운 연락으로 집콕 휴식을 방해받았거나, 연휴 내내 잠만 자다 허무하게 보내 아쉬웠던 경험이 있나요?",
      "푹 쉬려고 휴가를 냈는데 윗집 인테리어 공사 드릴 소리가 아침부터 울려 결국 근처 만화카페/커피숍으로 피신했던 현실 에피소드가 생동감 넘칩니다."
    ),

    // ==================== SURVEY 14: 헬스 · 운동 (fitness) ====================
    q(
      "sur_fit_s1_1",
      "fitness",
      "slot1",
      "You indicated in the survey that you go to a fitness club or work out. Please describe the gym where you exercise. Where is it, and what kinds of equipment and facilities does it have?",
      "설문에서 헬스장에 다니거나 운동을 한다고 답하셨습니다. 운동하시는 헬스장이 어디에 있고 어떤 기구와 시설들을 갖추고 있는지 자세히 묘사해 주세요.",
      "집 근처 도보 거리, 창가에 줄지어진 러닝머신(유산소 존), 덤벨과 바벨이 있는 프리웨이트 존, 스트레칭 매트와 깨끗한 샤워실을 순서대로 묘사하세요."
    ),
    q(
      "sur_fit_s1_2",
      "fitness",
      "slot1",
      "What kinds of exercises do you mainly do at the gym, and why do you enjoy working out? Tell me how exercising helps you in daily life.",
      "헬스장에서 주로 어떤 운동을 하시며 왜 운동을 즐기시나요? 운동이 일상생활에 어떤 도움을 주는지 말해주세요.",
      "유산소 러닝과 기본 근력 운동을 병행한다고 말하고, 거북목·어깨 결림 완화와 퇴근 후 잡생각 제거·숙면에 큰 도움이 된다고 설명하세요."
    ),
    q(
      "sur_fit_s1_3",
      "fitness",
      "slot1",
      "Compare working out indoors at a fitness center with exercising outdoors at a park. What are the good points and bad points of each?",
      "실내 피트니스 센터에서 운동하는 것과 야외 공원에서 운동하는 것을 비교해 각각의 장단점을 말해주세요.",
      "비·폭염·미세먼지 걱정 없이 다양한 웨이트 기구를 쓸 수 있는 실내 헬스장 vs 답답하지 않고 상쾌한 자연 바람을 맞으며 무료로 뛰는 야외 운동을 대조하세요."
    ),
    q(
      "sur_fit_s2_1",
      "fitness",
      "slot2",
      "How often do you go to the gym? Walk me through your entire workout routine from the moment you walk into the gym until you go home.",
      "얼마나 자주 헬스장에 가시나요? 헬스장에 들어서는 순간부터 운동을 마치고 집에 갈 때까지의 전 과정을 순서대로 설명해 주세요.",
      "운동복 환복 및 무선 이어폰 착용 → 10분 스트레칭·가벼운 워밍업 → 30분 웨이트 기구 운동 → 20분 러닝머신 마무리 → 샤워 후 단백질 음료 마시기 순으로 말하세요."
    ),
    q(
      "sur_fit_s2_2",
      "fitness",
      "slot2",
      "When and why did you first start going to a gym or working out regularly? How have your workout habits or physical condition changed since then?",
      "언제, 어떤 계기로 처음 헬스장에 다니거나 규칙적인 운동을 시작하셨나요? 그때 이후 운동 습관이나 몸 상태가 어떻게 달라졌나요?",
      "예전엔 조금만 걸어도 피곤하고 자세가 안 좋아 억지로 등록했지만, 꾸준히 다닌 뒤로 체력이 눈에 띄게 좋아지고 스트레스 해소 취미가 되었다고 답하세요."
    ),
    q(
      "sur_fit_s2_3",
      "fitness",
      "slot2",
      "People are very conscious of fitness nowadays. How have fitness centers or workout trends in your country changed over recent years?",
      "요즘 사람들은 운동과 자기 관리에 관심이 매우 높습니다. 최근 몇 년간 우리나라의 헬스장 모습이나 운동 트렌드가 어떻게 변했나요?",
      "지문 출입 24시간 무인 헬스장 확산, 1:1 PT·필라테스 대중화, 스마트워치 기록 및 운동 인증샷('오운완')과 고단백·저당 식단 열풍을 소개하세요."
    ),
    q(
      "sur_fit_s3_1",
      "fitness",
      "slot3",
      "Tell me about a memorable experience related to working out, such as achieving a personal fitness goal or noticing a big change in your health.",
      "개인 운동 목표를 달성했거나 건강에 큰 변화를 느꼈던 일 등 운동과 관련된 기억에 남는 경험을 말해주세요.",
      "세 달간 주 3회 빠짐없이 나간 끝에 처음엔 들지도 못하던 무게를 거뜬히 들고 주변에서 인상과 자세가 훨씬 좋아졌다는 칭찬을 들어 뿌듯했던 기억을 말하세요."
    ),
    q(
      "sur_fit_s3_2",
      "fitness",
      "slot3",
      "Have you ever hurt yourself slightly, suffered from terrible muscle soreness, or had an unexpected problem while exercising at the gym? Tell me what happened.",
      "가벼운 부상을 입었거나, 극심한 근육통에 시달렸거나, 헬스장에서 예상치 못한 문제를 겪었던 적이 있나요? 무슨 일이 있었는지 말해주세요.",
      "욕심을 부려 오랜만에 하체 스쿼트를 무리하게 했다가 다음 날 다리가 후들거려 지하철 계단을 난간 잡고 겨우 내려갔던 유쾌한 에피소드가 최고입니다."
    ),
    q(
      "sur_fit_s3_3",
      "fitness",
      "slot3",
      "Tell me about a time when you signed up for a gym membership or exercise program, but something kept you from going as planned.",
      "헬스장 회원권이나 운동 프로그램을 등록했다가 예상치 못한 일 때문에 계획대로 다니지 못했던 경험을 말해주세요.",
      "새해 결심으로 6개월권을 끊었는데 갑작스러운 야근 시즌과 몸살이 겹쳐 한 달을 날릴 뻔했다가 일시정지(홀딩) 후 주말 아침 운동으로 패턴을 바꾼 이야기를 하세요."
    ),

    // ==================== SURVEY 15: 요리하기 (food_cooking) ====================
    q(
      "sur_food_s1_1",
      "food_cooking",
      "slot1",
      "You indicated in the survey that you like cooking. What kinds of food do you like to cook at home? Tell me about your favorite dish to make and why you enjoy cooking it.",
      "설문에서 요리하기를 좋아한다고 답하셨습니다. 집에서 주로 어떤 음식을 만드시나요? 가장 자신 있거나 좋아하는 요리와 그 이유를 말해주세요.",
      "실제 서베이 '요리하기(Cooking)' 정통 기출입니다! 김치볶음밥, 된장/김치찌개, 알리오올리오 파스타 중 하나를 골라 재료가 간단하면서도 맛은 보장된다고 소개하세요."
    ),
    q(
      "sur_food_s1_2",
      "food_cooking",
      "slot1",
      "Describe your kitchen at home and the cooking appliances or utensils you use the most when preparing meals.",
      "집의 주방 모습과 요리를 할 때 가장 유용하게 사용하는 주방 가전이나 조리 도구를 묘사해 주세요.",
      "깔끔한 인덕션/가스레인지, 기름 없이 바삭하게 데워주는 필수템 에어프라이어, 전자레인지와 자주 쓰는 프라이팬을 묘사하며 요리를 얼마나 편하게 해주는지 말하세요."
    ),
    q(
      "sur_food_s1_3",
      "food_cooking",
      "slot1",
      "Compare cooking meals at home by yourself with eating out at restaurants or ordering delivery food. What are the pros and cons of cooking at home?",
      "집에서 직접 요리해 먹는 것과 외식이나 배달 음식을 시켜 먹는 것을 비교해 보세요. 집밥 요리의 장단점은 무엇인가요?",
      "식비 절약과 나트륨·재료를 건강하게 조절할 수 있는 장점 vs 장보기와 식후 설거지가 귀찮다는 단점을 솔직하고 현실감 있게 대조하세요."
    ),
    q(
      "sur_food_s2_1",
      "food_cooking",
      "slot2",
      "Pick one dish you know how to make well, and tell me step by step how you prepare the ingredients and cook it from start to finish.",
      "잘 만들 줄 아는 요리 한 가지를 골라, 재료 손질부터 완성하기까지의 조리 과정을 처음부터 끝까지 단계별로 설명해 주세요.",
      "오픽 요리 필수 기출! 복잡한 레시피 대신 ① 마늘·양파·베이컨 썰기 ② 팬에 올리브유 두르고 볶기 ③ 면/밥 넣고 소스 간 맞추기 ④ 계란프라이 올려 완성 4단계로 끊어 말하세요."
    ),
    q(
      "sur_food_s2_2",
      "food_cooking",
      "slot2",
      "How did you first learn how to cook, and where do you usually get new recipes nowadays? Have your cooking skills changed over time?",
      "처음 요리를 어떻게 배우게 되셨고 요즘은 새로운 레시피를 주로 어디서 얻으시나요? 시간이 지나며 요리 실력도 늘었는지 말해주세요.",
      "어릴 땐 어머니 어깨너머로 라면 정도만 끓였지만, 독립/자취 후 유튜브 1분 쇼츠 레시피 영상을 보고 따라 하면서 이제는 꽤 그럴듯한 한 끼를 만든다고 답하세요."
    ),
    q(
      "sur_food_s2_3",
      "food_cooking",
      "slot2",
      "How has the way people cook at home in your country changed compared to the past? Think about meal kits, grocery delivery, or kitchen appliances.",
      "과거와 비교해 우리나라 사람들이 집에서 요리하는 방식이 어떻게 달라졌나요? 밀키트, 새벽 장보기, 주방 가전 등을 떠올려 말해주세요.",
      "1인 가구 증가로 재료를 손질해 둔 밀키트(meal kits)와 소포장 채소 새벽배송이 보편화되었고, 에어프라이어 덕분에 집에서도 외식 메뉴를 쉽게 만든다고 설명하세요."
    ),
    q(
      "sur_food_s3_1",
      "food_cooking",
      "slot3",
      "Tell me about a memorable time when you cooked a special meal for your family or friends. What did you make, and how did they react?",
      "가족이나 친구들을 위해 특별한 음식을 직접 요리해 주었던 기억에 남는 경험을 말해주세요. 무엇을 만들었고 반응은 어땠나요?",
      "부모님 생신이나 친구 집들이 때 정성껏 파스타·스테이크(또는 미역국/불고기)를 대접해 그릇을 싹 비우고 맛있다는 칭찬을 들어 뿌듯했던 일화를 들려주세요."
    ),
    q(
      "sur_food_s3_2",
      "food_cooking",
      "slot3",
      "Have you ever tried making a dish and completely messed it up, or had an unexpected accident in the kitchen? Tell me everything that happened.",
      "요리를 하다가 완전히 망쳤거나 주방에서 아찔하거나 웃긴 실수를 했던 적이 있나요? 무슨 일이 있었는지 자세히 말해주세요.",
      "유튜브 영상만 믿고 새 요리에 도전했다가 불 조절 실패로 시커멓게 태웠거나 설탕 대신 소금을 넣어 결국 다 버리고 배달 치킨을 시켜 먹었던 만능 에피소드를 쓰세요."
    ),
    q(
      "sur_food_s3_3",
      "food_cooking",
      "slot3",
      "Tell me about a new recipe you saw on TV or social media that you recently tried cooking at home for the first time.",
      "최근 TV 요리 예능이나 SNS에서 본 레시피를 집에서 처음으로 직접 따라 만들어 봤던 경험을 말해주세요.",
      "인기 요리 프로그램(흑백요리사 등)이나 유튜브에서 화제가 된 간단 파스타/토스트 레시피를 주말에 따라 해봤는데 생각보다 너무 맛있어 깜짝 놀랐던 기억을 말하세요."
    ),

    // ==================== SURVEY 16: TV · 리얼리티쇼 시청 (tv_reality) [NEW 실내 인기 서베이] ====================
    q(
      "sur_tv_s1_1",
      "tv_reality",
      "slot1",
      "You indicated in the survey that you enjoy watching TV or reality shows. What kinds of TV programs or reality shows do you like watching, and why?",
      "설문에서 TV나 리얼리티쇼를 즐겨 본다고 답하셨습니다. 주로 어떤 종류의 TV 프로그램이나 예능·리얼리티쇼를 좋아하고 그 이유는 무엇인가요?",
      "대본 없는 출연자들의 솔직한 반응이 재밌는 요리 서바이벌·여행 예능·연애 리얼리티 등을 꼽고, 하루 끝에 아무 생각 없이 웃으며 스트레스 풀기에 최고라고 답하세요."
    ),
    q(
      "sur_tv_s1_2",
      "tv_reality",
      "slot1",
      "Tell me in detail about your favorite TV show or reality program right now. What is the show about, who appears on it, and why is it so popular?",
      "요즘 가장 즐겨 보는 TV 프로그램이나 리얼리티쇼 한 가지를 자세히 소개해 주세요. 어떤 내용이고 누가 나오며 왜 인기가 많나요?",
      "유명 셰프들과 재야의 고수들이 대결하는 요리 서바이벌이나 연예인들이 해외에서 식당을 운영하는 여행 리얼리티처럼 줄거리 설명이 쉬운 프로를 고르세요."
    ),
    q(
      "sur_tv_s1_3",
      "tv_reality",
      "slot1",
      "Compare watching scripted dramas or movies with watching unscripted reality shows or talk shows. How are they different?",
      "대본이 있는 드라마·영화를 보는 것과 대본 없는 리얼리티 예능·토크쇼를 보는 것을 비교해 어떤 차이가 있는지 말해주세요.",
      "탄탄한 스토리 몰입감이 있지만 집중해야 하는 드라마 vs 밥 먹으면서 가볍게 틀어놓아도 실제 사람들의 케미와 돌발 상황이 재밌는 리얼리티쇼를 비교하세요."
    ),
    q(
      "sur_tv_s2_1",
      "tv_reality",
      "slot2",
      "When, where, and on what device do you usually watch TV shows? Describe your typical routine when relaxing and watching your favorite program.",
      "주로 언제, 어디서, 어떤 기기로 TV 프로그램을 시청하시나요? 편하게 쉬면서 좋아하는 프로그램을 볼 때의 평소 루틴을 묘사해 주세요.",
      "퇴근 후 샤워를 마치고 편한 잠옷 차림으로 저녁이나 간식을 챙겨 거실 TV(또는 침대 위 태블릿)로 넷플릭스/유튜브 다시보기를 트는 행복한 저녁 루틴을 그리세요."
    ),
    q(
      "sur_tv_s2_2",
      "tv_reality",
      "slot2",
      "How has the way people watch TV programs changed compared to when you were younger? Tell me about the differences between the past and today.",
      "어렸을 때와 비교해 사람들이 TV 프로그램을 시청하는 방식이 어떻게 달라졌나요? 과거와 오늘날의 차이점을 말해주세요.",
      "과거 온 가족이 방영 시간에 맞춰 거실 TV 앞에 모이던 '본방 사수' 시절에서, 지금은 각자 스마트폰·태블릿 OTT로 원하는 시간에 1.25배속이나 클립으로 보는 변화를 짚으세요."
    ),
    q(
      "sur_tv_s2_3",
      "tv_reality",
      "slot2",
      "How do you usually choose which new TV show or series to watch, and what do you like to talk about with friends after watching a hit show?",
      "새로 볼 TV 프로그램이나 시리즈를 주로 어떻게 고르시나요? 화제작을 본 뒤 친구들과는 어떤 이야기를 나누나요?",
      "유튜브 하이라이트 쇼츠나 OTT TOP 10 순위를 보고 고르며, 다음 날 친구들과 명장면이나 우승자 예측 이야기를 나누는 것이 큰 재미라고 설명하세요."
    ),
    q(
      "sur_tv_s3_1",
      "tv_reality",
      "slot3",
      "Tell me about a TV show or series you recently binge-watched because it was so entertaining. What was it about, and why couldn't you stop watching?",
      "최근 너무 재미있어서 한꺼번에 몰아보기(정주행)를 했던 TV 프로그램이나 시리즈에 대해 말해주세요. 어떤 내용이었고 왜 멈출 수 없었나요?",
      "주말에 딱 1화만 보려고 틀었다가 매회 엔딩이 너무 궁금해 새벽까지 전 편을 정주행하느라 밤을 새웠던 몰입 경험을 생생히 들려주세요."
    ),
    q(
      "sur_tv_s3_2",
      "tv_reality",
      "slot3",
      "Have you ever visited a place, bought a product, or tried a food because you saw it featured on a TV or reality show? Tell me what happened.",
      "TV나 리얼리티 프로그램에 나온 것을 보고 실제로 그 장소에 가봤거나 음식·물건을 따라 사본 경험이 있나요? 어땠는지 말해주세요.",
      "맛집/여행 예능에 나온 식당이나 편의점 꿀조합 레시피를 보고 주말에 직접 찾아가 먹어봤는데 긴 줄을 기다릴 만큼 맛있었던(혹은 생각보다 평범했던) 이야기를 하세요."
    ),
    q(
      "sur_tv_s3_3",
      "tv_reality",
      "slot3",
      "Tell me about an unforgettable episode or funny moment from a TV program you watched with your family or friends.",
      "가족이나 친구들과 함께 TV를 보다가 크게 웃었거나 유독 기억에 남았던 에피소드에 대해 말해주세요.",
      "명절이나 주말 저녁 가족들과 거실에서 예능/스포츠 중계를 보며 배꼽 잡게 웃거나 손에 땀을 쥐고 응원하며 대화가 꽃피었던 따뜻한 기억을 풀어보세요."
    ),

    // ==================== UNEXPECTED 1: 외식 · 식당 (restaurants) [NEW 최빈출 돌발] ====================
    q(
      "unx_rest_s1_1",
      "restaurants",
      "slot1",
      "I'd like to talk about restaurants. Please describe a restaurant that you frequently visit. Where is it located, what kind of food do they serve, and what is the atmosphere like?",
      "식당에 대해 이야기해 봅시다. 자주 가시는 단골 식당을 묘사해 주세요. 어디에 있고 어떤 음식을 팔며 식당 분위기는 어떤가요?",
      "서베이 선택과 무관하게 출제되는 1순위 돌발입니다! 동네 삼겹살집이나 아늑한 파스타/일식당을 정해 대표 메뉴, 고소한 냄새, 활기찬 분위기와 친절한 직원을 묘사하세요."
    ),
    q(
      "unx_rest_s1_2",
      "restaurants",
      "slot1",
      "What kinds of restaurants are popular in your country? Describe two different types of restaurants people often go to and compare them.",
      "우리나라에서는 어떤 종류의 식당들이 인기가 많나요? 사람들이 자주 가는 서로 다른 유형의 식당 두 곳을 소개하고 비교해 주세요.",
      "회식·친구 모임으로 시끌벅적하게 고기를 구워 먹는 코리안 바비큐 식당 vs 조용하고 세련된 분위기에서 데이트나 브런치를 즐기는 이탈리안/일식 레스토랑을 비교하세요."
    ),
    q(
      "unx_rest_s1_3",
      "restaurants",
      "slot1",
      "When you choose a restaurant to eat out, what factors matter most to you—taste, price, atmosphere, or location? Explain why.",
      "외식할 식당을 고를 때 맛, 가격, 분위기, 위치 중 무엇을 가장 중요하게 생각하시나요? 이유를 설명해 주세요.",
      "음식 맛은 기본이고, 요즘 외식 물가가 올라 가성비(reasonable price)와 위생 상태·친절도를 지도 앱 영수증 리뷰로 꼼꼼히 확인한다고 말하세요."
    ),
    q(
      "unx_rest_s2_1",
      "restaurants",
      "slot2",
      "How often do you eat out at restaurants, and who do you usually go with? Walk me through how you normally find, book, and order at a restaurant.",
      "얼마나 자주 외식을 하고 주로 누구와 가시나요? 평소 식당을 검색하고 예약해서 주문하기까지의 과정을 설명해 주세요.",
      "지도 앱/인스타그램으로 맛집 검색 → 원격 줄서기·예약 앱(캐치테이블 등) 등록 → 도착 후 테이블 위 태블릿 오더로 메뉴 주문 및 더치페이 정산하는 최신 풍경을 그리세요."
    ),
    q(
      "unx_rest_s2_2",
      "restaurants",
      "slot2",
      "Think about the kinds of food you liked eating out when you were a child compared to now. How have your food preferences or dining habits changed over time?",
      "어렸을 때 외식하며 좋아했던 음식과 지금 좋아하는 음식을 비교해 보세요. 시간이 흐르며 입맛이나 외식 습관이 어떻게 변했나요?",
      "실제 최신 외식 돌발 기출! 어릴 땐 패스트푸드·돈가스 같은 달고 튀긴 음식만 찾았지만, 지금은 매콤하고 깊은 한식 국물 요리나 건강한 제철 해산물을 좋아하게 됐다고 대조하세요."
    ),
    q(
      "unx_rest_s2_3",
      "restaurants",
      "slot2",
      "How have restaurants in your country changed in recent years? Think about table kiosks, waiting apps, or solo dining culture.",
      "최근 몇 년간 우리나라의 식당 풍경이 어떻게 달라졌나요? 테이블 주문 태블릿, 웨이팅 앱, 혼밥 문화 등을 떠올려 말해주세요.",
      "직원을 소리쳐 부르던 문화에서 테이블 태블릿 결제·서빙 로봇으로 바뀌었고, 1인 좌석이 늘어나 눈치 보지 않고 편하게 혼밥(dining alone)하는 변화를 설명하세요."
    ),
    q(
      "unx_rest_s3_1",
      "restaurants",
      "slot3",
      "Tell me about a memorable dining-out experience you had recently. Where did you go, who were you with, what did you eat, and what made it so special?",
      "최근에 있었던 기억에 남는 외식 경험을 말해주세요. 어디에 누구와 갔고 무엇을 먹었으며, 무엇이 그날을 특별하게 만들었나요?",
      "가족 생일이나 친구 승진 축하 자리로 예약해 간 맛집에서 입에서 살살 녹는 음식과 디저트 서비스까지 받아 모두가 행복했던 저녁 식사를 묘사하세요."
    ),
    q(
      "unx_rest_s3_2",
      "restaurants",
      "slot3",
      "Have you ever had an unpleasant or unexpected experience at a restaurant, such as waiting too long, getting the wrong dish, or poor service? What happened?",
      "웨이팅이 너무 길었거나, 주문한 메뉴가 잘못 나왔거나, 서비스가 별로였던 등 식당에서 겪은 불편하거나 당황스러운 경험을 말해주세요.",
      "SNS 유명 맛집에 1시간 넘게 줄 서서 들어갔는데 주문 누락으로 음식이 늦게 나왔지만 매니저가 정중히 사과하고 음료와 사이드 메뉴를 무료로 챙겨줘 기분이 풀린 일화가 좋습니다."
    ),
    q(
      "unx_rest_s3_3",
      "restaurants",
      "slot3",
      "Tell me about a time you tried an unfamiliar or exotic dish at a restaurant for the first time. How did it taste and how did you feel?",
      "식당에서 생소하거나 이국적인 음식을 처음 도전해 봤던 경험을 말해주세요. 맛은 어땠고 기분은 어땠나요?",
      "향신료가 강한 태국/멕시칸/인도 전문 식당에 친구 손에 이끌려 처음 갔다가 예상 밖으로 입맛에 너무 잘 맞아 단골이 된 에피소드를 들려주세요."
    ),

    // ==================== UNEXPECTED 2: 가구 · 인테리어 (furniture) [NEW 최빈출 돌발] ====================
    q(
      "unx_furn_s1_1",
      "furniture",
      "slot1",
      "Please describe the furniture in your home. What kinds of furniture do you have in your bedroom or living room, and which piece of furniture is your favorite? Why?",
      "집에 있는 가구들을 묘사해 주세요. 침실이나 거실에 어떤 가구들이 있고, 그중 가장 좋아하는 가구는 무엇이며 이유는 무엇인가요?",
      "2025~2026 초빈출 돌발입니다! 집(Housing) 답변과 연동해 푹신한 퀸사이즈 침대나 푹 파묻히는 리클라이너 소파, 혹은 넓은 원목 책상을 최애 가구로 꼽아 묘사하세요."
    ),
    q(
      "unx_furn_s1_2",
      "furniture",
      "slot1",
      "When you choose furniture for your home, what do you consider most important—design, comfort, size, or price? Explain your criteria.",
      "집에 둘 가구를 고를 때 디자인, 편안함, 크기, 가격 중 무엇을 가장 중요하게 보시나요? 본인의 기준을 설명해 주세요.",
      "한 번 사면 몇 년씩 매일 몸이 닿는 물건이므로 인체공학적 편안함(comfort)을 1순위로 보고, 그다음 방 크기에 맞는 수납 실용성과 깔끔한 화이트/우드 색감을 본다고 답하세요."
    ),
    q(
      "unx_furn_s1_3",
      "furniture",
      "slot1",
      "Where do people in your country usually shop for furniture? Compare buying furniture at a large showroom store like IKEA with ordering furniture online.",
      "우리나라 사람들은 주로 어디서 가구를 구매하나요? 이케아 같은 대형 쇼룸 매장에서 사는 것과 온라인 인테리어 앱으로 사는 것을 비교해 주세요.",
      "직접 앉아보고 누워보며 쇼룸 인테리어를 참고할 수 있는 대형 매장 vs 줄자로 치수만 재면 저렴하게 무료 배송·설치까지 해주는 온라인 앱(오늘의집 등)을 비교하세요."
    ),
    q(
      "unx_furn_s2_1",
      "furniture",
      "slot2",
      "How has the style or type of furniture people use in your country changed from the past to now? Compare traditional furniture trends with modern ones.",
      "과거와 비교해 우리나라 사람들이 사용하는 가구의 스타일이나 종류가 어떻게 변했나요? 예전 가구와 요즘 가구 트렌드를 비교해 주세요.",
      "예전엔 크고 무거운 짙은 갈색 원목 장롱·가죽 소파 위주였다면, 요즘은 1인 가구와 좁은 공간에 맞춘 밝고 심플한 모듈형·접이식 다기능 가구가 대세라고 설명하세요."
    ),
    q(
      "unx_furn_s2_2",
      "furniture",
      "slot2",
      "How do you usually take care of your furniture or arrange things in your room to keep your living space comfortable?",
      "생활 공간을 쾌적하게 유지하기 위해 평소 가구를 어떻게 관리하거나 방 안 배치를 어떻게 정돈하시나요?",
      "창가 쪽으로 침대나 책상을 두어 채광을 살리고, 패브릭 소파/매트리스는 주기적으로 청소기로 먼지를 빨아들이며 수납박스로 잡동사니를 깔끔히 숨긴다고 말하세요."
    ),
    q(
      "unx_furn_s2_3",
      "furniture",
      "slot2",
      "Walk me through the process you follow before buying a new piece of furniture, from measuring your room to getting it delivered.",
      "새 가구를 하나 사기 전 방 치수를 재는 것부터 배송받기까지 평소 거치는 과정을 순서대로 말해주세요.",
      "줄자로 방 여유 공간과 문폭 측정 → 인테리어 앱에서 실제 집들이 배치 사진 검색 → 쇼룸 방문 체험 또는 온라인 주문 → 배송 기사님 설치 및 기존 폐가구 스티커 배출 순으로 말하세요."
    ),
    q(
      "unx_furn_s3_1",
      "furniture",
      "slot3",
      "Tell me about a time when you bought a new piece of furniture recently. Where did you buy it, what did it look like, and why did you decide to get it?",
      "최근 새 가구를 구입했던 경험에 대해 말해주세요. 어디서 샀고 어떻게 생겼으며 왜 그 가구를 사기로 결정하셨나요?",
      "오래 앉아 일하거나 공부하느라 허리가 아파서 큰맘 먹고 편한 메쉬 사무용 의자(또는 새 매트리스)를 장만했는데 허리 통증이 사라져 대만족한 스토리가 최고입니다."
    ),
    q(
      "unx_furn_s3_2",
      "furniture",
      "slot3",
      "Have you ever tried assembling DIY furniture yourself, or had a problem when buying or moving furniture, like the wrong size or scratches? Tell me what happened.",
      "조립식(DIY) 가구를 직접 조립해 봤거나, 가구를 사거나 옮길 때 치수 착오나 흠집 같은 문제를 겪었던 적이 있나요? 무슨 일이 있었나요?",
      "이케아/온라인 조립식 선반을 쉽게 보고 샀다가 설명서가 헷갈려 드라이버로 2시간 동안 땀 흘리며 조립했지만 완성 후 엄청 뿌듯했던 에피소드가 말하기 쉽습니다."
    ),
    q(
      "unx_furn_s3_3",
      "furniture",
      "slot3",
      "Tell me about a piece of furniture you had for a long time that held special memories, or a time you rearranged your furniture to refresh your mood.",
      "오랫동안 써서 추억이 담긴 가구 이야기나, 기분 전환을 위해 방 안 가구 배치를 싹 바꾸었던 경험을 말해주세요.",
      "계절이 바뀔 때 침대와 책상 방향만 창가 쪽으로 돌렸는데도 새 집으로 이사 온 것처럼 방이 넓어 보이고 기분이 상쾌해졌던 경험을 활용하세요."
    ),

    // ==================== UNEXPECTED 3: 패션 · 의류 (fashion) [NEW 최빈출 돌발] ====================
    q(
      "unx_fash_s1_1",
      "fashion",
      "slot1",
      "Let's talk about clothing and fashion. What kinds of clothes do you usually wear on a daily basis? Compare what you wear on weekdays with what you wear on weekends.",
      "의류와 패션에 대해 이야기해 봅시다. 평소에 주로 어떤 옷을 입으시나요? 평일에 입는 옷과 주말에 입는 옷을 비교해 묘사해 주세요.",
      "평일 출근/외출 시엔 깔끔하고 단정한 슬랙스·셔츠(비즈니스 캐주얼)를 입고, 주말엔 활동하기 편한 후드티·청바지나 조거팬츠·운동화를 즐겨 입는다고 대조하세요."
    ),
    q(
      "unx_fash_s1_2",
      "fashion",
      "slot1",
      "Since your country has distinct seasons, tell me how people's clothing styles change from hot summers to cold winters. Which season's fashion do you like best?",
      "우리나라는 계절이 뚜렷한데, 더운 여름부터 추운 겨울까지 사람들의 옷차림이 어떻게 달라지나요? 어느 계절의 패션을 가장 좋아하시나요?",
      "여름 반팔·린넨 셔츠, 겨울 발목까지 오는 검은 롱패딩 풍경을 소개하고, 자켓·코트·니트를 멋스럽게 레이어드해 입을 수 있는 가을 패션을 가장 좋아한다고 답하세요."
    ),
    q(
      "unx_fash_s1_3",
      "fashion",
      "slot1",
      "Where do you usually buy your clothes, and what do you look for when picking out outfits?",
      "주로 어디서 옷을 구매하시며, 옷을 고를 때 어떤 점을 가장 중점적으로 보시나요?",
      "유행만 타서 한 철 입고 버릴 옷보다 어디에나 매치하기 쉬운 무채색 기본템(basic items), 소재의 착용감, 그리고 합리적인 가격을 본다고 설명하세요."
    ),
    q(
      "unx_fash_s2_1",
      "fashion",
      "slot2",
      "How interested are you in fashion trends? Have your fashion style or clothing preferences changed from when you were younger to now?",
      "패션 트렌드에 얼마나 관심이 있으신가요? 어렸을 때(학창 시절)부터 지금까지 본인의 패션 스타일이나 선호도가 어떻게 바뀌었는지 말해주세요.",
      "실제 패션 돌발 대표 기출! 학생 때는 화려한 로고나 유행하는 스트릿 패션을 따라 입었지만, 나이가 들면서 깔끔하고 단정하며 몸이 편안한 미니멀 스타일로 바뀌었다고 하세요."
    ),
    q(
      "unx_fash_s2_2",
      "fashion",
      "slot2",
      "How have fashion trends or workplace dress codes in your country changed compared to the past?",
      "과거와 비교해 우리나라의 패션 트렌드나 직장 내 복장 규정(드레스 코드)이 어떻게 달라졌나요?",
      "예전엔 직장인들이 무조건 넥타이와 정장 구두를 신었지만, 요즘은 자율 복장과 운동화 출근이 보편화되어 실용성과 개성을 존중하는 문화로 바뀌었다고 설명하세요."
    ),
    q(
      "unx_fash_s2_3",
      "fashion",
      "slot2",
      "How do you decide what to wear every morning before leaving home? Tell me about your morning routine for choosing clothes.",
      "매일 아침 집을 나서기 전 오늘 무엇을 입을지 어떻게 결정하시나요? 옷을 고르는 아침 루틴을 말해주세요.",
      "스마트폰 날씨 앱으로 최고·최저 기온(일교차)과 비 소식을 먼저 확인한 뒤, 그날 일정(미팅 유무)에 맞춰 전날 밤이나 아침에 아우터부터 고른다고 답하세요."
    ),
    q(
      "unx_fash_s3_1",
      "fashion",
      "slot3",
      "Tell me about a memorable time when you went shopping for clothes, or bought an outfit for a special occasion like a wedding, interview, or party.",
      "옷을 사러 갔던 기억에 남는 경험이나 결혼식, 면접, 모임 같은 특별한 자리를 위해 옷을 장만했던 일화를 말해주세요.",
      "중요한 면접이나 친구 결혼식을 앞두고 백화점에 가서 잘 맞는 자켓/정장을 골라 입었는데 거울 속 모습이 멋지고 주변 칭찬도 많이 받아 자신감이 올라갔던 경험을 말하세요."
    ),
    q(
      "unx_fash_s3_2",
      "fashion",
      "slot3",
      "Have you ever worn the wrong clothes for the weather, or regretted buying a piece of clothing online because the fit or color was totally off?",
      "날씨에 안 맞는 옷을 입고 나가 고생했거나, 온라인으로 옷을 샀는데 핏이나 색상이 사진과 너무 달라 후회했던 경험이 있나요?",
      "봄 햇살만 보고 얇은 셔츠 하나만 입고 나갔다가 밤에 기온이 뚝 떨어져 오들오들 떨었거나, 모델 핏만 보고 온라인 구매한 바지가 너무 작아 반품했던 일화가 자연스럽습니다."
    ),
    q(
      "unx_fash_s3_3",
      "fashion",
      "slot3",
      "Tell me about your favorite piece of clothing, shoes, or bag that you wear all the time. How did you get it and why do you love it so much?",
      "평소 손이 가장 자주 가는 애착 옷이나 신발, 가방 한 가지에 대해 말해주세요. 어떻게 사게 되었고 왜 그렇게 아끼시나요?",
      "세일 때 우연히 건진 가벼운 자켓이나 하루 종일 걸어도 발이 안 아픈 운동화를 골라 어느 옷에나 잘 어울려 일주일에 세 번은 착용한다고 이야기하세요."
    ),

    // ==================== UNEXPECTED 4: 인터넷 · 웹사이트 (internet) [NEW 빈출 돌발] ====================
    q(
      "unx_net_s1_1",
      "internet",
      "slot1",
      "Let's talk about the Internet. What do you usually use the Internet for in your daily life? Tell me about two or three websites or online platforms you visit every single day.",
      "인터넷에 대해 이야기해 봅시다. 일상생활에서 주로 어떤 용도로 인터넷을 사용하시나요? 매일 방문하는 웹사이트나 플랫폼 두세 곳을 소개해 주세요.",
      "뉴스·맛집 검색용 포털(네이버/구글), 영상·음악 감상용 유튜브, 업무·쇼핑 사이트를 꼽아 각각 어떤 정보를 얻고 시간을 보내는지 쉽게 풀어가세요."
    ),
    q(
      "unx_net_s1_2",
      "internet",
      "slot1",
      "Describe the internet environment in your country. How fast and accessible is Wi-Fi or mobile internet where you live?",
      "우리나라의 인터넷 환경을 묘사해 주세요. 살고 계신 곳의 와이파이나 모바일 인터넷은 얼마나 빠르고 쓰기 편리한가요?",
      "세계 최고 수준의 광랜·5G 속도와 카페·달리는 지하철·KTX 안에서도 무료 공공 와이파이가 끊김 없이 터지는 한국의 초연결 인프라를 자랑하듯 설명하세요."
    ),
    q(
      "unx_net_s1_3",
      "internet",
      "slot1",
      "Why is the Internet such an essential part of modern life? Tell me which online service makes your daily routine the most convenient.",
      "오늘날 인터넷이 왜 현대인의 삶에 없어서는 안 될 필수 요소인가요? 본인의 일상을 가장 편리하게 만들어 주는 온라인 서비스는 무엇인가요?",
      "은행 방문·장보기·기차표 예매·업무 소통까지 줄 서서 기다릴 필요 없이 인터넷 연결 하나로 몇 초 만에 해결해 시간을 엄청나게 아껴준다고 답하세요."
    ),
    q(
      "unx_net_s2_1",
      "internet",
      "slot2",
      "How has the way people access and use the Internet changed compared to the past, when people mostly used desktop computers at home?",
      "주로 집에서 데스크톱 컴퓨터로 인터넷을 쓰던 과거와 비교해 오늘날 사람들이 인터넷에 접속하고 활용하는 방식이 어떻게 달라졌나요?",
      "실제 오픽 인터넷 대표 비교 기출! 책상 앞 부팅 후 이메일·텍스트 카페를 보던 시절에서, 이제는 침대나 이동 중에 스마트폰으로 고화질 스트리밍과 클라우드·AI를 쓰는 변화를 대조하세요."
    ),
    q(
      "unx_net_s2_2",
      "internet",
      "slot2",
      "When did you first start using the Internet? Tell me what you used the Internet for back then versus how you use it today.",
      "처음 인터넷을 사용하기 시작한 것은 언제인가요? 그때 주로 인터넷으로 하던 일과 지금 사용하는 방식을 비교해 말해주세요.",
      "초등/중학생 시절 느린 컴퓨터로 간단한 플래시 게임이나 숙제 자료만 찾던 기억과, 지금 금융·쇼핑·업무·여가 전부를 인터넷으로 해결하는 현재를 비교하세요."
    ),
    q(
      "unx_net_s2_3",
      "internet",
      "slot2",
      "Walk me through how you search for reliable information on the Internet when you want to buy something, learn a skill, or plan a trip.",
      "물건을 사거나 새로운 것을 배우거나 여행을 계획할 때 인터넷에서 믿을 만한 정보를 찾는 본인의 과정을 설명해 주세요.",
      "광고성 글을 걸러내기 위해 검색 포털 블로그 + 유튜브 실제 후기 영상 + 커뮤니티/지도 별점 댓글까지 최소 2~3개 플랫폼을 교차 검증하는 습관을 말하세요."
    ),
    q(
      "unx_net_s3_1",
      "internet",
      "slot3",
      "Have you ever experienced a frustrating problem while using the Internet, such as a sudden Wi-Fi outage, a crashed website, or forgetting an important password? What happened?",
      "갑작스러운 와이파이 먹통, 사이트 서버 다운, 비밀번호 분실 등 인터넷 사용 중 답답하거나 곤란했던 경험과 해결 과정을 말해주세요.",
      "중요한 온라인 제출(또는 콘서트 예매/화상회의) 직전에 집 공유기 인터넷이 갑자기 끊겨 진땀을 흘리다가 급히 스마트폰 핫스팟(tethering)을 켜서 위기를 넘긴 일화가 최고입니다!"
    ),
    q(
      "unx_net_s3_2",
      "internet",
      "slot3",
      "Tell me about a time when the Internet helped you solve a difficult problem quickly, or learn how to do something all by yourself.",
      "인터넷 덕분에 어려운 문제를 빠르게 해결했거나 혼자 힘으로 무언가를 배워 해냈던 기억에 남는 경험을 말해주세요.",
      "집 세면대/변기 부품이나 PC 오류가 났을 때 수리 기사를 부르는 대신 유튜브 해결 영상을 검색해 10분 만에 직접 고치고 비용도 아꼈던 경험이 아주 설득력 있습니다."
    ),
    q(
      "unx_net_s3_3",
      "internet",
      "slot3",
      "Have you or someone you know ever received a suspicious spam message, phishing link, or had an online security scare? Tell me what happened.",
      "본인이나 주변 지인이 수상한 스팸 문자, 피싱 링크, 혹은 온라인 계정 로그인 알림 때문에 놀랐던 경험이 있나요?",
      "택배 배송 조회나 해외 로그인 시도 문자를 받고 순간 누를 뻔했지만 인터넷에서 본 스미싱 주의 뉴스가 떠올라 즉시 차단하고 2단계 인증으로 비밀번호를 바꾼 이야기를 하세요."
    ),

    // ==================== UNEXPECTED 5: 산업 · 자국 기업 (industry) [NEW 5-6 고난도 돌발] ====================
    q(
      "unx_ind_s1_1",
      "industry",
      "slot1",
      "I'd like to know about the major industries in your country. What are some of the most prominent or famous industries in your country today, and why are they important?",
      "우리나라의 주요 산업에 대해 알고 싶습니다. 오늘날 우리나라에서 가장 두드러지거나 유명한 대표 산업들은 무엇이며 왜 중요한가요?",
      "난이도 5-6 당황 1순위 돌발이지만 어렵게 말할 필요 전혀 없습니다! 스마트폰·반도체(IT 전자), 자동차 산업, 그리고 전 세계적인 K-콘텐츠·뷰티 산업 3가지를 쉽게 소개하세요."
    ),
    q(
      "unx_ind_s1_2",
      "industry",
      "slot1",
      "Tell me about a well-known company in your country that people want to work for or whose products you often use. Describe what that company makes or does.",
      "사람들이 일하고 싶어 하거나 본인이 제품을 자주 쓰는 국내 유명 기업 한 곳을 소개해 주세요. 무엇을 만들고 어떤 회사인가요?",
      "삼성·LG(스마트폰과 가전제품)나 현대(전기차), 혹은 카카오·네이버(전 국민이 매일 쓰는 IT 플랫폼) 중 한 곳을 골라 일상에서 내가 직접 쓰는 제품과 연결해 말하세요!"
    ),
    q(
      "unx_ind_s1_3",
      "industry",
      "slot1",
      "What industries do you think are the most promising for the future in your country, such as artificial intelligence, electric vehicles, or cultural entertainment?",
      "인공지능(AI), 전기차, 문화 엔터테인먼트 등 앞으로 우리나라에서 가장 유망하다고 생각하는 미래 산업은 무엇인가요?",
      "AI·반도체 기술과 K-드라마·음악 같은 문화 산업이 결합해 기술력과 소프트파워 모두 전 세계에서 영향력이 더 커질 것이라고 간결하게 의견을 밝히세요."
    ),
    q(
      "unx_ind_s2_1",
      "industry",
      "slot2",
      "How have the main industries in your country changed over the past few decades compared to the past?",
      "과거 수십 년 전과 비교해 우리나라를 이끄는 주력 산업들이 어떻게 변화하고 발전해 왔나요?",
      "과거 섬유·중화학·단순 제조업 중심에서 90~2000년대 초고속 인터넷·전자·자동차 강국으로, 그리고 현재는 AI 반도체·배터리·글로벌 K-컬처 산업으로 도약한 흐름을 짚으세요."
    ),
    q(
      "unx_ind_s2_2",
      "industry",
      "slot2",
      "How have advanced industries like IT, mobile services, or logistics affected the daily lives of ordinary people in your country?",
      "IT, 모바일 플랫폼, 물류 배송 같은 발달한 산업들이 우리나라 일반 시민들의 일상생활에 어떤 영향을 미쳤나요?",
      "어려운 경제 용어 대신 '내 일상 변화'로 풀면 쉽습니다! 발달한 IT·물류 산업 덕분에 지갑 없이 폰으로 모든 걸 결제하고 밤에 시킨 식재료가 새벽에 문 앞에 오는 편리함을 말하세요."
    ),
    q(
      "unx_ind_s2_3",
      "industry",
      "slot2",
      "How have working environments or the types of jobs young people prefer in your country changed compared to older generations?",
      "기성세대와 비교해 오늘날 우리나라의 근무 환경이나 젊은 층이 선호하는 직종·산업이 어떻게 달라졌나요?",
      "평생직장·제조 대기업만 바라보던 과거와 달리 요즘은 자율 복장·재택근무·수평적 문화를 갖춘 IT 테크 기업이나 콘텐츠·크리에이터 분야 선호가 높아졌다고 비교하세요."
    ),
    q(
      "unx_ind_s3_1",
      "industry",
      "slot3",
      "Tell me about a memorable experience when you felt proud of your country's industry or products—for example, seeing Korean products or culture overseas, or buying a great domestic product.",
      "해외에서 한국 제품·문화를 보았거나 뛰어난 국산 제품을 직접 써보며 우리나라 산업에 자부심을 느꼈던 기억에 남는 경험을 말해주세요.",
      "해외여행 중 공항·도심 전광판에 한국 스마트폰/자동차 광고가 크게 걸려 있고 현지 상점에 K-팝이 흘러나와 신기하고 뿌듯했던 경험이면 1분 30초가 순식간에 채워집니다!"
    ),
    q(
      "unx_ind_s3_2",
      "industry",
      "slot3",
      "Have you ever visited an exhibition, pop-up store, factory tour, or flagship showroom of a major company or brand? Tell me what you saw and experienced there.",
      "유명 기업이나 브랜드의 박람회, 팝업스토어, 플래그십 전시장 등을 방문해 최신 제품이나 기술을 직접 체험해 본 경험이 있나요?",
      "성수동이나 강남의 대형 전자제품/자동차 플래그십 스토어(또는 팝업 전시)에 들러 최신 AI 스마트폰이나 스마트 가전을 직접 만져보고 기술 발전에 놀랐던 기억을 풀어보세요."
    ),
    q(
      "unx_ind_s3_3",
      "industry",
      "slot3",
      "Tell me about a recent news story or big change in an industry that caught your attention, such as AI technology, self-driving features, or unmanned stores.",
      "AI 기술, 자율주행 보조, 무인 매장 확산 등 최근 눈에 띄었거나 직접 체감했던 산업·기술 변화 경험을 말해주세요.",
      "최근 식당 서빙 로봇이나 24시간 무인 카페·아이스크림 매장을 직접 이용해 보며 인건비 절감과 기술 상용화가 이미 우리 동네까지 들어왔음을 실감한 일화를 들려주세요."
    ),

    // ==================== UNEXPECTED 6: 호텔 · 숙박 (hotel) ====================
    q(
      "unx_hotel_s1_1",
      "hotel",
      "slot1",
      "Let's talk about hotels. Can you describe typical hotels in your country? Where are they usually located, and what kinds of facilities and services do they offer?",
      "호텔에 대해 이야기해 봅시다. 우리나라의 전형적인 호텔들을 묘사해 주세요. 주로 어디에 위치해 있고 어떤 부대시설과 서비스를 제공하나요?",
      "도심 역세권 비즈니스 호텔과 바닷가 휴양 리조트 호텔을 함께 언급하고, 깔끔한 객실·조식 뷔페 레스토랑·피트니스 센터·루프탑 수영장을 묘사하세요."
    ),
    q(
      "unx_hotel_s1_2",
      "hotel",
      "slot1",
      "Describe the best or most memorable hotel you have ever stayed at. Where was it, what did the lobby and room look like, and why did you like it so much?",
      "지금까지 묵었던 호텔 중 가장 좋았거나 기억에 남는 호텔을 묘사해 주세요. 어디에 있었고 로비와 객실 모습은 어땠으며 왜 그렇게 마음에 들었나요?",
      "은은한 로비 향기, 사그락거리는 폭신한 화이트 호텔 침구, 큰 통창 너머로 보이던 반짝이는 도시 야경이나 바다 뷰를 오감으로 묘사하세요."
    ),
    q(
      "unx_hotel_s1_3",
      "hotel",
      "slot1",
      "Compare staying at a standard full-service hotel with staying at other types of accommodations like guesthouses, resorts, or vacation rentals such as Airbnb.",
      "일반 호텔에 묵는 것과 게스트하우스, 리조트, 혹은 에어비앤비 같은 공유 숙소에 묵는 것을 비교해 각각의 장단점을 말해주세요.",
      "프런트 24시간 보안·매일 침구 청소·조식이 편리한 호텔 vs 주방에서 직접 요리를 해 먹을 수 있고 거실이 넓어 여러 친구와 묵기 좋은 펜션/에어비앤비를 비교하세요."
    ),
    q(
      "unx_hotel_s2_1",
      "hotel",
      "slot2",
      "What do people usually do when they stay at a hotel? Walk me through everything you normally do from checking into a hotel until checking out.",
      "사람들은 호텔에 머물 때 주로 무엇을 하나요? 호텔 체크인부터 체크아웃할 때까지 본인이 주로 하는 일과를 순서대로 말해주세요.",
      "프런트 체크인 후 객실 뷰 감상 및 사진 촬영 → 수영장/피트니스 이용 → 밤에 침대에서 야식과 영화 감상 → 다음 날 아침 하이라이트인 조식 뷔페 든든히 먹고 체크아웃 순으로 말하세요."
    ),
    q(
      "unx_hotel_s2_2",
      "hotel",
      "slot2",
      "How do you usually search for and book a hotel before a trip, and what factors are most important to you when choosing one?",
      "여행 전 호텔을 주로 어떻게 검색하고 예약하시며, 숙소를 고를 때 가장 중요하게 보는 기준은 무엇인가요?",
      "숙박 예약 앱에서 가격 비교를 하되 지하철역/관광지 접근성, 실제 투숙객들이 올린 욕실·침구 청결도 사진 후기, 무료 취소 여부를 꼭 확인한다고 답하세요."
    ),
    q(
      "unx_hotel_s2_3",
      "hotel",
      "slot2",
      "How have hotels or the way people use hotels in your country changed over recent years? Think about hotel staycations, self-check-in, or eco-friendly policies.",
      "최근 몇 년간 우리나라의 호텔이나 호텔 이용 문화가 어떻게 달라졌나요? 호캉스 문화, 셀프 체크인, 친환경 정책 등을 떠올려 말해주세요.",
      "멀리 여행 갈 때만 잠만 자던 숙소에서 주말 도심 '호캉스(hotel staycation)' 여가 공간으로 바뀌었고, 환경 규제로 일회용 칫솔 무상 제공이 사라지고 키오스크 체크인이 늘어난 점을 짚으세요."
    ),
    q(
      "unx_hotel_s3_1",
      "hotel",
      "slot3",
      "Tell me about a memorable experience you had at a hotel with your family or friends. When was it, what did you do there, and why was it so special?",
      "가족이나 친구들과 호텔에서 보냈던 기억에 남는 경험에 대해 말해주세요. 언제였고 무엇을 했으며 왜 특별했나요?",
      "생일이나 연말 기념으로 잡은 호텔에서 직원분이 기념일이라며 고층 뷰 객실로 무료 룸 업그레이드를 해주어 밤새 야경을 보며 행복한 시간을 보냈던 이야기를 하세요."
    ),
    q(
      "unx_hotel_s3_2",
      "hotel",
      "slot3",
      "Have you ever had an unexpected problem or unpleasant situation while staying at a hotel, such as a noisy room, broken air conditioning, or a reservation error? How did you handle it?",
      "소음, 에어컨·온수 고장, 예약 착오 등 호텔에 묵으면서 겪었던 예상치 못한 문제와 해결 과정을 자세히 말해주세요.",
      "체크인해 보니 에어컨에서 소리가 나고 복도가 시끄러워 프런트에 정중히 요청했더니 즉시 조용한 위층 객실로 바꿔주고 무료 음료 쿠폰까지 받아 잘 해결된 스토리가 좋습니다."
    ),
    q(
      "unx_hotel_s3_3",
      "hotel",
      "slot3",
      "Tell me about an impressive service or amenity at a hotel—like an amazing breakfast buffet or rooftop pool—that exceeded your expectations.",
      "기대 이상으로 훌륭했던 호텔 조식 뷔페나 루프탑 수영장, 혹은 직원의 세심한 서비스에 감동했던 경험을 말해주세요.",
      "비 오는 날 호텔 입구에서 우산이 없어 망설일 때 컨시어지 직원이 먼저 다가와 큰 우산을 무료로 빌려주고 택시까지 잡아줘 감동했던 기억을 활용하세요."
    ),

    // ==================== UNEXPECTED 7: 은행 · 금융 (bank) ====================
    q(
      "unx_bank_s1_1",
      "bank",
      "slot1",
      "Let's talk about banks. Describe a typical bank in your country. Where are banks usually located, what do they look like inside, and what services do they provide?",
      "은행에 대해 이야기해 봅시다. 우리나라의 전형적인 은행을 묘사해 주세요. 주로 어디에 있고 내부 모습은 어떠하며 어떤 서비스를 제공하나요?",
      "역세권 큰 빌딩 1층 위치, 입구 옆 24시간 ATM 부스, 안으로 들어가면 번호표 발권기와 대기 소파, 일렬로 늘어선 상담 창구와 청원경찰 풍경을 그리듯 묘사하세요."
    ),
    q(
      "unx_bank_s1_2",
      "bank",
      "slot1",
      "Tell me about the bank or mobile banking app you use the most. Why did you choose it, and what features make it convenient for you?",
      "가장 주로 이용하는 은행이나 모바일 뱅킹 앱에 대해 말해주세요. 왜 그곳을 선택했고 어떤 기능들이 편리한가요?",
      "복잡한 보안카드 없이 얼굴 인식(Face ID)이나 지문 하나로 3초 만에 무료 송금이 되고 소비 내역 알림까지 깔끔하게 보여주는 인터넷 뱅킹 앱(토스/카카오뱅크 등)을 소개하세요."
    ),
    q(
      "unx_bank_s1_3",
      "bank",
      "slot1",
      "How do people in your country usually pay for things nowadays? Compare paying with cash and physical cards with using mobile payment apps.",
      "요즘 우리나라 사람들은 물건값을 주로 어떻게 결제하나요? 현금이나 실물 카드를 쓰는 것과 스마트폰 간편결제 페이를 비교해 주세요.",
      "지갑을 두고 나와도 휴대폰 하나로 버스부터 길거리 간식까지 다 결제하는 한국의 '현금 없는 사회(cashless society)' 풍경을 생생하게 소개하세요."
    ),
    q(
      "unx_bank_s2_1",
      "bank",
      "slot2",
      "What do people usually do when they go to a bank, and how has banking changed compared to the past? Compare visiting a bank branch in person with doing banking online.",
      "사람들은 은행에 가면 주로 무엇을 하며, 과거와 비교해 은행 이용 방식이 어떻게 변했나요? 지점 방문과 모바일·온라인 뱅킹을 비교해 주세요.",
      "실제 오픽 은행 최빈출 원문입니다! 예전엔 공과금 납부·통장 정리만 해도 창구에서 30분씩 대기했지만, 지금은 지점 수가 줄고 대출·환전·계좌 개설까지 앱으로 끝낸다고 대조하세요."
    ),
    q(
      "unx_bank_s2_2",
      "bank",
      "slot2",
      "Sometimes you still have to visit a bank branch or ATM in person. Walk me through step by step what you do from entering the bank to finishing your business.",
      "가끔은 직접 은행 지점이나 ATM에 가야 할 때가 있습니다. 은행에 들어가서 볼일을 마치고 나올 때까지의 과정을 순서대로 설명해 주세요.",
      "신분증 지참 및 모바일 대기표(또는 키오스크 번호표) 뽑기 → 내 번호 호출 시 창구 이동 → 신분증 확인 및 태블릿 전자 서명 → 새 카드/외화 수령 순으로 설명하세요."
    ),
    q(
      "unx_bank_s2_3",
      "bank",
      "slot2",
      "How do you usually manage your personal finances, savings, or monthly spending? Tell me about your habits related to banking.",
      "평소 저축이나 한 달 생활비 지출 같은 개인 금융 관리를 어떻게 하시나요? 은행·금융과 관련된 평소 습관을 말해주세요.",
      "월급날 자동이체로 적금 통장에 먼저 저축을 빼두고, 생활비 체크카드/뱅킹 앱의 카테고리별 소비 리포트를 보며 과소비를 줄이는 깔끔한 루틴을 말하세요."
    ),
    q(
      "unx_bank_s3_1",
      "bank",
      "slot3",
      "When was the last time you visited a bank in person? Why did you have to go there, and what happened? Please describe your experience in detail.",
      "마지막으로 은행 지점에 직접 방문했던 것이 언제인가요? 왜 가야 했고 어떤 일이 있었는지 경험을 자세히 말해주세요.",
      "해외여행용 외화 현금 수령(또는 이체 한도 증액/만료된 카드 재발급) 때문에 직장 점심시간에 맞춰 은행에 갔는데 대기 인원이 많아 아슬아슬하게 처리하고 온 경험이 자연스럽습니다."
    ),
    q(
      "unx_bank_s3_2",
      "bank",
      "slot3",
      "Have you ever had an unexpected problem related to banking, such as losing your credit card, forgetting your PIN, or making a mistake while transferring money? How did you resolve it?",
      "카드 분실, 비밀번호 오류, 착오 송금 등 은행이나 카드 이용 중 당황스러웠던 문제를 겪은 적이 있나요? 어떻게 해결했는지 말해주세요.",
      "카페나 택시에 카드를 두고 내려 분실 사실을 깨닫고 심장이 철렁했지만, 즉시 모바일 뱅킹 앱에서 '카드 일시정지/분실신고'를 눌러 부정 결제를 막고 재발급받은 일화가 최고입니다."
    ),
    q(
      "unx_bank_s3_3",
      "bank",
      "slot3",
      "Tell me about a time when you exchanged foreign currency or used a travel payment card for an overseas trip, or opened your very first bank account.",
      "해외여행을 위해 환전하거나 트래블 카드를 사용했던 경험, 혹은 생애 첫 은행 계좌를 만들었던 기억을 말해주세요.",
      "예전엔 은행에 가서 수수료 쿠폰을 내밀고 지폐로 환전했지만, 최근 여행 땐 스마트폰 앱으로 수수료 없이 바로 환전·충전해 현지 ATM에서 뽑아 써서 너무 편했던 경험을 쓰세요."
    ),

    // ==================== UNEXPECTED 8: 전화기 · 전자기기 (technology) ====================
    q(
      "unx_tech_s1_1",
      "technology",
      "slot1",
      "Technology plays a big role in our daily lives. Describe your mobile phone or the electronic device you use the most. What does it look like, what are its main features, and why is it important to you?",
      "기술은 우리 일상에서 큰 역할을 합니다. 휴대폰이나 가장 많이 쓰는 전자기기를 묘사해 주세요. 어떻게 생겼고 주요 기능은 무엇이며 왜 중요한가요?",
      "매끄러운 대형 화면의 최신 스마트폰을 묘사하고, 단순 통화기가 아니라 카메라·지갑·교통카드·내비게이션 역할을 다 하는 분신 같은 존재라고 설명하세요."
    ),
    q(
      "unx_tech_s1_2",
      "technology",
      "slot1",
      "What do you usually use your phone for besides making phone calls? Tell me about two or three apps or functions you use the most in detail.",
      "통화하는 것 외에 휴대폰을 주로 어떤 용도로 사용하시나요? 가장 자주 쓰는 앱이나 기능 두세 가지를 자세히 말해주세요.",
      "실제 전화기 돌발 정통 기출! 통화는 거의 안 하고 메신저(카카오톡), 지도·지하철 노선도, 금융 페이 결제, 출퇴근길 음악·유튜브 시청에 90% 쓴다고 답하세요."
    ),
    q(
      "unx_tech_s1_3",
      "technology",
      "slot1",
      "Besides your smartphone, tell me about a home appliance or electronic gadget you often use at home. What features make your life much easier?",
      "스마트폰 외에 집에서 자주 쓰는 가전제품이나 전자기기 한 가지를 소개해 주세요. 어떤 기능이 삶을 훨씬 편하게 만들어 주나요?",
      "외출 중 앱으로 켜두면 바닥을 싹 쓸고 닦아놓는 로봇청소기나 식기세척기, 혹은 가벼운 노트북/태블릿 중 하나를 골라 시간 절약 효과를 자랑하세요."
    ),
    q(
      "unx_tech_s2_1",
      "technology",
      "slot2",
      "Compare the phones or electronic devices people used in the past with the ones people use today. How has technology changed the way we communicate and live?",
      "과거에 쓰던 전화기·전자기기와 오늘날 쓰는 기기들을 비교해 보세요. 기술 발전이 우리의 소통과 생활 방식을 어떻게 바꾸어 놓았나요?",
      "집 유선전화와 버튼식 폴더폰으로 짧은 문자만 보내던 시절 vs 초고속 스마트폰으로 화상통화, 실시간 송금, 원격 근무까지 다 하는 오늘날을 선명하게 대조하세요."
    ),
    q(
      "unx_tech_s2_2",
      "technology",
      "slot2",
      "Walk me through how you use technology and electronic devices from the moment you wake up in the morning until you go to sleep at night.",
      "아침에 눈을 뜰 때부터 밤에 잠들 때까지 하루 일과 속에서 전자기기와 기술을 어떻게 사용하는지 순서대로 말해주세요.",
      "스마트폰 알람 기상 및 날씨 체크 → 무선 이어폰과 NFC 교통카드로 출근 → 듀얼 모니터 PC 업무 → 귀가 후 스마트TV 영상 시청으로 이어지는 하루를 그리세요."
    ),
    q(
      "unx_tech_s2_3",
      "technology",
      "slot2",
      "When you buy a new phone or electronic device, what factors do you check before purchasing, and how often do you upgrade your devices?",
      "새 휴대폰이나 전자기기를 살 때 구매 전 어떤 점들을 확인하시며, 기기는 보통 얼마나 자주 바꾸시나요?",
      "유튜브 테크 리뷰로 배터리 수명·카메라 화질·무게를 꼼꼼히 비교하고, 기기가 비싸진 만큼 고장 나기 전까지 3~4년은 케이스를 끼워 아껴 쓴다고 답하세요."
    ),
    q(
      "unx_tech_s3_1",
      "technology",
      "slot3",
      "Tell me about a time when you had a major problem with your phone or computer—maybe it ran out of battery, broke down, or you lost it. What happened, and how did you handle the situation?",
      "배터리 방전, 고장, 분실 등 휴대폰이나 컴퓨터 때문에 큰 곤란을 겪었던 경험을 말해주세요. 무슨 일이 있었고 어떻게 대처했나요?",
      "아스팔트 바닥에 폰을 떨어뜨려 화면이 까맣게 먹통이 되는 바람에 연락도 결제도 막혀 당황했지만, 즉시 공식 서비스센터로 달려가 당일 액정 수리를 받아 살았던 일화가 정석입니다."
    ),
    q(
      "unx_tech_s3_2",
      "technology",
      "slot3",
      "Tell me about a memorable time when you bought a new electronic device or upgraded your phone and were amazed by how convenient it was.",
      "새 전자기기를 장만했거나 휴대폰을 바꿨을 때 기능이 너무 편리해서 감탄했던 기억을 말해주세요.",
      "유선 이어폰만 쓰다가 처음으로 노이즈 캔슬링 무선 이어폰을 귀에 꽂고 시끄러운 지하철 소음이 거짓말처럼 사라졌을 때의 신세계를 생생히 묘사하세요."
    ),
    q(
      "unx_tech_s3_3",
      "technology",
      "slot3",
      "Have you ever helped a family member or friend fix a tech problem or learn how to use a new smartphone app or device? Tell me what happened.",
      "가족이나 지인에게 전자기기 문제를 해결해 주었거나 새로운 스마트폰 앱·기기 사용법을 알려주었던 경험이 있나요?",
      "새 휴대폰을 바꾸신 부모님께 데이터 이전과 모바일 뱅킹·식당 키오스크 주문법을 차근차근 알려드리고 부모님이 좋아하셔서 뿌듯했던 따뜻한 일화를 들려주세요."
    ),

    // ==================== UNEXPECTED 9: 날씨 · 계절 (weather) ====================
    q(
      "unx_wea_s1_1",
      "weather",
      "slot1",
      "How would you describe the weather in your country throughout the year? Tell me about the four seasons in your country and which season is your favorite.",
      "우리나라의 일 년 날씨는 어떻게 설명할 수 있나요? 사계절의 특징을 묘사하고 그중 가장 좋아하는 계절과 이유를 말해주세요.",
      "봄(따뜻하고 벚꽃 만개), 여름(무덥고 습한 장마), 가을(하늘이 높고 선선한 단풍철), 겨울(영하의 매서운 추위와 눈)을 소개하고 쾌청한 가을이나 봄을 최애로 꼽으세요."
    ),
    q(
      "unx_wea_s1_2",
      "weather",
      "slot1",
      "Compare two opposite seasons in your country, such as hot summers and cold winters. How do people's daily lives and activities differ between the two seasons?",
      "무더운 여름과 추운 겨울처럼 우리나라의 상반된 두 계절을 비교해 보세요. 두 계절에 사람들의 일상과 여가 활동은 어떻게 달라지나요?",
      "여름엔 에어컨 틀어진 실내 쇼핑몰이나 바다·계곡을 찾고 냉면·빙수를 먹는 반면, 겨울엔 두꺼운 롱패딩을 입고 온수매트나 스키장·호빵을 즐기는 모습을 대조하세요."
    ),
    q(
      "unx_wea_s1_3",
      "weather",
      "slot1",
      "How do you usually check the weather before going out, and what weather conditions—like rain, heat waves, or fine dust—affect your day the most?",
      "외출 전 주로 어떻게 일기예보를 확인하시며, 비·폭염·미세먼지 중 어떤 날씨가 하루 일과에 가장 큰 영향을 주나요?",
      "매일 아침 스마트폰 잠금화면 날씨 위젯으로 기온과 강수 확률, 미세먼지 수치를 확인해 우산이나 마스크를 챙기고 야외 산책 여부를 결정한다고 답하세요."
    ),
    q(
      "unx_wea_s2_1",
      "weather",
      "slot2",
      "Has the weather in your country changed over the years compared to when you were young? Tell me about any unusual climate changes you have noticed recently.",
      "어렸을 때와 비교해 우리나라의 날씨가 수년에 걸쳐 변했나요? 최근 체감하는 이상기후나 계절 변화를 말해주세요.",
      "실제 날씨 돌발 핵심 기출! 예전엔 봄·가을이 길었는데 요즘은 봄가을이 순식간에 지나가고, 여름에는 열대 스콜 같은 국지성 폭우와 긴 열대야가 이어진다고 설명하세요."
    ),
    q(
      "unx_wea_s2_2",
      "weather",
      "slot2",
      "What do you usually like to do on rainy or snowy days versus on bright sunny days? Tell me how the weather changes your weekend routine.",
      "비가 오거나 눈이 오는 날과 화창하고 맑은 날에 주로 하는 일이 어떻게 다른가요? 날씨가 주말 루틴을 어떻게 바꾸는지 말해주세요.",
      "맑은 날엔 무조건 공원 산책이나 야외 테라스 카페로 나가고, 비 오는 날엔 빗소리를 들으며 집에서 따뜻한 커피나 파전을 해 먹으며 영화를 본다고 대조하세요."
    ),
    q(
      "unx_wea_s2_3",
      "weather",
      "slot2",
      "What do people in your country do at home to prepare for seasonal changes, like getting ready for freezing winters or humid summers?",
      "매서운 겨울이나 습한 여름을 앞두고 우리나라 사람들은 집에서 어떤 계절 맞이 준비를 하나요?",
      "옷장 계절 옷 정리(여름옷 넣고 패딩·니트 꺼내기), 여름 전 에어컨 필터 청소와 제습기 가동, 겨울 전 난방 보일러 점검과 가습기·전기장판 꺼내기를 설명하세요."
    ),
    q(
      "unx_wea_s3_1",
      "weather",
      "slot3",
      "Tell me about a time when severe or unexpected weather ruined your plans or caused a problem for you. What happened from start to finish?",
      "악천후나 갑작스러운 날씨 변화 때문에 계획이 망가졌거나 곤란을 겪었던 경험을 처음부터 끝까지 말해주세요.",
      "아침엔 맑아서 우산 없이 가볍게 나갔는데 퇴근길 갑자기 폭우와 강풍이 몰아쳐 편의점 비닐우산조차 뒤집히고 신발까지 다 젖어 귀가했던 생생한 일화를 들려주세요."
    ),
    q(
      "unx_wea_s3_2",
      "weather",
      "slot3",
      "Tell me about a memorable day when the weather was extraordinarily nice, or a special memory involving heavy snow in the winter.",
      "날씨가 믿을 수 없을 만큼 완벽했던 날이나, 겨울에 눈이 펑펑 내려 특별했던 기억에 남는 하루를 말해주세요.",
      "첫눈이 함박눈으로 소복하게 쌓이던 조용한 밤에 동네 공원을 걸으며 눈 밟는 소리를 듣고 사진을 찍었던 낭만적인 겨울 추억을 그려보세요."
    ),
    q(
      "unx_wea_s3_3",
      "weather",
      "slot3",
      "Have you ever traveled to another region or country where the weather was completely different from home? Tell me what that experience was like.",
      "집과 날씨가 정반대인 다른 지역이나 해외로 여행을 갔던 적이 있나요? 어떤 경험이었는지 말해주세요.",
      "영하 10도의 한겨울에 두꺼운 패딩을 입고 인천공항에서 출발해 5시간 만에 한여름 날씨인 동남아/남반구에 도착해 반팔로 갈아입으며 계절 이동을 실감했던 일화가 좋습니다."
    ),

    // ==================== UNEXPECTED 10: 재활용 · 환경 (recycling) ====================
    q(
      "unx_rec_s1_1",
      "recycling",
      "slot1",
      "Let's talk about recycling. How does the recycling system work in your country? Describe what kinds of items people recycle and where they take their recyclables.",
      "재활용에 대해 이야기해 봅시다. 우리나라의 재활용 시스템은 어떻게 운영되나요? 어떤 품목들을 분리배출하고 어디에 버리는지 묘사해 주세요.",
      "한국의 세계 최고 수준 분리수거 시스템을 소개하세요! 아파트 단지 내 전용 분리수거장에서 종이·유리·캔·비닐·투명 페트병·음식물 쓰레기까지 철저히 나누어 버린다고 설명하세요."
    ),
    q(
      "unx_rec_s1_2",
      "recycling",
      "slot1",
      "Describe the recycling area at your apartment or in your neighborhood. When are residents allowed to take out recycling, and what does the place look like?",
      "살고 계신 아파트나 동네의 분리수거장을 묘사해 주세요. 주민들이 언제 배출할 수 있고 그곳의 모습은 어떤가요?",
      "매주 정해진 요일(예: 일요일 저녁~월요일 아침)에만 거대한 마대 자루들이 품목별 표지판 아래 설치되고 경비원분들과 주민들이 질서 있게 분류하는 모습을 그리세요."
    ),
    q(
      "unx_rec_s1_3",
      "recycling",
      "slot1",
      "Why is recycling so important in your country nowadays? Tell me what kinds of household waste come out the most at your home.",
      "오늘날 우리나라에서 재활용이 왜 그렇게 중요한가요? 본인 집에서는 주로 어떤 종류의 재활용 쓰레기가 가장 많이 나오나요?",
      "온라인 택배 쇼핑과 배달 음식 이용이 많아 골판지 택배 박스와 플라스틱 배달 용기, 생수 페트병이 가장 많이 나오기 때문에 재활용이 필수라고 연결하세요."
    ),
    q(
      "unx_rec_s2_1",
      "recycling",
      "slot2",
      "Can you explain step by step how you separate and recycle your household waste at home? Tell me about your own recycling routine.",
      "집에서 생활 쓰레기를 어떻게 분류해 분리배출하시는지 본인의 평소 분리수거 루틴을 단계별로 설명해 주세요.",
      "실제 재활용 돌발 핵심 기출! ① 배달 플라스틱 용기 고춧가루 씻어 말리기 ② 투명 페트병 비닐 라벨 떼고 밟아 압축하기 ③ 박스 테이프 떼고 납작하게 접어 배출일 저녁에 들고 나가기 순으로 말하세요."
    ),
    q(
      "unx_rec_s2_2",
      "recycling",
      "slot2",
      "How have recycling rules or people's eco-friendly habits in your country changed compared to the past?",
      "과거와 비교해 우리나라의 분리수거 규정이나 사람들의 친환경 생활 습관이 어떻게 달라졌나요?",
      "투명 페트병 별도 분리 의무화, 편의점·마트 비닐봉투 유상 규제에 따른 에코백 생활화, 카페 매장 내 일회용 플라스틱 컵 금지와 개인 텀블러 할인 문화를 짚으세요."
    ),
    q(
      "unx_rec_s2_3",
      "recycling",
      "slot2",
      "Besides sorting trash, what other habits do you or people around you practice in daily life to protect the environment and reduce waste?",
      "쓰레기 분리수거 외에 환경을 보호하고 쓰레기를 줄이기 위해 일상에서 실천하는 다른 습관들이 있나요?",
      "배달 앱 주문 시 '일회용 수저·포크 안 받기' 체크하기, 장 볼 때 장바구니 챙기기, 안 쓰는 물건은 버리지 않고 당근마켓 같은 동네 중고 앱으로 나눔·판매하기를 소개하세요."
    ),
    q(
      "unx_rec_s3_1",
      "recycling",
      "slot3",
      "Have you ever made a mistake while recycling, or had a hassle or issue related to trash disposal? Tell me what happened in detail.",
      "분리수거를 하다가 실수를 했거나 쓰레기 배출과 관련해 번거롭거나 난감했던 경험이 있나요? 무슨 일이 있었는지 자세히 말해주세요.",
      "분리수거 요일 밤에 비가 억수같이 내리는데 한 주 동안 밀린 박스와 플라스틱 봉투를 양손 가득 들고 우산도 못 쓴 채 분리수거장까지 왕복하며 고생했던 일화가 생생합니다."
    ),
    q(
      "unx_rec_s3_2",
      "recycling",
      "slot3",
      "Tell me about a memorable experience when you participated in an environmental campaign, used a reusable tumbler, or recycled used items.",
      "환경 캠페인에 참여했거나, 다회용 텀블러 사용 또는 중고 물품 재활용을 실천하며 뿌듯했던 경험을 말해주세요.",
      "방 정리 중 안 입는 깨끗한 옷과 소형 가전을 버리는 대신 중고 거래 앱에 저렴하게 올려 필요한 이웃에게 건네주고 쓰레기도 줄여 일석이조였던 경험을 활용하세요."
    ),
    q(
      "unx_rec_s3_3",
      "recycling",
      "slot3",
      "Tell me about a time when too much packaging or trash piled up at your home—for example, after moving, a party, or a holiday—and how you cleaned it all up.",
      "이사 직후나 명절, 모임 뒤에 포장재와 재활용 쓰레기가 집 안에 산더미처럼 쌓여 치우느라 진땀을 뺐던 경험을 말해주세요.",
      "새 가전과 생필품을 한꺼번에 택배로 시켰더니 현관이 거대한 박스와 스티로폼으로 가득 차 커터칼로 30분 넘게 테이프를 뜯고 분리했던 현실 경험담이 말하기 편합니다."
    ),

    // ==================== UNEXPECTED 11: 건강 · 병원/치과 (health) ====================
    q(
      "unx_hlth_s1_1",
      "health",
      "slot1",
      "Let's talk about staying healthy. What do people in your country usually do to stay healthy, and what do you personally do to take care of your health?",
      "건강 관리에 대해 이야기해 봅시다. 우리나라 사람들은 건강을 유지하기 위해 주로 무엇을 하며, 본인은 건강을 위해 어떤 노력을 하시나요?",
      "거창한 의학 용어 대신 ① 하루 7시간 수면 ② 물 많이 마시고 종합비타민 챙겨 먹기 ③ 주 3회 가벼운 산책/운동으로 체력과 면역을 챙긴다고 자연스럽게 풀어가세요."
    ),
    q(
      "unx_hlth_s1_2",
      "health",
      "slot1",
      "Describe a doctor's clinic, hospital, or dentist's office you usually go to when you are sick or need a checkup. Where is it and what is it like inside?",
      "아프거나 검진이 필요할 때 주로 가는 병원이나 치과를 묘사해 주세요. 어디에 있고 내부 모습과 분위기는 어떤가요?",
      "집 근처 상가 건물 내과(또는 치과), 깔끔한 대기실 소파와 접수 데스크, 특유의 소독약 냄새, 친절한 간호사·의사 선생님, 그리고 같은 건물 1층 약국 구조를 묘사하세요."
    ),
    q(
      "unx_hlth_s1_3",
      "health",
      "slot1",
      "Mental health is just as important as physical health. How do you usually relieve stress and take care of your mind when life gets busy?",
      "신체 건강만큼 정신 건강도 중요합니다. 일상이 바쁘고 스트레스가 쌓일 때 주로 어떻게 마음을 돌보고 스트레스를 해소하시나요?",
      "좋아하는 플레이리스트를 틀고 밤공기를 마시며 공원을 걷거나, 주말에 휴대폰을 멀리하고 좋아하는 음식을 먹으며 푹 자는 나만의 멘탈 회복법을 말하세요."
    ),
    q(
      "unx_hlth_s2_1",
      "health",
      "slot2",
      "How has your attitude toward health or your daily health habits changed compared to a few years ago?",
      "몇 년 전과 비교해 건강에 대한 생각이나 평소 건강 관리 습관이 어떻게 달라졌나요?",
      "20대 초반엔 밤을 새우고 야식을 먹어도 거뜬했지만, 최근엔 회복이 느려진 걸 느껴 탄산음료를 제로 슈거로 바꾸고 영양제와 정기 건강검진을 꼭 챙긴다고 대조하세요."
    ),
    q(
      "unx_hlth_s2_2",
      "health",
      "slot2",
      "How often do people go to the doctor or dentist in your country? Walk me through what usually happens from arriving at a clinic to getting medicine at a pharmacy.",
      "우리나라에서는 병원이나 치과에 얼마나 자주 가며 절차는 어떤가요? 병원 도착부터 약국에서 약을 타기까지의 과정을 순서대로 설명해 주세요.",
      "건강보험이 잘 되어 있어 가벼운 감기나 연 1회 치과 스케일링도 부담 없이 간다고 말하고, 접수 → 대기 → 진료 및 처방전 발급 → 1층 약국 조제약 수령 동선을 설명하세요."
    ),
    q(
      "unx_hlth_s2_3",
      "health",
      "slot2",
      "How have people's health trends or eating habits for wellness in your country changed in recent years?",
      "최근 몇 년간 우리나라 사람들의 건강 관리 트렌드나 웰빙 식습관이 어떻게 변했나요?",
      "아프고 나서 병원 가던 치료 중심에서 예방 중심으로 바뀌어 저당(low-sugar)·고단백 식품 열풍, 스마트워치 수면·심박 체크, 젊은 층의 러닝·헬스 일상화를 짚어주세요."
    ),
    q(
      "unx_hlth_s3_1",
      "health",
      "slot3",
      "Tell me about a memorable time when you got really sick, caught a bad cold, or had to visit a doctor or dentist. What were your symptoms and how did you get better?",
      "심하게 아팠거나 독감에 걸렸거나 병원·치과에 가야 했던 기억에 남는 경험을 말해주세요. 어떤 증상이 있었고 어떻게 나았나요?",
      "환절기에 심한 목감기와 고열이 나서 침대에서 꼼짝 못 하다가 동네 내과에서 수액 주사와 처방약을 받고 따뜻한 전복죽을 먹으며 이틀 푹 자고 나았던 이야기를 하세요."
    ),
    q(
      "unx_hlth_s3_2",
      "health",
      "slot3",
      "Tell me about a healthy habit you tried to build—or a bad habit like late-night snacking or drinking too much caffeine that you tried to cut down on.",
      "새로 만들려 노력했던 건강 습관이나, 야식·과도한 커피처럼 줄이려고 도전했던 나쁜 습관에 대한 경험을 말해주세요.",
      "습관적으로 밤 11시에 야식을 시켜 먹다 속이 더부룩해 한 달간 밤 8시 이후 금식 도전을 했는데, 처음 일주일은 힘들었지만 이후 아침 몸이 너무 가벼워졌다고 풀어가세요."
    ),
    q(
      "unx_hlth_s3_3",
      "health",
      "slot3",
      "Tell me about your most recent medical checkup or dental scaling visit. What did you have to do, and how did you feel before and after?",
      "가장 최근에 받았던 건강검진이나 치과 스케일링 방문 경험을 말해주세요. 어떤 검사를 했고 전후 기분은 어땠나요?",
      "치과 소리가 무서워 미루다가 1년 만에 스케일링을 받으러 갔는데, 긴장했던 것과 달리 충치도 없고 치아가 개운해져서 진작 올 걸 그랬다고 안도한 일화가 자연스럽습니다."
    ),

    // ==================== UNEXPECTED 12: 약속 · 모임 (gatherings) ====================
    q(
      "unx_gath_s1_1",
      "gatherings",
      "slot1",
      "Let's talk about appointments and plans. What kinds of appointments or social gatherings do you usually make in your daily life, such as meeting friends, family dinners, or doctor visits?",
      "약속과 모임에 대해 이야기해 봅시다. 친구 만남, 가족 식사, 병원 예약 등 일상에서 주로 어떤 약속이나 모임을 잡으시나요?",
      "주말마다 잡는 친한 친구들과의 맛집·카페 약속, 한 달에 한두 번 있는 가족 외식, 그리고 치과·미용실 같은 개인 예약 일정을 나누어 소개하세요."
    ),
    q(
      "unx_gath_s1_2",
      "gatherings",
      "slot1",
      "Where do you and your friends usually like to meet when you hang out? Describe that area and explain why it is a great spot for gatherings.",
      "친구들과 놀러 만날 때 주로 어느 지역에서 모이시나요? 그 장소를 묘사하고 왜 모임 장소로 좋은지 설명해 주세요.",
      "친구들 집의 딱 중간 지점인 지하철 환승역 번화가(홍대/강남/성수 등)를 꼽고, 교통이 공평하고 식당·디저트 카페·놀거리가 한 골목에 다 모여 있어 편하다고 말하세요."
    ),
    q(
      "unx_gath_s1_3",
      "gatherings",
      "slot1",
      "Compare having a big gathering with a large group of people and having a quiet get-together with just one or two close friends. Which do you prefer?",
      "여러 명이 모이는 큰 모임과 아주 친한 친구 한두 명만 만나는 오붓한 약속을 비교해 보세요. 어느 쪽을 왜 더 선호하시나요?",
      "연말처럼 시끌벅적하고 에너지 넘치는 단체 모임도 가끔 좋지만, 평소엔 카페에서 진솔한 고민과 깊은 대화를 나눌 수 있는 2~3명 소규모 모임을 훨씬 선호한다고 답하세요."
    ),
    q(
      "unx_gath_s2_1",
      "gatherings",
      "slot2",
      "How do you usually schedule appointments with friends or family, and how do you keep track of your plans so you don't forget them?",
      "친구나 가족과 약속을 주로 어떻게 조율하며, 약속을 잊어버리지 않기 위해 일정을 어떻게 관리하시나요?",
      "카카오톡 단톡방 투표 기능으로 모두가 되는 날짜를 고르고 → 식당 예약 링크를 공유한 뒤 → 스마트폰 캘린더 앱에 하루 전 알림으로 등록해 절대 안 잊는다고 설명하세요."
    ),
    q(
      "unx_gath_s2_2",
      "gatherings",
      "slot2",
      "How has the way people make plans or socialize at gatherings in your country changed compared to the past?",
      "과거와 비교해 우리나라 사람들이 약속을 잡거나 모임에서 어울리는 문화가 어떻게 달라졌나요?",
      "과거 밤늦게까지 술을 강권하던 2차·3차 회식 문화가 사라지고, 요즘은 맛집에서 저녁을 먹고 분위기 좋은 디저트 카페에서 커피 마시며 일찍 깔끔하게 헤어지는 추세를 짚으세요."
    ),
    q(
      "unx_gath_s2_3",
      "gatherings",
      "slot2",
      "What do you usually do to get ready before going to an important appointment, and how early do you try to arrive?",
      "중요한 약속에 나가기 전 주로 어떻게 준비하시며, 약속 시간보다 얼마나 일찍 도착하려고 하시나요?",
      "지각하는 걸 싫어해 출발 전 지도 앱으로 실시간 지하철·교통 소요 시간을 먼저 찍어보고, 최소 10분 일찍 도착해 마음의 여유를 갖는 습관을 말하세요."
    ),
    q(
      "unx_gath_s3_1",
      "gatherings",
      "slot3",
      "Tell me about a memorable gathering or reunion you had with friends or family recently. Why did you meet, and what did you do together?",
      "최근 친구나 가족과 가졌던 기억에 남는 모임이나 동창 만남에 대해 말해주세요. 무슨 자리였고 함께 무엇을 했나요?",
      "각자 바빠서 반년 만에 겨우 날짜를 맞춰 모인 절친 생일 모임에서 케이크 촛불을 불고 시간 가는 줄 모르고 옛날 추억 이야기를 나누며 크게 웃었던 밤을 묘사하세요."
    ),
    q(
      "unx_gath_s3_2",
      "gatherings",
      "slot3",
      "Tell me about a time when an important appointment or plan was unexpectedly canceled, delayed, or when you ran late. What happened and how did you handle it?",
      "중요한 약속이 갑자기 취소·연기되었거나 본인이 약속에 늦었던 경험을 말해주세요. 무슨 일이 있었고 어떻게 대처했나요?",
      "실제 약속 돌발 최빈출 문항! 지하철 고장(또는 날짜/장소 착각)으로 20분 늦게 되어 즉시 친구에게 전화해 진심으로 사과하고 그날 디저트와 커피를 내가 샀던 일화로 풀어내세요."
    ),
    q(
      "unx_gath_s3_3",
      "gatherings",
      "slot3",
      "Have you ever accidentally double-booked two appointments on the same day, or completely forgotten a plan you made? Tell me what happened.",
      "실수로 같은 날 약속 두 개를 겹치게 잡았거나 약속을 까맣게 잊어버려 당황했던 적이 있나요? 어떻게 수습했는지 말해주세요.",
      "캘린더에 적어두는 걸 깜빡해 친구 약속과 가족 식사가 같은 토요일 저녁에 겹쳤음을 전날 깨닫고, 친구에게 솔직히 양해를 구해 일요일 점심 브런치로 옮겼던 경험이 매끄럽습니다."
    ),

    // ==================== UNEXPECTED 13: 명절 · 공휴일 (holidays) ====================
    q(
      "unx_hol_s1_1",
      "holidays",
      "slot1",
      "Tell me about the most important holidays in your country. Choose one major traditional holiday, explain when it takes place, and describe what it means to people.",
      "우리나라의 가장 중요한 명절들에 대해 말해주세요. 대표적인 전통 명절 하나를 골라 언제인지, 사람들에게 어떤 의미가 있는 날인지 설명해 주세요.",
      "한국의 추수감사절 격인 추석(Chuseok)이나 음력 설(Lunar New Year)을 골라 전국에 흩어진 가족·친척들이 고향에 모여 한 해의 감사와 안부를 나누는 최대 명절이라고 소개하세요."
    ),
    q(
      "unx_hol_s1_2",
      "holidays",
      "slot1",
      "Among all the holidays and special days of the year, which one is your personal favorite, and why do you look forward to it the most?",
      "일 년 중 모든 명절과 공휴일을 통틀어 본인이 가장 좋아하는 날은 언제이며, 왜 그날을 가장 기다리시나요?",
      "무더위가 꺾이고 선선한 바람이 부는 가을에 사나흘 긴 연휴가 주어지는 추석(또는 반짝이는 연말 분위기의 크리스마스)을 꼽아 맛있는 음식과 늦잠의 행복을 말하세요."
    ),
    q(
      "unx_hol_s1_3",
      "holidays",
      "slot1",
      "Compare a traditional family holiday like Lunar New Year or Chuseok with a modern holiday like Christmas or New Year's Day on January 1st.",
      "설날·추석 같은 전통 가족 명절과 크리스마스·1월 1일 새해 첫날 같은 현대 공휴일의 분위기를 비교해 주세요.",
      "온 가족이 집에서 전통 음식을 나누는 차분하고 정겨운 전통 명절 vs 친구·연인과 화려한 도심 백화점 트리 구경이나 카운트다운 외식을 즐기는 연말 공휴일을 비교하세요."
    ),
    q(
      "unx_hol_s2_1",
      "holidays",
      "slot2",
      "What do people in your country usually do and eat during major traditional holidays? Describe how your family typically celebrates.",
      "큰 명절에 우리나라 사람들은 주로 무엇을 하고 어떤 음식을 먹나요? 본인 가족이 명절을 보내는 전형적인 모습을 묘사해 주세요.",
      "설날엔 나이 한 살 더 먹는 의미의 따뜻한 떡국과 세배·세뱃돈, 추석엔 고소한 전(savory pancakes)과 송편을 빚어 먹고 과일 선물 세트를 나누며 근황 토크를 한다고 설명하세요."
    ),
    q(
      "unx_hol_s2_2",
      "holidays",
      "slot2",
      "How has the way people celebrate traditional holidays in your country changed compared to the past?",
      "과거와 비교해 우리나라 사람들이 전통 명절을 보내는 방식이 어떻게 변했나요?",
      "이틀 내내 전을 부치던 명절 가사 노동을 대폭 줄여 반조리 간편식이나 외식으로 대체하고, 긴 명절 연휴를 이용해 부모님과 해외여행이나 리조트로 떠나는 가족이 급증했다고 답하세요."
    ),
    q(
      "unx_hol_s2_3",
      "holidays",
      "slot2",
      "How do people prepare before a big holiday in your country? Think about buying train tickets, grocery shopping, or preparing gifts.",
      "우리나라에서는 큰 명절을 앞두고 어떤 준비를 하나요? 기차표 예매, 장보기, 명절 선물 준비 등을 떠올려 말해주세요.",
      "한 달 전 치열한 KTX 명절 승차권 예매 전쟁, 마트·백화점에 쌓이는 한우·과일·건강기능식품 선물 세트 코너, 연휴 전날 현금 신권 뽑기 풍경을 그리면 원어민 채점관이 아주 흥미로워합니다!"
    ),
    q(
      "unx_hol_s3_1",
      "holidays",
      "slot3",
      "Tell me about the most recent holiday you celebrated. Where did you go, who did you spend it with, and what did you do?",
      "가장 최근에 보냈던 명절이나 공휴일에 대해 말해주세요. 어디에 가서 누구와 보냈고 무엇을 했나요?",
      "지난 추석/설 연휴에 오랜만에 부모님·조카들과 한자리에 모여 갈비찜과 전을 배불리 먹고 밤늦게까지 보드게임(또는 윷놀이)을 하며 웃었던 따뜻한 하루를 들려주세요."
    ),
    q(
      "unx_hol_s3_2",
      "holidays",
      "slot3",
      "Tell me about a memorable childhood memory from a holiday, or an unexpected incident during a holiday such as getting stuck in terrible highway traffic.",
      "어린 시절 잊지 못할 명절 추억이나, 명절 귀성길 극심한 고속도로 정체 같은 기억에 남는 에피소드를 말해주세요.",
      "명절 귀성길 고속도로가 거대한 주차장처럼 막혀 평소 2시간 거리를 6시간 넘게 걸려 갔지만, 휴게소에서 사 먹은 호두과자와 통감자 덕분에 오히려 재밌는 추억이 된 이야기를 하세요."
    ),
    q(
      "unx_hol_s3_3",
      "holidays",
      "slot3",
      "Have you ever spent a major holiday in a completely different way than usual, such as traveling abroad or resting alone at home? What was it like?",
      "명절에 평소처럼 친척 집에 모이는 대신 여행을 떠났거나 집에서 혼자 조용히 보냈던 색다른 경험이 있나요? 어땠는지 말해주세요.",
      "어머니의 명절 음식 고생을 덜어드리기 위해 온 가족이 합의해 명절 당일 바닷가 리조트로 가족 여행을 갔더니 모두가 편안하고 대화도 훨씬 많아졌던 경험을 풀어보세요."
    ),

    // ==================== UNEXPECTED 14: 교통 · 대중교통 (transit) ====================
    q(
      "unx_tran_s1_1",
      "transit",
      "slot1",
      "Let's talk about public transportation. Describe the public transportation system in your city. What kinds of buses, subways, or trains are available, and what are they like?",
      "대중교통에 대해 이야기해 봅시다. 살고 계신 도시의 대중교통 시스템을 묘사해 주세요. 어떤 버스, 지하철, 기차들이 있고 시설은 어떤가요?",
      "거미줄처럼 연결된 수도권 지하철과 전용차로 버스, 1분 단위 실시간 도착 전광판, 안전한 스크린도어, 그리고 버스-지하철 무료 환승 할인 시스템의 편리함을 묘사하세요."
    ),
    q(
      "unx_tran_s1_2",
      "transit",
      "slot1",
      "Compare two types of transportation you often use in your city, such as the subway and the bus, or public transit and taxis. What are the pros and cons of each?",
      "지하철과 버스, 혹은 대중교통과 택시처럼 도시에서 자주 이용하는 두 가지 교통수단을 비교해 각각의 장단점을 말해주세요.",
      "출퇴근 시간 도로가 아무리 막혀도 정시에 도착하는 지하철 vs 깊은 계단을 내려갈 필요 없이 창밖 풍경을 보며 집 앞 정류장까지 가는 버스를 비교하세요."
    ),
    q(
      "unx_tran_s1_3",
      "transit",
      "slot1",
      "Tell me about taxi-hailing apps or public shared bicycles in your city. When and why do people find them convenient?",
      "도시의 택시 호출 앱이나 공공 공유 자전거에 대해 말해주세요. 사람들은 주로 언제, 왜 이것들을 편리하게 이용하나요?",
      "밤늦게 막차가 끊겼거나 무거운 짐이 있을 땐 목적지만 찍으면 바로 오는 카카오T 택시 앱을, 날씨 좋은 날 지하철역까지 애매한 거리는 공공 자전거(따릉이)를 탄다고 소개하세요."
    ),
    q(
      "unx_tran_s2_1",
      "transit",
      "slot2",
      "How do you usually commute to work or school, or travel around town? Walk me through your typical daily commute and what you do during the ride.",
      "평소 출퇴근이나 시내 이동을 어떻게 하시나요? 전형적인 이동 과정과 대중교통 안에서 주로 무엇을 하며 시간을 보내는지 말해주세요.",
      "집 앞 역에서 휴대폰 교통카드를 찍고 탑승 → 노이즈 캔슬링 이어폰 착용 → 이동하는 30~40분 동안 음악·유튜브 영상을 보거나 뉴스를 읽으며 자투리 시간을 활용한다고 답하세요."
    ),
    q(
      "unx_tran_s2_2",
      "transit",
      "slot2",
      "How has public transportation in your country changed over the years compared to the past?",
      "과거와 비교해 우리나라의 대중교통이 세월에 따라 어떻게 변화하고 개선되었나요?",
      "종이 티켓을 사던 시절에서 스마트폰·신용카드 터치 결제와 무제한 정기권(기후동행/K-패스)으로 바뀌었고, 열차 내 무료 와이파이와 냉난방 약냉방칸 등 편의성이 크게 높아졌다고 설명하세요."
    ),
    q(
      "unx_tran_s2_3",
      "transit",
      "slot2",
      "What is public transportation like during weekday rush hour compared to midday or weekends? Describe the difference.",
      "평일 출퇴근 시간대(러시아워)의 대중교통 모습과 낮 시간대나 주말의 모습을 비교해 묘사해 주세요.",
      "아침 8시와 저녁 6시엔 발 디딜 틈 없이 꽉 차 다음 열차를 보내야 할 때도 있는 '지옥철'이지만, 낮이나 주말 오전엔 빈자리에 여유롭게 앉아 갈 수 있는 극명한 차이를 그리세요."
    ),
    q(
      "unx_tran_s3_1",
      "transit",
      "slot3",
      "Have you ever had an unexpected problem while using public transportation, such as taking the wrong train, missing the last bus, or leaving an item behind? Tell me what happened.",
      "열차를 반대 방향으로 탔거나, 막차를 놓쳤거나, 물건을 두고 내리는 등 대중교통 이용 중 겪었던 돌발 상황을 자세히 말해주세요.",
      "스마트폰 영상에 너무 빠져 있다가 일반 열차가 아닌 급행열차를 반대 방향으로 타서 엉뚱한 동네에 내리는 바람에 허둥지둥 택시를 잡아탔던 현실 에피소드가 최고입니다."
    ),
    q(
      "unx_tran_s3_2",
      "transit",
      "slot3",
      "Tell me about a time when a subway, bus, or train was delayed or packed with people on an important day, and how you dealt with it.",
      "중요한 날 지하철이나 버스, 기차가 지연되었거나 사람이 너무 붐벼 진땀을 뺐던 경험과 대처 과정을 말해주세요.",
      "폭설이 내린 월요일 아침 도로가 마비돼 버스가 꿈쩍도 안 하자 즉시 내려서 가까운 지하철역으로 뛰어간 덕분에 지각 위기를 아슬아슬하게 넘겼던 이야기를 들려주세요."
    ),
    q(
      "unx_tran_s3_3",
      "transit",
      "slot3",
      "Tell me about a memorable experience using public transportation in another city or foreign country when you were traveling.",
      "여행 중 다른 도시나 해외에서 현지 대중교통을 이용해 봤던 기억에 남는 경험을 말해주세요.",
      "해외여행 중 노선 색깔과 환승 요금이 다른 복잡한 현지 지하철을 구글맵을 보며 처음 타보고 나서, 한국 지하철이 얼마나 깨끗하고 저렴하며 친절한지 새삼 깨달았던 일화를 말하세요."
    ),

    // ==================== UNEXPECTED 15: 지형 · 국가 묘사 (geography) ====================
    q(
      "unx_geo_s1_1",
      "geography",
      "slot1",
      "I'd like to know about the geography of your country. Can you describe the land and geographical features of your country, such as mountains, rivers, or oceans, in detail?",
      "우리나라의 지형에 대해 알고 싶습니다. 산, 강, 바다 등 우리나라의 국토와 지리적 특징을 자세히 묘사해 주세요.",
      "실제 지형 돌발 정통 기출! ① 동아시아에 위치한 반도(peninsula)라 삼면이 바다로 둘러싸여 있음 ② 국토의 약 70%가 산지임 ③ 수도 서울 한가운데로 넓은 한강이 흐름 3문장 뼈대로 쉽게 답하세요!"
    ),
    q(
      "unx_geo_s1_2",
      "geography",
      "slot1",
      "Tell me about some famous natural spots or geographical landmarks in your country, like islands, mountains, or coastlines, that many tourists visit.",
      "많은 관광객이 찾는 우리나라의 유명한 섬, 산, 해안선 같은 대표 자연 명소들을 소개해 주세요.",
      "국내여행 답변과 완벽 호환! 남쪽의 아름다운 화산섬 제주도(한라산과 에메랄드 바다), 기암괴석과 단풍이 절경인 설악산, 탁 트인 동해안 해변을 소개하세요."
    ),
    q(
      "unx_geo_s1_3",
      "geography",
      "slot1",
      "Compare the geographical features of two different regions in your country, such as the east coast and the west coast, or the capital city area and a southern island.",
      "동해안과 서해안, 혹은 수도권 대도시와 남쪽 제주도처럼 우리나라 두 지역의 지형적 차이를 비교해 주세요.",
      "수심이 깊고 파도가 시원해 해변 휴양지로 유명한 동해(East Sea) vs 조수간만의 차가 커서 넓은 갯벌(mudflats)과 아름다운 낙조로 유명한 서해(West Sea)를 비교하면 AL급 답변이 됩니다!"
    ),
    q(
      "unx_geo_s2_1",
      "geography",
      "slot2",
      "When people in your country go on a trip or enjoy outdoor activities, what kinds of geographical features do they usually visit, and how does geography shape leisure life?",
      "우리나라 사람들이 여행이나 야외 활동을 갈 때 주로 어떤 지형이 있는 곳을 찾으며, 지형이 여가 문화에 어떤 영향을 미치나요?",
      "동네마다 크고 작은 산이 있어 주말 등산·트레킹이 국민 취미가 되었고, 차로 2~3시간이면 어느 쪽이든 바다에 닿아 사계절 해변 여행과 강변 공원 산책을 즐긴다고 설명하세요."
    ),
    q(
      "unx_geo_s2_2",
      "geography",
      "slot2",
      "How does the geography of your country influence the food people eat or the way cities and houses are built?",
      "우리나라의 지형적 특성이 사람들이 먹는 식문화나 도시·주거 형태에 어떤 영향을 주었나요?",
      "삼면이 바다라 사계절 내내 신선한 회·해산물·김을 즐겨 먹고, 산이 많고 평지가 좁은 지형 특성상 인구가 모인 도심에는 고층 아파트 단지가 발달했다고 논리적으로 연결하세요!"
    ),
    q(
      "unx_geo_s2_3",
      "geography",
      "slot2",
      "Tell me about a river, mountain, or body of water near the city where you live, and how local residents spend time around it.",
      "살고 계신 도시 근처에 있는 강이나 산, 수변 공간에 대해 소개하고 지역 주민들이 그 주변을 어떻게 이용하는지 말해주세요.",
      "도심을 가로지르는 한강(또는 근처 호수/천변) 양옆으로 시민 공원이 길게 조성되어 있어 퇴근 후 러닝·자전거를 타거나 주말 피크닉을 즐기는 도심 속 오아시스라고 묘사하세요."
    ),
    q(
      "unx_geo_s3_1",
      "geography",
      "slot3",
      "Tell me about a memorable trip or outdoor experience where you enjoyed beautiful natural scenery in your country, such as climbing a mountain or visiting an island.",
      "산을 올랐거나 섬·바다를 방문하는 등 우리나라의 아름다운 자연 지형을 만끽했던 기억에 남는 경험을 말해주세요.",
      "제주도 성산일출봉이나 가을 설악산(또는 동해 바다)에 올라 숨은 찼지만 발아래 펼쳐진 웅장한 능선과 푸른 수평선을 보며 가슴이 뻥 뚫렸던 기억을 들려주세요."
    ),
    q(
      "unx_geo_s3_2",
      "geography",
      "slot3",
      "Have you ever visited another country whose landscape and geography looked completely different from your own country? Tell me what impressed you.",
      "여행을 갔을 때 우리나라의 지형과는 완전히 달라서 신기하거나 인상 깊었던 해외의 자연 풍경에 대해 말해주세요.",
      "어딜 봐도 산이 보이는 한국과 달리 끝없이 평평한 지평선만 펼쳐진 대평원이나 거대한 열대 야자수 해변을 보고 지형 차이가 주는 이국적인 스케일에 감탄했던 이야기를 하세요."
    ),
    q(
      "unx_geo_s3_3",
      "geography",
      "slot3",
      "Tell me about an unexpected difficulty you had while visiting a mountain, beach, or island, such as steep trails, high waves, or ferry delays due to wind.",
      "가파른 등산로, 높은 파도, 강풍으로 인한 배/비행기 지연 등 산이나 바다, 섬에 갔다가 자연환경 때문에 겪었던 돌발 경험을 말해주세요.",
      "가벼운 산책 코스인 줄 알고 운동화 차림으로 산(또는 해안 절벽길)에 올랐다가 생각보다 바위 계단이 가팔라 다리가 후들거렸지만 정상 경치 덕분에 보상받았던 일화가 자연스럽습니다."
    ),

    // ==================== ROLEPLAY CHAINS (10 Authentic Scenarios × 3 = 30 Questions) ====================
    // Chain 1: 콘서트 · 영화 티켓 문의 및 취소 (rp_ticket)
    q(
      "rp_ticket_11",
      "rp_ticket",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You want to go see a concert with your friend this weekend. Call the box office and ask three or four questions to get the information you need to buy tickets.",
      "[롤플레이 11] 이번 주말 친구와 콘서트를 보러 가려고 합니다. 매표소에 전화해 티켓 구매에 필요한 정보 3~4가지를 질문해 보세요.",
      "단일 상황 실전 기출! 'Hi, I'm calling to ask about this weekend's concert.'로 시작해 ① 토요일 저녁 공연 잔여 좌석 유무 ② 좌석 등급별 가격과 할인 ③ 공연 러닝타임 ④ 주차 지원 여부를 물으세요.",
      "chain_ticket"
    ),
    q(
      "rp_ticket_12",
      "rp_ticket",
      "rp12",
      "I'm sorry, but there is a problem I need you to resolve. You bought two tickets for tonight's concert, but you suddenly came down with a bad flu and cannot go. Call your friend, leave a message explaining what happened, and offer two or three alternatives for what to do with the tickets.",
      "[롤플레이 12] 오늘 밤 콘서트 티켓 2장을 예매했는데 갑자기 심한 독감에 걸려 갈 수 없게 되었습니다. 친구에게 전화해 상황을 설명하고 티켓 처리 대안 2~3가지를 제안하는 음성메시지를 남겨보세요.",
      "음성메시지(leave a message) 실전 연습! 'Hey, this is [이름]. Since you didn't pick up, I'm leaving a message.' → 고열 독감 사과 → ① 다른 친구 데리고 다녀오기(모바일 티켓 전달) ② 수수료 내고 취소 후 다음 달 공연 같이 가기 제안 → 'Call me back!'",
      "chain_ticket"
    ),
    q(
      "rp_ticket_13",
      "rp_ticket",
      "rp13",
      "That's the end of the situation. Have you ever had to cancel tickets or plans for a concert, movie, or performance at the last minute because something unexpected came up? Tell me everything that happened.",
      "[롤플레이 13] 상황극이 끝났습니다. 실제 생활에서 갑작스러운 일 때문에 콘서트, 영화, 공연 티켓이나 약속을 직전에 취소해야 했던 적이 있나요? 무슨 일이 있었는지 자세히 말해주세요.",
      "역할극에서 빠져나와(본인 시점 과거 시제!) 급한 야근이나 심한 감기 때문에 한 달 전부터 기다리던 공연/영화 표를 당일 수수료 물고 취소해 너무 아쉬웠지만 다음 기회에 만회했던 경험을 말하세요.",
      "chain_ticket"
    ),

    // Chain 2: 전자기기 매장 구매 문의 및 불량 교환 (rp_store)
    q(
      "rp_store_11",
      "rp_store",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You are at an electronics store because you want to buy a new pair of wireless headphones. I am the store clerk. Ask me three or four questions about the headphones before deciding to buy them.",
      "[롤플레이 11] 새 무선 헤드폰을 사려고 전자제품 매장에 왔습니다. 저(에바)가 매장 직원입니다. 구매를 결정하기 전 저에게 헤드폰에 관해 3~4가지 질문을 해보세요.",
      "에바 대면 역할극('Ask me') 실전 기출! 전화 인사가 아닌 'Excuse me, I'm looking for wireless headphones.'로 시작해 ① 노이즈 캔슬링 및 배터리 시간 ② 가격과 세일 행사 ③ 직접 청음 가능 여부 ④ 무상 보증(warranty) 기간을 물으세요.",
      "chain_store"
    ),
    q(
      "rp_store_12",
      "rp_store",
      "rp12",
      "I'm sorry, there is a problem you need to resolve. You bought the headphones and went home, but when you opened the box, one side had no sound at all—and you realized you lost the paper receipt! Call the store clerk, explain the situation, and suggest two or three ways to solve this problem.",
      "[롤플레이 12] 헤드폰을 사서 집에 와 열어보니 한쪽에서 아예 소리가 안 나는데, 하필 종이 영수증을 잃어버렸습니다! 매장에 전화해 상황을 설명하고 해결 방안 2~3가지를 제시해 보세요.",
      "오픽 전설의 '불량 + 영수증 분실' 기출! 한쪽 소리 불량 설명 → 종이 영수증 분실 고백 → ① 결제한 신용카드 승인 내역 문자 조회 ② 매장 멤버십 전화번호 적립 기록 확인으로 새 제품 교환 또는 환불 가능 여부를 정중히 요청하세요.",
      "chain_store"
    ),
    q(
      "rp_store_13",
      "rp_store",
      "rp13",
      "That's the end of the situation. Have you ever bought an electronic device or another product that turned out to be defective or damaged? Tell me what was wrong with it and how you got the problem resolved.",
      "[롤플레이 13] 실제로 불량이거나 파손된 전자기기나 물건을 구매했던 적이 있나요? 어떤 문제가 있었고 어떻게 해결했는지 자세히 말해주세요.",
      "새로 산 이어폰 충전 불량이나 옷 지퍼 불량을 발견하고 사진·영상을 찍어 매장(또는 온라인 고객센터)에 접수해 무상으로 새 제품을 빠르게 교환받았던 실제 경험을 과거 시제로 풀어내세요.",
      "chain_store"
    ),

    // Chain 3: 호텔 객실 예약 문의 및 객실 문제 해결 (rp_hotel_trip)
    q(
      "rp_hotel_11",
      "rp_hotel_trip",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You are planning a vacation next month and want to reserve a room at a hotel. Call the hotel front desk and ask three or four questions about rooms, rates, and hotel facilities.",
      "[롤플레이 11] 다음 달 휴가를 계획하며 호텔 객실을 예약하려고 합니다. 호텔 프런트 데스크에 전화해 객실, 요금, 부대시설에 관해 3~4가지 질문을 해보세요.",
      "① 원하는 날짜에 오션뷰 더블룸 예약 가능 여부 ② 1박 요금과 조식 뷔페 포함 여부 ③ 체크인·체크아웃 시간 및 짐 보관 서비스 ④ 수영장이나 무료 주차 이용 가능 여부를 자연스럽게 물으세요.",
      "chain_hotel"
    ),
    q(
      "rp_hotel_12",
      "rp_hotel_trip",
      "rp12",
      "I'm sorry, but there is a problem I need you to resolve. You just checked into your hotel room, but the air conditioner is broken and water is leaking in the bathroom. Call the front desk, explain the problems in your room, and ask for two or three possible solutions.",
      "[롤플레이 12] 방금 호텔 객실에 체크인했는데 에어컨이 고장 나 있고 욕실에서 물이 샙니다. 프런트 데스크에 전화해 객실 문제를 설명하고 해결 방안 2~3가지를 요청해 보세요.",
      "내 방 호수('This is Room 804') 먼저 밝히기 → 에어컨 먹통 + 욕실 누수 두 가지 문제 설명 → ① 지금 즉시 다른 빈 객실로 방 교체 ② 당장 같은 등급 방이 없다면 상위 객실 업그레이드 또는 수리 기사 즉시 파견을 요청하세요.",
      "chain_hotel"
    ),
    q(
      "rp_hotel_13",
      "rp_hotel_trip",
      "rp13",
      "That's the end of the situation. Have you ever experienced an unexpected problem at a hotel or accommodation while traveling? Tell me what happened from beginning to end and how it turned out.",
      "[롤플레이 13] 실제 여행 중 호텔이나 숙소에서 예상치 못한 문제를 겪었던 적이 있나요? 처음부터 끝까지 무슨 일이 있었고 어떻게 마무리되었는지 말해주세요.",
      "여행지 호텔에서 배정받은 방에 담배 냄새가 나거나 난방/온수가 안 나와 프런트에 이야기했더니 직원이 거듭 사과하며 더 넓고 뷰 좋은 방으로 바꿔줘 기분 좋게 여행을 마친 에피소드를 쓰세요.",
      "chain_hotel"
    ),

    // Chain 4: 친구 카메라 대여 및 파손 사과 음성메시지 (rp_borrowed_item)
    q(
      "rp_borrow_11",
      "rp_borrowed_item",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You are going on a weekend trip and want to borrow a digital camera from your friend. Call your friend and ask three or four questions about borrowing the camera.",
      "[롤플레이 11] 주말여행을 가게 되어 친구에게 디지털카메라를 빌리고 싶습니다. 친구에게 전화해 카메라를 빌리는 것에 관해 3~4가지 질문을 해보세요.",
      "여행 목적 설명 → ① 이번 주말 사흘간 카메라를 빌려줄 수 있는지 ② 금요일 저녁 어디서 만나 받으면 편한지 ③ 충전기나 여분 메모리카드도 같이 있는지 ④ 조작할 때 주의할 점이 있는지 친근한 톤으로 물으세요.",
      "chain_borrow"
    ),
    q(
      "rp_borrow_12",
      "rp_borrowed_item",
      "rp12",
      "I'm sorry, there is a problem I need you to resolve. While taking pictures on your trip, you accidentally dropped your friend's camera, and now the lens is cracked! Call your friend and leave a message explaining how it happened and offering two or three ways to make up for it.",
      "[롤플레이 12] 여행지에서 사진을 찍다가 실수로 친구의 카메라를 떨어뜨려 렌즈에 금이 갔습니다! 친구에게 전화해 자초지종을 설명하고 보상 방안 2~3가지를 제안하는 음성메시지를 남겨보세요.",
      "오픽 대표 빈출 RP! 진심 어린 사과('I feel so terrible saying this...') → 사진 찍다 미끄러진 경위 솔직히 고백 → ① 내일 당장 공식 서비스센터에 맡겨 수리비 전액 부담 ② 수리 불가 시 동일 새 모델로 구매 변상 ③ 사과의 저녁 식사 대접 제안!",
      "chain_borrow"
    ),
    q(
      "rp_borrow_13",
      "rp_borrowed_item",
      "rp13",
      "That's the end of the situation. Have you ever accidentally broken or lost something you borrowed from someone, or lent something of yours that came back damaged? Tell me all about that experience.",
      "[롤플레이 13] 실제로 남에게 빌린 물건을 실수로 망가뜨리거나 잃어버렸던 적, 혹은 내 물건을 빌려줬다가 고장 나 돌아온 경험이 있나요? 자세히 말해주세요.",
      "친구에게 빌린 우산이나 전공 책(또는 보조배터리)에 커피를 쏟거나 잃어버려 당황했지만, 숨기지 않고 바로 솔직히 사과한 뒤 새 제품과 기프티콘을 함께 건네 우정이 더 돈독해진 일화가 좋습니다.",
      "chain_borrow"
    ),

    // Chain 5: 부동산 새 아파트 임대 문의 및 입주 일정 차질 (rp_realestate) [NEW 최빈출 기출]
    q(
      "rp_real_11",
      "rp_realestate",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You are planning to move to a new apartment next month. Call a real estate agent and ask three or four questions about available apartments in the neighborhood you want.",
      "[롤플레이 11] 다음 달 새 아파트로 이사를 가려고 합니다. 부동산 중개인에게 전화해 원하는 동네에 나온 매물에 관해 3~4가지 질문을 해보세요.",
      "실제 오픽 최다 출제 부동산 롤플레이! ① 지하철역 근처 1인용(또는 투룸) 매물이 있는지 ② 보증금과 월세/관리비 수준 ③ 에어컨·세탁기 같은 풀옵션 포함 여부 ④ 이번 주 토요일 직접 방을 보러 갈 수 있는지 질문하세요.",
      "chain_realestate"
    ),
    q(
      "rp_real_12",
      "rp_realestate",
      "rp12",
      "I'm sorry, but there is a problem I need you to resolve. You signed the lease to move in this Saturday, but the moving company suddenly made a mistake and can only move your furniture on Sunday, or the current tenant hasn't finished moving out yet. Call the real estate agent, explain your situation, and discuss two or three alternatives.",
      "[롤플레이 12] 이번 주 토요일 입주 계약을 마쳤는데 이사업체 착오로 일요일에만 이사가 가능해졌습니다. 부동산 중개인에게 전화해 상황을 설명하고 입주 일정과 열쇠 수령에 대한 대안 2~3가지를 상의해 보세요.",
      "계약한 세입자임을 밝히기 → 이사업체 스케줄 착오 설명 → ① 일요일 오전 이사로 하루 연기 가능 여부 및 엘리베이터 예약 변경 ② 토요일에 미리 도어락 비밀번호/열쇠만 받아 청소 먼저 하기 ③ 관리사무소 사전 협조 요청을 제시하세요.",
      "chain_realestate"
    ),
    q(
      "rp_real_13",
      "rp_realestate",
      "rp13",
      "That's the end of the situation. Tell me about a memorable problem or stressful experience you had in real life when looking for a new place to live or moving to a new home.",
      "[롤플레이 13] 실제로 살 집을 구하러 다녔거나 이사를 하는 과정에서 겪었던 힘들거나 기억에 남는 문제 경험을 자세히 말해주세요.",
      "사진으로 본 매물은 넓고 깨끗했는데 실제로 가보니 허위 매물처럼 좁아서 발품을 열 군데 넘게 팔았던 경험, 혹은 이삿날 비가 내려 짐 옮기느라 고생했던 집(Housing) 에피소드를 그대로 쓰세요!",
      "chain_realestate"
    ),

    // Chain 6: 가족 · 친구 파티 초대 문의 및 당일 불참 대안 (rp_party) [NEW 최빈출 기출]
    q(
      "rp_party_11",
      "rp_party",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. Your friend invited you to a housewarming party at their new home this weekend. Call your friend and ask three or four questions to get details about the party.",
      "[롤플레이 11] 친구가 이번 주말 새집에서 여는 집들이 파티에 당신을 초대했습니다. 친구에게 전화해 파티에 관한 세부 정보 3~4가지를 물어보세요.",
      "초대 고마움 인사 → ① 정확한 시작 시간과 새집 주소/주차 방법 ② 그날 누가 참석하는지 ③ 집들이 선물로 필요한 생필품이나 사 갈 음식·음료가 있는지 친근하게 물어보세요.",
      "chain_party"
    ),
    q(
      "rp_party_12",
      "rp_party",
      "rp12",
      "I'm sorry, there is a problem I need you to resolve. On the day of your friend's party, an urgent family emergency or sudden work trip came up, so you cannot attend anymore. Call your friend, leave a message apologizing sincerely, and offer two or three ways to make it up to them.",
      "[롤플레이 12] 친구 파티 당일 급한 가족 일(또는 긴급 출장)이 생겨 도저히 참석할 수 없게 되었습니다. 친구에게 전화해 진심으로 사과하고 미안함을 만회할 방법 2~3가지를 제안하는 음성메시지를 남겨보세요.",
      "오픽 파티 불참 고전 기출! 진심 어린 사과 → 피치 못할 급한 가족/회사 사정 설명 → ① 준비해 둔 집들이 선물·케이크를 오늘 배달/택배로 먼저 보내기 ② 다음 주 평일 저녁 단둘이 만나 맛있는 저녁 내가 사기 제안!",
      "chain_party"
    ),
    q(
      "rp_party_13",
      "rp_party",
      "rp13",
      "That's the end of the situation. Have you ever missed an important party, wedding, or gathering that you really wanted to attend because something unexpected happened? Tell me the whole story.",
      "[롤플레이 13] 실제로 꼭 가고 싶었던 중요한 파티, 결혼식, 또는 모임에 예상치 못한 일 때문에 참석하지 못했던 적이 있나요? 있었던 일을 자세히 말해주세요.",
      "친한 친구 결혼식이나 송년회 당일 심한 몸살(또는 급한 회사 업무/교통 마비) 때문에 참석하지 못해 모바일로 축의금·선물을 먼저 보내고 다음 주 따로 만나 식사하며 축하해 준 일화로 마무리하세요.",
      "chain_party"
    ),

    // Chain 7: 피트니스 센터 등록 문의 및 출장 홀딩 (rp_gym_class)
    q(
      "rp_gym_11",
      "rp_gym_class",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. A new fitness center just opened in your neighborhood, and you are interested in joining. Call the front desk and ask three or four questions about memberships, programs, and facilities.",
      "[롤플레이 11] 동네에 새 피트니스 센터가 문을 열어 등록에 관심이 있습니다. 안내 데스크에 전화해 회원권, 프로그램, 시설에 관해 3~4가지 질문을 해보세요.",
      "① 1개월·3개월 회원권 가격과 오픈 할인 프로모션 ② 평일 및 주말 운영 시간 ③ 무료 체성분 측정이나 초보자 기구 OT 수업 제공 여부 ④ 운동복·수건 대여 및 샤워실 시설을 질문하세요.",
      "chain_gym"
    ),
    q(
      "rp_gym_12",
      "rp_gym_class",
      "rp12",
      "I'm sorry, but there is a problem I need you to resolve. You signed up for a three-month gym membership, but your company suddenly assigned you to work in another city for a whole month starting next week. Call the gym manager, explain your situation, and ask for two or three options for your membership.",
      "[롤플레이 12] 3개월 헬스장 회원권을 끊었는데 회사에서 다음 주부터 한 달간 타 지역 파견 근무 명령이 났습니다. 매니저에게 전화해 사정을 설명하고 회원권 처리 방안 2~3가지를 논의해 보세요.",
      "회원 이름 밝히기 → 갑작스러운 한 달 타 지역 파견 설명 → ① 한 달간 회원권 일시정지(membership hold) 후 복귀 시 기간 연장 ② 그 도시 지점과 호환 이용 가능 여부 ③ 불가 시 가족/지인 양도 규정을 문의하세요.",
      "chain_gym"
    ),
    q(
      "rp_gym_13",
      "rp_gym_class",
      "rp13",
      "That's the end of the situation. Tell me about a real experience when you signed up for a gym, sport, or class, and your schedule suddenly changed so you couldn't attend as planned. How did you handle it?",
      "[롤플레이 13] 실제로 헬스장, 운동, 학원 강좌 등을 등록했다가 갑자기 일정이 꼬여 계획대로 다니지 못했던 경험을 말해주세요. 어떻게 대처하셨나요?",
      "야심 차게 저녁 운동/영어 학원을 끊었는데 바쁜 프로젝트 야근과 겹쳐 못 나가게 되자 주말 반으로 시간대를 변경하거나 홀딩 제도를 활용해 돈 아깝지 않게 끝까지 수료한 이야기를 하세요.",
      "chain_gym"
    ),

    // Chain 8: 치과 진료 예약 및 긴급 일정 변경 (rp_clinic)
    q(
      "rp_clinic_11",
      "rp_clinic",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You woke up with a bad toothache today and need to see a dentist. Call a dental clinic and ask three or four questions to make an appointment.",
      "[롤플레이 11] 오늘 아침 심한 치통이 생겨 치과 진료를 받아야 합니다. 치과에 전화해 예약에 필요한 질문 3~4가지를 해보세요.",
      "어금니 통증 간단 설명 → ① 오늘 중 가장 빨리 진료 가능한 시간 ② 평일 저녁 야간 진료 운영 여부 ③ 초진 방문 시 신분증 외 챙길 서류나 보험 적용 여부 ④ 건물 주차 가능 여부를 물으세요.",
      "chain_clinic"
    ),
    q(
      "rp_clinic_12",
      "rp_clinic",
      "rp12",
      "I'm sorry, there is a problem I need you to resolve. Your dental appointment is in one hour, but an emergency meeting just came up at work and you cannot make it on time. Call the dental clinic, apologize, and suggest two or three alternative times to reschedule.",
      "[롤플레이 12] 치과 예약이 1시간 남았는데 직장에서 긴급회의가 잡혀 제시간에 갈 수 없게 되었습니다. 치과에 전화해 양해를 구하고 일정을 변경할 대안 시간 2~3가지를 제시해 보세요.",
      "예약 직전 연락드려 죄송하다고 먼저 정중히 사과 → 회사 긴급회의 사유 설명 → ① 오늘 저녁 마지막 진료 타임으로 2시간만 미루기 ② 오늘이 꽉 찼다면 내일 오전 첫 타임이나 토요일 오전 예약으로 변경 요청!",
      "chain_clinic"
    ),
    q(
      "rp_clinic_13",
      "rp_clinic",
      "rp13",
      "That's the end of the situation. Tell me about a memorable time when you suddenly felt sick or had pain and had to visit a doctor, dentist, or hospital unexpectedly.",
      "[롤플레이 13] 실제로 갑자기 몸이 아프거나 통증이 생겨 예정에 없이 급하게 병원이나 치과를 찾아가야 했던 기억에 남는 경험을 말해주세요.",
      "주말이나 중요한 일정을 앞두고 갑자기 사랑니 통증(또는 급체/독감)이 찾아와 문 연 병원과 약국을 앱으로 급히 검색해 치료받고 다행히 빨리 가라앉았던 경험을 들려주세요.",
      "chain_clinic"
    ),

    // Chain 9: 집 창문·에어컨 고장 수리 요청 및 시간 조율 (rp_home_repair)
    q(
      "rp_repair_11",
      "rp_home_repair",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. Something in your apartment, like the air conditioner or a window, suddenly broke down. Call the repair service center and ask three or four questions about getting it fixed.",
      "[롤플레이 11] 아파트의 에어컨(또는 창문 시설)이 갑자기 고장 났습니다. 수리 서비스센터에 전화해 수리 접수와 관련해 3~4가지 질문을 해보세요.",
      "전원은 켜지는데 찬 바람이 안 나오는 증상 설명 → ① 기사님이 가장 빨리 방문 가능한 날짜 ② 기본 출장비와 예상 수리 비용 ③ 무상 수리 기간 해당 여부 ④ 기사님 오시기 전 빼두어야 할 짐이나 조치를 물으세요.",
      "chain_repair"
    ),
    q(
      "rp_repair_12",
      "rp_home_repair",
      "rp12",
      "I'm sorry, but there is a problem I need you to resolve. The technician says they can only come tomorrow at 2 p.m., when you have to be at work and nobody will be home. Explain why that time doesn't work and offer two or three alternative solutions so the repair can still get done.",
      "[롤플레이 12] 수리 기사가 내일 오후 2시에만 방문 가능하다고 하는데, 그때는 출근 중이라 집에 아무도 없습니다. 왜 그 시간이 곤란한지 설명하고 수리를 받을 수 있는 대안 2~3가지를 협의해 보세요.",
      "평일 낮 직장 근무로 집이 비는 상황 설명 → ① 퇴근 직후인 저녁 6시 이후나 토요일 오전 첫 타임 방문 가능 여부 ② 취소 건 발생 시 우선 연락 요청 ③ 정 안 되면 그 시간에만 부모님/관리인께 부탁하거나 일회용 임시 도어락 비밀번호를 발급해 드리는 대안을 제안하세요!",
      "chain_repair"
    ),
    q(
      "rp_repair_13",
      "rp_home_repair",
      "rp13",
      "That's the end of the situation. Have you ever had something break down in your home in real life, requiring you to call a repair person or your landlord? Tell me what broke and how the problem was solved.",
      "[롤플레이 13] 실제로 집 안의 가전이나 시설이 고장 나서 수리 기사님이나 집주인을 불러야 했던 적이 있나요? 무엇이 고장 났고 어떻게 해결되었는지 말해주세요.",
      "가장 더운 8월 열대야에 에어컨이 고장 나거나 한겨울 보일러가 멈춰 고생했지만, 서비스센터 기사님이 방문해 노후 부품을 20분 만에 교체해 주셔서 집의 소중함을 느꼈던 에피소드를 말하세요.",
      "chain_repair"
    ),

    // Chain 10: 기차표 문의 및 하차 직후 분실물 신고 (rp_transit_lost)
    q(
      "rp_tran_11",
      "rp_transit_lost",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You need to take an express train to another city tomorrow morning. Call the train station information desk and ask three or four questions about schedules, fares, and tickets.",
      "[롤플레이 11] 내일 아침 고속열차를 타고 다른 도시로 가야 합니다. 기차역 안내소에 전화해 시간표, 요금, 예매에 관해 3~4가지 질문을 해보세요.",
      "① 내일 오전 첫차 시각과 배차 간격 ② 목적지까지 정확한 소요 시간 ③ 일반실·특실 요금 및 모바일 앱 발권 방법 ④ 역 내 충전 콘센트나 큰 캐리어 보관 공간 유무를 질문하세요.",
      "chain_transit"
    ),
    q(
      "rp_tran_12",
      "rp_transit_lost",
      "rp12",
      "I'm sorry, there is a problem I need you to resolve. Right after getting off the train, you realized you left your bag on the overhead rack! Call the station's lost-and-found office, describe your bag and train details, and ask what steps can be taken right now to get it back.",
      "[롤플레이 12] 기차에서 내리자마자 선반 위에 가방을 두고 내린 것을 깨달았습니다! 역 유실물 센터에 전화해 탑승 열차와 가방을 자세히 묘사하고 지금 바로 되찾기 위한 조치를 요청해 보세요.",
      "방금 하차한 열차 번호·칸·좌석 번호 설명 → 검은색 백팩 외관과 안에 든 노트북·지갑 인상착의 상세 묘사 → ① 다음 정차역/종착역 승무원에게 무전으로 선반 확인 요청 ② 찾게 되면 보관 역과 신분증 지참 수령 절차를 문의하고 내 연락처를 남기세요.",
      "chain_transit"
    ),
    q(
      "rp_tran_13",
      "rp_transit_lost",
      "rp13",
      "That's the end of the situation. Have you ever left something behind or lost an important item on a bus, subway, taxi, or train? Tell me what you lost and whether you were able to get it back.",
      "[롤플레이 13] 실제로 버스, 지하철, 택시, 기차 등 대중교통에 물건을 두고 내렸거나 소지품을 분실했던 적이 있나요? 무엇을 잃어버렸고 되찾았는지 자세히 말해주세요.",
      "택시나 지하철에서 내려 휴대폰(또는 지갑/우산)이 없는 걸 알고 눈앞이 깜깜했지만, 카드 결제 영수증 택시 번호(또는 유실물 센터)로 연락해 무사히 되찾고 사례했던 해피엔딩 스토리가 최고입니다.",
      "chain_transit"
    ),

    // ==================== ADVANCED / SOCIAL ISSUE & "ASK EVA" PAIRS (8 Pairs × 2 = 16 Questions) ====================
    // Pair 1: 주거·가전 시대 변화 & 최근 주거 이슈 (iss_housing_tech)
    q(
      "iss_home_14",
      "iss_housing_tech",
      "adv14",
      "Let's talk about broader changes in housing. Compare the homes and household appliances people lived with in the past with modern homes today. How have technology and lifestyle changes transformed the way people live at home?",
      "[어드밴스 14] 주거의 전반적인 변화에 대해 이야기해 봅시다. 과거 사람들이 살던 집·가전제품과 오늘날의 현대식 집을 비교해 기술과 라이프스타일이 집에서의 삶을 어떻게 바꾸었는지 말해주세요.",
      "마당 있는 단독주택·열쇠·손수 하던 가사에서 → 고층 아파트·스마트 도어락·로봇청소기/식기세척기/건조기와 스마트폰 IoT 원격 제어로 가사 시간이 획기적으로 줄어든 변화를 비교하세요.",
      "pair_home_tech"
    ),
    q(
      "iss_home_15",
      "iss_housing_tech",
      "adv15",
      "Tell me about some major issues related to housing that people in your country talk about a lot nowadays, such as high housing prices in big cities or noise between neighbors in apartments. Why are people concerned, and how are people trying to deal with these issues?",
      "[어드밴스 15] 대도시의 높은 집값이나 아파트 층간소음처럼 요즘 우리나라 사람들이 많이 이야기하는 주거 관련 이슈를 소개해 주세요. 왜 우려하고 있으며 이를 해결하기 위해 어떤 노력들을 하고 있나요?",
      "실제 오픽 15번 뉴스·이슈 화법! 수도권 비싼 월세·집값 부담과 공동주택 층간소음 뉴스를 소개하고, 정부의 청년 주거 지원·건축 방음 기준 강화와 이웃 간 매트/슬리퍼 배려 문화가 중요하다고 정리하세요.",
      "pair_home_tech"
    ),

    // Pair 2: 세대별 여행 비교 & 최근 관광지 이슈 (iss_travel_leisure)
    q(
      "iss_trav_14",
      "iss_travel_leisure",
      "adv14",
      "Compare how younger generations and older generations in your country enjoy traveling and spending their vacations. What are the main differences and similarities in their travel styles?",
      "[어드밴스 14] 우리나라의 젊은 세대와 기성세대가 여행하고 휴가를 보내는 방식을 비교해 주세요. 여행 스타일에 어떤 차이점과 공통점이 있나요?",
      "인스타그램 맛집·카페 자유여행과 즉흥 혼행을 즐기는 2030 세대 vs 편안한 이동·유명 자연 명소·건강한 보양식 위주의 가족/패키지여행을 선호하는 부모님 세대를 균형 있게 비교하세요.",
      "pair_travel"
    ),
    q(
      "iss_trav_15",
      "iss_travel_leisure",
      "adv15",
      "Have you heard any recent news or issues related to tourism or popular travel destinations, such as overcrowded spots, littering, or overcharging tourists? Tell me about those issues and why they matter.",
      "[어드밴스 15] 인기 관광지의 인파 과밀, 쓰레기 문제, 바가지요금 등 최근 여행·관광지와 관련해 접한 뉴스나 이슈에 대해 이야기해 주세요. 왜 이 문제가 중요한가요?",
      "유명 축제나 휴가철 관광지의 바가지요금과 쓰레기 뉴스 때문에 국내 여행객들이 오히려 해외로 눈을 돌린다는 기사를 언급하고, 상인들의 투명한 가격 표시와 성숙한 시민 에티켓을 해결책으로 제시하세요.",
      "pair_travel"
    ),

    // Pair 3: 소통·인터넷 변화 & 인터넷 보안/중독 이슈 (iss_digital_sns)
    q(
      "iss_dig_14",
      "iss_digital_sns",
      "adv14",
      "Compare how people communicated and got their daily news twenty years ago with how people stay connected and get information today.",
      "[어드밴스 14] 20년 전 사람들이 소통하고 매일 뉴스를 접하던 방식과 오늘날 소통하고 정보를 얻는 방식을 비교해 주세요.",
      "종이 신문·아홉 시 TV 뉴스·유선전화 중심의 단방향 시대 vs 카카오톡 실시간 메신저·유튜브 쇼츠·SNS 알고리즘으로 지구 반대편 소식을 1초 만에 접하고 누구나 영상을 올리는 시대를 대조하세요.",
      "pair_digital"
    ),
    q(
      "iss_dig_15",
      "iss_digital_sns",
      "adv15",
      "Tell me about some issues regarding the Internet or smartphones that people are concerned about nowadays, such as online security, phishing scams, fake news, or screen addiction. Why are these issues important?",
      "[어드밴스 15] 개인정보 유출·피싱 사기 같은 인터넷 보안 문제나 가짜 뉴스, 스마트폰 중독 등 요즘 사람들이 우려하는 인터넷·스마트폰 관련 이슈와 그 중요성을 말해주세요.",
      "실제 오픽 15번 인터넷 보안 정통 기출! 교묘해진 보이스피싱·스미싱 문자와 짧은 숏폼 영상 중독 문제를 짚고, 2단계 보안 인증 강화와 하루 1시간 스마트폰 내려놓기 같은 디지털 디톡스 습관을 강조하세요.",
      "pair_digital"
    ),

    // Pair 4: 환경 인식 변화 & 최근 재활용/기후변화 뉴스 (iss_eco_recycle)
    q(
      "iss_eco_14",
      "iss_eco_recycle",
      "adv14",
      "Compare people's awareness of environmental protection in the past with how businesses and consumers view eco-friendly practices today.",
      "[어드밴스 14] 과거 사람들의 환경 보호 인식과 오늘날 기업 및 소비자들이 친환경 실천을 바라보는 태도를 비교해 주세요.",
      "과거엔 경제 성장과 편리함이 우선이라 일회용 비닐·플라스틱을 아무렇지 않게 썼지만, 요즘은 기업들도 친환경 종이 완충재·무라벨 생수를 내놓고 소비자도 텀블러·에코백을 당연하게 챙긴다고 비교하세요.",
      "pair_eco"
    ),
    q(
      "iss_eco_15",
      "iss_eco_recycle",
      "adv15",
      "What are some recent news stories or issues regarding recycling, plastic waste, or climate change that people in your country are talking about? How do these issues affect people, and what efforts are being made to solve them?",
      "[어드밴스 15] 재활용, 플라스틱 쓰레기 급증, 혹은 이상기후와 관련해 최근 우리나라에서 화제가 된 뉴스나 이슈는 무엇인가요? 어떤 영향을 미치며 해결을 위해 어떤 노력이 이루어지고 있나요?",
      "배달·택배 급증에 따른 플라스틱 쓰레기 문제와 여름철 기록적 폭염·폭우 뉴스를 연결하고, 일회용 컵 보증금/규제 정책과 다회용기 배달 확대 등 정부·기업·시민의 공동 노력을 말하세요.",
      "pair_eco"
    ),

    // Pair 5: 건강·워라밸 변화 & 현대인 건강 이슈 (iss_health_work)
    q(
      "iss_hlth_14",
      "iss_health_work",
      "adv14",
      "Compare how people viewed work-life balance and taking care of their health in the past with how people in your country prioritize health and personal life today.",
      "[어드밴스 14] 과거에 일과 삶의 균형(워라밸) 및 건강 관리를 바라보던 태도와 오늘날 우리나라 사람들이 건강과 개인의 삶을 대하는 태도를 비교해 주세요.",
      "야근과 회식을 당연시하며 회사에 헌신하던 과거 직장 문화 vs 정시 퇴근·유연근무제를 중시하고 퇴근 후 운동·저속노화 식단·취미로 스스로를 돌보는 현재의 워라밸 문화를 비교하세요.",
      "pair_health"
    ),
    q(
      "iss_hlth_15",
      "iss_health_work",
      "adv15",
      "Even though medical technology has improved a lot, many modern people still suffer from stress, burnout, or lack of sleep. Tell me about the health issues modern people face today and what people or society can do about them.",
      "[어드밴스 15] 의료 기술은 크게 발전했지만 여전히 많은 현대인이 스트레스, 번아웃, 수면 부족을 겪고 있습니다. 현대인들이 겪는 건강 이슈와 이를 개선하기 위한 방안에 대해 말해주세요.",
      "치열한 경쟁과 퇴근 후에도 울리는 스마트폰 업무 알림·카페인 과다 섭취를 원인으로 짚고, 충분한 휴식 보장 문화와 가벼운 유산소 운동·정신건강 상담 활성화가 필요하다고 자연스럽게 마무리하세요.",
      "pair_health"
    ),

    // Pair 6: 전통 상점 vs 온라인·무인 매장 & 디지털 소외 이슈 (iss_shopping_pay)
    q(
      "iss_shop_14",
      "iss_shopping_pay",
      "adv14",
      "Compare shopping at traditional markets or neighborhood shops in the past with shopping through modern e-commerce apps, unmanned stores, and self-checkout kiosks today.",
      "[어드밴스 14] 과거 전통시장이나 동네 상점에서 쇼핑하던 모습과 오늘날 초고속 이커머스 앱, 무인 매장, 셀프 계산 키오스크로 쇼핑하는 모습을 비교해 주세요.",
      "상인과 안부를 나누고 흥정과 덤이 있던 정겨운 대면 장보기 vs 새벽배송과 24시간 비대면 키오스크로 줄 서지 않고 몇 초 만에 끝내는 초효율 쇼핑의 장단점을 선명하게 비교하세요.",
      "pair_shopping"
    ),
    q(
      "iss_shop_15",
      "iss_shopping_pay",
      "adv15",
      "As self-order kiosks and mobile-only apps replace cash and human staff everywhere, some older people struggle to order food or buy tickets. Tell me about this issue in your country and how you think society can help.",
      "[어드밴스 15] 무인 키오스크와 모바일 전용 앱이 현금과 직원을 대체하면서 어르신들이 음식 주문이나 표 예매에 어려움을 겪는 문제가 생기고 있습니다. 이 이슈와 해결 방안에 대한 생각을 말해주세요.",
      "부모님 세대가 작은 글씨의 복잡한 키오스크 앞에서 뒷사람 눈치를 보며 주문을 포기하는 뉴스 사례를 들고, 큰 글씨 '고령자 친화 모드' 의무화와 최소 한 곳의 대면 창구 유지가 필요하다고 답하세요.",
      "pair_shopping"
    ),

    // Pair 7: 음악·영화 트렌드 비교 & [15번 기습 유형] 에바에게 질문하기 (iss_ask_eva_leisure) [NEW 실제 기출]
    q(
      "iss_eva_leis_14",
      "iss_ask_eva_leisure",
      "adv14",
      "Let's talk about entertainment trends. Compare how people discovered and enjoyed music or movies in the past with how people consume music and video content today.",
      "[어드밴스 14] 대중문화 소비 트렌드에 대해 이야기해 봅시다. 과거 사람들이 음악이나 영화를 접하고 즐기던 방식과 오늘날 음악·영상 콘텐츠를 소비하는 방식을 비교해 주세요.",
      "레코드샵 CD 구매·비디오 대여점·TV 편성표에 맞추던 과거 vs 스포티파이·넷플릭스·유튜브 쇼츠 AI 알고리즘이 내 취향을 먼저 추천해 언제 어디서나 즐기는 현재를 비교하세요.",
      "pair_ask_eva_leisure"
    ),
    q(
      "iss_eva_leis_15",
      "iss_ask_eva_leisure",
      "adv15",
      "You've told me a lot about your hobbies today. Actually, I also love listening to music and watching movies in my free time! Ask me three or four questions about the kinds of music or movies I like and how I enjoy them.",
      "[어드밴스 15 · 에바에게 질문하기] 오늘 본인의 취미에 대해 많이 들려주셨네요. 사실 저(에바)도 여가 시간에 음악 듣고 영화 보는 걸 정말 좋아합니다! 제가 어떤 음악이나 영화를 좋아하고 어떻게 즐기는지 저에게 3~4가지 질문을 해보세요.",
      "난이도 5-6 실제 15번 기습 출제 유형('Ask me')! 당황하지 말고 에바에게 친근하게 말을 거세요: 'Oh, really, Eva? We have a lot in common! Let me ask you a few questions.' → ① 최애 음악/영화 장르 ② 좋아하는 가수·배우 ③ 극장파인지 집 스트리밍파인지 ④ 최근 본 추천작을 질문하고 'I'd love to hear about your taste!'로 마무리!",
      "pair_ask_eva_leisure"
    ),

    // Pair 8: 세대별 명절·음식 문화 비교 & [15번 기습 유형] 에바에게 질문하기 (iss_ask_eva_food_hol) [NEW 실제 기출]
    q(
      "iss_eva_hol_14",
      "iss_ask_eva_food_hol",
      "adv14",
      "Compare how older generations and younger generations in your country prepare food and celebrate family holidays or special occasions.",
      "[어드밴스 14] 우리나라의 기성세대와 젊은 세대가 음식을 준비하고 명절이나 특별한 가족 기념일을 챙기는 방식을 비교해 주세요.",
      "집에서 직접 재료를 사다 정성껏 상다리가 휘어지게 전통 음식을 차리는 기성세대 vs 가사 부담을 줄여 유명 레스토랑을 예약하거나 밀키트·여행·용돈 선물로 실속 있게 축하하는 젊은 세대를 대조하세요.",
      "pair_ask_eva_holiday"
    ),
    q(
      "iss_eva_hol_15",
      "iss_ask_eva_food_hol",
      "adv15",
      "You told me about holidays and food culture in your country. I live in the United States, and people here celebrate holidays in their own special ways too. Ask me three or four questions about holidays or traditional holiday foods in my country.",
      "[어드밴스 15 · 에바에게 질문하기] 우리나라의 명절과 식문화에 대해 잘 들었습니다. 저(에바)는 미국에 살고 있는데 이곳 사람들도 특별한 방식으로 명절을 기념합니다. 제 나라의 명절이나 전통 명절 음식에 관해 저에게 3~4가지 질문을 해보세요.",
      "실제 오픽 15번 단골 기습 유형! 'Oh, I've always been curious about holidays in the U.S., Eva!'로 자연스럽게 운을 떼고 → ① 미국에서 가장 큰 명절이 추수감사절인지 크리스마스인지 ② 가족들이 모이면 칠면조 외에 어떤 전통 음식을 먹는지 ③ 에바 본인이 가장 좋아하는 휴일과 그날의 루틴은 무엇인지 3~4개 질문을 던지세요!",
      "pair_ask_eva_holiday"
    )
  ];

  global.OPIC_DB = {
    SLOT_META,
    TOPICS: OPIC_TOPICS,
    TOPIC_MAP,
    SURVEY_PRESETS: OPIC_SURVEY_PRESETS,
    QUESTIONS: RAW_QUESTIONS
  };
})(typeof window !== "undefined" ? window : globalThis);
