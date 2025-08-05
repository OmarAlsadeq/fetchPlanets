// app/dashboard/client/page.tsx
'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ClientDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [points, setPoints] = useState(0);
  const [wallets, setWallets] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;
    // Redirect if not authenticated or wrong role
    if (!session || session.user.role !== 'client') {
      router.push(session?.user.role === 'admin' ? '/dashboard/admin' : '/');
      return;
    }

    // Fetch loyalty points
    fetch('/api/points', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setPoints(data.total ?? 0))
      .catch(() => setPoints(0));

    // Fetch linked wallets
    fetch('/api/wallets', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        const arr = Array.isArray(data) ? data : data.wallets ?? [];
        setWallets(arr);
      })
      .catch(() => setWallets([]));
  }, [session, status, router]);

  const linkWallet = async () => {
    setLoading(true);
    await fetch('/api/wallets', { method: 'POST', credentials: 'include' });
    const res = await fetch('/api/wallets', { credentials: 'include' });
    const data = await res.json();
    const arr = Array.isArray(data) ? data : data.wallets ?? [];
    setWallets(arr);
    setLoading(false);
  };

  if (status === 'loading') return <p className="p-4">Loading...</p>;
  if (!session) {
    router.push('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Client Dashboard</h1>
      </header>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="wallets">Wallets</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="points">Points</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card className="p-4 mb-4">
            <h2 className="text-lg font-semibold mb-2">Welcome</h2>
            <p>Hello, {session.user.name || session.user.email} 👋</p>
            <p className="text-sm text-gray-500 mt-1">User ID: {session.user.id}</p>
          </Card>
        </TabsContent>

        <TabsContent value="wallets">
          <Card className="p-4 mb-4">
            <h2 className="text-lg font-semibold mb-2">Linked Wallets</h2>
            {wallets.length === 0 ? (
              <p className="text-gray-500 mb-2">No wallets linked yet.</p>
            ) : (
              <ul className="text-sm text-gray-700 mb-2">
                {wallets.map((w) => (
                  <li key={w.id}>
                    ✅ {w.provider} — <code>{w.token.slice(0, 8)}…</code>
                  </li>
                ))}
              </ul>
            )}
            <Button onClick={linkWallet} disabled={loading}>
              {loading ? 'Linking…' : 'Link Aeropay Wallet'}
            </Button>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card className="p-4 mb-4">
            <h2 className="text-lg font-semibold mb-2">Orders & Checkout</h2>
            <Link href="/deals" className="text-blue-500 underline block mb-2">
              Explore Deals →
            </Link>
            <Link href="/checkout">
              <Button>Checkout with NivaTap →</Button>
            </Link>
          </Card>
        </TabsContent>

        <TabsContent value="points">
          <Card className="p-4">
            <h2 className="text-lg font-semibold mb-2">Loyalty Points</h2>
            <p className="text-2xl font-bold">{points} points</p>
            <p className="text-sm text-gray-500">Earn more by ordering with NivaTap</p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
