import { CodeLanguage, ComplexityBreakdown } from '../types';

export interface ComplexityAnalysisResult {
  score: number; // 1 to 5
  breakdown: ComplexityBreakdown;
  detectedFeatures: string[];
  linesOfCode: number;
}

export function analyzeCodeComplexity(code: string, language: CodeLanguage): ComplexityAnalysisResult {
  const lines = code.split('\n').filter(l => l.trim().length > 0);
  const loc = lines.length;
  const detectedFeatures: string[] = [];

  // Math & Trigonometric check
  const hasTrig = /Math\.(sin|cos|tan|atan2|sqrt|hypot|pow|PI)|import math|math\.(sin|cos|pi)/i.test(code);
  const hasPolar = /polar|theta|radius|angle|radian/i.test(code);
  const hasBezier = /bezierCurveTo|quadraticCurveTo|<path.*[CQSA]/i.test(code);
  const hasMatrix = /transform|rotate|translate|scale|matrix/i.test(code);

  let mathScore = 2;
  if (hasTrig && hasPolar && hasBezier) {
    mathScore = 5;
    detectedFeatures.push('Complex Polar Trigonometry & Curves');
  } else if (hasTrig && (hasPolar || hasBezier)) {
    mathScore = 4;
    detectedFeatures.push('Trigonometric Geometry');
  } else if (hasTrig || hasMatrix) {
    mathScore = 3;
    detectedFeatures.push('Rotational Coordinate Transforms');
  } else {
    mathScore = 2;
  }

  // Loops & Recursion
  const loopMatches = (code.match(/for\s*\(|while\s*\(|for\s+in\s+|for\s+_\s+in/g) || []).length;
  const hasNestedLoops = /for[\s\S]*?for[\s\S]*?for/i.test(code) || /for[\s\S]*?for/i.test(code);
  const hasRecursion = /function\s+([a-zA-Z0-9_]+)[\s\S]*?\1\s*\(/i.test(code) || /def\s+([a-zA-Z0-9_]+)[\s\S]*?\1\s*\(/i.test(code);

  let loopScore = 2;
  if (hasRecursion) {
    loopScore = 5;
    detectedFeatures.push('Recursive Fractal Generation');
  } else if (loopMatches >= 4 || hasNestedLoops) {
    loopScore = 4;
    detectedFeatures.push('Multi-layered Nested Iterations');
  } else if (loopMatches >= 2) {
    loopScore = 3;
    detectedFeatures.push('Layer Iteration Loops');
  } else {
    loopScore = 2;
  }

  // Color Theory & Rendering Depth
  const colorMatches = (code.match(/#([0-9a-fA-F]{3,8})|rgba?\([^)]+\)|hsl\([^)]+\)/g) || []).length;
  const hasGradients = /createRadialGradient|createLinearGradient|gradient/i.test(code);
  const hasShading = /shadowBlur|shadowColor|filter|opacity|blend/i.test(code);

  let colorScore = 2;
  if (colorMatches >= 6 || (hasGradients && hasShading)) {
    colorScore = 5;
    detectedFeatures.push('Rich Multi-tone Floral Chromatic Palette');
  } else if (colorMatches >= 4 || hasGradients) {
    colorScore = 4;
    detectedFeatures.push('Dynamic Gradient Transitions');
  } else if (colorMatches >= 2) {
    colorScore = 3;
    detectedFeatures.push('Harmonized Petal Color Map');
  } else {
    colorScore = 2;
  }

  // Algorithmic & Structural Efficiency
  let efficiencyScore = 3;
  if (loc > 80 && detectedFeatures.length >= 3) {
    efficiencyScore = 5;
  } else if (loc > 40 || detectedFeatures.length >= 2) {
    efficiencyScore = 4;
  } else {
    efficiencyScore = 3;
  }

  // Weighted overall calculation
  const rawScore = (mathScore * 0.35 + loopScore * 0.3 + colorScore * 0.2 + efficiencyScore * 0.15);
  const finalScore = Math.min(5, Math.max(1, Math.round(rawScore)));

  const notes = detectedFeatures.length > 0
    ? `Utilizes ${detectedFeatures.join(', ')} with ${loc} LOC across ${language.toUpperCase()} framework.`
    : `Clean procedural generator with ${loc} lines of code.`;

  return {
    score: finalScore,
    breakdown: {
      mathAndTrig: mathScore,
      recursionAndLoops: loopScore,
      colorTheoryAndLayers: colorScore,
      algorithmicEfficiency: efficiencyScore,
      notes
    },
    detectedFeatures,
    linesOfCode: loc
  };
}
