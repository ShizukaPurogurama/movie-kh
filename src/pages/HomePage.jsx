import { ArrowRight, Clock3, Compass, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AccessNotice } from '@/components/shared/AccessNotice';
import { ContentRail } from '@/components/shared/ContentRail';
import { EmptyState } from '@/components/shared/EmptyState';
import { HeroSpotlight } from '@/components/shared/HeroSpotlight';
import { LoadingGrid } from '@/components/shared/LoadingGrid';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { useAuth } from '@/contexts/AuthContext';
import { useCatalogData } from '@/hooks/useCatalogData';
import { useUserLibrary } from '@/hooks/useUserLibrary';
import { formatCompactNumber, getWatchHref } from '@/lib/utils';

export const HomePage = () => {
  const { user } = useAuth();
  const { videos, categories, banners, featured, loading, error } = useCatalogData();
  const { watchHistory } = useUserLibrary(user?.uid);

  if (error) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Unable to load the homepage"
          description="This section is temporarily unavailable. Please try again later."
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page-container space-y-6 py-6 md:space-y-8 md:py-8">
        <div className="skeleton-block h-[16rem] sm:h-[28rem]" />
        <LoadingGrid cards={8} />
      </div>
    );
  }

  if (!videos.length) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="No content available right now"
          description="We're refreshing the lineup. Check back soon for new arrivals."
        />
      </div>
    );
  }

  const heroEntries = Object.values(featured?.hero ?? {})
    .sort((first, second) => (first.rank ?? 0) - (second.rank ?? 0))
    .map((entry) => ({
      banner: banners.find((banner) => banner.id === entry.bannerId),
      video: videos.find((video) => video.id === entry.videoId),
    }))
    .filter((entry) => entry.video);

  const hero = heroEntries[0];
  const trending = videos.filter((video) => video.isTrending).slice(0, 8);
  const latest = [...videos].slice(0, 8);
  const movies = videos.filter((video) => video.type === 'movie').slice(0, 8);
  const series = videos.filter((video) => video.type === 'series').slice(0, 8);
  const continueWatching = watchHistory
    .sort((first, second) => new Date(second.updatedAt) - new Date(first.updatedAt))
    .map((entry) => {
      const video = videos.find((item) => item.id === entry.videoId);
      return video ? { ...video, progress: entry.progress, episodeId: entry.episodeId } : null;
    })
    .filter(Boolean);

  return (
    <div className="page-container space-y-7 py-4 sm:space-y-8 md:py-8 lg:py-10">
      <HeroSpotlight video={hero?.video} banner={hero?.banner} />

      {!user ? (
        <AccessNotice
          title="Browse first. Sign in later."
          description="Guests can search the catalog, open title pages, and start watching right away. Sign in only when you want to save progress, build a list, rate titles, or leave comments."
          actionLabel="Sign In"
          actionTo="/auth"
        />
      ) : null}

      <section className="grid gap-4 md:gap-6 xl:grid-cols-[1.45fr,0.95fr]">
        <div className="surface-panel p-4 sm:p-6">
          <SectionTitle
            eyebrow="Library Overview"
            title="Clear paths into the catalog"
            description="The homepage keeps discovery simple: start with what is trending, move into new releases, or settle into long-form series without friction."
          />
          <div className="mt-4 grid gap-3 sm:mt-6 md:grid-cols-3">
            <div className="stat-card">
              <p className="eyebrow">Trending</p>
              <p className="mt-2 font-display text-2xl text-white sm:mt-3 sm:text-3xl">
                {trending.length}
              </p>
              <p className="mt-2 hidden text-xs leading-5 text-slate-400 sm:block sm:text-sm sm:leading-6">
                A focused row of titles viewers are opening first.
              </p>
            </div>
            <div className="stat-card">
              <p className="eyebrow">Collections</p>
              <p className="mt-2 font-display text-2xl text-white sm:mt-3 sm:text-3xl">
                {categories.length}
              </p>
              <p className="mt-2 hidden text-xs leading-5 text-slate-400 sm:block sm:text-sm sm:leading-6">
                Stable ways to move between films, series, and featured themes.
              </p>
            </div>
            <div className="stat-card">
              <p className="eyebrow">Viewership</p>
              <p className="mt-2 font-display text-2xl text-white sm:mt-3 sm:text-3xl">
                {formatCompactNumber(videos.reduce((sum, video) => sum + Number(video.views ?? 0), 0))}
              </p>
              <p className="mt-2 hidden text-xs leading-5 text-slate-400 sm:block sm:text-sm sm:leading-6">
                A catalog built for comfortable browsing and longer watch sessions.
              </p>
            </div>
          </div>
        </div>

        <div className="surface-panel p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Collections</p>
              <h2 className="mt-2 font-display text-xl text-white sm:text-2xl">Browse by focus</h2>
            </div>
            <Compass className="h-5 w-5 text-slate-500" />
          </div>
          <div className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
            {categories.map((category) => {
              const categoryVideo = videos.find((video) => video.id === category.spotlightVideoId);

              return (
                <Link
                  key={category.id}
                  to={`/categories/${category.slug}`}
                  className="list-row flex items-center justify-between gap-3 px-3 py-3 transition-colors duration-150 hover:border-slate-700 hover:bg-slate-900/86 sm:px-4 sm:py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white sm:text-base">
                      {category.name}
                    </p>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-400 sm:text-sm">
                      {categoryVideo?.title || category.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-500" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {continueWatching.length ? (
        <section className="space-y-5 sm:space-y-6">
          <SectionTitle
            eyebrow="Continue Watching"
            title="Resume without searching again"
            description="Pick up unfinished movies and episodes with one tap from a clean, distraction-free row."
            actionLabel="Open Profile"
            actionTo="/profile"
          />
          <div className="-mx-3 overflow-x-auto px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-4 sm:px-4 sm:pb-4">
            <div className="flex gap-3 sm:gap-4">
              {continueWatching.map((video) => (
                <Link
                  key={video.id}
                  to={getWatchHref(video.id, video.episodeId)}
                  className="surface-panel min-w-[12.5rem] p-3 sm:min-w-[17rem] sm:p-4"
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="aspect-[16/9] w-full rounded-lg object-cover sm:aspect-[16/10] sm:rounded-xl"
                  />
                  <div className="mt-3 sm:mt-4">
                    <div className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-slate-500">
                      <Clock3 className="h-3.5 w-3.5" />
                      Continue
                    </div>
                    <p className="mt-2 line-clamp-1 font-display text-base text-white sm:text-xl">
                      {video.title}
                    </p>
                    <div className="mt-3 h-1.5 rounded-full bg-slate-800 sm:mt-4">
                      <div
                        className="h-1.5 rounded-full bg-slate-100"
                        style={{ width: `${Math.round((video.progress ?? 0) * 100)}%` }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="space-y-5 sm:space-y-6">
        <SectionTitle
          eyebrow="Trending Now"
          title="Titles viewers are reaching for first"
          description="A clear starting point for first-time visitors and returning members alike."
          actionLabel="Browse Trending"
          actionTo="/categories/trending"
        />
        <ContentRail videos={trending} />
      </section>

      <section className="space-y-5 sm:space-y-6">
        <SectionTitle
          eyebrow="New Releases"
          title="Recent arrivals and fresh drops"
          description="A steady stream of new titles, kept close to the top so guests can understand the catalog quickly."
          actionLabel="See All"
          actionTo="/browse"
        />
        <ContentRail videos={latest} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="space-y-5 sm:space-y-6">
          <SectionTitle
            eyebrow="Movies"
            title="Feature films worth settling into"
            description="Stand-alone stories, event releases, and premium weekend picks."
          />
          <ContentRail videos={movies} />
        </div>
        <div className="space-y-5 sm:space-y-6">
          <SectionTitle
            eyebrow="Series"
            title="Long-form stories with room to stay"
            description="Episode-driven titles suited to steady watching and easy return visits."
          />
          <ContentRail videos={series} />
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3 md:gap-4">
        <div className="surface-panel p-4 sm:p-5">
          <Compass className="h-4 w-4 text-slate-400 sm:h-5 sm:w-5" />
          <p className="mt-3 font-display text-xl text-white sm:mt-4 sm:text-2xl">Open browsing</p>
          <p className="mt-2 text-[0.8125rem] leading-6 text-slate-400 sm:text-sm sm:leading-7">
            Guests can explore the catalog without running into account walls too early.
          </p>
        </div>
        <div className="surface-panel p-4 sm:p-5">
          <Search className="h-4 w-4 text-slate-400 sm:h-5 sm:w-5" />
          <p className="mt-3 font-display text-xl text-white sm:mt-4 sm:text-2xl">Clear discovery</p>
          <p className="mt-2 text-[0.8125rem] leading-6 text-slate-400 sm:text-sm sm:leading-7">
            Search, categories, and stable card layouts keep the library easy to understand.
          </p>
        </div>
        <div className="surface-panel p-4 sm:p-5">
          <Clock3 className="h-4 w-4 text-slate-400 sm:h-5 sm:w-5" />
          <p className="mt-3 font-display text-xl text-white sm:mt-4 sm:text-2xl">Quiet continuity</p>
          <p className="mt-2 text-[0.8125rem] leading-6 text-slate-400 sm:text-sm sm:leading-7">
            Save progress and favorites when you sign in, without interrupting browsing before that.
          </p>
        </div>
      </section>
    </div>
  );
};
