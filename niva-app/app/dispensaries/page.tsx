// app/dispensaries/page.tsx
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function DispensaryPage() {
  const dispensaries = await prisma.dispensary.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Dispensaries</h1>

      <div className="space-y-6">
        {dispensaries.map((disp) => (
          <div
            key={disp.id}
            className="border p-4 rounded-lg shadow-sm bg-white"
          >
            <h2 className="text-xl font-semibold">{disp.name}</h2>
            <p className="text-gray-600">{disp.address}, {disp.city}, {disp.state} {disp.zip}</p>
            <p className="text-sm text-gray-500">📍 Lat/Lng: {disp.latitude}, {disp.longitude}</p>
            <p className="text-sm text-gray-500">📞 {disp.phone} | 📧 {disp.email}</p>
            <Link
            href={`/dispensaries/${disp.id}/menu`}
            className="inline-block mt-3 text-blue-600 hover:underline text-sm font-medium"
            >
            View Menu →
            </Link>
            <div className="mt-2">
              <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                disp.isNivaPartner ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-500'
              }`}>
                {disp.isNivaPartner ? 'Niva Partner' : 'Not Partnered'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
