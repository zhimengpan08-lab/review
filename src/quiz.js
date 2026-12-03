(function () {
  "use strict";

  const Hub = window.StudyHub = window.StudyHub || {};
  const Storage = Hub.Storage;

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const target = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[target]] = [copy[target], copy[index]];
    }
    return copy;
  }

  function categoryName(category) {
    return category === "instructor" ? "原题" : "模拟题";
  }

  function typeName(question) {
    if (question.type !== "short") return "选择题";
    return question.input === false ? "简答/大题" : "填空题";
  }

  function imagePreviewMarkup(images, removable) {
    return images.map((src, index) => `<figure class="answer-image">
      <img src="${Hub.Views.esc(src)}" alt="作答图片 ${index + 1}">
      ${removable ? `<button class="image-remove" type="button" data-remove-image="${index}" aria-label="移除图片 ${index + 1}">×</button>` : ""}
    </figure>`).join("");
  }

  function renderQuiz(root, data, presetMode) {
    const esc = Hub.Views.esc;
    const courseId = data.meta.id;
    let session = null;

    function eligibleQuestions(config) {
      const wrong = Storage.getWrong(courseId);
      return data.questions.filter((question) => {
        if (config.unitId !== "all" && question.unitId !== config.unitId) return false;
        if (config.category !== "all" && question.category !== config.category) return false;
        const isShort = question.type === "short";
        if (config.type === "single" && isShort) return false;
        if (config.type === "short" && !isShort) return false;
        if (config.mode === "wrong" && !wrong[question.id]) return false;
        return true;
      });
    }

    function selectExamQuestions(pool, count) {
      const ratio = data.meta.examRatio;
      if (!ratio) return shuffle(pool).slice(0, count);
      const coreUnits = new Set(ratio.coreUnits || []);
      const core = pool.filter((question) => coreUnits.has(question.unitId));
      const basic = pool.filter((question) => !coreUnits.has(question.unitId));
      let coreCount = Math.min(Math.round(count * ratio.core), core.length);
      let basicCount = Math.min(count - coreCount, basic.length);
      let remaining = count - coreCount - basicCount;
      if (remaining > 0) {
        const extraCore = Math.min(remaining, core.length - coreCount);
        coreCount += extraCore;
        remaining -= extraCore;
        basicCount += Math.min(remaining, basic.length - basicCount);
      }
      return shuffle([...shuffle(core).slice(0, coreCount), ...shuffle(basic).slice(0, basicCount)]);
    }

    function renderConfig() {
      session = null;
      const categories = [...new Set(data.questions.map((question) => question.category))];
      const ratio = data.meta.examRatio;
      const initialMode = presetMode === "wrong" ? "wrong" : (ratio ? "exam" : "random");
      const modeOptions = `<option value="random">随机练习</option><option value="sequence">全部顺序</option><option value="wrong">只刷错题</option>${ratio ? `<option value="exam">${Hub.Views.esc(ratio.label || "考试配比")}</option>` : ""}`;
      root.innerHTML = `<div class="quiz-shell"><div class="page-heading"><div><span class="section-kicker">Practice setup</span><h1>配置本次练习</h1><p>按当前薄弱点选择范围。作答后立即显示解析与课件来源。</p></div></div>
        <form id="quiz-form" class="card quiz-config">
          <div class="form-grid">
            <div class="field"><label for="quiz-unit">知识范围</label><select id="quiz-unit"><option value="all">全部单元</option>${data.units.map((unit) => `<option value="${esc(unit.id)}">${esc(unit.number)} · ${esc(unit.title)}</option>`).join("")}</select></div>
            <div class="field"><label for="quiz-mode">练习模式</label><select id="quiz-mode">${modeOptions}</select><span class="field-help">错题重练中答对会自动移出错题本</span></div>
            <div class="field"><label for="quiz-category">题目来源</label><select id="quiz-category"><option value="all">全部来源</option>${categories.map((category) => `<option value="${esc(category)}">${esc(categoryName(category))}</option>`).join("")}</select><span class="field-help">原题为老师试卷与题库，模拟题按考点仿写</span></div>
            <div class="field"><label for="quiz-type">题型</label><select id="quiz-type"><option value="all">全部题型</option><option value="single">选择题</option><option value="short">填空 / 简答</option></select><span class="field-help">填空和简答需自评对错</span></div>
            <div class="field"><label for="quiz-count">题目数量</label><input id="quiz-count" type="number" min="1" step="1" value="10" required><span id="count-help" class="field-help"></span></div>
          </div>
          <div class="check-list"><label class="check-label"><input id="shuffle-questions" type="checkbox" checked> 题目乱序</label><label class="check-label"><input id="shuffle-options" type="checkbox"> 选项乱序</label></div>
          <div class="quiz-summary"><span id="pool-summary"></span><span>当前错题：${Object.keys(Storage.getWrong(courseId)).length} 道</span></div>
          <div id="quiz-empty"></div>
          <div class="button-row"><button id="start-quiz" class="btn btn-primary" type="submit">开始练习 <span aria-hidden="true">→</span></button><a class="btn btn-ghost" href="#/course/${courseId}">返回课程</a></div>
        </form></div>`;

      const form = root.querySelector("#quiz-form");
      const unit = root.querySelector("#quiz-unit");
      const mode = root.querySelector("#quiz-mode");
      const category = root.querySelector("#quiz-category");
      const type = root.querySelector("#quiz-type");
      const count = root.querySelector("#quiz-count");
      const shuffleQuestions = root.querySelector("#shuffle-questions");
      const shuffleOptions = root.querySelector("#shuffle-options");
      const startButton = root.querySelector("#start-quiz");
      mode.value = initialMode;

      function readConfig() {
        return {
          unitId: unit.value,
          mode: mode.value,
          category: category.value,
          type: type.value,
          count: Math.max(1, Number.parseInt(count.value, 10) || 1),
          shuffleQuestions: shuffleQuestions.checked,
          shuffleOptions: shuffleOptions.checked
        };
      }

      function updatePool() {
        const pool = eligibleQuestions(readConfig());
        count.max = String(Math.max(1, pool.length));
        if (Number(count.value) > pool.length) count.value = String(Math.max(1, pool.length));
        if (mode.value === "wrong" && pool.length && presetMode === "wrong") count.value = String(pool.length);
        root.querySelector("#count-help").textContent = pool.length ? `当前可选 1–${pool.length} 题` : "当前范围没有题目";
        root.querySelector("#pool-summary").textContent = mode.value === "exam" && pool.length
          ? `匹配 ${pool.length} 题 · 按 80% Ch6–9 / 20% Ch1–5 抽取`
          : `匹配 ${pool.length} 题 · 本次最多 ${Math.min(Number(count.value) || 0, pool.length)} 题`;
        startButton.disabled = pool.length === 0;
        root.querySelector("#quiz-empty").innerHTML = pool.length ? "" : `<div class="empty-state" style="padding:20px"><h3>当前没有可练习题</h3><p>${mode.value === "wrong" ? "这个范围内还没有错题，可先完成普通练习。" : "请更换单元或题目来源。"}</p></div>`;
      }

      [unit, mode, category, type].forEach((control) => control.addEventListener("change", () => {
        if (control === mode) presetMode = null;
        updatePool();
      }));
      count.addEventListener("input", updatePool);
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const config = readConfig();
        const pool = eligibleQuestions(config);
        if (!pool.length) return;
        const total = Math.min(config.count, pool.length);
        const selected = config.mode === "exam"
          ? selectExamQuestions(pool, total)
          : (config.mode === "random" || config.shuffleQuestions ? shuffle(pool) : [...pool]).slice(0, total);
        session = {
          config,
          questions: selected.map((question) => ({
            ...question,
            displayOptions: question.type === "short" ? [] : (config.shuffleOptions ? shuffle(question.options) : [...question.options])
          })),
          current: 0,
          score: 0,
          answers: [],
          images: {}
        };
        renderQuestion();
      });
      updatePool();
    }

    function currentAnswer() {
      return session?.answers.find((answer) => answer.questionId === session.questions[session.current]?.id);
    }

    function renderQuestion() {
      const question = session.questions[session.current];
      const answer = currentAnswer();
      const answered = Boolean(answer);
      const progress = (session.current + (answered ? 1 : 0)) / session.questions.length * 100;
      const isShort = question.type === "short";
      const options = isShort ? "" : question.displayOptions.map((option, index) => {
        const isCorrect = answered && option.id === question.answer;
        const isWrong = answered && option.id === answer.selectedId && !answer.correct;
        return `<button class="option ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}" type="button" data-option="${esc(option.id)}" ${answered ? "disabled" : ""}>
          <span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${esc(option.text)}</span>
        </button>`;
      }).join("");
      const correctOption = isShort ? null : question.options.find((option) => option.id === question.answer);
      const correctLetter = isShort ? -1 : question.displayOptions.findIndex((option) => option.id === question.answer);
      const shortImages = isShort ? (session.images[question.id] || []) : [];

      root.innerHTML = `<div class="quiz-shell">
        <div class="quiz-top"><span>第 ${session.current + 1} / ${session.questions.length} 题 · ${esc(Hub.Views.unitName(data, question.unitId))}</span><span>当前答对 ${session.score} 题</span></div>
        <div class="progress-track" role="progressbar" aria-label="练习进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progress)}"><div class="progress-bar" style="width:${progress}%"></div></div>
        <article class="card question-card"><span class="question-tag">${esc(categoryName(question.category))} · ${esc(typeName(question))} · ${esc(question.unitId)}</span>
          <h1 class="question-stem">${esc(question.stem)}</h1>
          ${isShort ? `<div class="short-answer">
            ${answered ? `<div class="reference-box"><span class="section-kicker">参考答案</span><p class="reference-text">${esc(question.reference)}</p></div>` : `<textarea id="short-input" class="short-input" rows="${question.input === false ? 4 : 3}" placeholder="${question.input === false ? "写下你的答题要点，供 AI 点评（可留空）" : "可以先写下你的答案，再对照参考答案"}"></textarea>
            <div class="answer-attach"><label class="btn btn-ghost btn-small attach-btn" for="answer-image">插入图片</label><input id="answer-image" class="sr-only" type="file" accept="image/*" multiple><span class="faint small">可点击选择、拖入或粘贴手写答案照片；AI 点评只读文字</span></div>`}
            <div id="image-preview" class="image-preview">${imagePreviewMarkup(shortImages, !answered)}</div>
            ${answered ? "" : `<div class="short-tools"><button id="reveal-answer" class="btn btn-ghost btn-small" type="button">查看参考答案</button><button id="ai-review" class="btn btn-ghost btn-small" type="button">AI 点评</button></div>
            <div id="reference-box"></div><div id="ai-box"></div>`}
          </div>` : `<div class="options" aria-label="答案选项">${options}</div>`}
          ${answered ? `<section id="answer-feedback" class="feedback ${answer.correct ? "correct" : "wrong"}" tabindex="-1" aria-live="polite">
            <h3>${answer.correct ? (isShort ? "已记为答对" : "回答正确") : (isShort ? "已记为答错" : "回答错误")}</h3>
            ${isShort ? `<p><strong>参考答案：</strong></p><p class="reference-text">${esc(question.reference)}</p>` : `<p><strong>正确答案：${String.fromCharCode(65 + correctLetter)}.</strong> ${esc(correctOption.text)}</p>`}
            <p>${esc(question.explanation)}</p><span class="feedback-source">来源：${esc(question.source)}</span>
          </section>` : ""}
          <div class="question-actions"><button id="quit-quiz" class="btn btn-ghost btn-small" type="button">退出本次练习</button>
          ${answered ? `<button id="next-question" class="btn btn-primary" type="button">${session.current === session.questions.length - 1 ? "查看成绩" : "下一题"} <span aria-hidden="true">→</span></button>` : `<span class="faint small">${isShort ? "查看参考答案后自评对错" : "选择一个答案后查看解析"}</span>`}</div>
        </article></div>`;

      root.querySelectorAll("[data-option]").forEach((button) => {
        button.addEventListener("click", () => answerQuestion(button.dataset.option));
      });
      const aiButton = root.querySelector("#ai-review");
      if (aiButton && Hub.AI) aiButton.addEventListener("click", async () => {
        const box = root.querySelector("#ai-box");
        const input = root.querySelector("#short-input");
        aiButton.disabled = true;
        box.innerHTML = '<p class="faint small">AI 正在点评，通常需要 10–30 秒…</p>';
        try {
          const result = await Hub.AI.review(question, input ? input.value.trim() : "");
          box.innerHTML = `<div class="reference-box ai-box"><span class="section-kicker">AI 参考点评 · ${esc(result.model)}</span><p class="reference-text">${esc(result.text)}</p><p class="faint small">AI 点评可能有误，请以参考答案和课件为准。</p></div>`;
        } catch (error) {
          box.innerHTML = `<p class="error-text">${esc(error.message || String(error))}</p>`;
          aiButton.disabled = false;
        }
      });
      const reveal = root.querySelector("#reveal-answer");
      if (reveal) reveal.addEventListener("click", () => {
        root.querySelector("#reference-box").innerHTML = `<div class="reference-box"><span class="section-kicker">参考答案</span><p class="reference-text">${esc(question.reference)}</p></div>
          <p class="faint small">对照参考答案，给自己的作答判分：</p>
          <div class="button-row"><button id="judge-correct" class="btn btn-primary btn-small" type="button">我答对了</button><button id="judge-wrong" class="btn btn-ghost btn-small" type="button">我答错了</button></div>`;
        root.querySelector("#judge-correct").addEventListener("click", () => answerShort(true));
        root.querySelector("#judge-wrong").addEventListener("click", () => answerShort(false));
      });
      if (isShort && !answered) {
        const store = session.images[question.id] || (session.images[question.id] = []);
        const paintImages = () => {
          const preview = root.querySelector("#image-preview");
          if (!preview) return;
          preview.innerHTML = imagePreviewMarkup(store, true);
          preview.querySelectorAll("[data-remove-image]").forEach((button) => {
            button.addEventListener("click", () => {
              store.splice(Number(button.dataset.removeImage), 1);
              paintImages();
            });
          });
        };
        const addImages = (files) => {
          const list = Array.from(files || []).filter((file) => file.type.startsWith("image/"));
          if (!list.length) return;
          const room = Math.max(0, 3 - store.length);
          if (!room) {
            document.querySelector("#announcer").textContent = "每题最多放 3 张图片";
            return;
          }
          let pending = Math.min(room, list.length);
          const finishOne = () => {
            pending -= 1;
            if (pending === 0 && session.questions[session.current]?.id === question.id) paintImages();
          };
          list.slice(0, room).forEach((file) => {
            if (file.size > 8 * 1024 * 1024) {
              document.querySelector("#announcer").textContent = "单张图片不能超过 8MB";
              finishOne();
              return;
            }
            const reader = new FileReader();
            reader.onload = () => {
              store.push(String(reader.result));
              finishOne();
            };
            reader.onerror = () => {
              document.querySelector("#announcer").textContent = "图片读取失败，请重试";
              finishOne();
            };
            reader.readAsDataURL(file);
          });
        };
        paintImages();
        const imageInput = root.querySelector("#answer-image");
        if (imageInput) {
          imageInput.addEventListener("change", () => {
            addImages(imageInput.files);
            imageInput.value = "";
          });
        }
        const answerArea = root.querySelector(".short-answer");
        if (answerArea) {
          ["dragover", "dragenter"].forEach((type) => answerArea.addEventListener(type, (event) => {
            if (event.dataTransfer) event.preventDefault();
          }));
          answerArea.addEventListener("drop", (event) => {
            event.preventDefault();
            addImages(event.dataTransfer.files);
          });
        }
        const shortInput = root.querySelector("#short-input");
        if (shortInput) {
          shortInput.addEventListener("paste", (event) => {
            const files = Array.from(event.clipboardData?.files || []);
            if (files.length) {
              event.preventDefault();
              addImages(files);
            }
          });
        }
      }
      root.querySelector("#quit-quiz").addEventListener("click", () => {
        if (window.confirm("退出后不会保存本次未完成的成绩，确定退出吗？")) renderConfig();
      });
      const next = root.querySelector("#next-question");
      if (next) next.addEventListener("click", () => {
        if (session.current === session.questions.length - 1) finishQuiz();
        else { session.current += 1; renderQuestion(); }
      });
      if (answered) root.querySelector("#answer-feedback").focus({ preventScroll: true });
    }

    function answerQuestion(selectedId) {
      if (!session || currentAnswer()) return;
      const question = session.questions[session.current];
      const correct = selectedId === question.answer;
      session.answers.push({ questionId: question.id, selectedId, correct, unitId: question.unitId });
      if (correct) session.score += 1;
      Storage.recordAnswer(courseId, question.id, correct, session.config.mode);
      document.dispatchEvent(new CustomEvent("studyhub:records"));
      document.querySelector("#announcer").textContent = correct ? "回答正确" : "回答错误，请查看解析";
      renderQuestion();
    }

    function answerShort(correct) {
      if (!session || currentAnswer()) return;
      const question = session.questions[session.current];
      session.answers.push({ questionId: question.id, selectedId: correct ? "self-correct" : "self-wrong", correct, unitId: question.unitId });
      if (correct) session.score += 1;
      Storage.recordAnswer(courseId, question.id, correct, session.config.mode);
      document.dispatchEvent(new CustomEvent("studyhub:records"));
      document.querySelector("#announcer").textContent = correct ? "已记为答对" : "已记为答错，请查看参考答案";
      renderQuestion();
    }

    function finishQuiz() {
      const total = session.questions.length;
      const percent = Math.round(session.score / total * 100);
      const byUnit = new Map();
      session.answers.forEach((answer) => {
        const item = byUnit.get(answer.unitId) || { total: 0, correct: 0 };
        item.total += 1;
        if (answer.correct) item.correct += 1;
        byUnit.set(answer.unitId, item);
      });
      Storage.addHistory(courseId, {
        score: session.score,
        total,
        mode: session.config.mode,
        unitId: session.config.unitId,
        category: session.config.category
      });
      document.dispatchEvent(new CustomEvent("studyhub:records"));
      const message = percent >= 90 ? "掌握得很扎实，可以保持错题重练。" : percent >= 70 ? "主体已经掌握，建议针对错题回看对应知识块。" : "建议先复习相关单元，再用小范围练习重新检验。";
      const chips = [...byUnit.entries()].map(([unitId, result]) => `<span class="result-chip">${esc(Hub.Views.unitName(data, unitId))}：${result.correct} / ${result.total}</span>`).join("");
      root.innerHTML = `<div class="quiz-shell"><section class="card result-card"><span class="section-kicker">Session complete</span><h1>本次练习完成</h1>
        <div class="score-ring"><div><strong>${percent}%</strong><span>${session.score} / ${total} 正确</span></div></div>
        <p class="muted">${esc(message)}</p><div class="result-breakdown">${chips}</div>
        <div class="button-row" style="justify-content:center"><button id="retry-quiz" class="btn btn-primary" type="button">按相同设置再练一次</button><a class="btn btn-ghost" href="#/records/${courseId}">查看错题与记录</a><a class="btn btn-ghost" href="#/course/${courseId}">返回课程</a></div>
      </section></div>`;
      root.querySelector("#retry-quiz").addEventListener("click", () => {
        const previous = session;
        const pool = eligibleQuestions(previous.config);
        if (!pool.length) { presetMode = null; renderConfig(); return; }
        const ordered = previous.config.mode === "random" || previous.config.shuffleQuestions ? shuffle(pool) : [...pool];
        session = {
          config: previous.config,
          questions: ordered.slice(0, Math.min(previous.config.count, pool.length)).map((question) => ({
            ...question,
            displayOptions: question.type === "short" ? [] : (previous.config.shuffleOptions ? shuffle(question.options) : [...question.options])
          })),
          current: 0, score: 0, answers: []
        };
        renderQuestion();
      });
      document.querySelector("#announcer").textContent = `练习完成，正确率 ${percent}%`;
    }

    renderConfig();
  }

  Hub.Quiz = { render: renderQuiz };
})();
