// Each result uses the same frame with its own color and emblem.
const resultArtwork = {
  doer: {
    color: '#efb370',
    alt: 'A flame rising from a spark',
    outline: 'M0 62 C-39 58 -55 24 -36 -5 C-33 14 -20 20 -16 8 C-13 -8 -27 -23 -3 -62 C-5 -37 20 -27 21 -7 C27 -13 29 -21 28 -29 C61 1 52 53 0 62 Z',
    detail: 'M0 49 C-18 45 -22 29 -9 15 C-9 29 1 27 5 10 C25 27 20 44 0 49 Z'
  },
  observer: {
    color: '#a5c4dd',
    alt: 'An eye surrounded by orbital rings',
    outline: 'M-63 0 Q0 -67 63 0 Q0 67 -63 0 Z',
    detail: 'M24 0 A24 24 0 1 1 -24 0 A24 24 0 1 1 24 0 M7 0 A7 7 0 1 1 -7 0 A7 7 0 1 1 7 0 M-47 -32 Q0 -70 47 -32 M-47 32 Q0 70 47 32'
  },
  guardian: {
    color: '#e3a5ae',
    alt: 'A heart inside a shield',
    outline: 'M0 -60 Q21 -46 49 -43 L49 -6 Q48 40 0 62 Q-48 40 -49 -6 L-49 -43 Q-21 -46 0 -60 Z',
    detail: 'M0 30 C-12 19 -32 7 -32 -8 C-32 -26 -10 -29 0 -13 C10 -29 32 -26 32 -8 C32 7 12 19 0 30 Z'
  },
  explorer: {
    color: '#9acbbb',
    alt: 'A compass rose pointing northeast',
    outline: 'M0 -55 A55 55 0 1 1 0 55 A55 55 0 1 1 0 -55 Z',
    detail: 'M31 -36 L12 13 L-31 36 L-12 -13 Z M-12 -13 L12 13 M0 -49 V-40 M0 40 V49 M-49 0 H-40 M40 0 H49'
  }
};

function createResultImage(type) {
  const { color, alt, outline, detail } = resultArtwork[type];
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.translate(160, 80);

  const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, 155);
  glow.addColorStop(0, color + '44');
  glow.addColorStop(1, color + '00');
  ctx.fillStyle = '#181411';
  ctx.fillRect(-160, -80, 320, 160);
  ctx.fillStyle = glow;
  ctx.fillRect(-160, -80, 320, 160);

  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.28;
  ctx.setLineDash([2, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, 72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.stroke(new Path2D('M-136 0 H-86 M86 0 H136 M-115 -6 L-109 0 L-115 6 L-121 0 Z M115 -6 L121 0 L115 6 L109 0 Z'));

  ctx.globalAlpha = 1;
  ctx.lineWidth = 1.8;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const silhouette = new Path2D(outline);
  ctx.fillStyle = color + '23';
  ctx.fill(silhouette);
  ctx.stroke(silhouette);
  ctx.stroke(new Path2D(detail));

  const image = document.createElement('img');
  image.className = 'result-image';
  image.width = canvas.width;
  image.height = canvas.height;
  image.alt = alt;
  image.src = canvas.toDataURL();
  return image;
}
