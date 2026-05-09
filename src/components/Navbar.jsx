import { Link, useNavigate } from 'react-router-dom';
import { Search, User, LogIn } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };
  return (
    <nav className="sticky top-0 z-50 bg-dark/80 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt="Meloflow Logo" 
            className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-full shadow-lg shadow-primary/20"
          />
          <span className="text-xl font-bold text-white tracking-wide">Meloflow</span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-800/50 rounded-full px-4 py-2 w-1/3 border border-gray-700 focus-within:border-primary transition-colors">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for songs, artists..." 
            className="bg-transparent border-none outline-none text-white ml-3 w-full text-sm placeholder-gray-500"
          />
        </form>

        {/* Profile */}
        <div className="flex items-center gap-6">
          {localStorage.getItem('meloflow_user') ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-300 text-sm hidden sm:block">Hi, {localStorage.getItem('meloflow_user')}</span>
              <button 
                className="bg-gray-800 text-gray-300 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-gray-700 transition-colors border border-gray-700"
                onClick={() => { localStorage.removeItem('meloflow_user'); localStorage.removeItem('meloflow_admin'); window.location.reload(); }}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/auth" className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors shadow-lg shadow-white/10">
              <LogIn size={16} />
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
