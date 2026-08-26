export type AwardPosition = '1st' | '2nd' | '3rd' | 'jury_special' | 'none';

export type CodeLanguage = string;

export type RenderType = 'canvas_procedural' | 'javascript_live' | 'svg_markup' | 'custom_image';

export interface ComplexityBreakdown {
  mathAndTrig: number; // 1-5
  recursionAndLoops: number; // 1-5
  colorTheoryAndLayers: number; // 1-5
  algorithmicEfficiency: number; // 1-5
  notes: string;
}

export interface ProceduralParams {
  petalCount: number;
  rings: number;
  colorPalette: string[];
  symmetry: number;
  centralMotif: 'lotus' | 'sun' | 'geometric_mandala' | 'peacock_eye' | 'star_burst';
  rotationSpeed?: number;
  innerGlow?: boolean;
}

export interface PookalamEntry {
  id: string;
  title: string;
  creator: {
    name: string;
    rollNumber?: string;
    department: string;
    college: string;
    avatarUrl?: string;
    githubOrSocial?: string;
  };
  year: string;
  position: AwardPosition;
  description: string;
  code: string;
  language: CodeLanguage;
  codeComplexity: number; // 1 to 5 (e.g., 5 is master level)
  complexityBreakdown: ComplexityBreakdown;
  renderType: RenderType;
  imageUrl?: string;
  svgMarkup?: string;
  proceduralParams?: ProceduralParams;
  tags: string[];
  createdAt: string;
  likes: number;
  views: number;
  judgeRemarks?: string;
}

export interface AdminAuth {
  isAuthenticated: boolean;
  adminName: string;
}
