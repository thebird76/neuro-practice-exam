// Loads the exam named in the address (exam.html?exam=exam-2), then the app.
// An unknown or missing name sends the visitor back to the homepage.
(function () {
  "use strict";

  // Reuse this file's own ?v= release version so the exam and app files load fresh too.
  const version = new URL(document.currentScript.src).searchParams.get("v");
  const suffix = version ? `?v=${version}` : "";

  const name = new URLSearchParams(window.location.search).get("exam");
  const known = window.EXAM_SUBJECTS.flatMap((group) => group.exams);
  if (!known.includes(name)) {
    window.location.replace("index.html");
    return;
  }

  function loadScript(src, onload) {
    const script = document.createElement("script");
    script.src = src;
    script.onload = onload;
    document.body.append(script);
  }

  loadScript(`js/exams/${name}.js${suffix}`, () => loadScript(`js/app.js${suffix}`));
})();
