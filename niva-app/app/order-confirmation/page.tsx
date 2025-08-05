// app/order-confirmation/page.tsx
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: { orderId?: string };
}) {
  const { orderId } = searchParams;

  if (!orderId) return notFound();

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { deal: true },
  });

  if (!order) return notFound();

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-green-600 mb-4">
        ✅ Thanks for your order!
      </h1>
      <div className="bg-gray-100 p-4 rounded shadow-md text-center space-y-2">
        <p className="text-lg font-semibold">{order.deal.title}</p>
        <p className="text-gray-600">{order.deal.description}</p>
        <p className="font-bold">{order.deal.price}</p>
        <p className="text-sm text-gray-400">Order ID: {order.id}</p>
        <p className="text-sm text-gray-400">
          Placed: {new Date(order.createdAt).toLocaleString()}
        </p>
        <p className="text-blue-600 font-medium">
          🎉 Points Earned: {order.pointsEarned}
        </p>
      </div>
    </div>
  );
}
