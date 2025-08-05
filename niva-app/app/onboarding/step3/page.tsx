'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';

export default function Step3Page() {
  const router = useRouter();

  const [sensitivities, setSensitivities] = useState<string[]>([]);
  const [avoid, setAvoid] = useState('');
  const [preferences, setPreferences] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);

  const toggle = (item: string, list: string[], setter: (val: string[]) => void) => {
    setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const isValid = sensitivities.length > 0 && avoid.trim() !== '' && preferences.length > 0;

  const handleContinue = () => {
    setTouched(true);
    if (isValid) {
      router.push('/onboarding/step4');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Step 3: Sensitivities & Preferences</h1>

      <div className="mb-6">
        <label className="block font-medium mb-2">
          Have you had any negative reactions?
        </label>
        <div className="grid grid-cols-2 gap-2">
          {['Paranoia', 'Anxiety', 'Grogginess', 'Dry mouth', 'Headaches'].map((symptom) => (
            <label key={symptom} className="flex items-center gap-2">
              <Checkbox
                checked={sensitivities.includes(symptom)}
                onCheckedChange={() => toggle(symptom, sensitivities, setSensitivities)}
              />
              <span>{symptom}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-1">Products or ingredients to avoid</label>
        <Input
          placeholder="e.g., Anything with artificial flavors"
          value={avoid}
          onChange={(e) => setAvoid(e.target.value)}
        />
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-2">Shopping preferences</label>
        <div className="grid grid-cols-2 gap-2">
          {['In-store pickup', 'Delivery', 'Discounts', 'Rewards programs'].map((pref) => (
            <label key={pref} className="flex items-center gap-2">
              <Checkbox
                checked={preferences.includes(pref)}
                onCheckedChange={() => toggle(pref, preferences, setPreferences)}
              />
              <span>{pref}</span>
            </label>
          ))}
        </div>
      </div>

      {touched && !isValid && (
        <p className="text-red-500 text-sm mt-2">Please complete all fields to continue.</p>
      )}

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => router.back()}>
          Back
        </Button>
        <Button onClick={handleContinue} disabled={!isValid}>
          Continue
        </Button>
      </div>
    </div>
  );
}
