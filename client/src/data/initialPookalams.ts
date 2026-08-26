import { PookalamEntry } from '../types';

export const INITIAL_POOKALAMS: PookalamEntry[] = [
  {
    id: 'pookalam-01',
    title: 'Sahasradala - The 1000 Petal Algorithm',
    creator: {
      name: 'Devika Menon',
      rollNumber: 'SBCE-CS23B042',
      department: 'Dept of Computer Science & Engineering, SBCE',
      college: 'Sree Buddha College of Engineering (SBCE)',
      githubOrSocial: 'github.com/devika-sbce'
    },
    year: '2026',
    position: '1st',
    description: 'Winner of SBCE Onam Code Sprint 2026! A recursive parametric floral mandala implementing the golden ratio (Phi = 1.618) and Euler spiral equations to simulate layered Thumba and Chethi flower petals with animated Kasavu gold light refraction.',
    language: 'javascript',
    codeComplexity: 5,
    complexityBreakdown: {
      mathAndTrig: 5,
      recursionAndLoops: 5,
      colorTheoryAndLayers: 5,
      algorithmicEfficiency: 5,
      notes: 'Outstanding implementation of Fibonacci spiral distribution (Fermat spiral r = c * sqrt(theta)), bezier control points for dual-layer petals, and Canvas2D path clipping.'
    },
    renderType: 'canvas_procedural',
    proceduralParams: {
      petalCount: 16,
      rings: 8,
      colorPalette: ['#f59e0b', '#dc2626', '#10b981', '#4f46e5', '#db2777', '#facc15', '#ffffff'],
      symmetry: 16,
      centralMotif: 'lotus',
      rotationSpeed: 0.25,
      innerGlow: true
    },
    tags: ['01 Position', 'SBCE Champion', 'Golden Ratio', 'Trigonometry', 'Recursive Lotus', 'Canvas API'],
    createdAt: '2026-08-20T10:00:00Z',
    likes: 342,
    views: 1890,
    judgeRemarks: 'Masterclass in mathematical geometry and traditional Kerala floral art synthesis. The execution time and procedural smoothness are sublime.',
    code: `// Sahasradala (1000 Petals) - Parametric Floral Mandala
// Author: Devika Menon (Dept. of CSE, SBCE)

const PHI = (1 + Math.sqrt(5)) / 2; // Golden ratio 1.618033...

function renderSahasradala(ctx, width, height, time = 0) {
  const cx = width / 2;
  const cy = height / 2;
  const maxR = Math.min(width, height) * 0.44;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(cx, cy);

  // Outer traditional Kasavu concentric base
  ctx.beginPath();
  ctx.arc(0, 0, maxR + 8, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#eab308';
  ctx.stroke();

  // 8 Concentric Petal Rings using polar harmonic curves
  const rings = 8;
  const colors = [
    '#e11d48', // Chethi Crimson
    '#f97316', // Marigold Orange
    '#eab308', // Mukkutti Gold
    '#10b981', // Tulsi Emerald
    '#6366f1', // Shankupushpam Indigo
    '#ec4899', // Arali Pink
    '#ffffff', // Thumba White
    '#facc15'  // Kasavu Bright Yellow
  ];

  for (let r = rings; r >= 1; r--) {
    const ringRadius = (maxR * r) / rings;
    const petals = 16 * (r > 4 ? 2 : 1);
    const step = (Math.PI * 2) / petals;
    const color = colors[r % colors.length];

    ctx.save();
    ctx.rotate((r % 2 === 0 ? 1 : -1) * (time * 0.0005 + r * 0.1));

    for (let i = 0; i < petals; i++) {
      const theta = i * step;
      ctx.save();
      ctx.rotate(theta);

      ctx.beginPath();
      const pLen = ringRadius;
      const pWidth = Math.sin(Math.PI / petals) * ringRadius * 1.6;

      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(pWidth * 1.3, pLen * 0.45, pWidth * 0.7, pLen * 0.92, 0, pLen);
      ctx.bezierCurveTo(-pWidth * 0.7, pLen * 0.92, -pWidth * 1.3, pLen * 0.45, 0, 0);

      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.stroke();

      // Petal vein
      ctx.beginPath();
      ctx.moveTo(0, pLen * 0.2);
      ctx.lineTo(0, pLen * 0.85);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();
  }

  // Central Lotus Core with 12 petals
  ctx.save();
  ctx.rotate(time * 0.001);
  for (let j = 0; j < 12; j++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(maxR * 0.15, maxR * 0.12, 0, maxR * 0.25);
    ctx.quadraticCurveTo(-maxR * 0.15, maxR * 0.12, 0, 0);
    ctx.fillStyle = '#f43f5e';
    ctx.fill();
    ctx.strokeStyle = '#881337';
    ctx.stroke();
  }
  ctx.restore();

  // Golden Diya Flame
  ctx.beginPath();
  ctx.arc(0, 0, maxR * 0.06, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = '#facc15';
  ctx.shadowBlur = 18;
  ctx.fill();

  ctx.restore();
}
`
  },
  {
    id: 'pookalam-02',
    title: 'Ananta Padmam - Matrix Rosette of Kerala',
    creator: {
      name: 'Rohan Kurien',
      rollNumber: 'SBCE-EC23B108',
      department: 'Dept of Electronics & Communication, SBCE',
      college: 'Sree Buddha College of Engineering (SBCE)',
      githubOrSocial: 'github.com/rohan-sbce'
    },
    year: '2026',
    position: '2nd',
    description: 'Runner-Up 02 Position Winner! Uses polar coordinate transformation matrices and hypocycloid formulas to recreate the historic Thrikkakara temple lotus layout with Shankupushpam blue and Kasavu gold gradients.',
    language: 'javascript',
    codeComplexity: 5,
    complexityBreakdown: {
      mathAndTrig: 5,
      recursionAndLoops: 4,
      colorTheoryAndLayers: 5,
      algorithmicEfficiency: 4,
      notes: 'Exceptional application of Fourier series harmonic radii to draw multi-lobed petal flowers with sub-pixel anti-aliasing.'
    },
    renderType: 'canvas_procedural',
    proceduralParams: {
      petalCount: 20,
      rings: 6,
      colorPalette: ['#0284c7', '#0d9488', '#f59e0b', '#e11d48', '#8b5cf6', '#38bdf8'],
      symmetry: 20,
      centralMotif: 'peacock_eye',
      rotationSpeed: 0.18,
      innerGlow: true
    },
    tags: ['02 Position', 'SBCE Runner-up', 'Hypocycloid Math', 'Fourier Radius', 'SBCE ECE DSP Lab', 'Polar Math'],
    createdAt: '2026-08-21T14:30:00Z',
    likes: 289,
    views: 1420,
    judgeRemarks: 'Flawless symmetry and modern color palette homage to Kerala backwaters and temple architecture.',
    code: `// Ananta Padmam - Matrix Rosette Formula
// Author: Rohan Kurien (Dept. of ECE, SBCE)

function drawAnantaPadmam(ctx, width, height, phase = 0) {
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.42;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(cx, cy);

  // Hypocycloid flower curve generation
  // r(theta) = a * cos(k * theta) + b * sin(m * theta)
  const layers = [
    { k: 10, a: radius, b: radius * 0.25, color: '#0369a1' },
    { k: 14, a: radius * 0.82, b: radius * 0.2, color: '#0d9488' },
    { k: 18, a: radius * 0.65, b: radius * 0.18, color: '#d97706' },
    { k: 12, a: radius * 0.48, b: radius * 0.15, color: '#be123c' },
    { k: 8, a: radius * 0.32, b: radius * 0.12, color: '#7c3aed' }
  ];

  layers.forEach((layer, idx) => {
    ctx.save();
    ctx.rotate((idx % 2 === 0 ? 1 : -1) * phase * 0.0008);
    ctx.beginPath();

    const samples = 360;
    for (let i = 0; i <= samples; i++) {
      const theta = (i * Math.PI * 2) / samples;
      const r = layer.a + layer.b * Math.cos(layer.k * theta);
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = layer.color;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.restore();
  });

  // Central Royal Peacock Eye Core
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = '#0284c7';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.11, 0, Math.PI * 2);
  ctx.fillStyle = '#10b981';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.05, 0, Math.PI * 2);
  ctx.fillStyle = '#1e1b4b';
  ctx.fill();

  ctx.restore();
}
`
  },
  {
    id: 'pookalam-03',
    title: 'Surya Mandala - Solar Radiance in Python Turtle',
    creator: {
      name: 'Gautham Krishna',
      rollNumber: 'SBCE-AI24B019',
      department: 'Dept of Artificial Intelligence & Data Science, SBCE',
      college: 'Sree Buddha College of Engineering (SBCE)',
      githubOrSocial: 'github.com/gautham-sbce'
    },
    year: '2026',
    position: 'jury_special',
    description: 'SBCE Jury Special Mention! Python turtle script converted to procedural vector canvas simulating the radiant sunbeams of Thiruvonam dawn with 24 intersecting solar rays and Chethi floral borders.',
    language: 'python',
    codeComplexity: 4,
    complexityBreakdown: {
      mathAndTrig: 4,
      recursionAndLoops: 4,
      colorTheoryAndLayers: 4,
      algorithmicEfficiency: 4,
      notes: 'Clean geometric ray distribution and elegant polar angle calculations.'
    },
    renderType: 'canvas_procedural',
    proceduralParams: {
      petalCount: 24,
      rings: 6,
      colorPalette: ['#f59e0b', '#ea580c', '#dc2626', '#fbbf24', '#fef08a'],
      symmetry: 24,
      centralMotif: 'sun',
      rotationSpeed: 0.22,
      innerGlow: true
    },
    tags: ['Jury Special', 'SBCE AI & DS', 'Python Turtle', 'Solar Geometry', 'Marigold Glow'],
    createdAt: '2026-08-22T09:15:00Z',
    likes: 198,
    views: 940,
    judgeRemarks: 'Remarkable warmth in color gradient selection and crisp rotational symmetry.',
    code: `# Surya Mandala Pookalam in Python Turtle
# Author: Gautham Krishna (AI & Data Science, SBCE)

import turtle
import math

screen = turtle.Screen()
screen.bgcolor("#0f172a")
t = turtle.Turtle()
t.speed(0)
t.hideturtle()

colors = ["#f59e0b", "#ea580c", "#dc2626", "#fbbf24", "#fef08a"]

def draw_petal(radius, angle):
    t.circle(radius, angle)
    t.left(180 - angle)
    t.circle(radius, angle)
    t.left(180 - angle)

def draw_surya_mandala():
    # Outer ring petals
    for ring_idx, color in enumerate(colors):
        t.color(color)
        t.fillcolor(color)
        petals = 24 - (ring_idx * 2)
        step = 360 / petals
        rad = 180 - (ring_idx * 25)
        
        for i in range(petals):
            t.penup()
            t.goto(0, 0)
            t.setheading(i * step)
            t.pendown()
            t.begin_fill()
            draw_petal(rad, 60)
            t.end_fill()
            
    # Solar Rays at center
    t.color("#ffffff", "#f59e0b")
    for ray in range(24):
        t.penup()
        t.goto(0, 0)
        t.setheading(ray * 15)
        t.forward(40)
        t.pendown()
        t.begin_fill()
        t.forward(50)
        t.right(150)
        t.forward(50)
        t.end_fill()

draw_surya_mandala()
turtle.done()`
  },
  {
    id: 'pookalam-04',
    title: 'Kasavu Kolam - Pure SVG Vector Geometry',
    creator: {
      name: 'Nandana V.',
      rollNumber: 'SBCE-ME23B077',
      department: 'Dept of Mechanical & Robotics Engineering, SBCE',
      college: 'Sree Buddha College of Engineering (SBCE)',
      githubOrSocial: 'github.com/nandana-sbce'
    },
    year: '2026',
    position: '3rd',
    description: '3rd Place Winner! Pure SVG mathematical vector markup created with recursive SVG <use> tags, geometric circle intersections, and golden Kasavu border motifs inspired by traditional brass Nilavilakku.',
    language: 'svg',
    codeComplexity: 4,
    complexityBreakdown: {
      mathAndTrig: 4,
      recursionAndLoops: 3,
      colorTheoryAndLayers: 4,
      algorithmicEfficiency: 5,
      notes: 'Clean SVG path definitions and declarative rotation transforms with lightweight vector footprint.'
    },
    renderType: 'canvas_procedural',
    proceduralParams: {
      petalCount: 12,
      rings: 5,
      colorPalette: ['#fbbf24', '#b45309', '#059669', '#be123c', '#ffffff'],
      symmetry: 12,
      centralMotif: 'geometric_mandala',
      rotationSpeed: 0.2,
      innerGlow: true
    },
    tags: ['3rd Place', 'Pure SVG', 'SBCE Mechanical CAD', 'Kasavu Gold', 'Nilavilakku'],
    createdAt: '2026-08-22T16:00:00Z',
    likes: 165,
    views: 820,
    judgeRemarks: 'Precision CAD-like geometric accuracy and traditional gold-white Kasavu aesthetics.',
    code: `<!-- Kasavu Kolam Pure SVG Definition -->
<!-- Author: Nandana V. (SBCE Mech Dept) -->
<svg viewBox="-200 -200 400 400" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Base Petal Path with Bezier Curvature -->
    <path id="petal" d="M 0,0 C 25,-40 20,-120 0,-150 C -20,-120 -25,-40 0,0 Z" 
          stroke="#000000" stroke-width="1.5" />
    <linearGradient id="kasavuGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#854d0e" />
    </linearGradient>
  </defs>

  <!-- Outer Traditional Base -->
  <circle r="190" fill="#0f172a" stroke="#eab308" stroke-width="4"/>
  <circle r="182" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="6,4"/>

  <!-- Layer 1: 12 Kasavu Gold Petals -->
  <g fill="url(#kasavuGold)">
    <use href="#petal" transform="rotate(0)" />
    <use href="#petal" transform="rotate(30)" />
    <use href="#petal" transform="rotate(60)" />
    <use href="#petal" transform="rotate(90)" />
    <use href="#petal" transform="rotate(120)" />
    <use href="#petal" transform="rotate(150)" />
    <use href="#petal" transform="rotate(180)" />
    <use href="#petal" transform="rotate(210)" />
    <use href="#petal" transform="rotate(240)" />
    <use href="#petal" transform="rotate(270)" />
    <use href="#petal" transform="rotate(300)" />
    <use href="#petal" transform="rotate(330)" />
  </g>

  <!-- Layer 2: Emerald Green Inset Petals -->
  <g fill="#059669" transform="scale(0.72) rotate(15)">
    <use href="#petal" transform="rotate(0)" />
    <use href="#petal" transform="rotate(30)" />
    <use href="#petal" transform="rotate(60)" />
    <use href="#petal" transform="rotate(90)" />
    <use href="#petal" transform="rotate(120)" />
    <use href="#petal" transform="rotate(150)" />
    <use href="#petal" transform="rotate(180)" />
    <use href="#petal" transform="rotate(210)" />
    <use href="#petal" transform="rotate(240)" />
    <use href="#petal" transform="rotate(270)" />
    <use href="#petal" transform="rotate(300)" />
    <use href="#petal" transform="rotate(330)" />
  </g>

  <!-- Core Diya Flame -->
  <circle r="22" fill="#ffffff" filter="drop-shadow(0px 0px 8px #facc15)"/>
  <circle r="12" fill="#e11d48"/>
</svg>`
  },
  {
    id: 'pookalam-05',
    title: 'Neon Kathakali - CSS Trigonometric Animation',
    creator: {
      name: 'Abhiram J.',
      rollNumber: 'SBCE-IT24B055',
      department: 'Dept of Information Technology, SBCE',
      college: 'Sree Buddha College of Engineering (SBCE)',
      githubOrSocial: 'github.com/abhiram-sbce'
    },
    year: '2026',
    position: 'none',
    description: 'An SBCE cyber-Kerala experiment using modern CSS trigonometric functions (sin(), cos(), tan()) and keyframe rotations to produce continuous optical floral waves.',
    language: 'css',
    codeComplexity: 3,
    complexityBreakdown: {
      mathAndTrig: 3,
      recursionAndLoops: 3,
      colorTheoryAndLayers: 4,
      algorithmicEfficiency: 4,
      notes: 'Creative utilization of CSS variables (--angle, --radius) with modern browser CSS math functions.'
    },
    renderType: 'canvas_procedural',
    proceduralParams: {
      petalCount: 18,
      rings: 4,
      colorPalette: ['#ec4899', '#8b5cf6', '#06b6d4', '#10b981', '#fbbf24'],
      symmetry: 18,
      centralMotif: 'lotus',
      rotationSpeed: 0.3,
      innerGlow: true
    },
    tags: ['CSS Math', 'SBCE IT', 'Modern CSS', 'Neon Kerala'],
    createdAt: '2026-08-23T11:00:00Z',
    likes: 142,
    views: 610,
    judgeRemarks: 'Great exploration of pure web platform CSS trigonometric styling.',
    code: `/* Neon Kathakali - Modern CSS Trigonometry */
/* Author: Abhiram J. (Dept. of IT, SBCE) */

.pookalam-container {
  --radius: 160px;
  --petals: 18;
  width: calc(var(--radius) * 2);
  height: calc(var(--radius) * 2);
  position: relative;
  border-radius: 50%;
  background: radial-gradient(circle, #18181b 0%, #09090b 100%);
  border: 4px solid #facc15;
  box-shadow: 0 0 30px rgba(236, 72, 153, 0.4);
}

.petal-ring {
  position: absolute;
  inset: 0;
  animation: rotateClockwise 20s linear infinite;
}

.petal-node {
  --i: 1; /* 1 through 18 */
  --angle: calc(var(--i) * (360deg / var(--petals)));
  position: absolute;
  top: 50%;
  left: 50%;
  width: 32px;
  height: 90px;
  background: linear-gradient(to top, #ec4899, #8b5cf6, #06b6d4);
  clip-path: polygon(50% 0%, 100% 70%, 50% 100%, 0% 70%);
  transform: translate(-50%, -50%) rotate(var(--angle)) translateY(calc(var(--radius) * -0.55));
  transform-origin: center bottom;
  box-shadow: 0 0 10px rgba(6, 182, 212, 0.6);
}

@keyframes rotateClockwise {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`
  }
];
