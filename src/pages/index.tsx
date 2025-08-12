import React from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import Navbar from '../components/Navbar';
import LiveScores from '../components/LiveScores';
import NewsFeed from '../components/NewsFeed';
import LeagueStandings from '../components/LeagueStandings';

const Home: React.FC = () => {
  const { loading, error, data } = useSelector((state: RootState) => state.liveScores);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>Premier League App - Home</title>
      </Head>
      <Navbar />
      <main className="container mx-auto p-4">
        {loading ? (
          <p>Loading live scores...</p>
        ) : error ? (
          <p>Error loading live scores: {error.message}</p>
        ) : (
          <LiveScores data={data} />
        )}
        <NewsFeed />
        <LeagueStandings />
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};

export default Home;