const backgroundImages = [
  '1.png',
  '2.png',
  '3.png',
  '4.png',
  '5.png'
];

const images = [
  'artwork1.jpg',
  'artwork2.jpg',
  'artwork3.jpg',
  'artwork4.jpg',
  'artwork5.jpg'
];

let currentIndex = 0;

const galleryImage = document.getElementById('gallery-image');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const randomBtn = document.getElementById('random-btn');
const currentIndexEl = document.getElementById('current-index');
const totalImagesEl = document.getElementById('total-images');

function loadImage(index) {
  const imagePath = 'images/' + images[index];
  galleryImage.src = imagePath;
  currentIndexEl.textContent = index + 1;
}

function showImage(index) {
  if (index < 0) {
    currentIndex = images.length - 1;
  } else if (index >= images.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }
  loadImage(currentIndex);
}

function nextImage() {
  showImage(currentIndex + 1);
}

function prevImage() {
  showImage(currentIndex - 1);
}

function randomImage() {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * images.length);
  } while (newIndex === currentIndex && images.length > 1);
  currentIndex = newIndex;
  loadImage(currentIndex);
}

prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);
randomBtn.addEventListener('click', randomImage);

totalImagesEl.textContent = images.length;
loadImage(currentIndex);

// Scattered background - corner focus, static
const container = document.getElementById('scattered-bg');
const isMobile = window.innerWidth < 600;
const count = isMobile ? 4 : 8;
const minScale = 1.0; // larger floor
const maxScale = isMobile ? 1.8 : 3.5;

// 8 corners (3x3 minus center)
const corners = [
  { x: 8, y: 8 }, { x: 50, y: 8 }, { x: 92, y: 8 },
  { x: 8, y: 50 },                      { x: 92, y: 50 },
  { x: 8, y: 92 }, { x: 50, y: 92 }, { x: 92, y: 92 },
];

const shuffled = [...corners].sort(() => Math.random() - 0.5);

for (let i = 0; i < count; i++) {
  const img = document.createElement('img');
  const src = backgroundImages[i % backgroundImages.length];
  img.src = `backgrounds/${src}`;
  
  const pos = shuffled[i];
  const left = pos.x + (Math.random() * 10 - 5);
  const top = pos.y + (Math.random() * 10 - 5);
  const scale = minScale + Math.random() * (maxScale - minScale);
  const rotation = (Math.random() - 0.5) * 60;
  
  img.style.left = `${left}%`;
  img.style.top = `${top}%`;
  img.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;
  img.style.position = 'absolute';
  
  container.appendChild(img);
}