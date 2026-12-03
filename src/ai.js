(function () {
  "use strict";

  const Hub = window.StudyHub;
  const BASE = "http://127.0.0.1:11434";
  let cachedModel = null;

  async function request(path, options) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 120000);
    try {
      const response = await fetch(BASE + path, { ...options, signal: controller.signal });
      if (!response.ok) throw new Error("Ollama 返回 HTTP " + response.status);
      return await response.json();
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function detect() {
    if (cachedModel) return cachedModel;
    let data;
    try {
      data = await request("/api/tags", { method: "GET" });
    } catch (error) {
      throw new Error("连不上本机 Ollama。请用“启动 StudyHub”脚本打开网站，并确认 Ollama 正在运行。");
    }
    const model = data?.models?.[0]?.name;
    if (!model) throw new Error("Ollama 里没有已安装的模型，请先执行 ollama pull。");
    cachedModel = model;
    return model;
  }

  async function review(question, studentAnswer) {
    const model = await detect();
    const data = await request("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        stream: false,
        options: { temperature: 0.2, num_predict: 320 },
        messages: [
          {
            role: "system",
            content: "你是 CPS2232 数据结构课程助教。只能依据给出的题目和参考答案点评，不得补充题目未提供的事实，不得编造节点、数字或结论。用简体中文回答，总字数不超过 120 字。"
          },
          {
            role: "user",
            content: "题目：" + question.stem +
              "\n参考答案：" + question.reference +
              "\n学生作答：" + (studentAnswer || "（未填写）") +
              "\n请按三点简短点评：1. 覆盖了哪些关键点；2. 漏掉或说错什么；3. 一句改进建议。"
          }
        ]
      })
    });
    const text = (data?.message?.content || "").trim();
    if (!text) throw new Error("模型没有返回内容，请重试。");
    return { model, text };
  }

  Hub.AI = { base: BASE, detect, review };
})();
