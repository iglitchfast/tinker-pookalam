import { ProceduralParams } from '../types';

export function drawProceduralPookalam(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  params: ProceduralParams,
  timeOffset: number = 0
) {
  ctx.save();
  ctx.clearRect(0, 0, width, height);

  const cx = width / 2;
  const cy = height / 2;
  const maxRadius = Math.min(width, height) * 0.45;

  ctx.translate(cx, cy);

  const speed = (params.rotationSpeed !== undefined && params.rotationSpeed > 0) 
    ? params.rotationSpeed 
    : 0.2;

  // Fluid overall rotation for all pookalams
  ctx.rotate((timeOffset * speed * Math.PI) / 180);

  // Draw background circular mat/kasavu border
  ctx.beginPath();
  ctx.arc(0, 0, maxRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#f59e0b';
  ctx.stroke();

  // Outer rice flour / kolam geometric ring
  const outerRings = params.rings || 6;
  const symmetry = params.symmetry || 12;
  const colors = params.colorPalette.length > 0
    ? params.colorPalette
    : ['#f59e0b', '#ef4444', '#10b981', '#6366f1', '#ec4899', '#fbbf24'];

  for (let r = outerRings; r >= 1; r--) {
    const ringRadius = (maxRadius * r) / outerRings;
    const color = colors[(r - 1) % colors.length];
    const prevColor = colors[r % colors.length];

    ctx.save();
    // Alternating rotation per ring layer
    ctx.rotate(((r % 2 === 0 ? 1 : -1) * (timeOffset * 0.2 + r * 15) * Math.PI) / 180);

    const petals = params.petalCount * (r > 3 ? 2 : 1);
    const step = (Math.PI * 2) / petals;

    // Draw layered flower petals
    for (let i = 0; i < petals; i++) {
      const angle = i * step;
      ctx.save();
      ctx.rotate(angle);

      ctx.beginPath();
      // Polar petal geometry: curve outward then back to center
      const petalLength = ringRadius;
      const petalWidth = (Math.sin(Math.PI / petals) * ringRadius) * 1.5;

      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        petalWidth * 1.2,
        petalLength * 0.4,
        petalWidth * 0.8,
        petalLength * 0.9,
        0,
        petalLength
      );
      ctx.bezierCurveTo(
        -petalWidth * 0.8,
        petalLength * 0.9,
        -petalWidth * 1.2,
        petalLength * 0.4,
        0,
        0
      );

      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(0,0,0,0.15)';
      ctx.stroke();

      // Inner vein on petal
      ctx.beginPath();
      ctx.moveTo(0, petalLength * 0.2);
      ctx.lineTo(0, petalLength * 0.8);
      ctx.strokeStyle = prevColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();

    // Concentric golden beaded divider ring
    ctx.beginPath();
    ctx.arc(0, 0, ringRadius * 0.65, 0, Math.PI * 2);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Draw central motif (Lotus, Sun, Peacock Eye, or Mandala)
  drawCentralMotif(ctx, maxRadius * 0.28, params.centralMotif, timeOffset, colors);

  // Center Vilakku/Diya Flame or Gem
  ctx.beginPath();
  ctx.arc(0, 0, maxRadius * 0.07, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = '#fbbf24';
  ctx.shadowBlur = params.innerGlow ? 15 : 0;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, maxRadius * 0.04, 0, Math.PI * 2);
  ctx.fillStyle = '#ef4444';
  ctx.fill();

  ctx.restore();
}

function drawCentralMotif(
  ctx: CanvasRenderingContext2D,
  radius: number,
  motif: ProceduralParams['centralMotif'],
  timeOffset: number,
  colors: string[]
) {
  ctx.save();

  if (motif === 'lotus') {
    const lotusPetals = 8;
    const step = (Math.PI * 2) / lotusPetals;
    for (let i = 0; i < lotusPetals; i++) {
      ctx.save();
      ctx.rotate(i * step + (timeOffset * 0.15 * Math.PI) / 180);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(radius * 0.6, radius * 0.5, 0, radius);
      ctx.quadraticCurveTo(-radius * 0.6, radius * 0.5, 0, 0);
      ctx.fillStyle = '#ec4899';
      ctx.fill();
      ctx.strokeStyle = '#be185d';
      ctx.stroke();
      ctx.restore();
    }
  } else if (motif === 'sun') {
    const rays = 16;
    const step = (Math.PI * 2) / rays;
    for (let i = 0; i < rays; i++) {
      ctx.save();
      ctx.rotate(i * step + (timeOffset * 0.25 * Math.PI) / 180);
      ctx.beginPath();
      ctx.moveTo(0, radius * 0.35);
      ctx.lineTo(radius * 0.15, radius * 0.6);
      ctx.lineTo(0, radius);
      ctx.lineTo(-radius * 0.15, radius * 0.6);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#ef4444';
      ctx.fill();
      ctx.restore();
    }
    // Inner sun orb
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.35, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
  } else if (motif === 'peacock_eye') {
    // Peacock feathers with orbiting iridescent dots
    ctx.save();
    ctx.rotate((timeOffset * 0.18 * Math.PI) / 180);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#0284c7';
    ctx.fill();

    const featherSpots = 6;
    const spotStep = (Math.PI * 2) / featherSpots;
    for (let f = 0; f < featherSpots; f++) {
      ctx.save();
      ctx.rotate(f * spotStep);
      ctx.beginPath();
      ctx.arc(radius * 0.65, 0, radius * 0.18, 0, Math.PI * 2);
      ctx.fillStyle = '#10b981';
      ctx.fill();
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = '#1e1b4b';
    ctx.fill();
    ctx.restore();
  } else {
    // Geometric mandala with rotating diamond stars
    ctx.save();
    ctx.rotate((timeOffset * 0.2 * Math.PI) / 180);
    const rings = 4;
    for (let r = rings; r >= 1; r--) {
      ctx.beginPath();
      ctx.arc(0, 0, (radius * r) / rings, 0, Math.PI * 2);
      ctx.fillStyle = colors[r % colors.length];
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Inner rotating star points
    const starPoints = 8;
    const starStep = (Math.PI * 2) / starPoints;
    for (let s = 0; s < starPoints; s++) {
      ctx.save();
      ctx.rotate(s * starStep - (timeOffset * 0.3 * Math.PI) / 180);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(radius * 0.2, radius * 0.4);
      ctx.lineTo(0, radius * 0.8);
      ctx.lineTo(-radius * 0.2, radius * 0.4);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  ctx.restore();
}
