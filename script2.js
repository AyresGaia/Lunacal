
const gallery = document.querySelector('.imgs');
const leftBtn = document.querySelector('.m-l');
const rightBtn = document.querySelector('.m-r');

leftBtn.addEventListener('click', () => {
  gallery.scrollBy({
    left: -205,
    behavior: 'smooth'
  });
});

rightBtn.addEventListener('click', () => {
  gallery.scrollBy({
    left: 205,
    behavior: 'smooth'
  });
});
