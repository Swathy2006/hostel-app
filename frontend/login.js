const form = document.getElementById("authForm");
const toggleBtn = document.getElementById("toggleBtn");
const toggleText = document.getElementById("toggleText");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

const nameGroup = document.getElementById("nameGroup"); // ✅ FIX
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");     // ✅ FIX
const passwordInput = document.getElementById("password"); // ✅ FIX

let isLogin = true;

// 🔁 Toggle Login / Signup
toggleBtn.addEventListener("click", () => {
  isLogin = !isLogin;

  if (isLogin) {
    formTitle.textContent = "Login";
    submitBtn.textContent = "Login";
    toggleText.textContent = "Don’t have an account?";
    toggleBtn.textContent = "Sign up";
    nameGroup.style.display = "none";   // ✅ CORRECT ELEMENT
  } else {
    formTitle.textContent = "Sign Up";
    submitBtn.textContent = "Register";
    toggleText.textContent = "Already have an account?";
    toggleBtn.textContent = "Login";
    nameGroup.style.display = "block";  // ✅ CORRECT ELEMENT
  }

  message.textContent = "";
});

// 📤 Submit Form
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const name = nameInput.value.trim();

  const url = isLogin
    ? "http://localhost:5000/api/auth/login"
    : "http://localhost:5000/api/auth/register";

  const bodyData = isLogin
    ? { email, password }
    : { name, email, password };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyData),
    });

    const data = await res.json();

    if (!res.ok) {
      message.style.color = "red";
      message.textContent = data.message || "Something went wrong";
      return;
    }

    message.style.color = "green";
    message.textContent = data.message;

    if (isLogin) {
      localStorage.setItem("token", data.token);
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    } else {
      // after signup → switch to login
      toggleBtn.click();
    }

  } catch (err) {
    message.style.color = "red";
    message.textContent = "Server not reachable";
  }
});
