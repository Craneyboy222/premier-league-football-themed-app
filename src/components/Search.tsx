import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { searchAction } from '../store/actions';

interface SearchProps {
  placeholder: string;
}

const Search: React.FC<SearchProps> = ({ placeholder }) => {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();

  const handleSearch = () => {
    if (query.trim()) {
      dispatch(searchAction(query));
    }
  };

  return (
    <div className="search-bar flex items-center">
      <input
        type="text"
        className="border rounded p-2 flex-grow"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
      />
      <button onClick={handleSearch} className="btn btn-secondary ml-2">
        Search
      </button>
    </div>
  );
};

export default Search;
