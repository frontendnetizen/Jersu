$(document).ready(function() {

    //menu
    $(".link-catalog").click(function () {
		$(".header__menu").toggleClass("active");
        $(".header__overlay").toggleClass("active");
         $(".link-catalog").toggleClass("active");
        $("body").toggleClass("no-scroll");
	});
    $(".header__overlay").click(function () {
		$(".header__menu").removeClass("active");
        $(".header__overlay").removeClass("active");
        $(".link-catalog").removeClass("active");
        $("body").removeClass("no-scroll");
	});

});

const heroSlider = new Swiper('.hero-slider__swiper', {
    slidesPerView: 1,
    speed: 800,
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    },
    rewind: true,
    pagination: {
        el: '.hero-slider__pagination',
        clickable: true
    },
    on: {
        init: function () {
            updateHeroSlider(this);
        },
        slideChange: function () {
            updateHeroSlider(this);
        }
    }
});

function updateHeroSlider(swiper) {
    const activeSlide = swiper.slides[swiper.activeIndex];
    const title = activeSlide.dataset.title;

    document.querySelector('.hero-slider__title').textContent = title;

    document.querySelector('.hero-slider__current').textContent =
        swiper.realIndex + 1;

    document.querySelector('.hero-slider__total').textContent =
        swiper.slides.length;
}

// Большие стрелки
document.querySelector('.hero-slider__arrow--prev')
    .addEventListener('click', () => heroSlider.slidePrev());

document.querySelector('.hero-slider__arrow--next')
    .addEventListener('click', () => heroSlider.slideNext());

// Маленькие стрелки возле названия
document.querySelector('.hero-slider__small-arrow--prev')
    .addEventListener('click', () => heroSlider.slidePrev());

document.querySelector('.hero-slider__small-arrow--next')
    .addEventListener('click', () => heroSlider.slideNext());