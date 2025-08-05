'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminOrderScanPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [verifying, setVerifying] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await fetch('/api/orders');
    const data = await res.json();
    setOrders(data);
  };

  const verifyAndCompleteOrder = async (orderId: string) => {
    setVerifying(true);
    try {
      await axios.patch(`/api/orders/${orderId}`);
      setCompletedOrderId(orderId);
      fetchOrders(); // Refresh orders
    } catch (err) {
      console.error('Verification failed', err);
    }
    setVerifying(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6">🧾 Scan Orders (Staff View)</h1>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-900 text-left">
          <tr>
            <th className="p-2">Order ID</th>
            <th className="p-2">User</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t">
              <td className="p-2 text-sm text-gray-900">{order.id}</td>
              <td className="p-2 text-sm text-gray-900">{order.user?.email || 'N/A'}</td>
              <td className="p-2 text-sm text-gray-900">
                {order.status === 'completed' ? '✅ Completed' : '🕒 Pending'}
              </td>
              <td className="p-2 text-sm text-gray-900">
                {order.status === 'pending' ? (
                  <button
                    onClick={() => verifyAndCompleteOrder(order.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded disabled:opacity-50"
                    disabled={verifying}
                  >
                    {verifying ? 'Verifying...' : 'Mark as Completed'}
                  </button>
                ) : (
                  '—'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {completedOrderId && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">
          ✅ Order {completedOrderId} marked as completed!
        </div>
      )}
    </div>
  );
}
