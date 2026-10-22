import Swiper, { Navigation, Pagination } from 'swiper';
Swiper.use([Navigation, Pagination]);

// new Swiper('.swiper.main-slider', {
//   slidesPerView: 1,
//   speed: 1000,
//   loop: true,
//   autoplay: {
//     delay: 5000,
//     disableOnInteraction: false,
//   },

//   pagination: {
//     el: '.main-slider__controls.swiper-pagination',
//     clickable: true,
//   },
// });

new Swiper('.swiper.advantage-slider', {
  slidesPerView: 1,
  speed: 1000,

  pagination: {
    el: '.advantage .advantage-slider__controls.swiper-pagination',
    type: 'fraction',
  },
});

new Swiper('.swiper.setup-slider', {
  slidesPerView: 1,
  speed: 1000,
  spaceBetween: 30,

  pagination: {
    el: '.setup .setup-slider__controls.swiper-pagination',
    type: 'fraction',
  },
});

new Swiper('.swiper.process-slider', {
  slidesPerView: 1,
  speed: 1000,
  spaceBetween: 30,

  pagination: {
    el: '.process .process-slider__controls.swiper-pagination',
    type: 'fraction',
  },
});

new Swiper('.swiper.approach-slider', {
  slidesPerView: 1,
  speed: 1000,
  spaceBetween: 30,

  pagination: {
    el: '.approach .approach-slider__controls.swiper-pagination',
    type: 'fraction',
  },
});

new Swiper('.swiper.customization-slider', {
  slidesPerView: 1,
  speed: 1000,
  spaceBetween: 30,

  pagination: {
    el: '.customization .customization-slider__controls.swiper-pagination',
    type: 'fraction',
  },
});

new Swiper('.swiper.what-we-do-slider', {
  slidesPerView: 1,
  speed: 1000,
  spaceBetween: 30,

  pagination: {
    el: '.what-we-do-slider .what-we-do-slider__controls.swiper-pagination',
    type: 'fraction',
  },
});

new Swiper('.swiper.services-slider-block', {
  slidesPerView: 3,
  speed: 1000,
  spaceBetween: 40,

  navigation: {
    nextEl: '.services-slider-block__btn.swiper-button-next',
    prevEl: '.services-slider-block__btn.swiper-button-prev',
  },

  breakpoints: {
    320: {
        slidesPerView: 1.1,
        spaceBetween: 16
    },
    768: {
        slidesPerView: 2,
        spaceBetween: 20
    },
    1280: {
        slidesPerView: 3,
        spaceBetween: 40
    }
  }
});
