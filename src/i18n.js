(function () {
  "use strict";

  const Hub = window.StudyHub = window.StudyHub || {};
  const KEY = "studyhub:v1:lang";
  let lang = "zh";
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "zh" || saved === "en") lang = saved;
  } catch (error) { /* 隐私模式下忽略 */ }

  function hasChinese(text) {
    return /[\u4e00-\u9fa5]/.test(text || "");
  }

  /** 题干原文语言：显式标注优先，否则含中文即视为中文题 */
  function baseLang(question) {
    if (question.baseLang === "zh" || question.baseLang === "en") return question.baseLang;
    return hasChinese(question.stem) ? "zh" : "en";
  }

  const OPTION_EN = { "正确": "True", "错误": "False", "对": "True", "错": "False" };

  /** 判断题选项在英文模式下统一成 True / False */
  function normalizeOption(text) {
    if (lang === "en" && OPTION_EN[text]) return OPTION_EN[text];
    return text;
  }

  /**
   * 返回当前语言下这道题要显示的内容。
   * 有翻译就用翻译；没有则回退原文字段（题干/选项/解析分别回退）。
   */
  function content(question, data) {
    const pack = (data && data.i18n && data.i18n[question.id]) || {};
    const tr = pack[lang] || {};
    const optionMap = tr.options || {};
    return {
      stem: tr.stem || question.stem,
      options: question.options
        ? question.options.map((item) => ({ id: item.id, text: normalizeOption(optionMap[item.id] || item.text) }))
        : undefined,
      explanation: tr.explanation || question.explanation || "",
      reference: tr.reference || question.reference || "",
      image: question.image || ""
    };
  }

  function unitName(data, unitId) {
    const unit = data && data.units ? data.units.find((item) => item.id === unitId) : null;
    if (!unit) return unitId;
    if (lang === "en") return unit.englishTitle || unit.title;
    return unit.title;
  }

  const UI = {
    zh: {
      configKicker: "练习设置",
      configTitle: "配置本次练习",
      configSubtitle: "按当前薄弱点选择范围。作答后立即显示解析与课件来源。",
      unitLabel: "知识范围",
      allUnits: "全部单元",
      modeLabel: "练习模式",
      modeRandom: "随机练习",
      modeSequence: "全部顺序",
      modeWrong: "只刷错题",
      modeWrongHelp: "错题重练中答对会自动移出错题本",
      categoryLabel: "题目来源",
      allSources: "全部来源",
      categoryHelp: "原题为老师试卷与题库，模拟题按考点仿写",
      typeLabel: "题型",
      allTypes: "全部题型",
      typeSingle: "选择题",
      typeShort: "填空 / 简答",
      typeHelp: "填空和简答需自评对错",
      countLabel: "题目数量",
      shuffleQuestions: "题目乱序",
      shuffleOptions: "选项乱序",
      wrongNow: "当前错题",
      start: "开始练习",
      backCourse: "返回课程",
      noQuestions: "当前没有可练习题",
      noQuestionsWrong: "这个范围内还没有错题，可先完成普通练习。",
      noQuestionsHint: "请更换单元或题目来源。",
      poolAvailable: "当前可选",
      poolMatched: "匹配",
      poolThisTime: "本次最多",
      poolUnitSuffix: "题",
      questionOf: "第 {n} / {total} 题",
      scoreNow: "当前答对",
      scoreUnit: "题",
      refAnswer: "参考答案",
      refPlaceholderShort: "写下你的答题要点，供 AI 点评（可留空）",
      refPlaceholderFill: "可以先写下你的答案，再对照参考答案",
      insertImage: "插入图片",
      imageHint: "可点击选择、拖入或粘贴手写答案照片；AI 点评只读文字",
      figureAlt: "题目配图",
      revealReference: "查看参考答案",
      aiReview: "AI 点评",
      aiLoading: "AI 正在点评，通常需要 10–30 秒…",
      aiDisclaimer: "AI 点评可能有误，请以参考答案和课件为准。",
      judgePrompt: "对照参考答案，给自己的作答判分：",
      judgeCorrect: "我答对了",
      judgeWrong: "我答错了",
      answeredCorrect: "回答正确",
      answeredWrong: "回答错误",
      savedCorrect: "已记为答对",
      savedWrong: "已记为答错",
      correctAnswer: "正确答案",
      answerSource: "来源",
      selectHint: "选择一个答案后查看解析",
      shortHint: "查看参考答案后自评对错",
      quit: "退出本次练习",
      next: "下一题",
      viewResult: "查看成绩",
      exitConfirm: "退出后不会保存本次未完成的成绩，确定退出吗？",
      sessionKicker: "本次完成",
      resultTitle: "本次练习完成",
      resultCorrect: "正确",
      retry: "按相同设置再练一次",
      viewRecords: "查看错题与记录",
      msgHigh: "掌握得很扎实，可以保持错题重练。",
      msgMid: "主体已经掌握，建议针对错题回看对应知识块。",
      msgLow: "建议先复习相关单元，再用小范围练习重新检验。",
      catInstructor: "原题",
      catCourseware: "模拟题",
      typeChoice: "选择题",
      typeEssay: "简答/大题",
      typeFill: "填空题",
      imgLimit: "每题最多放 3 张图片",
      imgTooLarge: "单张图片不能超过 8MB",
      imgFail: "图片读取失败，请重试",
      recordsChanged: "记录已更新",
      colon: "："
    },
    en: {
      configKicker: "Practice setup",
      configTitle: "Configure this session",
      configSubtitle: "Pick the scope you need. Explanations and lecture sources appear right after answering.",
      unitLabel: "Knowledge scope",
      allUnits: "All units",
      modeLabel: "Practice mode",
      modeRandom: "Random",
      modeSequence: "Full sequence",
      modeWrong: "Wrong answers only",
      modeWrongHelp: "Correct answers in this mode are removed from the wrong-answer book",
      categoryLabel: "Question source",
      allSources: "All sources",
      categoryHelp: "Instructor = past papers and the official bank; simulated = written against the same syllabus",
      typeLabel: "Question type",
      allTypes: "All types",
      typeSingle: "Multiple choice",
      typeShort: "Fill-in / short answer",
      typeHelp: "Fill-in and short-answer questions are self-graded",
      countLabel: "Number of questions",
      shuffleQuestions: "Shuffle questions",
      shuffleOptions: "Shuffle options",
      wrongNow: "In the wrong-answer book",
      start: "Start practice",
      backCourse: "Back to course",
      noQuestions: "No questions available",
      noQuestionsWrong: "No wrong answers in this scope yet. Try a normal session first.",
      noQuestionsHint: "Change the unit or question source.",
      poolAvailable: "Available",
      poolMatched: "matched",
      poolThisTime: "this session up to",
      poolUnitSuffix: "",
      questionOf: "Question {n} / {total}",
      scoreNow: "Correct so far",
      scoreUnit: "",
      refAnswer: "Reference answer",
      refPlaceholderShort: "Write your key points for AI feedback (optional)",
      refPlaceholderFill: "Write your answer first, then compare with the reference",
      insertImage: "Insert image",
      imageHint: "Click, drop, or paste a photo of your handwritten answer; AI feedback reads text only",
      figureAlt: "Question figure",
      revealReference: "Show reference answer",
      aiReview: "AI feedback",
      aiLoading: "AI is reviewing… usually takes 10–30 seconds",
      aiDisclaimer: "AI feedback may be wrong. Trust the reference answer and lecture slides.",
      judgePrompt: "Compare with the reference and grade yourself:",
      judgeCorrect: "I got it right",
      judgeWrong: "I got it wrong",
      answeredCorrect: "Correct",
      answeredWrong: "Incorrect",
      savedCorrect: "Marked as correct",
      savedWrong: "Marked as incorrect",
      correctAnswer: "Correct answer",
      answerSource: "Source",
      selectHint: "Choose an answer to see the explanation",
      shortHint: "Show the reference answer to grade yourself",
      quit: "Quit this session",
      next: "Next question",
      viewResult: "See result",
      exitConfirm: "Unfinished progress will not be saved. Quit anyway?",
      sessionKicker: "Session complete",
      resultTitle: "Session complete",
      resultCorrect: "correct",
      retry: "Retry with the same settings",
      viewRecords: "Wrong answers and history",
      msgHigh: "Solid understanding. Keep drilling the wrong-answer book.",
      msgMid: "Main ideas are there. Review the units behind your mistakes.",
      msgLow: "Review the related units first, then retest with a small session.",
      catInstructor: "Instructor",
      catCourseware: "Simulated",
      typeChoice: "Multiple choice",
      typeEssay: "Short answer",
      typeFill: "Fill-in",
      imgLimit: "Up to 3 images per question",
      imgTooLarge: "Each image must be under 8 MB",
      imgFail: "Could not read the image, please retry",
      recordsChanged: "Records updated",
      colon: ": "
    }
  };

  function t(key, vars) {
    let text = (UI[lang] && UI[lang][key]) || UI.zh[key] || key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        text = text.replace(new RegExp("\\{" + name + "\\}", "g"), String(vars[name]));
      });
    }
    return text;
  }

  function applyToggle() {
    document.querySelectorAll("[data-lang]").forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  }

  function set(next) {
    if (next !== "zh" && next !== "en") return;
    if (next === lang) return;
    lang = next;
    try { window.localStorage.setItem(KEY, lang); } catch (error) { /* 忽略 */ }
    applyToggle();
    document.dispatchEvent(new CustomEvent("studyhub:lang", { detail: { lang } }));
  }

  Hub.I18n = {
    get lang() { return lang; },
    set,
    t,
    content,
    unitName,
    baseLang,
    contentLang: baseLang, // 别名：题干原文语言
    applyToggle
  };

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (button) set(button.dataset.lang);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyToggle);
  } else {
    applyToggle();
  }
})();
