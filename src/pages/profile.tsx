import React, { useEffect } from 'react';
import Head from 'next/head';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { fetchUserProfile, updateUserProfile } from '../store/userSlice';
import { useForm } from 'react-hook-form';
import Navbar from '../components/Navbar';

interface ProfileFormInputs {
  username: string;
  email: string;
  favoriteTeam: number;
}

const Profile: React.FC = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<ProfileFormInputs>();
  const { user, loading, error } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setValue('username', user.username);
      setValue('email', user.email);
      setValue('favoriteTeam', user.favoriteTeam);
    }
  }, [user, setValue]);

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      await dispatch(updateUserProfile(data));
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Profile update failed:', error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>Profile - Premier League App</title>
      </Head>
      <Navbar />
      <main className="container mx-auto p-4">
        {loading ? (
          <p>Loading profile...</p>
        ) : error ? (
          <p>Error loading profile: {error.message}</p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow-md">
            <h1 className="text-xl font-bold mb-4">Edit Profile</h1>
            <div className="mb-4">
              <label className="block mb-2" htmlFor="username">Username:</label>
              <input
                id="username"
                type="text"
                className="border p-2 w-full"
                {...register('username', { required: 'Username is required' })}
              />
              {errors.username && <p className="text-red-600">{errors.username.message}</p>}
            </div>
            <div className="mb-4">
              <label className="block mb-2" htmlFor="email">Email:</label>
              <input
                id="email"
                type="email"
                className="border p-2 w-full"
                {...register('email', { required: 'Email is required' })}
              />
              {errors.email && <p className="text-red-600">{errors.email.message}</p>}
            </div>
            <div className="mb-4">
              <label className="block mb-2" htmlFor="favoriteTeam">Favorite Team:</label>
              <input
                id="favoriteTeam"
                type="number"
                className="border p-2 w-full"
                {...register('favoriteTeam', { required: 'Favorite Team is required' })}
              />
              {errors.favoriteTeam && <p className="text-red-600">{errors.favoriteTeam.message}</p>}
            </div>
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Update Profile</button>
          </form>
        )}
      </main>
    </div>
  );
};

export default Profile;