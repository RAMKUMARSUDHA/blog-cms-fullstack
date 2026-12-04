import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Shield, BookOpen, Layers, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2 group">
              <span className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-lg shadow-sm group-hover:bg-teal-700 transition">
                K
              </span>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-teal-600 transition">
                  KRONOS
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-slate-400">
                  Engineering Journal
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
              <Link to="/" className="hover:text-teal-600 transition">
                Home
              </Link>
              <Link to="/blog" className="hover:text-teal-600 transition">
                Articles
              </Link>
              <Link to="/search" className="hover:text-teal-600 transition">
                Explore
              </Link>
            </nav>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
              aria-label="Search articles"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Admin CTA or Direct Dashboard Button */}
            {isAuthenticated ? (
              <Link
                to="/admin"
                className="hidden sm:inline-flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                <Shield className="w-4 h-4 text-teal-400" />
                <span>Dashboard ({user?.name?.split(' ')[0]})</span>
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="hidden sm:inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-700 hover:text-teal-600 border border-slate-200 hover:border-teal-500 px-3 py-1.5 rounded-lg transition"
              >
                <span>Admin Login</span>
              </Link>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Live Search Bar dropdown */}
        {searchOpen && (
          <div className="py-3 pb-4 border-t border-slate-100 animate-in fade-in duration-150">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across architecture, AI models, Kubernetes, React..."
                className="w-full pl-10 pr-24 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-teal-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-teal-700 transition"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center space-x-3 py-2 text-slate-700 font-medium hover:text-teal-600"
          >
            <BookOpen className="w-5 h-5 text-slate-400" />
            <span>Home</span>
          </Link>
          <Link
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center space-x-3 py-2 text-slate-700 font-medium hover:text-teal-600"
          >
            <Layers className="w-5 h-5 text-slate-400" />
            <span>All Articles</span>
          </Link>
          <Link
            to="/search"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center space-x-3 py-2 text-slate-700 font-medium hover:text-teal-600"
          >
            <Search className="w-5 h-5 text-slate-400" />
            <span>Search & Filter</span>
          </Link>
          <div className="pt-2 border-t border-slate-100">
            {isAuthenticated ? (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-2 w-full py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-lg"
              >
                <Shield className="w-4 h-4 text-teal-400" />
                <span>Admin Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center space-x-2 w-full py-2.5 border border-slate-300 text-slate-800 text-sm font-semibold rounded-lg hover:border-teal-500"
              >
                <span>Admin Login</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
