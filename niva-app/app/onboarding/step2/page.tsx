'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

export default function Step2Page() {
  const router = useRouter();

  const [frequency, setFrequency] = useState('');
  const [dosage, setDosage] = useState('');
  const [ratios, setRatios] = useState<string[]>([]);
  const [effects, setEffects] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);

  const toggle = (item: string, list: string[], setter: (val: string[]) => void) => {
    setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const isValid =
    frequency.trim() !== '' &&
    dosage.trim() !== '' &&
    ratios.length > 0 &&
    effects.length > 0;

  const handleContinue = () => {
    setTouched(true);
    if (isValid) {
      router.push('/onboarding/step3');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Step 2: Usage Habits</h1>

      <div className="mb-6">
        <label className="block font-medium mb-2">How often do you consume?</label>
        <div className="grid grid-cols-2 gap-2">
          {['Daily', 'Few times a week', 'Occasionally', 'Rarely'].map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name="frequency"
                value={option}
                checked={frequency === option}
                onChange={() => setFrequency(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-2">Preferred dosage</label>
        <div className="grid grid-cols-2 gap-2">
          {['Light', 'Moderate', 'Heavy'].map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name="dosage"
                value={option}
                checked={dosage === option}
                onChange={() => setDosage(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-2">Preferred THC/CBD ratio</label>
        <div className="grid grid-cols-2 gap-2">
          {['High THC', 'Balanced', 'High CBD', 'Doesn’t matter'].map((r) => (
            <label key={r} className="flex items-center gap-2">
              <Checkbox
                checked={ratios.includes(r)}
                onCheckedChange={() => toggle(r, ratios, setRatios)}
              />
              <span>{r}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-2">Desired effects or goals</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            'Relaxation',
            'Sleep',
            'Creativity',
            'Focus',
            'Pain Relief',
            'Energy Boost',
            'Socializing',
            'Appetite Stimulation'
          ].map((effect) => (
            <label key={effect} className="flex items-center gap-2">
              <Checkbox
                checked={effects.includes(effect)}
                onCheckedChange={() => toggle(effect, effects, setEffects)}
              />
              <span>{effect}</span>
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
