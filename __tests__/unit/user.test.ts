import { getUserProfile, updateUserProfile } from '../services/userService';
import { mockUser } from '../test-utils/mocks';
describe('User Service', () => {
  test('should retrieve user profile', async () => {
    const userProfile = await getUserProfile(mockUser.id);
    expect(userProfile).toEqual(mockUser);
  });

  test('should update user profile', async () => {
    const updatedProfile = { ...mockUser, favorite_team: 2 };
    const result = await updateUserProfile(mockUser.id, updatedProfile);
    expect(result.favorite_team).toBe(2);
  });
});