import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';

interface Props {
  params: { id: string };
}

export default async function DispensaryMenuPage({ params }: Props) {
  const dispensary = await prisma.dispensary.findUnique({
    where: { id: params.id },
    include: { deals: true },
  });

  if (!dispensary) return notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">{dispensary.name}</h1>
      <p className="text-gray-500 mb-6">Showing all available deals</p>

      {dispensary.deals.length === 0 ? (
        <p className="text-sm text-gray-400">This dispensary has no active deals.</p>
      ) : (
        <ul className="space-y-4">
          {dispensary.deals.map((deal) => (
            <li key={deal.id} className="border rounded p-4 shadow-sm">
              <h2 className="font-semibold text-lg">{deal.title}</h2>
              <p className="text-sm text-gray-600">{deal.description}</p>
              <p className="text-green-600 font-medium mt-1">${deal.price}</p>
              {deal.tags?.length > 0 && (
                <p className="text-xs mt-2 text-gray-500">
                  Tags: {deal.tags.join(', ')}
                </p>
              )}
              {deal.boosted && (
                <p className="text-xs mt-1 inline-block bg-green-100 text-green-700 px-2 py-1 rounded">
                  Boosted Deal
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
