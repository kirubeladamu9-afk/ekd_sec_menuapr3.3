document.addEventListener('DOMContentLoaded', function () {
  try {
    // Handle product heart button (wishlist)
    const heartButtons = document.querySelectorAll('.product__heart');

    heartButtons.forEach((button) => {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();

        // Add visual feedback
        button.style.opacity = '0.7';
        setTimeout(() => {
          button.style.opacity = '1';
        }, 200);

        // Toggle wishlist
        button.classList.toggle('active');
      });
    });
  } catch (error) {
    console.warn('Script initialization failed:', error);
  }
});
