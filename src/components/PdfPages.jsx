import { useEffect, useRef, useState } from 'react';

/** Renders every PDF page onto canvases (pdf.js) so it works on phones too. Lazy-loaded. */
export default function PdfPages({ url, onError }) {
  const hostRef = useRef(null);
  const [state, setState] = useState('loading'); // loading | ready | error

  useEffect(() => {
    let cancelled = false;
    let doc = null;
    const host = hostRef.current;

    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist/legacy/build/pdf.min.mjs');
        const worker = (await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')).default;
        pdfjs.GlobalWorkerOptions.workerSrc = worker;

        doc = await pdfjs.getDocument(url).promise;
        if (cancelled) return;

        const cssWidth = Math.max(host.clientWidth, 280);
        const dpr = Math.min(window.devicePixelRatio || 1, 3);
        host.replaceChildren();

        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          if (cancelled) return;
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (cssWidth / base.width) * dpr });

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          Object.assign(canvas.style, {
            width: '100%', height: 'auto', display: 'block',
            background: '#fff', borderRadius: '10px', marginBottom: '12px',
          });
          canvas.setAttribute('role', 'img');
          canvas.setAttribute('aria-label', `Resume page ${n} of ${doc.numPages}`);
          host.appendChild(canvas);

          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
          if (n === 1) setState('ready');
        }
      } catch (err) {
        if (!cancelled) {
          console.error('PDF render failed', err);
          setState('error');
          onError?.(err);
        }
      }
    })();

    return () => {
      cancelled = true;
      doc?.destroy();
    };
  }, [url, onError]);

  return (
    <div>
      {state === 'loading' && <p className="py-10 text-center text-sm text-mist" role="status">Loading resume…</p>}
      {state === 'error' && (
        <p className="py-10 text-center text-sm text-mist" role="alert">
          Couldn’t preview the PDF here. Use the button below to open it.
        </p>
      )}
      <div ref={hostRef} />
    </div>
  );
}