import { PrismaClient, Role} from '@prisma/client';

const db = new PrismaClient();

async function seedDatabase(): Promise<void> {
  console.log('🌱 Comenzando la carga inicial de datos...');

  // Lista de tenats a crear según referencia
  const listatenats = [
    { id: 1, name: 'Tech Solutions' },
    { id: 2, name: 'Marketing Pro' },
    { id: 3, name: 'Consulting Exp' },
  ];

  for (const tenatItem of listatenats) {
    // Upsert: crea el tenat si no existe, si existe no hace cambios
    const tenatCreado = await db.tenat.upsert({
      where: { id: tenatItem.id },
      update: {},
      create: {
        name: tenatItem.name,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    // Generar dos cuentas de usuario por cada tenat
    const cuentas = [
      {
        email: `admin_${tenatCreado.id}@example.com`,
        name: `Admin ${tenatCreado.name}`,
        password: 'admin123',
        telephone: '8888-0000',
        role: Role.ADMIN,
        tenatId: tenatCreado.id,
      },
      {
        email: `user_${tenatCreado.id}@example.com`,
        name: `User ${tenatCreado.name}`,
        password: 'user123',
        telephone: '8888-1111',
        role: Role.USER,
        tenatId: tenatCreado.id,
      },
    ];

    for (const cuenta of cuentas) {
      await db.user.upsert({
        where: { email: cuenta.email },
        update: {},
        create: cuenta,
      });
    }
  }

  console.log('✅ Datos iniciales insertados correctamente');
}

seedDatabase()
  .catch((error) => {
    console.error('❌ Ocurrió un error durante el seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
