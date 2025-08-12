
import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4">
      <h2 className="text-lg font-bold mb-4">Quick Links</h2>
      <ul className="space-y-2">
        <li><a href="#" className="text-blue-600 hover:underline">Live Scores</a></li>
        <li><a href="#" className="text-blue-600 hover:underline">Statistics</a></li>
        <li><a href="#" className="text-blue-600 hover:underline">Fantasy League</a></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
