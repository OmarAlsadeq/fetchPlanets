// app/api/orders/route.ts
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const { dealId } = await req.json();

  if (!session?.user?.id || !dealId) {
    return NextResponse.json({ error: 'Unauthorized or missing dealId' }, { status: 401 });
  }

  const deal = await prisma.deal.findUnique({
    where: { id: dealId },
  });

  if (!deal) {
    return NextResponse.json({ error: 'Deal not found' }, { status: 404 });
  }

  // Extract numeric price (e.g. "$25" → 25)
  const priceValue = parseFloat(deal.price.replace(/[^0-9.]/g, ""));

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      dealId,
      pointsEarned: Math.floor(priceValue),
    },
  });

  return NextResponse.json(order);
}
