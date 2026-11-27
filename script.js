
const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");
const slideCounter = document.getElementById("slideCounter");
const playPauseBtn = document.getElementById("playPauseBtn");

let currentIndex = 0;
let autoSlide;
let isPlaying = true;

// Create Navigation Dots
slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("dot");

    dot.addEventListener("click", () => {
        showSlide(index);
        restartAutoSlide();
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Display Selected Slide
function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active");

    slideCounter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

// Next Slide
function nextSlide() {
    showSlide(currentIndex + 1);
}

// Previous Slide
function prevSlide() {
    showSlide(currentIndex - 1);
}

// Auto Slide
function startAutoSlide() {
    clearInterval(autoSlide);

    autoSlide = setInterval(() => {
        nextSlide();
    }, 3000);
}

function stopAutoSlide() {
    clearInterval(autoSlide);
}

function restartAutoSlide() {
    if (isPlaying) {
        startAutoSlide();
    }
}

// Button Events
nextBtn.addEventListener("click", () => {
    nextSlide();
    restartAutoSlide();
});

prevBtn.addEventListener("click", () => {
    prevSlide();
    restartAutoSlide();
});

// Play / Pause
playPauseBtn.addEventListener("click", () => {
    if (isPlaying) {
        stopAutoSlide();
        playPauseBtn.textContent = "Play";
        isPlaying = false;
    } else {
        startAutoSlide();
        playPauseBtn.textContent = "Pause";
        isPlaying = true;
    }
});

// Initialize Slider
showSlide(0);
startAutoSlide();
