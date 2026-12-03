(function () {
  "use strict";

  const Hub = window.StudyHub = window.StudyHub || {};
  const prefix = "studyhub:v1:";
  const memory = new Map();

  function key(courseId, name) {
    return prefix + courseId + ":" + name;
  }

  function read(courseId, name, fallback) {
    const storageKey = key(courseId, name);
    try {
      const value = localStorage.getItem(storageKey);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      return memory.has(storageKey) ? memory.get(storageKey) : fallback;
    }
  }

  function write(courseId, name, value) {
    const storageKey = key(courseId, name);
    memory.set(storageKey, value);
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function remove(courseId, name) {
    const storageKey = key(courseId, name);
    memory.delete(storageKey);
    try { localStorage.removeItem(storageKey); } catch (error) { /* Memory fallback already cleared. */ }
  }

  function getWrong(courseId) {
    return read(courseId, "wrong", {});
  }

  function recordAnswer(courseId, questionId, correct, mode) {
    const wrong = getWrong(courseId);
    if (!correct) {
      wrong[questionId] = { addedAt: new Date().toISOString() };
    } else if (mode === "wrong") {
      delete wrong[questionId];
    }
    write(courseId, "wrong", wrong);
  }

  function removeWrong(courseId, questionId) {
    const wrong = getWrong(courseId);
    delete wrong[questionId];
    write(courseId, "wrong", wrong);
  }

  function getHistory(courseId) {
    return read(courseId, "history", []);
  }

  function addHistory(courseId, result) {
    const history = getHistory(courseId);
    history.unshift({ ...result, completedAt: new Date().toISOString() });
    write(courseId, "history", history.slice(0, 50));
  }

  function setRecentUnit(courseId, unitId) {
    write(courseId, "recentUnit", unitId);
  }

  function getRecentUnit(courseId) {
    return read(courseId, "recentUnit", null);
  }

  function clear(courseId) {
    remove(courseId, "wrong");
    remove(courseId, "history");
    remove(courseId, "recentUnit");
  }

  function exportCourse(courseId) {
    return {
      app: "StudyHub",
      version: 1,
      courseId,
      exportedAt: new Date().toISOString(),
      wrong: getWrong(courseId),
      history: getHistory(courseId)
    };
  }

  Hub.Storage = {
    getWrong,
    recordAnswer,
    removeWrong,
    getHistory,
    addHistory,
    setRecentUnit,
    getRecentUnit,
    clear,
    exportCourse
  };
})();
