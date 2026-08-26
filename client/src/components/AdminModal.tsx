import React, { useState } from 'react';
import { PookalamEntry, AwardPosition, CodeLanguage, ProceduralParams, RenderType } from '../types';
import { loginAdmin, logoutAdmin, changeAdminPasscode } from '../utils/storage';
import { fileToCompressedDataUrl } from '../utils/imageUpload';
import { ComplexityBadge } from './ComplexityBadge';
import { 
  X, 
  KeyRound, 
  Plus, 
  Trophy, 
  Edit3, 
  Trash2, 
  Sparkles, 
  Crown, 
  Check, 
  RotateCcw, 
  Download, 
  Upload,
  Lock,
  Unlock,
  Terminal,
  Layers,
  Sliders,
  Award,
  FileSpreadsheet,
  AlertTriangle
} from 'lucide-react';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  pookalams: PookalamEntry[];
  isAdmin: boolean;
  setIsAdmin: (isAuth: boolean) => void;
  onSavePookalam: (pookalam: PookalamEntry) => void;
  onDeletePookalam: (id: string) => void;
  onDesignatePosition: (id: string, position: AwardPosition) => void;
  onResetDefaults: () => void;
  editingPookalam?: PookalamEntry | null;
  setEditingPookalam?: (pookalam: PookalamEntry | null) => void;
}

// ---------- CSV bulk-import helpers ----------

// Small state-machine CSV parser. Handles quoted fields, commas and
// newlines inside quotes, and doubled "" as an escaped quote — a plain
// split(',')/split('\n') breaks the moment a pasted code sample contains
// a comma or a line break inside a quoted cell.
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  const src = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  // last field/row (files don't always end with a trailing newline)
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter(r => r.some(cell => cell.trim().length > 0));
}

function normalizeHeader(h: string): string {
  return h.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

const VALID_RENDER_TYPES: RenderType[] = ['canvas_procedural', 'javascript_live', 'svg_markup', 'custom_image'];
const VALID_LANGUAGES: CodeLanguage[] = ['javascript', 'python', 'svg', 'css', 'p5'];
const VALID_POSITIONS: AwardPosition[] = ['1st', '2nd', '3rd', 'jury_special', 'none'];

interface CsvImportResult {
  entries: PookalamEntry[];
  errors: string[];
}

// Maps parsed CSV rows into PookalamEntry objects. Expected header names
// (case/space/underscore insensitive): title, creatorname, rollnumber,
// department, college, language, rendertype, code, svgmarkup, imageurl,
// codecomplexity, description, judgeremarks, position
function mapCsvToEntries(rows: string[][]): CsvImportResult {
  const errors: string[] = [];
  if (rows.length < 2) {
    return { entries: [], errors: ['CSV needs a header row plus at least one data row.'] };
  }
  const headers = rows[0].map(normalizeHeader);
  const col = (name: string) => headers.indexOf(normalizeHeader(name));

  const idxTitle = col('title');
  const idxCreator = col('creatorname');
  const idxRoll = col('rollnumber');
  const idxDept = col('department');
  const idxCollege = col('college');
  const idxLanguage = col('language');
  const idxRenderType = col('rendertype');
  const idxCode = col('code');
  const idxSvg = col('svgmarkup');
  const idxImage = col('imageurl');
  const idxComplexity = col('codecomplexity');
  const idxDescription = col('description');
  const idxRemarks = col('judgeremarks');
  const idxPosition = col('position');

  if (idxTitle === -1 || idxCreator === -1 || idxCode === -1) {
    errors.push('CSV must at least have "title", "creatorName", and "code" columns.');
    return { entries: [], errors };
  }

  const entries: PookalamEntry[] = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const get = (idx: number) => (idx >= 0 && idx < row.length ? row[idx].trim() : '');

    const title = get(idxTitle);
    const code = get(idxCode);
    if (!title || !code) {
      errors.push(`Row ${r + 1}: missing title or code — skipped.`);
      continue;
    }

    let language = get(idxLanguage).toLowerCase().trim();
    if (!language) language = 'javascript';

    let renderType = get(idxRenderType).toLowerCase() as RenderType;
    if (!VALID_RENDER_TYPES.includes(renderType)) {
      // Only JS actually executes, and only SVG is "displayed as-is" —
      // everything else needs a manually-uploaded image, no exceptions.
      if (language === 'javascript') renderType = 'javascript_live';
      else if (language === 'svg') renderType = 'svg_markup';
      else renderType = 'custom_image';
    }

    let position = get(idxPosition).toLowerCase() as AwardPosition;
    if (!VALID_POSITIONS.includes(position)) position = 'none';

    let complexity = parseInt(get(idxComplexity), 10);
    if (isNaN(complexity) || complexity < 1 || complexity > 5) {
      complexity = 3; // flat default — no heuristic guessing anymore
    }

    const analysis = analyzeCodeComplexity(code, language);

    entries.push({
      id: `pookalam-${Date.now()}-${r}`,
      title,
      creator: {
        name: get(idxCreator) || 'Anonymous Participant',
        rollNumber: get(idxRoll) || undefined,
        department: get(idxDept) || 'Engineering & Tech',
        college: get(idxCollege) || 'College Campus'
      },
      year: '2027',
      position,
      description: get(idxDescription) || `Procedural Pookalam coded in ${language.toUpperCase()}.`,
      code,
      language,
      codeComplexity: complexity,
      complexityBreakdown: {
        mathAndTrig: Math.min(5, complexity),
        recursionAndLoops: Math.min(5, complexity),
        colorTheoryAndLayers: Math.min(5, complexity),
        algorithmicEfficiency: Math.min(5, complexity),
        notes: analysis.breakdown.notes
      },
      renderType,
      svgMarkup: renderType === 'svg_markup' ? (get(idxSvg) || code) : undefined,
      imageUrl: renderType === 'custom_image' ? get(idxImage) : undefined,
      proceduralParams: renderType === 'canvas_procedural' ? {
        petalCount: 16,
        rings: 6,
        colorPalette: ['#f59e0b', '#ef4444', '#10b981', '#6366f1', '#ec4899', '#fbbf24'],
        symmetry: 16,
        centralMotif: 'lotus',
        rotationSpeed: 0.2,
        innerGlow: true
      } : undefined,
      tags: [language.toUpperCase(), `${complexity}★ Complexity`, position !== 'none' ? `${position.toUpperCase()} Place` : 'Showcase'],
      createdAt: new Date().toISOString(),
      likes: 0,
      views: 0,
      judgeRemarks: get(idxRemarks) || undefined
    });
  }

  return { entries, errors };
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  pookalams,
  isAdmin,
  setIsAdmin,
  onSavePookalam,
  onDeletePookalam,
  onDesignatePosition,
  onResetDefaults,
  editingPookalam,
  setEditingPookalam
}) => {
  if (!isOpen) return null;

  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);
  const [activeTab, setActiveTab] = useState<'manage' | 'editor' | 'settings'>(editingPookalam ? 'editor' : 'manage');

  // Form states for creating / editing pookalam
  const [title, setTitle] = useState(editingPookalam?.title || '');
  const [creatorName, setCreatorName] = useState(editingPookalam?.creator.name || '');
  const [rollNumber, setRollNumber] = useState(editingPookalam?.creator.rollNumber || '');
  const [department, setDepartment] = useState(editingPookalam?.creator.department || 'Dept of Computer Science');
  const [college, setCollege] = useState(editingPookalam?.creator.college || 'College of Engineering');
  const [description, setDescription] = useState(editingPookalam?.description || '');
  const [code, setCode] = useState(editingPookalam?.code || `// Procedural Pookalam\nfunction draw(ctx, w, h) {\n  const cx = w/2, cy = h/2, r = Math.min(w, h)*0.4;\n  for(let i=0; i<16; i++) {\n    ctx.save();\n    ctx.translate(cx, cy);\n    ctx.rotate((i * Math.PI * 2) / 16);\n    ctx.beginPath();\n    ctx.arc(0, r*0.5, r*0.2, 0, Math.PI*2);\n    ctx.fillStyle = '#f59e0b';\n    ctx.fill();\n    ctx.restore();\n  }\n}`);
  const [language, setLanguage] = useState<CodeLanguage>(editingPookalam?.language || 'javascript');
  const [renderType, setRenderType] = useState<RenderType>(editingPookalam?.renderType || 'canvas_procedural');
  const [svgMarkup, setSvgMarkup] = useState(editingPookalam?.svgMarkup || '');
  const [imageUrl, setImageUrl] = useState(editingPookalam?.imageUrl || '');
  const [position, setPosition] = useState<AwardPosition>(editingPookalam?.position || 'none');
  const [codeComplexity, setCodeComplexity] = useState<number>(editingPookalam?.codeComplexity || 4);
  const [judgeRemarks, setJudgeRemarks] = useState(editingPookalam?.judgeRemarks || '');
  
  // Procedural parameters state
  const [petalCount, setPetalCount] = useState<number>(editingPookalam?.proceduralParams?.petalCount || 16);
  const [rings, setRings] = useState<number>(editingPookalam?.proceduralParams?.rings || 6);
  const [centralMotif, setCentralMotif] = useState<ProceduralParams['centralMotif']>(editingPookalam?.proceduralParams?.centralMotif || 'lotus');
  const [rotationSpeed, setRotationSpeed] = useState<number>(editingPookalam?.proceduralParams?.rotationSpeed || 0.2);

  // New passcode field in settings
  const [currentCodeInput, setCurrentCodeInput] = useState('');
  const [newCodeInput, setNewCodeInput] = useState('');
  const [codeChangedSuccess, setCodeChangedSuccess] = useState(false);
  const [passcodeChangeError, setPasscodeChangeError] = useState('');

  // CSV bulk import state
  const [csvFileName, setCsvFileName] = useState('');
  const [csvRawText, setCsvRawText] = useState('');
  const [csvPreview, setCsvPreview] = useState<PookalamEntry[]>([]);
  const [csvErrors, setCsvErrors] = useState<string[]>([]);
  const [csvImportedCount, setCsvImportedCount] = useState<number | null>(null);


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await loginAdmin(passcode.trim());
    if (result.ok) {
      sounds.playCelebrationChime();
      setIsAdmin(true);
      setPasscodeError(false);
    } else {
      sounds.playClick();
      setPasscodeError(true);
    }
  };

  const handleLogout = async () => {
    sounds.playClick();
    setIsAdmin(false);
    await logoutAdmin();
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playCelebrationChime();

    const updatedEntry: PookalamEntry = {
      id: editingPookalam?.id || `pookalam-${Date.now()}`,
      title: title || 'Untitled Code Pookalam',
      creator: {
        name: creatorName || 'Anonymous Participant',
        rollNumber: rollNumber || 'GEN-2027',
        department: department || 'Engineering & Tech',
        college: college || 'College Campus'
      },
      year: '2027',
      position,
      description: description || `Procedural Pookalam coded in ${language.toUpperCase()}.`,
      code,
      language,
      codeComplexity,
      complexityBreakdown: {
        mathAndTrig: Math.min(5, codeComplexity),
        recursionAndLoops: Math.min(5, codeComplexity),
        colorTheoryAndLayers: Math.min(5, codeComplexity),
        algorithmicEfficiency: Math.min(5, codeComplexity),
        notes: 'Manually rated by admin.'
      },
      renderType,
      svgMarkup: renderType === 'svg_markup' ? svgMarkup : undefined,
      imageUrl: renderType === 'custom_image' ? imageUrl : undefined,
      proceduralParams: renderType === 'canvas_procedural' ? {
        petalCount,
        rings,
        colorPalette: editingPookalam?.proceduralParams?.colorPalette || ['#f59e0b', '#ef4444', '#10b981', '#6366f1', '#ec4899', '#fbbf24'],
        symmetry: petalCount,
        centralMotif,
        rotationSpeed,
        innerGlow: true
      } : undefined,
      tags: [language.toUpperCase(), `${codeComplexity}★ Complexity`, position !== 'none' ? `${position.toUpperCase()} Place` : 'Showcase'],
      createdAt: editingPookalam?.createdAt || new Date().toISOString(),
      likes: editingPookalam?.likes || 1,
      views: editingPookalam?.views || 1,
      judgeRemarks
    };

    onSavePookalam(updatedEntry);

    if (position === '1st' || position === '2nd') {
      confetti({
        particleCount: 80,
        spread: 80,
        colors: ['#b8ff00', '#ff70a6', '#facc15']
      });
    }

    if (setEditingPookalam) setEditingPookalam(null);
    setActiveTab('manage');
  };

  const handleStartEdit = (entry: PookalamEntry) => {
    sounds.playClick();
    if (setEditingPookalam) setEditingPookalam(entry);
    setTitle(entry.title);
    setCreatorName(entry.creator.name);
    setRollNumber(entry.creator.rollNumber || '');
    setDepartment(entry.creator.department);
    setCollege(entry.creator.college);
    setDescription(entry.description);
    setCode(entry.code);
    setLanguage(entry.language);
    setRenderType(entry.renderType || 'canvas_procedural');
    setSvgMarkup(entry.svgMarkup || '');
    setImageUrl(entry.imageUrl || '');
    setPosition(entry.position);
    setCodeComplexity(entry.codeComplexity);
    setJudgeRemarks(entry.judgeRemarks || '');
    if (entry.proceduralParams) {
      setPetalCount(entry.proceduralParams.petalCount);
      setRings(entry.proceduralParams.rings);
      setCentralMotif(entry.proceduralParams.centralMotif);
      setRotationSpeed(entry.proceduralParams.rotationSpeed || 0.2);
    }
    setActiveTab('editor');
  };

  const handleStartNew = () => {
    sounds.playClick();
    if (setEditingPookalam) setEditingPookalam(null);
    setTitle('');
    setCreatorName('');
    setRollNumber('');
    setDepartment('Dept of Computer Science & Engineering, SBCE');
    setDescription('');
    setRenderType('canvas_procedural');
    setSvgMarkup('');
    setImageUrl('');
    setPosition('none');
    setCodeComplexity(4);
    setJudgeRemarks('');
    setActiveTab('editor');
  };

  const handleChangePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentCodeInput.trim().length === 0) {
      setPasscodeChangeError('Enter your current passcode too.');
      return;
    }
    if (newCodeInput.trim().length < 4) {
      setPasscodeChangeError('New passcode needs to be at least 4 characters.');
      return;
    }
    const result = await changeAdminPasscode(currentCodeInput.trim(), newCodeInput.trim());
    if (result.ok) {
      setPasscodeChangeError('');
      setCodeChangedSuccess(true);
      setTimeout(() => setCodeChangedSuccess(false), 3000);
      setCurrentCodeInput('');
      setNewCodeInput('');
    } else {
      setPasscodeChangeError(result.error || 'Could not change passcode.');
    }
  };

  // ---------- CSV bulk import handlers ----------

  const handleCsvFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvFileName(file.name);
    setCsvImportedCount(null);
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      setCsvRawText(text);
      const rows = parseCsv(text);
      const result = mapCsvToEntries(rows);
      setCsvPreview(result.entries);
      setCsvErrors(result.errors);
    };
    reader.readAsText(file);
  };

  const handleCsvTextChange = (text: string) => {
    setCsvRawText(text);
    setCsvImportedCount(null);
    if (!text.trim()) {
      setCsvPreview([]);
      setCsvErrors([]);
      return;
    }
    const rows = parseCsv(text);
    const result = mapCsvToEntries(rows);
    setCsvPreview(result.entries);
    setCsvErrors(result.errors);
  };

  const handleConfirmCsvImport = () => {
    sounds.playCelebrationChime();
    csvPreview.forEach(entry => onSavePookalam(entry));
    setCsvImportedCount(csvPreview.length);
    confetti({
      particleCount: 100,
      spread: 90,
      colors: ['#b8ff00', '#ff70a6', '#facc15', '#FFD600']
    });
    setCsvPreview([]);
    setCsvRawText('');
    setCsvFileName('');
  };

  const handleDownloadCsvTemplate = () => {
    const header = 'title,creatorName,rollNumber,department,college,language,renderType,code,svgMarkup,imageUrl,codeComplexity,description,judgeRemarks,position';
    const example = '"Sahasradala","Devika Menon","CS23B042","Dept of CSE","SBCE","javascript","javascript_live","function draw(ctx,w,h){ /* ... */ }","","",4,"1000-petal trig pattern","Great use of polar coords","none"';
    const csvContent = `${header}\n${example}\n`;
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pookalam_import_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border-3 border-black neo-shadow-lg rounded-xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#18181b] text-white px-4 py-3 border-b-3 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1 bg-[#b8ff00] text-black rounded font-mono-code text-xs font-bold flex items-center gap-1">
              {isAdmin ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
              ADMIN CONSOLE
            </span>
            <span className="font-syne text-sm font-bold text-stone-200">
              {isAdmin ? 'Sole Curator Control Panel' : 'Curator Authentication Required'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={handleLogout}
                className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-mono-code rounded border border-stone-600 transition-colors"
              >
                Sign Out
              </button>
            )}
            <button
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              className="p-1.5 bg-white text-black border-2 border-black rounded hover:bg-[#ff70a6] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {!isAdmin ? (
          /* Locked State - Passcode Login */
          <div className="p-6 sm:p-10 text-center bg-stone-50 max-w-lg mx-auto w-full my-6">
            <div className="w-16 h-16 bg-[#b8ff00] border-2 border-black rounded-2xl mx-auto flex items-center justify-center neo-shadow mb-4">
              <KeyRound className="w-8 h-8 text-black" />
            </div>

            <h3 className="font-syne font-extrabold text-2xl text-black">Curator Access Key</h3>
            <p className="text-xs text-stone-600 font-body mt-2 mb-6">
              You have sole permission to add, edit, or delete college pookalams and designate 1st & 2nd position awards.
            </p>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-mono-code font-bold text-stone-700 uppercase mb-1">
                  Enter Admin Passcode:
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setPasscodeError(false);
                  }}
                  placeholder="Enter passcode"
                  className={`w-full px-3.5 py-2.5 font-mono-code text-sm bg-white border-2 rounded-lg outline-none transition-all ${
                    passcodeError ? 'border-red-500 ring-2 ring-red-200' : 'border-black focus:ring-2 focus:ring-[#FFD600]'
                  }`}
                  autoFocus
                />
                {passcodeError && (
                  <p className="text-xs text-red-600 font-mono-code mt-1 font-semibold">
                    Incorrect passcode. Please verify and try again.
                  </p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#FFD600] text-black font-syne font-black text-sm uppercase rounded-lg border-2 border-black neo-shadow-sm hover:bg-yellow-400 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Authenticate Key</span>
                </button>
              </div>

              <div className="text-center pt-2">
                <span className="text-[11px] font-mono-code text-stone-500 bg-stone-200 px-2.5 py-1 rounded">
                  Authorized TinkerHub SBCE Administrators Only
                </span>
              </div>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Management Tabs */
          <div className="flex-1 overflow-y-auto flex flex-col">
            {/* Tab Navigation */}
            <div className="flex items-center justify-between border-b-2 border-black bg-[#fafaf9] px-4 py-2 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('manage');
                  }}
                  className={`px-3 py-1.5 text-xs font-bold rounded flex items-center gap-1.5 transition-colors ${
                    activeTab === 'manage'
                      ? 'bg-black text-white font-syne'
                      : 'bg-white text-stone-700 border border-stone-300 hover:border-black'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Manage Entries & Awards ({pookalams.length})
                </button>
                <button
                  onClick={handleStartNew}
                  className={`px-3 py-1.5 text-xs font-bold rounded flex items-center gap-1.5 transition-colors ${
                    activeTab === 'editor'
                      ? 'bg-[#b8ff00] text-black font-syne border-2 border-black'
                      : 'bg-white text-stone-700 border border-stone-300 hover:border-black'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  {editingPookalam ? 'Edit Pookalam' : 'Add New Pookalam'}
                </button>
                <button
                  onClick={() => {
                    sounds.playClick();
                    setActiveTab('settings');
                  }}
                  className={`px-3 py-1.5 text-xs font-bold rounded flex items-center gap-1.5 transition-colors ${
                    activeTab === 'settings'
                      ? 'bg-[#ff70a6] text-black font-syne border-2 border-black'
                      : 'bg-white text-stone-700 border border-stone-300 hover:border-black'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Settings & Data
                </button>
              </div>

              <span className="text-[11px] font-mono-code text-stone-500">
                Logged in as Sole Admin
              </span>
            </div>

            {/* Tab 1: Manage & Quick Designate Positions */}
            {activeTab === 'manage' && (
              <div className="p-4 sm:p-6 space-y-4 bg-white">
                <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b-2 border-black">
                  <div>
                    <h4 className="font-syne font-black text-base text-black uppercase">
                      Curated Submissions &amp; Position Awards
                    </h4>
                    <p className="text-xs text-stone-600 font-body">
                      Only pookalams you approve appear to viewers. Designate 01 and 02 positions below.
                    </p>
                  </div>
                  <button
                    onClick={handleStartNew}
                    className="px-3.5 py-2 bg-[#FFD600] text-black font-syne font-black text-xs uppercase border-2 border-black neo-shadow-sm rounded-xs hover:bg-yellow-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Submission
                  </button>
                </div>

                <div className="space-y-3">
                  {pookalams.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border-3 border-black p-3.5 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 neo-shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-sm flex items-center justify-center font-mono-code font-black text-xs shrink-0 border-2 border-black ${
                          item.position === '1st' 
                            ? 'bg-[#FFD600] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' 
                            : item.position === '2nd'
                            ? 'bg-stone-200 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                            : item.position === '3rd'
                            ? 'bg-[#fb923c] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                            : 'bg-black text-white'
                        }`}>
                          {item.position === '1st' ? '01 WIN' : item.position === '2nd' ? '02 RUN' : item.position === '3rd' ? '03 POS' : 'MATH'}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h5 className="font-syne font-black text-sm text-black uppercase">{item.title}</h5>
                            <span className="text-[10px] font-mono-code font-black uppercase bg-[#FFD600] text-black px-1.5 py-0.5 border border-black rounded-xs">
                              {item.language}
                            </span>
                            <span className="text-[10px] font-mono-code font-bold uppercase bg-stone-800 text-white px-1.5 py-0.5 rounded-xs">
                              {item.renderType?.replace('_', ' ') || 'canvas'}
                            </span>
                            <ComplexityBadge score={item.codeComplexity} size="sm" />
                            {item.renderType === 'custom_image' && !item.imageUrl && (
                              <label className="text-[10px] font-mono-code font-black uppercase bg-red-600 text-white px-2 py-1 rounded-xs cursor-pointer flex items-center gap-1 hover:bg-red-700">
                                <Upload className="w-3 h-3" /> Needs Image — Click to Upload
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    try {
                                      const dataUrl = await fileToCompressedDataUrl(file);
                                      onSavePookalam({ ...item, imageUrl: dataUrl });
                                      sounds.playClick();
                                    } catch (err) {
                                      alert(err instanceof Error ? err.message : 'Could not process that image.');
                                    }
                                  }}
                                />
                              </label>
                            )}
                          </div>
                          <p className="text-xs text-stone-600 font-mono-code mt-0.5">
                            By {item.creator.name} ✦ {item.creator.department}
                          </p>
                        </div>
                      </div>

                      {/* Position Designation & Actions */}
                      <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="flex items-center gap-1 bg-stone-100 p-1.5 rounded-xs border-2 border-black">
                          <span className="text-[11px] font-mono-code font-black text-black px-1 uppercase">
                            Award:
                          </span>
                          <select
                            value={item.position}
                            onChange={(e) => {
                              const pos = e.target.value as AwardPosition;
                              if (pos === '1st' || pos === '2nd') {
                                sounds.playCelebrationChime();
                                confetti({ particleCount: 60, spread: 60, colors: ['#FFD600', '#000000', '#FFFFFF'] });
                              } else {
                                sounds.playClick();
                              }
                              onDesignatePosition(item.id, pos);
                            }}
                            className="text-xs font-black font-mono-code bg-white text-black border border-black rounded-xs px-2 py-1 outline-none cursor-pointer"
                          >
                            <option value="none">None</option>
                            <option value="1st">01 Position (1st Winner)</option>
                            <option value="2nd">02 Position (2nd Runner-Up)</option>
                            <option value="3rd">03 Position (3rd Place)</option>
                            <option value="jury_special">Jury Special Mention</option>
                          </select>
                        </div>

                        <button
                          onClick={() => handleStartEdit(item)}
                          className="p-2 bg-stone-100 hover:bg-[#FFD600] border-2 border-black rounded-xs text-black transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            sounds.playClick();
                            if (confirm(`Delete "${item.title}"?`)) {
                              onDeletePookalam(item.id);
                            }
                          }}
                          className="p-2 bg-rose-50 hover:bg-rose-100 border-2 border-rose-400 rounded-xs text-rose-600 transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Full Pookalam Editor & Complexity Scanner */}
            {activeTab === 'editor' && (
              <form onSubmit={handleSave} className="p-4 sm:p-6 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                  <h4 className="font-syne font-bold text-base text-black flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-pink-500" />
                    {editingPookalam ? `Editing: ${editingPookalam.title}` : 'Add New College Pookalam Submission'}
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Pookalam Title:
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Sahasradala - 1000 Petal Algorithm"
                      className="w-full px-3 py-2 text-xs font-body border-2 border-black rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Participant Name (Single Participant):
                    </label>
                    <input
                      type="text"
                      required
                      value={creatorName}
                      onChange={(e) => setCreatorName(e.target.value)}
                      placeholder="e.g. Devika Menon"
                      className="w-full px-3 py-2 text-xs font-body border-2 border-black rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Department / Branch:
                    </label>
                    <input
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="e.g. Dept of Computer Science"
                      className="w-full px-3 py-2 text-xs font-body border-2 border-black rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Roll Number / ID:
                    </label>
                    <input
                      type="text"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      placeholder="e.g. CS23B042"
                      className="w-full px-3 py-2 text-xs font-body border-2 border-black rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Programming Framework:
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as CodeLanguage)}
                      className="w-full px-3 py-2 text-xs font-mono-code border-2 border-black rounded bg-white"
                    >
                      <option value="javascript">JavaScript (Canvas 2D API)</option>
                      <option value="python">Python (Turtle / Math Art)</option>
                      <option value="svg">SVG Vector Markup</option>
                      <option value="css">Pure CSS Trigonometric Art</option>
                      <option value="p5">P5.js / Processing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1 flex items-center justify-between">
                      <span>Designate Award Position:</span>
                      <Crown className="w-3.5 h-3.5 text-amber-500" />
                    </label>
                    <select
                      value={position}
                      onChange={(e) => setPosition(e.target.value as AwardPosition)}
                      className="w-full px-3 py-2 text-xs font-mono-code font-bold border-2 border-black rounded bg-[#fffbeb]"
                    >
                      <option value="none">No Award (Standard Exhibition)</option>
                      <option value="1st">01 Position (1st Place Champion)</option>
                      <option value="2nd">02 Position (2nd Place Runner-Up)</option>
                      <option value="3rd">03 Position (3rd Place)</option>
                      <option value="jury_special">Jury Special Mention</option>
                    </select>
                  </div>
                </div>

                {/* Render Mode Selector — controls HOW this entry is actually displayed */}
                <div className="bg-[#eef2ff] border-2 border-black p-3.5 rounded-lg space-y-2">
                  <label className="block text-xs font-mono-code font-bold uppercase flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Render Mode (how this pookalam is actually displayed):
                  </label>
                  <select
                    value={renderType}
                    onChange={(e) => setRenderType(e.target.value as RenderType)}
                    className="w-full px-3 py-2 text-xs font-mono-code font-bold border-2 border-black rounded bg-white"
                  >
                    <option value="canvas_procedural">Canvas (Built-in Params — Petals/Rings sliders)</option>
                    <option value="javascript_live">JavaScript (Live Run — executes the pasted code, sandboxed)</option>
                    <option value="svg_markup">SVG Markup (renders pasted SVG directly)</option>
                    <option value="custom_image">Image / Screenshot (for Python, Java, Processing, etc.)</option>
                  </select>
                  <p className="text-[11px] text-stone-600 font-body">
                    {renderType === 'canvas_procedural' && 'Uses the fixed built-in flower generator, driven by the Petals/Rings/Speed/Motif sliders below. The code box is stored for display only.'}
                    {renderType === 'javascript_live' && 'The code below must define a function draw(ctx, w, h) { ... } — it will actually run in an isolated sandbox to draw the pookalam.'}
                    {renderType === 'svg_markup' && 'Paste raw SVG markup into the box below (e.g. <svg>...</svg>) — it will be rendered directly as the pookalam.'}
                    {renderType === 'custom_image' && 'For code that can\'t run in a browser (Python, Java, etc.) — paste an image path/URL of the participant\'s own screenshot below.'}
                  </p>
                </div>

                {/* Code Complexity Star Rating Slider */}
                <div className="bg-stone-50 border-2 border-black p-3.5 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-code font-bold uppercase text-stone-800">
                      Code Complexity Star Rating (1 - 5 Stars):
                    </span>
                    <ComplexityBadge score={codeComplexity} size="md" />
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="1"
                    value={codeComplexity}
                    onChange={(e) => setCodeComplexity(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <p className="text-[11px] text-stone-500 font-body">
                    Complexity accounts for trigonometric equations (sin, cos, polar coords), nested loops, fractal recursion, and floral color mapping. Auto-Analyze is a keyword heuristic — it's most reliable for JavaScript and can misjudge other languages, so double-check the score yourself for non-JS submissions.
                  </p>
                </div>

                {/* Source Code Editor — always shown, since it's stored/displayed regardless of render mode */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-mono-code font-bold uppercase">
                      Pookalam Source Code:
                    </label>
                    <span className="text-[11px] font-mono-code text-stone-500">
                      {code.split('\n').length} lines
                    </span>
                  </div>
                  <textarea
                    rows={8}
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full p-3 font-mono-code text-xs bg-[#18181b] text-lime-300 border-2 border-black rounded-lg outline-none focus:ring-2 focus:ring-lime-400"
                    placeholder="// Paste JavaScript, Python, SVG, or any other code here..."
                  />
                </div>

                {/* SVG Markup field — only relevant for svg_markup render mode */}
                {renderType === 'svg_markup' && (
                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      SVG Markup To Render:
                    </label>
                    <textarea
                      rows={6}
                      value={svgMarkup}
                      onChange={(e) => setSvgMarkup(e.target.value)}
                      placeholder="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'>...</svg>"
                      className="w-full p-3 font-mono-code text-xs bg-[#18181b] text-sky-300 border-2 border-black rounded-lg outline-none focus:ring-2 focus:ring-sky-400"
                    />
                    <p className="text-[11px] text-stone-500 font-body mt-1">
                      Leave blank to render the Source Code box above as SVG instead.
                    </p>
                  </div>
                )}

                {/* Image URL field — only relevant for custom_image render mode */}
                {renderType === 'custom_image' && (
                  <div className="space-y-2">
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Participant's Image:
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          const dataUrl = await fileToCompressedDataUrl(file);
                          setImageUrl(dataUrl);
                        } catch (err) {
                          alert(err instanceof Error ? err.message : 'Could not process that image.');
                        }
                      }}
                      className="w-full text-xs font-mono-code"
                    />
                    {imageUrl && (
                      <img src={imageUrl} alt="preview" className="w-24 h-24 object-cover border-2 border-black rounded-xs" />
                    )}
                    <p className="text-[11px] text-stone-500 font-body">
                      Or paste a path/URL directly:
                    </p>
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="/uploads/filename.png"
                      className="w-full px-3 py-2 text-xs font-mono-code border-2 border-black rounded bg-white"
                    />
                  </div>
                )}

                {/* Procedural Canvas Generator Adjustments — only relevant for canvas_procedural render mode */}
                {renderType === 'canvas_procedural' && (
                  <div className="bg-[#fafaf9] border-2 border-black p-3.5 rounded-lg space-y-2">
                    <span className="text-xs font-mono-code font-bold uppercase block text-stone-800">
                      Live Visual Canvas Parameters:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono-code">
                      <div>
                        <span className="text-stone-600 block mb-1">Petals: {petalCount}</span>
                        <input
                          type="range"
                          min="6"
                          max="32"
                          step="2"
                          value={petalCount}
                          onChange={(e) => setPetalCount(Number(e.target.value))}
                          className="w-full accent-black"
                        />
                      </div>
                      <div>
                        <span className="text-stone-600 block mb-1">Rings: {rings}</span>
                        <input
                          type="range"
                          min="2"
                          max="10"
                          step="1"
                          value={rings}
                          onChange={(e) => setRings(Number(e.target.value))}
                          className="w-full accent-black"
                        />
                      </div>
                      <div>
                        <span className="text-stone-600 block mb-1">Speed: {rotationSpeed}x</span>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={rotationSpeed}
                          onChange={(e) => setRotationSpeed(Number(e.target.value))}
                          className="w-full accent-black"
                        />
                      </div>
                      <div>
                        <span className="text-stone-600 block mb-1">Center Motif:</span>
                        <select
                          value={centralMotif}
                          onChange={(e) => setCentralMotif(e.target.value as ProceduralParams['centralMotif'])}
                          className="w-full text-xs p-1 border border-black rounded bg-white"
                        >
                          <option value="lotus">Lotus</option>
                          <option value="sun">Sun Rays</option>
                          <option value="peacock_eye">Peacock Eye</option>
                          <option value="geometric_mandala">Mandala</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Description & Judge Remarks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Algorithmic Description:
                    </label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Brief summary of algorithm, geometry, and flower symbolism..."
                      className="w-full px-3 py-2 text-xs font-body border-2 border-black rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code font-bold uppercase mb-1">
                      Judge / Mentor Remarks:
                    </label>
                    <textarea
                      rows={2}
                      value={judgeRemarks}
                      onChange={(e) => setJudgeRemarks(e.target.value)}
                      placeholder="e.g. Masterclass in mathematical geometry..."
                      className="w-full px-3 py-2 text-xs font-body border-2 border-black rounded bg-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={() => setActiveTab('manage')}
                    className="px-4 py-2 border-2 border-black bg-white rounded font-syne font-bold text-xs uppercase"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#b8ff00] text-black font-syne font-bold text-xs uppercase rounded border-2 border-black neo-shadow-sm hover:bg-lime-400 transition-colors"
                  >
                    {editingPookalam ? 'Save Changes' : 'Publish Pookalam to Showcase'}
                  </button>
                </div>
              </form>
            )}

            {/* Tab 3: Passcode Settings, CSV Bulk Import & Reset */}
            {activeTab === 'settings' && (
              <div className="p-6 space-y-6 max-w-xl mx-auto w-full">

                {/* CSV Bulk Import */}
                <div className="bg-white border-2 border-black p-4 rounded-lg neo-shadow-sm space-y-3">
                  <h4 className="font-syne font-bold text-base text-black flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                    Bulk Import Pookalams (CSV)
                  </h4>
                  <p className="text-xs text-stone-600 font-body">
                    Upload a CSV exported from your submission form. Required columns: <code>title</code>, <code>creatorName</code>, <code>code</code>. 
                    Optional: <code>rollNumber</code>, <code>department</code>, <code>college</code>, <code>language</code>, <code>renderType</code>, <code>svgMarkup</code>, <code>imageUrl</code>, <code>codeComplexity</code>, <code>description</code>, <code>judgeRemarks</code>, <code>position</code>.
                  </p>

                  <button
                    type="button"
                    onClick={handleDownloadCsvTemplate}
                    className="text-xs font-mono-code font-bold text-emerald-700 underline flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" /> Download a CSV template
                  </button>

                  <div className="flex items-center gap-2">
                    <label className="px-3 py-2 bg-stone-100 border-2 border-black rounded text-xs font-mono-code font-bold cursor-pointer hover:bg-stone-200 transition-colors flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      Choose CSV File
                      <input type="file" accept=".csv,text/csv" onChange={handleCsvFileSelect} className="hidden" />
                    </label>
                    {csvFileName && (
                      <span className="text-xs font-mono-code text-stone-600">{csvFileName}</span>
                    )}
                  </div>

                  <details className="text-xs">
                    <summary className="font-mono-code text-stone-500 cursor-pointer">Or paste CSV text directly</summary>
                    <textarea
                      rows={5}
                      value={csvRawText}
                      onChange={(e) => handleCsvTextChange(e.target.value)}
                      placeholder="title,creatorName,code&#10;My Pookalam,Devika Menon,function draw(ctx,w,h){...}"
                      className="w-full mt-2 p-2.5 font-mono-code text-xs bg-[#18181b] text-lime-300 border-2 border-black rounded outline-none"
                    />
                  </details>

                  {csvErrors.length > 0 && (
                    <div className="bg-amber-50 border-2 border-amber-400 rounded p-2.5 space-y-1">
                      {csvErrors.map((err, i) => (
                        <p key={i} className="text-xs text-amber-800 font-mono-code flex items-start gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {err}
                        </p>
                      ))}
                    </div>
                  )}

                  {csvPreview.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-mono-code font-bold text-stone-700">
                        {csvPreview.length} pookalam{csvPreview.length !== 1 ? 's' : ''} ready to import:
                      </p>
                      <div className="max-h-40 overflow-y-auto space-y-1 border-2 border-stone-200 rounded p-2">
                        {csvPreview.map((p, i) => (
                          <div key={i} className="text-[11px] font-mono-code text-stone-700 flex items-center justify-between">
                            <span className="truncate">{p.title} — {p.creator.name}</span>
                            <span className="text-stone-400 shrink-0 ml-2">{p.renderType}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleConfirmCsvImport}
                        className="w-full py-2.5 bg-emerald-500 text-white font-syne font-black text-xs uppercase rounded border-2 border-black neo-shadow-sm hover:bg-emerald-600 transition-colors"
                      >
                        Import {csvPreview.length} Pookalam{csvPreview.length !== 1 ? 's' : ''} Now
                      </button>
                    </div>
                  )}

                  {csvImportedCount !== null && (
                    <p className="text-xs text-green-700 font-mono-code font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Imported {csvImportedCount} pookalam{csvImportedCount !== 1 ? 's' : ''} successfully!
                    </p>
                  )}
                </div>

                <div className="bg-white border-2 border-black p-4 rounded-lg neo-shadow-sm space-y-3">
                  <h4 className="font-syne font-bold text-base text-black flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-pink-600" />
                    Change Admin Passcode
                  </h4>
                  <p className="text-xs text-stone-600 font-body">
                    Update the security key needed to add or edit pookalams and award designations.
                  </p>
                  <form onSubmit={handleChangePasscode} className="space-y-3">
                    <input
                      type="password"
                      value={currentCodeInput}
                      onChange={(e) => setCurrentCodeInput(e.target.value)}
                      placeholder="Current admin passcode"
                      className="w-full px-3 py-2 text-xs font-mono-code border-2 border-black rounded bg-white"
                    />
                    <input
                      type="text"
                      value={newCodeInput}
                      onChange={(e) => setNewCodeInput(e.target.value)}
                      placeholder="Enter new admin passcode (min 4 chars)"
                      className="w-full px-3 py-2 text-xs font-mono-code border-2 border-black rounded bg-white"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-black text-white font-syne font-bold text-xs uppercase rounded border border-black hover:bg-stone-800 transition-colors"
                    >
                      Update Passcode
                    </button>
                    {passcodeChangeError && (
                      <p className="text-xs text-rose-700 font-mono-code font-bold">{passcodeChangeError}</p>
                    )}
                    {codeChangedSuccess && (
                      <p className="text-xs text-green-700 font-mono-code font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Passcode updated successfully!
                      </p>
                    )}
                  </form>
                </div>

                {/* Reset & Defaults */}
                <div className="bg-rose-50 border-2 border-rose-300 p-4 rounded-lg space-y-2">
                  <h4 className="font-syne font-bold text-sm text-rose-900 flex items-center gap-1.5">
                    <RotateCcw className="w-4 h-4 text-rose-600" />
                    Reset to Factory Contest Submissions
                  </h4>
                  <p className="text-xs text-rose-700 font-body">
                    Restore the curated set of 1st, 2nd, and 3rd place Onam pookalams with authentic math code.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      if (confirm('Reset all pookalams to initial default entries?')) {
                        onResetDefaults();
                        setActiveTab('manage');
                      }
                    }}
                    className="px-3 py-1.5 bg-rose-600 text-white font-syne font-bold text-xs uppercase rounded hover:bg-rose-700 transition-colors"
                  >
                    Reset All Data
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};