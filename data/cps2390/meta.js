(function () {
  "use strict";

  StudyHub.registerCourseData("cps2390", "meta", {
    id: "cps2390",
    code: "CPS 2390",
    title: "Computer Organization & Architecture",
    subtitle: "从二进制与逻辑门，到 LC-3 汇编、数据结构与 I/O",
    semester: "2026 Fall",
    description: "依据 Dr. Baha Ihnaini 的 Ch1–9 课件与 Dr. Changjiang Zhang 的期末、期中试卷整理。题库收录 Zhang 的期末与两份期中真题，并按考试范围 80% Chapter 6–9、20% Chapter 1–5 提供“考试配比”练习。",
    sourceDirectory: "CPS 2390 w07 / PPT + cps2390 zhang, c",
    sourceFiles: 9,
    questionLabel: "选择 · 填空 · 简答",
    examRatio: {
      core: 0.8,
      coreUnits: ["ch6", "ch7", "ch8", "ch9"],
      label: "考试配比（80% Ch6–9 / 20% Ch1–5）",
      labelEn: "Exam ratio (80% Ch6–9 / 20% Ch1–5)"
    },
    lastScope: "LC-3 ISA · Assembly · Data Structures · I/O · TRAP · Interrupts"
  });
})();
