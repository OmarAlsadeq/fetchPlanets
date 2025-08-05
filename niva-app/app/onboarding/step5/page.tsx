// app/onboarding/step5/page.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Step5Page() {
  const router = useRouter();

  const [budget, setBudget] = useState<string | null>(null);
  const [frequency, setFrequency] = useState<string | null>(null);
  const [openToNew, setOpenToNew] = useState<string | null>(null);
  const [isTouched, setIsTouched] = useState(false);

  const budgetOptions = ['$50 or less', '$100–$200', '$200–$400', '$400+'];
  const frequencyOptions = ['Weekly', 'Bi-weekly', 'Monthly', 'Only on special occasions'];
  const openOptions = ['Yes', 'No'];

  const canProceed = budget && frequency && openToNew;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Step 5: Lifestyle & Preferences</h1>

      <div className="mb-6">
        <label className="block font-medium mb-2">Monthly cannabis budget</label>
        <div className="space-y-2">
          {budgetOptions.map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name="budget"
                value={option}
                checked={budget === option}
                onChange={() => {
                  setBudget(option);
                  setIsTouched(true);
                }}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-2">How often do you buy cannabis products?</label>
        <div className="space-y-2">
          {frequencyOptions.map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name="frequency"
                value={option}
                checked={frequency === option}
                onChange={() => {
                  setFrequency(option);
                  setIsTouched(true);
                }}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block font-medium mb-2">Are you open to trying new strains or formats?</label>
        <div className="space-y-2">
          {openOptions.map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name="openToNew"
                value={option}
                checked={openToNew === option}
                onChange={() => {
                  setOpenToNew(option);
                  setIsTouched(true);
                }}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => router.back()}>
          Back
        </Button>
        <Button disabled={!canProceed} onClick={() => router.push('/dashboard/client')}>
          Finish
        </Button>
      </div>

      {!canProceed && isTouched && (
        <p className="text-red-500 text-sm mt-2">Please complete all fields to continue.</p>
      )}
    </div>
  );
}
