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


    //sorting views catalog
    $(".view-catalog__btn").click(function () {
        $(".view-catalog__btn").removeClass("active");
		$(this).addClass("active");
	});

    $(".sorting-btn").click(function () {
		$(this).toggleClass("active");
	});

    $(".btn-like").click(function () {
		$(this).toggleClass("active");
	});

    $(".sizes__btn").click(function () {
        $(".sizes__btn").removeClass("active");
		$(this).addClass("active");
	});

    $(".add-to-basket").click(function () {
		$(this).fadeOut(0);
        $(".added-basket").fadeIn(200);
	});

      $(".item-dropdown__head").click(function() {
    $(this).parent().toggleClass("active");
    $(this).siblings().slideToggle(200);
    $(this).parent().siblings(".item-dropdown").removeClass("active");
    $(this).parent().siblings(".item-dropdown").find(".item-dropdown__content").slideUp(200);
  });

  $(".card__text-link").click(function () {
      if ($(this).parent().hasClass("active")) {
			$(this).parent().removeClass("active");
            $(this).html("Показать полностью");
		} else {
			$(this).parent().addClass("active");
            $(this).html("Свернуть");
		}
	});

    const $hiddenInfo = $('.card__hidden-mobile');

    function checkScroll() {
        if ($(window).scrollTop() >= 100) {
            $hiddenInfo.fadeIn(200);
        } else {
            $hiddenInfo.fadeOut(200); 
        }
    }


    checkScroll();


    $(window).on('scroll', function() {
        checkScroll();
    });

    //slider card
    $('.slider-card').each(function () {
		const $slider = $(this);
		const $slides = $slider.find('.slider-card__slide');
		const $items = $slider.find('.slider-card__items');
		const $dots = $slider.find('.slider-card__dots');

		if ($slides.length <= 1) return;

		$slides.each(function (index) {
			$items.append('<span class="slider-card__item" data-index="' + index + '"></span>');
			$dots.append('<span class="slider-card__dot"></span>');
		});

		const $sliderItems = $items.find('.slider-card__item');
		const $sliderDots = $dots.find('.slider-card__dot');

		$slides.hide().first().show();
		$sliderDots.first().addClass('active');

		$sliderItems.on('mouseenter', function () {
			const index = $(this).data('index');

			if ($slides.eq(index).is(':visible')) return;

			$slides.stop(true, true).hide();
			$slides.eq(index).stop(true, true).fadeIn(0);

			$sliderDots.removeClass('active')
				.eq(index).addClass('active');
		});
	});

    //quantity
	jQuery('.quantity').each(function () {
		var spinner = jQuery(this),
			input = spinner.find('input[type="number"]'),
			btnUp = spinner.find('.quantity-up'),
			btnDown = spinner.find('.quantity-down'),
			min = input.attr('min'),
			max = input.attr('max');

		btnUp.click(function () {
			var oldValue = parseFloat(input.val());
			if (oldValue >= max) {
				var newVal = oldValue;
			} else {
				var newVal = oldValue + 1;
			}
			spinner.find("input").val(newVal);
			spinner.find("input").trigger("change");
		});

		btnDown.click(function () {
			var oldValue = parseFloat(input.val());
			if (oldValue <= min) {
				var newVal = oldValue;
                $(".added-basket").fadeOut(0);
                $(".add-to-basket").fadeIn(200);
			} else {
				var newVal = oldValue - 1;
			}
			spinner.find("input").val(newVal);
			spinner.find("input").trigger("change");
		});
	});

});

const heroSliderElement = document.querySelector('.hero-slider__swiper');

if (heroSliderElement) {

    const heroSlider = new Swiper(heroSliderElement, {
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

        document.querySelector('.hero-slider__title').textContent =
            activeSlide.dataset.title;

        document.querySelector('.hero-slider__current').textContent =
            swiper.realIndex + 1;

        document.querySelector('.hero-slider__total').textContent =
            swiper.slides.length;
    }

    document.querySelector('.hero-slider__arrow--prev')
        ?.addEventListener('click', () => heroSlider.slidePrev());

    document.querySelector('.hero-slider__arrow--next')
        ?.addEventListener('click', () => heroSlider.slideNext());

    document.querySelector('.hero-slider__small-arrow--prev')
        ?.addEventListener('click', () => heroSlider.slidePrev());

    document.querySelector('.hero-slider__small-arrow--next')
        ?.addEventListener('click', () => heroSlider.slideNext());
}

document.querySelectorAll('.product-gallery').forEach((gallery) => {
    const thumbsElement = gallery.querySelector('.product-gallery__thumbs');
    const mainElement   = gallery.querySelector('.product-gallery__main');
    if (!thumbsElement || !mainElement) return;

    const mq = window.matchMedia('(max-width: 992px)'); 

    let thumbsSwiper, mainSwiper;

    const init = () => {
        const isMobile = mq.matches;

        thumbsSwiper = new Swiper(thumbsElement, {
            slidesPerView: 'auto',
            spaceBetween: 12,
            watchSlidesProgress: true,
            slideToClickedSlide: true,
        });

        mainSwiper = new Swiper(mainElement, {
            slidesPerView: isMobile ? 2 : 1,    
            spaceBetween: isMobile ? 8 : 0,
            speed: 500,
            ...(isMobile ? {
    direction: 'vertical',
touchReleaseOnEdges: true,
    slidesPerView: 2,
} : {}),
            thumbs: { swiper: thumbsSwiper },
        });
    };

    init();

    mq.addEventListener('change', () => {
        mainSwiper.destroy(true, true);
        thumbsSwiper.destroy(true, true);
        init();
    });
});

//similar
const similarSlider = new Swiper('.similar-products__slider', {
    slidesPerView: 2,
    spaceBetween: 8,
    
    navigation: {
        nextEl: '.similar-products .swiper-button-next',
        prevEl: '.similar-products .swiper-button-prev',
        disabledClass: 'swiper-button-disabled', 
    },
 pagination: {
        el: '.similar-products .swiper-pagination',
        type: 'progressbar',
    },

    breakpoints: {

        768: {
            slidesPerView: 3,
            spaceBetween: 16,
        },

        1024: {
            slidesPerView: 4, 
            spaceBetween: 20, 
        }
    }
});