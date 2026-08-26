import React from 'react';

interface ImagePookalamRendererProps {
  imageUrl: string;
  width?: number;
  height?: number;
}

// For submissions in languages that can't run in a browser (Python, Java,
// Processing, etc.) — the participant's own screenshot/render is displayed
// as-is. Same pattern as team photos: drop the file in client/public/pookalams/
// and reference it as "/pookalams/filename.png".
export const ImagePookalamRenderer: React.FC<ImagePookalamRendererProps> = ({
  imageUrl,
  width = 220,
  height = 220
}) => {
  return (
    <div
      style={{ width, height }}
      className="flex items-center justify-center bg-[#121214] rounded-sm overflow-hidden"
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt="Submitted pookalam"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <span className="text-white/40 text-xs font-mono">No image provided</span>
      )}
    </div>
  );
};