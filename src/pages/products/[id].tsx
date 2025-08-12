import React from 'react';
import Head from 'next/head';
import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import Navbar from '../../components/Navbar';
import ProductDetail from '../../components/ProductDetail';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="bg-gray-100 min-h-screen">
      <Head>
        <title>Product Detail - Premier League App</title>
      </Head>
      <Navbar />
      <main className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Product Details</h1>
        <ProductDetail productId={id as string} />
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  return { props: { id: params?.id } };
};

export default ProductDetailPage;