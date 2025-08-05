import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { prisma } from '@/lib/prisma';

const secret = process.env.NEXTAUTH_SECRET!;

// GET: List all deals for the logged-in admin's dispensary
export async function GET(req: NextRequest) {
  const token = await getToken({ req, secret });
  if (!token?.sub || token.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const admin = await prisma.user.findUnique({
    where: { id: token.sub as string },
    select: { dispensaryId: true },
  });
  if (!admin?.dispensaryId) {
    return NextResponse.json({ error: 'No dispensary linked' }, { status: 400 });
  }

  const deals = await prisma.deal.findMany({
    where: { dispensaryId: admin.dispensaryId },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(deals);
}

// POST: Create a new deal under the admin's dispensary
export async function POST(req: NextRequest) {
  const token = await getToken({ req, secret });
  if (!token?.sub || token.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { title, description, price, tags } = await req.json();
  const admin = await prisma.user.findUnique({
    where: { id: token.sub as string },
    select: { dispensaryId: true },
  });
  if (!admin?.dispensaryId) {
    return NextResponse.json({ error: 'No dispensary linked' }, { status: 400 });
  }

  const deal = await prisma.deal.create({
    data: {
      title,
      description,
      price,
      tags,
      dispensaryId: admin.dispensaryId,
    },
  });
  return NextResponse.json(deal);
}
