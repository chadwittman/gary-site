// Generates public/og.png (1200x630) for OpenGraph sharing
const { createCanvas } = require('canvas');
const fs = require('fs');

const W = 1200, H = 630;
const c = createCanvas(W, H);
const ctx = c.getContext('2d');

// Background
ctx.fillStyle = '#F4EEE3';
ctx.fillRect(0, 0, W, H);

// Subtle warm vignette
const vg = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, W * 0.75);
vg.addColorStop(0, 'rgba(244,238,227,0)');
vg.addColorStop(1, 'rgba(200,185,162,0.22)');
ctx.fillStyle = vg;
ctx.fillRect(0, 0, W, H);

// Green dot
const dotX = 148, dotY = H/2 - 10;
ctx.beginPath();
ctx.arc(dotX, dotY, 22, 0, Math.PI * 2);
ctx.fillStyle = '#2E6B4E';
ctx.fill();

// GARY wordmark
ctx.fillStyle = '#2A2620';
ctx.font = '580 148px Georgia, "Times New Roman", serif';
ctx.textBaseline = 'middle';
ctx.textAlign = 'left';
// Letter-spaced: draw each letter with tracking
const word = 'GARY';
let x = 188;
const spacing = 14;
for (const ch of word) {
  ctx.fillText(ch, x, H/2 - 10);
  x += ctx.measureText(ch).width + spacing;
}

// Tagline
ctx.fillStyle = '#6B5E4E';
ctx.font = 'italic 38px Georgia, "Times New Roman", serif';
ctx.textAlign = 'left';
ctx.fillText('Ask anything. Out loud. Gary explains it simply.', 188, H/2 + 104);

// Bottom rule
ctx.fillStyle = '#2E6B4E';
ctx.fillRect(188, H - 72, 56, 3);
ctx.fillStyle = '#9A8F7E';
ctx.font = '500 26px Arial, Helvetica, sans-serif';
ctx.letterSpacing = '0.1em';
ctx.fillText('A CONCEPT IN TESTING', 188, H - 44);

fs.writeFileSync('public/og.png', c.toBuffer('image/png'));
console.log('og.png written (1200×630)');
