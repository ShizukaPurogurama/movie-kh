import { Link } from 'react-router-dom';

export const BookmarksPage = () => {
  return (
    <div className="main-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">My Bookmarks</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-donghua-blue">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">Bookmarks</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
          <div className="text-center">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Bookmarks Yet</h2>
            <p className="text-gray-400 mb-6">
              Your bookmarked anime will appear here. Start bookmarking your favorite series!
            </p>
            <Link
              to="/"
              className="inline-block bg-donghua-blue text-white px-6 py-3 rounded-lg hover:bg-donghua-darkblue transition-colors duration-200"
            >
              Browse Anime
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}; 