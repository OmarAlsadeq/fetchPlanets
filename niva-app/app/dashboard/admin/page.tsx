'use client';

import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import Link from 'next/link';

interface Stat {
  label: string;
  value: number;
}

interface Deal {
  id: string;
  title: string;
  price: string;
}

const StatCard = ({ label, value }: Stat) => (
  <Card className="p-4">
    <h2 className="text-lg font-semibold mb-2">{label}</h2>
    <p className="text-2xl font-bold text-blue-600">{value}</p>
  </Card>
);

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    dealCount: 0,
    userCount: 0,
    orderCount: 0,
    dispensaryCount: 0,
  });
  const [deals, setDeals] = useState<Deal[]>([]);
  const [dealsError, setDealsError] = useState<string | null>(null);

 useEffect(() => {
  if (status === 'loading') return;
  const role = session?.user?.role;
  if (!session || (role !== 'admin' && role !== 'superadmin')) {
    router.push('/');
    return;
  }

  // Fetch analytics stats *with* credentials
  fetch('/api/admin/stats', {
    credentials: 'include',
  })
    .then(res => res.json())
    .then(data => setStats(data))
    .catch(err => console.error('Error loading stats:', err));

  // Fetch deals *with* credentials
  fetch('/api/admin/deals', {
    credentials: 'include',
  })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      if (Array.isArray(data)) setDeals(data);
      else throw new Error(data.error || 'Unexpected response');
    })
    .catch(err => {
      console.error('Error loading deals:', err);
      setDealsError(err.message);
    });
}, [session, status, router]);


  if (status === 'loading') return <p className="p-4">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        
      </header>

      <Tabs defaultValue="analytics" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="deals">Manage Deals</TabsTrigger>
          {session?.user.role === 'superadmin' && <TabsTrigger value="switch">Switch Dispensary</TabsTrigger>}
        </TabsList>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Deals" value={stats.dealCount} />
            <StatCard label="Total Users" value={stats.userCount} />
            <StatCard label="Total Orders" value={stats.orderCount} />
            <StatCard label="Total Dispensaries" value={stats.dispensaryCount} />
          </div>
        </TabsContent>

        <TabsContent value="deals">
          <Card className="p-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">Your Deals</h2>
              <Button onClick={() => router.push('/admin/deals/new')}>+ New Deal</Button>
            </div>
            {dealsError && (
              <p className="text-red-500">Error loading deals: {dealsError}</p>
            )}
            {!dealsError && (
              <ul className="space-y-3">
                {deals.map((deal) => (
                  <li
                    key={deal.id}
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{deal.title}</p>
                      <p className="text-sm text-gray-500">{deal.price}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/admin/deals/edit/${deal.id}`}>Edit</Link>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          if (confirm('Delete this deal?')) {
                            fetch(`/api/admin/deals/${deal.id}`, { method: 'DELETE' })
                              .then((res) => {
                                if (res.ok) setDeals((prev) => prev.filter((d) => d.id !== deal.id));
                                else alert('Failed to delete deal');
                              })
                              .catch(() => alert('Failed to delete deal'));
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </TabsContent>

        {/* Switch Dispensary tab unchanged */}
      </Tabs>
    </div>
  );
}
