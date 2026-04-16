// Update the epoch time in milliseconds every second
function updateTime() {
  document.getElementById("user-time").textContent = Date.now();
}

// Run immediately on page load, then every 1000ms
updateTime();
setInterval(updateTime, 1000);