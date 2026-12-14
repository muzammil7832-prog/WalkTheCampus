/* =========================================================
   WalkTheCampus - Search & Destination Finder (search.js)
   ========================================================= */

let activeCategory = "All";

function renderLocationCards() {
  const grid = document.getElementById("locationsGrid");
  const searchInput = document.getElementById("searchInput");
  if (!grid) return;

  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  const filtered = CAMPUS_LOCATIONS.filter(loc => {
    const matchesCategory = activeCategory === "All" || loc.category === activeCategory;
    const matchesQuery =
      loc.name.toLowerCase().includes(query) ||
      loc.shortDesc.toLowerCase().includes(query) ||
      loc.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#5a677d; padding:30px;">
      No campus locations matched "${query}". Try searching for Library, FCAI, Cafeteria, or Admin.
    </p>`;
    return;
  }

  grid.innerHTML = filtered.map(loc => `
    <div class="location-card">
      <img src="${loc.image}" alt="${loc.name}">
      <div class="card-body">
        <span class="card-category">${loc.category}</span>
        <h3>${loc.name}</h3>
        <p>${loc.shortDesc}</p>
        <div class="card-actions">
          <a href="explore.html?start=${loc.id}" class="btn btn-primary">Navigate</a>
          <a href="location-details.html?id=${loc.id}" class="btn btn-navy">Details</a>
        </div>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", renderLocationCards);
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-category");
      renderLocationCards();
    });
  });

  renderLocationCards();
});
