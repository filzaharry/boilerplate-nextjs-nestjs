import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const roles = await prisma.role.findMany({
    where: { deleted_at: null }
  });
  console.log(roles);
}
main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
