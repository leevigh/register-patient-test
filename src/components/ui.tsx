import type { FieldErrors, FormData } from '../pages/RegisterPatient';

interface FieldProps {
    id: keyof FormData;
    label: string;
    required?: boolean;
    errors: FieldErrors;
    children: React.ReactNode;
    hint?: string;
    className?: string;
}

export function FormField({ id, label, required, errors, children, hint, className = '' }: FieldProps) {
    const error = errors[id];
    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <label htmlFor={id} className="text-[13px] font-semibold text-[#374151] font-jakarta flex items-center gap-1">
                {label}
                {required && <span className="text-[#ef4444]">*</span>}
            </label>
            {children}
            {hint && !error && <span className="text-[12px] text-[#9ca3af]">{hint}</span>}
            {error && (
                <div className="text-[12px] text-[#dc2626] flex items-center gap-1 animate-fade-in">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5 shrink-0">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {error}
                </div>
            )}
        </div>
    );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean };
export function Input({ hasError, className = '', ...props }: InputProps) {
    return (
        <input
            {...props}
            className={[
                'h-[42px] border-[1.5px] rounded-[10px] px-3.5 text-sm text-[#1f2937] bg-white transition-all duration-150 outline-none w-full',
                'placeholder:text-[#9ca3af]',
                'hover:border-[#d1d5db]',
                'focus:border-[#22c55e] focus:shadow-[0_0_0_3px_#dcfce7]',
                hasError ? 'border-[#ef4444] shadow-[0_0_0_3px_#fee2e2]' : 'border-[#e5e7eb]',
                className,
            ].join(' ')}
        />
    );
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean };
export function Select({ hasError, className = '', children, ...props }: SelectProps) {
    return (
        <select
            {...props}
            className={[
                'h-[42px] border-[1.5px] rounded-[10px] px-3.5 pr-9 text-sm text-[#1f2937] bg-white transition-all duration-150 outline-none w-full cursor-pointer appearance-none',
                'hover:border-[#d1d5db]',
                'focus:border-[#22c55e] focus:shadow-[0_0_0_3px_#dcfce7]',
                hasError ? 'border-[#ef4444] shadow-[0_0_0_3px_#fee2e2]' : 'border-[#e5e7eb]',
                "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%239ca3af' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 6L8 9.5 11.5 6'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_12px_center]",
                className,
            ].join(' ')}
        >
            {children}
        </select>
    );
}

interface CardProps { children: React.ReactNode; }
export function Card({ children }: CardProps) {
    return (
        <div className="bg-white rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,.06),0_0_0_1px_rgba(0,0,0,.03)] overflow-hidden animate-card-up">
            {children}
        </div>
    );
}

interface CardHeaderProps {
    iconClass: string;
    icon: React.ReactNode;
    title: string;
    desc: string;
}
export function CardHeader({ iconClass, icon, title, desc }: CardHeaderProps) {
    return (
        <div className="px-8 py-5 border-b border-[#f3f4f6] flex items-center gap-3">
            <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${iconClass}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">{icon}</svg>
            </div>
            <div>
                <div className="font-jakarta text-base font-bold text-[#111827]">{title}</div>
                <div className="text-[13px] text-[#6b7280] mt-px">{desc}</div>
            </div>
        </div>
    );
}

interface DividerProps { label: string; }
export function Divider({ label }: DividerProps) {
    return (
        <div className="col-span-full flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-[#e5e7eb]" />
            <span className="text-[11px] font-bold uppercase tracking-[1px] text-[#9ca3af] font-jakarta">{label}</span>
            <div className="flex-1 h-px bg-[#e5e7eb]" />
        </div>
    );
}

interface CardFooterProps { children: React.ReactNode; }
export function CardFooter({ children }: CardFooterProps) {
    return (
        <div className="flex items-center justify-between px-8 py-4 border-t border-[#f3f4f6] bg-[#fcfcfd] max-[640px]:flex-col-reverse max-[640px]:gap-2.5 max-[640px]:px-4 max-[640px]:py-3">
            {children}
        </div>
    );
}

// Reusable button classes
export const btnPrimary = "inline-flex items-center gap-[7px] px-[22px] py-[9px] rounded-[10px] text-sm font-semibold font-jakarta border-[1.5px] border-transparent transition-all duration-150 outline-none bg-[#16a34a] text-white border-[#16a34a] hover:bg-[#15803d] hover:border-[#15803d] hover:shadow-[0_2px_8px_rgba(22,163,74,.25)] active:scale-[0.98]";
export const btnSecondary = "inline-flex items-center gap-[7px] px-[22px] py-[9px] rounded-[10px] text-sm font-semibold font-jakarta border-[1.5px] transition-all duration-150 outline-none bg-white text-[#374151] border-[#e5e7eb] hover:bg-[#f9fafb] hover:border-[#d1d5db]";
export const btnGhost = "inline-flex items-center gap-[7px] px-[22px] py-[9px] rounded-[10px] text-sm font-semibold font-jakarta border-[1.5px] border-transparent transition-all duration-150 outline-none bg-transparent text-[#6b7280] hover:text-[#374151] hover:bg-[#f3f4f6]";
