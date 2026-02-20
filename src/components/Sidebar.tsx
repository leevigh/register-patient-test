const navItems = [
    { label: 'Patients', active: true, icon: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></> },
    { label: 'Queue', icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></> },
    { label: 'Clinical', icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" /> },
    { label: 'Billing', icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></> },
    { label: 'Reports', icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></> },
    {
        label: 'Settings',
        icon: <>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </>
    },
];

export default function Sidebar() {
    return (
        <aside className="w-[72px] min-h-screen bg-[#0f1419] flex flex-col items-center py-5 fixed left-0 top-0 z-[100] gap-1 max-[640px]:hidden">
            {/* Logo */}
            <div className="w-[42px] h-[42px] bg-[#15803d] rounded-[10px] flex items-center justify-center mb-6">
                <span className="font-jakarta font-extrabold text-[13px] text-white tracking-[-0.5px]">6H</span>
            </div>

            {/* Nav */}
            <nav className="flex flex-col gap-1 w-full px-3">
                {navItems.map(({ label, active, icon }) => (
                    <button
                        key={label}
                        className={[
                            'w-12 h-12 rounded-[10px] flex items-center justify-center border-none relative transition-all duration-[250ms]',
                            active
                                ? 'bg-[#15803d] text-white shadow-[0_2px_8px_rgba(22,163,74,0.3)]'
                                : 'text-[#6b7280] bg-transparent hover:text-[#d1d5db] hover:bg-white/[0.06]',
                        ].join(' ')}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-[22px] h-[22px]">
                            {icon}
                        </svg>
                        {/* Tooltip */}
                        <span className="absolute left-[60px] bg-[#111827] text-white px-3 py-1.5 rounded-md text-[13px] font-medium whitespace-nowrap pointer-events-none opacity-0 -translate-x-1 transition-all duration-150 z-[200] group-hover:opacity-100 group-hover:translate-x-0 sidebar-tooltip">
                            {label}
                        </span>
                    </button>
                ))}
            </nav>

            {/* Avatar */}
            <div className="mt-auto px-3">
                <div className="w-9 h-9 rounded-full bg-[#16a34a] flex items-center justify-center text-white text-[13px] font-semibold font-jakarta border-2 border-white/15">
                    AO
                </div>
            </div>
        </aside>
    );
}
