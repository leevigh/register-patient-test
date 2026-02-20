interface StepBarProps {
    current: number;
}

const steps = [
    { n: 1, label: 'Personal Details' },
    { n: 2, label: 'Contact & Address' },
    { n: 3, label: 'Next of Kin' },
];

export default function StepBar({ current }: StepBarProps) {
    return (
        <div className="flex items-center mb-7">
            {steps.map(({ n, label }, idx) => {
                const isOn = n === current;
                const isDone = n < current;
                return (
                    <div key={n} className="flex items-center gap-2.5 flex-1 relative">
                        {/* Number circle */}
                        <div
                            className={[
                                'w-[34px] h-[34px] rounded-full flex items-center justify-center font-jakarta font-bold text-[13px] shrink-0 transition-all duration-[250ms] border-2',
                                isOn ? 'border-[#16a34a] bg-[#16a34a] text-white shadow-[0_0_0_4px_#dcfce7]' :
                                    isDone ? 'border-[#22c55e] bg-[#22c55e] text-white' :
                                        'border-[#e5e7eb] bg-white text-[#9ca3af]',
                            ].join(' ')}
                        >
                            {isDone ? (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            ) : n}
                        </div>
                        {/* Label */}
                        <span
                            className={[
                                'text-[13px] font-medium whitespace-nowrap transition-colors duration-[250ms]',
                                isOn ? 'text-[#1f2937] font-semibold' :
                                    isDone ? 'text-[#15803d]' :
                                        'text-[#9ca3af]',
                            ].join(' ')}
                        >
                            {label}
                        </span>
                        {/* Connector */}
                        {idx < steps.length - 1 && (
                            <div className={[
                                'flex-1 h-0.5 rounded mx-3.5 transition-colors duration-[400ms]',
                                isDone ? 'bg-[#22c55e]' : 'bg-[#e5e7eb]',
                            ].join(' ')} />
                        )}
                    </div>
                );
            })}
        </div>
    );
}
