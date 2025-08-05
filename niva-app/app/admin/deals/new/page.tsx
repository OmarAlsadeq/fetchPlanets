'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

const tagOptions = [
  'Edibles',
  'Flower',
  'Sativa',
  'Indica',
  'Hybrid',
  'Pre-roll',
  'Vape',
  '< $20',
  '< $30',
  '< $50',
  'Tincture',
  'High Dose',
  'CBD',
  'Drinkable',
  'Capsule',
  'Concentrate',
];

export default function NewDealPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Protect route
  if (status === 'loading') return <p>Loading...</p>;
  if (!session || session.user.role !== 'admin') {
    router.push('/');
    return null;
  }

  const handleCheckboxChange = (tag: string) => {
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch('/api/admin/deals', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        description,
        price,
        tags,
      }),
    });

    setLoading(false);
    if (res.ok) {
      router.push('/dashboard/admin');
    } else {
      const data = await res.json().catch(() => null);
      alert(data?.error || 'Failed to post deal');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6">Post a New Deal</h1>
      <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
        <Card className="p-6 space-y-4">
          <div>
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div>
            <Label>Price</Label>
            <Input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="$25"
              required
            />
          </div>

          <div>
            <Label>Tags</Label>
            <div className="grid grid-cols-2 gap-2">
              {tagOptions.map((tag) => (
                <label key={tag} className="flex items-center gap-2">
                  <Checkbox
                    checked={tags.includes(tag)}
                    onCheckedChange={() => handleCheckboxChange(tag)}
                  />
                  {tag}
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Posting...' : 'Post Deal'}
          </Button>
        </Card>
      </form>
    </div>
  );
}
