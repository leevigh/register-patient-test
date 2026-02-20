import { btnPrimary, btnSecondary, btnGhost } from './ui';

interface Props {
    mrn: string;
    onCopyMrn: () => void;
    onViewProfile: () => void;
    onCheckIn: () => void;
    onPrint: () => void;
    onRegisterAnother: () => void;
}

export default function SuccessScreen({ mrn, onCopyMrn, onViewProfile, onCheckIn, onPrint, onRegisterAnother }: Props) {
    return (
        <div className="bg-white rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,.06),0_0_0_1px_rgba(0,0,0,.03)] overflow-hidden animate-card-up">
            <div className="text-center py-[52px] px-8">
                {/* Success icon */}
                <div className="w-[72px] h-[72px] bg-[#dcfce7] rounded-full flex items-center justify-center mx-auto mb-5 text-[#16a34a] animate-pop-in">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-9 h-9">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                </div>

                <h2 className="font-jakarta text-[22px] font-bold text-[#111827] mb-1.5">Patient Registered Successfully</h2>
                <p className="text-sm text-[#6b7280] mb-5">A medical record number has been generated</p>

                {/* MRN box */}
                <div
                    className="inline-flex items-center gap-2 bg-[#f9fafb] border-[1.5px] border-[#e5e7eb] rounded-[10px] px-6 py-2.5 font-jakarta text-[18px] font-bold text-[#1f2937] tracking-[0.5px] mb-7 cursor-pointer transition-all duration-150 hover:bg-[#f0fdf4] hover:border-[#86efac]"
                    onClick={onCopyMrn}
                    title="Click to copy"
                >
                    <span>{mrn}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[18px] h-[18px] text-[#9ca3af]">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 justify-center flex-wrap">
                    <button className={btnPrimary} onClick={onViewProfile}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                        </svg>
                        View Profile
                    </button>
                    <button className={btnSecondary} onClick={onCheckIn}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]">
                            <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" />
                        </svg>
                        Check In to Queue
                    </button>
                    <button className={btnSecondary} onClick={onPrint}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]">
                            <polyline points="6 9 6 2 18 2 18 9" />
                            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                            <rect x="6" y="14" width="12" height="8" />
                        </svg>
                        Print ID Card
                    </button>
                    <button className={btnGhost} onClick={onRegisterAnother}>
                        Register Another
                    </button>
                </div>
            </div>
        </div>
    );
}
