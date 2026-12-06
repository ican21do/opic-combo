// OPIc Combo Studio — Authentic Slot-Structured Question Bank (Difficulty 5-6 / IH-AL Target)
// Categories: intro | survey (12 topics) | unexpected (10 topics) | roleplay (8 chains) | issue (6 pairs)

(function (global) {
  const SLOT_META = {
    intro: { short: "Intro", label: "Q1 자기소개", targetSec: [50, 80], badgeColor: "#6366f1" },
    slot1: { short: "Slot1", label: "Slot 1 · 묘사/선호", targetSec: [65, 95], badgeColor: "#3b82f6" },
    slot2: { short: "Slot2", label: "Slot 2 · 루틴/변화/계기", targetSec: [75, 110], badgeColor: "#10b981" },
    slot3: { short: "Slot3", label: "Slot 3 · 과거 경험/사건", targetSec: [90, 120], badgeColor: "#8b5cf6" },
    rp11: { short: "RP11", label: "RP 11 · 질문하기", targetSec: [60, 90], badgeColor: "#f59e0b" },
    rp12: { short: "RP12", label: "RP 12 · 문제 해결/대안", targetSec: [80, 115], badgeColor: "#ef4444" },
    rp13: { short: "RP13", label: "RP 13 · 유사 과거 경험", targetSec: [90, 120], badgeColor: "#ec4899" },
    adv14: { short: "Adv14", label: "Adv 14 · 비교/시대 변화", targetSec: [85, 120], badgeColor: "#06b6d4" },
    adv15: { short: "Adv15", label: "Adv 15 · 사회 이슈/의견", targetSec: [90, 125], badgeColor: "#f97316" }
  };

  const OPIC_TOPICS = [
    // Intro
    { id: "self_intro", slug: "SelfIntro", ko: "자기소개", icon: "👋", category: "intro" },

    // 12 Survey Topics
    { id: "housing", slug: "Housing", ko: "집 · 주거", icon: "🏠", category: "survey", defaultSelected: true },
    { id: "neighborhood", slug: "Neighborhood", ko: "동네 · 이웃", icon: "🏘️", category: "survey", defaultSelected: true },
    { id: "cafe", slug: "Cafe", ko: "카페 · 커피숍", icon: "☕", category: "survey", defaultSelected: true },
    { id: "movies", slug: "Movies", ko: "영화 관람", icon: "🎬", category: "survey", defaultSelected: true },
    { id: "music", slug: "Music", ko: "음악 감상", icon: "🎧", category: "survey", defaultSelected: true },
    { id: "park", slug: "ParkWalk", ko: "공원 · 산책", icon: "🌳", category: "survey", defaultSelected: true },
    { id: "fitness", slug: "FitnessGym", ko: "헬스 · 운동", icon: "💪", category: "survey", defaultSelected: true },
    { id: "shopping", slug: "Shopping", ko: "쇼핑", icon: "🛍️", category: "survey", defaultSelected: true },
    { id: "domestic_travel", slug: "DomesticTravel", ko: "국내여행", icon: "🚄", category: "survey", defaultSelected: true },
    { id: "overseas_travel", slug: "OverseasTravel", ko: "해외여행", icon: "✈️", category: "survey", defaultSelected: true },
    { id: "staycation", slug: "Staycation", ko: "집에서 보내는 휴가", icon: "🛋️", category: "survey", defaultSelected: true },
    { id: "food_cooking", slug: "FoodCooking", ko: "맛집 · 요리", icon: "🍳", category: "survey", defaultSelected: true },

    // 10 Unexpected Topics
    { id: "hotel", slug: "Hotel", ko: "호텔 (돌발)", icon: "🏨", category: "unexpected" },
    { id: "bank", slug: "Bank", ko: "은행 · 금융 (돌발)", icon: "🏦", category: "unexpected" },
    { id: "technology", slug: "TechPhone", ko: "기술 · 스마트폰 (돌발)", icon: "📱", category: "unexpected" },
    { id: "weather", slug: "Weather", ko: "날씨 · 계절 (돌발)", icon: "🌦️", category: "unexpected" },
    { id: "recycling", slug: "Recycling", ko: "재활용 · 환경 (돌발)", icon: "♻️", category: "unexpected" },
    { id: "health", slug: "HealthClinic", ko: "건강 · 병원 (돌발)", icon: "🩺", category: "unexpected" },
    { id: "gatherings", slug: "Appointments", ko: "약속 · 모임 (돌발)", icon: "🤝", category: "unexpected" },
    { id: "holidays", slug: "Holidays", ko: "명절 · 휴일 (돌발)", icon: "🎉", category: "unexpected" },
    { id: "transit", slug: "PublicTransit", ko: "대중교통 (돌발)", icon: "🚇", category: "unexpected" },
    { id: "geography", slug: "Geography", ko: "지형 · 국가 묘사 (돌발)", icon: "🗺️", category: "unexpected" },

    // 8 Roleplay Scenarios (Q11-Q13)
    { id: "rp_ticket", slug: "RPTicket", ko: "공연 · 영화 티켓 예매/취소", icon: "🎟️", category: "roleplay" },
    { id: "rp_store", slug: "RPStore", ko: "매장 가전 · 의류 구매/교환", icon: "🧾", category: "roleplay" },
    { id: "rp_hotel_trip", slug: "RPHotelTrip", ko: "여행 · 호텔 예약 문의/변경", icon: "🧳", category: "roleplay" },
    { id: "rp_borrowed_item", slug: "RPBorrowed", ko: "지인 물건 · 차량 대여/파손", icon: "🔧", category: "roleplay" },
    { id: "rp_gym_class", slug: "RPGymClass", ko: "헬스장 · 강좌 등록/일정 문제", icon: "🏋️", category: "roleplay" },
    { id: "rp_clinic", slug: "RPClinic", ko: "병원 · 치과 예약/일정 변경", icon: "🏥", category: "roleplay" },
    { id: "rp_home_repair", slug: "RPHomeRepair", ko: "집 · 가전 고장 수리 요청", icon: "🛠️", category: "roleplay" },
    { id: "rp_transit_lost", slug: "RPTransitLost", ko: "교통편 문의 · 지연/분실 대처", icon: "🚆", category: "roleplay" },

    // 6 Advanced / Social Issue Pairs (Q14-Q15)
    { id: "iss_housing_tech", slug: "IssueHomeTech", ko: "주거 형태 · 스마트 가전 트렌드", icon: "🏡", category: "issue" },
    { id: "iss_travel_leisure", slug: "IssueTravel", ko: "여행 · 여가 문화 비교와 이슈", icon: "🌏", category: "issue" },
    { id: "iss_digital_sns", slug: "IssueDigital", ko: "스마트폰 · SNS의 사회적 영향", icon: "📡", category: "issue" },
    { id: "iss_eco_recycle", slug: "IssueEnvironment", ko: "환경 보호 · 일회용품 이슈", icon: "🌱", category: "issue" },
    { id: "iss_health_work", slug: "IssueHealthWork", ko: "건강 관리 · 워라밸 사회 변화", icon: "⚖️", category: "issue" },
    { id: "iss_shopping_pay", slug: "IssueShopping", ko: "온라인 소비 · 무인/간편결제 변화", icon: "💳", category: "issue" }
  ];

  const OPIC_SURVEY_PRESETS = [
    {
      id: "all_12",
      label: "🌟 IH~AL 국민 서베이 12종 전체",
      topics: [
        "housing", "neighborhood", "cafe", "movies", "music", "park",
        "fitness", "shopping", "domestic_travel", "overseas_travel", "staycation", "food_cooking"
      ]
    },
    {
      id: "core_8",
      label: "⚡ 단기 압축 핵심 서베이 8종",
      topics: [
        "housing", "cafe", "movies", "music", "park", "fitness", "domestic_travel", "staycation"
      ]
    },
    {
      id: "indoor_chill",
      label: "🏠 집돌이·실내 여가 중심 8종",
      topics: [
        "housing", "neighborhood", "cafe", "movies", "music", "shopping", "staycation", "food_cooking"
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
    // ==================== 0. SELF INTRODUCTION ====================
    q(
      "intro_01",
      "self_intro",
      "intro",
      "Let's start the interview now. Tell me something about yourself.",
      "이제 인터뷰를 시작하겠습니다. 본인에 대해 간단히 소개해 주세요.",
      "이름·현재 하는 일·평소 성격·여가 관심사를 1분 내외로 자연스럽게 연결하세요. 외운 티가 나는 거창한 표현보다 편안한 인사가 좋습니다."
    ),
    q(
      "intro_02",
      "self_intro",
      "intro",
      "Let's begin! Could you tell me a little bit about yourself, what you do, and how you like to spend your free time?",
      "시작해 볼까요! 본인 소개와 함께 현재 하시는 일, 그리고 여가 시간을 어떻게 보내시는지 말씀해 주세요.",
      "현재 일상(직장/학업/생활) + 요즘 빠져 있는 취미 1~2가지를 가볍게 던져주며 입을 푸세요."
    ),

    // ==================== SURVEY 1: 집 · 주거 (housing) ====================
    q(
      "sur_housing_s1_1",
      "housing",
      "slot1",
      "Tell me about the place where you live. What does your home look like, and what are the different rooms like? Give me as many details as possible.",
      "살고 계신 집에 대해 말해주세요. 집이 어떻게 생겼고 각 방은 어떤 모습인지 최대한 자세히 묘사해 주세요.",
      "주거 형태(아파트/원룸 등) → 전체 분위기(채광, 인테리어) → 방 구조 → 집에서 느끼는 감정 순으로 현재 시제로 묘사하세요."
    ),
    q(
      "sur_housing_s1_2",
      "housing",
      "slot1",
      "What is your favorite room or space in your home? Describe what is in that room and explain why it is so special to you.",
      "집 안에서 가장 좋아하는 방이나 공간은 어디인가요? 그 안에 무엇이 있고 왜 본인에게 특별한지 설명해 주세요.",
      "침실이나 거실 한 곳을 콕 집어 가구 배치, 조명, 퇴근 후 그곳에서 힐링하는 이유를 구체적으로 말하세요."
    ),
    q(
      "sur_housing_s1_3",
      "housing",
      "slot1",
      "Would you rather live in a high-rise apartment or a single-family house? Tell me which type of housing you prefer and why.",
      "고층 아파트와 단독주택 중 어느 곳에 사는 것을 더 선호하시나요? 선호하는 주거 형태와 그 이유를 말해주세요.",
      "보안·관리·편의시설(아파트) vs 마당·층간소음 없음(주택)을 대조하며 선호 이유 2가지를 제시하세요."
    ),
    q(
      "sur_housing_s2_1",
      "housing",
      "slot2",
      "What do you usually do when you are at home on weekdays versus on weekends? Walk me through your typical routine at home.",
      "평일과 주말에 집에 있을 때 주로 무엇을 하시나요? 집에서 보내는 평범한 일과를 설명해 주세요.",
      "평일 저녁(샤워 후 짧은 휴식)과 주말 오전(늦잠, 환기, 커피, 밀린 집안일)을 대조하면 분량과 구조가 깔끔해집니다."
    ),
    q(
      "sur_housing_s2_2",
      "housing",
      "slot2",
      "Tell me about the household chores you normally do to keep your home clean and organized. Which chore do you dislike the most?",
      "집을 깨끗하게 유지하기 위해 평소 어떤 집안일을 하시나요? 그중 가장 하기 싫어하는 집안일은 무엇인가요?",
      "청소기 돌리기·빨래·설거지 루틴을 현재 시제로 말하고, 음식물 쓰레기나 화장실 청소 등 귀찮은 포인트를 솔직한 감정과 함께 덧붙이세요."
    ),
    q(
      "sur_housing_s2_3",
      "housing",
      "slot2",
      "Compare the home you live in now with a home you lived in when you were younger. How are they similar or different?",
      "현재 살고 있는 집과 어렸을 때(또는 이전에) 살았던 집을 비교해 주세요. 어떤 점이 비슷하거나 다른가요?",
      "크기, 동네 위치, 수납공간, 스마트 도어락/가전 등 과거 시제와 현재 시제(또는 현재완료)를 명확히 구분해 비교하세요."
    ),
    q(
      "sur_housing_s3_1",
      "housing",
      "slot3",
      "Have you ever made any changes to your home, such as rearranging furniture, redecorating, or buying a new appliance? Tell me everything about that experience.",
      "가구 배치를 바꾸거나 인테리어를 새로 하거나 새 가전을 들이는 등 집에 변화를 주었던 경험이 있나요? 그 경험에 대해 자세히 말해주세요.",
      "계기(답답함/재택근무 등) → 구매·배치 변경 과정 → 바뀐 후 만족감과 기분 변화를 과거 시제로 스토리텔링하세요."
    ),
    q(
      "sur_housing_s3_2",
      "housing",
      "slot3",
      "Sometimes things break down at home, like the air conditioner, heater, or plumbing. Tell me about a memorable problem you had in your house and how you resolved it.",
      "살다 보면 에어컨, 보일러, 배관 같은 집 안 시설이 고장 나기도 합니다. 집에서 겪었던 기억에 남는 고장 문제와 해결 과정을 말해주세요.",
      "한여름 에어컨 고장이나 한겨울 보일러 고장 에피소드가 만능입니다. 당시 당황했던 감정 대사를 한마디 섞어주면 IH~AL에 유리합니다."
    ),
    q(
      "sur_housing_s3_3",
      "housing",
      "slot3",
      "Tell me about the last time you moved into a new place. How did you find your home, and what happened on moving day?",
      "가장 최근에 이사했던 경험을 말해주세요. 집을 어떻게 구했고 이삿날에는 어떤 일이 있었나요?",
      "부동산 앱/발품 → 짐 싸기 → 이삿날 정신없던 상황 → 첫날 밤 배달 음식(짜장면/치킨) 먹은 디테일로 생동감을 살리세요."
    ),

    // ==================== SURVEY 2: 동네 · 이웃 (neighborhood) ====================
    q(
      "sur_neigh_s1_1",
      "neighborhood",
      "slot1",
      "Can you describe your neighborhood in detail? Where is it located, and what makes it a nice or convenient place to live?",
      "살고 계신 동네를 자세히 묘사해 주시겠어요? 어디에 위치해 있고 어떤 점이 살기에 좋거나 편리한가요?",
      "도심/주거지역 특성, 역세권·버스 정류장, 도보 거리의 편의점·카페·공원을 묶어 동네 분위기를 그려주세요."
    ),
    q(
      "sur_neigh_s1_2",
      "neighborhood",
      "slot1",
      "Tell me about your neighbors. Who lives next door or in your building, and what kind of people live in your community?",
      "이웃들에 대해 말해주세요. 옆집이나 같은 건물에 어떤 분들이 살고 있고, 동네 주민들의 분위기는 어떤가요?",
      "1인 가구 직장인, 반려견 산책시키는 가족, 엘리베이터에서 가볍게 눈인사 나누는 현대 아파트 이웃 풍경을 자연스럽게 묘사하세요."
    ),
    q(
      "sur_neigh_s1_3",
      "neighborhood",
      "slot1",
      "What are the most useful facilities or stores in your neighborhood? Describe a couple of places near your home that you really like.",
      "동네에서 가장 유용한 편의시설이나 가게는 무엇인가요? 집 근처에서 특히 좋아하는 장소 두어 곳을 묘사해 주세요.",
      "집 앞 대형 마트, 단골 카페, 산책로 등 2곳을 골라 왜 생활의 질을 높여주는지 설명하세요."
    ),
    q(
      "sur_neigh_s2_1",
      "neighborhood",
      "slot2",
      "What do people in your neighborhood usually do outdoors on weekends? Tell me what the streets or local parks look like on a nice day.",
      "동네 사람들은 주말 야외에서 주로 무엇을 하나요? 날씨가 좋은 날 동네 거리나 공원의 모습을 말해주세요.",
      "강아지 산책, 러닝, 야외 테라스 브런치, 아이들과 나온 가족들 모습을 현재진행/현재 시제로 생생하게 묘사하세요."
    ),
    q(
      "sur_neigh_s2_2",
      "neighborhood",
      "slot2",
      "How has your neighborhood changed compared to when you first moved there or several years ago? Tell me about the biggest changes.",
      "처음 이사 왔을 때나 몇 년 전과 비교해 동네가 어떻게 변했나요? 가장 큰 변화들을 말해주세요.",
      "신규 지하철 노선, 프랜차이즈 카페·맛집 입점, 오래된 골목의 리모델링 등을 현재완료(has changed / have popped up)로 연결하세요."
    ),
    q(
      "sur_neigh_s2_3",
      "neighborhood",
      "slot2",
      "How often do you interact with your neighbors, and what do you usually talk about when you bump into them?",
      "이웃들과 얼마나 자주 교류하시나요? 우연히 마주치면 주로 어떤 이야기를 나누나요?",
      "예전보다 교류는 줄었지만 엘리베이터나 분리수거장에서 날씨, 택배, 반려동물 이야기를 나누는 현실적인 루틴을 말하세요."
    ),
    q(
      "sur_neigh_s3_1",
      "neighborhood",
      "slot3",
      "Tell me about a memorable event or incident that happened in your neighborhood recently. What happened and why was it memorable?",
      "최근 동네에서 있었던 기억에 남는 행사나 사건에 대해 말해주세요. 무슨 일이 있었고 왜 기억에 남나요?",
      "동네 벼룩시장/야시장 축제, 갑작스러운 정전/단수 소동, 혹은 길 잃은 강아지 찾아준 에피소드 등을 과거 시제로 풀어내세요."
    ),
    q(
      "sur_neigh_s3_2",
      "neighborhood",
      "slot3",
      "Tell me about a time when a neighbor helped you, or when you helped one of your neighbors. Explain the whole situation from start to finish.",
      "이웃에게 도움을 받았거나 본인이 이웃을 도와주었던 경험에 대해 처음부터 끝까지 설명해 주세요.",
      "잘못 배송된 택배를 찾아다 준 일, 무거운 짐을 들어준 일, 비 오는 날 우산을 빌려준 일 등 일상 에피소드가 가장 자연스럽습니다."
    ),
    q(
      "sur_neigh_s3_3",
      "neighborhood",
      "slot3",
      "Have you ever had an uncomfortable situation or minor issue in your neighborhood, like noise or parking? How was it handled?",
      "층간소음이나 주차 문제처럼 동네나 건물에서 불편했던 상황을 겪은 적이 있나요? 어떻게 해결되었나요?",
      "밤늦은 소음이나 이중주차 문제를 관리사무소나 정중한 쪽지로 원만하게 해결한 경험으로 구성하면 매끄럽습니다."
    ),

    // ==================== SURVEY 3: 카페 · 커피숍 (cafe) ====================
    q(
      "sur_cafe_s1_1",
      "cafe",
      "slot1",
      "You indicated in the survey that you go to cafes or coffee shops. Tell me about your favorite cafe. Where is it, and what is the atmosphere like?",
      "서베이에서 카페에 간다고 하셨습니다. 가장 좋아하는 단골 카페가 어디에 있고 분위기는 어떤지 말해주세요.",
      "위치(집 근처/역 근처), 우드톤 인테리어, 원두 향기, 잔잔한 재즈/인디 음악, 콘센트와 좌석 편안함을 오감 묘사로 전달하세요."
    ),
    q(
      "sur_cafe_s1_2",
      "cafe",
      "slot1",
      "What kind of drinks or desserts do you usually order at a coffee shop? Explain why those menu items are your favorites.",
      "카페에서 주로 어떤 음료나 디저트를 주문하시나요? 왜 그 메뉴들을 가장 좋아하는지 설명해 주세요.",
      "얼죽아(iced Americano all year round) 문화나 라떼·치즈케이크 조합 등 나만의 시그니처 주문을 이유와 함께 소개하세요."
    ),
    q(
      "sur_cafe_s1_3",
      "cafe",
      "slot1",
      "Do you prefer large franchise coffee chains or small independent local cafes? Compare the two and tell me your preference.",
      "대형 프랜차이즈 카페와 개인 로컬 카페 중 어느 쪽을 선호하시나요? 두 곳을 비교하고 선호하는 쪽을 말해주세요.",
      "일관된 맛·넓은 좌석·모바일 오더(프랜차이즈) vs 독특한 디저트·감성 인테리어(개인 카페)를 비교해 보세요."
    ),
    q(
      "sur_cafe_s2_1",
      "cafe",
      "slot2",
      "How often do you visit coffee shops, who do you go with, and what do you usually do while you are there?",
      "얼마나 자주 카페에 가고, 누구와 가며, 거기서 주로 무엇을 하며 시간을 보내시나요?",
      "혼자 갈 때(노트북 작업, 영어 공부, 독서)와 친구와 갈 때(수다, 디저트 사진 찍기) 두 가지 패턴으로 나누어 말해보세요."
    ),
    q(
      "sur_cafe_s2_2",
      "cafe",
      "slot2",
      "Coffee shops are everywhere nowadays. How have cafes and coffee culture in your country changed compared to the past?",
      "요즘은 어디에나 카페가 있습니다. 과거와 비교해 우리나라의 카페와 커피 문화가 어떻게 변했나요?",
      "단순히 커피 마시는 곳에서 카공족(study zone) 공간으로의 변화, 키오스크·사이렌오더 도입, 테이크아웃 저가 커피 붐을 짚어주세요."
    ),
    q(
      "sur_cafe_s2_3",
      "cafe",
      "slot2",
      "Tell me how you first started drinking coffee or going to cafes regularly. Has your taste in drinks changed over time?",
      "처음 커피를 마시거나 카페에 자주 다니게 된 계기는 무엇인가요? 시간이 지나면서 음료 취향도 바뀌었나요?",
      "학생/신입 시절 달달한 모카·프라푸치노로 시작했다가 이제는 깔끔한 아메리카노를 찾게 된 변화 스토리가 아주 효과적입니다."
    ),
    q(
      "sur_cafe_s3_1",
      "cafe",
      "slot3",
      "Tell me about the most recent time you visited a cafe. Where did you go, who were you with, and what did you do there?",
      "가장 최근에 카페에 갔던 경험을 말해주세요. 어디에 누구와 갔고 거기서 무엇을 했나요?",
      "지난 주말 방문한 카페의 구체적인 날씨, 마신 음료, 나눈 대화 주제를 과거 시제로 자연스럽게 풀어주세요."
    ),
    q(
      "sur_cafe_s3_2",
      "cafe",
      "slot3",
      "Have you ever had an unexpected problem or a memorable experience at a cafe, like a wrong order, a spilled drink, or no empty seats? Tell me what happened.",
      "주문 실수, 음료 쏟음, 만석 등 카페에서 겪었던 예상치 못한 문제나 기억에 남는 에피소드를 말해주세요.",
      "음료가 잘못 나왔거나 실수로 엎질렀는데 직원이 친절하게 새로 만들어 주고 쿠키까지 챙겨줘서 감동한 스토리가 말하기 쉽습니다."
    ),
    q(
      "sur_cafe_s3_3",
      "cafe",
      "slot3",
      "Tell me about a really unique or impressive cafe you discovered while traveling or hanging out in another neighborhood.",
      "여행 중이거나 다른 동네에 놀러 갔다가 발견했던 아주 독특하거나 인상적인 카페 경험을 말해주세요.",
      "바다 뷰 루프탑 카페나 한옥 개조 카페를 우연히 들어갔다가 인생 사진을 건진 기억으로 묘사와 과거 경험을 결합하세요."
    ),

    // ==================== SURVEY 4: 영화 관람 (movies) ====================
    q(
      "sur_movie_s1_1",
      "movies",
      "slot1",
      "You indicated that you enjoy watching movies. What kinds of movie genres do you like best, and why do they appeal to you?",
      "영화를 즐겨 보신다고 하셨는데요. 어떤 장르의 영화를 가장 좋아하고 왜 끌리는지 설명해 주세요.",
      "액션·SF(스트레스 해소, 압도적 CG) 또는 로맨틱 코미디·스릴러 등 1~2개 장르와 좋아하는 배우/연출 스타일을 언급하세요."
    ),
    q(
      "sur_movie_s1_2",
      "movies",
      "slot1",
      "Describe the movie theater you usually go to. Where is it located, and what is it like inside?",
      "주로 가는 영화관을 묘사해 주세요. 어디에 있고 내부 시설이나 분위기는 어떤가요?",
      "복합쇼핑몰 내 멀티플렉스, 키오스크 발권기, 고소한 팝콘 냄새, 리클라이너 좌석과 사운드 시스템을 생생히 그려주세요."
    ),
    q(
      "sur_movie_s1_3",
      "movies",
      "slot1",
      "Do you prefer watching movies at a theater or streaming them at home? Compare both ways and explain which one you prefer.",
      "영화관에서 보는 것과 집에서 스트리밍(OTT)으로 보는 것 중 어느 쪽을 선호하시나요? 두 방식을 비교해 설명해 주세요.",
      "대형 스크린·몰입감(극장) vs 일시정지 자유·편한 복장·가성비(홈 스트리밍)를 비교하며 내 취향을 분명히 밝히세요."
    ),
    q(
      "sur_movie_s2_1",
      "movies",
      "slot2",
      "Tell me everything you normally do before, during, and after watching a movie at a theater.",
      "영화관에서 영화를 보기 전, 보는 도중, 그리고 본 후에 주로 하는 행동들을 순서대로 말해주세요.",
      "모바일 앱 명당 예매 → 팝콘·제로콜라 구매 → 영화 관람 → 끝난 뒤 카페나 식당에서 평점·해석 이야기 나누기 순으로 전개하세요."
    ),
    q(
      "sur_movie_s2_2",
      "movies",
      "slot2",
      "How has the way people watch movies changed over the past ten years? Tell me how streaming services have affected moviegoing habits.",
      "지난 10년간 사람들이 영화를 보는 방식이 어떻게 변했나요? 스트리밍 서비스가 영화 관람 습관에 미친 영향을 말해주세요.",
      "티켓 가격 상승과 넷플릭스 등 OTT 대중화로 대작만 극장에 가고 나머지는 스마트폰·TV로 보는 트렌드를 현재완료 시제로 설명하세요."
    ),
    q(
      "sur_movie_s2_3",
      "movies",
      "slot2",
      "How has your taste in movies changed from when you were a child to now? Give me specific examples.",
      "어렸을 때와 지금을 비교하면 영화 취향이 어떻게 달라졌나요? 구체적인 예시를 들어 말해주세요.",
      "어릴 땐 애니메이션·판타지만 봤다면, 지금은 현실적인 드라마·실화 바탕 영화나 스릴러를 즐기게 된 변화를 대조하세요."
    ),
    q(
      "sur_movie_s3_1",
      "movies",
      "slot3",
      "Tell me about the last movie you watched recently. What was the plot about, who did you watch it with, and how did you feel about it?",
      "최근에 본 마지막 영화에 대해 말해주세요. 어떤 줄거리였고 누구와 봤으며 소감은 어땠나요?",
      "줄거리를 길게 설명하려다 시제가 꼬이기 쉬우니 줄거리는 2문장으로 압축하고, 관람 상황과 인상 깊었던 감정 위주로 풀어가세요."
    ),
    q(
      "sur_movie_s3_2",
      "movies",
      "slot3",
      "Tell me about the most unforgettable movie of your life, or a movie that completely exceeded or disappointed your expectations.",
      "인생에서 가장 잊지 못할 영화, 혹은 기대 이상이었거나 반대로 크게 실망했던 영화 관람 경험을 말해주세요.",
      "기대 없이 봤다가 OST와 결말에 소름이 돋아 N차 관람했거나, 소문만 무성해 보러 갔다가 졸았던 에피소드가 좋습니다."
    ),
    q(
      "sur_movie_s3_3",
      "movies",
      "slot3",
      "Have you ever had an annoying or funny incident at a movie theater, such as arriving late, sitting next to a noisy person, or dropping popcorn?",
      "영화관에 늦게 도착했거나, 시끄러운 관객 옆에 앉았거나, 팝콘을 쏟는 등 극장에서 겪은 기억에 남는 해프닝이 있나요?",
      "뒷좌석 발차기나 앞사람 휴대폰 불빛 때문에 집중이 깨졌다가 자리를 옮기거나 정중히 요청했던 일화를 풀어보세요."
    ),

    // ==================== SURVEY 5: 음악 감상 (music) ====================
    q(
      "sur_music_s1_1",
      "music",
      "slot1",
      "You mentioned that you like listening to music. What genres of music do you enjoy listening to, and why?",
      "음악 감상을 좋아한다고 하셨는데요. 어떤 음악 장르를 즐겨 듣고 왜 좋아하는지 말해주세요.",
      "출퇴근길 텐션 올리는 팝/K-Pop과 밤에 마음 진정시키는 어쿠스틱 R&B/로파이(lo-fi) 두 가지로 나누면 할 말이 풍부해집니다."
    ),
    q(
      "sur_music_s1_2",
      "music",
      "slot1",
      "Who is your favorite singer, band, or musician? Tell me all about them, their music style, and why you are a fan.",
      "가장 좋아하는 가수나 밴드, 뮤지션은 누구인가요? 그들의 음악 스타일과 팬이 된 이유를 자세히 말해주세요.",
      "음색, 가사 전달력, 라이브 실력, 그리고 힘들 때 위로받았던 대표곡 하나를 들어 애정을 표현하세요."
    ),
    q(
      "sur_music_s1_3",
      "music",
      "slot1",
      "What devices or apps do you use to listen to music? Tell me why noise-canceling earphones or speakers matter to you.",
      "음악을 들을 때 어떤 기기나 앱을 사용하시나요? 노이즈 캔슬링 이어폰이나 스피커가 왜 중요한지도 설명해 주세요.",
      "무선 노이즈 캔슬링 이어폰(지하철 소음 차단)과 유튜브 뮤직/스포티파이 알고리즘 추천의 편리함을 구체적으로 묘사하세요."
    ),
    q(
      "sur_music_s2_1",
      "music",
      "slot2",
      "When and where do you usually listen to music? Describe your daily music-listening routine.",
      "주로 언제, 어디서 음악을 들으시나요? 일상적인 음악 감상 루틴을 설명해 주세요.",
      "아침 준비할 때, 지하철 출퇴근길, 헬스장 러닝머신 뛸 때, 자기 전 샤워할 때 등 시간대별 플레이리스트 변화를 짚어주세요."
    ),
    q(
      "sur_music_s2_2",
      "music",
      "slot2",
      "How has the way people listen to music changed from the past to the present? Also, has your own taste in music changed?",
      "과거부터 현재까지 사람들이 음악을 듣는 방식이 어떻게 변했나요? 본인의 음악 취향도 달라졌는지 말해주세요.",
      "CD 플레이어·MP3 파일 다운로드 시절에서 스트리밍 구독과 AI 맞춤 플레이리스트로 넘어온 기술 변화를 생생히 대조하세요."
    ),
    q(
      "sur_music_s2_3",
      "music",
      "slot2",
      "How did you first get interested in your favorite singer or genre of music? Tell me how you usually discover new songs.",
      "좋아하는 가수나 음악 장르에 처음 관심을 갖게 된 계기는 무엇이며, 평소 새로운 곡은 어떻게 발굴하시나요?",
      "드라마/영화 OST나 유튜브 알고리즘 쇼츠에서 우연히 듣고 꽂혀서 전곡 정주행하게 되는 패턴을 설명하세요."
    ),
    q(
      "sur_music_s3_1",
      "music",
      "slot3",
      "Have you ever been to a live concert, music festival, or street performance? Tell me everything about a memorable live music experience.",
      "라이브 콘서트나 뮤직 페스티벌, 혹은 버스킹 공연에 가본 적이 있나요? 기억에 남는 라이브 음악 경험을 자세히 말해주세요.",
      "치열했던 티켓팅 → 공연장 열기와 떼창(singing along together) → 귀가 먹먹할 정도의 라이브 감동을 과거 시제로 묘사하세요."
    ),
    q(
      "sur_music_s3_2",
      "music",
      "slot3",
      "Tell me about a particular song that brings back special memories for you. When did you listen to it, and why is it unforgettable?",
      "특별한 추억을 떠올리게 하는 노래 한 곡에 대해 말해주세요. 언제 들었던 곡이고 왜 잊을 수 없나요?",
      "여행지에서 드라이브하며 들었던 곡이나 수험생/취준 시절 버티게 해준 인생곡 에피소드를 감성적으로 풀어보세요."
    ),
    q(
      "sur_music_s3_3",
      "music",
      "slot3",
      "Have you ever forgotten your earphones or had them run out of battery during a long commute or workout? What happened?",
      "장거리 이동이나 운동 중에 이어폰을 놓고 왔거나 배터리가 방전돼서 난감했던 적이 있나요? 무슨 일이 있었나요?",
      "출근길 지하철에서 무선 이어폰 배터리가 나가 평소보다 시간이 두 배로 길게 느껴졌던 현실 공감 에피소드를 활용하세요."
    ),

    // ==================== SURVEY 6: 공원 · 산책 (park) ====================
    q(
      "sur_park_s1_1",
      "park",
      "slot1",
      "You indicated in the survey that you go to parks. Describe your favorite park in detail. Where is it and what can you see there?",
      "서베이에서 공원에 간다고 하셨습니다. 가장 좋아하는 공원이 어디에 있고 거기서 무엇을 볼 수 있는지 자세히 묘사해 주세요.",
      "집 근처 근린공원이나 한강공원을 설정해 산책로, 자전거 도로, 잔디밭, 벤치, 계절별 나무 풍경을 현재 시제로 그려주세요."
    ),
    q(
      "sur_park_s1_2",
      "park",
      "slot1",
      "Why do you like going to parks or taking walks outdoors? How does spending time in nature make you feel?",
      "공원에 가거나 야외 산책을 하는 것을 왜 좋아하시나요? 자연 속에서 시간을 보내면 기분이 어떤가요?",
      "하루 종일 모니터와 스마트폰을 보며 쌓인 눈의 피로와 머릿속 잡생각이 선선한 바람을 맞으면 싹 정리된다는 포인트를 강조하세요."
    ),
    q(
      "sur_park_s1_3",
      "park",
      "slot1",
      "Compare small neighborhood parks near residential areas with huge famous city parks or national parks. How are they different?",
      "집 근처 작은 동네 공원과 크고 유명한 도심 공원(또는 국립공원)을 비교해 주세요. 어떤 차이가 있나요?",
      "접근성·가벼운 밤 산책(동네 공원) vs 피크닉·자전거 대여·축제·탁 트인 강변 뷰(대형 공원)로 깔끔하게 대조하세요."
    ),
    q(
      "sur_park_s2_1",
      "park",
      "slot2",
      "How often do you go to a park, and what do you normally do there? Walk me through your typical visit to the park.",
      "공원에 얼마나 자주 가고 거기서 주로 무엇을 하시나요? 공원에 갈 때의 평범한 루틴을 말해주세요.",
      "편한 운동복 착용 → 테이크아웃 커피 한 잔 들고 산책 → 이어폰으로 음악/팟캐스트 듣기 → 벤치에서 바람 쐬기 순으로 구성하세요."
    ),
    q(
      "sur_park_s2_2",
      "park",
      "slot2",
      "How have public parks in your city changed over the years? What new facilities or improvements have been added?",
      "지난 몇 년간 도시의 공원들이 어떻게 변했나요? 어떤 새로운 시설이나 개선 사항들이 생겼나요?",
      "야간 조명 정비, 야외 운동기구, 반려견 놀이터, 깔끔해진 화장실과 편의점 등 시민 친화적으로 변한 점을 짚어주세요."
    ),
    q(
      "sur_park_s2_3",
      "park",
      "slot2",
      "Does what you do at the park change depending on the season? Compare going to the park in spring or fall versus summer or winter.",
      "계절에 따라 공원에서 하는 활동이 달라지나요? 봄·가을에 공원에 갈 때와 여름·겨울에 갈 때를 비교해 주세요.",
      "봄 벚꽃/가을 단풍 낮 피크닉 vs 한여름 열대야 밤 산책 vs 겨울엔 패딩 입고 짧게 걷는 차이를 묘사하세요."
    ),
    q(
      "sur_park_s3_1",
      "park",
      "slot3",
      "Tell me about a memorable day you spent at a park with friends or family recently. What did you eat and do there?",
      "최근 친구나 가족과 공원에서 보냈던 기억에 남는 하루를 말해주세요. 무엇을 먹고 어떤 활동을 했나요?",
      "돗자리 펴고 배달 치킨·김밥을 먹으며 노을을 보다가 밤바람 맞으며 이야기 나눈 한강/호수공원 피크닉 스토리가 최고입니다."
    ),
    q(
      "sur_park_s3_2",
      "park",
      "slot3",
      "Tell me about an unexpected incident that happened while you were at a park, such as sudden rain, bugs, or meeting someone interesting.",
      "갑작스러운 소나기, 벌레, 혹은 뜻밖의 만남 등 공원에 갔다가 겪었던 예상치 못한 사건을 말해주세요.",
      "화창하던 날 갑자기 소나기가 쏟아져 돗자리를 급히 챙겨 정자나 편의점 처마 밑으로 뛰어갔던 에피소드는 날씨 돌발에도 재활용됩니다!"
    ),
    q(
      "sur_park_s3_3",
      "park",
      "slot3",
      "Tell me about a famous park you visited in another city or country while traveling. What made it stand out?",
      "여행 중 다른 도시나 해외에서 방문했던 유명한 공원에 대해 말해주세요. 어떤 점이 특별했나요?",
      "뉴욕 센트럴파크, 도쿄 신주쿠 교엔, 제주 생태공원 등 여행지의 거대한 자연 스케일과 여유로운 현지인 풍경을 묘사하세요."
    ),

    // ==================== SURVEY 7: 헬스 · 운동 (fitness) ====================
    q(
      "sur_fit_s1_1",
      "fitness",
      "slot1",
      "You indicated that you work out or go to a fitness center. Describe the gym or place where you exercise in detail.",
      "운동을 하거나 헬스장에 다닌다고 하셨습니다. 운동하시는 헬스장이나 장소를 자세히 묘사해 주세요.",
      "집에서 걸어서 5분 거리, 러닝머신·프리웨이트 존·스트레칭 매트 구성, 깔끔한 샤워실과 활기찬 음악 분위기를 그려주세요."
    ),
    q(
      "sur_fit_s1_2",
      "fitness",
      "slot1",
      "What kinds of exercises do you focus on, and why is working out important to you?",
      "주로 어떤 종류의 운동에 집중하시며, 본인에게 운동이 왜 중요한지 설명해 주세요.",
      "체력 유지, 거북목·어깨 결림 완화, 퇴근 후 스트레스 해소와 숙면에 큰 도움이 된다는 현실적인 이유를 들어보세요."
    ),
    q(
      "sur_fit_s1_3",
      "fitness",
      "slot1",
      "Do you prefer working out indoors at a gym or exercising outdoors like running in a park? Compare the two and share your preference.",
      "실내 헬스장 운동과 야외 공원 러닝 같은 야외 운동 중 어느 쪽을 선호하시나요? 두 가지를 비교해 말해주세요.",
      "날씨·미세먼지 무관하게 기구 운동 가능(헬스장) vs 상쾌한 공기와 지루하지 않은 풍경(야외 러닝)을 비교해 보세요."
    ),
    q(
      "sur_fit_s2_1",
      "fitness",
      "slot2",
      "Tell me step by step what your typical workout routine looks like from the moment you arrive until you finish.",
      "운동하러 도착한 순간부터 끝날 때까지의 평소 운동 루틴을 단계별로 설명해 주세요.",
      "운동복 환복 → 10분 가벼운 스트레칭·워밍업 → 30분 근력 운동 → 20분 유산소 러닝 → 단백질 쉐이크와 샤워 순으로 말하세요."
    ),
    q(
      "sur_fit_s2_2",
      "fitness",
      "slot2",
      "How did you first start working out regularly? Have your fitness habits or goals changed compared to the past?",
      "처음 규칙적으로 운동을 시작하게 된 계기는 무엇인가요? 과거와 비교해 운동 습관이나 목표가 어떻게 달라졌나요?",
      "체력 저하·건강검진 결과 때문에 억지로 시작했지만, 이제는 외모보다 컨디션 관리와 멘탈 케어를 위해 꾸준히 한다는 흐름이 좋습니다."
    ),
    q(
      "sur_fit_s2_3",
      "fitness",
      "slot2",
      "People seem much more interested in fitness nowadays. How have workout trends in your country changed in recent years?",
      "요즘 사람들이 운동에 훨씬 관심이 많아진 것 같습니다. 최근 몇 년간 우리나라의 운동 트렌드가 어떻게 변했나요?",
      "24시간 무인/스마트 헬스장, 필라테스·러닝크루 열풍, 스마트워치로 심박수·칼로리 기록하는 문화를 소개하세요."
    ),
    q(
      "sur_fit_s3_1",
      "fitness",
      "slot3",
      "Tell me about a time when you felt really proud of achieving a fitness goal, or when working out made a noticeable difference in your life.",
      "운동 목표를 달성해 뿌듯했거나, 운동 덕분에 삶에 눈에 띄는 긍정적 변화를 경험했던 일화를 말해주세요.",
      "처음엔 10분만 뛰어도 숨이 찼는데 석 달 꾸준히 한 뒤 5km를 쉬지 않고 완주했을 때의 성취감을 생생히 전달하세요."
    ),
    q(
      "sur_fit_s3_2",
      "fitness",
      "slot3",
      "Have you ever gotten sore muscles, a minor injury, or pushed yourself too hard while exercising? Tell me what happened.",
      "운동하다가 심한 근육통을 겪었거나 가벼운 부상을 입는 등 무리했던 경험이 있나요? 무슨 일이 있었는지 말해주세요.",
      "오랜만에 하체 운동(스쿼트)을 욕심내서 했다가 다음 날 계단을 못 내려가서 난감했던 에피소드는 자연스러운 유머까지 챙길 수 있습니다."
    ),
    q(
      "sur_fit_s3_3",
      "fitness",
      "slot3",
      "Tell me about a time you signed up for a gym or class and had an unexpected problem, or ended up not going as much as planned.",
      "헬스장이나 운동 강좌를 등록했다가 예상치 못한 문제가 생겼거나 계획만큼 못 나갔던 경험을 말해주세요.",
      "새해 결심으로 1년 회원권을 끊었다가 야근과 귀차니즘으로 기부천사가 된 뒤 다시 마음 다잡은 경험담이 현실감 넘칩니다."
    ),

    // ==================== SURVEY 8: 쇼핑 (shopping) ====================
    q(
      "sur_shop_s1_1",
      "shopping",
      "slot1",
      "Tell me about your favorite shopping mall, department store, or online store. What do they sell and why do you like shopping there?",
      "가장 좋아하는 쇼핑몰, 백화점 또는 온라인 스토어에 대해 말해주세요. 무엇을 팔고 왜 그곳을 좋아하는지 설명해 주세요.",
      "복합쇼핑몰(쇼핑·맛집·영화관 올인원, 날씨 영향 없음) 또는 단골 패션/새벽배송 앱의 편리함을 구체적으로 묘사하세요."
    ),
    q(
      "sur_shop_s1_2",
      "shopping",
      "slot1",
      "Some people prefer shopping online, while others enjoy visiting offline stores in person. Which one do you prefer and why?",
      "온라인 쇼핑을 선호하는 사람도 있고 오프라인 매장에 직접 가는 걸 즐기는 사람도 있습니다. 어느 쪽을 선호하고 이유는 무엇인가요?",
      "생필품·가전은 최저가 비교와 리뷰 확인이 쉬운 온라인, 옷·신발은 핏과 소재 확인을 위해 오프라인으로 나눈다고 답하면 논리적입니다."
    ),
    q(
      "sur_shop_s1_3",
      "shopping",
      "slot1",
      "What kinds of items do you enjoy spending money on the most? Tell me about what you look for when buying them.",
      "주로 어떤 품목에 돈 쓰는 것을 가장 좋아하시나요? 구매할 때 중점적으로 보는 기준은 무엇인가요?",
      "옷·신발, 테크 가젯, 혹은 맛있는 식재료 중 하나를 골라 디자인·가성비·실용성 기준을 설명하세요."
    ),
    q(
      "sur_shop_s2_1",
      "shopping",
      "slot2",
      "How do you usually shop? Walk me through your typical shopping process from deciding to buy something to paying for it.",
      "평소 어떻게 쇼핑하시나요? 살 물건을 고르는 순간부터 결제하기까지의 전형적인 쇼핑 과정을 설명해 주세요.",
      "위시리스트 담기 → 유튜브/포토 리뷰 꼼꼼히 확인 → 쿠폰·카드 할인 비교 → 간편결제로 주문 완료 과정을 단계별로 풀어가세요."
    ),
    q(
      "sur_shop_s2_2",
      "shopping",
      "slot2",
      "How have people's shopping habits in your country changed compared to ten years ago? Tell me about those major changes.",
      "10년 전과 비교해 우리나라 사람들의 쇼핑 습관이 어떻게 달라졌나요? 주요 변화들을 말해주세요.",
      "대형마트 주말 장보기에서 모바일 당일·새벽배송으로의 전환, 현금 없는 페이 결제, 라이브 커머스 활성화를 짚어주세요."
    ),
    q(
      "sur_shop_s2_3",
      "shopping",
      "slot2",
      "Do you usually shop alone or with friends and family? Compare the two and tell me how your shopping habits work.",
      "주로 혼자 쇼핑하시나요, 아니면 친구·가족과 함께 하시나요? 두 경우를 비교해 본인의 쇼핑 스타일을 말해주세요.",
      "빠르게 필요한 것만 살 땐 혼자가 편하고, 아울렛 구경하며 객관적 코디 조언을 구할 땐 친구와 가는 패턴을 비교하세요."
    ),
    q(
      "sur_shop_s3_1",
      "shopping",
      "slot3",
      "Tell me about the best purchase you have made recently. What did you buy, why did you buy it, and why are you so satisfied with it?",
      "최근에 가장 잘 샀다고 생각하는 물건에 대해 말해주세요. 무엇을 왜 샀고 어떤 점이 만족스러운가요?",
      "무선 이어폰, 커피머신, 편한 러닝화 등 삶의 질을 높여준 아이템 하나를 골라 구매 배경과 매일 잘 쓰는 모습을 말하세요."
    ),
    q(
      "sur_shop_s3_2",
      "shopping",
      "slot3",
      "Have you ever bought something that turned out to be the wrong size, defective, or totally different from the photos? How did you deal with it?",
      "사이즈가 안 맞거나 불량이거나 사진과 너무 다른 물건을 산 적이 있나요? 어떻게 대처했는지 말해주세요.",
      "온라인으로 산 자켓/이어폰이 불량이어서 고객센터 앱으로 교환·환불 신청하고 택배 수거로 해결한 과정을 명확히 설명하세요."
    ),
    q(
      "sur_shop_s3_3",
      "shopping",
      "slot3",
      "Tell me about a time when you went shopping during a big sale event and it was super crowded or sold out.",
      "대형 세일 기간에 쇼핑하러 갔다가 사람이 너무 많았거나 원하는 물건이 품절되었던 경험을 말해주세요.",
      "블랙프라이데이나 주말 아울렛 세일 때 주차와 계산 줄에 지쳤지만 득템해서 뿌듯했던(혹은 온라인으로 재주문한) 스토리를 활용하세요."
    ),

    // ==================== SURVEY 9: 국내여행 (domestic_travel) ====================
    q(
      "sur_dom_s1_1",
      "domestic_travel",
      "slot1",
      "You indicated that you take domestic trips. Describe one of your favorite travel destinations within your country and why people love visiting it.",
      "국내여행을 다니신다고 하셨습니다. 국내에서 가장 좋아하는 여행지 한 곳을 묘사하고 사람들이 왜 그곳을 좋아하는지 말해주세요.",
      "제주도, 부산, 강릉 중 한 곳을 정해 에메랄드빛 바다, 해산물·로컬 맛집, 세련된 오션뷰 카페와 산책 코스를 묘사하세요."
    ),
    q(
      "sur_dom_s1_2",
      "domestic_travel",
      "slot1",
      "Do you prefer traveling to beaches, mountains, or bustling cities? Explain what kind of domestic trip suits you best.",
      "바다, 산, 번화한 도시 중 어떤 국내 여행지를 가장 선호하시나요? 본인에게 가장 잘 맞는 여행 스타일을 설명해 주세요.",
      "탁 트인 파도 소리를 들으며 멍하니 쉬는 바다 여행(또는 맛집·교통이 편한 해안 도시 부산/강릉)으로 연결하면 쉽습니다."
    ),
    q(
      "sur_dom_s1_3",
      "domestic_travel",
      "slot1",
      "What are the advantages of traveling domestically compared to going abroad? Tell me why domestic trips are appealing.",
      "해외여행과 비교했을 때 국내여행만의 장점은 무엇인가요? 국내여행이 매력적인 이유를 말해주세요.",
      "비자·환전·시차 부담 없음, KTX로 2~3시간이면 도착해 주말 1박 2일로도 충분히 다녀올 수 있는 기동성을 강조하세요."
    ),
    q(
      "sur_dom_s2_1",
      "domestic_travel",
      "slot2",
      "What do you usually do to prepare before going on a domestic trip? Tell me what you plan and pack in your bag.",
      "국내여행을 떠나기 전 주로 어떤 준비를 하시나요? 일정 계획과 가방에 챙기는 물건들을 설명해 주세요.",
      "KTX/숙소 예약 → 지도 앱에 맛집·카페 핀 저장 → 충전기·보조배터리·세면도구·여벌 옷 가볍게 패킹하는 루틴을 말하세요."
    ),
    q(
      "sur_dom_s2_2",
      "domestic_travel",
      "slot2",
      "How has the way people enjoy domestic travel in your country changed compared to the past?",
      "과거와 비교해 우리나라 사람들이 국내여행을 즐기는 방식이 어떻게 변했나요?",
      "유명 관광지 도장 깨기식 단체 여행에서 호캉스, 한 달 살기, 로컬 골목 맛집·감성 숙소 중심의 힐링 여행으로 바뀐 흐름을 짚어주세요."
    ),
    q(
      "sur_dom_s2_3",
      "domestic_travel",
      "slot2",
      "When traveling to another city in your country, how do you usually get there? Compare driving a car and taking an express train or bus.",
      "국내 다른 도시로 여행 갈 때 주로 어떤 교통수단을 이용하시나요? 자가용 운전과 KTX·고속버스를 비교해 주세요.",
      "고속도로 정체 없이 정시 도착하는 KTX vs 현지에서 구석구석 이동하기 편한 렌터카/자가용 장단점을 비교하세요."
    ),
    q(
      "sur_dom_s3_1",
      "domestic_travel",
      "slot3",
      "Tell me about the most memorable domestic trip you have taken. Where did you go, who did you go with, and what made it unforgettable?",
      "지금까지 다녀온 국내여행 중 가장 기억에 남는 여행에 대해 말해주세요. 어디에 누구와 갔고 왜 잊을 수 없나요?",
      "계절·동행 → 인상 깊었던 해변 드라이브나 야경 → 현지에서 먹은 인생 음식 → 재충전된 기분 순으로 스토리텔링하세요."
    ),
    q(
      "sur_dom_s3_2",
      "domestic_travel",
      "slot3",
      "Tell me about an unexpected problem you experienced during a domestic trip, such as bad weather, heavy traffic, or a booking mistake.",
      "악천후, 심한 교통체증, 예약 실수 등 국내여행 도중 겪었던 예상치 못한 돌발 상황과 대처 과정을 말해주세요.",
      "바다 보러 갔는데 폭우가 내려 야외 일정을 취소하고 오션뷰 카페와 실내 수산시장 먹방으로 바꿨더니 오히려 더 좋았다는 반전 스토리가 유용합니다."
    ),
    q(
      "sur_dom_s3_3",
      "domestic_travel",
      "slot3",
      "Tell me about a spontaneous trip you took without much planning. Where did you end up going and how did it turn out?",
      "별다른 계획 없이 즉흥적으로 떠났던 여행 경험을 말해주세요. 어디로 갔고 결과는 어땠나요?",
      "금요일 퇴근 후 답답해서 즉흥적으로 강릉/속초행 기차를 예매해 당일치기 바다와 순두부/회만 먹고 온 일화를 생동감 있게 그려보세요."
    ),

    // ==================== SURVEY 10: 해외여행 (overseas_travel) ====================
    q(
      "sur_ovr_s1_1",
      "overseas_travel",
      "slot1",
      "You indicated that you travel overseas. Which foreign country or city would you most like to visit or revisit, and why?",
      "해외여행을 하신다고 선택하셨습니다. 가장 가보고 싶거나 다시 방문하고 싶은 해외 국가·도시는 어디이며 그 이유는 무엇인가요?",
      "일본(도쿄/오사카 미식·가까운 거리), 동남아(휴양 리조트), 유럽(역사적 건축물) 중 한 곳을 골라 매력 포인트를 설명하세요."
    ),
    q(
      "sur_ovr_s1_2",
      "overseas_travel",
      "slot1",
      "What do you enjoy most when traveling to another country? Is it sightseeing, trying local food, or experiencing a different culture?",
      "해외여행을 할 때 가장 즐기는 요소는 무엇인가요? 관광명소 구경, 현지 음식 탐방, 이색 문화 체험 중 무엇인지 설명해 주세요.",
      "야시장·현지 로컬 식당 투어와 슈퍼마켓 구경을 통해 그 나라의 실제 일상을 느끼는 즐거움을 이야기하면 자연스럽습니다."
    ),
    q(
      "sur_ovr_s1_3",
      "overseas_travel",
      "slot1",
      "Do you prefer independent free travel or guided package tours when going abroad? Compare both options.",
      "해외에 갈 때 자유여행과 패키지여행 중 어느 쪽을 선호하시나요? 두 방식을 비교해 말해주세요.",
      "내 템포대로 카페·골목을 누비는 자유여행 선호(단, 부모님 동반 시 교통·언어가 편한 패키지도 장점 있음)로 균형 있게 답하세요."
    ),
    q(
      "sur_ovr_s2_1",
      "overseas_travel",
      "slot2",
      "Tell me everything you need to prepare before taking an overseas trip, from booking flights to heading to the airport.",
      "항공권 예매부터 공항으로 출발하기 전까지 해외여행을 떠나기 위해 준비해야 하는 과정들을 순서대로 말해주세요.",
      "여권 유효기간 확인 → 항공·숙소 예약 → 로밍/eSIM·트래블카드 환전 → 돼지코 어댑터·상비약 챙기기 순으로 말하면 막힘없습니다."
    ),
    q(
      "sur_ovr_s2_2",
      "overseas_travel",
      "slot2",
      "How has international travel changed compared to the past? Think about smartphones, translation apps, or airport procedures.",
      "과거와 비교해 해외여행 방식이 어떻게 달라졌나요? 스마트폰, 번역 앱, 공항 수속 등을 떠올려 말해주세요.",
      "종이 지도·가이드북 대신 구글맵·실시간 AI 번역기·eSIM·모바일 체크인·트래블월렛 카드로 훨씬 쉬워진 변화를 대조하세요."
    ),
    q(
      "sur_ovr_s2_3",
      "overseas_travel",
      "slot2",
      "What do you usually do at the airport and on the airplane during a flight? Walk me through your airport-to-flight routine.",
      "공항에 도착해서부터 비행기 탑승 중에 주로 무엇을 하시나요? 공항과 기내에서의 루틴을 설명해 주세요.",
      "일찍 도착해 수하물 위탁 → 면세점 구경·라운지/식사 → 기내 영화 다운로드 시청 및 기내식 즐기기 순으로 전개하세요."
    ),
    q(
      "sur_ovr_s3_1",
      "overseas_travel",
      "slot3",
      "Tell me about the first or most unforgettable overseas trip you ever took. Where did you go and what left the strongest impression on you?",
      "생애 첫 해외여행이나 가장 잊지 못할 해외여행에 대해 말해주세요. 어디에 갔고 무엇이 가장 강렬한 인상을 남겼나요?",
      "공항에 내렸을 때의 낯선 공기와 간판, 현지 첫 끼니의 감동, 밤거리 풍경을 과거 시제와 감각 동사로 생생히 묘사하세요."
    ),
    q(
      "sur_ovr_s3_2",
      "overseas_travel",
      "slot3",
      "Have you ever faced a problem while traveling abroad, such as a language barrier, getting lost, flight delay, or losing an item? Tell me what happened.",
      "언어 장벽, 길 잃음, 항공편 지연, 분실 등 해외여행 중 겪었던 당황스러운 문제와 해결 과정을 말해주세요.",
      "배터리가 간당간당한 상태에서 지하철을 반대로 탔거나 메뉴판을 못 읽어 번역기 앱과 바디랭귀지로 해결한 일화가 말하기 좋습니다."
    ),
    q(
      "sur_ovr_s3_3",
      "overseas_travel",
      "slot3",
      "Tell me about a kind local person or fellow traveler you met while traveling in another country.",
      "해외여행 중 만났던 친절한 현지인이나 동료 여행자에 대한 기억을 말해주세요.",
      "무거운 캐리어를 들고 계단 앞에서 헤맬 때 현지인이 먼저 다가와 들어주고 길까지 직접 안내해 줘서 그 나라에 좋은 인상을 갖게 된 이야기를 풀어보세요."
    ),

    // ==================== SURVEY 11: 집에서 보내는 휴가 (staycation) ====================
    q(
      "sur_stay_s1_1",
      "staycation",
      "slot1",
      "You indicated that you sometimes spend your vacations at home. Why do you choose to stay home during a vacation instead of traveling far away?",
      "휴가를 집에서 보내기도 한다고 선택하셨습니다. 멀리 여행 가는 대신 집에서 휴가를 보내는 이유를 설명해 주세요.",
      "성수기 바가지요금·교통체증·짐 싸는 피로 없이 온전히 내 침대와 소파에서 에너지를 100% 충전할 수 있다는 장점을 강조하세요."
    ),
    q(
      "sur_stay_s1_2",
      "staycation",
      "slot1",
      "Describe your ideal staycation day at home. What makes staying at home feel like a real vacation for you?",
      "집에서 보내는 이상적인 휴가 하루를 묘사해 주세요. 어떤 요소들이 집에서의 휴식을 진짜 휴가처럼 느껴지게 하나요?",
      "알람 끄고 늦잠 자기, 에어컨/보일러 쾌적하게 틀기, 밀린 OTT 시리즈 정주행, 평소 안 시키던 맛있는 배달 음식 조합을 그려주세요."
    ),
    q(
      "sur_stay_s1_3",
      "staycation",
      "slot1",
      "Compare going on a busy sightseeing trip with having a quiet staycation at home. What are the pros and cons of each?",
      "바쁘게 돌아다니는 관광 여행과 집에서 조용히 쉬는 홈캉스를 비교해 각각의 장단점을 말해주세요.",
      "새로운 자극과 추억(여행) vs 비용 절약과 완벽한 체력 회복(집콕 휴가, 단 너무 길어지면 살짝 심심할 수 있음)으로 대조하세요."
    ),
    q(
      "sur_stay_s2_1",
      "staycation",
      "slot2",
      "When you take a few days off to rest at home, how do you typically spend your morning, afternoon, and night?",
      "며칠 휴가를 내어 집에서 쉴 때 아침, 오후, 밤 시간을 주로 어떻게 보내시나요?",
      "오전(늦잠·브런치·환기) → 오후(동네 카페 산책 또는 밀린 방 정리·게임/독서) → 밤(맥주 한 캔과 영화 정주행) 타임라인으로 구성하세요."
    ),
    q(
      "sur_stay_s2_2",
      "staycation",
      "slot2",
      "More and more people enjoy staycations nowadays. How has the perception or way of resting at home changed compared to the past?",
      "요즘 집콕 휴가(홈캉스)를 즐기는 사람들이 많아졌습니다. 과거와 비교해 집에서 쉬는 문화나 인식이 어떻게 변했나요?",
      "예전엔 휴가 때 안 떠나면 아깝다고 여겼지만, 대형 TV·OTT·배달앱·홈카페 기기 발달로 집 자체가 최고의 엔터테인먼트 공간이 된 점을 설명하세요."
    ),
    q(
      "sur_stay_s2_3",
      "staycation",
      "slot2",
      "Do you prepare anything in advance before starting a staycation at home, like stocking up on snacks or making a watchlist?",
      "집에서 휴가를 보내기 전에 간식을 쟁여두거나 볼 영화 목록을 짜는 등 미리 준비하는 것들이 있나요?",
      "휴가 전날 방 청소를 싹 해두고, 마트/새벽배송으로 과일·간식·음료를 채워 넣으며 보고 싶었던 드라마 리스트를 저장해 두는 루틴을 말하세요."
    ),
    q(
      "sur_stay_s3_1",
      "staycation",
      "slot3",
      "Tell me about the most relaxing or memorable vacation you spent at home recently. What did you do during those days?",
      "최근 집에서 보냈던 가장 편안하거나 기억에 남는 휴가 경험을 말해주세요. 그 기간 동안 무엇을 하셨나요?",
      "바쁜 프로젝트/시험이 끝난 직후 사흘간 휴대폰 알림을 꺼두고 푹 자며 원기 회복했던 경험을 과거 시제로 풀어내세요."
    ),
    q(
      "sur_stay_s3_2",
      "staycation",
      "slot3",
      "Tell me about a time when you originally planned to travel somewhere for vacation, but ended up staying home instead. Why did your plans change?",
      "원래는 어디론가 여행을 가려다가 계획이 바뀌어 집에서 휴가를 보내게 되었던 경험을 말해주세요. 왜 계획이 바뀌었나요?",
      "태풍/폭우 예보나 동행의 급한 일정(또는 감기 기운) 때문에 취소하고 집에서 쉬었는데 오히려 돈도 아끼고 푹 쉬었다는 전개가 매끄럽습니다."
    ),
    q(
      "sur_stay_s3_3",
      "staycation",
      "slot3",
      "Have you ever wasted a whole holiday at home just sleeping or scrolling on your phone and regretted it afterward? Tell me what happened.",
      "휴일에 집에서 잠만 자거나 스마트폰만 보다가 허무하게 보내고 아쉬워했던 적이 있나요? 무슨 일이 있었나요?",
      "낮밤이 바뀌어 유튜브 쇼츠만 보다 연휴 마지막 날 밤에 '벌써 내일 출근이라니!' 하고 후회했던 솔직한 에피소드로 웃음을 줘보세요."
    ),

    // ==================== SURVEY 12: 맛집 · 요리 (food_cooking) ====================
    q(
      "sur_food_s1_1",
      "food_cooking",
      "slot1",
      "Tell me about your favorite restaurant that you love going to. What kind of food do they serve, and what is the atmosphere like?",
      "즐겨 찾는 단골 식당에 대해 말해주세요. 어떤 음식을 팔고 식당 분위기는 어떤가요?",
      "삼겹살집(지글거리는 소리, 활기찬 분위기)이나 아늑한 파스타/일식당 중 한 곳의 시그니처 메뉴와 친절한 서비스를 묘사하세요."
    ),
    q(
      "sur_food_s1_2",
      "food_cooking",
      "slot1",
      "What is your favorite dish to eat or cook at home? Tell me what ingredients go into it and why you love its taste.",
      "가장 즐겨 먹거나 집에서 직접 해 먹는 요리는 무엇인가요? 어떤 재료가 들어가고 왜 그 맛을 좋아하는지 말해주세요.",
      "김치찌개·김치볶음밥·알리오올리오 파스타 등 익숙한 메뉴의 재료와 얼큰하거나 고소한 풍미(comfort food)를 쉽게 풀어가세요."
    ),
    q(
      "sur_food_s1_3",
      "food_cooking",
      "slot1",
      "Do you prefer cooking meals at home, ordering food delivery, or dining out at restaurants? Compare them and share your preference.",
      "집밥 요리, 배달 음식 주문, 식당 외식 중 어느 쪽을 가장 선호하시나요? 비교해서 본인의 선택을 말해주세요.",
      "평일엔 건강과 절약을 위해 간단한 집밥/밀키트, 금요일 저녁이나 친구 모임 땐 설거지 걱정 없는 외식/배달로 나누어 답하세요."
    ),
    q(
      "sur_food_s2_1",
      "food_cooking",
      "slot2",
      "How do you usually prepare meals at home? Walk me through step by step how you make one of your go-to dishes.",
      "평소 집에서 식사를 어떻게 준비하시나요? 자주 만드는 요리 한 가지의 조리 과정을 단계별로 설명해 주세요.",
      "프라이팬에 올리브유·마늘 볶기 → 재료 투하 및 간 맞추기 → 플레이팅까지 4~5단계로 간단명료하게 연결어(First, Next, Finally)를 쓰세요."
    ),
    q(
      "sur_food_s2_2",
      "food_cooking",
      "slot2",
      "How have eating habits, meal kits, or food delivery culture in your country changed over recent years?",
      "최근 몇 년간 우리나라의 식습관이나 밀키트, 배달 음식 문화가 어떻게 변했나요?",
      "1인 가구 증가로 소포장 식재료·밀키트가 흔해졌고, 배달 앱으로 커피부터 회까지 30분 내로 받는 변화를 짚어주세요."
    ),
    q(
      "sur_food_s2_3",
      "food_cooking",
      "slot2",
      "How do you usually find good restaurants? Tell me what you check before visiting a new place to eat.",
      "평소 맛집을 어떻게 찾으시나요? 새로운 식당에 가기 전에 무엇을 확인하는지 말해주세요.",
      "인스타그램 릴스나 네이버/카카오맵 별점·영수증 리뷰를 교차 확인하고, 웨이팅 앱(캐치테이블 등)으로 줄 서는 요즘 루틴을 설명하세요."
    ),
    q(
      "sur_food_s3_1",
      "food_cooking",
      "slot3",
      "Tell me about a memorable meal you had at a restaurant for a special occasion, or a famous place where you waited in a long line.",
      "특별한 날 식당에서 했던 기억에 남는 식사, 혹은 긴 줄을 서서 먹었던 유명 맛집 경험을 말해주세요.",
      "생일/기념일 식사나 1시간 웨이팅 끝에 먹은 맛집 음식이 첫입 먹자마자 기다린 보람이 있었다는 스토리로 구성하세요."
    ),
    q(
      "sur_food_s3_2",
      "food_cooking",
      "slot3",
      "Have you ever tried cooking something new and failed, or had a funny mistake in the kitchen? Tell me what happened.",
      "새로운 요리에 도전했다가 실패했거나 주방에서 겪었던 재미있는 실수담이 있나요? 무슨 일이 있었는지 말해주세요.",
      "유튜브 레시피만 믿고 도전했다가 불 조절 실패로 태우거나 소금·설탕 양을 착각해 결국 배달 치킨을 시켰다는 일화가 활용도 만점입니다."
    ),
    q(
      "sur_food_s3_3",
      "food_cooking",
      "slot3",
      "Tell me about a disappointing experience you had with a restaurant or food delivery, such as bad service, late delivery, or missing items.",
      "불친절한 서비스, 배달 지연, 메뉴 누락 등 식당이나 배달 음식에서 겪었던 실망스러운 경험을 말해주세요.",
      "배고픈 금요일 밤 배달이 1시간 넘게 늦고 소스까지 빠졌지만 고객센터를 통해 부분 환불받았던 현실 경험을 풀어보세요."
    ),

    // ==================== UNEXPECTED 1: 호텔 (hotel) ====================
    q(
      "unx_hotel_s1_1",
      "hotel",
      "slot1",
      "Tell me about hotels in your country. What kinds of hotels are popular, and what facilities do they usually offer?",
      "우리나라의 호텔들에 대해 말해주세요. 어떤 종류의 호텔들이 인기 있고 주로 어떤 부대시설을 갖추고 있나요?",
      "도심 비즈니스 호텔부터 오션뷰/루프탑 수영장·조식 뷔페·피트니스를 갖춘 호캉스(hotel staycation) 호텔까지 묘사하세요."
    ),
    q(
      "unx_hotel_s1_2",
      "hotel",
      "slot1",
      "Describe the best hotel you have ever stayed at. Where was it located and what did the room and lobby look like?",
      "지금까지 묵었던 호텔 중 가장 좋았던 곳을 묘사해 주세요. 어디에 있었고 로비와 객실 모습은 어땠나요?",
      "고급스러운 로비 향기, 폭신한 화이트 침구(crisp white bedding), 통창 너머 야경이나 바다 뷰를 감각적으로 그려주세요."
    ),
    q(
      "unx_hotel_s2_1",
      "hotel",
      "slot2",
      "What do you usually do from the moment you check into a hotel until you check out? Describe your typical routine at a hotel.",
      "호텔에 체크인하는 순간부터 체크아웃할 때까지 주로 무엇을 하시나요? 호텔에서의 전형적인 루틴을 말해주세요.",
      "체크인 후 방 컨디션 구경·사진 → 수영장/라운지 이용 → 밤에 룸서비스나 야식 → 다음 날 아침 조식 뷔페 챙겨 먹기 순으로 말하세요."
    ),
    q(
      "unx_hotel_s2_2",
      "hotel",
      "slot2",
      "What factors are most important to you when choosing and booking a hotel? Walk me through how you pick a place to stay.",
      "호텔을 고르고 예약할 때 가장 중요하게 보는 기준은 무엇인가요? 숙소를 고르는 과정을 설명해 주세요.",
      "역세권 위치, 실제 투숙객 청결도 후기, 조식 퀄리티, 가성비를 숙박 앱에서 비교해 예약하는 과정을 단계별로 설명하세요."
    ),
    q(
      "unx_hotel_s3_1",
      "hotel",
      "slot3",
      "Tell me about a memorable stay you had at a hotel with family or friends. What made that experience so special?",
      "가족이나 친구와 호텔에 묵었던 기억에 남는 경험을 말해주세요. 무엇이 그 경험을 특별하게 만들었나요?",
      "생일이나 연말 기념 호캉스에서 운 좋게 룸 업그레이드를 받거나 야간 수영장·조식을 만끽했던 일화가 좋습니다."
    ),
    q(
      "unx_hotel_s3_2",
      "hotel",
      "slot3",
      "Have you ever had an unexpected problem while staying at a hotel, such as noisy neighbors, a room issue, or a booking mix-up? How was it resolved?",
      "옆방 소음, 객실 시설 문제, 예약 착오 등 호텔 투숙 중 겪었던 예상치 못한 문제와 해결 과정을 말해주세요.",
      "에어컨/온수 문제나 복도 소음 때문에 프런트 데스크에 전화해 더 조용하고 넓은 방으로 교체받았던 에피소드로 깔끔히 해결하세요."
    ),

    // ==================== UNEXPECTED 2: 은행 · 금융 (bank) ====================
    q(
      "unx_bank_s1_1",
      "bank",
      "slot1",
      "Describe a bank near your home or office. Where is it located and what does it look like inside?",
      "집이나 직장 근처에 있는 은행을 묘사해 주세요. 어디에 있고 내부 모습은 어떤가요?",
      "번화가 사거리 1~2층 위치, ATM 코너, 번호표 키오스크, 대기 좌석과 창구 직원들이 나란히 앉아 있는 깔끔한 풍경을 묘사하세요."
    ),
    q(
      "unx_bank_s1_2",
      "bank",
      "slot1",
      "Which bank or mobile banking app do you mainly use, and why do you prefer using it over others?",
      "주로 이용하는 은행이나 모바일 뱅킹 앱은 무엇이며, 왜 다른 곳보다 선호하시는지 설명해 주세요.",
      "공인인증서 없이 지문·얼굴 인식으로 3초 만에 송금되고 수수료가 무료인 인터넷 전문은행/모바일 뱅킹 앱의 직관성을 강조하세요."
    ),
    q(
      "unx_bank_s2_1",
      "bank",
      "slot2",
      "How do people in your country usually handle banking tasks nowadays? Compare visiting a bank in person with using mobile banking.",
      "요즘 우리나라 사람들은 은행 업무를 주로 어떻게 처리하나요? 직접 창구에 방문하는 것과 모바일 뱅킹을 비교해 주세요.",
      "과거엔 점심시간을 쪼개 번호표를 뽑고 기다렸지만, 요즘은 계좌 개설·이체·환전까지 99% 스마트폰 앱으로 끝내는 변화를 대조하세요."
    ),
    q(
      "unx_bank_s2_2",
      "bank",
      "slot2",
      "Tell me step by step what you do when you actually have to visit a bank branch or use an ATM in person.",
      "직접 은행 지점에 방문하거나 ATM을 이용해야 할 때 하는 과정을 단계별로 설명해 주세요.",
      "신분증 챙기기 → 번호표 발급 및 대기 → 창구에서 서류 서명 및 비밀번호 입력(혹은 해외여행용 외화 수령) 순으로 풀어가세요."
    ),
    q(
      "unx_bank_s3_1",
      "bank",
      "slot3",
      "Tell me about the last time you had to go to a bank in person, or when you opened your first bank account or credit card.",
      "가장 최근에 은행 지점에 직접 갔던 경험이나, 첫 통장·카드를 만들었던 기억을 말해주세요.",
      "전월세 대출 서류, 한도 해제, 혹은 분실 카드 재발급 때문에 점심시간에 급히 은행에 다녀온 현실 경험이 가장 말하기 편합니다."
    ),
    q(
      "unx_bank_s3_2",
      "bank",
      "slot3",
      "Have you ever had a frustrating problem with banking, like losing a card, forgetting a password, or sending money to the wrong person?",
      "카드 분실, 비밀번호 오류, 착오 송금 등 금융·은행 이용 중 당황스러웠던 경험이 있나요? 어떻게 해결했나요?",
      "지갑/카드를 잃어버려 결제 알림 보고 깜짝 놀라 앱으로 즉시 분실 신고(정지)를 걸고 재발급받았던 에피소드를 활용하세요."
    ),

    // ==================== UNEXPECTED 3: 기술 · 스마트폰 (technology) ====================
    q(
      "unx_tech_s1_1",
      "technology",
      "slot1",
      "Tell me about the piece of technology or electronic device you use the most every day. What does it look like and why can't you live without it?",
      "매일 가장 많이 사용하는 전자기기나 기술 제품에 대해 말해주세요. 어떻게 생겼고 왜 그것 없이는 살 수 없나요?",
      "스마트폰(메신저, 금융, 대중교통 카드, 카메라 올인원)의 디자인과 하루 일과 속 필수성을 구체적으로 설명하세요."
    ),
    q(
      "unx_tech_s1_2",
      "technology",
      "slot1",
      "What are your favorite mobile apps on your phone right now? Pick two or three apps and explain how useful they are.",
      "현재 휴대폰에서 가장 애용하는 앱 두세 가지를 골라 얼마나 유용한지 설명해 주세요.",
      "메신저(카카오톡), 지도/지하철 앱, 유튜브/배달 앱 등 실생활 예시를 들면 막힘없이 1분 30초를 채울 수 있습니다."
    ),
    q(
      "unx_tech_s2_1",
      "technology",
      "slot2",
      "How have smartphones and the internet changed the way people live and work compared to ten or twenty years ago?",
      "10~20년 전과 비교해 스마트폰과 인터넷이 사람들의 생활과 업무 방식을 어떻게 바꾸어 놓았나요?",
      "지갑 없이 휴대폰 하나로 결제·출퇴근, 클라우드·화상회의를 통한 원격 협업, AI 검색 일상화를 현재완료 시제로 정리하세요."
    ),
    q(
      "unx_tech_s2_2",
      "technology",
      "slot2",
      "Walk me through how you use technology from the moment you wake up in the morning until you go to bed at night.",
      "아침에 눈을 뜰 때부터 밤에 잠들 때까지 하루 동안 기술을 어떻게 활용하는지 순서대로 말해주세요.",
      "스마트폰 알람 기상·날씨 확인 → 블루투스 이어폰 출근 → PC/노트북 업무 → 퇴근 후 스마트TV/태블릿 영상 시청 순으로 연결하세요."
    ),
    q(
      "unx_tech_s3_1",
      "technology",
      "slot3",
      "Have you ever broken, lost, or had serious trouble with your phone or computer? Tell me what happened and how you fixed it.",
      "휴대폰이나 컴퓨터가 고장 나거나 분실해서 큰 곤란을 겪었던 적이 있나요? 무슨 일이 있었고 어떻게 해결했나요?",
      "길에서 휴대폰을 떨어뜨려 액정이 나가거나 중요한 마감 직전 노트북이 먹통이 되어 서비스센터로 달려갔던 스토리가 정석입니다."
    ),
    q(
      "unx_tech_s3_2",
      "technology",
      "slot3",
      "Tell me about a time when you bought a new gadget or upgraded your phone and felt amazed by a new feature.",
      "새 전자기기를 샀거나 휴대폰을 바꿨을 때 새로운 기능에 감탄했던 경험을 말해주세요.",
      "노이즈 캔슬링 이어폰을 처음 꼈을 때 주변 소음이 사라지던 충격이나 최신 폰 카메라 야간 화질에 놀랐던 기억을 풀어보세요."
    ),

    // ==================== UNEXPECTED 4: 날씨 · 계절 (weather) ====================
    q(
      "unx_wea_s1_1",
      "weather",
      "slot1",
      "What is the weather like in your country throughout the year? Describe the four seasons and tell me which season is your favorite.",
      "우리나라의 연중 날씨는 어떤가요? 사계절의 특징을 묘사하고 가장 좋아하는 계절을 말해주세요.",
      "뚜렷한 사계절(따뜻한 봄, 덥고 습한 장마 여름, 선선하고 쾌청한 가을, 춥고 건조한 겨울)을 소개하고 가을이나 봄을 최애로 꼽으세요."
    ),
    q(
      "unx_wea_s1_2",
      "weather",
      "slot1",
      "Between hot summer weather and cold winter weather, which one do you prefer or tolerate better, and why?",
      "더운 여름 날씨와 추운 겨울 날씨 중 어느 쪽이 더 낫다고 생각하시나요? 이유를 말해주세요.",
      "추우면 롱패딩·핫팩으로 껴입으면 되지만 여름 폭염과 습도는 피할 수 없다(혹은 겨울 추위가 더 싫다)는 명확한 근거를 제시하세요."
    ),
    q(
      "unx_wea_s2_1",
      "weather",
      "slot2",
      "Have you noticed any changes in the weather or climate in your country compared to when you were young?",
      "어렸을 때와 비교해 우리나라의 날씨나 기후에 어떤 변화를 느끼시나요?",
      "봄·가을이 눈에 띄게 짧아지고 여름이 동남아 스콜처럼 길고 무더워졌으며 미세먼지 확인이 일상이 된 변화를 짚어주세요."
    ),
    q(
      "unx_wea_s2_2",
      "weather",
      "slot2",
      "What do you usually wear and do differently depending on the weather, such as on rainy days or freezing winter days?",
      "비 오는 날이나 매서운 겨울날처럼 날씨에 따라 옷차림이나 하루 활동이 어떻게 달라지나요?",
      "비 오는 날엔 외출 대신 집에서 파전/따뜻한 커피를 즐기거나 복합쇼핑몰로 가고, 겨울엔 발열내의와 패딩을 챙기는 루틴을 말하세요."
    ),
    q(
      "unx_wea_s3_1",
      "weather",
      "slot3",
      "Tell me about a time when unexpected weather completely ruined or changed your plans. What happened from start to finish?",
      "예상치 못한 날씨 때문에 계획이 완전히 망가지거나 변경되었던 경험을 처음부터 끝까지 말해주세요.",
      "우산 없이 나갔다가 갑작스러운 폭우를 만나 흠뻑 젖었거나, 폭설 때문에 교통편이 지연돼 고생했던 일화를 생생히 들려주세요."
    ),
    q(
      "unx_wea_s3_2",
      "weather",
      "slot3",
      "Tell me about a memorable day when the weather was absolutely perfect, or when heavy snow made everything look magical.",
      "날씨가 완벽하게 좋았거나 함박눈이 내려 풍경이 환상적이었던 기억에 남는 하루를 말해주세요.",
      "미세먼지 제로였던 가을날 한강 산책이나 첫눈이 펑펑 내리던 밤 동네 풍경을 사진으로 남겼던 추억을 그려보세요."
    ),

    // ==================== UNEXPECTED 5: 재활용 · 환경 (recycling) ====================
    q(
      "unx_rec_s1_1",
      "recycling",
      "slot1",
      "Tell me about the recycling system in your country. Where do people throw away recyclable items, and what items have to be separated?",
      "우리나라의 재활용 분리배출 시스템에 대해 말해주세요. 어디에 버리고 어떤 품목들을 분리해야 하나요?",
      "아파트·주택 지정 분리수거장, 플라스틱·캔·유리·종이·비닐·음식물 쓰레기 종량제 봉투까지 세분화된 한국 시스템을 설명하세요."
    ),
    q(
      "unx_rec_s1_2",
      "recycling",
      "slot1",
      "Why do you think recycling and protecting the environment have become so important nowadays?",
      "오늘날 재활용과 환경 보호가 왜 이렇게 중요해졌다고 생각하시나요?",
      "온라인 쇼핑 택배 상자와 배달 일회용 플라스틱 급증, 그리고 이상기후 체감을 연결해 설득력 있게 의견을 말하세요."
    ),
    q(
      "unx_rec_s2_1",
      "recycling",
      "slot2",
      "Walk me through your own routine for sorting trash and recycling at home. How often and how do you do it?",
      "집에서 쓰레기를 분류하고 분리수거하는 본인의 평소 루틴을 단계별로 설명해 주세요.",
      "배달 용기 물로 헹구기 → 투명 페트병 라벨 떼고 찌그러뜨리기 → 택배 박스 테이프 제거 후 접기 → 지정 요일에 배출하기 순으로 말하세요."
    ),
    q(
      "unx_rec_s2_2",
      "recycling",
      "slot2",
      "How have recycling rules or eco-friendly habits in your country changed over the past few years?",
      "지난 몇 년간 우리나라의 재활용 규정이나 친환경 생활 습관이 어떻게 달라졌나요?",
      "투명 페트병 별도 분리 의무화, 마트 비닐봉투 규제·장바구니 사용, 카페 매장 내 일회용 컵 금지 및 텀블러 할인 문화를 소개하세요."
    ),
    q(
      "unx_rec_s3_1",
      "recycling",
      "slot3",
      "Tell me about a time when you found recycling confusing or annoying, or when too much delivery trash piled up at home.",
      "분리수거 기준이 헷갈려 곤란했거나 집 안에 택배·배달 쓰레기가 산더미처럼 쌓여 고생했던 경험을 말해주세요.",
      "이사 직후나 명절 직후 박스·스티로폼이 방 가득 쌓여 두세 번 왕복하며 버렸거나, 분리수거 날 비를 맞으며 버렸던 에피소드가 자연스럽습니다."
    ),
    q(
      "unx_rec_s3_2",
      "recycling",
      "slot3",
      "Tell me about an effort you personally made to reduce waste, such as carrying a tumbler or eco-bag, and how you felt about it.",
      "텀블러나 에코백 휴대 등 쓰레기를 줄이기 위해 직접 실천해 본 경험과 느낀 점을 말해주세요.",
      "가방에 가벼운 텀블러를 넣고 다니며 카페 음료 할인도 받고 플라스틱 컵 소비도 줄여 뿌듯했던 일화를 이야기하세요."
    ),

    // ==================== UNEXPECTED 6: 건강 · 병원 (health) ====================
    q(
      "unx_hlth_s1_1",
      "health",
      "slot1",
      "What do people in your country usually do to stay healthy? Tell me about your own daily habits for maintaining good health.",
      "우리나라 사람들은 건강을 유지하기 위해 주로 무엇을 하나요? 본인의 건강 관리 습관도 함께 말해주세요.",
      "충분한 수면, 물 자주 마시기, 비타민·유산균 챙겨 먹기, 규칙적인 가벼운 유산소 운동 등 쉬운 표현들로 채우세요."
    ),
    q(
      "unx_hlth_s1_2",
      "health",
      "slot1",
      "Describe a clinic, hospital, or dentist's office you usually visit when you don't feel well. What is it like inside?",
      "몸이 안 좋을 때 주로 가는 병원이나 치과를 묘사해 주세요. 내부 모습과 분위기는 어떤가요?",
      "집 근처 건물 내과/치과, 태블릿 접수대, 소독약 냄새, 대기실 소파, 친절한 의사 선생님과 1층 약국 동선을 묘사하세요."
    ),
    q(
      "unx_hlth_s2_1",
      "health",
      "slot2",
      "How has your interest in health or your lifestyle changed compared to a few years ago?",
      "몇 년 전과 비교해 건강에 대한 관심이나 생활 습관이 어떻게 달라졌나요?",
      "예전엔 밤샘이나 야식을 대수롭지 않게 여겼지만, 이제는 당 줄이기(제로 음료), 영양제 복용, 정기 건강검진을 챙기게 된 변화를 말하세요."
    ),
    q(
      "unx_hlth_s2_2",
      "health",
      "slot2",
      "Walk me through what normally happens when you visit a doctor's clinic in your country, from registration to picking up medicine.",
      "우리나라에서 병원에 갈 때 접수부터 약국에서 약을 타기까지의 일반적인 절차를 순서대로 설명해 주세요.",
      "모바일 앱(똑닥 등) 또는 현장 신분증 접수 → 대기 후 진료실에서 증상 설명 → 처방전 수령 → 같은 건물 1층 약국에서 조제약 수령 순으로 말하세요."
    ),
    q(
      "unx_hlth_s3_1",
      "health",
      "slot3",
      "Tell me about a memorable time when you caught a bad cold, got sick, or had to go to the dentist. How did you recover?",
      "심한 감기·몸살에 걸렸거나 치과에 가야 했던 기억에 남는 경험을 말해주세요. 어떻게 회복하셨나요?",
      "환절기에 심한 독감에 걸려 목이 붓고 열이 났지만 병원 수액/처방약과 따뜻한 죽, 푹 쉬기로 이틀 만에 회복한 이야기를 들려주세요."
    ),
    q(
      "unx_hlth_s3_2",
      "health",
      "slot3",
      "Tell me about a healthy habit you recently started or an unhealthy habit you tried to quit, and how it went.",
      "최근 새로 시작한 건강 습관이나 끊으려고 노력했던 나쁜 습관(야식, 카페인 등)에 대한 경험을 말해주세요.",
      "밤늦게 야식 시켜 먹던 습관을 끊고 저녁 8시 이후 물만 마셨더니 아침에 몸이 훨씬 가벼워졌다는 경험담이 좋습니다."
    ),

    // ==================== UNEXPECTED 7: 약속 · 모임 (gatherings) ====================
    q(
      "unx_gath_s1_1",
      "gatherings",
      "slot1",
      "Tell me about the kinds of appointments or social gatherings you usually have, such as meeting friends, work meetings, or family dinners.",
      "친구 모임, 업무 미팅, 가족 식사 등 평소 주로 어떤 약속이나 모임을 가지시는지 말해주세요.",
      "금요일 저녁 친한 친구들과의 맛집 모임과 한 달에 한두 번 있는 가족 외식을 중심으로 소개하세요."
    ),
    q(
      "unx_gath_s1_2",
      "gatherings",
      "slot1",
      "Where do you and your friends usually like to meet up? Describe your favorite hangout area and why it is convenient.",
      "친구들과 만날 때 주로 어디서 모이나요? 자주 만나는 번화가/장소를 묘사하고 왜 편리한지 설명해 주세요.",
      "서로의 집 중간 지점인 지하철 환승역 번화가(강남, 홍대, 성수 등)에 맛집·카페·놀거리가 몰려 있어 편하다고 설명하세요."
    ),
    q(
      "unx_gath_s2_1",
      "gatherings",
      "slot2",
      "How do you usually make plans and keep track of appointments? Tell me what apps or tools you use.",
      "평소 약속을 어떻게 잡고 일정을 어떻게 관리하시나요? 사용하는 앱이나 도구를 말해주세요.",
      "단톡방에서 날짜·장소 투표로 정하고, 식당 예약 앱을 건 뒤 휴대폰 캘린더 위젯에 알림을 등록하는 과정을 설명하세요."
    ),
    q(
      "unx_gath_s2_2",
      "gatherings",
      "slot2",
      "How has the way people gather or socialize changed compared to the past?",
      "과거와 비교해 사람들이 모이거나 친목을 다지는 문화가 어떻게 변했나요?",
      "늦은 밤까지 이어지던 2차·3차 음주 회식 대신 맛집 식사와 디저트 카페에서 건전하고 깔끔하게 헤어지는 트렌드를 짚어주세요."
    ),
    q(
      "unx_gath_s3_1",
      "gatherings",
      "slot3",
      "Tell me about a memorable get-together or party you had with friends or family recently. What did you celebrate and do?",
      "최근 친구나 가족과 가졌던 기억에 남는 모임이나 파티에 대해 말해주세요. 무엇을 축하했고 어떤 시간을 보냈나요?",
      "오랜만에 뭉친 친구 생일 모임이나 연말 송년회에서 맛있는 음식을 먹고 옛날이야기로 시간 가는 줄 몰랐던 일화를 풀어보세요."
    ),
    q(
      "unx_gath_s3_2",
      "gatherings",
      "slot3",
      "Have you ever been late for an important appointment, forgotten a meeting, or had someone cancel on you at the last minute? What happened?",
      "중요한 약속에 늦었거나 깜빡했거나, 상대방이 직전에 취소해서 당황했던 적이 있나요? 무슨 일이 있었나요?",
      "지하철 연착이나 날짜 착각으로 늦을 뻔해 미리 연락해 양해를 구하고 커피를 샀던 현실 에피소드를 활용하세요."
    ),

    // ==================== UNEXPECTED 8: 명절 · 휴일 (holidays) ====================
    q(
      "unx_hol_s1_1",
      "holidays",
      "slot1",
      "Tell me about the biggest traditional holidays in your country, like Lunar New Year or Chuseok. When are they and what do they mean?",
      "설날이나 추석 같은 우리나라의 가장 큰 명절에 대해 말해주세요. 언제이고 어떤 의미가 있는 날인가요?",
      "음력 설(Seollal)과 추석(Chuseok, 한국의 추수감사절)을 소개하고 온 가족이 모여 안부를 나누고 전통 음식을 먹는 날이라고 설명하세요."
    ),
    q(
      "unx_hol_s1_2",
      "holidays",
      "slot1",
      "Which holiday or special day of the year is your favorite, and why do you look forward to it the most?",
      "일 년 중 가장 좋아하는 명절이나 공휴일은 언제이며, 왜 그날을 가장 기다리시나요?",
      "선선한 가을 날씨에 긴 연휴가 주어지는 추석이나 연말 크리스마스 분위기를 좋아하는 이유와 함께 설명하세요."
    ),
    q(
      "unx_hol_s2_1",
      "holidays",
      "slot2",
      "What do people in your country traditionally eat and do during major holidays? Describe how your family usually spends them.",
      "큰 명절에 우리나라 사람들은 주로 무엇을 먹고 어떤 활동을 하나요? 본인 가족이 보내는 방식을 설명해 주세요.",
      "송편·전(savory pancakes)·떡국 나눠 먹기, 용돈/선물 세트 주고받기, 오랜만에 만난 친척들과 근황 토크 나누기를 묘사하세요."
    ),
    q(
      "unx_hol_s2_2",
      "holidays",
      "slot2",
      "How has the way people celebrate traditional holidays in your country changed compared to the past?",
      "과거와 비교해 우리나라 사람들이 명절을 보내는 모습이 어떻게 달라졌나요?",
      "번거로운 차례상 준비를 간소화하거나 외식·간편식으로 대체하고, 남은 연휴에 가족 해외여행이나 호캉스를 떠나는 변화를 말하세요."
    ),
    q(
      "unx_hol_s3_1",
      "holidays",
      "slot3",
      "Tell me about the most recent holiday you celebrated. Who did you spend it with and what happened?",
      "가장 최근에 보냈던 명절이나 공휴일 경험을 말해주세요. 누구와 보냈고 어떤 일이 있었나요?",
      "지난 명절 고속도로 정체나 기차표 예매 전쟁을 뚫고 가족들과 맛있는 음식을 먹으며 푹 쉬었던 이야기를 들려주세요."
    ),
    q(
      "unx_hol_s3_2",
      "holidays",
      "slot3",
      "Tell me about an unforgettable childhood memory or an unexpected episode from a holiday, such as terrible highway traffic.",
      "어린 시절 잊지 못할 명절 추억이나 명절 귀성길 극심한 교통체증 같은 기억에 남는 에피소드를 말해주세요.",
      "귀성길 차 안에서 6시간 넘게 갇혀 휴게소 간식을 먹으며 버텼던 추억은 말하기도 쉽고 분량 확보에도 최고입니다."
    ),

    // ==================== UNEXPECTED 9: 대중교통 (transit) ====================
    q(
      "unx_tran_s1_1",
      "transit",
      "slot1",
      "Describe the public transportation system in your city. What kinds of subways, buses, or taxis are available, and how convenient are they?",
      "살고 계신 도시의 대중교통 시스템을 묘사해 주세요. 지하철·버스·택시가 어떻게 갖춰져 있고 얼마나 편리한가요?",
      "정확한 도착 알림 전광판, 깔끔한 역사, 지하철-버스 무료 환승 할인(transfer discount), 교통카드 태핑의 편리함을 자랑하듯 설명하세요."
    ),
    q(
      "unx_tran_s1_2",
      "transit",
      "slot1",
      "Between taking the subway and taking the bus, which one do you prefer for getting around town, and why?",
      "시내를 이동할 때 지하철과 버스 중 어느 쪽을 더 선호하시나요? 이유를 말해주세요.",
      "출퇴근 시간 도로 정체 없이 1분 단위로 정확히 도착하는 지하철 선호(또는 계단 오르내릴 필요 없고 창밖을 볼 수 있는 버스 선호)를 말하세요."
    ),
    q(
      "unx_tran_s2_1",
      "transit",
      "slot2",
      "How do you usually commute or travel around on weekdays? Tell me what you normally do while riding public transit.",
      "평일에 주로 어떻게 출퇴근하거나 이동하시나요? 대중교통을 타고 가는 동안 주로 무엇을 하는지 말해주세요.",
      "노이즈 캔슬링 이어폰을 끼고 음악/유튜브를 보거나 뉴스레터를 읽으며 이동 시간을 활용하는 일상 루틴을 그리세요."
    ),
    q(
      "unx_tran_s2_2",
      "transit",
      "slot2",
      "How has public transportation in your country improved or changed compared to when you were younger?",
      "어렸을 때와 비교해 우리나라의 대중교통이 어떻게 개선되거나 변했나요?",
      "종이 승차권·토큰에서 스마트폰 NFC 교통카드·기후동행/패스 카드로의 진화, 스크린도어 설치, 택시 호출 앱 보편화를 언급하세요."
    ),
    q(
      "unx_tran_s3_1",
      "transit",
      "slot3",
      "Have you ever taken the wrong bus or subway, missed the last train, or left something behind on public transit? Tell me what happened.",
      "버스나 지하철을 반대로 탔거나, 막차를 놓쳤거나, 대중교통에 물건을 두고 내렸던 경험이 있나요? 무슨 일이 있었나요?",
      "이어폰으로 영상에 집중하다가 급행열차를 반대로 타서 엉뚱한 역에 내렸거나 우산/가방을 분실물 센터에서 찾은 에피소드가 생생합니다."
    ),
    q(
      "unx_tran_s3_2",
      "transit",
      "slot3",
      "Tell me about a time when the subway or bus was delayed or unimaginably crowded during rush hour.",
      "출퇴근 지옥철에서 사람이 너무 많았거나 연착 때문에 진땀을 뺐던 경험을 말해주세요.",
      "비 오는 월요일 아침 지옥철에 끼여 가느라 진이 빠졌지만 아슬아슬하게 세이프했던 현실 출근길 묘사가 아주 자연스럽습니다."
    ),

    // ==================== UNEXPECTED 10: 지형 · 국가 묘사 (geography) ====================
    q(
      "unx_geo_s1_1",
      "geography",
      "slot1",
      "Describe the geography and landscape of your country. Where is it located, and is it surrounded by mountains, rivers, or oceans?",
      "우리나라의 지형과 자연환경을 묘사해 주세요. 어디에 위치해 있고 산, 강, 바다는 어떻게 이루어져 있나요?",
      "동아시아 반도(peninsula) 지형으로 삼면이 바다로 둘러싸여 있고 국토의 약 70%가 산지이며 서울 한가운데로 한강이 흐른다고 설명하세요."
    ),
    q(
      "unx_geo_s1_2",
      "geography",
      "slot1",
      "Tell me about some famous natural landmarks in your country, such as beaches, islands, or mountains, that attract many tourists.",
      "많은 관광객이 찾는 우리나라의 유명한 해변, 섬, 산 같은 자연 명소들을 소개해 주세요.",
      "화산섬 한라산과 에메랄드 해변이 있는 제주도, 단풍이 아름다운 설악산, 해운대 도심 해변을 예로 들어 쉽게 설명하세요."
    ),
    q(
      "unx_geo_s2_1",
      "geography",
      "slot2",
      "How does the geography of your country affect the way people enjoy outdoor activities or eat local food?",
      "우리나라의 지형적 특성이 사람들의 야외 여가 활동이나 식문화에 어떤 영향을 미치나요?",
      "산이 많아 주말 등산 문화가 발달했고, 삼면이 바다라 신선한 해산물과 회를 사계절 즐기며 강변 공원 산책이 일상화되었다고 연결하세요."
    ),
    q(
      "unx_geo_s2_2",
      "geography",
      "slot2",
      "Compare the scenery and lifestyle of big metropolitan cities in your country with coastal towns or rural countryside areas.",
      "우리나라 대도시의 풍경·생활 방식과 해안 도시 또는 시골 지역의 모습을 비교해 주세요.",
      "고층 빌딩·24시간 불 켜진 빠르고 편리한 서울 도심 vs 탁 트인 자연·조용하고 여유로운 해안/지방 소도시를 대조하세요."
    ),
    q(
      "unx_geo_s3_1",
      "geography",
      "slot3",
      "Tell me about a memorable experience when you visited a beautiful mountain, river, island, or beach in your country.",
      "국내의 아름다운 산, 강, 섬, 혹은 바다를 방문했던 기억에 남는 경험을 말해주세요.",
      "국내여행(제주 성산일출봉이나 강릉 동해 일출) 스토리를 그대로 자연 풍경 묘사 중심으로 가져오면 완벽히 호환됩니다!"
    ),
    q(
      "unx_geo_s3_2",
      "geography",
      "slot3",
      "Tell me about a foreign landscape you saw while traveling or in media that looked completely different from your own country.",
      "여행 중이거나 영상으로 봤을 때 우리나라 지형과는 완전히 달라서 신기했던 해외 자연 풍경에 대해 말해주세요.",
      "끝없이 펼쳐진 지평선 평야, 거대한 협곡, 혹은 야자수 가득한 열대 섬 풍경을 산이 많은 한국 지형과 비교하며 감상을 덧붙이세요."
    ),

    // ==================== EXTRA HIGH-FREQUENCY UNEXPECTED VARIATIONS (+20) ====================
    q(
      "unx_hotel_s1_3",
      "hotel",
      "slot1",
      "Do you prefer staying at luxury hotels, cozy boutique hotels, or Airbnb vacation rentals when traveling? Explain why.",
      "여행 갈 때 특급 호텔, 감성 부티크 호텔, 에어비앤비 숙소 중 어느 곳을 선호하시는지 이유와 함께 말해주세요.",
      "보안과 침구 위생, 24시간 프런트 서비스가 보장되는 깔끔한 호텔을 선호한다는 논리가 가장 무난합니다."
    ),
    q(
      "unx_hotel_s2_3",
      "hotel",
      "slot2",
      "How have hotels in your country changed over recent years? Think about self-check-in kiosks, hotel staycations, or eco-friendly policies.",
      "최근 몇 년간 우리나라 호텔들이 어떻게 변했나요? 셀프 체크인, 호캉스 트렌드, 일회용 어메니티 규제 등을 떠올려 말해주세요.",
      "일회용 칫솔 무상 제공 금지(환경 규제), 키오스크 체크인, 배달 로봇 도입 등 최신 호텔 풍경을 언급하면 AL급 디테일이 됩니다."
    ),
    q(
      "unx_bank_s1_3",
      "bank",
      "slot1",
      "Do people in your country carry cash much nowadays, or do they mostly use cards and mobile payment apps? Tell me about payment habits.",
      "요즘 우리나라 사람들은 현금을 많이 들고 다니나요, 아니면 카드나 모바일 페이를 주로 쓰나요? 결제 문화를 설명해 주세요.",
      "붕어빵 노점조차 계좌이체를 받는 '현금 없는 사회(cashless society)'와 삼성페이/애플페이 일상화를 소개하세요."
    ),
    q(
      "unx_bank_s3_3",
      "bank",
      "slot3",
      "Tell me about a time when you exchanged foreign currency or used a travel card for a trip and had a convenient or confusing experience.",
      "여행을 위해 환전했거나 트래블 카드를 쓰면서 편리했거나 헷갈렸던 경험을 말해주세요.",
      "예전엔 은행 창구에서 환율 우대 쿠폰을 찾았지만 최근엔 앱으로 1분 만에 충전해 현지 ATM에서 바로 뽑아 써서 감탄했던 이야기를 쓰세요."
    ),
    q(
      "unx_tech_s1_3",
      "technology",
      "slot1",
      "Tell me about a home appliance or computer you use often at home. What features make your life much easier?",
      "집에서 자주 쓰는 가전제품이나 컴퓨터 한 가지를 소개해 주세요. 어떤 기능이 삶을 훨씬 편하게 해주나요?",
      "로봇청소기, 식기세척기, 건조기, 혹은 듀얼 모니터 노트북 중 하나를 골라 시간 절약 효과를 자랑하세요."
    ),
    q(
      "unx_tech_s3_3",
      "technology",
      "slot3",
      "Have you ever struggled to help your parents or an older person learn how to use a smartphone app or kiosk? Tell me what happened.",
      "부모님이나 어르신께 스마트폰 앱이나 키오스크 사용법을 알려드리느라 애먹었던 경험이 있나요? 무슨 일이 있었나요?",
      "식당 키오스크나 기차표 예매 앱 사용법을 부모님께 차근차근 알려드리고 뿌듯했던 따뜻한 일화로 구성하세요."
    ),
    q(
      "unx_wea_s1_3",
      "weather",
      "slot1",
      "How do you usually check the weather forecast every day, and why is checking air quality or rain forecasts important to you?",
      "평소 일기예보를 어떻게 확인하시며, 강수 확률이나 미세먼지 농도를 확인하는 것이 왜 중요한지 말해주세요.",
      "아침 출근 전 스마트폰 날씨 위젯으로 기온 차(일교차)와 미세먼지, 우산 필요 여부를 꼭 체크한다고 설명하세요."
    ),
    q(
      "unx_wea_s3_3",
      "weather",
      "slot3",
      "Tell me about a time you traveled to a place where the weather was totally different from your hometown, like super hot or freezing cold.",
      "고향이나 사는 곳과 날씨가 정반대인 지역(아주 덥거나 추운 곳)으로 여행 갔던 경험을 말해주세요.",
      "한국의 한겨울에 패딩을 입고 공항에 갔다가 동남아의 뜨거운 여름 공기를 맞이했던 반전 경험을 활용하세요."
    ),
    q(
      "unx_rec_s1_3",
      "recycling",
      "slot1",
      "Describe the recycling station at your apartment or building. When can residents put out trash, and how well is it managed?",
      "살고 계신 아파트나 건물의 분리수거장을 묘사해 주세요. 언제 배출할 수 있고 관리는 얼마나 잘 되나요?",
      "지정 요일 저녁부터 배출 가능하고 품목별 커다란 마대 자루와 음식물 카드 리더기 통이 깔끔히 줄지어 있는 모습을 그리세요."
    ),
    q(
      "unx_rec_s3_3",
      "recycling",
      "slot3",
      "Have you ever recycled old clothes, furniture, or used electronics by donating or selling them secondhand? Tell me about that experience.",
      "안 입는 옷이나 가구, 중고 전자기기를 기부하거나 중고 거래 앱으로 나눔·판매해 본 경험이 있나요?",
      "당근마켓(local secondhand app)에 안 쓰는 물건을 올려 동네 이웃에게 팔고 환경도 지키고 용돈도 벌었던 스토리가 아주 신선합니다."
    ),
    q(
      "unx_hlth_s1_3",
      "health",
      "slot1",
      "How do you manage mental stress when you feel overwhelmed with work, studies, or daily life?",
      "업무나 학업, 일상에서 스트레스가 쌓일 때 멘탈 건강을 어떻게 관리하시나요?",
      "혼자 좋아하는 음악 들으며 밤 산책하기, 맛있는 매운 음식 먹기, 푹 자기 등 현실적인 스트레스 해소법을 말하세요."
    ),
    q(
      "unx_hlth_s3_3",
      "health",
      "slot3",
      "Tell me about your most recent regular health checkup at a hospital. What tests did you take and how did you feel waiting for results?",
      "가장 최근에 병원에서 받았던 건강검진 경험을 말해주세요. 어떤 검사를 받았고 결과를 기다릴 때 기분이 어땠나요?",
      "전날 금식하느라 배고팠던 기억 → 채혈·시력·엑스레이 검사 → 끝난 직후 맛있는 점심 먹으며 안도했던 흐름이 자연스럽습니다."
    ),
    q(
      "unx_gath_s1_3",
      "gatherings",
      "slot1",
      "Do you prefer big lively parties with lots of people or small quiet get-togethers with two or three close friends? Why?",
      "사람이 많은 시끌벅적한 파티와 친한 친구 두세 명이 모이는 소규모 모임 중 어느 쪽을 선호하시나요?",
      "깊은 속마음 이야기를 편하게 나눌 수 있는 소규모 친목 모임을 더 선호한다는 답변이 감정을 담기 좋습니다."
    ),
    q(
      "unx_gath_s3_3",
      "gatherings",
      "slot3",
      "Tell me about an unexpected reunion when you ran into an old friend by coincidence, or met someone after many years.",
      "오래전 친구를 우연히 마주쳤거나 몇 년 만에 반갑게 재회했던 기억을 말해주세요.",
      "몇 년 못 본 대학/학창 시절 친구를 번화가 카페에서 우연히 마주쳐 어색함도 잠시 옛날처럼 웃고 떠들었던 이야기를 풀어보세요."
    ),
    q(
      "unx_hol_s1_3",
      "holidays",
      "slot1",
      "Besides traditional holidays, tell me about a national holiday or seasonal celebration like New Year's Eve or Christmas in your country.",
      "전통 명절 외에 새해 카운트다운이나 크리스마스 등 우리나라에서 즐기는 연말연시 기념일 풍경을 소개해 주세요.",
      "백화점 대형 크리스마스트리 인증샷 명소, 캐럴, 케이크 예약과 연말 타종 카운트다운 분위기를 묘사하세요."
    ),
    q(
      "unx_hol_s3_3",
      "holidays",
      "slot3",
      "Have you ever worked, studied, or traveled abroad during a major holiday instead of spending it the usual way? What was it like?",
      "명절이나 큰 휴일에 평소처럼 보내는 대신 여행을 떠났거나 개인 일정을 보냈던 특별한 경험이 있나요?",
      "명절 연휴에 가족들과 차례 대신 근교 리조트나 제주도로 가족 여행을 떠나 모두 편하고 즐거웠던 경험을 말해보세요."
    ),
    q(
      "unx_tran_s1_3",
      "transit",
      "slot1",
      "Tell me about taxi apps or public shared bikes in your city. How often do you use them and when are they most useful?",
      "도시의 택시 호출 앱이나 공공 공유 자전거(따릉이 등)에 대해 말해주세요. 언제 가장 유용하게 쓰시나요?",
      "막차가 끊기거나 짐이 많을 땐 카카오T 택시 앱, 날씨 좋은 날 애매한 거리는 공공 자전거를 타는 스마트한 이동 문화를 소개하세요."
    ),
    q(
      "unx_tran_s3_3",
      "transit",
      "slot3",
      "Tell me about a memorable experience using public transportation in another city or country while traveling.",
      "여행 중 다른 도시나 해외에서 대중교통을 이용하며 겪었던 기억에 남는 경험을 말해주세요.",
      "일본의 복잡한 전철 노선이나 유럽 트램을 구글맵에 의지해 타보며 한국 지하철 환승 시스템이 얼마나 편한지 새삼 느꼈던 일화가 좋습니다."
    ),
    q(
      "unx_geo_s1_3",
      "geography",
      "slot1",
      "Tell me about a famous river or lake in your city or country. How do citizens enjoy spending time around the water?",
      "살고 계신 도시나 나라의 유명한 강이나 호수에 대해 말해주세요. 시민들은 수변 공간에서 어떻게 여가를 즐기나요?",
      "서울을 가로지르는 한강 둔치에서 러닝, 자전거, 야경 피크닉과 치맥을 즐기는 시민들의 힐링 문화를 생생히 묘사하세요."
    ),
    q(
      "unx_geo_s3_3",
      "geography",
      "slot3",
      "Have you ever gone hiking up a mountain or walked along a coastal trail in your country? Tell me what you saw from the top.",
      "국내의 산에 등산을 갔거나 해안 둘레길을 걸었던 경험이 있나요? 정상이나 길 위에서 본 풍경을 말해주세요.",
      "가을 단풍철 친구와 산에 올라 숨이 턱까지 찼지만 정상에서 내려다본 도시 파노라마 뷰에 피로가 싹 풀렸던 기억을 그려보세요."
    ),

    // ==================== ROLEPLAY CHAINS (8 Scenarios × 3 = 24 Questions) ====================
    // Chain 1: 공연 · 영화 티켓 예매/취소 (rp_ticket)
    q(
      "rp_ticket_11",
      "rp_ticket",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You want to go see a live concert or a popular movie this weekend. Call the box office and ask three or four questions to get the information you need to buy tickets.",
      "[롤플레이 11] 이번 주말 라이브 콘서트나 인기 영화를 보러 가려고 합니다. 매표소에 전화해 티켓 구매에 필요한 정보 3~4가지를 질문해 보세요.",
      "인사 + 용건 밝히기 → ① 잔여 좌석/상영 시간 ② 티켓 가격 및 카드 할인 ③ 주차 가능 여부 ④ 환불 규정을 자연스러운 의문문으로 던지세요.",
      "chain_ticket"
    ),
    q(
      "rp_ticket_12",
      "rp_ticket",
      "rp12",
      "I'm sorry, there's a problem. You already bought two tickets for tonight's show, but you suddenly came down with a high fever and can't make it. Call the box office or your friend, explain the situation, and suggest two or three ways to deal with the tickets.",
      "[롤플레이 12] 오늘 밤 공연 티켓 2장을 예매했는데 갑자기 고열이 나서 갈 수 없게 되었습니다. 매표소나 친구에게 전화해 상황을 설명하고 대안을 2~3가지 제시해 보세요.",
      "아쉬움/사과 표현 → 고열 증상 설명 → 대안 ① 다른 날짜로 변경 가능 여부 ② 수수료 감수 후 환불 ③ 다른 친구에게 양도 제안을 제시하세요.",
      "chain_ticket"
    ),
    q(
      "rp_ticket_13",
      "rp_ticket",
      "rp13",
      "That's the end of the situation. Have you ever had to cancel tickets or plans for a movie, concert, or event in real life because something unexpected came up? Tell me everything that happened.",
      "[롤플레이 13] 실제 삶에서 갑작스러운 일 때문에 영화, 콘서트, 행사 티켓이나 약속을 취소해야 했던 적이 있나요? 무슨 일이 있었는지 자세히 말해주세요.",
      "급한 야근이나 몸살감기 때문에 기대하던 공연/영화를 직전에 취소해 수수료를 물었지만 나중에 다시 보러 간 실제(또는 각색) 경험을 과거 시제로 말하세요.",
      "chain_ticket"
    ),

    // Chain 2: 매장 가전 · 의류 구매/불량 교환 (rp_store)
    q(
      "rp_store_11",
      "rp_store",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You are thinking of buying a new jacket or wireless earphones at a store. Call the store staff and ask three or four questions about the item before visiting.",
      "[롤플레이 11] 매장에서 새 자켓이나 무선 이어폰을 구매하려고 합니다. 방문 전 매장 직원에게 전화해 상품에 대해 3~4가지 질문을 해보세요.",
      "① 원하는 모델/색상 재고 여부 ② 가격 및 진행 중인 프로모션 ③ 직접 착용/청음 가능 여부 ④ 매장 영업시간을 물어보세요.",
      "chain_store"
    ),
    q(
      "rp_store_12",
      "rp_store",
      "rp12",
      "I'm sorry, there's a problem. You bought the item and brought it home, but when you opened the box, you found it was damaged or not working properly. However, you lost the paper receipt. Call the store, explain the problem, and ask for solutions.",
      "[롤플레이 12] 물건을 사서 집에 와 열어보니 불량이거나 파손되어 있었는데 종이 영수증을 잃어버렸습니다. 매장에 전화해 문제를 설명하고 해결책을 논의해 보세요.",
      "불량 상태 구체적 설명 → 종이 영수증 분실 고백 → 카드 결제 내역 문자나 멤버십 포인트 적립 기록으로 조회해 새 제품 교환/환불 가능한지 대안을 제시하세요.",
      "chain_store"
    ),
    q(
      "rp_store_13",
      "rp_store",
      "rp13",
      "That's the end of the situation. Have you ever bought a defective product or had to return or exchange something you purchased? Tell me what the problem was and how it turned out.",
      "[롤플레이 13] 실제로 불량 제품을 구매했거나 산 물건을 반품·교환해야 했던 적이 있나요? 어떤 문제가 있었고 어떻게 해결되었는지 말해주세요.",
      "한쪽 소리가 안 나는 이어폰이나 바느질이 뜯어진 옷을 사서 고객센터/매장을 통해 새 상품으로 깔끔하게 교환받은 스토리로 연결하세요.",
      "chain_store"
    ),

    // Chain 3: 여행 · 호텔 예약 문의/변경 (rp_hotel_trip)
    q(
      "rp_hotel_11",
      "rp_hotel_trip",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You are planning a weekend trip and want to book a hotel room. Call the hotel front desk and ask three or four questions about rooms, rates, and amenities.",
      "[롤플레이 11] 주말여행을 계획하며 호텔 객실을 예약하려 합니다. 호텔 프런트 데스크에 전화해 객실, 요금, 부대시설에 관해 3~4가지 질문을 해보세요.",
      "① 이번 주말 오션뷰 더블룸 가능 여부 ② 1박 요금 및 조식 포함 여부 ③ 체크인/체크아웃 시간 ④ 수영장·무료 주차 이용 가능 여부를 질문하세요.",
      "chain_hotel"
    ),
    q(
      "rp_hotel_12",
      "rp_hotel_trip",
      "rp12",
      "I'm sorry, there's a problem. You just checked into your hotel room, but the air conditioner isn't working and the room is right next to a noisy elevator. Call the front desk, describe the issues, and ask for two or three possible solutions.",
      "[롤플레이 12] 방금 호텔 객실에 체크인했는데 에어컨이 작동하지 않고 엘리베이터 바로 옆이라 소음이 심합니다. 프런트에 전화해 문제를 설명하고 해결 방안을 요청하세요.",
      "객실 호수 밝히기 → 두 가지 문제(에어컨 고장, 소음) 정중하지만 단호히 설명 → ① 다른 조용한 층 객실로 즉시 교체 ② 수리 기사 파견 ③ 불가 시 무료 업그레이드/환불 요청.",
      "chain_hotel"
    ),
    q(
      "rp_hotel_13",
      "rp_hotel_trip",
      "rp13",
      "That's the end of the situation. Have you ever had an unexpected problem with accommodation or reservations while traveling? Tell me all about what happened.",
      "[롤플레이 13] 실제 여행 중 숙소나 예약과 관련해 예상치 못한 문제를 겪었던 적이 있나요? 있었던 일을 처음부터 끝까지 말해주세요.",
      "여행지 호텔 방 온수/에어컨 문제나 예약 누락을 프런트 직원의 도움으로 더 좋은 방으로 옮겨 전화위복이 되었던 에피소드를 말하세요.",
      "chain_hotel"
    ),

    // Chain 4: 지인 물건 · 차량 대여/파손 사과 (rp_borrowed_item)
    q(
      "rp_borrow_11",
      "rp_borrowed_item",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You need a camera, tablet, or camping gear for this weekend, and your friend owns one. Call your friend, explain why you need it, and ask three or four questions about borrowing it.",
      "[롤플레이 11] 이번 주말에 카메라(또는 태블릿/캠핑 장비)가 필요한데 친구가 가지고 있습니다. 친구에게 전화해 이유를 말하고 대여에 관해 3~4가지 질문을 해보세요.",
      "주말여행 목적 설명 → ① 이번 주말에 빌려줄 수 있는지 ② 언제 어디서 받으면 편한지 ③ 사용 시 주의할 점이나 충전기 유무 ④ 언제까지 돌려주면 되는지 물어보세요.",
      "chain_borrow"
    ),
    q(
      "rp_borrow_12",
      "rp_borrowed_item",
      "rp12",
      "I'm sorry, there's a problem. While using your friend's item, you accidentally dropped it or spilled coffee on it, and now it won't turn on. Call your friend, apologize sincerely, explain how it happened, and offer two or three ways to make up for it.",
      "[롤플레이 12] 친구의 물건을 쓰다가 실수로 떨어뜨리거나 커피를 쏟아 전원이 켜지지 않습니다. 친구에게 전화해 진심으로 사과하고 경위를 설명한 뒤 보상 방안을 2~3가지 제안하세요.",
      "진심 어린 사과(I feel terrible about this) → 실수 정황 솔직히 설명 → ① 공식 서비스센터 수리비 전액 부담 ② 수리 불가 시 똑같은 새 모델로 변상 ③ 사과의 의미로 저녁 대접 제안.",
      "chain_borrow"
    ),
    q(
      "rp_borrow_13",
      "rp_borrowed_item",
      "rp13",
      "That's the end of the situation. Have you ever accidentally broken or lost something that belonged to someone else, or had someone damage something of yours? Tell me what happened.",
      "[롤플레이 13] 실제로 다른 사람의 물건을 실수로 망가뜨리거나 잃어버렸던 적, 혹은 누군가 내 물건을 고장 냈던 경험이 있나요? 무슨 일이 있었는지 말해주세요.",
      "친구나 가족에게 빌린 우산/이어폰/책을 잃어버리거나 망가뜨려서 즉시 새것과 간식을 함께 사서 건네며 우정을 지켰던 일화를 활용하세요.",
      "chain_borrow"
    ),

    // Chain 5: 헬스장 · 강좌 등록/일정 문제 (rp_gym_class)
    q(
      "rp_gym_11",
      "rp_gym_class",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. A new fitness center or cooking studio just opened near your house. Call the front desk and ask three or four questions about memberships, classes, and facilities.",
      "[롤플레이 11] 집 근처에 새로운 피트니스 센터(또는 원데이/요리 스튜디오)가 오픈했습니다. 전화해서 회원권, 수업 시간, 시설에 대해 3~4가지 질문해 보세요.",
      "① 월 회원권 가격 및 3개월 등록 할인 ② 평일 저녁·주말 운영 시간 ③ 초보자용 PT나 그룹 수업 유무 ④ 운동복·수건·샤워실 제공 여부를 질문하세요.",
      "chain_gym"
    ),
    q(
      "rp_gym_12",
      "rp_gym_class",
      "rp12",
      "I'm sorry, there's a problem. You signed up for a three-month membership, but your company suddenly assigned you to a month-long business trip starting next week. Call the center, explain your situation, and ask about options for your membership.",
      "[롤플레이 12] 3개월 회원권을 등록했는데 회사에서 다음 주부터 한 달간 지방/해외 출장 명령이 났습니다. 센터에 전화해 상황을 설명하고 회원권 처리 방안을 문의하세요.",
      "갑작스러운 한 달 출장 상황 설명 → ① 한 달간 회원권 일시정지(hold/pause) 가능 여부 ② 출장 증명서 제출 시 연장 여부 ③ 불가 시 남은 기간 양도/부분 환불 가능성 문의.",
      "chain_gym"
    ),
    q(
      "rp_gym_13",
      "rp_gym_class",
      "rp13",
      "That's the end of the situation. Tell me about a time when you signed up for a gym, academy, or online course, and something interrupted your schedule. How did you handle it?",
      "[롤플레이 13] 실제로 헬스장, 학원, 또는 강의를 등록했다가 일정에 차질이 생겼던 경험을 말해주세요. 어떻게 대처하셨나요?",
      "헬스장 회원권을 끊었는데 발목 염좌나 바쁜 프로젝트 기간과 겹쳐 홀딩(일시정지) 기능을 신청해 기간을 지켜냈던 경험으로 자연스럽게 마무리하세요.",
      "chain_gym"
    ),

    // Chain 6: 병원 · 치과 예약/일정 변경 (rp_clinic)
    q(
      "rp_clinic_11",
      "rp_clinic",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You have had a toothache or back pain since yesterday and want to make an appointment at a clinic. Call the reception desk and ask three or four questions to book a visit.",
      "[롤플레이 11] 어제부터 치통이나 허리 통증이 있어 병원을 예약하려 합니다. 접수처에 전화해 진료를 예약하기 위한 질문 3~4가지를 해보세요.",
      "증상 간단 언급 → ① 오늘 저녁이나 내일 오전 예약 가능 시간 ② 야간 진료 유무 ③ 초진 시 신분증 외 준비물 ④ 건물 내 주차 지원 여부를 물어보세요.",
      "chain_clinic"
    ),
    q(
      "rp_clinic_12",
      "rp_clinic",
      "rp12",
      "I'm sorry, there's a problem. Your doctor's appointment is in one hour, but an urgent meeting just popped up at work and you cannot leave on time. Call the clinic, apologize, and reschedule or find an alternative time.",
      "[롤플레이 12] 병원 예약이 1시간 남았는데 직장에서 긴급회의가 잡혀 제시간에 갈 수 없습니다. 병원에 전화해 양해를 구하고 일정을 조정해 보세요.",
      "직전 변경에 대한 정중한 사과 → 긴급 업무 미팅 사유 설명 → ① 오늘 마지막 야간 진료 타임으로 2시간 뒤로 미루기 ② 안 되면 내일이나 토요일 오전 첫 타임으로 변경 요청.",
      "chain_clinic"
    ),
    q(
      "rp_clinic_13",
      "rp_clinic",
      "rp13",
      "That's the end of the situation. Tell me about a memorable time when you suddenly got sick or hurt and had to rush to a clinic or pharmacy.",
      "[롤플레이 13] 실제로 갑자기 아프거나 다쳐서 급하게 병원이나 약국을 찾아가야 했던 기억에 남는 경험을 말해주세요.",
      "주말이나 밤늦게 급체/감기몸살이 와서 당번 약국이나 야간 진료 병원을 검색해 다녀온 뒤 다행히 나았던 경험을 들려주세요.",
      "chain_clinic"
    ),

    // Chain 7: 집 · 가전 고장 수리 요청 (rp_home_repair)
    q(
      "rp_repair_11",
      "rp_home_repair",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. The washing machine or air conditioner in your apartment suddenly stopped working. Call the customer service center and ask three or four questions about getting it repaired.",
      "[롤플레이 11] 집의 세탁기나 에어컨이 갑자기 작동하지 않습니다. 서비스센터에 전화해 수리 접수와 관련해 3~4가지 질문을 해보세요.",
      "모델 증상 간단 설명 → ① 가장 빠른 기사님 방문 가능 날짜 ② 출장비 및 예상 수리 비용 ③ 무상 보증기간 적용 여부 ④ 방문 전 해두어야 할 조치를 질문하세요.",
      "chain_repair"
    ),
    q(
      "rp_repair_12",
      "rp_home_repair",
      "rp12",
      "I'm sorry, there's a problem. The repair technician says the earliest available slot is next week, or only at 2 PM when nobody is home. Explain why that doesn't work for you and negotiate two or three alternative ways to get it fixed sooner.",
      "[롤플레이 12] 수리 기사가 다음 주에나 가능하거나 집에 아무도 없는 평일 오후 2시만 된다고 합니다. 왜 곤란한지 설명하고 조기 수리나 방문을 위한 대안 2~3가지를 협의해 보세요.",
      "폭염/빨래 문제로 시급함 호소 + 평일 낮 부재 설명 → ① 취소표 발생 시 대기자 명단(waitlist) 최우선 연락 요청 ② 주말 오전이나 평일 저녁 시간 배정 ③ 임시 비밀번호 공유 혹은 가족 대리 입회 제안.",
      "chain_repair"
    ),
    q(
      "rp_repair_13",
      "rp_home_repair",
      "rp13",
      "That's the end of the situation. Have you ever had to call a technician or landlord to fix something broken in your home? Tell me what broke down and how long it took to fix.",
      "[롤플레이 13] 실제로 집 안 시설이나 가전이 고장 나 수리 기사님이나 집주인을 불렀던 적이 있나요? 무엇이 고장 났고 어떻게 고쳤는지 말해주세요.",
      "한여름 에어컨 냉매 누출이나 겨울 보일러 에러코드 소동 때 수리 기사님이 오셔서 부품 교체로 30분 만에 고쳐주셨던 구원 스토리를 활용하세요.",
      "chain_repair"
    ),

    // Chain 8: 교통편 문의 · 지연/분실 대처 (rp_transit_lost)
    q(
      "rp_tran_11",
      "rp_transit_lost",
      "rp11",
      "I'd like to give you a situation and ask you to act it out. You want to take an express train or airport limousine bus to travel tomorrow. Call the information center and ask three or four questions about schedules and tickets.",
      "[롤플레이 11] 내일 고속열차(KTX)나 공항 리무진버스를 타고 이동하려고 합니다. 안내센터에 전화해 시간표와 예매에 대해 3~4가지 질문해 보세요.",
      "① 첫차·막차 및 배차 간격 ② 목적지까지 소요 시간 ③ 모바일 예매 및 현장 발권 가능 여부 ④ 대형 캐리어 반입 규정을 물어보세요.",
      "chain_transit"
    ),
    q(
      "rp_tran_12",
      "rp_transit_lost",
      "rp12",
      "I'm sorry, there's a problem. Right after getting off the train or taxi, you realized you left your backpack or tablet on the seat! Call the lost-and-found center, describe the item in detail, and ask what steps you can take right now.",
      "[롤플레이 12] 기차나 택시에서 내린 직후 좌석에 백팩(또는 태블릿)을 두고 내린 걸 깨달았습니다! 분실물 센터에 전화해 물건을 자세히 묘사하고 지금 취할 조치를 요청하세요.",
      "탑승 노선·하차 시각·칸 번호 설명 → 가방 색상·브랜드·안의 내용물 상세 묘사 → ① 종착역 승무원에게 무전 확인 요청 ② 습득 시 보관 장소 및 본인 확인 수령 절차를 문의하세요.",
      "chain_transit"
    ),
    q(
      "rp_tran_13",
      "rp_transit_lost",
      "rp13",
      "That's the end of the situation. Have you ever lost something valuable on public transportation or in a public place? Tell me whether you got it back and how you felt.",
      "[롤플레이 13] 실제로 대중교통이나 공공장소에서 소중한 물건을 잃어버렸던 적이 있나요? 되찾았는지, 당시 기분이 어땠는지 말해주세요.",
      "택시나 지하철 선반에 가방/휴대폰을 두고 내려 심장이 철렁했지만 기사님/분실물 센터 덕분에 무사히 되찾아 한국의 시민의식에 감동했던 이야기가 최고입니다.",
      "chain_transit"
    ),

    // ==================== ADVANCED / SOCIAL ISSUE PAIRS (6 Pairs × 2 = 12 Questions) ====================
    // Pair 1: 주거 형태 · 스마트 가전 트렌드 (iss_housing_tech)
    q(
      "iss_home_14",
      "iss_housing_tech",
      "adv14",
      "Let's talk about broader trends in housing. Compare the homes and household appliances people used in the past with modern smart homes today. What are the biggest differences?",
      "[어드밴스 14] 주거 트렌드에 대해 이야기해 봅시다. 과거의 집·가전제품과 오늘날의 현대식 스마트 홈을 비교해 가장 큰 차이점들을 설명해 주세요.",
      "열쇠 대신 지문/번호 도어락, 직접 쓸고 닦던 가사에서 로봇청소기·식기세척기·건조기 '3대 이모님'과 IoT 앱 원격 제어로의 진화를 비교하세요.",
      "pair_home_tech"
    ),
    q(
      "iss_home_15",
      "iss_housing_tech",
      "adv15",
      "Nowadays, housing costs in big cities and conflicts between neighbors like floor noise have become major social issues. Why do you think these problems happen, and what are your thoughts on solving them?",
      "[어드밴스 15] 오늘날 대도시의 높은 주거비와 층간소음 같은 이웃 간 갈등이 큰 사회적 이슈가 되었습니다. 원인이 무엇이라 생각하며 해결책에 대한 본인의 의견을 말해주세요.",
      "인구 밀집과 아파트 공동주거 특성 언급 → 건설 단계의 방음 기준 강화 + 입주민 간 배려(실내 슬리퍼 착용) 및 청년 주거 지원 확대 의견을 차분히 제시하세요.",
      "pair_home_tech"
    ),

    // Pair 2: 여행 · 여가 문화 비교와 이슈 (iss_travel_leisure)
    q(
      "iss_trav_14",
      "iss_travel_leisure",
      "adv14",
      "Compare how young people versus older generations in your country prefer to enjoy their vacations and free time. How are their travel styles different?",
      "[어드밴스 14] 우리나라의 젊은 세대와 기성세대가 휴가와 여가를 즐기는 방식을 비교해 주세요. 여행 스타일에 어떤 차이가 있나요?",
      "SNS 핫플·로컬 자유여행·혼행에 익숙한 젊은 층 vs 안전하고 편안한 일정·자연 풍경·건강식을 선호하는 부모님 세대를 균형 있게 대조하세요.",
      "pair_travel"
    ),
    q(
      "iss_trav_15",
      "iss_travel_leisure",
      "adv15",
      "Popular tourist spots often suffer from overtourism, such as trash, traffic congestion, and overpriced food. Tell me about the issues caused by mass tourism and how tourists and local governments should address them.",
      "[어드밴스 15] 유명 관광지들은 쓰레기, 교통체증, 바가지요금 같은 오버투어리즘 문제를 겪곤 합니다. 과잉 관광의 문제점과 해결 방안에 대한 의견을 말해주세요.",
      "주민 생활 침해와 바가지요금으로 인한 재방문율 하락 지적 → 지자체의 공정 가격 모니터링과 여행객의 에티켓(쓰레기 되가져가기) 두 측면으로 결론 내세요.",
      "pair_travel"
    ),

    // Pair 3: 스마트폰 · SNS의 사회적 영향 (iss_digital_sns)
    q(
      "iss_dig_14",
      "iss_digital_sns",
      "adv14",
      "Compare how people communicated and got news before smartphones existed with how people stay connected and consume media today.",
      "[어드밴스 14] 스마트폰이 없던 시절 사람들이 소통하고 뉴스를 접하던 방식과 오늘날 소통·미디어를 소비하는 방식을 비교해 주세요.",
      "종이 신문·TV 저녁 뉴스·집 전화 시대 vs 실시간 메신저·유튜브 쇼츠·알고리즘 맞춤형 피드로 1초 만에 전 세계 소식을 접하는 현재를 비교하세요.",
      "pair_digital"
    ),
    q(
      "iss_dig_15",
      "iss_digital_sns",
      "adv15",
      "While smartphones and social media are convenient, problems like screen addiction, fake news, and digital fatigue are growing concerns. What do you think about the negative side effects of smartphones?",
      "[어드밴스 15] 스마트폰과 SNS는 편리하지만 스마트폰 중독, 가짜 뉴스, 디지털 피로감 같은 부작용도 커지고 있습니다. 이에 대한 본인의 생각을 말해주세요.",
      "식사 자리에서도 대화 대신 화면만 보는 문제와 타인과의 과도한 비교(SNS 상대적 박탈감), 가짜 뉴스 위험을 짚고 의식적인 디지털 디톡스가 필요하다고 마무리하세요.",
      "pair_digital"
    ),

    // Pair 4: 환경 보호 · 일회용품 이슈 (iss_eco_recycle)
    q(
      "iss_eco_14",
      "iss_eco_recycle",
      "adv14",
      "Compare the environmental issues and recycling awareness of the past with the situation today. How have businesses and consumers changed their behavior?",
      "[어드밴스 14] 과거의 환경 인식과 오늘날의 상황을 비교해 주세요. 기업들과 소비자들의 행동이 어떻게 달라졌나요?",
      "과거엔 편리함만 쫓아 비닐·일회용품을 무분별하게 썼지만, 현재는 ESG 친환경 포장재 도입과 소비자의 텀블러·다회용기 참여가 크게 늘어난 점을 비교하세요.",
      "pair_eco"
    ),
    q(
      "iss_eco_15",
      "iss_eco_recycle",
      "adv15",
      "With the boom in food delivery and online shopping, plastic waste has skyrocketed. Do you think stricter government regulations or voluntary efforts by companies and individuals are more effective? Share your opinion.",
      "[어드밴스 15] 배달 음식과 온라인 쇼핑 급증으로 플라스틱 쓰레기가 폭증했습니다. 정부 규제 강화와 기업·개인의 자발적 노력 중 무엇이 더 효과적이라 보시나요?",
      "개인 실천만으로는 한계가 있으므로 기업의 과대포장 규제 + 다회용기 인센티브(텀블러 포인트 적립 등)가 함께 가야 가장 현실적이라고 주장하세요.",
      "pair_eco"
    ),

    // Pair 5: 건강 관리 · 워라밸 사회 변화 (iss_health_work)
    q(
      "iss_hlth_14",
      "iss_health_work",
      "adv14",
      "Compare people's attitudes toward work-life balance and health management in the past with how people view them nowadays in your country.",
      "[어드밴스 14] 과거 우리나라 사람들의 워라밸 및 건강 관리에 대한 태도와 요즘 사람들의 인식을 비교해 주세요.",
      "과거 야근·회식 중심의 회사 올인 문화에서 주 52시간·유연근무·퇴근 후 자기계발 및 예방 중심 헬스케어(오운완, 저당 식단) 문화로 바뀐 점을 설명하세요.",
      "pair_health"
    ),
    q(
      "iss_hlth_15",
      "iss_health_work",
      "adv15",
      "Modern people often suffer from chronic stress, lack of sleep, and burnout despite better medical care. Why do you think mental health issues are rising, and what changes are needed in society?",
      "[어드밴스 15] 현대인들은 의료 수준이 높아졌음에도 만성 스트레스, 수면 부족, 번아웃을 자주 겪습니다. 원인이 무엇이라 보며 사회적으로 어떤 변화가 필요할까요?",
      "치열한 경쟁과 퇴근 후에도 연결되는 업무 메시지 피로를 원인으로 꼽고, 눈치 보지 않는 휴가 사용 문화와 정신건강 상담에 대한 편견 해소를 제안하세요.",
      "pair_health"
    ),

    // Pair 6: 온라인 소비 · 무인/간편결제 변화 (iss_shopping_pay)
    q(
      "iss_shop_14",
      "iss_shopping_pay",
      "adv14",
      "Compare traditional markets or neighborhood shops with modern unmanned stores, self-checkout kiosks, and ultra-fast online shopping platforms.",
      "[어드밴스 14] 전통시장·동네 상점과 현대의 무인 매장, 셀프 계산 키오스크, 초고속 온라인 쇼핑 플랫폼을 비교해 주세요.",
      "정겨운 소통과 덤이 있는 전통 매장 vs 24시간 인건비 절감·비대면으로 빠르고 정확한 키오스크·온라인 커머스의 장단점을 선명히 비교하세요.",
      "pair_shopping"
    ),
    q(
      "iss_shop_15",
      "iss_shopping_pay",
      "adv15",
      "As kiosks and mobile-only services replace human staff everywhere, elderly people often feel left behind—a problem known as the digital divide. What are your thoughts on this issue?",
      "[어드밴스 15] 키오스크와 모바일 전용 서비스가 직원을 대체하면서 어르신들이 소외되는 '디지털 격차'가 사회적 문제가 되고 있습니다. 이에 대한 의견을 말해주세요.",
      "효율성만 추구하다 고령층이 주문조차 못 하는 문제를 지적하고, 큰 글씨 '쉬운 키오스크 모드' 도입과 유인 창구 최소 1개 유지가 꼭 필요하다고 제안하세요.",
      "pair_shopping"
    )
  ];

  // Adjust roleplay Q12 topicId cleanly (ensuring exact ID consistency)
  global.OPIC_DB = {
    SLOT_META,
    TOPICS: OPIC_TOPICS,
    TOPIC_MAP,
    SURVEY_PRESETS: OPIC_SURVEY_PRESETS,
    QUESTIONS: RAW_QUESTIONS
  };
})(typeof window !== "undefined" ? window : globalThis);
