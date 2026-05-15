const productSwiper = new Swiper('.product-swiper', {
    breakpoints: {
        320: {
            spaceBetween: 16,
            slidesPerView: 1,
        },

        769: {
            spaceBetween: 31,
            slidesPerView: 2,
        },
    },
    pagination: {
        el: '.product .swiper-pagination',
        type: 'bullets',
        clickable: true,
    },
    navigation: {
        nextEl: '.product .swiper-button-next',
        prevEl: '.product .swiper-button-prev',
    },
});
