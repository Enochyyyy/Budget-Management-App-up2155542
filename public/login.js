// login.js

document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form refresh

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (email && password) {
    // Simulate login
    alert(`✅ Logged in as: ${email}`);
    
    // Redirect to dashboard (optional)
    // window.location.href = "dashboard.html";
  } else {
    alert("❌ Please enter both email and password.");
  }
});
