// Step 1: Verify JS integration
console.log("Hello World!");

// Step 3: Variables for user data
const name = "Austin Squier";
let hasDownloadedResume = false;

// Step 4: Greeting
function showGreeting(personName) {
  return "Hello, my name is " + personName + "! Welcome to my portfolio!";
}

// Step 5: Date arithmetic (days until deadline)
function daysUntilDeadline(submissionDate) {
  const today = new Date();
  const deadline = new Date(submissionDate);

  const diffMs = deadline.getTime() - today.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  return diffDays;
}

document.addEventListener("DOMContentLoaded", () => {
  // Step 4: Show greeting on load
  const greetingEl = document.getElementById("greetingText");
  if (greetingEl) {
    greetingEl.textContent = showGreeting(name);
  }

  // Step 2 + Step 3: Alert only once on resume download click
  const resumeBtn = document.getElementById("downloadResumeBtn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
      if (!hasDownloadedResume) {
        alert("Your resume is downloaded successfully!");
        hasDownloadedResume = true;
      }
    });
  }

  // Step 5: Calculate and display days remaining
  const deadlineTextEl = document.getElementById("projectDeadlineText");
  const daysLeftEl = document.getElementById("daysLeftText");

  if (deadlineTextEl && daysLeftEl) {
    const deadlineDate = deadlineTextEl.textContent.trim(); // "2026-04-15"
    const daysLeft = daysUntilDeadline(deadlineDate);

    console.log("Days until deadline:", daysLeft);

    if (daysLeft >= 0) {
      daysLeftEl.textContent = daysLeft + " day(s)";
    } else {
      daysLeftEl.textContent = "Deadline passed";
    }
  }
});