import { Search } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AccessNotice } from '@/components/shared/AccessNotice';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingGrid } from '@/components/shared/LoadingGrid';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { VideoCard } from '@/components/shared/VideoCard';
import { useCatalogData } from '@/hooks/useCatalogData';

export const SearchPage = () => {
  const { videos, error, loading } = useCatalogData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [term, setTerm] = useState(searchParams.get('q') ?? '');
  const deferredTerm = useDeferredValue(term.trim().toLowerCase());

  const results = useMemo(() => {
    if (!deferredTerm) {
      return [];
    }

    return videos.filter((video) => {
      const haystack = [
        video.title,
        video.description,
        video.shortDescription,
        video.language,
        ...(video.genres ?? []),
        ...(video.tags ?? []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(deferredTerm);
    });
  }, [deferredTerm, videos]);

  const suggestions = videos.slice(0, 5);

  if (error) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Search is unavailable"
          description="Search is temporarily unavailable. Please try again later."
        />
      </div>
    );
  }

  if (!loading && !videos.length) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="No content available right now"
          description="We're updating the library. Search will be available again soon."
        />
      </div>
    );
  }

  return (
    <div className="page-container space-y-6 py-4 sm:space-y-8 md:py-8">
      <section className="surface-panel p-4 sm:p-6">
        <SectionTitle
          eyebrow="Search"
          title="Find a title without friction"
          description="Search by title, genre, theme, or language with a clear interface that stays comfortable on smaller screens."
        />
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/88 px-4 py-3 sm:mt-6 sm:rounded-xl sm:px-5 sm:py-4">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            value={term}
            onChange={(event) => {
              const nextValue = event.target.value;
              setTerm(nextValue);

              if (nextValue.trim()) {
                setSearchParams({ q: nextValue });
              } else {
                setSearchParams({});
              }
            }}
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600 sm:text-base"
            placeholder="Search titles, genres, themes..."
          />
        </div>
      </section>

      {!deferredTerm ? (
        <>
          <AccessNotice
            title="Guests can search before signing in"
            description="Start with the catalog first. Sign in only when you are ready to save progress, build a list, or join the discussion."
            actionLabel="Sign In"
            actionTo="/auth"
          />
          <section className="space-y-5 sm:space-y-6">
            <SectionTitle
              eyebrow="Suggestions"
              title="A steady place to start"
              description="A short row of title suggestions keeps the first search step simple and approachable."
            />
            {loading ? (
              <LoadingGrid cards={5} />
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-5">
                {suggestions.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            )}
          </section>
        </>
      ) : results.length ? (
        <section className="space-y-5 sm:space-y-6">
          <SectionTitle
            eyebrow="Results"
            title={`${results.length} match${results.length === 1 ? '' : 'es'} for "${term}"`}
            description="Search results update quickly without overwhelming the page."
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {results.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          title="No search matches yet"
          description="Try a broader title, a genre, or a different theme."
        />
      )}
    </div>
  );
};
