/**************************************
 * GLOBAL HELPERS
 **************************************/

// Simple email validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Show alert (can later replace with modal or toast)
function showMessage(message) {
  alert(message);
}

/**************************************
 * NAVIGATION (Homepage Buttons)
 **************************************/

document.addEventListener("DOMContentLoaded", () => {
  const dashboardBtn = document.querySelector(".primary-btn");
  const learnMoreBtn = document.querySelector(".secondary-btn");

  if (dashboardBtn) {
    dashboardBtn.addEventListener("click", () => {
      // Future: check auth status
      window.location.href = "login.html";
    });
  }

  if (learnMoreBtn) {
    learnMoreBtn.addEventListener("click", () => {
      document.getElementById("features")?.scrollIntoView({
        behavior: "smooth"
      });
    });
  }
});

/**************************************
 * SIGNUP PAGE LOGIC
 **************************************/

const signupForm = document.querySelector("#signup-form");

if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = signupForm.querySelector("#signup-name").value.trim();
    const email = signupForm.querySelector("#signup-email").value.trim();
    const password = signupForm.querySelector("#signup-password").value;
    const confirmPassword = signupForm.querySelector("#signup-confirm").value;

    if (!name || !email || !password || !confirmPassword) {
      showMessage("Please fill in all required fields.");
      return;
    }

    if (!isValidEmail(email)) {
      showMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      showMessage("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.");
      return;
    }

    // Placeholder for backend signup
    console.log("Signup Data:", { name, email });

    showMessage("Account created successfully! Redirecting to login...");
    window.location.href = "login.html";
  });
}

/**************************************
 * LOGIN PAGE LOGIC
 **************************************/

const loginForm = document.querySelector("#login-form");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.querySelector("#login-email").value.trim();
    const password = loginForm.querySelector("#login-password").value;

    if (!email || !password) {
      showMessage("Please enter your email and password.");
      return;
    }

    if (!isValidEmail(email)) {
      showMessage("Invalid email format.");
      return;
    }

    // Placeholder for backend authentication
    console.log("Login Attempt:", { email });

    showMessage("Login successful! Redirecting to dashboard...");
    window.location.href = "dashboard.html";
  });
}

/**************************************
 * FUTURE EXPANSION HOOKS
 **************************************/

// Example: check auth state
function isAuthenticated() {
  // Replace with real auth check
  return false;
}

// Example: logout
function logout() {
  // Clear tokens/session here
  window.location.href = "login.html";
}
