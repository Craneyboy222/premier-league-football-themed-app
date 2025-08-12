export const hashPassword = (password: string): string => {
  // Return a hashed password for testing purposes
  return `hashed-${password}`;
};

export const generateRandomEmail = (): string => {
  return `testuser-${Math.random().toString(36).substring(2, 15)}@example.com`;
};