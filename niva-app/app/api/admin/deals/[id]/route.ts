import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { prisma } from '@/lib/prisma';

const secret = process.env.NEXTAUTH_SECRET!;

// DELETE: Remove a deal, ensuring it belongs to the admin's dispensary
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const token = await getToken({ req, secret });
  if (!token?.sub || token.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const deal = await prisma.deal.findUnique({ where: { id: params.id } });
  if (!deal) {
    return NextResponse.json({ error: 'Deal not found' }, { status: 404 });
  }

  const admin = await prisma.user.findUnique({
    where: { id: token.sub as string },
    select: { dispensaryId: true },
  });
  if (deal.dispensaryId !== admin?.dispensaryId) {
    return NextResponse.json({ error: 'Not allowed to delete this deal' }, { status: 403 });
  }

  await prisma.deal.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}

// PUT: Update a deal, ensuring it belongs to the admin's dispensary
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const token = await getToken({ req, secret });
  if (!token?.sub || token.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const { title, description, price, tags } = await req.json();

  const existing = await prisma.deal.findUnique({ where: { id: params.id } });
  if (!existing) {
    return NextResponse.json({ error: 'Deal not found' }, { status: 404 });
  }

  const admin = await prisma.user.findUnique({
    where: { id: token.sub as string },
    select: { dispensaryId: true },
  });
  if (existing.dispensaryId !== admin?.dispensaryId) {
    return NextResponse.json({ error: 'Not allowed to update this deal' }, { status: 403 });
  }

  const updated = await prisma.deal.update({
    where: { id: params.id },
    data: { title, description, price, tags },
  });
  return NextResponse.json(updated);
}
