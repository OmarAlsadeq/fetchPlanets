// app/dashboard/orders/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return redirect("/api/auth/signin");
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { deal: true },
    orderBy: { createdAt: "desc" },
  });

  const totalPoints = orders.reduce(
    (sum, order) => sum + (order.pointsEarned || 0),
    0
  );

  return (
    <div className="min-h-screen p-6 bg-white">
      <h1 className="text-2xl font-bold mb-2">🧾 Your Order History</h1>
      <p className="text-blue-600 font-semibold mb-6">
        🎉 Total Points: {totalPoints}
      </p>

      {orders.length === 0 ? (
        <p className="text-gray-500">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border p-4 rounded-md shadow-sm bg-gray-50"
            >
              <h2 className="text-lg font-semibold">{order.deal.title}</h2>
              <p className="text-gray-500 text-sm">{order.deal.description}</p>
              <p className="font-medium text-black">{order.deal.price}</p>
              <div className="text-xs text-gray-400 mt-2">
                <p>🗓️ {new Date(order.createdAt).toLocaleString()}</p>
                <p>⭐ Points Earned: {order.pointsEarned}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
