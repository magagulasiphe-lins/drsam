
const carousel = document.querySelector("#hero-carousel");
const previousButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");

function scrollToAdjacentSlide(direction) {
    const slideWidth = carousel.clientWidth;

    carousel.scrollBy({
        left: direction * slideWidth,
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"
    });
}

previousButton.addEventListener("click", () => {
    scrollToAdjacentSlide(-1);
});

nextButton.addEventListener("click", () => {
    scrollToAdjacentSlide(1);
});
