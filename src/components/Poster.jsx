import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Generated "key art" for thumbnails — layered gradients, light falloff and a motif.
 * No stock imagery: every card is art-directed from its palette.
 */
export function PosterBackdrop({ palette, children, className = '' }) {
    return (_jsxs("div", { className: `absolute inset-0 overflow-hidden ${className}`, style: {
            background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
        }, children: [_jsx("div", { "aria-hidden": true, className: "absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl", style: { background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` } }), _jsx("div", { "aria-hidden": true, className: "absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" }), children, _jsx("div", { "aria-hidden": true, className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" })] }));
}
/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }) {
    const a = project.palette.accent;
    return (_jsx(PosterBackdrop, { palette: project.palette, className: className, children: _jsxs("svg", { viewBox: "0 0 400 300", preserveAspectRatio: "xMidYMid slice", className: "absolute inset-0 h-full w-full", "aria-hidden": true, children: [_jsx("defs", { children: _jsxs("radialGradient", { id: `g-${project.id}`, cx: "50%", cy: "50%", r: "50%", children: [_jsx("stop", { offset: "0%", stopColor: a, stopOpacity: "0.55" }), _jsx("stop", { offset: "100%", stopColor: a, stopOpacity: "0" })] }) }), _jsx("circle", { cx: "290", cy: "120", r: "130", fill: `url(#g-${project.id})` }), project.motif === 'shield' && (_jsxs("g", { transform: "translate(232 40)", fill: "none", stroke: a, strokeOpacity: "0.85", children: [_jsx("path", { d: "M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z", strokeWidth: "2" }), _jsx("path", { d: "M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z", strokeWidth: "1", strokeOpacity: "0.4" }), [0, 1, 2, 3, 4].map((i) => (_jsx("line", { x1: "30", x2: i % 2 ? 72 : 86, y1: 56 + i * 14, y2: 56 + i * 14, strokeWidth: "3", strokeLinecap: "round", strokeOpacity: 0.35 + i * 0.1 }, i))), _jsx("path", { d: "M40 124 l12 12 l26 -28", strokeWidth: "4", strokeLinecap: "round", strokeLinejoin: "round" })] })), project.motif === 'flow' && (_jsxs("g", { fill: "none", stroke: a, children: [_jsx("rect", { x: "200", y: "56", width: "150", height: "94", rx: "12", strokeWidth: "2", strokeOpacity: "0.85" }), _jsx("rect", { x: "214", y: "72", width: "28", height: "20", rx: "4", strokeOpacity: "0.7" }), _jsx("line", { x1: "214", x2: "330", y1: "124", y2: "124", strokeWidth: "3", strokeOpacity: "0.4", strokeDasharray: "18 8" }), _jsxs("g", { transform: "translate(176 196)", fontFamily: "Inter", fontSize: "10", fill: a, stroke: "none", letterSpacing: "2", children: [_jsx("circle", { cx: "16", cy: "16", r: "16", fill: "none", stroke: a, strokeWidth: "2" }), _jsx("path", { d: "M34 16 h46", stroke: a, strokeWidth: "2" }), _jsx("circle", { cx: "96", cy: "16", r: "16", fill: "none", stroke: a, strokeWidth: "2", strokeOpacity: "0.8" }), _jsx("path", { d: "M112 8 l38 -22 M112 24 l38 22", stroke: a, strokeWidth: "2", strokeOpacity: "0.6" }), _jsx("circle", { cx: "166", cy: "-18", r: "10", fill: a, fillOpacity: "0.8" }), _jsx("circle", { cx: "166", cy: "50", r: "10", fill: "none", stroke: a, strokeWidth: "2", strokeOpacity: "0.5" })] })] })), project.motif === 'tenants' && (_jsxs("g", { fill: "none", stroke: a, children: [[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (_jsx("rect", { x: 196 + c * 44, y: 50 + r * 44, width: "34", height: "34", rx: "7", strokeWidth: "1.6", strokeOpacity: 0.25 + ((r + c) % 3) * 0.25, fill: (r + c) % 4 === 0 ? a : 'none', fillOpacity: "0.25" }, `${r}-${c}`)))), _jsx("path", { d: "M188 200 h190", strokeWidth: "2", strokeOpacity: "0.7" }), _jsx("path", { d: "M188 214 h190", strokeWidth: "1", strokeOpacity: "0.35" }), _jsx("path", { d: "M188 228 h190", strokeWidth: "1", strokeOpacity: "0.2" })] }))] }) }));
}
/** Brand monogram used in the nav, hero and footer. */
export function SeriesMark({ className = '' }) {
  return (
    <span
      className={`inline-flex items-baseline font-display text-[1.45em] leading-none tracking-[0.08em] text-bone ${className}`}
      aria-label="KY"
    >
      <span className="text-crimson">K</span>
      <span>Y</span>
    </span>
  );
}