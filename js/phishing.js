
document.addEventListener("DOMContentLoaded", () => {

let score = 0;
let wrongClicks = 0;

//  SOUND SYSTEM 
const clickSound = new Audio("sounds/click.wav");
const correctSound = new Audio("sounds/correct.wav");
const errorSound = new Audio("sounds/error.wav");
const successSound = new Audio("sounds/success.wav");

let soundEnabled = localStorage.getItem("sound") !== "false";

function playSound(sound) {
  if (!soundEnabled) return;

  sound.currentTime = 0;
  sound.play().catch(() => {});
}

// ELEMENTS
const clues = document.querySelectorAll(".clue");
const scoreText = document.getElementById("score");
const feedback = document.getElementById("feedback");
const resetBtn = document.getElementById("resetBtn");
const submitBtn = document.getElementById("submitBtn");

const emails = document.querySelectorAll(".email");
const prevEmailBtn = document.getElementById("prevEmailBtn");
const nextEmailBtn = document.getElementById("nextEmailBtn");
const emailNavText = document.getElementById("emailNavText");

// Summary
const summaryBox = document.getElementById("summaryBox");
const summaryText = document.getElementById("summaryText");
const sumCorrect = document.getElementById("sumCorrect");
const sumTotal = document.getElementById("sumTotal");
const sumWrong = document.getElementById("sumWrong");
const sumRank = document.getElementById("sumRank");
const playAgainBtn = document.getElementById("playAgainBtn");

let currentEmail = 1;
const totalEmails = emails.length;

// SCORE SYSTEM
function totalForEmail(emailNum) {
  return [...clues].filter(
    (c) => c.dataset.email === String(emailNum) && c.dataset.correct === "true"
  ).length;
}

function scoreForEmail(emailNum) {
  return [...clues].filter(
    (c) =>
      c.dataset.email === String(emailNum) &&
      c.dataset.correct === "true" &&
      c.classList.contains("correct")
  ).length;
}

function wrongForEmail(emailNum) {
  return [...clues].filter(
    (c) => c.dataset.email === String(emailNum) && c.classList.contains("wrong")
  ).length;
}

function setFeedback(message, type = "neutral") {
  feedback.textContent = message;
  feedback.classList.remove("neutral", "good", "bad");
  feedback.classList.add(type);
}

function updateScore() {
  const total = totalForEmail(currentEmail);
  score = scoreForEmail(currentEmail);
  wrongClicks = wrongForEmail(currentEmail);

  scoreText.textContent =
    `Clues found: ${score} / ${total} • Wrong clicks: ${wrongClicks}`;
}

// SUMMARY
function totalsAllEmails() {
  const totalIndicators = [...clues].filter(
    (c) => c.dataset.correct === "true"
  ).length;

  const correctFound = [...clues].filter(
    (c) => c.dataset.correct === "true" && c.classList.contains("correct")
  ).length;

  const wrongFound = [...clues].filter(
    (c) => c.classList.contains("wrong")
  ).length;

  return { totalIndicators, correctFound, wrongFound };
}

function isEmailSolved(emailNum) {
  const total = [...clues].filter(
    (c) => c.dataset.email === String(emailNum) && c.dataset.correct === "true"
  ).length;

  const got = [...clues].filter(
    (c) =>
      c.dataset.email === String(emailNum) &&
      c.dataset.correct === "true" &&
      c.classList.contains("correct")
  ).length;

  return total > 0 && got === total;
}

function allEmailsSolved() {
  for (let i = 1; i <= totalEmails; i++) {
    if (!isEmailSolved(i)) return false;
  }
  return true;
}

function getRank(correctFound, totalIndicators, wrongFound) {
  const accuracy =
    totalIndicators === 0 ? 0 : correctFound / totalIndicators;

  if (accuracy === 1 && wrongFound <= 2) return "🏆 Cyber Expert";
  if (accuracy >= 0.85) return "🛡 Skilled Analyst";
  if (accuracy >= 0.65) return "🔍 Trainee Detective";
  return "📘 Beginner";
}

function showSummary() {
  const { totalIndicators, correctFound, wrongFound } = totalsAllEmails();
  const rank = getRank(correctFound, totalIndicators, wrongFound);

  sumCorrect.textContent = String(correctFound);
  sumTotal.textContent = String(totalIndicators);
  sumWrong.textContent = String(wrongFound);
  sumRank.textContent = rank;

  summaryText.textContent =
    "You completed all phishing emails and prevented an account takeover. Nice work!";

  document.querySelector(".emails-wrap")?.setAttribute("hidden", "true");
  document.querySelector(".email-nav")?.setAttribute("hidden", "true");

  playSound(successSound);

  summaryBox.hidden = false;
  summaryBox.scrollIntoView({ behavior: "smooth", block: "start" });
}

// GAME LOGIC
function lockIfDone() {
  const total = totalForEmail(currentEmail);

  if (score === total && total > 0) {
    setFeedback("✅ Case solved for this email!", "good");

    clues.forEach((c) => {
      if (c.dataset.email === String(currentEmail)) c.disabled = true;
    });
  }

  if (submitBtn) {
    submitBtn.disabled = !(allEmailsSolved() && currentEmail === totalEmails);
  }
}

function showEmail(n) {
  currentEmail = Math.min(Math.max(n, 1), totalEmails);

  emails.forEach((e) => e.classList.remove("active"));
  document
    .querySelector(`.email[data-email="${currentEmail}"]`)
    ?.classList.add("active");

  emailNavText.textContent = `Email ${currentEmail} of ${totalEmails}`;

  prevEmailBtn.disabled = currentEmail === 1;
  nextEmailBtn.disabled = currentEmail === totalEmails;

  updateScore();

  const total = totalForEmail(currentEmail);

  if (scoreForEmail(currentEmail) === total && total > 0) {
    setFeedback("✅ Already solved this email.", "good");
  } else {
    setFeedback("Click suspicious parts of the email.", "neutral");
  }

  if (submitBtn) {
    submitBtn.disabled = !(allEmailsSolved() && currentEmail === totalEmails);
  }

  lockIfDone();
}

// CLUE CLICK + SOUND
clues.forEach((clue) => {
  clue.addEventListener("click", () => {

    if (clue.dataset.email !== String(currentEmail)) return;

    if (clue.classList.contains("correct") || clue.classList.contains("wrong"))
      return;

    const isCorrect = clue.dataset.correct === "true";
    const why = clue.dataset.why || "";

    if (isCorrect) {
      clue.classList.add("correct");
      setFeedback(`✅ Good catch! ${why}`, "good");
      playSound(correctSound);
    } else {
      clue.classList.add("wrong");
      setFeedback(`❌ Not a key indicator. ${why}`, "bad");
      playSound(errorSound);
    }

    updateScore();
    lockIfDone();
  });
});

// BUTTONS
prevEmailBtn?.addEventListener("click", () => {
  playSound(clickSound);
  showEmail(currentEmail - 1);
});

nextEmailBtn?.addEventListener("click", () => {
  playSound(clickSound);
  showEmail(currentEmail + 1);
});

submitBtn?.addEventListener("click", () => {
  if (allEmailsSolved() && currentEmail === totalEmails) {
    playSound(successSound);
    showSummary();
  } else {
    playSound(errorSound);
    setFeedback("Solve all emails before submitting.", "bad");
  }
});

resetBtn?.addEventListener("click", () => {
  playSound(clickSound);

  clues.forEach((c) => {
    c.classList.remove("correct", "wrong", "found");
    c.disabled = false;
  });

  summaryBox.hidden = true;

  document.querySelector(".emails-wrap")?.removeAttribute("hidden");
  document.querySelector(".email-nav")?.removeAttribute("hidden");

  if (submitBtn) submitBtn.disabled = true;

  showEmail(1);
  setFeedback("Click suspicious parts of the email.", "neutral");
});

playAgainBtn?.addEventListener("click", () => {
  resetBtn?.click();
});

showEmail(1);

});