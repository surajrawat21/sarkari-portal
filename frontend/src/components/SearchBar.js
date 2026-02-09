import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-2xl">
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for jobs, exams, admit cards..."
          className="w-full h-14 pl-12 pr-4 text-base border-2 border-slate-300 rounded-lg focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0F172A] focus:ring-offset-2 transition-all"
          data-testid="search-input"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#DC2626] text-white px-6 py-2 rounded-md font-medium uppercase tracking-wide hover:bg-[#DC2626]/90 transition-all"
          data-testid="search-button"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;