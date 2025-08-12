/* User seed data */

import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
    await prisma.user.createMany({
        data: [
            { username: 'john_doe', password_hash: 'hashed_password', email: 'john@example.com', favorite_team: 1 },
            { username: 'jane_smith', password_hash: 'hashed_password', email: 'jane@example.com', favorite_team: 2 }
        ]
    });
}