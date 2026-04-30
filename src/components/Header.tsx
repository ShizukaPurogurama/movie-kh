import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PWAInstallButton } from './PWAInstallButton';
import { siteConfig } from '../config/site';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Header = ({ darkMode, toggleDarkMode }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    if (window.location.pathname === '/search') {
      navigate('/');
    }
  };

  return (
    <header className="navbar">
      <div className="bg-[#f0f4f8] dark:bg-[#121218] py-2 border-b border-gray-200 dark:border-[#2f2f4c]">
        <div className="main-container flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 min-w-0 flex-1">
            <img
              src={siteConfig.logoPath}
              alt={siteConfig.name}
              width={120}
              height={32}
              decoding="async"
              className="h-8 w-auto"
            />
            <div className="min-w-0">
              <span className="block truncate text-base sm:text-lg font-bold text-brand-blue tracking-wide">{siteConfig.name}</span>
              <p className="hidden sm:block text-xs text-gray-500 dark:text-gray-400 leading-none">{siteConfig.description.substring(0, 50)}...</p>
            </div>
          </Link>

          <div className="flex items-center space-x-2 flex-shrink-0">
            <PWAInstallButton className="hidden sm:flex" showRefresh={true} />
            <div className="hidden md:flex items-center space-x-4 text-sm">
              <Link to="/about-us" className="text-gray-700 dark:text-white hover:text-[#3aa9d7]">About Us</Link>
              <Link to="/contact-us" className="text-gray-700 dark:text-white hover:text-[#3aa9d7]">Contact Us</Link>
              <Link to="/privacy-policy" className="text-gray-700 dark:text-white hover:text-[#3aa9d7]">Privacy Policy</Link>
              <Link to="/disclaimer" className="text-gray-700 dark:text-white hover:text-[#3aa9d7]">Disclaimer</Link>
              <Link to="/dmca" className="text-gray-700 dark:text-white hover:text-[#3aa9d7]">DMCA</Link>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-1 rounded-full bg-gray-200 dark:bg-[#2f2f4c] hover:bg-[#3aa9d7] hover:text-white transition-colors"
            >
              {darkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#f0f4f8] dark:bg-[#121218] py-1 border-b border-gray-200 dark:border-[#2f2f4c]">
        <div className="main-container">
          <div className="flex items-center justify-between">
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="text-gray-700 dark:text-white hover:text-[#3aa9d7] text-sm">
                Home
              </Link>
              <Link to="/donation-page" className="text-gray-700 dark:text-white hover:text-[#3aa9d7] flex items-center text-sm">
                Donation Page
                <svg className="h-4 w-4 ml-1 text-[#ba2c38]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
                </svg>
              </Link>
              <Link to="/Movie-histroy" className="text-gray-700 dark:text-white hover:text-[#3aa9d7] text-sm">
                Movie Histroy
              </Link>
              <Link to="/network/tencent" className="text-gray-700 dark:text-white hover:text-[#3aa9d7] text-sm">
                Tencent Movie
              </Link>
              <Link to="/network/youku" className="text-gray-700 dark:text-white hover:text-[#3aa9d7] text-sm">
                YouKu Movie
              </Link>
              <Link to="/az-lists" className="text-gray-700 dark:text-white hover:text-[#3aa9d7] text-sm">
                AZ Lists
              </Link>
              <Link to="/bookmarks" className="text-gray-700 dark:text-white hover:text-[#3aa9d7] text-sm">
                Bookmarks
              </Link>
            </div>

            <button
              className="md:hidden text-gray-700 dark:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            <div className="relative flex items-center gap-1 flex-1">
              <form className="flex items-center gap-1 flex-1" onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="navbar-search px-3 py-1 flex-1 min-w-0"
                />
                <button
                  type="submit"
                  className="bg-brand-blue hover:bg-blue-600 text-white px-2 py-1 rounded text-sm md:text-xs flex items-center flex-shrink-0"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 md:mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <span className="hidden md:inline">Search</span>
                </button>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm md:text-xs flex items-center flex-shrink-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 md:mr-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    <span className="hidden md:inline">Clear</span>
                  </button>
                )}
              </form>
              <PWAInstallButton className="sm:hidden ml-1 flex-shrink-0" showRefresh={true} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#e8edf2] dark:bg-[#17171f] border-t border-gray-200 dark:border-[#2f2f4c] p-4 space-y-2">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-sm">
            Home
          </Link>
          <Link to="/donation-page" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-sm">
            Donation Page
          </Link>
          <Link to="/Movie-histroy" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-sm">
            Movie Histroy
          </Link>
          <Link to="/network/tencent" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-sm">
            Tencent Movie
          </Link>
          <Link to="/network/youku" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-sm">
            YouKu Movie
          </Link>
          <Link to="/az-lists" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-sm">
            AZ Lists
          </Link>
          <Link to="/bookmarks" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-sm">
            Bookmarks
          </Link>
          <PWAInstallButton 
            variant="menu-item" 
            showRefresh={true}
            onInstallStart={() => setIsMenuOpen(false)}
            className="border-t border-gray-200 dark:border-[#2f2f4c] pt-2 mt-2"
          />
          <div className="border-t border-gray-200 dark:border-[#2f2f4c] pt-2 space-y-2 mt-2">
            <Link to="/about-us" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-xs">About Us</Link>
            <Link to="/contact-us" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-xs">Contact Us</Link>
            <Link to="/privacy-policy" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-xs">Privacy Policy</Link>
            <Link to="/disclaimer" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-xs">Disclaimer</Link>
            <Link to="/dmca" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 dark:text-white hover:text-[#3aa9d7] py-1 text-xs">DMCA</Link>
          </div>
        </div>
      )}

      <div className="bg-[#e2e8f0] dark:bg-[#17171f] py-2 text-xs text-center text-gray-600 dark:text-gray-300">
        We know ads aren't everyone's favorite, and we feel the same way. But maintaining this site requires time and money. If you enjoy what we offer, your support would mean a lot to us!
      </div>
    </header>
  );
};
