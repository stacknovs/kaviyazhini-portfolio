import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { useMedia } from '../hooks/useMedia';
import { EASE } from './fx';
import { ResumeSheet } from './ResumeViewer';
/** Full-screen PDF viewer. On phones (where inline PDFs are unreliable) it offers open/download instead. */
export default function ResumeModal({ onClose }) {
    useScrollLock(true);
    const small = useMedia('(max-width: 767px)');
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);
    return (_jsxs(motion.div, { className: "fixed inset-0 z-[140] flex flex-col bg-black/90 backdrop-blur-md", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, role: "dialog", "aria-modal": "true", "aria-label": "Resume", children: [_jsxs("div", { className: "gutter flex h-16 shrink-0 items-center justify-between gap-3 pt-[env(safe-area-inset-top)]", children: [_jsx("p", { className: "truncate font-display text-2xl tracking-wide text-bone", children: "The Full Story" }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("a", { href: profile.resumePdf, download: "Kaviyazhini_Resume.pdf", className: "rounded-md bg-bone px-4 py-2 text-xs font-bold text-ink", children: "\u2913 Download" }), _jsx("button", { type: "button", onClick: onClose, "aria-label": "Close resume", "data-cursor": "close", className: "flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20", children: "\u2715" })] })] }), _jsx(motion.div, { className: "gutter flex-1 pb-6", initial: { opacity: 0, y: 40, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 0.6, ease: EASE }, children: small ? (_jsxs("div", { "data-lenis-prevent": true, className: "h-full overflow-y-auto", children: [_jsx(ResumeSheet, {}), _jsx("a", { href: profile.resumePdf, target: "_blank", rel: "noreferrer", className: "glass mt-4 flex min-h-12 items-center justify-center rounded-md text-sm font-semibold text-bone", children: "Open original PDF \u2197" })] })) : (_jsx("iframe", { title: "Kaviyazhini resume (PDF)", src: `${profile.resumePdf}#view=FitH`, className: "h-full w-full rounded-xl bg-white" })) })] }));
}
