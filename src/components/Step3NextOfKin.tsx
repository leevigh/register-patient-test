import type { FormData, FieldErrors } from '../pages/RegisterPatient';
import { FormField, Input, Select, Card, CardHeader, CardFooter, btnPrimary, btnSecondary } from './ui';

interface Props {
    form: FormData;
    errors: FieldErrors;
    setField: (f: keyof FormData, v: string | null) => void;
    onBack: () => void;
    onSubmit: () => void;
}

export default function Step3NextOfKin({ form, errors, setField, onBack, onSubmit }: Props) {
    return (
        <Card>
            <CardHeader
                iconClass="bg-[#fffbeb] text-[#d97706]"
                icon={<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>}
                title="Next of Kin"
                desc="Emergency contact information"
            />

            <div className="px-8 pt-7 pb-8">
                <div className="grid grid-cols-3 gap-x-6 gap-y-5 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">

                    <FormField id="nokName" label="Full Name" required errors={errors}>
                        <Input id="nokName" placeholder="e.g. Ngozi Ogundimu" value={form.nokName}
                            hasError={!!errors.nokName} onChange={e => setField('nokName', e.target.value)} />
                    </FormField>

                    <FormField id="nokRel" label="Relationship" required errors={errors}>
                        <Select id="nokRel" value={form.nokRel} hasError={!!errors.nokRel}
                            onChange={e => setField('nokRel', e.target.value)}>
                            <option value="">Select relationship</option>
                            <option>Spouse</option><option>Parent</option><option>Child</option>
                            <option>Sibling</option><option>Other Relative</option><option>Friend</option><option>Guardian</option>
                        </Select>
                    </FormField>

                    <FormField id="nokPhone" label="Phone Number" required errors={errors}>
                        <Input id="nokPhone" type="tel" placeholder="e.g. 08098765432" value={form.nokPhone}
                            hasError={!!errors.nokPhone} onChange={e => setField('nokPhone', e.target.value)} />
                    </FormField>

                    <FormField id="nokEmail" label="Email" errors={errors}>
                        <Input id="nokEmail" type="email" placeholder="Optional" value={form.nokEmail}
                            onChange={e => setField('nokEmail', e.target.value)} />
                    </FormField>

                    <FormField id="nokAddr" label="Address" errors={errors} className="col-span-2 max-[900px]:col-span-full">
                        <Input id="nokAddr" placeholder="If different from patient's address" value={form.nokAddr}
                            onChange={e => setField('nokAddr', e.target.value)} />
                    </FormField>
                </div>
            </div>

            <CardFooter>
                <button className={btnSecondary} onClick={onBack}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]"><polyline points="15 18 9 12 15 6" /></svg>
                    Back
                </button>
                <button className={btnPrimary} onClick={onSubmit}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                        <line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" />
                    </svg>
                    Register Patient
                </button>
            </CardFooter>
        </Card>
    );
}
