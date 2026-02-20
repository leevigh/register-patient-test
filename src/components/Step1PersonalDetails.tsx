import { useRef, useState } from 'react';
import type { FormData, FieldErrors } from '../pages/RegisterPatient';
import { FormField, Input, Select, Card, CardHeader, CardFooter, Divider, btnPrimary, btnGhost } from './ui';

interface Props {
    form: FormData;
    errors: FieldErrors;
    setField: (f: keyof FormData, v: string | null) => void;
    onCancel: () => void;
    onNext: () => void;
}

function calcAge(dob: string): string {
    if (!dob) return '';
    const t = new Date(), d = new Date(dob);
    let y = t.getFullYear() - d.getFullYear();
    let m = t.getMonth() - d.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < d.getDate())) { y--; m += 12; }
    if (t.getDate() < d.getDate()) m--;
    if (m < 0) m = 0;
    if (y < 1) return `${m} month${m !== 1 ? 's' : ''} old`;
    if (y < 5) return `${y} yr${y !== 1 ? 's' : ''} ${m} mo`;
    return `${y} years old`;
}

export default function Step1PersonalDetails({ form, errors, setField, onCancel, onNext }: Props) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(form.photo);

    function handleFile(file: File) {
        if (!['image/jpeg', 'image/png'].includes(file.type)) { alert('Only JPG/PNG accepted'); return; }
        if (file.size > 5e6) { alert('Photo must be under 5MB'); return; }
        const r = new FileReader();
        r.onload = e => {
            const src = e.target?.result as string;
            setPhotoPreview(src);
            setField('photo', src);
        };
        r.readAsDataURL(file);
    }

    function removePhoto() {
        setPhotoPreview(null);
        setField('photo', null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    }

    const ageLabel = calcAge(form.dob);
    const today = new Date().toISOString().split('T')[0];

    return (
        <Card>
            <CardHeader
                iconClass="bg-[#f0fdf4] text-[#16a34a]"
                icon={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>}
                title="Personal Details"
                desc="Basic patient identification information"
            />

            <div className="px-8 pt-7 pb-8">
                <div className="grid grid-cols-3 gap-x-6 gap-y-5 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">

                    {/* Photo area */}
                    <div
                        className="col-span-full grid grid-cols-[auto_1fr] gap-6 p-5 px-6 bg-[#fcfcfd] border-[1.5px] border-[#f3f4f6] rounded-[14px] max-[900px]:grid-cols-1"
                        onDragOver={e => e.preventDefault()}
                        onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
                    >
                        {/* Left: avatar + buttons */}
                        <div className="flex flex-col items-center gap-3">
                            <div className={`w-[100px] h-[100px] rounded-[20px] bg-[#f3f4f6] flex items-center justify-center text-[#9ca3af] overflow-hidden border-3 transition-colors duration-150 ${photoPreview ? 'border-[#86efac] border-[3px]' : 'border-[3px] border-[#e5e7eb]'}`}>
                                {photoPreview
                                    ? <img src={photoPreview} alt="Photo" className="w-full h-full object-cover" />
                                    : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-9 h-9"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                }
                            </div>
                            <div className="flex gap-1.5">
                                <label
                                    htmlFor="phIn"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-[12px] font-semibold border-[1.5px] border-[#16a34a] bg-[#16a34a] text-white cursor-pointer transition-all duration-150 hover:bg-[#15803d]"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                                    Upload
                                </label>
                                <input ref={fileInputRef} type="file" id="phIn" accept="image/jpeg,image/png" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
                                {photoPreview && (
                                    <button onClick={removePhoto} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[10px] text-[12px] font-semibold border-[1.5px] border-[#e5e7eb] bg-white text-[#dc2626] transition-all duration-150 hover:bg-[#fef2f2] hover:border-[#fecaca]">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                    </button>
                                )}
                            </div>
                            <div className="text-[11px] text-[#9ca3af] text-center">JPG/PNG · Max 5MB</div>
                        </div>

                        {/* Right: name fields mini grid */}
                        <div className="grid grid-cols-2 gap-x-[22px] gap-y-[18px] content-start max-[640px]:grid-cols-1">
                            <FormField id="firstName" label="First Name" required errors={errors}>
                                <Input id="firstName" placeholder="e.g. Adebayo" value={form.firstName} hasError={!!errors.firstName} onChange={e => setField('firstName', e.target.value)} />
                            </FormField>
                            <FormField id="lastName" label="Last Name" required errors={errors}>
                                <Input id="lastName" placeholder="e.g. Ogundimu" value={form.lastName} hasError={!!errors.lastName} onChange={e => setField('lastName', e.target.value)} />
                            </FormField>
                            <FormField id="middleName" label="Middle Name" errors={errors}>
                                <Input id="middleName" placeholder="Optional" value={form.middleName} onChange={e => setField('middleName', e.target.value)} />
                            </FormField>
                            <FormField id="title" label="Title" errors={errors}>
                                <Select id="title" value={form.title} onChange={e => setField('title', e.target.value)}>
                                    <option value="">Select</option>
                                    <option>Mr</option><option>Mrs</option><option>Miss</option>
                                    <option>Dr</option><option>Chief</option><option>Alhaji</option><option>Alhaja</option>
                                </Select>
                            </FormField>
                        </div>
                    </div>

                    <Divider label="Identity" />

                    <FormField id="dob" label="Date of Birth" required errors={errors}>
                        <div className="flex items-center gap-2">
                            <Input id="dob" type="date" max={today} value={form.dob} hasError={!!errors.dob}
                                onChange={e => setField('dob', e.target.value)} className="flex-1" />
                            {form.dob && (
                                <span className="inline-flex items-center bg-[#f0fdf4] text-[#15803d] text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap animate-badge-in">
                                    {ageLabel}
                                </span>
                            )}
                        </div>
                    </FormField>

                    <FormField id="gender" label="Gender" required errors={errors}>
                        <Select id="gender" value={form.gender} hasError={!!errors.gender} onChange={e => setField('gender', e.target.value)}>
                            <option value="">Select gender</option>
                            <option>Male</option><option>Female</option><option>Other</option>
                        </Select>
                    </FormField>

                    <FormField id="marital" label="Marital Status" errors={errors}>
                        <Select id="marital" value={form.marital} onChange={e => setField('marital', e.target.value)}>
                            <option value="">Select status</option>
                            <option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option>
                        </Select>
                    </FormField>

                    <FormField id="blood" label="Blood Group" errors={errors}>
                        <Select id="blood" value={form.blood} onChange={e => setField('blood', e.target.value)}>
                            <option value="">Select</option>
                            <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
                            <option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
                        </Select>
                    </FormField>

                    <FormField id="nationality" label="Nationality" errors={errors}>
                        <Input id="nationality" placeholder="e.g. Nigerian" value={form.nationality} onChange={e => setField('nationality', e.target.value)} />
                    </FormField>

                    <FormField id="religion" label="Religion" errors={errors}>
                        <Select id="religion" value={form.religion} onChange={e => setField('religion', e.target.value)}>
                            <option value="">Select</option>
                            <option>Christianity</option><option>Islam</option><option>Traditional</option>
                            <option>Other</option><option>Prefer not to say</option>
                        </Select>
                    </FormField>

                    <Divider label="Occupation" />

                    <FormField id="occupation" label="Occupation" errors={errors} className="col-span-2 max-[900px]:col-span-full">
                        <Input id="occupation" placeholder="e.g. Civil Engineer, Teacher, Trader" value={form.occupation} onChange={e => setField('occupation', e.target.value)} />
                    </FormField>

                    <FormField id="employer" label="Employer" errors={errors}>
                        <Input id="employer" placeholder="e.g. Federal Ministry of Works" value={form.employer} onChange={e => setField('employer', e.target.value)} />
                    </FormField>
                </div>
            </div>

            <CardFooter>
                <button className={btnGhost} onClick={onCancel}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    Cancel
                </button>
                <button className={btnPrimary} onClick={onNext}>
                    Continue
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
            </CardFooter>
        </Card>
    );
}
