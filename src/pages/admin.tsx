import React from 'react';
import Link from 'next/link';

const AdminDashboard = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <ul className="list-disc pl-5">
        <li><Link href="/admin/users"><a className="text-blue-500">Manage Users</a></Link></li>
        <li><Link href="/admin/products"><a className="text-blue-500">Manage Products</a></Link></li>
        <li><Link href="/admin/orders"><a className="text-blue-500">Manage Orders</a></Link></li>
        <li><Link href="/admin/analytics"><a className="text-blue-500">Analytics</a></Link></li>
      </ul>
    </div>
  );
};

export default AdminDashboard;