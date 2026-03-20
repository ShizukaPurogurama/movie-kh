import { Heart, MessageCircle, PlayCircle, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AccessNotice } from '@/components/shared/AccessNotice';
import { CommentList } from '@/components/shared/CommentList';
import { ContentRail } from '@/components/shared/ContentRail';
import { EmptyState } from '@/components/shared/EmptyState';
import { EpisodeList } from '@/components/shared/EpisodeList';
import { LoadingGrid } from '@/components/shared/LoadingGrid';
import { RatingStars } from '@/components/shared/RatingStars';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { useAuth } from '@/contexts/AuthContext';
import { useCatalogData } from '@/hooks/useCatalogData';
import { useRealtimeList } from '@/hooks/useRealtimeList';
import { useRealtimeValue } from '@/hooks/useRealtimeValue';
import { getEpisodeList, getWatchHref } from '@/lib/utils';
import { pushPath, removePath, setPath } from '@/services/realtimeService';

export const VideoDetailsPage = () => {
  const { videoId } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { videos, episodes, error, loading } = useCatalogData();
  const video = videos.find((entry) => entry.id === videoId);
  const commentsQuery = useRealtimeList(`comments/${videoId}`, {
    sortField: 'createdAt',
    direction: 'desc',
  });
  const ratingQuery = useRealtimeValue(`ratings/${videoId}`, {});
  const favoriteQuery = useRealtimeValue(`favorites/${user?.uid}/${videoId}`, null, Boolean(user));
  const [commentBody, setCommentBody] = useState('');

  const episodeList = useMemo(() => getEpisodeList(video, episodes), [episodes, video]);
  const relatedVideos = useMemo(() => {
    if (!video) {
      return [];
    }

    return videos
      .filter(
        (entry) =>
          entry.id !== video.id &&
          entry.genres?.some((genre) => video.genres?.includes(genre)),
      )
      .slice(0, 8);
  }, [video, videos]);

  if (loading) {
    return (
      <div className="page-container space-y-5 py-6 sm:space-y-6 sm:py-8">
        <div className="skeleton-block h-[16rem] sm:h-[24rem]" />
        <LoadingGrid cards={4} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Details are unavailable"
          description="This title page is temporarily unavailable. Please try again later."
        />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="page-container py-12">
        <EmptyState title="Title not found" description="The requested anime entry does not exist." />
      </div>
    );
  }

  const handleFavoriteToggle = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    if (favoriteQuery.data) {
      await removePath(`favorites/${user.uid}/${video.id}`);
      toast.success('Removed from My List');
      return;
    }

    await setPath(`favorites/${user.uid}/${video.id}`, {
      userId: user.uid,
      videoId: video.id,
      addedAt: new Date().toISOString(),
    });
    toast.success('Added to My List');
  };

  const handleRate = async (value) => {
    if (!user) {
      navigate('/auth');
      return;
    }

    await setPath(`ratings/${video.id}/${user.uid}`, {
      userId: user.uid,
      value,
      createdAt: new Date().toISOString(),
    });
    toast.success('Rating saved');
  };

  const handleCommentSubmit = async (event) => {
    event.preventDefault();

    if (!user) {
      navigate('/auth');
      return;
    }

    if (!commentBody.trim()) {
      toast.error('Write a comment before posting.');
      return;
    }

    await pushPath(`comments/${video.id}`, {
      userId: user.uid,
      displayName: profile?.displayName || user.displayName || user.email,
      avatar:
        profile?.avatar ||
        user.avatar ||
        `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(
          profile?.displayName || user.email || 'User',
        )}`,
      body: commentBody.trim(),
      createdAt: new Date().toISOString(),
    });

    setCommentBody('');
    toast.success('Comment added');
  };

  return (
    <div className="page-container space-y-6 py-4 sm:space-y-8 md:py-8">
      <section className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-card sm:rounded-2xl">
        <img
          src={video.bannerUrl}
          alt={video.title}
          className="absolute inset-0 h-full w-full object-cover opacity-24"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.96)_0%,rgba(2,6,23,0.9)_48%,rgba(2,6,23,0.72)_100%)]" />
        <div className="relative grid grid-cols-[104px,1fr] items-start gap-4 p-4 sm:grid-cols-[140px,1fr] sm:gap-6 sm:p-6 lg:grid-cols-[280px,1fr] lg:p-8">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="aspect-[3/4] w-full rounded-lg border border-slate-800 object-cover sm:rounded-xl lg:max-w-[320px]"
          />
          <div className="space-y-4 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4">
              <p className="eyebrow-strong">{video.type}</p>
              <h1 className="font-display text-2xl text-white sm:text-4xl lg:text-5xl">
                {video.title}
              </h1>
              <p className="line-clamp-4 max-w-3xl text-[0.875rem] leading-6 text-slate-300 md:text-base md:leading-7">
                {video.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              <span className="meta-chip">{video.year}</span>
              <span className="meta-chip">{video.language}</span>
              <span className="meta-chip">{video.status}</span>
              <span className="meta-chip">{video.duration}</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link to={getWatchHref(video.id, episodeList[0]?.id)} className="btn-primary">
                <PlayCircle className="h-5 w-5" />
                Watch Now
              </Link>
              {user ? (
                <button type="button" onClick={handleFavoriteToggle} className="btn-secondary">
                  <Heart
                    className={`h-4 w-4 ${favoriteQuery.data ? 'fill-slate-100 text-slate-100' : 'text-slate-300'}`}
                  />
                  {favoriteQuery.data ? 'In My List' : 'Add to My List'}
                </button>
              ) : (
                <Link to="/auth" className="btn-secondary">
                  Sign In to Save
                </Link>
              )}
            </div>

            <p className="text-[0.8125rem] leading-6 text-slate-400 sm:text-sm sm:leading-7">
              You can start watching as a guest. Sign in only when you want to save favorites,
              rate this title, or join the discussion.
            </p>

            <div className="grid gap-3 sm:gap-4 lg:grid-cols-3">
              <div className="stat-card">
                <p className="eyebrow">Rating</p>
                <div className="mt-2 flex items-center gap-3 sm:mt-3">
                  <Star className="h-5 w-5 fill-gold text-gold" />
                  <span className="font-display text-2xl text-white sm:text-3xl">
                    {(video.ratingAverage || 0).toFixed(1)}
                  </span>
                </div>
              </div>
              <div className="stat-card">
                <p className="eyebrow">Genres</p>
                <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                  {video.genres?.map((genre) => (
                    <span key={genre} className="meta-chip">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
              <div className="stat-card">
                <p className="eyebrow">Rate this title</p>
                <div className="mt-3">
                  <RatingStars rating={video.ratingAverage} interactive onRate={handleRate} size="lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!user ? (
        <AccessNotice
          title="Watching is open for guests"
          description="Playback is available without an account. Sign in only when you want your progress, ratings, favorites, and comments to stay with you."
          actionLabel="Sign In"
          actionTo="/auth"
        />
      ) : null}

      <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr] lg:gap-8">
        <div className="space-y-6 sm:space-y-8">
          {video.trailerUrl ? (
            <div className="surface-panel overflow-hidden">
              <iframe
                title={`${video.title} trailer`}
                src={video.trailerUrl}
                className="aspect-video w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}

          <div className="surface-panel p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-slate-400" />
              <h2 className="font-display text-xl text-white sm:text-2xl">Comments</h2>
            </div>
            <form onSubmit={handleCommentSubmit} className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              <textarea
                value={commentBody}
                onChange={(event) => setCommentBody(event.target.value)}
                rows={4}
                className="field-textarea min-h-[7rem] sm:min-h-[8rem]"
                placeholder="Share your reaction..."
              />
              <button type="submit" className="btn-secondary">
                Post Comment
              </button>
            </form>
            <div className="mt-5 sm:mt-6">
              {commentsQuery.data.length ? (
                <CommentList comments={commentsQuery.data} />
              ) : (
                <EmptyState
                  title="No comments yet"
                  description="Be the first viewer to start the discussion for this title."
                />
              )}
            </div>
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6">
          {episodeList.length ? (
            <div className="surface-panel p-4 sm:p-6">
              <h2 className="font-display text-xl text-white sm:text-2xl">Episodes</h2>
              <div className="mt-4 sm:mt-5">
                <EpisodeList videoId={video.id} episodes={episodeList} activeEpisodeId={null} />
              </div>
            </div>
          ) : null}

          <div className="surface-panel p-4 sm:p-6">
            <h2 className="font-display text-xl text-white sm:text-2xl">Production</h2>
            <dl className="mt-4 grid gap-3 text-sm text-slate-300 sm:mt-5 sm:gap-4">
              <div className="stat-card p-4">
                <dt className="eyebrow">Studio</dt>
                <dd className="mt-2">{video.studio}</dd>
              </div>
              <div className="stat-card p-4">
                <dt className="eyebrow">Maturity Rating</dt>
                <dd className="mt-2">{video.maturityRating}</dd>
              </div>
              <div className="stat-card p-4">
                <dt className="eyebrow">Community Votes</dt>
                <dd className="mt-2">{Object.keys(ratingQuery.data ?? {}).length}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {relatedVideos.length ? (
        <section className="space-y-5 sm:space-y-6">
          <SectionTitle
            eyebrow="Related Titles"
            title={`More like ${video.title}`}
            description="A quiet row of similar titles to keep discovery moving without clutter."
          />
          <ContentRail videos={relatedVideos} />
        </section>
      ) : null}
    </div>
  );
};
