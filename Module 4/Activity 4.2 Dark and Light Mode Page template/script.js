// ===============================
// Dark/Light Mode Toggle Script
// ===============================

// Get references to DOM elements
const toggleBtn = document.getElementById("toggleBtn");
const body = document.body;

// Add event listener to the button
toggleBtn.addEventListener("click", function() {
    // Toggle between light and dark mode classes
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");

    // Update button text based on current mode
    if (body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "Switch to Light Mode";
    } else {
        toggleBtn.textContent = "Switch to Dark Mode";
    }
});
