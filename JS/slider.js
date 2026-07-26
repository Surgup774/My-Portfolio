class ImageSlider {
    constructor(selector) {
        this.slider = document.querySelector(selector);
        this.track = this.slider.querySelector(".slider-track");
        this.prevBtn = this.slider.querySelector(".prev");
        this.nextBtn = this.slider.querySelector(".next");
        this.dotsContainer = this.slider.querySelector(".slider-dots");
        this.currentIndex = 1;
        this.autoSlideInterval = null;
        this.init();
    }

    init() {

        // Original slides
        this.originalSlides = Array.from(this.track.children);
        // Clone first and last slide
        const firstClone = this.originalSlides[0].cloneNode(true);
        const lastClone = this.originalSlides[this.originalSlides.length - 1].cloneNode(true);
        this.track.appendChild(firstClone);
        this.track.insertBefore(lastClone, this.originalSlides[0]);
        // Update slides list
        this.slides = Array.from(this.track.children);
        this.createDots();
        this.updateSlidePosition(false);
        this.bindEvents();
        this.startAutoSlide();
        this.addHoverPause();
    }

    updateSlidePosition(animation = true) {
        if (animation) {
            this.track.style.transition = "transform .6s ease-in-out";
        } else {
            this.track.style.transition = "none";
        }

        const slideWidth = this.slider.offsetWidth;

        this.track.style.transform = `translateX(-${this.currentIndex * slideWidth}px)`;

        this.updateDots();
    }

    nextSlide() {
        if (this.currentIndex >= this.slides.length - 1) return;
        this.currentIndex++;
        this.updateSlidePosition();
    }

    prevSlide() {
        if (this.currentIndex <= 0) return;
        this.currentIndex--;
        this.updateSlidePosition();
    }

    bindEvents() {
        this.nextBtn.addEventListener("click", () => this.nextSlide());
        this.prevBtn.addEventListener("click", () => this.prevSlide());
        this.track.addEventListener("transitionend", () => {

            // reached cloned first slide
            if (this.currentIndex === this.slides.length - 1) {
                this.currentIndex = 1;
                this.updateSlidePosition(false);
            }

            // reached cloned last slide
            if (this.currentIndex === 0) {
                this.currentIndex = this.slides.length - 2;
                this.updateSlidePosition(false);
            }
        });
        window.addEventListener("resize", () => {
            this.updateSlidePosition(false);
        });
    }
    startAutoSlide() {
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 3000);
    }
    stopAutoSlide() {
        clearInterval(this.autoSlideInterval);
    }
    addHoverPause() {
        this.slider.addEventListener("mouseenter", () => {
            this.stopAutoSlide();
        });
        this.slider.addEventListener("mouseleave", () => {
            this.startAutoSlide();
        });
    }
    
    createDots() {
        this.dotsContainer.innerHTML = "";
        this.dots = [];
        this.originalSlides.forEach((slide, index) => {
            const dot = document.createElement("span");
            dot.classList.add("dot");
            dot.addEventListener("click", () => {
                this.currentIndex = index + 1;
                this.updateSlidePosition();
            });
            this.dotsContainer.appendChild(dot);
            this.dots.push(dot);
        });
    }
    updateDots() {
        let activeIndex = this.currentIndex - 1;
        if (activeIndex < 0)
            activeIndex = this.originalSlides.length - 1;
        if (activeIndex >= this.originalSlides.length)
            activeIndex = 0;
        this.dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === activeIndex);
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new ImageSlider("#slider");
});