import React from 'react';
import Head from 'next/head';
import { GetServerSideProps } from 'next';
import Navbar from '../components/Navbar';
import ProductList from '../components/ProductList';

const Products: React.FC = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>Products - Premier League App</title>
      </Head>
      <Navbar />
      <main className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Products</h1>
        <ProductList />
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  return { props: {} };
};

export default Products;