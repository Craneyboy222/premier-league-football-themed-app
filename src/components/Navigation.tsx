
import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main navigation">
      <ul className="flex space-x-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/teams" className="hover:underline">Teams</Link></li>
        <li><Link to="/matches" className="hover:underline">Matches</Link></li>
        <li><Link to="/news" className="hover:underline">News</Link></li>
        <li><Link to="/profile" className="hover:underline">Profile</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;
