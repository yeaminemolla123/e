// Login credentials
const validUsername = "rite";
const validPassword = "16-08-2008";

const loginPopup = document.getElementById("login-popup");
const mainContent = document.getElementById("main-content");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

function showMainContent() {
  loginPopup.style.display = "none";
  mainContent.style.display = "block";
  startTypewriterEffect();
  createFloatingParticles();
}

// Check if user is logged in via localStorage (or cookie)
function checkLogin() {
  const loggedIn = localStorage.getItem("loggedIn");
  if (loggedIn === "true") {
    showMainContent();
  } else {
    loginPopup.style.display = "flex";
  }
}

// Handle login form submit
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === validUsername && password === validPassword) {
    localStorage.setItem("loggedIn", "true");
    loginError.textContent = "";
    showMainContent();
  } else {
    loginError.textContent = "Invalid username or password.";
  }
});

// Scroll to section helper
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Toggle like heart on photo cards
function toggleLike(button) {
  button.classList.toggle("liked");
  const heartIcon = button.querySelector(".heart-icon");
  if (button.classList.contains("liked")) {
    heartIcon.textContent = "❤️";
  } else {
    heartIcon.textContent = "🤍";
  }
}

// Typewriter effect for hero heading
function startTypewriterEffect() {
  const typewriterEl = document.getElementById("typewriter");
  const text = "Happy Birthday, ! 💕";
  let index = 0;
  typewriterEl.textContent = "";
  
  function type() {
    if (index < text.length) {
      typewriterEl.textContent += text.charAt(index);
      index++;
      setTimeout(type, 100);
    }
  }
  type();
}

// Floating background particles (hearts)
function createFloatingParticles() {
  const particlesContainer = document.getElementById("particles");
  const hearts = ["💕", "❤", "💗", "💖", "💞"];
  const maxParticles = 25;

  for (let i = 0; i < maxParticles; i++) {
    const span = document.createElement("span");
    span.classList.add("particle");
    span.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.top = Math.random() * 100 + "vh";
    span.style.fontSize = (10 + Math.random() * 20) + "px";
    span.style.animationDuration = (5 + Math.random() * 5) + "s";
    span.style.opacity = 0.3 + Math.random() * 0.7;
    particlesContainer.appendChild(span);
  }
}

// Run checkLogin on page load
window.onload = checkLogin;
