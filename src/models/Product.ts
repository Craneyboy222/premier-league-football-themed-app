import prisma from '../lib/database';

export const getAllTeams = async () => {
  return await prisma.team.findMany();
};

export const getTeamById = async (id: number) => {
  return await prisma.team.findUnique({
    where: { id },
  });
};