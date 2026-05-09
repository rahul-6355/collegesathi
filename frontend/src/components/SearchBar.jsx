import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/colleges?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto">
      <div className="relative flex items-center overflow-hidden rounded-full bg-white shadow-lg border border-gray-100 focus-within:ring-4 focus-within:ring-indigo-50 focus-within:border-indigo-300 transition-all">
        <div className="pl-6 pr-3 text-gray-400">
          <Search size={22} />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for colleges, universities, or courses..."
          className="w-full bg-transparent py-4 pr-6 text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-lg"
        />
        <button
          type="submit"
          className="m-2 rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Search
        </button>
      </div>
    </form>
  );
}
