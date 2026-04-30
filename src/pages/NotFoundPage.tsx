import { Link } from 'react-router-dom';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-donghua-blue mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Page Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-donghua-blue text-white px-6 py-3 rounded-lg hover:bg-donghua-darkblue transition-colors duration-200"
          >
            Go to Homepage
          </Link>
          <button
            onClick={() => window.history.back()}
            className="bg-slate-100 dark:bg-[#1a1a2e] text-gray-900 dark:text-white px-6 py-3 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            Go Back
          </button>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          <Link
            to="/"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">Home</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Latest Updates</div>
          </Link>
          <Link
            to="/anime"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">Anime List</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Browse Series</div>
          </Link>
          <Link
            to="/network/tencent"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">Tencent</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Tencent Series</div>
          </Link>
          <Link
            to="/network/youku"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">YouKu</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">YouKu Series</div>
          </Link>
        </div>
      </div>
    </div>
  );
}; 