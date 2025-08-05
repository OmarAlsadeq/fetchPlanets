'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

const ALL_TAGS = [
  'Edibles', 'Sativa', 'Indica', 'Hybrid', 'Pre-roll',
  'Flower', 'Tincture', 'High Dose', 'CBD',
  'Drinkable', 'Capsule', 'Concentrate', '< $30', '< $20'
];

export default function EditDealPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    tags: [] as string[],
    boosted: false,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDeal = async () => {
      try {
        const res = await fetch(`/api/deals/${id}`);
        if (!res.ok) throw new Error('Failed to fetch deal');
        const match = await res.json();
        setForm({
          title: match.title,
          description: match.description,
          price: match.price,
          tags: match.tags || [],
          boosted: match.boosted || false,
        });
      } catch (error) {
        console.error(error);
        alert('Error loading deal data.');
      }
    };
    if (id) fetchDeal();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleTag = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/deals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Update failed');
      router.push('/admin/deals');
    } catch (err) {
      console.error(err);
      alert('Failed to update deal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Card className="p-6 max-w-xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold mb-4">Edit Deal</h1>

        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            required
          />
        </div>

        <div>
          <Label htmlFor="price">Price</Label>
          <Input
            id="price"
            name="price"
            type="text"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <Label className="block mb-2">Tags</Label>
          <div className="flex flex-wrap gap-3">
            {ALL_TAGS.map((tag) => (
              <label key={tag} className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={form.tags.includes(tag)}
                  onCheckedChange={() => toggleTag(tag)}
                />
                {tag}
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <Checkbox
            checked={form.boosted}
            onCheckedChange={() =>
              setForm((prev) => ({ ...prev, boosted: !prev.boosted }))
            }
          />
          <Label>Boosted Deal</Label>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full mt-4"
        >
          {loading ? 'Updating...' : 'Update Deal'}
        </Button>
      </Card>
    </div>
  );
}
