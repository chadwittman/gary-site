// Generates icon-192.png and icon-512.png using only built-in Node APIs + Canvas
// Run: node make-icons.js
const { createCanvas } = require('canvas');
const fs = require('fs');

function makeIcon(size) {
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  const r = size / 2;
  const pad = size * 0.12;

  // Background
  ctx.fillStyle = '#F4EEE3';
  ctx.fillRect(0, 0, size, size);

  // Green circle
  ctx.beginPath();
  ctx.arc(r, r, r - pad, 0, Math.PI * 2);
  ctx.fillStyle = '#2E6B4E';
  ctx.fill();

  // White "G"
  ctx.fillStyle = '#fff';
  ctx.font = `600 ${Math.round(size * 0.52)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('G', r, r + size * 0.02);

  return c.toBuffer('image/png');
}

fs.writeFileSync('public/icon-192.png', makeIcon(192));
fs.writeFileSync('public/icon-512.png', makeIcon(512));
console.log('Icons written.');
