import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';


export async function GET() {
  try {
    const deals = await prisma.deal.findMany({
      select: { tags: true },
    });

    // Flatten and deduplicate all tags
    const uniqueTags = Array.from(
      new Set(deals.flatMap((deal) => deal.tags))
    );

    return NextResponse.json(uniqueTags);
  } catch (error) {
    console.error('Error fetching tags:', error);
    return NextResponse.json({ error: 'Failed to fetch tags' }, { status: 500 });
  }
}
