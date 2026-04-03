document.addEventListener('DOMContentLoaded', function () {
  try {
    const emblaNode = document.querySelector('.embla');
    const dotsNode = document.querySelector('.embla__dots');

    if (!emblaNode || !dotsNode || typeof EmblaCarousel === 'undefined') {
      return;
    }

    const options = {loop: false};
    const emblaApi = EmblaCarousel(emblaNode, options);

    const setupDots = () => {
      const slideCount = emblaApi.slideNodes().length;
      const dotsFragment = document.createDocumentFragment();

      for (let i = 0; i < slideCount; i++) {
        const dot = document.createElement('button');
        dot.classList.add('embla__dot');
        dot.addEventListener('click', () => emblaApi.scrollTo(i));
        dotsFragment.appendChild(dot);
      }

      dotsNode.appendChild(dotsFragment);
    };

    const selectDot = () => {
      const previous = dotsNode.querySelector('.is-selected');
      const selected = dotsNode.children[emblaApi.selectedScrollSnap()];

      if (previous) previous.classList.remove('is-selected');
      if (selected) selected.classList.add('is-selected');
    };

    emblaApi.on('select', selectDot);

    setupDots();
    selectDot();
  } catch (error) {
    console.warn('Carousel initialization failed:', error);
  }
});
