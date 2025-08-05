// app/api/admin/stats/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const [dealCount, userCount, orderCount, dispensaryCount] = await Promise.all([
      prisma.deal.count(),
      prisma.user.count(),
      prisma.order.count(),
      prisma.dispensary.count(),
    ]);

    return NextResponse.json({
      dealCount,
      userCount,
      orderCount,
      dispensaryCount,
    });
  } catch (error) {
    console.error('[ADMIN_STATS]', error);
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
