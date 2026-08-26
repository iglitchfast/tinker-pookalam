import React, { useMemo } from 'react';

interface LiveJsPookalamRendererProps {
  code: string;
  width?: number;
  height?: number;
}

// Runs the submitter's own JS. sandbox="allow-scripts" WITHOUT
// "allow-same-origin" is the important part: it makes the iframe an opaque,
// isolated origin. Scripts inside CAN run and draw to their own canvas, but
// CANNOT read this site's cookies, localStorage, admin session, or DOM, and
// cannot navigate the parent page. Never add allow-same-origin to this —
// doing so would let submitted code act as if it were your own site.
export const LiveJsPookalamRenderer: React.FC<LiveJsPookalamRendererProps> = ({
  code,
  width = 220,
  height = 220
}) => {
  const srcDoc = useMemo(() => {
    const safeCode = code || '';
    return `<!DOCTYPE html>
<html>
<head><style>html,body{margin:0;padding:0;background:#121214;overflow:hidden;}
#err{color:#ff8080;font-family:monospace;font-size:10px;padding:6px;}</style></head>
<body>
<canvas id="c" width="${width}" height="${height}"></canvas>
<script>
(function () {
  try {
    var canvas = document.getElementById('c');
    var ctx = canvas.getContext('2d');
    ${safeCode}
    if (typeof draw === 'function') {
      draw(ctx, ${width}, ${height});
    } else {
      throw new Error('No draw(ctx, w, h) function found.');
    }
  } catch (err) {
    document.body.innerHTML = '<div id="err">Render error: ' +
      (err && err.message ? err.message : String(err)) + '</div>';
  }
})();
</script>
</body>
</html>`;
  }, [code, width, height]);

  return (
    <iframe
      title="live-js-pookalam"
      srcDoc={srcDoc}
      sandbox="allow-scripts"
      style={{ width, height, border: 'none', background: '#121214' }}
    />
  );
};