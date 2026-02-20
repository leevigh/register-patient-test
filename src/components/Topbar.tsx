import type { ToastType } from '../pages/RegisterPatient';

interface TopbarProps {
    onToast: (msg: string, type?: ToastType) => void;
}

export default function Topbar({ onToast }: TopbarProps) {
    return (
        <header className="h-16 bg-white border-b border-[#e5e7eb] flex items-center px-8 gap-4 sticky top-0 z-50">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
                <a href="#" className="text-[#9ca3af] hover:text-[#4b5563] transition-colors duration-150">Patients</a>
                <span className="text-[#d1d5db]">/</span>
                <span className="text-[#1f2937] font-semibold font-jakarta">Register New Patient</span>
            </div>

            {/* Right side */}
            <div className="ml-auto flex items-center gap-3">
                {/* Search */}
                <div
                    className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-full px-4 py-2 text-sm text-[#9ca3af] cursor-pointer transition-all duration-150 min-w-[220px] hover:border-[#d1d5db] hover:bg-white"
                    onClick={() => onToast('Search — Coming soon', 'warn')}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 shrink-0">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    Search patients…
                    <kbd className="ml-auto text-[11px] bg-white border border-[#e5e7eb] rounded px-1.5 py-0.5 font-dm text-[#9ca3af]">⌘K</kbd>
                </div>

                {/* Bell */}
                <button className="w-[38px] h-[38px] rounded-full flex items-center justify-center border border-[#e5e7eb] bg-white text-[#6b7280] transition-all duration-150 hover:bg-[#f9fafb] hover:text-[#374151] relative">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-[18px] h-[18px]">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-[#ef4444] rounded-full border-2 border-white" />
                </button>
            </div>
        </header>
    );
}
