// app/api/deals/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { Prisma } from '@prisma/client'; // ✅ Import SortOrder enum
import { authOptions } from '../auth/[...nextauth]/route';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sort = searchParams.get("sort");
  const boosted = searchParams.get("boosted") === "true";
  const maxPrice = parseFloat(searchParams.get("maxPrice") || "");
  const tags = searchParams.getAll("tags");
  const dispensaryId = searchParams.get('dispensaryId');

  let where: Prisma.DealWhereInput = {};

  if (dispensaryId) {
  where.dispensaryId = dispensaryId;
}

  if (boosted) {
    where.boosted = true;
  }

  if (!isNaN(maxPrice) && maxPrice > 0) {
    where.price = {
      lte: maxPrice.toString(), // `price` is a string field in your model
    };
  }

  if (tags.length > 0) {
    where.tags = {
      hasSome: tags, // matches any tag from the array
    };
  }

  let orderBy: Prisma.DealOrderByWithRelationInput[] = [];

  if (sort === "PriceLow") {
    orderBy.push({ price: Prisma.SortOrder.asc });
  } else if (sort === "Boosted") {
    orderBy.push({ boosted: Prisma.SortOrder.desc });
  }

  orderBy.push({ createdAt: Prisma.SortOrder.desc });

  const deals = await prisma.deal.findMany({
    where,
    orderBy,
    include: {
      dispensary: true,
    },
  });

  return NextResponse.json(deals);
}

