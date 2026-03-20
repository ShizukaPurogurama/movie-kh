import { useParams } from 'react-router-dom';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingGrid } from '@/components/shared/LoadingGrid';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { VideoCard } from '@/components/shared/VideoCard';
import { useCatalogData } from '@/hooks/useCatalogData';

export const CategoryPage = () => {
  const { categorySlug } = useParams();
  const { categories, videos, error, loading } = useCatalogData();

  if (loading) {
    return (
      <div className="page-container py-8">
        <LoadingGrid cards={6} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Category page unavailable"
          description="This collection is temporarily unavailable. Please try again later."
        />
      </div>
    );
  }

  const category = categories.find(
    (entry) => entry.slug === categorySlug || entry.id === categorySlug,
  );

  if (!category) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Category not found"
          description="This collection is not available right now."
        />
      </div>
    );
  }

  const categoryVideos = videos.filter((video) => video.categoryIds?.includes(category.id));
  const spotlightVideo = videos.find((video) => video.id === category.spotlightVideoId);

  return (
    <div className="page-container space-y-6 py-4 sm:space-y-8 md:py-8">
      <section className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-card sm:rounded-2xl">
        {spotlightVideo ? (
          <img
            src={spotlightVideo.bannerUrl}
            alt={category.name}
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.24),rgba(2,6,23,0.92))]" />
        <div className="relative p-4 sm:p-6">
          <SectionTitle
            eyebrow="Collection"
            title={category.name}
            description={category.description}
          />
        </div>
      </section>

      {categoryVideos.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {categoryVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No titles inside this category"
          description="We're updating this section. Check back again soon."
        />
      )}
    </div>
  );
};
