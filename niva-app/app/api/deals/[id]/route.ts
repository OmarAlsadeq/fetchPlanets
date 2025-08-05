import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET a specific deal (optional)
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const deal = await prisma.deal.findUnique({
    where: { id: params.id },
  });
  return NextResponse.json(deal);
}

// UPDATE a deal
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const data = await req.json();
  const updated = await prisma.deal.update({
    where: { id: params.id },
    data: {
      title: data.title,
      description: data.description,
      price: data.price,
      tags: data.tags,
    },
  });
  return NextResponse.json(updated);
}

// ✅ Updated DELETE method
export async function DELETE(
    request: Request,
    context: { params: { id: string } }
  ) {
    const { id } = context.params;
  
    try {
      const deleted = await prisma.deal.delete({
        where: { id },
      });
  
      return NextResponse.json(deleted);
    } catch (error) {
      console.error('DELETE /api/deals/:id error:', error);
      return NextResponse.json(
        { error: 'Failed to delete deal' },
        { status: 500 }
      );
    }
  }
  