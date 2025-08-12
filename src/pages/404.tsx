import Link from 'next/link';

const Custom404 = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-xl mb-8">Oops! Page not found.</p>
      <Link href="/">
        <a className="text-blue-500 underline">Go back home</a>
      </Link>
    </div>
  );
};

export default Custom404;