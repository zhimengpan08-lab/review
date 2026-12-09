(function () {
  "use strict";

  const pack = {
    "bank-mc-pb-07": {
      en: { options: { a: "Figure a", b: "Figure b", c: "Figure c", d: "Figure d" } }
    }
  };

  const d = StudyHub.courseData.cps2232;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    ["en", "zh"].forEach((code) => {
      if (pack[id][code]) d.i18n[id][code] = Object.assign({}, d.i18n[id][code], pack[id][code]);
    });
  });
})();
