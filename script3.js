
const addBtn = document.querySelector('.add');
const imgsContainer = document.querySelector('.imgs');

const fileInput = document.createElement('input');
fileInput.type = 'file';
fileInput.accept = 'image/*';
fileInput.style.display = 'none';
document.body.appendChild(fileInput);

addBtn.addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const img = document.createElement('img');
  img.src = URL.createObjectURL(file);
  img.style.width = '190px';
  img.style.height = '179px';
  img.style.borderRadius = '24px';
  img.style.objectFit = 'cover';

  imgsContainer.prepend(img);

  fileInput.value = '';
});
