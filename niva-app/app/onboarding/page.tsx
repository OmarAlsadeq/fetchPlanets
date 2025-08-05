'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

export default function Step1Page() {
  const router = useRouter();

  const [zip, setZip] = useState('');
  const [dob, setDob] = useState('');
  const [productTypes, setProductTypes] = useState<string[]>([]);
  const [methods, setMethods] = useState<string[]>([]);
  const [times, setTimes] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);

  const toggle = (item: string, list: string[], setter: (val: string[]) => void) => {
    setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  const isValid =
    zip.trim() !== '' &&
    dob.trim() !== '' &&
    productTypes.length > 0 &&
    methods.length > 0 &&
    times.length > 0;

  const handleContinue = () => {
    setTouched(true);
    if (isValid) router.push('/onboarding/step2');
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Step 1: Basic Preferences</h1>

      <div className="mb-6">
        <label className="block mb-1 font-medium">Zip Code</label>
        <Input value={zip} onChange={(e) => setZip(e.target.value)} placeholder="e.g., 64111" />
      </div>

      <div className="mb-6">
        <label className="block mb-1 font-medium">Date of Birth</label>
        <Input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
      </div>

      <div className="mb-6">
        <label className="block mb-2 font-medium">What product types are you interested in?</label>
        <div className="grid grid-cols-2 gap-2">
          {['Flower', 'Edibles', 'Vapes', 'Concentrates', 'Topicals'].map((type) => (
            <label key={type} className="flex items-center gap-2">
              <Checkbox
                checked={productTypes.includes(type)}
                onCheckedChange={() => toggle(type, productTypes, setProductTypes)}
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block mb-2 font-medium">Preferred method of consumption</label>
        <div className="grid grid-cols-2 gap-2">
          {['Bong', 'Wrap', 'Pre-roll', 'Dabs'].map((method) => (
            <label key={method} className="flex items-center gap-2">
              <Checkbox
                checked={methods.includes(method)}
                onCheckedChange={() => toggle(method, methods, setMethods)}
              />
              <span>{method}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block mb-2 font-medium">When do you usually use cannabis?</label>
        <div className="grid grid-cols-2 gap-2">
          {['Morning', 'Afternoon', 'Evening', 'Before Bed'].map((time) => (
            <label key={time} className="flex items-center gap-2">
              <Checkbox
                checked={times.includes(time)}
                onCheckedChange={() => toggle(time, times, setTimes)}
              />
              <span>{time}</span>
            </label>
          ))}
        </div>
      </div>

      {touched && !isValid && (
        <p className="text-red-500 text-sm mt-2">
          Please complete all fields before continuing.
        </p>
      )}

      <div className="flex justify-end">
        <Button onClick={handleContinue} disabled={!isValid}>
          Continue
        </Button>
      </div>
    </div>
  );
}
