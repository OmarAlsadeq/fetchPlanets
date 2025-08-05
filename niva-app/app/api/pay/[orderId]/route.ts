import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  const order = await prisma.order.findUnique({
    where: { id: params.orderId },
    include: { user: true },
  });

  if (!order) {
    return NextResponse.json({ valid: false, message: 'Order not found' }, { status: 404 });
  }

  return NextResponse.json({
    valid: true,
    order: {
      id: order.id,
      userEmail: order.user.email,
      createdAt: order.createdAt,
      status: order.status,
    },
  });
}
