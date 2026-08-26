import React from 'react';

interface SvgPookalamRendererProps {
  svgMarkup: string;
  width?: number;
  height?: number;
}

// Rendered via <img src="data:image/svg+xml..."> rather than injecting the
// markup into the DOM. Browsers never execute <script> tags or event
// handlers inside an <img>'s SVG — so this is safe against a submission
// smuggling in JS, without needing a sanitizer library.
export const SvgPookalamRenderer: React.FC<SvgPookalamRendererProps> = ({
  svgMarkup,
  width = 220,
  height = 220
}) => {
  const safeMarkup = svgMarkup && svgMarkup.trim().length > 0
    ? svgMarkup
    : '<svg xmlns="http://www.w3.org/2000/svg"></svg>';
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(safeMarkup)}`;

  return (
    <div
      style={{ width, height }}
      className="flex items-center justify-center bg-[#121214] rounded-sm overflow-hidden"
    >
      <img
        src={dataUrl}
        alt="Submitted pookalam SVG"
        style={{ maxWidth: '100%', maxHeight: '100%' }}
      />
    </div>
  );
};