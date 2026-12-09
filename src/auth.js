(function () {
  "use strict";

  const Hub = window.StudyHub = window.StudyHub || {};
  const ACCOUNT_KEY = "studyhub:v1:account";
  const SESSION_KEY = "studyhub:v1:session";

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); return true; } catch (error) { return false; }
  }
  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (error) { /* 忽略 */ }
  }

  function loadAccount() {
    const raw = safeGet(ACCOUNT_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !parsed.username || !parsed.hash) return null;
      return parsed;
    } catch (error) {
      return null;
    }
  }

  function saveAccount(account) {
    safeSet(ACCOUNT_KEY, JSON.stringify(account));
  }

  // 纯前端的本机校验，只用于锁住这个本地账号，不是服务器级别的安全认证。
  function cyrb53(text, seed) {
    let h1 = 0xdeadbeef ^ (seed || 0);
    let h2 = 0x41c6ce57 ^ (seed || 0);
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, "0");
  }

  async function hashPassword(username, password) {
    const text = username + "\u0000" + password;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      try {
        const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
        return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
      } catch (error) {
        /* 某些环境（file:// 等）没有 secure context，退回本地哈希。 */
      }
    }
    return "local:" + cyrb53(text) + cyrb53(text, 1) + cyrb53(text, 2);
  }

  function currentUser() {
    const account = loadAccount();
    if (!account) return null;
    return safeGet(SESSION_KEY) === "1" ? account.username : null;
  }

  function lastUser() {
    const account = loadAccount();
    return account ? account.username : "";
  }

  async function login(username, password) {
    const user = String(username || "").trim();
    if (!user) return { ok: false, error: "请输入用户名" };
    if (user.length > 32) return { ok: false, error: "用户名不能超过 32 个字符" };
    if (!password) return { ok: false, error: "请输入密码" };

    const account = loadAccount();
    const hash = await hashPassword(user, password);
    if (account) {
      if (account.username !== user) {
        return { ok: false, error: "本机已绑定账号「" + account.username + "」，请输入该用户名" };
      }
      if (account.hash !== hash) {
        return { ok: false, error: "密码不正确，请重试" };
      }
    } else {
      saveAccount({ username: user, hash: hash, createdAt: new Date().toISOString() });
    }
    safeSet(SESSION_KEY, "1");
    return { ok: true, user: user };
  }

  function logout() {
    safeRemove(SESSION_KEY);
  }

  Hub.Auth = {
    login,
    logout,
    currentUser,
    lastUser,
    hasAccount: function () { return Boolean(loadAccount()); }
  };
})();
