// app/dispensaries/[id]/menu/page.tsx
export const dynamic = 'force-dynamic'; 

import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

type Props = {
  params: { id: string };
};

export default async function MenuPage({ params }: Props) {
  const dispensary = await prisma.dispensary.findUnique({
    where: { id: params.id },
  });

  if (!dispensary) return notFound();

  const menuItems = await prisma.menuItem.findMany({
    where: { dispensaryId: params.id },
    orderBy: { name: 'asc' },
  });

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Menu: {dispensary.name}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {menuItems.map((item) => (
          <div key={item.id} className="border p-4 rounded bg-white shadow-sm">
            <h2 className="font-semibold text-lg">{item.name}</h2>
            <p className="text-sm text-gray-600 capitalize">{item.category}</p>
            <p className="text-sm mt-1">THC: {item.thcPercent}% | CBD: {item.cbdPercent}%</p>
            <p className="font-medium text-green-700 mt-2">${item.price.toFixed(2)}</p>
            {!item.inStock && (
              <p className="text-red-500 text-xs mt-1">Out of stock</p>
            )}
            <p className="text-sm text-gray-500 mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
