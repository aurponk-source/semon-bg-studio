
import { removeBackground } from '@bg0/browser';

const $ = (id) => document.getElementById(id);

const dropZone = $('dropZone');
const fileInput = $('fileInput');
const chooseBtn = $('chooseBtn');
const resetBtn = $('resetBtn');
const removeBtn = $('removeBtn');
const downloadBtn = $('downloadBtn');
const editor = $('editor');
const originalPreview = $('originalPreview');
const resultArea = $('resultArea');
const fileName = $('fileName');
const progressWrap = $('progressWrap');
const progressFill = $('progressFill');
const statusText = $('statusText');
const percentText = $('percentText');
const errorBox = $('errorBox');

let selectedFile = null;
let originalURL = null;
let resultURL = null;

if ($('year')) {
  $('year').textContent = new Date().getFullYear();
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.add('show');
}

function clearError() {
  errorBox.textContent = '';
  errorBox.classList.remove('show');
}

function reset() {
  selectedFile = null;

  if (originalURL) URL.revokeObjectURL(originalURL);
  if (resultURL) URL.revokeObjectURL(resultURL);

  originalURL = null;
  resultURL = null;

  fileInput.value = '';
  originalPreview.removeAttribute('src');

  resultArea.innerHTML =
    '<div class="empty-result">Your background-free image will appear here.</div>';

  editor.classList.remove('show');
  progressWrap.classList.remove('show');
  downloadBtn.disabled = true;
  removeBtn.disabled = false;

  clearError();
}

function selectFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    showError('Please select a valid image file.');
    return;
  }

  if (file.size > 60 * 1024 * 1024) {
    showError('Image size must be 60 MB or less.');
    return;
  }

  reset();

  selectedFile = file;
  originalURL = URL.createObjectURL(file);

  originalPreview.src = originalURL;
  fileName.textContent = file.name;

  editor.classList.add('show');
}

chooseBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  fileInput.click();
});

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    fileInput.click();
  }
});

fileInput.addEventListener('change', () => {
  selectFile(fileInput.files[0]);
});

resetBtn.addEventListener('click', reset);

dropZone.addEventListener('dragover', (event) => {
  event.preventDefault();
  dropZone.classList.add('drag');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('drag');
});

dropZone.addEventListener('drop', (event) => {
  event.preventDefault();
  dropZone.classList.remove('drag');
  selectFile(event.dataTransfer.files[0]);
});

removeBtn.addEventListener('click', async () => {
  if (!selectedFile) return;

  clearError();

  removeBtn.disabled = true;
  downloadBtn.disabled = true;

  progressWrap.classList.add('show');
  progressFill.style.width = '0%';
  percentText.textContent = '0%';
  statusText.textContent = 'Preparing AI engine...';

  try {
    const result = await removeBackground(selectedFile, {
      quality: 'quality',

      onProgress: ({ stage, progress, message }) => {
        const percent = Math.max(
          0,
          Math.min(100, Math.round((progress || 0) * 100))
        );

        progressFill.style.width = `${percent}%`;
        percentText.textContent = `${percent}%`;

        statusText.textContent =
          message || stage || 'Processing image...';
      }
    });

    if (resultURL) URL.revokeObjectURL(resultURL);

    resultURL = URL.createObjectURL(result.blob);

    const image = document.createElement('img');
    image.src = resultURL;
    image.alt = 'Background removed image';

    resultArea.replaceChildren(image);

    progressFill.style.width = '100%';
    percentText.textContent = '100%';

    statusText.textContent =
      `Complete · ${result.model} · ${result.provider}`;

    downloadBtn.disabled = false;

  } catch (error) {
    showError(
      error?.message ||
      'Background removal failed. Please reload the page and try again.'
    );

    statusText.textContent = 'Processing failed';

  } finally {
    removeBtn.disabled = false;
  }
});

downloadBtn.addEventListener('click', () => {
  if (!resultURL) return;

  const link = document.createElement('a');

  link.href = resultURL;
  link.download = 'semon-bg-studio-transparent.png';

  document.body.appendChild(link);
  link.click();
  link.remove();
});
