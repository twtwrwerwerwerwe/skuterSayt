import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@moto-uz.com' },
    update: {},
    create: {
      email: 'admin@moto-uz.com',
      password: hashedPassword,
      role: 'SUPER_ADMIN'
    }
  });
  
  console.log('✅ Admin created:', admin.email);
  console.log('📝 Password: admin123');

  // Sample products
  const products = [
    {
      name: 'Honda CB500F 2024',
      slug: 'honda-cb500f-2024',
      description: 'Honda CB500F - mukammal shahar va yo\'l mototsikli. Yangi 2024 model.',
      price: 45000000,
      quantity: 5,
      images: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
        'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
        'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800'
      ],
      enginePower: '47 l.s.',
      country: 'Yaponiya',
      maxSpeed: '180 km/h',
      tireSize: '120/70-17 / 160/60-17',
      paymentMethods: ['cash', 'card', 'installment'],
      installmentPlans: [
        { months: 3, monthly: 15900000 },
        { months: 6, monthly: 8200000 },
        { months: 12, monthly: 4300000 }
      ]
    },
    {
      name: 'Yamaha NMAX 155',
      slug: 'yamaha-nmax-155',
      description: 'Yamaha NMAX 155 - premium skuter. Zamonaviy dizayn va yuqori sifat.',
      price: 28000000,
      quantity: 8,
      images: [
        'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=800',
        'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
      ],
      enginePower: '15 l.s.',
      country: 'Yaponiya',
      maxSpeed: '125 km/h',
      tireSize: '110/70-13 / 130/70-13',
      paymentMethods: ['cash', 'card', 'installment'],
      installmentPlans: [
        { months: 3, monthly: 9900000 },
        { months: 6, monthly: 5100000 },
        { months: 12, monthly: 2700000 }
      ]
    },
    {
      name: 'Kawasaki Z650',
      slug: 'kawasaki-z650',
      description: 'Kawasaki Z650 - kuchli va dinamik naked mototsikl.',
      price: 62000000,
      quantity: 3,
      images: [
        'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
        'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800'
      ],
      enginePower: '68 l.s.',
      country: 'Yaponiya',
      maxSpeed: '200 km/h',
      tireSize: '120/70-17 / 160/60-17',
      paymentMethods: ['cash', 'card', 'installment'],
      installmentPlans: [
        { months: 6, monthly: 11000000 },
        { months: 12, monthly: 5800000 },
        { months: 24, monthly: 3100000 }
      ]
    },
    {
      name: 'Honda PCX 160',
      slug: 'honda-pcx-160',
      description: 'Honda PCX 160 - qulay va tejamkor skuter kundalik foydalanish uchun.',
      price: 22000000,
      quantity: 12,
      images: [
        'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800',
        'https://images.unsplash.com/photo-1622185135505-2d795003994a?w=800',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
      ],
      enginePower: '16 l.s.',
      country: 'Yaponiya',
      maxSpeed: '120 km/h',
      tireSize: '110/70-14 / 130/70-13',
      paymentMethods: ['cash', 'card', 'installment'],
      installmentPlans: [
        { months: 3, monthly: 7800000 },
        { months: 6, monthly: 4100000 },
        { months: 12, monthly: 2200000 }
      ]
    }
  ];

  for (const p of products) {
    const { installmentPlans, ...productData } = p;
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        ...productData,
        installmentPlans: {
          create: installmentPlans
        }
      }
    });
    console.log(`✅ Product created: ${p.name}`);
  }

  console.log('\n🎉 Seed completed!');
  console.log('🔑 Admin login: admin@moto-uz.com / admin123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
