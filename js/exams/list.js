// The exams shown on the homepage, grouped by subject, in order. Each exam name
// matches a file in this folder (js/exams/<name>.js). To add an exam, copy an
// existing file, give it a new `id` and `title`, and add its name here. To add a
// subject, add a new { subject, exams } entry.
window.EXAM_SUBJECTS = [
  { subject: "Neuro", exams: ["exam-1", "exam-2"] },
  { subject: "Heme/Onc", exams: ["heme-onc-1"] }
];
