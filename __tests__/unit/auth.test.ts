import { authenticateUser } from '../services/authService';
import { mockUser } from '../test-utils/mocks';
describe('Authentication Service', () => {
  test('should authenticate valid user credentials', async () => {
    const result = await authenticateUser(mockUser.username, 'correct_password');
    expect(result).toBe(true);
  });

  test('should not authenticate with invalid credentials', async () => {
    const result = await authenticateUser(mockUser.username, 'wrong_password');
    expect(result).toBe(false);
  });
});