import React from 'react';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import Navbar from '../components/Navbar';
import OrderList from '../components/OrderList';

const Orders: React.FC = () => {
  const { orders, loading, error } = useSelector((state: RootState) => state.orders);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>Orders - Premier League App</title>
      </Head>
      <Navbar />
      <main className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Your Orders</h1>
        {loading ? (
          <p>Loading orders...</p>
        ) : error ? (
          <p>Error loading orders: {error.message}</p>
        ) : (
          <OrderList orders={orders} />
        )}
      </main>
    </div>
  );
};

export default Orders;