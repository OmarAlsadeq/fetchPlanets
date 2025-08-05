import { PrismaClient } from '@prisma/client';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const prisma = new PrismaClient();

function randomBoosted() {
  return Math.random() < 0.4;
}

async function main() {
  // Seed test users
  const clientEmail = 'testclient@niva.app';
  await prisma.user.upsert({
    where: { email: clientEmail },
    update: { role: 'client' },
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Test Client',
      email: clientEmail,
      role: 'client',
      image: null,
      emailVerified: new Date(),
    },
  });

  const adminEmail = 'admin@niva.app';
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: 'admin' },
    create: {
      id: '00000000-0000-0000-0000-000000000002',
      name: 'Admin User',
      email: adminEmail,
      role: 'admin',
      image: null,
      emailVerified: new Date(),
    },
  });

  // Seed built-in sample deals
  await prisma.deal.createMany({
    data: [
      { title: 'Gummy Bears 100mg', description: 'Buy 1 Get 1 Free - Today Only', price: '$20', tags: ['Edibles', 'Sativa', '< $30'], boosted: randomBoosted() },
      { title: 'Purple Haze Pre-roll', description: '20% Off This Week', price: '$12', tags: ['Pre-roll', 'Hybrid', '< $20'], boosted: randomBoosted() },
      { title: 'Lemon Kush Eighth', description: 'Recommended for you', price: '$28', tags: ['Flower', 'Indica', '< $30'], boosted: randomBoosted() },
      // ... rest of your 20 static deals
    ],
  });

  // Load and seed mock JSON files
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);    

  const [dispensaries, menuItems, extraDeals] = await Promise.all([
  fs.readFile(path.join(__dirname, 'mock_dispensaries_kansas_city.json'), 'utf8'),
  fs.readFile(path.join(__dirname, 'mock_menu_items.json'), 'utf8'),
  fs.readFile(path.join(__dirname, 'mock_deals.json'), 'utf8'),
]).then(([d, m, e]) => [JSON.parse(d), JSON.parse(m), JSON.parse(e)]);


  console.log('Seeding mock dispensaries...');
  await prisma.dispensary.createMany({
     data: dispensaries,
     skipDuplicates: true,
   });

  console.log('Seeding mock menu items...');
  await prisma.menuItem.createMany({ data: menuItems });

  console.log('Seeding mock deals...');
  await prisma.deal.createMany({
  data: extraDeals.map((deal: { description: any; }) => ({
    ...deal,
    description: deal.description ?? 'No description provided',
  })),
  skipDuplicates: true,
});


  console.log('✅ Database seeded with test users, built-in deals, and mock dispensary data.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
