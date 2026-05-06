const { PrismaClient } = require("@prisma/client");
const { hash } = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@sankalp.local" },
    update: {},
    create: {
      email: "admin@sankalp.local",
      name: "Admin (Rathore Sir)",
      passwordHash,
      role: "ADMIN",
    },
  });

  const studentHash = await hash("student123", 12);
  await prisma.user.upsert({
    where: { email: "student@sankalp.local" },
    update: {},
    create: {
      email: "student@sankalp.local",
      name: "Demo Student",
      passwordHash: studentHash,
      role: "STUDENT",
    },
  });

  console.log("Seed OK — admin@sankalp.local / admin123 | student@sankalp.local / student123");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
