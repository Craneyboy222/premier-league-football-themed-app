import React, { useEffect } from 'react';
import Head from 'next/head';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { fetchUserProfile } from '../store/userSlice';
import Navbar from '../components/Navbar';
import LiveScores from '../components/LiveScores';
import FantasyLeague from '../components/FantasyLeague';

const Dashboard: React.FC = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>Dashboard - Premier League App</title>
      </Head>
      <Navbar />
      <main className="container mx-auto p-4">
        {loading ? (
          <p>Loading user profile...</p>
        ) : error ? (
          <p>Error loading profile: {error.message}</p>
        ) : (
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user.username}!</h1>
            <LiveScores />
            <FantasyLeague />
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;