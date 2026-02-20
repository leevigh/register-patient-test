import { useState, useRef, useCallback, useEffect } from 'react';

/* ─── Types ─── */
export type ToastType = 'ok' | 'bad' | 'warn';
export interface ToastItem { id: number; msg: string; type: ToastType; }
type Toast = ToastItem;
interface F {
    firstName: string; lastName: string; middleName: string; title: string;
    dob: string; gender: string; marital: string; blood: string;
    nationality: string; religion: string; occupation: string; employer: string;
    photo: string | null;
    phone: string; phone2: string; email: string; address: string;
    landmark: string; city: string; lga: string; state: string;
    nokName: string; nokRel: string; nokPhone: string; nokEmail: string; nokAddr: string;
}
type Errs = Partial<Record<keyof F, string>>;

// Named exports for use in sub-components
export type FormData = F;
export type FieldErrors = Errs;

const STATES = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa',
    'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
    'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'];

const INIT: F = {
    firstName: '', lastName: '', middleName: '', title: '', dob: '', gender: '', marital: '', blood: '',
    nationality: 'Nigerian', religion: '', occupation: '', employer: '', photo: null,
    phone: '', phone2: '', email: '', address: '', landmark: '', city: '', lga: '', state: '',
    nokName: '', nokRel: '', nokPhone: '', nokEmail: '', nokAddr: '',
};

let tid = 0;

/* ─── Small UI helpers ─── */
const inp = (err?: string) =>
    `h-[42px] border-[1.5px] rounded-[10px] px-[13px] text-sm text-[#1f2937] bg-white w-full outline-none
   placeholder:text-[#9ca3af] transition-all duration-150
   hover:border-[#d1d5db] focus:border-[#22c55e] focus:shadow-[0_0_0_3px_#dcfce7]
   ${err ? 'border-[#ef4444] shadow-[0_0_0_3px_#fee2e2]' : 'border-[#e5e7eb]'}`;

const sel = (err?: string) =>
    `h-[42px] border-[1.5px] rounded-[10px] px-[13px] pr-9 text-sm text-[#1f2937] bg-white w-full
   outline-none cursor-pointer appearance-none select-arrow transition-all duration-150
   hover:border-[#d1d5db] focus:border-[#22c55e] focus:shadow-[0_0_0_3px_#dcfce7]
   ${err ? 'border-[#ef4444] shadow-[0_0_0_3px_#fee2e2]' : 'border-[#e5e7eb]'}`;

const btnP = 'inline-flex items-center gap-[7px] px-[22px] py-[9px] rounded-[10px] text-sm font-semibold font-jakarta border-[1.5px] border-transparent bg-[#16a34a] text-white hover:bg-[#15803d] active:scale-[.98] transition-all duration-150 cursor-pointer';
const btnS = 'inline-flex items-center gap-[7px] px-[22px] py-[9px] rounded-[10px] text-sm font-semibold font-jakarta border-[1.5px] border-[#e5e7eb] bg-white text-[#374151] hover:bg-[#f9fafb] hover:border-[#d1d5db] transition-all duration-150 cursor-pointer';
const btnG = 'inline-flex items-center gap-[7px] px-[22px] py-[9px] rounded-[10px] text-sm font-semibold font-jakarta border-[1.5px] border-transparent bg-transparent text-[#6b7280] hover:text-[#374151] hover:bg-[#f3f4f6] transition-all duration-150 cursor-pointer';

function FL({ id, label, req, err, hint, cls = '', children }: {
    id: string; label: string; req?: boolean; err?: string; hint?: string; cls?: string; children: React.ReactNode;
}) {
    return (
        <div className={`flex flex-col gap-[5px] ${cls}`}>
            <label htmlFor={id} className="text-[13px] font-semibold text-[#374151] font-jakarta flex items-center gap-1">
                {label}{req && <span className="text-[#ef4444]">*</span>}
            </label>
            {children}
            {hint && !err && <span className="text-[12px] text-[#9ca3af]">{hint}</span>}
            {err && <div className="text-[12px] text-[#dc2626] flex items-center gap-1 animate-fade-in">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5 shrink-0"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>{err}
            </div>}
        </div>
    );
}

function Divider({ label }: { label: string }) {
    return (
        <div className="col-span-full flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-[#e5e7eb]" />
            <span className="text-[11px] font-bold uppercase tracking-[1px] text-[#9ca3af] font-jakarta">{label}</span>
            <div className="flex-1 h-px bg-[#e5e7eb]" />
        </div>
    );
}

function CardHeader({ bg, icon, title, desc }: { bg: string; icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="px-8 py-5 border-b border-[#f3f4f6] flex items-center gap-3">
            <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${bg}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">{icon}</svg>
            </div>
            <div>
                <div className="font-jakarta text-base font-bold text-[#111827]">{title}</div>
                <div className="text-[13px] text-[#6b7280] mt-px">{desc}</div>
            </div>
        </div>
    );
}

function CardFooter({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between px-8 py-4 border-t border-[#f3f4f6] bg-[#fcfcfd]">
            {children}
        </div>
    );
}

function calcAge(dob: string) {
    if (!dob) return '';
    const t = new Date(), d = new Date(dob);
    let y = t.getFullYear() - d.getFullYear(), m = t.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < d.getDate())) { y--; m += 12; }
    if (t.getDate() < d.getDate()) m--;
    if (m < 0) m = 0;
    if (y < 1) return `${m} month${m !== 1 ? 's' : ''} old`;
    if (y < 5) return `${y} yr${y !== 1 ? 's' : ''} ${m} mo`;
    return `${y} years old`;
}

/* ─── MAIN PAGE ─── */
export default function RegisterPatient() {
    const [step, setStep] = useState(1);
    const [f, setF] = useState<F>(INIT);
    const [errs, setErrs] = useState<Errs>({});
    const [dirty, setDirty] = useState(false);
    const [showDup, setShowDup] = useState(false);
    const [showOk, setShowOk] = useState(false);
    const [mrn, setMrn] = useState('');
    const [toasts, setToasts] = useState<Toast[]>([]);
    const fileRef = useRef<HTMLInputElement>(null);

    const toast = useCallback((msg: string, type: ToastType = 'warn') => {
        const id = ++tid;
        setToasts(p => [...p, { id, msg, type }]);
        setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 4300);
    }, []);

    const sf = (k: keyof F, v: string | null) => {
        setF(p => ({ ...p, [k]: v }));
        setDirty(true);
        setErrs(p => { const e = { ...p }; delete e[k]; return e; });
    };

    function validate(s: number) {
        const e: Errs = {};
        if (s === 1) {
            if (!f.firstName.trim()) e.firstName = 'First name is required';
            if (!f.lastName.trim()) e.lastName = 'Last name is required';
            if (!f.dob) e.dob = 'Date of birth is required';
            if (!f.gender) e.gender = 'Please select a gender';
        } else if (s === 2) {
            const ph = f.phone.trim().replace(/\s/g, '');
            if (!ph) e.phone = 'Phone number is required';
            else if (!/^(\+234|0)[789]\d{9}$/.test(ph)) e.phone = 'Enter a valid Nigerian phone number';
            if (!f.address.trim()) e.address = 'Address is required';
            if (!f.city.trim()) e.city = 'City is required';
            if (!f.state) e.state = 'Please select a state';
        } else {
            if (!f.nokName.trim()) e.nokName = 'Next of kin name is required';
            if (!f.nokRel) e.nokRel = 'Relationship is required';
            if (!f.nokPhone.trim()) e.nokPhone = 'Next of kin phone is required';
        }
        setErrs(e);
        if (Object.keys(e).length) { toast('Please fix the highlighted fields', 'bad'); return false; }
        return true;
    }

    function go(s: number) {
        if (s > step && !validate(step)) return;
        setErrs({});
        setStep(s);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleSubmit() {
        if (!validate(3)) return;
        if (f.firstName.toLowerCase().includes('adebayo') || f.lastName.toLowerCase().includes('akinwale')) {
            setShowDup(true);
        } else { complete(); }
    }

    function complete() {
        const seq = String(Math.floor(Math.random() * 9000) + 1000).padStart(6, '0');
        setMrn('6030-LUTH-' + seq);
        setShowOk(true);
        setDirty(false);
        toast('Patient registered successfully!', 'ok');
    }

    function handleFile(file: File) {
        if (!['image/jpeg', 'image/png'].includes(file.type)) { toast('Only JPG/PNG accepted', 'bad'); return; }
        if (file.size > 5e6) { toast('Photo must be under 5MB', 'bad'); return; }
        const r = new FileReader();
        r.onload = e => { sf('photo', e.target?.result as string); };
        r.readAsDataURL(file);
    }

    function rmPhoto() {
        sf('photo', null);
        if (fileRef.current) fileRef.current.value = '';
    }

    function confirmCancel() {
        if (dirty) { if (confirm('You have unsaved changes. Discard and leave?')) toast('Registration cancelled', 'warn'); }
        else toast('Registration cancelled', 'warn');
    }

    function copyMrn() {
        navigator.clipboard?.writeText(mrn)
            .then(() => toast('MRN copied: ' + mrn, 'ok'))
            .catch(() => toast('MRN: ' + mrn, 'ok'));
    }

    useEffect(() => {
        const h = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); toast('Search — Coming soon', 'warn'); }
            if (e.key === 'Escape') setShowDup(false);
        };
        document.addEventListener('keydown', h);
        return () => document.removeEventListener('keydown', h);
    }, [toast]);

    useEffect(() => {
        const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
        window.addEventListener('beforeunload', h);
        return () => window.removeEventListener('beforeunload', h);
    }, [dirty]);

    const today = new Date().toISOString().split('T')[0];

    /* ── ICON SVGs (reused) ── */
    const ChevR = <polyline points="9 18 15 12 9 6" />;
    const ChevL = <polyline points="15 18 9 12 15 6" />;
    const X = <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>;

    return (
        <div style={{ position: 'relative', minHeight: '100vh', width: '100%', background: '#f9fafb', fontFamily: "'DM Sans', sans-serif", color: '#1f2937' }}>

            {/* ── SIDEBAR ── */}
            <aside style={{ width: 72, minHeight: '100vh', background: '#0f1419', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0', position: 'fixed', left: 0, top: 0, zIndex: 100, gap: 4 }}>
                <div style={{ width: 42, height: 42, background: '#15803d', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                    <span style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: 13, color: '#fff', letterSpacing: '-0.5px' }}>6H</span>
                </div>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%', padding: '0 12px' }}>
                    {[
                        { label: 'Patients', active: true, d: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></> },
                        { label: 'Queue', d: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></> },
                        { label: 'Clinical', d: <path d="M22 12h-4l-3 9L9 3l-3 9H2" /> },
                        { label: 'Billing', d: <><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></> },
                        { label: 'Reports', d: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></> },
                        { label: 'Settings', d: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></> },
                    ].map(({ label, active, d }) => (
                        <button key={label} title={label} style={{ width: 48, height: 48, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: active ? '#15803d' : 'transparent', color: active ? '#fff' : '#6b7280', border: 'none', cursor: 'pointer', transition: 'all 250ms', boxShadow: active ? '0 2px 8px rgba(22,163,74,.3)' : undefined }}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" style={{ width: 22, height: 22 }}>{d}</svg>
                        </button>
                    ))}
                </nav>
                <div style={{ marginTop: 'auto', padding: '0 12px' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 600, fontFamily: "'Plus Jakarta Sans',sans-serif", border: '2px solid rgba(255,255,255,.15)' }}>AO</div>
                </div>
            </aside>

            {/* ── MAIN ── */}
            <div style={{ marginLeft: 72, width: 'calc(100% - 72px)', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

                {/* Topbar */}
                <header style={{ height: 64, background: '#fff', borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', padding: '0 32px', gap: 16, position: 'sticky', top: 0, zIndex: 50 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
                        <a href="#" style={{ color: '#9ca3af' }}>Patients</a>
                        <span style={{ color: '#d1d5db' }}>/</span>
                        <span style={{ color: '#1f2937', fontWeight: 600, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Register New Patient</span>
                    </div>
                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div onClick={() => toast('Search — Coming soon', 'warn')} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 9999, padding: '8px 16px', fontSize: 14, color: '#9ca3af', cursor: 'pointer', minWidth: 220 }}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 16, height: 16 }}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                            Search patients…
                            <kbd style={{ marginLeft: 'auto', fontSize: 11, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 4, padding: '2px 6px', color: '#9ca3af' }}>⌘K</kbd>
                        </div>
                        <button style={{ width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #e5e7eb', background: '#fff', color: '#6b7280', position: 'relative', cursor: 'pointer' }}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" style={{ width: 18, height: 18 }}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
                            <span style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, background: '#ef4444', borderRadius: '50%', border: '2px solid #fff' }} />
                        </button>
                    </div>
                </header>

                {/* Page content */}
                <div style={{ padding: '28px 40px', flex: 1, maxWidth: 1120, width: '100%', margin: '0 auto' }}>

                    {/* Page header (hidden on success) */}
                    {!showOk && (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                            <div>
                                <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, fontWeight: 700, color: '#111827', letterSpacing: '-0.3px' }}>Register New Patient</h1>
                                <p style={{ fontSize: 14, color: '#6b7280', marginTop: 3 }}>Enter patient information to create a new medical record</p>
                            </div>
                            <div style={{ display: 'flex', gap: 24 }}>
                                {[{ v: '12', l: 'New Today', grn: true }, { v: '47', l: 'Total Visits' }, { v: '8', l: 'In Queue' }].map(({ v, l, grn }) => (
                                    <div key={l} style={{ textAlign: 'center' }}>
                                        <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 20, fontWeight: 800, color: grn ? '#16a34a' : '#111827', letterSpacing: '-0.5px' }}>{v}</div>
                                        <div style={{ fontSize: 11, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>{l}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step bar (hidden on success) */}
                    {!showOk && (
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28 }}>
                            {(['Personal Details', 'Contact & Address', 'Next of Kin'] as const).map((label, i) => {
                                const n = i + 1, isOn = n === step, isDone = n < step;
                                return (
                                    <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, position: 'relative' }}>
                                        <div style={{ width: 34, height: 34, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, flexShrink: 0, border: `2px solid ${isOn ? '#16a34a' : isDone ? '#22c55e' : '#e5e7eb'}`, background: isOn ? '#16a34a' : isDone ? '#22c55e' : '#fff', color: isOn || isDone ? '#fff' : '#9ca3af', boxShadow: isOn ? '0 0 0 4px #dcfce7' : undefined, transition: 'all 250ms' }}>
                                            {isDone ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}><polyline points="20 6 9 17 4 12" /></svg> : n}
                                        </div>
                                        <span style={{ fontSize: 13, fontWeight: isOn ? 600 : 500, color: isOn ? '#1f2937' : isDone ? '#15803d' : '#9ca3af', whiteSpace: 'nowrap' }}>{label}</span>
                                        {i < 2 && <div style={{ flex: 1, height: 2, background: isDone ? '#22c55e' : '#e5e7eb', margin: '0 14px 0 10px', borderRadius: 1, transition: 'background 400ms' }} />}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* ── STEP 1 ── */}
                    {!showOk && step === 1 && (
                        <div className="animate-card-up" style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 3px rgba(0,0,0,.06),0 0 0 1px rgba(0,0,0,.03)', overflow: 'hidden' }}>
                            <CardHeader bg="bg-[#f0fdf4] text-[#16a34a]" icon={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>} title="Personal Details" desc="Basic patient identification information" />
                            <div style={{ padding: '28px 32px 32px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px 24px' }}>
                                    {/* Photo area */}
                                    <div style={{ gridColumn: '1/-1', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 24, padding: '20px 24px', background: '#fcfcfd', border: '1.5px solid #f3f4f6', borderRadius: 14 }}
                                        onDragOver={e => e.preventDefault()}
                                        onDrop={e => { e.preventDefault(); const fi = e.dataTransfer.files[0]; if (fi) handleFile(fi); }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                                            <div style={{ width: 100, height: 100, borderRadius: 20, background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', overflow: 'hidden', border: `3px solid ${f.photo ? '#86efac' : '#e5e7eb'}`, transition: 'border-color 150ms' }}>
                                                {f.photo ? <img src={f.photo} alt="Photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> :
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ width: 36, height: 36 }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>}
                                            </div>
                                            <div style={{ display: 'flex', gap: 6 }}>
                                                <label htmlFor="phIn" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 600, border: '1.5px solid #16a34a', background: '#16a34a', color: '#fff', cursor: 'pointer' }}>
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 14, height: 14 }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>Upload
                                                </label>
                                                <input ref={fileRef} type="file" id="phIn" accept="image/jpeg,image/png" style={{ display: 'none' }} onChange={e => { const fi = e.target.files?.[0]; if (fi) handleFile(fi); }} />
                                                <button onClick={() => toast('Camera requires HTTPS', 'warn')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 600, border: '1.5px solid #e5e7eb', background: '#fff', color: '#4b5563', cursor: 'pointer' }}>
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 14, height: 14 }}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>Camera
                                                </button>
                                                {f.photo && <button onClick={rmPhoto} style={{ display: 'inline-flex', alignItems: 'center', padding: '6px 8px', borderRadius: 10, fontSize: 12, fontWeight: 600, border: '1.5px solid #e5e7eb', background: '#fff', color: '#dc2626', cursor: 'pointer' }}>
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 14, height: 14 }}>{X}</svg>
                                                </button>}
                                            </div>
                                            <div style={{ fontSize: 11, color: '#9ca3af', textAlign: 'center' }}>JPG/PNG · Max 5MB</div>
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 22px', alignContent: 'start' }}>
                                            <FL id="firstName" label="First Name" req err={errs.firstName}><input id="firstName" className={inp(errs.firstName)} placeholder="e.g. Adebayo" value={f.firstName} onChange={e => sf('firstName', e.target.value)} /></FL>
                                            <FL id="lastName" label="Last Name" req err={errs.lastName}><input id="lastName" className={inp(errs.lastName)} placeholder="e.g. Ogundimu" value={f.lastName} onChange={e => sf('lastName', e.target.value)} /></FL>
                                            <FL id="middleName" label="Middle Name" err={errs.middleName}><input id="middleName" className={inp()} placeholder="Optional" value={f.middleName} onChange={e => sf('middleName', e.target.value)} /></FL>
                                            <FL id="title" label="Title" err={errs.title}><select id="title" className={sel()} value={f.title} onChange={e => sf('title', e.target.value)}><option value="">Select</option><option>Mr</option><option>Mrs</option><option>Miss</option><option>Dr</option><option>Chief</option><option>Alhaji</option><option>Alhaja</option></select></FL>
                                        </div>
                                    </div>

                                    <Divider label="Identity" />
                                    <FL id="dob" label="Date of Birth" req err={errs.dob} cls="flex flex-col gap-[5px]">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <input id="dob" type="date" max={today} className={inp(errs.dob)} style={{ flex: 1 }} value={f.dob} onChange={e => sf('dob', e.target.value)} />
                                            {f.dob && <span className="animate-badge-in" style={{ display: 'inline-flex', alignItems: 'center', background: '#f0fdf4', color: '#15803d', fontSize: 11, fontWeight: 600, padding: '2px 9px', borderRadius: 9999, whiteSpace: 'nowrap' }}>{calcAge(f.dob)}</span>}
                                        </div>
                                    </FL>
                                    <FL id="gender" label="Gender" req err={errs.gender}><select id="gender" className={sel(errs.gender)} value={f.gender} onChange={e => sf('gender', e.target.value)}><option value="">Select gender</option><option>Male</option><option>Female</option><option>Other</option></select></FL>
                                    <FL id="marital" label="Marital Status" err={errs.marital}><select id="marital" className={sel()} value={f.marital} onChange={e => sf('marital', e.target.value)}><option value="">Select status</option><option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></FL>
                                    <FL id="blood" label="Blood Group" err={errs.blood}><select id="blood" className={sel()} value={f.blood} onChange={e => sf('blood', e.target.value)}><option value="">Select</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></FL>
                                    <FL id="nationality" label="Nationality" err={errs.nationality}><input id="nationality" className={inp()} placeholder="e.g. Nigerian" value={f.nationality} onChange={e => sf('nationality', e.target.value)} /></FL>
                                    <FL id="religion" label="Religion" err={errs.religion}><select id="religion" className={sel()} value={f.religion} onChange={e => sf('religion', e.target.value)}><option value="">Select</option><option>Christianity</option><option>Islam</option><option>Traditional</option><option>Other</option><option>Prefer not to say</option></select></FL>

                                    <Divider label="Occupation" />
                                    <FL id="occupation" label="Occupation" err={errs.occupation} cls="col-span-2"><input id="occupation" className={inp()} placeholder="e.g. Civil Engineer, Teacher, Trader" value={f.occupation} onChange={e => sf('occupation', e.target.value)} /></FL>
                                    <FL id="employer" label="Employer" err={errs.employer}><input id="employer" className={inp()} placeholder="e.g. Federal Ministry of Works" value={f.employer} onChange={e => sf('employer', e.target.value)} /></FL>
                                </div>
                            </div>
                            <CardFooter>
                                <button className={btnG} onClick={confirmCancel}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}>{X}</svg>Cancel</button>
                                <button className={btnP} onClick={() => go(2)}>Continue<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}>{ChevR}</svg></button>
                            </CardFooter>
                        </div>
                    )}

                    {/* ── STEP 2 ── */}
                    {!showOk && step === 2 && (
                        <div className="animate-card-up" style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 3px rgba(0,0,0,.06),0 0 0 1px rgba(0,0,0,.03)', overflow: 'hidden' }}>
                            <CardHeader bg="bg-[#eff6ff] text-[#2563eb]" icon={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />} title="Contact & Address" desc="How to reach the patient and their location" />
                            <div style={{ padding: '28px 32px 32px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px 24px' }}>
                                    <FL id="phone" label="Phone Number" req err={errs.phone} hint="Nigerian format: 080XXXXXXXX or +234XXXXXXXXXX"><input id="phone" type="tel" className={inp(errs.phone)} placeholder="e.g. 08012345678" value={f.phone} onChange={e => sf('phone', e.target.value)} /></FL>
                                    <FL id="phone2" label="Alt. Phone" err={errs.phone2}><input id="phone2" type="tel" className={inp()} placeholder="Secondary number (optional)" value={f.phone2} onChange={e => sf('phone2', e.target.value)} /></FL>
                                    <FL id="email" label="Email Address" err={errs.email}><input id="email" type="email" className={inp()} placeholder="e.g. patient@email.com" value={f.email} onChange={e => sf('email', e.target.value)} /></FL>
                                    <Divider label="Address" />
                                    <FL id="address" label="Street Address" req err={errs.address} cls="col-span-2"><input id="address" className={inp(errs.address)} placeholder="e.g. 24 Allen Avenue" value={f.address} onChange={e => sf('address', e.target.value)} /></FL>
                                    <FL id="landmark" label="Landmark" err={errs.landmark}><input id="landmark" className={inp()} placeholder="e.g. Opposite GTBank" value={f.landmark} onChange={e => sf('landmark', e.target.value)} /></FL>
                                    <FL id="city" label="City / Town" req err={errs.city}><input id="city" className={inp(errs.city)} placeholder="e.g. Ikeja" value={f.city} onChange={e => sf('city', e.target.value)} /></FL>
                                    <FL id="lga" label="LGA" err={errs.lga}><input id="lga" className={inp()} placeholder="e.g. Ikeja LGA" value={f.lga} onChange={e => sf('lga', e.target.value)} /></FL>
                                    <FL id="state" label="State" req err={errs.state}><select id="state" className={sel(errs.state)} value={f.state} onChange={e => sf('state', e.target.value)}><option value="">Select state</option>{STATES.map(s => <option key={s}>{s}</option>)}</select></FL>
                                </div>
                            </div>
                            <CardFooter>
                                <button className={btnS} onClick={() => go(1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}>{ChevL}</svg>Back</button>
                                <button className={btnP} onClick={() => go(3)}>Continue<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}>{ChevR}</svg></button>
                            </CardFooter>
                        </div>
                    )}

                    {/* ── STEP 3 ── */}
                    {!showOk && step === 3 && (
                        <div className="animate-card-up" style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 3px rgba(0,0,0,.06),0 0 0 1px rgba(0,0,0,.03)', overflow: 'hidden' }}>
                            <CardHeader bg="bg-[#fffbeb] text-[#d97706]" icon={<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>} title="Next of Kin" desc="Emergency contact information" />
                            <div style={{ padding: '28px 32px 32px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px 24px' }}>
                                    <FL id="nokName" label="Full Name" req err={errs.nokName}><input id="nokName" className={inp(errs.nokName)} placeholder="e.g. Ngozi Ogundimu" value={f.nokName} onChange={e => sf('nokName', e.target.value)} /></FL>
                                    <FL id="nokRel" label="Relationship" req err={errs.nokRel}><select id="nokRel" className={sel(errs.nokRel)} value={f.nokRel} onChange={e => sf('nokRel', e.target.value)}><option value="">Select relationship</option><option>Spouse</option><option>Parent</option><option>Child</option><option>Sibling</option><option>Other Relative</option><option>Friend</option><option>Guardian</option></select></FL>
                                    <FL id="nokPhone" label="Phone Number" req err={errs.nokPhone}><input id="nokPhone" type="tel" className={inp(errs.nokPhone)} placeholder="e.g. 08098765432" value={f.nokPhone} onChange={e => sf('nokPhone', e.target.value)} /></FL>
                                    <FL id="nokEmail" label="Email" err={errs.nokEmail}><input id="nokEmail" type="email" className={inp()} placeholder="Optional" value={f.nokEmail} onChange={e => sf('nokEmail', e.target.value)} /></FL>
                                    <FL id="nokAddr" label="Address" err={errs.nokAddr} cls="col-span-2"><input id="nokAddr" className={inp()} placeholder="If different from patient's address" value={f.nokAddr} onChange={e => sf('nokAddr', e.target.value)} /></FL>
                                </div>
                            </div>
                            <CardFooter>
                                <button className={btnS} onClick={() => go(2)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}>{ChevL}</svg>Back</button>
                                <button className={btnP} onClick={handleSubmit}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" /></svg>Register Patient</button>
                            </CardFooter>
                        </div>
                    )}

                    {/* ── SUCCESS ── */}
                    {showOk && (
                        <div className="animate-card-up" style={{ background: '#fff', borderRadius: 14, boxShadow: '0 1px 3px rgba(0,0,0,.06),0 0 0 1px rgba(0,0,0,.03)', overflow: 'hidden' }}>
                            <div style={{ textAlign: 'center', padding: '52px 32px' }}>
                                <div className="animate-pop-in" style={{ width: 72, height: 72, background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#16a34a' }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} style={{ width: 36, height: 36 }}><polyline points="20 6 9 17 4 12" /></svg>
                                </div>
                                <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, fontWeight: 700, color: '#111827', marginBottom: 6 }}>Patient Registered Successfully</h2>
                                <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 20 }}>A medical record number has been generated</p>
                                <div onClick={copyMrn} title="Click to copy" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#f9fafb', border: '1.5px solid #e5e7eb', borderRadius: 10, padding: '10px 24px', fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 18, fontWeight: 700, color: '#1f2937', letterSpacing: '0.5px', marginBottom: 28, cursor: 'pointer' }}>
                                    <span>{mrn}</span>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 18, height: 18, color: '#9ca3af' }}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                                </div>
                                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <button className={btnP} onClick={() => toast('Opening patient profile...', 'ok')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>View Profile</button>
                                    <button className={btnS} onClick={() => toast('Opening check-in dialog...', 'ok')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>Check In to Queue</button>
                                    <button className={btnS} onClick={() => toast('Generating patient ID card...', 'ok')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>Print ID Card</button>
                                    <button className={btnG} onClick={() => { setF(INIT); setStep(1); setShowOk(false); setDirty(false); }}>Register Another</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* ── DUPLICATE MODAL ── */}
            {showDup && (
                <div onClick={e => { if (e.target === e.currentTarget) setShowDup(false); }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                    <div className="animate-modal-in" style={{ background: '#fff', borderRadius: 20, boxShadow: '0 20px 25px -5px rgba(0,0,0,.08)', maxWidth: 560, width: '90%', maxHeight: '85vh', overflowY: 'auto' }}>
                        <div style={{ padding: '24px 28px 16px', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 22, height: 22 }}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                            </div>
                            <div>
                                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 18, fontWeight: 700, color: '#111827' }}>Possible Duplicate Found</div>
                                <div style={{ fontSize: 14, color: '#6b7280', marginTop: 4 }}>We found existing patients matching the information entered</div>
                            </div>
                            <button onClick={() => setShowDup(false)} style={{ marginLeft: 'auto', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'transparent', color: '#9ca3af', cursor: 'pointer' }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 18, height: 18 }}>{X}</svg>
                            </button>
                        </div>
                        <div style={{ padding: '0 28px 24px' }}>
                            {[{ av: 'AA', bg: '#dcfce7', ac: '#15803d', name: 'Adebayo Akinwale', sub: 'MRN-2024-001847 · Male · 34 yrs · 08023456789', pct: '88% match' },
                            { av: 'AO', bg: '#dbeafe', ac: '#2563eb', name: 'Adebayo Okonkwo', sub: 'MRN-2024-002890 · Male · 41 yrs · 07034567890', pct: '62% match' }].map(({ av, bg, ac, name, sub, pct }) => (
                                <div key={name} onClick={() => { toast('Opening existing patient...', 'ok'); setShowDup(false); }} style={{ background: '#f9fafb', border: '1.5px solid #e5e7eb', borderRadius: 10, padding: 16, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', marginBottom: 12, transition: 'all 150ms' }}>
                                    <div style={{ width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, fontFamily: "'Plus Jakarta Sans',sans-serif", flexShrink: 0, background: bg, color: ac }}>{av}</div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, color: '#111827', fontSize: 14 }}>{name}</div>
                                        <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>{sub}</div>
                                    </div>
                                    <span style={{ fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 9999, background: '#fef3c7', color: '#d97706' }}>{pct}</span>
                                </div>
                            ))}
                            <p style={{ fontSize: 13, color: '#6b7280', marginTop: 16 }}>Click a patient to view their record, or <strong>Register Anyway</strong> if this is a new patient.</p>
                        </div>
                        <div style={{ padding: '16px 28px', borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                            <button className={btnG} onClick={() => setShowDup(false)}>Cancel</button>
                            <button className={btnS} onClick={() => { setShowDup(false); toast('Duplicate override confirmed', 'warn'); setTimeout(complete, 600); }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 17, height: 17 }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>Register Anyway
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── TOASTS ── */}
            <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 2000, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {toasts.map(t => (
                    <div key={t.id} className="animate-toast-in" style={{ background: '#111827', color: '#fff', padding: '14px 20px', borderRadius: 10, fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 10px 15px -3px rgba(0,0,0,.08)', maxWidth: 400 }}>
                        {t.type === 'ok' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 18, height: 18, flexShrink: 0, color: '#22c55e' }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>}
                        {t.type === 'bad' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 18, height: 18, flexShrink: 0, color: '#ef4444' }}><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>}
                        {t.type === 'warn' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: 18, height: 18, flexShrink: 0, color: '#f59e0b' }}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>}
                        <span>{t.msg}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
