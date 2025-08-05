'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';

export default function Step4Page() {
  const router = useRouter();

  const [goals, setGoals] = useState<string[]>([]);
  const [medicalReason, setMedicalReason] = useState('');
  const [preferredTime, setPreferredTime] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);

  const toggle = (item: string, list: string[], setter: (val: string[]) => void) => {
    setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const isValid = goals.length > 0 && preferredTime.length > 0;

  const handleContinue = () => {
    setTouched(true);
    if (isValid) {
      router.push('/onboarding/step5');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Step 4: Personal Goals & Use Context</h1>

      <div className="mb-6">
        <label className="block font-medium mb-2">What are your primary goals for using cannabis?</label>
        <div className="grid grid-cols-2 gap-2">
          {['Sleep', 'Pain relief', 'Anxiety', 'Creativity', 'Focus', 'Appetite'].map((goal) => (
            <label key={goal} className="flex items-center gap-2">
              <Checkbox
                checked={goals.includes(goal)}
                onCheckedChange={() => toggle(goal, goals, setGoals)}
              />
              <span>{goal}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-1">Is there a medical condition you're using cannabis for?</label>
        <Textarea
          placeholder="Optional — e.g., chronic back pain, insomnia"
          value={medicalReason}
          onChange={(e) => setMedicalReason(e.target.value)}
        />
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-2">When do you typically consume?</label>
        <div className="grid grid-cols-2 gap-2">
          {['Morning', 'Afternoon', 'Evening', 'Weekends only', 'Before bed', 'Social events'].map((time) => (
            <label key={time} className="flex items-center gap-2">
              <Checkbox
                checked={preferredTime.includes(time)}
                onCheckedChange={() => toggle(time, preferredTime, setPreferredTime)}
              />
              <span>{time}</span>
            </label>
          ))}
        </div>
      </div>

      {touched && !isValid && (
        <p className="text-red-500 text-sm mt-2">Please complete all required fields to continue.</p>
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
