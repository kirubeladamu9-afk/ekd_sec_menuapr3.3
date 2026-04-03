try {
  if (typeof Swiper !== 'undefined') {
    const swipers = document.querySelectorAll('.swiper');
    swipers.forEach((swiperElement) => {
      new Swiper(swiperElement, {
        slidesPerView: 'auto',
        loop: false,
        spaceBetween: 14,
      });
    });
  }
} catch (error) {
  console.warn('Swiper initialization failed:', error);
}
