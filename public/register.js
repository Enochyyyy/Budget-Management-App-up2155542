// register.js

document.getElementById("register-form").addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page refresh
  
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
  
    if (name && email && password) {
      alert(`🎉 Welcome, ${name}! Your account has been registered.`);
  
      // Simulate saving by clearing form
      document.getElementById("register-form").reset();
  
      // Optional: redirect to login or dashboard
      // window.location.href = "login.html";
    } else {
      alert("Please fill in all fields correctly.");
    }
  });
  