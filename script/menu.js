if (window.matchMedia('(max-width: 1025px)').matches) {
    const burger = document.querySelector('.burger');

    if (burger) {
        const menuMobile = document.querySelector('.header__menu');

        const body = document.querySelector('body');

        let linkHistory = [];

        burger.addEventListener('click', () => {
            menuMobile.classList.toggle('active');
            body.classList.toggle('overflow');
            burger.classList.toggle('active');
        });
    }
}
