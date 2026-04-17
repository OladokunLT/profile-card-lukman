// Live Time Update
function updateLiveTime() {
  const timeElement = document.getElementById("time-display");
  function tick() {
    timeElement.textContent = Date.now();
  }
  tick(); // Initial call
  setInterval(tick, 1000); // Update every second
}

// Handle Avatar Upload
function handleAvatarUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    document.getElementById("avatar").src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// Initialize everything
function init() {
  updateLiveTime();

  console.log(
    "%c🚀 Profile Card initialized successfully!",
    "color:#10b981; font-weight:600",
  );
  console.log(
    "%cAll data-testid attributes are in place for testing purposes.",
    "color:#64748b",
  );
}

window.onload = init;
