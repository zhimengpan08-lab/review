(function () {
  "use strict";

  const Hub = window.StudyHub;
  const root = document.querySelector("#main-content");
  const nav = document.querySelector("#primary-nav");
  const announcer = document.querySelector("#announcer");
  let renderVersion = 0;
  let activeCourse = null;

  function parseRoute() {
    const hash = window.location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean).map((part) => {
      try { return decodeURIComponent(part); } catch (error) { return part; }
    });
    return { parts, path: "/" + parts.join("/") };
  }

  function navLink(href, label, active, count) {
    return `<a class="nav-link ${active ? "active" : ""}" href="${href}" ${active ? 'aria-current="page"' : ""}>${Hub.Views.esc(label)}${count === undefined ? "" : `<span class="nav-count">${count}</span>`}</a>`;
  }

  function renderNav(route, data) {
    const section = route.parts[0] || "home";
    const courseId = data?.meta.id;
    const wrongCount = courseId ? Object.keys(Hub.Storage.getWrong(courseId)).length : 0;
    nav.innerHTML = [
      navLink("#/", "全部学科", section === "home"),
      courseId ? navLink(`#/course/${courseId}`, data.meta.code, section === "course") : "",
      courseId ? navLink(`#/notes/${courseId}`, "知识总结", section === "notes") : "",
      courseId ? navLink(`#/quiz/${courseId}`, "刷题", section === "quiz") : "",
      courseId ? navLink(`#/records/${courseId}`, "错题与记录", section === "records", wrongCount) : ""
    ].join("");
  }

  function showError(error) {
    const message = error instanceof Error ? error.message : String(error);
    root.innerHTML = `<section class="card error-box" role="alert"><span class="section-kicker">Something went wrong</span><h1>页面暂时无法显示</h1><p>${Hub.Views.esc(message)}</p><div class="button-row"><button id="retry-route" class="btn btn-primary" type="button">重新加载</button><a class="btn btn-ghost" href="#/">返回全部学科</a></div></section>`;
    root.querySelector("#retry-route").addEventListener("click", renderRoute);
    document.title = "加载失败 · StudyHub";
  }

  function routeTitle(route, data, unitId) {
    if (!data) return "StudyHub · 多学科学习空间";
    const section = route.parts[0];
    const course = `${data.meta.code} · StudyHub`;
    if (section === "notes") {
      const unit = data.units.find((item) => item.id === unitId);
      return `${unit ? unit.title + " · " : "知识总结 · "}${course}`;
    }
    if (section === "quiz") return `${route.parts[2] === "wrong" ? "错题重练" : "刷题"} · ${course}`;
    if (section === "records") return `错题与记录 · ${course}`;
    return `${data.meta.code} ${data.meta.title} · StudyHub`;
  }

  async function renderRoute() {
    const version = ++renderVersion;
    const route = parseRoute();
    const [section, courseId, detail] = route.parts;

    if (!section) {
      activeCourse = null;
      renderNav({ parts: ["home"] }, null);
      Hub.Views.renderHome(root);
      document.title = routeTitle(route, null);
      announcer.textContent = "全部学科";
      return;
    }

    const entry = Hub.getCourseEntry(courseId);
    const validSections = ["course", "notes", "quiz", "records"];
    if (!entry || !validSections.includes(section) || (section === "course" && detail) ||
        (section === "quiz" && detail && detail !== "wrong") || (section === "records" && detail)) {
      showError(new Error("这个页面地址不存在，请从学科首页重新进入。"));
      nav.innerHTML = navLink("#/", "全部学科", false);
      activeCourse = null;
      return;
    }

    activeCourse = courseId;
    renderNav(route, { meta: { id: entry.id, code: entry.code } });
    root.innerHTML = '<div class="loading" role="status">正在加载课程内容…</div>';
    try {
      const data = await Hub.loadCourse(courseId);
      if (version !== renderVersion) return;
      renderNav(route, data);
      if (section === "course") Hub.Views.renderCourse(root, data);
      else if (section === "notes") Hub.Views.renderNotes(root, data, detail);
      else if (section === "quiz") Hub.Quiz.render(root, data, detail === "wrong" ? "wrong" : null);
      else Hub.Views.renderRecords(root, data);
      document.title = routeTitle(route, data, detail);
      announcer.textContent = document.title;
    } catch (error) {
      if (version === renderVersion) showError(error);
    }
  }

  document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    root.focus({ preventScroll: true });
    root.scrollIntoView({ block: "start" });
  });

  window.addEventListener("hashchange", () => {
    renderRoute();
    window.scrollTo({ top: 0, behavior: "auto" });
  });
  document.addEventListener("studyhub:records", () => {
    if (!activeCourse) return;
    const badge = nav.querySelector('a[href="#/records/' + activeCourse + '"] .nav-count');
    if (badge) badge.textContent = String(Object.keys(Hub.Storage.getWrong(activeCourse)).length);
  });

  renderRoute();
})();
