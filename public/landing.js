// landing.js

window.addEventListener("load", () => {
  const loadingScreen = document.getElementById("loading-screen");
  const welcomeScreen = document.getElementById("welcome-screen");

  // Ensure elements exist
  if (loadingScreen && welcomeScreen) {
    setTimeout(() => {
      loadingScreen.style.display = "none";
      welcomeScreen.classList.remove("hidden");
    }, 2000); // Wait 2 seconds
  } else {
    console.error("Could not find one or both screen elements!");
  }
});
