try {
  if (typeof Swiper !== 'undefined') {
    const swipers = document.querySelectorAll('.swiper');
    swipers.forEach((swiperElement) => {
      new Swiper(swiperElement, {
        slidesPerView: 2,
        loop: false,
        spaceBetween: 14,
      });
    });
  }
} catch (error) {
  console.warn('Swiper initialization failed:', error);
}
