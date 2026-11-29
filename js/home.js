// Homepage: a section per subject in js/exams/list.js, with one card per exam
// showing whether it's not started, in progress, or finished on this device.
(function () {
  "use strict";

  const CONFIG = window.EXAM_CONFIG || {};
  const MINUTES = CONFIG.durationMinutes || 45;
  const container = document.getElementById("subjects");
  // Reuse this file's own ?v= release version so the exam files load fresh too.
  const version = new URL(document.currentScript.src).searchParams.get("v");
  const suffix = version ? `?v=${version}` : "";

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (key === "class") node.className = value;
      else node.setAttribute(key, value);
    }
    node.append(...children.filter((child) => child !== null && child !== undefined));
    return node;
  }

  // Each exam file sets window.EXAM, so load them one at a time and read it after each.
  function loadExam(name) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `js/exams/${name}.js${suffix}`;
      script.onload = () => resolve(window.EXAM);
      script.onerror = reject;
      document.body.append(script);
    });
  }

  function savedState(exam) {
    try {
      return JSON.parse(localStorage.getItem("neuro-exam:" + exam.id)) || null;
    } catch (err) {
      return null;
    }
  }

  function statusFor(exam) {
    const state = savedState(exam);
    const total = exam.questions.length;
    if (state && state.submittedAt) {
      const correct = exam.questions.filter((q) => state.answers[q.id] === q.answer).length;
      return { kind: "done", label: `Completed · ${correct}/${total} (${Math.round((correct / total) * 100)}%)`, action: "See results" };
    }
    if (state && state.startedAt) {
      const answered = Object.keys(state.answers || {}).length;
      return { kind: "progress", label: `In progress · ${answered} of ${total} answered`, action: "Resume exam" };
    }
    return { kind: "new", label: "Not started", action: "Start exam" };
  }

  function renderCard(name, exam, index) {
    const status = statusFor(exam);
    return el("li", { class: "exam-card" },
      el("p", { class: "eyebrow" }, `Exam ${index + 1}`),
      el("h2", null, exam.title),
      el("p", { class: "lede" }, exam.subtitle),
      el("p", { class: "exam-meta" }, `${exam.questions.length} questions · ${MINUTES} minutes`),
      el("div", { class: "exam-card-foot" },
        el("span", { class: "status " + status.kind }, status.label),
        el("a", { class: "btn" + (status.kind === "done" ? "" : " primary"), href: `exam.html?exam=${name}` }, status.action)
      )
    );
  }

  (async function () {
    const sections = [];
    for (const group of window.EXAM_SUBJECTS) {
      const cards = [];
      for (const [index, name] of group.exams.entries()) {
        try {
          cards.push(renderCard(name, await loadExam(name), index));
        } catch (err) {
          cards.push(el("li", { class: "exam-card" }, el("p", { class: "lede" }, `Couldn't load ${name}.`)));
        }
      }
      sections.push(el("section", { class: "subject" },
        el("h2", { class: "subject-title" }, group.subject),
        el("ul", { class: "exam-cards", "aria-label": `${group.subject} exams` }, ...cards)
      ));
    }
    container.replaceChildren(...sections);
  })();
})();
