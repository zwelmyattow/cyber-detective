document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS
  const slider = document.getElementById("shiftSlider");
  const shiftValue = document.getElementById("shiftValue");
  const encryptedTextDisplay = document.getElementById("encrypted");
  const output = document.getElementById("output");
  const resultMessage = document.getElementById("resultMessage");
  const caseNumber = document.getElementById("caseNumber");
  const totalCases = document.getElementById("totalCases");
  const scoreDisplay = document.getElementById("score");

  const answerInput = document.getElementById("answerInput");
  const checkBtn = document.getElementById("checkBtn");
  const nextBtn = document.getElementById("nextBtn");
  const resetBtn = document.getElementById("resetBtn");

  if (
    !slider || !output || !encryptedTextDisplay ||
    !answerInput || !checkBtn || !nextBtn || !resetBtn
  ) {
    console.error("Cipher page missing required elements.");
    return;
  }

  // SOUND SYSTEM
  const clickSound = new Audio("sounds/click.wav");
  const errorSound = new Audio("sounds/error.wav");
  const successSound = new Audio("sounds/success.wav");

  let soundEnabled = localStorage.getItem("sound") !== "false";

  function playSound(sound) {
    if (!soundEnabled) return;
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }

  // GAME STATE
  let currentCase = 0;
  let score = 0;
  let solved = false;

  const cases = [
    { message: "MEET AT THE OLD WAREHOUSE AFTER MIDNIGHT." },
    { message: "DO NOT SHARE YOUR LOGIN DETAILS WITH ANYONE" },
    { message: "Transfer funds to the NEW account by Friday!" },
    { message: "THE PASSWORD IS NOT SECURE" }
  ];

  totalCases.textContent = cases.length;

  let hiddenShift = 0;
  let encryptedCurrent = "";

  // FEEDBACK
  function setFeedback(text, type = "neutral") {
    resultMessage.textContent = text;
    resultMessage.classList.remove("neutral", "good", "bad");
    resultMessage.classList.add(type);
  }

  function normalize(text) {
    return text.trim().replace(/\s+/g, " ").toUpperCase();
  }

  function caesarEncrypt(text, shift) {
    let result = "";
    for (let c of text) {
      if (c >= "A" && c <= "Z") {
        result += String.fromCharCode(((c.charCodeAt(0) - 65 + shift) % 26) + 65);
      } else {
        result += c;
      }
    }
    return result;
  }

  function caesarDecrypt(text, shift) {
    let result = "";
    for (let c of text) {
      if (c >= "A" && c <= "Z") {
        result += String.fromCharCode(((c.charCodeAt(0) - 65 - shift + 26) % 26) + 65);
      } else {
        result += c;
      }
    }
    return result;
  }

  function updateScore() {
    scoreDisplay.textContent = `Score: ${score} / ${cases.length}`;
  }

  // LOAD CASE
  function loadCase() {
    solved = false;
    hiddenShift = Math.floor(Math.random() * 25) + 1;

    const plain = cases[currentCase].message;
    encryptedCurrent = caesarEncrypt(plain, hiddenShift);

    encryptedTextDisplay.textContent = encryptedCurrent;
    output.textContent = encryptedCurrent;

    caseNumber.textContent = currentCase + 1;

    slider.value = 0;
    answerInput.value = "";

    nextBtn.disabled = true;

    setFeedback("Decrypt the message and submit your answer.", "neutral");
  }

  // SLIDER
  slider.addEventListener("input", () => {
    const shift = parseInt(slider.value, 10);
    output.textContent = caesarDecrypt(encryptedCurrent, shift);
  });

  // CHECK ANSWER
  checkBtn.addEventListener("click", () => {
    const userAnswer = normalize(answerInput.value);
    const correctAnswer = normalize(cases[currentCase].message);

    if (!userAnswer) {
      setFeedback("Type your decrypted message first.", "bad");
      playSound(errorSound);
      return;
    }

    if (userAnswer === correctAnswer) {
      setFeedback("Correct! Message decrypted successfully.", "good");

      // ✔ correct = CLICK sound (your rule)
      playSound(clickSound);

      solved = true;
      nextBtn.disabled = false;
    } else {
      setFeedback("Not quite. Try again.", "bad");
      playSound(errorSound);
      solved = false;
      nextBtn.disabled = true;
    }
  });

  // NEXT CASE
  nextBtn.addEventListener("click", () => {
    if (!solved) return;

    // ✔ next = CLICK sound (your rule)
    playSound(clickSound);

    score++;
    updateScore();

    currentCase++;

    if (currentCase < cases.length) {
      loadCase();
    } else {
      encryptedTextDisplay.textContent = "All cases solved!";
      output.textContent = "";
      slider.style.display = "none";
      answerInput.style.display = "none";
      checkBtn.disabled = true;
      nextBtn.disabled = true;

      setFeedback("Mission Complete. Excellent detective work.", "good");

      // ✔ ONLY final = SUCCESS sound
      playSound(successSound);
    }
  });

  // RESET
  resetBtn.addEventListener("click", () => {
    playSound(clickSound);

    currentCase = 0;
    score = 0;

    slider.style.display = "";
    answerInput.style.display = "";
    checkBtn.disabled = false;
    nextBtn.disabled = true;

    updateScore();
    loadCase();
  });


  updateScore();
  loadCase();

});