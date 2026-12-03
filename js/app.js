const grid = document.getElementById("food-grid");
const categoryList = document.getElementById("category-list");
const searchInput = document.getElementById("search-input");
const emptyState = document.getElementById("empty-state");
const countLabel = document.getElementById("food-count");

const categories = ["همه", ...new Set(menuData.map(item => item.category))];
let activeCategory = "همه";

function renderCategories(){
  categoryList.innerHTML = categories.map(category => `
    <button class="category-btn ${category === activeCategory ? "active" : ""}" data-category="${category}">
      ${category}
    </button>`).join("");
  categoryList.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategories();
      renderFoods();
    });
  });
}

function renderFoods(){
  const query = searchInput.value.trim().toLocaleLowerCase("fa");
  const filtered = menuData.filter(item => {
    const matchesCategory = activeCategory === "همه" || item.category === activeCategory;
    const matchesQuery = `${item.name} ${item.description} ${item.category}`.toLocaleLowerCase("fa").includes(query);
    return matchesCategory && matchesQuery;
  });

  countLabel.textContent = filtered.length.toLocaleString("fa-IR");
  emptyState.classList.toggle("hidden", filtered.length !== 0);
  grid.classList.toggle("hidden", filtered.length === 0);

  grid.innerHTML = filtered.map(item => `
    <article class="food-card">
      <div class="food-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy"
             onerror="this.src='https://placehold.co/800x500/211719/e8d2b0?text=Golpayegani+Menu'">
        ${item.badge ? `<span class="food-badge">${item.badge}</span>` : ""}
      </div>
      <div class="food-info">
        <div class="food-top">
          <h3>${item.name}</h3>
          <span class="food-price">${item.price} تومان</span>
        </div>
        <p class="food-description">${item.description}</p>
        <div class="food-meta">
          <span>${item.category}</span>
          <span>${item.time ? `آماده‌سازی: ${item.time}` : "نوشیدنی"}</span>
        </div>
      </div>
    </article>`).join("");
}

searchInput.addEventListener("input", renderFoods);
renderCategories();
renderFoods();