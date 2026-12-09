(function () {
  "use strict";

  const Hub = window.StudyHub = window.StudyHub || {};
  const Storage = Hub.Storage;

  function esc(value) {
    return String(value ?? "").replace(/[&<>'"]/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    })[char]);
  }

  function unitName(data, unitId) {
    const unit = data.units.find((item) => item.id === unitId);
    return unit ? `${unit.number} · ${unit.title}` : "综合";
  }

  function modeName(mode) {
    return { sequence: "顺序练习", random: "随机练习", wrong: "错题重练" }[mode] || "练习";
  }

  function formatDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("zh-CN", {
      month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
    });
  }

  function emptyState(title, text, action) {
    return `<section class="card empty-state">
      <div class="empty-symbol" aria-hidden="true">0</div>
      <h2>${esc(title)}</h2><p>${esc(text)}</p>${action || ""}
    </section>`;
  }

  function renderHome(root) {
    const cards = Hub.registry.map((course) => `<article class="card subject-card" style="--course-accent:${esc(course.accent)}">
      <div class="card-topline"><span class="course-code">${esc(course.code)}</span><span class="course-semester">${esc(course.semester)}</span></div>
      <h2>${esc(course.title)}</h2>
      <p>${esc(course.description)}</p>
      <div class="card-meta"><span>${esc(course.unitCount)} 个学习单元</span><span>本地进度记录</span></div>
      <a class="btn btn-primary" href="#/course/${esc(course.id)}">进入学科 <span aria-hidden="true">→</span></a>
    </article>`).join("");

    root.innerHTML = `<section class="hero">
      <p class="eyebrow">Your study workspace</p>
      <h1>把一门课，变成<br><span class="accent-text">清晰的复习路径。</span></h1>
      <p>按学科整理知识、检索重点、完成练习，再把错题留在同一个地方。登录后自动保存记录，打开即继续。</p>
    </section>
    <section aria-labelledby="subjects-title">
      <div class="section-heading"><div><span class="section-kicker">My subjects</span><h2 id="subjects-title">我的学科</h2></div><span class="muted small">${Hub.registry.length} 门已加入</span></div>
      <div class="subject-grid">${cards}</div>
    </section>
    <section class="action-grid" aria-label="学习流程">
      <article class="card action-card"><span class="action-number">01 · UNDERSTAND</span><h3>先建立结构</h3><p>按课件单元整理重点、代码、易错点与术语，不再面对散乱页面。</p></article>
      <article class="card action-card"><span class="action-number">02 · PRACTICE</span><h3>再主动回忆</h3><p>按范围练习，即时查看解析与来源，用输出检验是否真正理解。</p></article>
      <article class="card action-card"><span class="action-number">03 · REVISIT</span><h3>最后针对复习</h3><p>错题和历史按学科隔离，下一次可以直接从薄弱点开始。</p></article>
    </section>`;
  }

  function renderCourse(root, data) {
    const meta = data.meta;
    const history = Storage.getHistory(meta.id);
    const wrongCount = Object.keys(Storage.getWrong(meta.id)).length;
    const recent = history[0];
    const units = data.units.map((unit) => `<a class="card unit-card" href="#/notes/${meta.id}/${unit.id}">
      <span class="unit-number">UNIT ${esc(unit.number)}</span>
      <h3>${esc(unit.title)}</h3><span class="english">${esc(unit.englishTitle)}</span>
      <p>${esc(unit.summary)}</p>
    </a>`).join("");
    const quick = data.units.map((unit) => `<details class="card knowledge-section">
      <summary><strong>${esc(unit.number)} · ${esc(unit.title)}</strong> <span class="faint small">${esc(unit.englishTitle)}</span></summary>
      <ul class="quick-list">${unit.quick.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    </details>`).join("");

    root.innerHTML = `<section class="hero">
      <p class="eyebrow">${esc(meta.semester)} · Course workspace</p>
      <h1>${esc(meta.code)}<br><span class="accent-text">${esc(meta.title)}</span></h1>
      <p>${esc(meta.description)}</p>
    </section>
    <section class="metric-grid" aria-label="课程统计">
      <article class="card metric"><strong>${data.units.length}</strong><span>学习单元</span></article>
      <article class="card metric"><strong>${data.questions.length}</strong><span>${esc(meta.questionLabel)}</span></article>
      <article class="card metric"><strong>${meta.sourceFiles}</strong><span>已核对课件文件</span></article>
      <article class="card metric"><strong>${wrongCount}</strong><span>当前错题</span></article>
    </section>
    <div class="notice"><strong>题目说明：</strong>当前题目仅用于课件概念自测，不是教师出题。老师题目提供后会作为独立批次加入。</div>
    <section class="action-grid" aria-label="课程功能">
      <a class="card action-card" href="#/notes/${meta.id}"><span class="action-number">KNOWLEDGE</span><h3>知识总结</h3><p>逐单元阅读，或全文搜索定义、规则、复杂度和代码。</p><span class="action-arrow" aria-hidden="true">开始学习 →</span></a>
      <a class="card action-card" href="#/quiz/${meta.id}"><span class="action-number">PRACTICE</span><h3>开始刷题</h3><p>选择范围与模式，作答后查看解析，自动追踪错题。</p><span class="action-arrow" aria-hidden="true">配置练习 →</span></a>
      <a class="card action-card" href="#/records/${meta.id}"><span class="action-number">REVIEW</span><h3>错题与记录</h3><p>${wrongCount ? `有 ${wrongCount} 道错题等待重练。` : "查看历史成绩、错题和本地数据导出。"}</p><span class="action-arrow" aria-hidden="true">查看记录 →</span></a>
    </section>
    ${recent ? `<section class="card unit-intro" style="margin-top:28px"><span class="section-kicker">Last session</span><h2 style="font-size:22px">最近完成：${recent.score} / ${recent.total}</h2><p>${esc(modeName(recent.mode))} · ${esc(unitName(data, recent.unitId))} · ${esc(formatDate(recent.completedAt))}</p><a class="btn btn-ghost btn-small" href="#/records/${meta.id}">全部学习记录</a></section>` : ""}
    <section aria-labelledby="units-title"><div class="section-heading"><div><span class="section-kicker">Course map</span><h2 id="units-title">课程单元</h2><p>${esc(meta.lastScope)}</p></div></div><div class="unit-grid">${units}</div></section>
    <section aria-labelledby="quick-title"><div class="section-heading"><div><span class="section-kicker">Final review</span><h2 id="quick-title">考前速查</h2><p>展开单元，快速过一遍最重要的判断规则。</p></div></div>${quick}</section>`;
  }

  function unitMarkup(unit) {
    const sections = unit.sections.map((section, index) => `<article class="card knowledge-section section-clickable" role="button" tabindex="0" data-unit-id="${esc(unit.id)}" data-section-index="${index}" data-search="${esc([section.title, ...section.points].join(" ").toLowerCase())}" aria-label="查看 ${esc(section.title)} 详细内容">
      <span class="section-kicker">SECTION ${String(index + 1).padStart(2, "0")}</span>
      <h3>${esc(section.title)}</h3>
      <ul>${section.points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
      ${section.code ? `<span class="code-label">${esc(section.code.label)}</span><pre><code>${esc(section.code.content)}</code></pre>` : ""}
      <div class="section-footer"><span class="section-source">来源：${esc(section.source)}</span><span class="section-more">查看详情 →</span></div>
    </article>`).join("");
    return `<section class="unit-content" data-unit="${esc(unit.id)}">
      <header class="card unit-intro">
        <span class="section-kicker">${esc(unit.lecture)} · ${esc(unit.chapter)}</span>
        <h2>${esc(unit.number)} · ${esc(unit.title)}</h2><span class="english-title">${esc(unit.englishTitle)}</span>
        <p>${esc(unit.summary)}</p><span class="source-line">${esc(unit.source)}</span>
        ${unit.sourceNote ? `<div class="notice" style="margin-top:16px">${esc(unit.sourceNote)}</div>` : ""}
      </header>
      ${sections}
      <aside class="card pitfall-box"><h3>易错点</h3><ul>${unit.pitfalls.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></aside>
      <section aria-label="${esc(unit.title)}词汇"><div class="section-heading"><div><span class="section-kicker">Glossary</span><h2>关键词汇</h2></div></div><div class="glossary-grid">${unit.glossary.map((item) => `<div class="glossary-item"><strong>${esc(item.term)}</strong><span>${esc(item.meaning)}</span></div>`).join("")}</div></section>
      <aside class="card quick-panel"><h3>考前速查</h3><ul class="quick-list">${unit.quick.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></aside>
    </section>`;
  }

  function sectionDetailMarkup(unit, section, sectionIndex, courseId) {
    const related = unit._allQuestions || [];
    const glossaryPreview = unit.glossary.slice(0, 8);
    return `<div class="detail-overlay" data-close-detail>
      <div class="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button class="detail-close" type="button" data-close-detail aria-label="关闭详情">✕</button>
        <span class="section-kicker">${esc(unit.number)} · ${esc(unit.title)} · SECTION ${String(sectionIndex + 1).padStart(2, "0")}</span>
        <h2 id="detail-title">${esc(section.title)}</h2>
        <p class="detail-source">来源：${esc(section.source)}</p>

        <div class="detail-block">
          <h3>核心要点</h3>
          <ul class="detail-points">${section.points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
        </div>

        ${section.code ? `<div class="detail-block"><h3>${esc(section.code.label)}</h3><pre class="detail-code"><code>${esc(section.code.content)}</code></pre></div>` : ""}

        ${section.details ? `<div class="detail-block"><h3>深入讲解</h3><div class="detail-prose">${section.details.split("\n").map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>` : ""}

        <div class="detail-block">
          <h3>本单元易错点</h3>
          <ul class="detail-points pitfalls">${unit.pitfalls.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        </div>

        <div class="detail-block">
          <h3>关键词汇</h3>
          <div class="glossary-grid">${glossaryPreview.map((item) => `<div class="glossary-item"><strong>${esc(item.term)}</strong><span>${esc(item.meaning)}</span></div>`).join("")}</div>
        </div>

        <div class="detail-block">
          <h3>考前速查</h3>
          <ul class="quick-list">${unit.quick.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        </div>

        <div class="detail-actions">
          <a class="btn btn-primary" href="#/quiz/${esc(courseId)}" data-close-detail>刷本单元的题（${related.length} 道）→</a>
        </div>
      </div>
    </div>`;
  }

  function renderNotes(root, data, unitId) {
    const courseId = data.meta.id;
    const selected = data.units.some((unit) => unit.id === unitId) ? unitId : "all";
    if (selected !== "all") Storage.setRecentUnit(courseId, selected);
    const filters = [{ id: "all", number: "ALL", title: "全部单元" }, ...data.units]
      .map((unit) => `<a class="unit-filter ${selected === unit.id ? "active" : ""}" href="#/notes/${courseId}${unit.id === "all" ? "" : "/" + unit.id}">${esc(unit.number)} · ${esc(unit.title)}</a>`).join("");

    root.innerHTML = `<div class="page-heading"><div><span class="section-kicker">Knowledge library</span><h1>知识总结</h1><p>中文理解，保留英文术语；每一组内容都标注课件出处。</p></div><a class="btn btn-primary" href="#/quiz/${courseId}">练一练 <span aria-hidden="true">→</span></a></div>
      <div class="notes-layout">
        <aside class="card notes-sidebar"><span class="section-kicker">${esc(data.meta.code)} Units</span><nav aria-label="知识单元">${filters}</nav></aside>
        <div><div class="search-wrap"><label class="sr-only" for="note-search">搜索知识点</label><input id="note-search" class="search-input" type="search" placeholder="搜索：base case、O(log n)、hashing、平衡因子…" autocomplete="off"><p id="search-status" class="search-status" aria-live="polite"></p></div><div id="notes-content"></div></div>
      </div>`;

    const content = root.querySelector("#notes-content");
    const search = root.querySelector("#note-search");
    const status = root.querySelector("#search-status");

    function draw() {
      const query = search.value.trim().toLowerCase();
      let visible = selected === "all" ? data.units : data.units.filter((unit) => unit.id === selected);
      if (query) {
        visible = visible.filter((unit) => {
          const text = [unit.title, unit.englishTitle, unit.summary, ...unit.quick, ...unit.pitfalls,
            ...unit.sections.flatMap((section) => [section.title, ...section.points, section.code?.content || ""]),
            ...unit.glossary.flatMap((item) => [item.term, item.meaning])].join(" ").toLowerCase();
          return text.includes(query);
        });
      }
      status.textContent = query ? `找到 ${visible.length} 个相关单元` : `正在浏览 ${visible.length} 个单元`;
      content.innerHTML = visible.length ? visible.map(unitMarkup).join("") : emptyState("没有匹配的内容", "换一个术语，或清除搜索后按单元浏览。", "");
    }

    search.addEventListener("input", draw);
    draw();

    function closeDetail() {
      const overlay = root.querySelector(".detail-overlay");
      if (overlay) overlay.remove();
      document.removeEventListener("keydown", onKeydown);
    }
    function onKeydown(event) {
      if (event.key === "Escape") closeDetail();
    }
    function openDetail(unitIdValue, sectionIndex) {
      const unit = data.units.find((item) => item.id === unitIdValue);
      if (!unit) return;
      const section = unit.sections[sectionIndex];
      if (!section) return;
      closeDetail();
      unit._allQuestions = data.questions.filter((q) => q.unitId === unit.id);
      const holder = document.createElement("div");
      holder.innerHTML = sectionDetailMarkup(unit, section, sectionIndex, courseId);
      const overlay = holder.firstElementChild;
      root.appendChild(overlay);
      document.addEventListener("keydown", onKeydown);
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay || event.target.closest(".detail-close") || event.target.closest("a[data-close-detail]")) {
          closeDetail();
        }
      });
      overlay.querySelector(".detail-close").focus();
    }
    content.addEventListener("click", (event) => {
      const card = event.target.closest(".section-clickable");
      if (card) openDetail(card.dataset.unitId, Number(card.dataset.sectionIndex));
    });
    content.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest(".section-clickable");
      if (card) {
        event.preventDefault();
        openDetail(card.dataset.unitId, Number(card.dataset.sectionIndex));
      }
    });
  }

  function renderRecords(root, data) {
    const courseId = data.meta.id;
    const wrong = Storage.getWrong(courseId);
    const questions = data.questions.filter((question) => wrong[question.id]);
    const history = Storage.getHistory(courseId);
    const wrongCards = questions.map((question) => {
      const answer = question.options && question.options.find((option) => option.id === question.answer);
      return `<article class="card record-card"><span class="section-kicker">${esc(unitName(data, question.unitId))}</span><h3>${esc(question.stem)}</h3><p class="record-answer">正确答案：${esc(answer ? answer.text : (question.reference || "—"))}</p><p>${esc(question.explanation)}</p><span class="source-line">${esc(question.source)}</span><div class="button-row" style="margin-top:14px"><button class="btn btn-small btn-ghost" type="button" data-remove-wrong="${esc(question.id)}">标记已掌握</button></div></article>`;
    }).join("");
    const historyRows = history.map((item) => `<tr><td data-label="时间">${esc(formatDate(item.completedAt))}</td><td data-label="范围">${esc(unitName(data, item.unitId))}</td><td data-label="模式">${esc(modeName(item.mode))}</td><td data-label="成绩"><strong>${item.score} / ${item.total}</strong></td><td data-label="正确率">${item.total ? Math.round(item.score / item.total * 100) : 0}%</td></tr>`).join("");

    root.innerHTML = `<div class="page-heading"><div><span class="section-kicker">Your progress</span><h1>错题与记录</h1><p>只保存在当前浏览器，并按学科分别记录。</p></div><div class="button-row"><button id="export-records" class="btn btn-ghost" type="button">导出 JSON</button><button id="clear-records" class="btn btn-ghost btn-danger" type="button">清空记录</button></div></div>
      <section aria-labelledby="wrong-title"><div class="section-heading"><div><span class="section-kicker">Mistake notebook</span><h2 id="wrong-title">错题本</h2><p>在错题重练中答对会自动移除，也可以手动标记已掌握。</p></div>${questions.length ? `<a class="btn btn-mint" href="#/quiz/${courseId}/wrong">只刷错题 (${questions.length})</a>` : ""}</div>
      <div class="record-list">${questions.length ? wrongCards : emptyState("错题本是空的", "练习中答错的题目会自动出现在这里。", `<a class="btn btn-primary" href="#/quiz/${courseId}">开始练习</a>`)}</div></section>
      <section aria-labelledby="history-title"><div class="section-heading"><div><span class="section-kicker">Session history</span><h2 id="history-title">成绩记录</h2><p>保留最近 50 次已完成的练习。</p></div></div>
      ${history.length ? `<div class="card" style="padding:10px 20px;overflow-x:auto"><table class="history-table"><thead><tr><th>时间</th><th>范围</th><th>模式</th><th>成绩</th><th>正确率</th></tr></thead><tbody>${historyRows}</tbody></table></div>` : emptyState("还没有成绩记录", "完成一次练习后，成绩会显示在这里。", "")}</section>`;

    root.querySelectorAll("[data-remove-wrong]").forEach((button) => {
      button.addEventListener("click", () => {
        Storage.removeWrong(courseId, button.dataset.removeWrong);
        document.dispatchEvent(new CustomEvent("studyhub:records"));
        renderRecords(root, data);
      });
    });

    root.querySelector("#export-records").addEventListener("click", () => {
      const json = JSON.stringify(Storage.exportCourse(courseId), null, 2);
      const link = document.createElement("a");
      link.href = "data:application/json;charset=utf-8," + encodeURIComponent(json);
      link.download = `studyhub-${courseId}-records.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    });

    root.querySelector("#clear-records").addEventListener("click", () => {
      if (!window.confirm("确定清空本学科的错题、成绩和最近学习位置吗？此操作无法撤销。")) return;
      Storage.clear(courseId);
      document.dispatchEvent(new CustomEvent("studyhub:records"));
      renderRecords(root, data);
    });
  }

  Hub.Views = { esc, unitName, modeName, renderHome, renderCourse, renderNotes, renderRecords };
})();
