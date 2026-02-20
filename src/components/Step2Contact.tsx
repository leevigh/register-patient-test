import type { FormData, FieldErrors } from '../pages/RegisterPatient';
import { FormField, Input, Select, Card, CardHeader, CardFooter, Divider, btnPrimary, btnSecondary } from './ui';

const nigerianStates = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa',
    'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo',
    'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'];

interface Props {
    form: FormData;
    errors: FieldErrors;
    setField: (f: keyof FormData, v: string | null) => void;
    onBack: () => void;
    onNext: () => void;
}

export default function Step2Contact({ form, errors, setField, onBack, onNext }: Props) {
    return (
        <Card>
            <CardHeader
                iconClass="bg-[#eff6ff] text-[#2563eb]"
                icon={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />}
                title="Contact & Address"
                desc="How to reach the patient and their location"
            />

            <div className="px-8 pt-7 pb-8">
                <div className="grid grid-cols-3 gap-x-6 gap-y-5 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">

                    <FormField id="phone" label="Phone Number" required errors={errors}
                        hint="Nigerian format: 080XXXXXXXX or +234XXXXXXXXXX">
                        <Input id="phone" type="tel" placeholder="e.g. 08012345678" value={form.phone}
                            hasError={!!errors.phone} onChange={e => setField('phone', e.target.value)} />
                    </FormField>

                    <FormField id="phone2" label="Alt. Phone" errors={errors}>
                        <Input id="phone2" type="tel" placeholder="Secondary number (optional)" value={form.phone2}
                            onChange={e => setField('phone2', e.target.value)} />
                    </FormField>

                    <FormField id="email" label="Email Address" errors={errors}>
                        <Input id="email" type="email" placeholder="e.g. patient@email.com" value={form.email}
                            onChange={e => setField('email', e.target.value)} />
                    </FormField>

                    <Divider label="Address" />

                    <FormField id="address" label="Street Address" required errors={errors} className="col-span-2 max-[900px]:col-span-full">
                        <Input id="address" placeholder="e.g. 24 Allen Avenue" value={form.address}
                            hasError={!!errors.address} onChange={e => setField('address', e.target.value)} />
                    </FormField>

                    <FormField id="landmark" label="Landmark" errors={errors}>
                        <Input id="landmark" placeholder="e.g. Opposite GTBank" value={form.landmark}
                            onChange={e => setField('landmark', e.target.value)} />
                    </FormField>

                    <FormField id="city" label="City / Town" required errors={errors}>
                        <Input id="city" placeholder="e.g. Ikeja" value={form.city}
                            hasError={!!errors.city} onChange={e => setField('city', e.target.value)} />
                    </FormField>

                    <FormField id="lga" label="LGA" errors={errors}>
                        <Input id="lga" placeholder="e.g. Ikeja LGA" value={form.lga}
                            onChange={e => setField('lga', e.target.value)} />
                    </FormField>

                    <FormField id="state" label="State" required errors={errors}>
                        <Select id="state" value={form.state} hasError={!!errors.state}
                            onChange={e => setField('state', e.target.value)}>
                            <option value="">Select state</option>
                            {nigerianStates.map(s => <option key={s}>{s}</option>)}
                        </Select>
                    </FormField>
                </div>
            </div>

            <CardFooter>
                <button className={btnSecondary} onClick={onBack}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]"><polyline points="15 18 9 12 15 6" /></svg>
                    Back
                </button>
                <button className={btnPrimary} onClick={onNext}>
                    Continue
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-[17px] h-[17px]"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
            </CardFooter>
        </Card>
    );
}
