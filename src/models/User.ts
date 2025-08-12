import prisma from '../lib/database';

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

export const createUser = async (data: { username: string; passwordHash: string; email: string; favoriteTeam?: number; }) => {
  return await prisma.user.create({
    data,
  });
};