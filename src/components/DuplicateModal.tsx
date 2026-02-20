import type { ToastType } from '../pages/RegisterPatient';
import { btnGhost, btnSecondary } from './ui';

interface Props {
    show: boolean;
    firstName: string;
    lastName: string;
    onClose: () => void;
    onOverride: () => void;
    onToast: (msg: string, type?: ToastType) => void;
}

export default function DuplicateModal({ show, firstName, lastName, onClose, onOverride, onToast }: Props) {
    if (!show) return null;

    const initials = (firstName[0] || '') + (lastName[0] || '');

    return (
        <div
            className="fixed inset-0 bg-black/40 z-[1000] flex items-center justify-center backdrop-blur-[4px] transition-opacity duration-[250ms]"
            onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="bg-white rounded-[20px] shadow-[0_20px_25px_-5px_rgba(0,0,0,.08),0_8px_10px_-6px_rgba(0,0,0,.04)] max-w-[560px] w-[90%] max-h-[85vh] overflow-y-auto animate-modal-in">
                {/* Header */}
                <div className="px-7 pt-6 pb-4 flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-[#fef3c7] text-[#d97706] flex items-center justify-center shrink-0">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[22px] h-[22px]">
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                            <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                    </div>
                    <div>
                        <div className="font-jakarta text-[18px] font-bold text-[#111827]">Possible Duplicate Found</div>
                        <div className="text-sm text-[#6b7280] mt-1">We found existing patients matching the information entered</div>
                    </div>
                    <button
                        className="ml-auto w-8 h-8 rounded-full flex items-center justify-center border-none bg-transparent text-[#9ca3af] transition-all duration-150 hover:bg-[#f3f4f6] hover:text-[#4b5563]"
                        onClick={onClose}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[18px] h-[18px]">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {/* Duplicate entries */}
                <div className="px-7 pb-6 space-y-3">
                    {[
                        { av: initials || 'AA', avBg: 'bg-[#dcfce7]', avColor: 'text-[#15803d]', name: 'Adebayo Akinwale', sub: 'MRN-2024-001847 · Male · 34 yrs · 08023456789', pct: '88% match' },
                        { av: 'AO', avBg: 'bg-[#dbeafe]', avColor: 'text-[#2563eb]', name: 'Adebayo Okonkwo', sub: 'MRN-2024-002890 · Male · 41 yrs · 07034567890', pct: '62% match' },
                    ].map(({ av, avBg, avColor, name, sub, pct }) => (
                        <div
                            key={name}
                            className="bg-[#f9fafb] border-[1.5px] border-[#e5e7eb] rounded-[10px] p-4 flex items-center gap-3.5 cursor-pointer transition-all duration-150 hover:border-[#22c55e] hover:bg-[#f0fdf4]"
                            onClick={() => { onToast('Opening existing patient...', 'ok'); onClose(); }}
                        >
                            <div className={`w-11 h-11 rounded-full flex items-center justify-center text-[15px] font-bold font-jakarta shrink-0 ${avBg} ${avColor}`}>{av}</div>
                            <div className="flex-1">
                                <div className="font-semibold text-[#111827] text-sm">{name}</div>
                                <div className="text-[13px] text-[#6b7280] mt-0.5">{sub}</div>
                            </div>
                            <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-[#fef3c7] text-[#d97706]">{pct}</span>
                        </div>
                    ))}

                    <p className="text-[13px] text-[#6b7280] mt-4">
                        Click a patient to view their record, or <strong>Register Anyway</strong> if this is a new patient.
                    </p>
                </div>

                {/* Footer */}
                <div className="px-7 py-4 border-t border-[#f3f4f6] flex justify-end gap-2.5">
                    <button className={btnGhost} onClick={onClose}>Cancel</button>
                    <button className={btnSecondary} onClick={onOverride}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        Register Anyway
                    </button>
                </div>
            </div>
        </div>
    );
}
