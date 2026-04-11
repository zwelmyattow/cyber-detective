<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", () => {
  let lastSound = null;
  const clickSound = new Audio("sounds/click.wav");
  const successSound = new Audio("sounds/success.wav");

  let soundEnabled = localStorage.getItem("sound") !== "false";

  function playSound(sound) {
    if (!soundEnabled) return;

    sound.currentTime = 0;
    sound.play().catch(() => { });
  }
  const passwordInput = document.getElementById("passwordInput");
  const strengthText = document.getElementById("strengthText");
  const strengthFill = document.getElementById("strengthFill");
  const continueBtn = document.getElementById("continueBtn");
  const checkBtn = document.getElementById("checkBtn");

  if (!passwordInput || !strengthText || !strengthFill || !continueBtn) return;

  continueBtn.classList.add("hidden");

  function evaluatePassword(password) {
    if (password.trim() === "") {
      return {
        message: "Type a password to begin…",
        width: 0,
        color: "red",
        showContinue: false,
        sound: null
      };
    }

    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 1)
      return { message: "Weak Password ❌", width: 25, color: "red", showContinue: false, sound: "error" };

    if (strength === 2)
      return { message: "Moderate Password ⚠️", width: 50, color: "orange", showContinue: false, sound: "click" };

    if (strength === 3)
      return { message: "Strong Password 👍", width: 75, color: "yellow", showContinue: false, sound: "click" };

    return {
      message: "Very Strong Password 🔐",
      width: 100,
      color: "limegreen",
      showContinue: true,
      sound: "success"
    };
  }

  function updateUI() {
    const password = passwordInput.value;
    const result = evaluatePassword(password);

    strengthText.textContent = result.message;
    strengthFill.style.width = result.width + "%";
    strengthFill.style.backgroundColor = result.color;

    if (result.showContinue) {
      continueBtn.classList.remove("hidden");
    } else {
      continueBtn.classList.add("hidden");
    }

    //  SOUND TRIGGER
    if (result.sound && result.sound !== lastSound) {
      lastSound = result.sound;

      if (result.sound === "click") playSound(clickSound);
      if (result.sound === "success") playSound(successSound);
    }
  }

  passwordInput.addEventListener("input", updateUI);

  if (checkBtn) checkBtn.addEventListener("click", updateUI);

  updateUI();
=======
// Live Password Strength Checker
document.addEventListener("DOMContentLoaded", () => {
  const passwordInput = document.getElementById("passwordInput");
  const strengthText = document.getElementById("strengthText");
  const strengthFill = document.getElementById("strengthFill");
  const continueBtn = document.getElementById("continueBtn");
  const checkBtn = document.getElementById("checkBtn"); // optional (we'll keep it)

  // If this page doesn't have the elements, stop safely
  if (!passwordInput || !strengthText || !strengthFill || !continueBtn) return;

  // Always hidden on load
  continueBtn.classList.add("hidden");

  function evaluatePassword(password) {
    if (password.trim() === "") {
      return { message: "Type a password to begin…", width: 0, color: "red", showContinue: false };
    }

    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    // Map strength to UI
    if (strength <= 1) return { message: "Weak Password ❌", width: 25, color: "red", showContinue: false };
    if (strength === 2) return { message: "Moderate Password ⚠️", width: 50, color: "orange", showContinue: false };
    if (strength === 3) return { message: "Strong Password 👍", width: 75, color: "yellow", showContinue: false };
    return { message: "Very Strong Password 🔐", width: 100, color: "limegreen", showContinue: true };
  }

  function updateUI() {
    const password = passwordInput.value;
    const result = evaluatePassword(password);

    strengthText.textContent = result.message;
    strengthFill.style.width = result.width + "%";
    strengthFill.style.backgroundColor = result.color;

    if (result.showContinue) continueBtn.classList.remove("hidden");
    else continueBtn.classList.add("hidden");
  }

  // Live update while typing
  passwordInput.addEventListener("input", updateUI);

  // Keep button click working too (optional)
  if (checkBtn) checkBtn.addEventListener("click", updateUI);

  // Run once at start (in case browser autofills password)
  updateUI();
>>>>>>> 57f9a92daf33eea8abeec393998b63c1cbece7a7
});