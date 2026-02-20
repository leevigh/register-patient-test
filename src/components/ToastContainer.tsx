import React from 'react';
import type { ToastItem, ToastType } from '../pages/RegisterPatient';

interface ToastContainerProps {
    toasts: ToastItem[];
    onRemove: (id: number) => void;
}

const icons: Record<ToastType, React.ReactElement> = {
    ok: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[18px] h-[18px] shrink-0 text-[#22c55e]">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    ),
    bad: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[18px] h-[18px] shrink-0 text-[#ef4444]">
            <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
        </svg>
    ),
    warn: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[18px] h-[18px] shrink-0 text-[#f59e0b]">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
    ),
};

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
    return (
        <div className="fixed top-5 right-5 z-[2000] flex flex-col gap-2">
            {toasts.map(t => (
                <div
                    key={t.id}
                    className="bg-[#111827] text-white px-5 py-3.5 rounded-[10px] text-sm font-medium flex items-center gap-2.5 shadow-[0_10px_15px_-3px_rgba(0,0,0,.08),0_4px_6px_-4px_rgba(0,0,0,.04)] max-w-[400px] animate-toast-in"
                    onClick={() => onRemove(t.id)}
                >
                    {icons[t.type]}
                    <span>{t.msg}</span>
                </div>
            ))}
        </div>
    );
}
