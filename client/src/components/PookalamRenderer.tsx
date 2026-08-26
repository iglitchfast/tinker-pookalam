import React from 'react';
import { PookalamEntry, ProceduralParams } from '../types';
import { ProceduralPookalamCanvas } from './ProceduralPookalamCanvas';
import { SvgPookalamRenderer } from './SvgPookalamRenderer';
import { ImagePookalamRenderer } from './ImagePookalamRenderer';
import { LiveJsPookalamRenderer } from './LiveJsPookalamRenderer';

interface PookalamRendererProps {
  pookalam: PookalamEntry;
  overrideParams?: ProceduralParams; // used by the modal's interactive slider sandbox
  width?: number;
  height?: number;
  interactive?: boolean;
}

export const PookalamRenderer: React.FC<PookalamRendererProps> = ({
  pookalam,
  overrideParams,
  width = 220,
  height = 220,
  interactive = false
}) => {
  switch (pookalam.renderType) {
    case 'svg_markup':
      return <SvgPookalamRenderer svgMarkup={pookalam.svgMarkup || ''} width={width} height={height} />;
    case 'custom_image':
      return <ImagePookalamRenderer imageUrl={pookalam.imageUrl || ''} width={width} height={height} />;
    case 'javascript_live':
      return <LiveJsPookalamRenderer code={pookalam.code} width={width} height={height} />;
    case 'canvas_procedural':
    default:
      return (
        <ProceduralPookalamCanvas
          params={overrideParams || pookalam.proceduralParams}
          width={width}
          height={height}
          interactive={interactive}
        />
      );
  }
};