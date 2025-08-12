/* Basic seed data */

import { PrismaClient } from '@prisma/client';
import { seedUsers } from './seed/users';
import { seedTeams } from './seed/teams';
import { seedPlayers } from './seed/players';

const prisma = new PrismaClient();

async function main() {
    await seedUsers(prisma);
    await seedTeams(prisma);
    await seedPlayers(prisma);
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });