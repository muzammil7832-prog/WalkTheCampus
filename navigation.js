/* =========================================================
   WalkTheCampus - First-Person Photo Navigation (navigation.js)
   ========================================================= */

let currentLocationId = "entrance";

function getLocationById(id) {
  return CAMPUS_LOCATIONS.find(loc => loc.id === id) || CAMPUS_LOCATIONS[0];
}

function renderLocation(locationId) {
  const loc = getLocationById(locationId);
  currentLocationId = loc.id;

  // Save current location & update visit counter
  localStorage.setItem("wtc_current_location", loc.id);
  const visited = markLocationVisited(loc.id);

  // Smoothly swap main campus photograph
  const imgEl = document.getElementById("campusImage");
  imgEl.classList.add("fade-out");
  setTimeout(() => {
    imgEl.src = loc.image;
    imgEl.alt = loc.name;
    imgEl.classList.remove("fade-out");
  }, 150);

  // Update Top-Center HUD
  const indexNum = CAMPUS_LOCATIONS.findIndex(item => item.id === loc.id) + 1;
  document.getElementById("locationCounter").textContent =
    `Location ${String(indexNum).padStart(2, "0")} / ${String(CAMPUS_LOCATIONS.length).padStart(2, "0")}`;
  document.getElementById("locationTitle").textContent = loc.name;

  // Update Bottom-Left Nearby & Discovery Progress
  document.getElementById("nearbyName").textContent = loc.nearby;
  const percent = Math.round((visited.length / CAMPUS_LOCATIONS.length) * 100);
  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").textContent =
    `Discovered: ${visited.length} of ${CAMPUS_LOCATIONS.length} locations (${percent}%)`;

  // Update Top-Right Mini Map Dot
  const dot = document.getElementById("playerDot");
  if (dot) {
    dot.style.left = loc.mapX + "%";
    dot.style.top = loc.mapY + "%";
  }

  // Update Explore Location Link
  const exploreBtn = document.getElementById("exploreLocationBtn");
  exploreBtn.href = `location-details.html?id=${loc.id}`;

  // Configure Directional Buttons (enable only valid paths)
  updateNavButton("btnForward", loc.forward, "Forward");
  updateNavButton("btnLeft", loc.left, "Turn Left");
  updateNavButton("btnRight", loc.right, "Turn Right");
  updateNavButton("btnBack", loc.back, "Turn Back");
}

function updateNavButton(btnId, targetId, label) {
  const btn = document.getElementById(btnId);
  if (!btn) return;

  if (targetId) {
    const targetLoc = getLocationById(targetId);
    btn.disabled = false;
    btn.title = `${label}: ${targetLoc.name}`;
    const subLabel = btn.querySelector(".dir-target");
    if (subLabel) {
      subLabel.textContent = targetLoc.name;
    }
  } else {
    btn.disabled = true;
    btn.title = "No path in this direction";
    const subLabel = btn.querySelector(".dir-target");
    if (subLabel) {
      subLabel.textContent = "Blocked";
    }
  }
}

function moveDirection(direction) {
  const loc = getLocationById(currentLocationId);
  const nextId = loc[direction];
  if (nextId) {
    renderLocation(nextId);
  }
}

// Keyboard support (Arrow Keys & WASD)
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp" || event.key.toLowerCase() === "w") {
    moveDirection("forward");
  } else if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
    moveDirection("left");
  } else if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
    moveDirection("right");
  } else if (event.key === "ArrowDown" || event.key.toLowerCase() === "s") {
    moveDirection("back");
  }
});

// Initialize on page load (checks URL ?start=id first, then localStorage)
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const startParam = params.get("start");
  const savedLoc = localStorage.getItem("wtc_current_location");
  const initialId = startParam || savedLoc || "entrance";
  renderLocation(initialId);
});
