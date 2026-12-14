const imageInput = document.getElementById('imageInput');
const dropzone = document.getElementById('dropzone');
const previewWrap = document.getElementById('previewWrap');
const preview = document.getElementById('preview');
const fileName = document.getElementById('fileName');
const generateBtn = document.getElementById('generateBtn');
const widthRange = document.getElementById('widthRange');
const widthValue = document.getElementById('widthValue');
let imageData = '';

function loadFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    alert('Please choose a valid image file.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    imageData = reader.result;
    preview.src = imageData;
    fileName.textContent = file.name;
    dropzone.hidden = true;
    previewWrap.hidden = false;
    generateBtn.disabled = false;
  };
  reader.readAsDataURL(file);
}
imageInput.addEventListener('change', e => loadFile(e.target.files[0]));
['dragenter','dragover'].forEach(type => dropzone.addEventListener(type, e => {
  e.preventDefault(); dropzone.classList.add('dragover');
}));
['dragleave','drop'].forEach(type => dropzone.addEventListener(type, e => {
  e.preventDefault(); dropzone.classList.remove('dragover');
}));
dropzone.addEventListener('drop', e => loadFile(e.dataTransfer.files[0]));
document.getElementById('removeImage').addEventListener('click', () => {
  imageData = ''; imageInput.value = ''; preview.src = '';
  previewWrap.hidden = true; dropzone.hidden = false; generateBtn.disabled = true;
});
widthRange.addEventListener('input', () => widthValue.textContent = widthRange.value);
document.querySelectorAll('input[name="style"]').forEach(radio => radio.addEventListener('change', () => {
  document.querySelectorAll('.style-option').forEach(option => option.classList.toggle('selected', option.querySelector('input').checked));
}));

generateBtn.addEventListener('click', () => {
  if (!imageData) return;
  const style = document.querySelector('input[name="style"]:checked').value;
  const settings = {
    image: imageData,
    style,
    width: Number(widthRange.value),
    invert: document.getElementById('invert').checked,
    color: document.getElementById('colorMode').checked
  };
  try {
    sessionStorage.setItem('pixelTextProject', JSON.stringify(settings));
    window.location.href = 'result.html';
  } catch (error) {
    alert('This image is too large for browser storage. Please try a smaller image.');
  }
});
