'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';

interface Deal {
  id: string;
  title: string;
  description: string;
  price: string;
  tags: string[];
  boosted: boolean;
}
export default function DealsPage() {
  const { addToCart } = useCart();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [search, setSearch] = useState('');
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sort, setSort] = useState<'Newest' | 'PriceLow' | 'PriceHigh'>('Newest');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDeals();
  }, [sort]);

  const fetchDeals = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (sort === 'PriceLow') params.set('sort', 'PriceLow');
    if (sort === 'PriceHigh') params.set('sort', 'PriceHigh');
    // 'Newest' is default
    const res = await fetch(`/api/deals?${params.toString()}`);
    const data = await res.json();
    setDeals(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const orderDeal = async (id: string) => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dealId: id }),
    });
    if (res.ok) {
      alert('✅ Order placed!');
    } else {
      const err = await res.json().catch(() => null);
      alert(`❌ ${err?.error || 'Failed to place order'}`);
    }
  };

  const filtered = deals
    .filter((d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase())
    )
    .filter((d) =>
      activeTags.length === 0 || activeTags.every((t) => d.tags.includes(t))
    );

  const allTags = Array.from(new Set(deals.flatMap((d) => d.tags)));
  

  return (
    <div className="min-h-screen bg-white">

      <main className="p-6 max-w-6xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold">All Deals</h1>

        <div className="flex flex-col md:flex-row gap-4">
          <Input
            placeholder="Search deals…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            className="border px-3 py-2 rounded"
          >
            <option value="Newest">Newest</option>
            <option value="PriceLow">Price Low–High</option>
            <option value="PriceHigh">Price High–Low</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Badge
              key={tag}
              variant={activeTags.includes(tag) ? 'secondary' : 'outline'}
              onClick={() => toggleTag(tag)}
              className="cursor-pointer"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {loading ? (
          <p>Loading deals…</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((deal) => (
              <Card key={deal.id} className="p-4 flex flex-col">
                <div className="flex justify-between items-start">
                  <h2 className="font-semibold">{deal.title}</h2>
                  {deal.boosted && (
                    <Badge variant="destructive" className="text-sm">
                      Boosted
                    </Badge>
                  )}
                </div>
                <p className="text-sm my-2 flex-1">{deal.description}</p>
                <p className="font-bold">{deal.price}</p>

                <div className="flex flex-wrap gap-1 mt-2">
                  {deal.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
                <Button onClick={() => addToCart(deal)}>
                   Add to Bag
                </Button>

                <Button
                  className="mt-4 self-start"
                  onClick={() => orderDeal(deal.id)}
                >
                  Order
                </Button>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
