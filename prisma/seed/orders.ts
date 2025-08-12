/* Order seed data */

import { PrismaClient } from '@prisma/client';

export async function seedPlayers(prisma: PrismaClient) {
    await prisma.player.createMany({
        data: [
            { name: 'Player 1', team_id: 1, position: 'Forward', nationality: 'Country A', age: 25 },
            { name: 'Player 2', team_id: 2, position: 'Midfielder', nationality: 'Country B', age: 28 }
        ]
    });
}