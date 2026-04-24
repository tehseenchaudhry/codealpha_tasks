// GALLERY DATA 
const galleryData = [
  // NATURE CATEGORY IMAGES
  { id: 1, src: "https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Wild Wolf", category: "nature", alt: "Wolf" },
  { id: 2, src: "https://img.freepik.com/free-photo/adorable-panda-cub_23-2151936062.jpg?semt=ais_hybrid&w=740&q=80", title: "Cute Panda", category: "animal", alt: "Panda" },
  { id: 3, src: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Waterfall Dream", category: "nature", alt: "Waterfall" },
  
  // SMARTWATCH CATEGORY IMAGES
  { id: 4, src: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Apple Watch Ultra", category: "SmartWatch", alt: "SmartWatch" },
  { id: 5, src: "https://images.pexels.com/photos/147411/italy-mountains-dawn-daybreak-147411.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Alpine Lake", category: "nature", alt: "Lake" },
  { id: 6, src: "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Luxury SmartWatch", category: "SmartWatch", alt: "Luxury watch" },
  { id: 7, src: "https://images.pexels.com/photos/531880/pexels-photo-531880.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Green Valley", category: "nature", alt: "Valley" },
  { id: 8, src: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Fitness Tracker", category: "SmartWatch", alt: "Fitness watch" },
  { id: 9, src: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Golden Gate", category: "SmartWatch", alt: "Bridge" },
  
  // ANIMAL CATEGORY IMAGES
  { id: 10, src: "https://images.pexels.com/photos/1314550/pexels-photo-1314550.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Bengal Tiger", category: "animal", alt: "Tiger" },
  { id: 11, src: "https://images.pexels.com/photos/45853/grey-crowned-crane-bird-crane-animal-45853.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Golden Eagle", category: "animal", alt: "Eagle" },
  { id: 12, src: "https://images.pexels.com/photos/257532/pexels-photo-257532.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Mountain Peak", category: "animal", alt: "Mountain" },
  { id: 13, src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKB8hnE8mPasIePftx80kttjGxbZZ2fyfihw&s", title: "Smart Band Pro", category: "SmartWatch", alt: "Smart band" },
  
  // PEOPLE CATEGORY IMAGES
  { id: 14, src: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Mountain Hiker", category: "people", alt: "Hiker" },
  { id: 15, src: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Creative Artist", category: "people", alt: "Artist" },
  
  // CITY CATEGORY IMAGES
  { id: 16, src: "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=600", title: "City Lights", category: "city", alt: "Night city" },
  { id: 17, src: "https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=600", title: "Happy Kids", category: "people", alt: "Kids" },
  { id: 18, src: "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Urban Jungle", category: "city", alt: "Skyscrapers" },
  { id: 19, src: "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=600", title: "SUV Offroad", category: "car", alt: "SUV" },
  { id: 20, src: "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Downtown Rush", category: "city", alt: "Street" },
  
  // CAR CATEGORY IMAGES
  { id: 21, src: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Sports Car", category: "car", alt: "Sports car" },
  { id: 22, src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCjuSLxlMf1TeqE2lmeNlKmevS0w3UhJVlOg&s", title: "Sunset Forest", category: "nature", alt: "Forest" },
  { id: 23, src: "https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Luxury Sedan", category: "car", alt: "Luxury car" },
  { id: 24, src: "https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Majestic Lion", category: "animal", alt: "Lion" },
  { id: 25, src: "https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Classic Vintage", category: "car", alt: "Vintage car" },
  { id: 26, src: "https://images.pexels.com/photos/2380794/pexels-photo-2380794.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Yoga Peace", category: "people", alt: "Yoga" },
];

//  VARIABLES DECLARATION  
let currentFilter = "all";       
let currentSearchTerm = "";       
let activeImages = [...galleryData];
let currentLightboxIndex = 0;     


// DOM ELEMENTS SELECTION 
const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");
const prevLightBtn = document.getElementById("prevLightBtn");
const nextLightBtn = document.getElementById("nextLightBtn");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const noResultsDiv = document.getElementById("noResultsMsg");
const exploreBtn = document.getElementById("exploreBtn");

// FEATURED CARDS CLICK FUNCTION 
function initFeaturedCards() {
  const featuredCards = document.querySelectorAll(".featured-card");
  featuredCards.forEach(card => {
    card.addEventListener("click", () => {
      const category = card.getAttribute("data-category");
      if (category) {
        const filterBtns = document.querySelectorAll(".filter-btn");
        filterBtns.forEach(btn => {
          if (btn.getAttribute("data-filter") === category) {
            btn.click();
          }
        });
        document.querySelector(".gallery-section").scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// EXPLORE BUTTON FUNCTION 
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    document.querySelector(".featured-section").scrollIntoView({ behavior: "smooth" });
  });
}

// MOBILE MENU FUNCTION 
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });
}

// FILTER + SEARCH FUNCTIONS
function getFilteredImages() {
  let filtered = [...galleryData];
  if (currentFilter !== "all") {
    filtered = filtered.filter(img => img.category === currentFilter);
  }
  if (currentSearchTerm.trim() !== "") {
    const term = currentSearchTerm.toLowerCase().trim();
    filtered = filtered.filter(img => 
      img.title.toLowerCase().includes(term) || 
      img.category.toLowerCase().includes(term)
    );
  }
  return filtered;
}

function updateActiveImages() {
  activeImages = getFilteredImages();
  renderGallery();
}

// Gallery grid  images show 
function renderGallery() {
  if (activeImages.length === 0) {
    galleryGrid.innerHTML = "";
    noResultsDiv.style.display = "block";
    noResultsDiv.innerHTML = `🔍 No results for "${currentSearchTerm}"`;
    return;
  }
  noResultsDiv.style.display = "none";
  let html = "";
  activeImages.forEach((item, idx) => {
    html += `
      <div class="gallery-card" data-id="${item.id}" data-index="${idx}">
        <div class="img-wrapper">
          <img class="gallery-img" src="${item.src}" alt="${item.alt}" loading="lazy">
          <div class="card-overlay">
            <span class="card-category">${item.category}</span>
            <div class="card-title">${item.title}</div>
          </div>
        </div>
      </div>
    `;
  });
  galleryGrid.innerHTML = html;
  attachCardEvents();
}

//  image card  click event attach
function attachCardEvents() {
  document.querySelectorAll(".gallery-card").forEach(card => {
    card.addEventListener("click", () => {
      const idAttr = parseInt(card.getAttribute("data-id"));
      const idx = activeImages.findIndex(img => img.id === idAttr);
      if (idx !== -1) openLightbox(idx);
    });
  });
}

// LIGHTBOX FUNCTIONS 
function openLightbox(index) {
  if (!activeImages.length) return;
  currentLightboxIndex = index;
  updateLightboxContent();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Lightbox  current image & caption update 
function updateLightboxContent() {
  const item = activeImages[currentLightboxIndex];
  if (item) {
    lightboxImg.src = item.src;
    lightboxCaption.innerHTML = `${item.title}  •  ${item.category}  (${currentLightboxIndex+1}/${activeImages.length})`;
  }
}

// Next image show
function nextImage() {
  currentLightboxIndex = (currentLightboxIndex + 1) % activeImages.length;
  updateLightboxContent();
}

// Previous image show
function prevImage() {
  currentLightboxIndex = (currentLightboxIndex - 1 + activeImages.length) % activeImages.length;
  updateLightboxContent();
}

// Lightbox close 
function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

// FILTER BUTTONS INITIALIZE 
function initFilters() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter");
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateActiveImages();
      if (lightbox.classList.contains("active")) closeLightbox();
    });
  });
}

// SEARCH FUNCTION INITIALIZE 
function initSearch() {
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearchTerm = e.target.value;
      updateActiveImages();
      if (lightbox.classList.contains("active")) closeLightbox();
    });
  }
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      currentSearchTerm = "";
      updateActiveImages();
    });
  }
}


// KEYBOARD SUPPORT 
// Keyboard arrows  lightbox navigate 
function initKeyboard() {
  window.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("active")) {
      if (e.key === "ArrowRight") { e.preventDefault(); nextImage(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prevImage(); }
      else if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
    }
  });
}

//  INITIALIZE ALL FUNCTIONS 
function init() {
  updateActiveImages();
  initFilters();
  initSearch();
  initKeyboard();
  initFeaturedCards();
  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
  if (prevLightBtn) prevLightBtn.addEventListener("click", prevImage);
  if (nextLightBtn) nextLightBtn.addEventListener("click", nextImage);
  if (lightbox) lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
}

init();  