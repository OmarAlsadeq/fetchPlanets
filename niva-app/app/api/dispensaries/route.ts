import { prisma } from '@/lib/prisma';
import { NextResponse, NextRequest } from 'next/server';
import { Prisma } from '@prisma/client';

export async function GET() {
  const dispensaries = await prisma.dispensary.findMany({
    where: {
      location: {
        not: Prisma.JsonNull, // ✅ this is the correct way to exclude null JSON
      },
    },
  });

  return NextResponse.json(dispensaries);
}


export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, location } = body;

  if (!name || !location?.lat || !location?.lng) {
    return NextResponse.json({ error: 'Name and location are required' }, { status: 400 });
  }

  const dispensary = await prisma.dispensary.create({
    data: { name, location },
  });

  return NextResponse.json(dispensary);
}
