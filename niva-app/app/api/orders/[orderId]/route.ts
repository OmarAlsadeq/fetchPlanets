import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function PATCH(
  req: Request,
  context: { params: { orderId: string } }
) {
  const { orderId } = context.params;

  const order = await prisma.order.update({
    where: { id: orderId },
    data: { 
        status: 'completed',
        pointsEarned: 25,
    },
  });

  return NextResponse.json({ success: true, order });
}
