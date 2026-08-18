const cursor = document.querySelector('.cursor');

if (cursor) {
  const moveCursor = (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  };

  document.addEventListener('pointermove', moveCursor);

  document.querySelectorAll('a, button, input, .topic-card, .blog-card').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = newsletterForm.querySelector('button');
    const input = newsletterForm.querySelector('input');

    if (button && input) {
      button.textContent = 'Subscribed';
      button.disabled = true;
      input.value = '';
      input.placeholder = 'Thanks for joining';
    }
  });
}
