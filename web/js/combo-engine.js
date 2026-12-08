// OPIc Combo Studio — Slot-Based Combo & Weighted SRS Engine

(function (global) {
  const RATING_WEIGHTS = {
    red: 4.5,
    yellow: 2.5,
    unseen: 1.6,
    unrated: 1.2,
    green: 0.4
  };

  function getQuestionWeight(qId, statsMap, useWeighting) {
    if (!useWeighting) return 1.0;
    const st = statsMap && statsMap[qId];
    if (!st || !st.attemptCount) return RATING_WEIGHTS.unseen;
    return RATING_WEIGHTS[st.latestRating] || RATING_WEIGHTS.unrated;
  }

  function weightedPickOne(items, weightFn) {
    if (!items || items.length === 0) return null;
    if (items.length === 1) return items[0];
    const weights = items.map((it) => Math.max(0.05, Number(weightFn(it)) || 1));
    const total = weights.reduce((acc, w) => acc + w, 0);
    let r = Math.random() * total;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  function weightedPickDistinct(items, count, weightFn) {
    const pool = [...items];
    const picked = [];
    while (picked.length < count && pool.length > 0) {
      const choice = weightedPickOne(pool, weightFn);
      if (!choice) break;
      picked.push(choice);
      const idx = pool.indexOf(choice);
      if (idx >= 0) pool.splice(idx, 1);
    }
    return picked;
  }

  function buildStatsMap(recordings) {
    const map = {};
    if (!Array.isArray(recordings)) return map;
    // Recordings are sorted newest first; iterate oldest -> newest or capture first seen as latest
    const sorted = [...recordings].sort((a, b) =>
      String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
    );
    for (const rec of sorted) {
      const qid = rec.questionId;
      if (!qid) continue;
      if (!map[qid]) {
        map[qid] = {
          questionId: qid,
          latestRating: rec.rating || "unrated",
          attemptCount: 1,
          lastPlayedAt: rec.createdAt || "",
          latestRecId: rec.id
        };
      } else {
        map[qid].attemptCount += 1;
      }
    }
    return map;
  }

  function buildTopicThreeCombo(topicId, allQuestions, statsMap, useWeighting, blockTitlePrefix) {
    const topicQs = allQuestions.filter((q) => q.topicId === topicId);
    if (topicQs.length === 0) return [];

    const s1Pool = topicQs.filter((q) => q.slot === "slot1");
    const s2Pool = topicQs.filter((q) => q.slot === "slot2");
    const s3Pool = topicQs.filter((q) => q.slot === "slot3");

    const pickSlot = (pool, fallbackPool) =>
      weightedPickOne(
        pool.length > 0 ? pool : fallbackPool,
        (q) => getQuestionWeight(q.id, statsMap, useWeighting)
      );

    const used = new Set();
    const chosen = [];
    for (const pool of [s1Pool, s2Pool, s3Pool]) {
      const filtered = pool.filter((q) => !used.has(q.id));
      const fallback = topicQs.filter((q) => !used.has(q.id));
      const item = pickSlot(filtered, fallback);
      if (item) {
        used.add(item.id);
        chosen.push(item);
      }
    }

    const topicLabel = chosen[0] ? `${chosen[0].topicIcon} ${chosen[0].topicKo}` : topicId;
    const blockLabel = blockTitlePrefix ? `${blockTitlePrefix} · ${topicLabel}` : `${topicLabel} 3콤보`;
    return chosen.map((q) => ({ ...q, blockTitle: blockLabel }));
  }

  function buildRoleplayChain(topicId, allQuestions, blockTitlePrefix, statsMap, useWeighting) {
    const rpQs = allQuestions.filter((q) => q.category === "roleplay" && q.topicId === topicId);
    const wFn = (q) => getQuestionWeight(q.id, statsMap, useWeighting);
    const q11 = weightedPickOne(rpQs.filter((q) => q.slot === "rp11"), wFn);
    const q12 = weightedPickOne(rpQs.filter((q) => q.slot === "rp12"), wFn);
    const q13 = weightedPickOne(rpQs.filter((q) => q.slot === "rp13"), wFn);
    const seq = [q11, q12, q13].filter(Boolean);
    const label = seq[0]
      ? `${blockTitlePrefix || "롤플레이 11~13"} · ${seq[0].topicIcon} ${seq[0].topicKo}`
      : "롤플레이 콤보";
    return seq.map((q) => ({ ...q, blockTitle: label }));
  }

  function buildIssuePair(topicId, allQuestions, blockTitlePrefix, statsMap, useWeighting) {
    const issQs = allQuestions.filter((q) => q.category === "issue" && q.topicId === topicId);
    const wFn = (q) => getQuestionWeight(q.id, statsMap, useWeighting);
    const q14 = weightedPickOne(issQs.filter((q) => q.slot === "adv14"), wFn);
    const q15 = weightedPickOne(issQs.filter((q) => q.slot === "adv15"), wFn);
    const seq = [q14, q15].filter(Boolean);
    const label = seq[0]
      ? `${blockTitlePrefix || "어드밴스 14~15"} · ${seq[0].topicIcon} ${seq[0].topicKo}`
      : "어드밴스 이슈 페어";
    return seq.map((q) => ({ ...q, blockTitle: label }));
  }

  function computeTopicWeight(topicId, allQuestions, statsMap, useWeighting, emphasizeMax) {
    if (!useWeighting) return 1.0;
    const qs = allQuestions.filter((q) => q.topicId === topicId);
    if (qs.length === 0) return 1.0;
    const weights = qs.map((q) => getQuestionWeight(q.id, statsMap, true));
    if (emphasizeMax) {
      return Math.max(...weights);
    }
    return weights.reduce((a, b) => a + b, 0) / weights.length;
  }

  function finalizeDeck(items, sessionMode, sessionTitle) {
    const total = items.length;
    return items.map((q, idx) => ({
      ...q,
      sessionMode,
      sessionTitle,
      comboIndex: idx + 1,
      comboTotal: total
    }));
  }

  function generateSession(options) {
    const {
      mode = "combo_3", // 'combo_3' | 'roleplay_3' | 'issue_2' | 'weakness_focus' | 'full_mock_15' | 'single_question'
      poolFilter = "survey_unexpected", // 'survey_only' | 'unexpected_only' | 'survey_unexpected' | 'specific_topic'
      specificTopicId = "",
      specificQuestionId = "",
      selectedSurveyTopics = [],
      allQuestions = [],
      topicsMeta = [],
      recordings = [],
      useWeighting = true
    } = options || {};

    const statsMap = buildStatsMap(recordings);
    const activeSurveyIds =
      selectedSurveyTopics && selectedSurveyTopics.length > 0
        ? selectedSurveyTopics
        : topicsMeta.filter((t) => t.category === "survey").map((t) => t.id);

    const unexpectedIds = topicsMeta.filter((t) => t.category === "unexpected").map((t) => t.id);
    const roleplayIds = topicsMeta.filter((t) => t.category === "roleplay").map((t) => t.id);
    const issueIds = topicsMeta.filter((t) => t.category === "issue").map((t) => t.id);

    // 1. Single Specific Question
    if (mode === "single_question" && specificQuestionId) {
      const target = allQuestions.find((q) => q.id === specificQuestionId);
      if (target) {
        return finalizeDeck(
          [{ ...target, blockTitle: `${target.topicIcon} ${target.topicKo} · 단건 집중` }],
          "single_question",
          `단건 집중 연습 (${target.topicKo})`
        );
      }
    }

    // 2. Roleplay 3-Combo (Q11~13)
    if (mode === "roleplay_3") {
      const chosenTopic =
        specificTopicId && roleplayIds.includes(specificTopicId)
          ? specificTopicId
          : weightedPickOne(roleplayIds, (tid) =>
              computeTopicWeight(tid, allQuestions, statsMap, useWeighting, true)
            );
      const seq = buildRoleplayChain(chosenTopic, allQuestions, "롤플레이 3콤보", statsMap, useWeighting);
      return finalizeDeck(seq, "roleplay_3", "롤플레이 11~13 실전 콤보");
    }

    // 3. Issue / Advanced 2-Combo (Q14~15)
    if (mode === "issue_2") {
      const chosenTopic =
        specificTopicId && issueIds.includes(specificTopicId)
          ? specificTopicId
          : weightedPickOne(issueIds, (tid) =>
              computeTopicWeight(tid, allQuestions, statsMap, useWeighting, true)
            );
      const seq = buildIssuePair(chosenTopic, allQuestions, "어드밴스 2콤보", statsMap, useWeighting);
      return finalizeDeck(seq, "issue_2", "어드밴스·이슈 14~15 실전 페어");
    }

    // 4. Weakness Pinpoint Focus (🔴 / 🟡)
    if (mode === "weakness_focus") {
      const allowedPool = allQuestions.filter(
        (q) =>
          q.category !== "survey" || activeSurveyIds.includes(q.topicId)
      );
      const redYellow = allowedPool.filter((q) => {
        const st = statsMap[q.id];
        return st && (st.latestRating === "red" || st.latestRating === "yellow");
      });

      if (redYellow.length > 0) {
        const picked = weightedPickDistinct(redYellow, Math.min(3, redYellow.length), (q) =>
          getQuestionWeight(q.id, statsMap, true)
        ).map((q) => ({
          ...q,
          blockTitle: `🎯 약점 복습 (${statsMap[q.id]?.latestRating === "red" ? "🔴 멘붕" : "🟡 버벅임"}) · ${q.topicKo}`
        }));
        return finalizeDeck(picked, "weakness_focus", "🔴·🟡 약점 집중 공략 드릴");
      }

      // Fallback if user has no 🔴/🟡 ratings yet: pick a weighted unseen 3-combo
      const fallbackPool = [...activeSurveyIds, ...unexpectedIds];
      const tid = weightedPickOne(fallbackPool, (id) =>
        computeTopicWeight(id, allQuestions, statsMap, true, false)
      );
      const seq = buildTopicThreeCombo(tid, allQuestions, statsMap, true, "미응시 우선 3콤보");
      return finalizeDeck(seq, "weakness_focus", "미응시 약점 탐색 3콤보");
    }

    // 5. Full 15-Question Mock Exam (Difficulty 5-6 Authentic Blueprint)
    if (mode === "full_mock_15") {
      const deck = [];
      // Q1: Self Intro
      const introPool = allQuestions.filter((q) => q.category === "intro");
      const q1 = weightedPickOne(introPool, () => 1);
      if (q1) deck.push({ ...q1, blockTitle: "Q1 · 오픽 인터뷰 시작 (자기소개)" });

      // Q2~Q4 & Q5~Q7: Two distinct Survey 3-Combos
      // Authentic OPIc rule: avoid picking BOTH residence topics (housing + neighborhood) together if leisure/hobby/travel survey topics exist
      const residenceSet = new Set(["housing", "neighborhood"]);
      let surveyTwo = weightedPickDistinct(activeSurveyIds, 2, (tid) =>
        computeTopicWeight(tid, allQuestions, statsMap, useWeighting, false)
      );
      if (
        surveyTwo.length === 2 &&
        residenceSet.has(surveyTwo[0]) &&
        residenceSet.has(surveyTwo[1])
      ) {
        const nonResPool = activeSurveyIds.filter((id) => !residenceSet.has(id));
        if (nonResPool.length > 0) {
          const replacement = weightedPickOne(nonResPool, (tid) =>
            computeTopicWeight(tid, allQuestions, statsMap, useWeighting, false)
          );
          if (replacement) surveyTwo[1] = replacement;
        }
      }
      if (surveyTwo[0]) {
        deck.push(
          ...buildTopicThreeCombo(surveyTwo[0], allQuestions, statsMap, useWeighting, "Q2~Q4 서베이 #1")
        );
      }
      if (surveyTwo[1]) {
        deck.push(
          ...buildTopicThreeCombo(surveyTwo[1], allQuestions, statsMap, useWeighting, "Q5~Q7 서베이 #2")
        );
      }

      // Q8~Q10: Unexpected 3-Combo (80% Unexpected topic, 20% 3rd Survey topic like real OPIc)
      const remainingSurvey = activeSurveyIds.filter((id) => !surveyTwo.includes(id));
      const useUnexpected = unexpectedIds.length > 0 && (Math.random() < 0.8 || remainingSurvey.length === 0);
      const combo3Topic = useUnexpected
        ? weightedPickOne(unexpectedIds, (tid) =>
            computeTopicWeight(tid, allQuestions, statsMap, useWeighting, false)
          )
        : weightedPickOne(remainingSurvey, (tid) =>
            computeTopicWeight(tid, allQuestions, statsMap, useWeighting, false)
          );
      if (combo3Topic) {
        deck.push(
          ...buildTopicThreeCombo(
            combo3Topic,
            allQuestions,
            statsMap,
            useWeighting,
            useUnexpected ? "Q8~Q10 돌발 콤보" : "Q8~Q10 서베이 #3"
          )
        );
      }

      // Q11~Q13: Roleplay Chain
      const rpTopic = weightedPickOne(roleplayIds, (tid) =>
        computeTopicWeight(tid, allQuestions, statsMap, useWeighting, true)
      );
      if (rpTopic) {
        deck.push(...buildRoleplayChain(rpTopic, allQuestions, "Q11~Q13 롤플레이", statsMap, useWeighting));
      }

      // Q14~Q15: Issue / Advanced Pair
      const issTopic = weightedPickOne(issueIds, (tid) =>
        computeTopicWeight(tid, allQuestions, statsMap, useWeighting, true)
      );
      if (issTopic) {
        deck.push(...buildIssuePair(issTopic, allQuestions, "Q14~Q15 어드밴스 이슈", statsMap, useWeighting));
      }

      return finalizeDeck(deck, "full_mock_15", "실전 15문항 풀 모의고사 (난이도 5~6)");
    }

    // 6. Default: Standard 3-Combo (`combo_3`)
    let candidateTopicIds = [];
    if (poolFilter === "specific_topic" && specificTopicId) {
      // Check if user selected a roleplay or issue topic directly
      if (roleplayIds.includes(specificTopicId)) {
        return finalizeDeck(
          buildRoleplayChain(specificTopicId, allQuestions, "롤플레이 3콤보", statsMap, useWeighting),
          "roleplay_3",
          "롤플레이 지정 콤보"
        );
      }
      if (issueIds.includes(specificTopicId)) {
        return finalizeDeck(
          buildIssuePair(specificTopicId, allQuestions, "어드밴스 2콤보", statsMap, useWeighting),
          "issue_2",
          "어드밴스 지정 페어"
        );
      }
      candidateTopicIds = [specificTopicId];
    } else if (poolFilter === "survey_only") {
      candidateTopicIds = [...activeSurveyIds];
    } else if (poolFilter === "unexpected_only") {
      candidateTopicIds = [...unexpectedIds];
    } else {
      // Realistic mix: 65% selected Survey, 35% Unexpected
      const pickUnexpected = unexpectedIds.length > 0 && Math.random() < 0.35;
      candidateTopicIds = pickUnexpected ? [...unexpectedIds] : [...activeSurveyIds];
    }

    const chosenTopic = weightedPickOne(candidateTopicIds, (tid) =>
      computeTopicWeight(tid, allQuestions, statsMap, useWeighting, false)
    );
    const comboSeq = buildTopicThreeCombo(chosenTopic, allQuestions, statsMap, useWeighting, "");
    const titleTopic = comboSeq[0] ? comboSeq[0].topicKo : "랜덤";
    return finalizeDeck(comboSeq, "combo_3", `3콤보 실전 연습 (${titleTopic})`);
  }

  global.ComboEngine = {
    RATING_WEIGHTS,
    buildStatsMap,
    getQuestionWeight,
    generateSession
  };
})(typeof window !== "undefined" ? window : globalThis);
