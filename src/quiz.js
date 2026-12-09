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
    return Hub.I18n ? Hub.I18n.t(category === "instructor" ? "catInstructor" : "catCourseware") : (category === "instructor" ? "原题" : "模拟题");
  }

  function typeName(question) {
    if (question.type !== "short") return Hub.I18n ? Hub.I18n.t("typeChoice") : "选择题";
    return question.input === false
      ? (Hub.I18n ? Hub.I18n.t("typeEssay") : "简答/大题")
      : (Hub.I18n ? Hub.I18n.t("typeFill") : "填空题");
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
    const T = (key, vars) => (Hub.I18n ? Hub.I18n.t(key, vars) : key);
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
      const modeOptions = `<option value="random">${esc(T("modeRandom"))}</option><option value="sequence">${esc(T("modeSequence"))}</option><option value="wrong">${esc(T("modeWrong"))}</option>${ratio ? `<option value="exam">${esc(Hub.I18n && Hub.I18n.lang === "en" ? (ratio.labelEn || ratio.label || "Exam ratio") : (ratio.label || "考试配比"))}</option>` : ""}`;
      root.innerHTML = `<div class="quiz-shell"><div class="page-heading"><div><span class="section-kicker">${esc(T("configKicker"))}</span><h1>${esc(T("configTitle"))}</h1><p>${esc(T("configSubtitle"))}</p></div></div>
        <form id="quiz-form" class="card quiz-config">
          <div class="form-grid">
            <div class="field"><label for="quiz-unit">${esc(T("unitLabel"))}</label><select id="quiz-unit"><option value="all">${esc(T("allUnits"))}</option>${data.units.map((unit) => `<option value="${esc(unit.id)}">${esc(unit.number)} · ${esc(Hub.I18n ? Hub.I18n.unitName(data, unit.id) : unit.title)}</option>`).join("")}</select></div>
            <div class="field"><label for="quiz-mode">${esc(T("modeLabel"))}</label><select id="quiz-mode">${modeOptions}</select><span class="field-help">${esc(T("modeWrongHelp"))}</span></div>
            <div class="field"><label for="quiz-category">${esc(T("categoryLabel"))}</label><select id="quiz-category"><option value="all">${esc(T("allSources"))}</option>${categories.map((category) => `<option value="${esc(category)}">${esc(categoryName(category))}</option>`).join("")}</select><span class="field-help">${esc(T("categoryHelp"))}</span></div>
            <div class="field"><label for="quiz-type">${esc(T("typeLabel"))}</label><select id="quiz-type"><option value="all">${esc(T("allTypes"))}</option><option value="single">${esc(T("typeSingle"))}</option><option value="short">${esc(T("typeShort"))}</option></select><span class="field-help">${esc(T("typeHelp"))}</span></div>
            <div class="field"><label for="quiz-count">${esc(T("countLabel"))}</label><input id="quiz-count" type="number" min="1" step="1" value="10" required><span id="count-help" class="field-help"></span></div>
          </div>
          <div class="check-list"><label class="check-label"><input id="shuffle-questions" type="checkbox" checked> ${esc(T("shuffleQuestions"))}</label><label class="check-label"><input id="shuffle-options" type="checkbox"> ${esc(T("shuffleOptions"))}</label></div>
          <div class="quiz-summary"><span id="pool-summary"></span><span>${esc(T("wrongNow"))}${esc(T("colon"))}${Object.keys(Storage.getWrong(courseId)).length}</span></div>
          <div id="quiz-empty"></div>
          <div class="button-row"><button id="start-quiz" class="btn btn-primary" type="submit">${esc(T("start"))} <span aria-hidden="true">→</span></button><a class="btn btn-ghost" href="#/course/${courseId}">${esc(T("backCourse"))}</a></div>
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
        root.querySelector("#count-help").textContent = pool.length
          ? (Hub.I18n && Hub.I18n.lang === "en" ? `Available 1–${pool.length}` : `当前可选 1–${pool.length} 题`)
          : (Hub.I18n && Hub.I18n.lang === "en" ? "No questions in this scope" : "当前范围没有题目");
        root.querySelector("#pool-summary").textContent = mode.value === "exam" && pool.length
          ? (Hub.I18n && Hub.I18n.lang === "en"
            ? `${pool.length} matched · drawn at 80% Ch6–9 / 20% Ch1–5`
            : `匹配 ${pool.length} 题 · 按 80% Ch6–9 / 20% Ch1–5 抽取`)
          : (Hub.I18n && Hub.I18n.lang === "en"
            ? `${pool.length} matched · this session up to ${Math.min(Number(count.value) || 0, pool.length)}`
            : `匹配 ${pool.length} 题 · 本次最多 ${Math.min(Number(count.value) || 0, pool.length)} 题`);
        startButton.disabled = pool.length === 0;
        root.querySelector("#quiz-empty").innerHTML = pool.length ? "" : `<div class="empty-state" style="padding:20px"><h3>${esc(T("noQuestions"))}</h3><p>${esc(mode.value === "wrong" ? T("noQuestionsWrong") : T("noQuestionsHint"))}</p></div>`;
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
      const view = Hub.I18n
        ? Hub.I18n.content(question, data)
        : { stem: question.stem, options: question.options, explanation: question.explanation, reference: question.reference };
      const optionText = (id, fallback) => {
        const found = view.options && view.options.find((item) => item.id === id);
        return found ? found.text : fallback;
      };
      const options = isShort ? "" : question.displayOptions.map((option, index) => {
        const isCorrect = answered && option.id === question.answer;
        const isWrong = answered && option.id === answer.selectedId && !answer.correct;
        return `<button class="option ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}" type="button" data-option="${esc(option.id)}" ${answered ? "disabled" : ""}>
          <span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${esc(optionText(option.id, option.text))}</span>
        </button>`;
      }).join("");
      const correctOption = isShort ? null : question.options.find((option) => option.id === question.answer);
      const correctLetter = isShort ? -1 : question.displayOptions.findIndex((option) => option.id === question.answer);
      const shortImages = isShort ? (session.images[question.id] || []) : [];

      root.innerHTML = `<div class="quiz-shell">
        <div class="quiz-top"><span>${esc(T("questionOf", { n: session.current + 1, total: session.questions.length }))} · ${esc(Hub.I18n ? Hub.I18n.unitName(data, question.unitId) : Hub.Views.unitName(data, question.unitId))}</span><span>${esc(T("scoreNow"))} ${session.score}${esc(T("scoreUnit"))}</span></div>
        <div class="progress-track" role="progressbar" aria-label="practice progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progress)}"><div class="progress-bar" style="width:${progress}%"></div></div>
        <article class="card question-card"><span class="question-tag">${esc(categoryName(question.category))} · ${esc(typeName(question))} · ${esc(question.unitId)}</span>
          <h1 class="question-stem">${esc(view.stem)}</h1>
          ${view.image ? `<figure class="question-figure"><img src="${esc(view.image)}" alt="${esc(T("figureAlt"))}" loading="lazy"></figure>` : ""}
          ${isShort ? `<div class="short-answer">
            ${answered ? `<div class="reference-box"><span class="section-kicker">${esc(T("refAnswer"))}</span><p class="reference-text">${esc(view.reference)}</p></div>` : `<textarea id="short-input" class="short-input" rows="${question.input === false ? 4 : 3}" placeholder="${esc(question.input === false ? T("refPlaceholderShort") : T("refPlaceholderFill"))}"></textarea>
            <div class="answer-attach"><label class="btn btn-ghost btn-small attach-btn" for="answer-image">${esc(T("insertImage"))}</label><input id="answer-image" class="sr-only" type="file" accept="image/*" multiple><span class="faint small">${esc(T("imageHint"))}</span></div>`}
            <div id="image-preview" class="image-preview">${imagePreviewMarkup(shortImages, !answered)}</div>
            ${answered ? "" : `<div class="short-tools"><button id="reveal-answer" class="btn btn-ghost btn-small" type="button">${esc(T("revealReference"))}</button><button id="ai-review" class="btn btn-ghost btn-small" type="button">${esc(T("aiReview"))}</button></div>
            <div id="reference-box"></div><div id="ai-box"></div>`}
          </div>` : `<div class="options" aria-label="answer options">${options}</div>`}
          ${answered ? `<section id="answer-feedback" class="feedback ${answer.correct ? "correct" : "wrong"}" tabindex="-1" aria-live="polite">
            <h3>${esc(answer.correct ? (isShort ? T("savedCorrect") : T("answeredCorrect")) : (isShort ? T("savedWrong") : T("answeredWrong")))}</h3>
            ${isShort ? `<p><strong>${esc(T("refAnswer"))}${esc(T("colon"))}</strong></p><p class="reference-text">${esc(view.reference)}</p>` : `<p><strong>${esc(T("correctAnswer"))}${esc(T("colon"))}${String.fromCharCode(65 + correctLetter)}.</strong> ${esc(optionText(question.answer, correctOption ? correctOption.text : ""))}</p>`}
            <p>${esc(view.explanation)}</p><span class="feedback-source">${esc(T("answerSource"))}${esc(T("colon"))}${esc(question.source)}</span>
          </section>` : ""}
          <div class="question-actions"><button id="quit-quiz" class="btn btn-ghost btn-small" type="button">${esc(T("quit"))}</button>
          ${answered ? `<button id="next-question" class="btn btn-primary" type="button">${esc(session.current === session.questions.length - 1 ? T("viewResult") : T("next"))} <span aria-hidden="true">→</span></button>` : `<span class="faint small">${esc(isShort ? T("shortHint") : T("selectHint"))}</span>`}</div>
        </article></div>`;

      root.querySelectorAll("[data-option]").forEach((button) => {
        button.addEventListener("click", () => answerQuestion(button.dataset.option));
      });
      const aiButton = root.querySelector("#ai-review");
      if (aiButton && Hub.AI) aiButton.addEventListener("click", async () => {
        const box = root.querySelector("#ai-box");
        const input = root.querySelector("#short-input");
        aiButton.disabled = true;
        box.innerHTML = `<p class="faint small">${esc(T("aiLoading"))}</p>`;
        try {
          const result = await Hub.AI.review(question, input ? input.value.trim() : "");
          box.innerHTML = `<div class="reference-box ai-box"><span class="section-kicker">${esc(T("aiReview"))} · ${esc(result.model)}</span><p class="reference-text">${esc(result.text)}</p><p class="faint small">${esc(T("aiDisclaimer"))}</p></div>`;
        } catch (error) {
          box.innerHTML = `<p class="error-text">${esc(error.message || String(error))}</p>`;
          aiButton.disabled = false;
        }
      });
      const reveal = root.querySelector("#reveal-answer");
      if (reveal) reveal.addEventListener("click", () => {
        root.querySelector("#reference-box").innerHTML = `<div class="reference-box"><span class="section-kicker">${esc(T("refAnswer"))}</span><p class="reference-text">${esc(view.reference)}</p></div>
          <p class="faint small">${esc(T("judgePrompt"))}</p>
          <div class="button-row"><button id="judge-correct" class="btn btn-primary btn-small" type="button">${esc(T("judgeCorrect"))}</button><button id="judge-wrong" class="btn btn-ghost btn-small" type="button">${esc(T("judgeWrong"))}</button></div>`;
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
            document.querySelector("#announcer").textContent = T("imgLimit");
            return;
          }
          let pending = Math.min(room, list.length);
          const finishOne = () => {
            pending -= 1;
            if (pending === 0 && session.questions[session.current]?.id === question.id) paintImages();
          };
          list.slice(0, room).forEach((file) => {
            if (file.size > 8 * 1024 * 1024) {
              document.querySelector("#announcer").textContent = T("imgTooLarge");
              finishOne();
              return;
            }
            const reader = new FileReader();
            reader.onload = () => {
              store.push(String(reader.result));
              finishOne();
            };
            reader.onerror = () => {
              document.querySelector("#announcer").textContent = T("imgFail");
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
        if (window.confirm(T("exitConfirm"))) renderConfig();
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
      document.querySelector("#announcer").textContent = correct ? T("answeredCorrect") : T("answeredWrong");
      renderQuestion();
    }

    function answerShort(correct) {
      if (!session || currentAnswer()) return;
      const question = session.questions[session.current];
      session.answers.push({ questionId: question.id, selectedId: correct ? "self-correct" : "self-wrong", correct, unitId: question.unitId });
      if (correct) session.score += 1;
      Storage.recordAnswer(courseId, question.id, correct, session.config.mode);
      document.dispatchEvent(new CustomEvent("studyhub:records"));
      document.querySelector("#announcer").textContent = correct ? T("savedCorrect") : T("savedWrong");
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
      const message = percent >= 90 ? T("msgHigh") : percent >= 70 ? T("msgMid") : T("msgLow");
      const chips = [...byUnit.entries()].map(([unitId, result]) => `<span class="result-chip">${esc(Hub.I18n ? Hub.I18n.unitName(data, unitId) : Hub.Views.unitName(data, unitId))}${esc(T("colon"))}${result.correct} / ${result.total}</span>`).join("");
      root.innerHTML = `<div class="quiz-shell"><section class="card result-card"><span class="section-kicker">${esc(T("sessionKicker"))}</span><h1>${esc(T("resultTitle"))}</h1>
        <div class="score-ring"><div><strong>${percent}%</strong><span>${session.score} / ${total} ${esc(T("resultCorrect"))}</span></div></div>
        <p class="muted">${esc(message)}</p><div class="result-breakdown">${chips}</div>
        <div class="button-row" style="justify-content:center"><button id="retry-quiz" class="btn btn-primary" type="button">${esc(T("retry"))}</button><a class="btn btn-ghost" href="#/records/${courseId}">${esc(T("viewRecords"))}</a><a class="btn btn-ghost" href="#/course/${courseId}">${esc(T("backCourse"))}</a></div>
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
      document.querySelector("#announcer").textContent = `${T("resultTitle")} ${percent}%`;
    }

    if (root._quizLangHandler) document.removeEventListener("studyhub:lang", root._quizLangHandler);
    root._quizLangHandler = () => {
      const section = window.location.hash.replace(/^#/, "").split("/")[1];
      if (section !== "quiz") return;
      if (session) renderQuestion();
      else renderConfig();
    };
    document.addEventListener("studyhub:lang", root._quizLangHandler);
    renderConfig();
  }

  Hub.Quiz = { render: renderQuiz };
})();
