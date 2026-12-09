const path = require("node:path");
const fs = require("node:fs");

global.window = global;
const root = path.resolve(__dirname, "..");
require(path.join(root, "data", "registry.js"));
require(path.join(root, "data", "cps2232", "meta.js"));
require(path.join(root, "data", "cps2232", "units.js"));
require(path.join(root, "data", "cps2232", "questions.js"));
require(path.join(root, "data", "cps2232", "mock-extra.js"));
require(path.join(root, "data", "cps2232", "exam-2526f.js"));
require(path.join(root, "data", "cps2232", "exam-2324s.js"));
require(path.join(root, "data", "cps2232", "instructor-bank.js"));
require(path.join(root, "data", "cps2232", "instructor-bank-extra.js"));
require(path.join(root, "data", "cps2232", "short-fill.js"));
require(path.join(root, "data", "cps2232", "short-fill-extra.js"));
require(path.join(root, "data", "cps2232", "short-essay.js"));
require(path.join(root, "data", "cps2232", "short-essay-extra.js"));
for (const file of [
  "i18n-en.js", "i18n-zh-exams.js", "i18n-zh-bank.js", "i18n-zh-fill.js", "i18n-zh-essay.js",
  "i18n-en-exp-exams.js", "i18n-en-exp-bank.js", "i18n-en-exp-fill.js", "i18n-en-exp-essay.js",
  "i18n-en-ref.js", "i18n-en-fix.js"
]) {
  require(path.join(root, "data", "cps2232", file));
}
for (const file of [
  "meta.js", "units.js", "questions.js", "exam-final-2024.js", "exam-midterm-2024.js",
  "exam-midterm-2017.js", "mock-code.js", "i18n-a.js", "i18n-b.js", "i18n-en-exp-a.js", "i18n-en-exp-b.js",
  "i18n-mock-code.js"
]) {
  require(path.join(root, "data", "cps2390", file));
}

const errors = [];
const data = global.StudyHub.courseData.cps2232;
const units = data?.units || [];
const questions = data?.questions || [];
const unitIds = new Set();
const questionIds = new Set();

function check(condition, message) {
  if (!condition) errors.push(message);
}

check(data?.meta?.id === "cps2232", "课程 meta.id 无效");
check(data?.meta?.sourceFiles === 14, "课件来源文件数应为 14");
check(units.length === 13, `单元数应为 13，实际为 ${units.length}`);

for (const unit of units) {
  check(unit.id && !unitIds.has(unit.id), `单元 ID 缺失或重复：${unit.id}`);
  unitIds.add(unit.id);
  check(unit.title && unit.englishTitle && unit.summary, `单元基本信息不完整：${unit.id}`);
  check(unit.source && unit.sections?.length >= 4, `单元来源或知识块不足：${unit.id}`);
  check(unit.quick?.length >= 3 && unit.pitfalls?.length >= 3, `速查或易错点不足：${unit.id}`);
  for (const section of unit.sections || []) {
    check(section.title && section.source && section.points?.length, `知识块不完整：${unit.id}/${section.title}`);
  }
  for (const item of unit.glossary || []) {
    check(item.term && item.meaning, `词汇不完整：${unit.id}`);
  }
}

for (const question of questions) {
  check(question.id && !questionIds.has(question.id), `题目 ID 缺失或重复：${question.id}`);
  questionIds.add(question.id);
  check(unitIds.has(question.unitId), `题目引用不存在的单元：${question.id}`);
  check(question.category === "courseware" || question.category === "instructor", `题目类别无效：${question.id}`);
  check(question.stem && question.explanation && question.source, `题干、解析或来源缺失：${question.id}`);
  if (question.image) {
    check(fs.existsSync(path.join(root, question.image)), `配图文件不存在：${question.id} -> ${question.image}`);
  }
  const isShort = question.type === "short";
  check(question.type === undefined || isShort, `未知题型：${question.id}`);
  if (isShort) {
    check(typeof question.reference === "string" && question.reference.trim(), `缺少参考答案：${question.id}`);
  } else {
    const optionCount = question.options?.length || 0;
    check(optionCount === 2 || optionCount === 4, `选项数量应为 2 或 4：${question.id}`);
    const optionIds = new Set((question.options || []).map((item) => item.id));
    check(optionIds.size === optionCount, `选项 ID 重复：${question.id}`);
    check(optionIds.has(question.answer), `答案不在选项中：${question.id}`);
    check((question.options || []).every((item) => item.text), `选项文字为空：${question.id}`);
  }
}

const coveredUnits = new Set(questions.map((question) => question.unitId));
for (const unitId of unitIds) {
  check(coveredUnits.has(unitId), `单元没有示例题：${unitId}`);
}

// 双语覆盖率：英文模式不允许出现中文（判断题的「正确/错误」在运行时会被替换为 True/False）
const CJK = /[\u4e00-\u9fa5]/;
for (const courseId of ["cps2232", "cps2390"]) {
  const course = global.StudyHub.courseData[courseId];
  const list = course?.questions || [];
  const pack = course?.i18n || {};
  for (const question of list) {
    const tr = (pack[question.id] || {}).en || {};
    const stem = tr.stem || question.stem || "";
    const explanation = tr.explanation || question.explanation || "";
    check(!CJK.test(stem), `英文题干仍是中文：${courseId}/${question.id}`);
    check(!CJK.test(explanation), `英文解析仍是中文：${courseId}/${question.id}`);
    if (question.type === "short") {
      const reference = tr.reference || question.reference || "";
      check(!CJK.test(reference), `英文参考答案仍是中文：${courseId}/${question.id}`);
    } else if (question.options) {
      for (const option of question.options) {
        const text = (tr.options || {})[option.id] || option.text || "";
        check(!CJK.test(text) || text === "正确" || text === "错误", `英文选项仍是中文：${courseId}/${question.id}/${option.id}`);
      }
    }
  }
}

if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):`);
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log("StudyHub data validation passed.");
  console.log(`Courses: ${global.StudyHub.registry.length}`);
  console.log(`Units: ${units.length}`);
  console.log(`Questions: ${questions.length} (${questions.filter((q) => q.category === "instructor").length} instructor, ${questions.filter((q) => q.category === "courseware").length} courseware)`);
  console.log(`Sections: ${units.reduce((sum, unit) => sum + unit.sections.length, 0)}`);
  console.log(`Glossary terms: ${units.reduce((sum, unit) => sum + unit.glossary.length, 0)}`);
  for (const courseId of ["cps2232", "cps2390"]) {
    const course = global.StudyHub.courseData[courseId];
    console.log(`${courseId}: ${(course?.questions || []).length} questions, ${Object.keys(course?.i18n || {}).length} i18n entries`);
  }
}
