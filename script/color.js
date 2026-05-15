function initColorSwitcher(cardElement) {
    const colorElements = cardElement.querySelectorAll('.card__color');
    const imgElements = cardElement.querySelectorAll('.card__img img');

    colorElements.forEach((color) => {
        color.addEventListener('click', function (e) {
            e.preventDefault();

            const selectedColor = this.getAttribute('data-color');

            colorElements.forEach((c) => c.classList.remove('active'));

            this.classList.add('active');

            imgElements.forEach((img) => {
                if (img.getAttribute('data-color') === selectedColor) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            });
        });
    });
}
if (document.querySelector('.card')) {
    document.querySelectorAll('.card').forEach((card) => {
        initColorSwitcher(card);
    });
}
