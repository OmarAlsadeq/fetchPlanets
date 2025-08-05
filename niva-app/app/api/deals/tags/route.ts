import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  const deals = await prisma.deal.findMany({
    select: { tags: true },
  });

  const tagSet = new Set<string>();

  for (const deal of deals) {
    for (const tag of deal.tags as string[]) {
      tagSet.add(tag);
    }
  }

  return NextResponse.json(['All', ...Array.from(tagSet)]);
}
