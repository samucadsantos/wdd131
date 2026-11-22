// Start the fade-from-black animation when each lazy image actually loads
const images = document.querySelectorAll('main img');

images.forEach((image) => {
    if (image.complete) {
        image.classList.add('loaded');
        return;
    }

    image.classList.add('pending');

    const reveal = () => {
        image.classList.remove('pending');
        image.classList.add('loaded');
    };

    image.addEventListener('load', reveal);
    image.addEventListener('error', reveal);
});
