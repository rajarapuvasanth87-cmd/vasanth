const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const loginError = document.getElementById("loginError");
const registerError = document.getElementById("registerError");

// Toggle forms
showRegister.addEventListener("click", () => {
  loginForm.classList.remove("active");
  registerForm.classList.add("active");
});

showLogin.addEventListener("click", () => {
  registerForm.classList.remove("active");
  loginForm.classList.add("active");
});

// Registration form validation
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPassword").value;
  const confirmPass = document.getElementById("regConfirmPassword").value;

  if (pass !== confirmPass) {
    registerError.textContent = "Passwords do not match!";
    return;
  }

  // Simulate user registration (store in localStorage)
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", pass);
  registerError.style.color = "green";
  registerError.textContent = "Registration successful! Please login.";
  setTimeout(() => {
    registerForm.reset();
    showLogin.click();
  }, 1500);
});

// Login validation
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPassword").value;
  const storedEmail = localStorage.getItem("userEmail");
  const storedPass = localStorage.getItem("userPassword");

  if (email === storedEmail && pass === storedPass) {
    loginError.style.color = "green";
    loginError.textContent = "Login successful!";
    setTimeout(() => alert("Welcome " + storedEmail + "!"), 1000);
  } else {
    loginError.textContent = "Invalid email or password!";
  }
});
