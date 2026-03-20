import { useMemo, useState } from 'react';
import { AccessNotice } from '@/components/shared/AccessNotice';
import { EmptyState } from '@/components/shared/EmptyState';
import { FilterPanel } from '@/components/shared/FilterPanel';
import { LoadingGrid } from '@/components/shared/LoadingGrid';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { VideoCard } from '@/components/shared/VideoCard';
import { useCatalogData } from '@/hooks/useCatalogData';

const defaultFilters = {
  type: 'all',
  genre: 'all',
  year: 'all',
  language: 'all',
  status: 'all',
};

export const BrowsePage = () => {
  const { videos, genres, loading, error } = useCatalogData();
  const [filters, setFilters] = useState(defaultFilters);

  const genreOptions = genres.map((genre) => genre.id);
  const yearOptions = useMemo(
    () => [...new Set(videos.map((video) => String(video.year)).filter(Boolean))].sort().reverse(),
    [videos],
  );
  const languageOptions = useMemo(
    () =>
      [...new Set(videos.map((video) => video.language).filter(Boolean))].sort((first, second) =>
        first.localeCompare(second),
      ),
    [videos],
  );

  const filteredVideos = videos.filter((video) => {
    if (filters.type !== 'all' && video.type !== filters.type) {
      return false;
    }

    if (filters.genre !== 'all' && !video.genres?.includes(filters.genre)) {
      return false;
    }

    if (filters.year !== 'all' && String(video.year) !== String(filters.year)) {
      return false;
    }

    if (filters.language !== 'all' && video.language !== filters.language) {
      return false;
    }

    if (filters.status !== 'all' && video.status !== filters.status) {
      return false;
    }

    return true;
  });

  if (error) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Browse is unavailable"
          description="The catalog is temporarily unavailable. Please try again later."
        />
      </div>
    );
  }

  return (
    <div className="page-container space-y-6 py-4 sm:space-y-8 md:py-8">
      <section className="surface-panel p-4 sm:p-6">
        <SectionTitle
          eyebrow="Browse Library"
          title="Explore the catalog with clear filters"
          description="Move between films, series, release years, languages, and completion status without losing your place."
        />
        <div className="mt-4 sm:mt-6">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            genreOptions={genreOptions}
            yearOptions={yearOptions}
            languageOptions={languageOptions}
          />
        </div>
      </section>

      <AccessNotice
        title="Guests can explore the full library"
        description="Browse, search, and open title pages before signing in. Account access stays optional until you want to save progress, keep favorites, or join comments."
        actionLabel="Sign In"
        actionTo="/auth"
      />

      <section className="space-y-5 sm:space-y-6">
        <SectionTitle
          eyebrow="Results"
          title={`${filteredVideos.length} title${filteredVideos.length === 1 ? '' : 's'} available`}
          description="Comfortable spacing and predictable cards make it easy to scan the lineup on mobile or desktop."
        />

        {loading ? (
          <LoadingGrid cards={8} />
        ) : filteredVideos.length ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No titles match the current filters"
            description="Adjust a few values or reset everything to widen the catalog."
            action={
              <button
                type="button"
                onClick={() => setFilters(defaultFilters)}
                className="btn-secondary"
              >
                Reset Filters
              </button>
            }
          />
        )}
      </section>
    </div>
  );
};
