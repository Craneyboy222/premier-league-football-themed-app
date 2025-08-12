/* Product seed data */

import { PrismaClient } from '@prisma/client';

export async function seedTeams(prisma: PrismaClient) {
    await prisma.team.createMany({
        data: [
            { name: 'Team A', logo_url: 'http://example.com/logoA.png', stadium: 'Stadium A', manager: 'Manager A' },
            { name: 'Team B', logo_url: 'http://example.com/logoB.png', stadium: 'Stadium B', manager: 'Manager B' }
        ]
    });
}