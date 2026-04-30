interface LoadingSkeletonProps {
  type?: 'card' | 'page' | 'video';
}

export const LoadingSkeleton = ({ type = 'page' }: LoadingSkeletonProps) => {
  if (type === 'card') {
    return (
      <div className="animate-pulse">
        <div className="bg-gray-200 dark:bg-gray-700 rounded aspect-[2/3] mb-2"></div>
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-1"></div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
      </div>
    );
  }

  if (type === 'video') {
    return (
      <div className="animate-pulse">
        <div className="bg-gray-200 dark:bg-gray-700 rounded aspect-video mb-4"></div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
      </div>
    );
  }

  return (
    <div className="animate-pulse space-y-4">
      {/* Breadcrumb skeleton */}
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
      
      {/* Title skeleton */}
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
      
      {/* Video player skeleton */}
      <div className="bg-gray-200 dark:bg-gray-700 rounded aspect-video"></div>
      
      {/* Content skeleton */}
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/6"></div>
      </div>
    </div>
  );
};
