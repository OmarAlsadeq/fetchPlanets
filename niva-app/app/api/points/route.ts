import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const total = await prisma.order.aggregate({
    _sum: { pointsEarned: true },
    where: { userId: session.user.id, status: 'completed' },
  });

  return NextResponse.json({ total: total._sum.pointsEarned || 0 });
}
