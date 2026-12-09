(function () {
  "use strict";

  const Hub = window.StudyHub;
  const root = document.querySelector("#main-content");
  const nav = document.querySelector("#primary-nav");
  const announcer = document.querySelector("#announcer");
  let renderVersion = 0;
  let activeCourse = null;

  function renderAccountBar() {
    const tools = document.querySelector("#account-tools");
    if (!tools) return;
    const user = Hub.Auth.currentUser();
    if (!user) { tools.innerHTML = ""; return; }
    tools.innerHTML = `<span class="user-chip" title="当前账号">${Hub.Views.esc(user)}</span><button class="btn btn-ghost btn-small" type="button" id="logout-account">退出登录</button>`;
    tools.querySelector("#logout-account").addEventListener("click", () => {
      Hub.Auth.logout();
      renderAccountBar();
      renderRoute();
    });
  }

  function renderLogin() {
    activeCourse = null;
    nav.innerHTML = "";
    const last = Hub.Auth.lastUser();
    root.innerHTML = `<section class="login-shell">
      <form class="card login-card" id="login-form" novalidate>
        <span class="section-kicker">Welcome back</span>
        <h1>登录 StudyHub</h1>
        <p class="muted">输入用户名和密码即可开始。首次输入会自动创建这个本机账号，之后打开会自动登录。</p>
        <label class="login-field"><span>用户名</span><input name="username" type="text" autocomplete="username" maxlength="32" value="${Hub.Views.esc(last)}" required></label>
        <label class="login-field"><span>密码</span><input name="password" type="password" autocomplete="current-password" required></label>
        <p class="login-error" id="login-error" role="alert"></p>
        <button class="btn btn-primary login-submit" type="submit">登录 / 创建账号</button>
        <p class="login-note">无需注册。本机只保存这一个账号，数据只存在当前浏览器。</p>
      </form>
    </section>`;
    document.title = "登录 · StudyHub";
    const form = root.querySelector("#login-form");
    const errorBox = root.querySelector("#login-error");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      errorBox.textContent = "";
      const submit = form.querySelector(".login-submit");
      submit.disabled = true;
      const result = await Hub.Auth.login(form.elements.username.value, form.elements.password.value);
      submit.disabled = false;
      if (!result.ok) {
        errorBox.textContent = result.error;
        return;
      }
      renderAccountBar();
      renderRoute();
    });
  }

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
    const user = Hub.Auth.currentUser();
    if (!user) {
      renderLogin();
      return;
    }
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
    if (!Hub.Auth.currentUser()) return;
    renderRoute();
    window.scrollTo({ top: 0, behavior: "auto" });
  });
  document.addEventListener("studyhub:records", () => {
    if (!activeCourse) return;
    const badge = nav.querySelector('a[href="#/records/' + activeCourse + '"] .nav-count');
    if (badge) badge.textContent = String(Object.keys(Hub.Storage.getWrong(activeCourse)).length);
  });
  document.addEventListener("studyhub:lang", () => {
    if (!Hub.Auth.currentUser()) return;
    const route = parseRoute();
    if (route.parts[0] === "quiz") return; // 刷题页自己保留进度重绘
    renderRoute();
  });

  renderAccountBar();
  renderRoute();
})();
