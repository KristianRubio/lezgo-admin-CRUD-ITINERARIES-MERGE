// scripts/truncate.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Start truncating ...');

  // Deleting all users will cascade and delete all related
  // accounts and sessions due to the schema's 'onDelete: Cascade'
  const { count } = await prisma.user.deleteMany({});
  console.log(`Deleted ${count} users (and their related accounts/sessions).`);

  // Just to be safe, in case some accounts/sessions were orphaned
  // (though cascade should handle it)
  await prisma.account.deleteMany({});
  await prisma.session.deleteMany({});
  
  console.log('Truncating finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });