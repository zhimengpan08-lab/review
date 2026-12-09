(function () {
  "use strict";

  const Hub = window.StudyHub = window.StudyHub || {};
  Hub.registry = Hub.registry || [];
  Hub.courseData = Hub.courseData || {};
  Hub.loadingCourses = Hub.loadingCourses || {};

  Hub.registerCourse = function (course) {
    Hub.registry.push(course);
  };

  Hub.registerCourseData = function (courseId, key, value) {
    const data = Hub.courseData[courseId] = Hub.courseData[courseId] || {};
    data[key] = value;
  };

  Hub.getCourseEntry = function (courseId) {
    return Hub.registry.find((course) => course.id === courseId);
  };

  Hub.loadCourse = function (courseId) {
    const existing = Hub.courseData[courseId];
    if (existing && existing.meta && existing.units && existing.questions) {
      return Promise.resolve(existing);
    }
    if (Hub.loadingCourses[courseId]) return Hub.loadingCourses[courseId];

    const entry = Hub.getCourseEntry(courseId);
    if (!entry) return Promise.reject(new Error("未找到该学科：" + courseId));

    Hub.loadingCourses[courseId] = Promise.all(entry.files.map((file) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = entry.dataPath + "/" + file;
        script.async = false;
        script.onload = resolve;
        script.onerror = () => reject(new Error("课程内容加载失败：" + file));
        document.head.appendChild(script);
      });
    })).then(() => {
      const data = Hub.courseData[courseId];
      if (!data || !data.meta || !data.units || !data.questions) {
        throw new Error("课程内容不完整：" + courseId);
      }
      return data;
    });

    return Hub.loadingCourses[courseId];
  };

  Hub.registerCourse({
    id: "cps2232",
    code: "CPS 2232",
    title: "Data Structures & Algorithms",
    description: "递归、抽象数据类型、哈希、算法分析、排序与平衡树。中文整理，保留英文专业术语。",
    semester: "2026 Fall",
    unitCount: 13,
    accent: "#8b7cf6",
    dataPath: "data/cps2232",
    files: ["meta.js", "units.js", "questions.js", "mock-extra.js", "exam-2526f.js", "exam-2324s.js", "instructor-bank.js", "instructor-bank-extra.js", "short-fill.js", "short-fill-extra.js", "short-essay.js", "short-essay-extra.js", "i18n-en.js", "i18n-zh-exams.js", "i18n-zh-bank.js", "i18n-zh-fill.js", "i18n-zh-essay.js", "i18n-en-exp-exams.js", "i18n-en-exp-bank.js", "i18n-en-exp-fill.js", "i18n-en-exp-essay.js", "i18n-en-ref.js", "i18n-en-fix.js"]
  });

  Hub.registerCourse({
    id: "cps2390",
    code: "CPS 2390",
    title: "Computer Organization & Architecture",
    description: "二进制与逻辑门、冯·诺依曼模型、LC-3 汇编、数据结构与 I/O。按考试范围 80% Ch6–9、20% Ch1–5 配比练习。",
    semester: "2026 Fall",
    unitCount: 9,
    accent: "#38bdf8",
    dataPath: "data/cps2390",
    files: ["meta.js", "units.js", "questions.js", "exam-final-2024.js", "exam-midterm-2024.js", "exam-midterm-2017.js", "mock-code.js", "i18n-a.js", "i18n-b.js", "i18n-en-exp-a.js", "i18n-en-exp-b.js", "i18n-mock-code.js"]
  });
})();
