import { ChevronLeft, ChevronRight, ListVideo } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AccessNotice } from '@/components/shared/AccessNotice';
import { EmptyState } from '@/components/shared/EmptyState';
import { EpisodeList } from '@/components/shared/EpisodeList';
import { useAuth } from '@/contexts/AuthContext';
import { useCatalogData } from '@/hooks/useCatalogData';
import { useRealtimeValue } from '@/hooks/useRealtimeValue';
import { getEpisodeList, getVideoHref, getWatchHref } from '@/lib/utils';
import { setPath } from '@/services/realtimeService';

export const PlayerPage = () => {
  const { videoId, episodeId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { videos, episodes, error, loading } = useCatalogData();
  const watchHistoryQuery = useRealtimeValue(
    `watchHistory/${user?.uid}/${videoId}`,
    null,
    Boolean(user?.uid),
  );
  const video = videos.find((entry) => entry.id === videoId);
  const episodeList = useMemo(() => getEpisodeList(video, episodes), [episodes, video]);
  const activeEpisode =
    episodeList.find((entry) => entry.id === episodeId) ?? episodeList[0] ?? null;
  const activeIndex = episodeList.findIndex((entry) => entry.id === activeEpisode?.id);
  const previousEpisode = activeIndex > 0 ? episodeList[activeIndex - 1] : null;
  const nextEpisode = activeIndex >= 0 ? episodeList[activeIndex + 1] : null;
  const [selectedQuality, setSelectedQuality] = useState('');
  const videoRef = useRef(null);
  const lastSavedRef = useRef(0);

  useEffect(() => {
    const availableQualities = Object.keys(activeEpisode?.qualities ?? {});
    setSelectedQuality(availableQualities[0] ?? 'default');
  }, [activeEpisode?.id]);

  useEffect(() => {
    if (
      !watchHistoryQuery.data ||
      !videoRef.current ||
      watchHistoryQuery.data.episodeId !== activeEpisode?.id
    ) {
      return;
    }

    if (watchHistoryQuery.data.positionSeconds && watchHistoryQuery.data.positionSeconds < 30) {
      return;
    }

    videoRef.current.currentTime = watchHistoryQuery.data.positionSeconds ?? 0;
  }, [activeEpisode?.id, watchHistoryQuery.data]);

  if (loading) {
    return (
      <div className="page-container space-y-5 py-6 sm:space-y-6 sm:py-8">
        <div className="skeleton-block aspect-video" />
        <div className="grid gap-4 lg:grid-cols-[1.25fr,0.75fr]">
          <div className="skeleton-block h-48" />
          <div className="skeleton-block h-48" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Playback is unavailable"
          description="Playback is temporarily unavailable. Please try again later."
        />
      </div>
    );
  }

  if (!video || !activeEpisode) {
    return (
      <div className="page-container py-12">
        <EmptyState
          title="Playback is unavailable"
          description="This title is not available to play right now."
        />
      </div>
    );
  }

  const sourceUrl =
    (selectedQuality !== 'default' ? activeEpisode.qualities?.[selectedQuality] : null) ||
    activeEpisode.streamUrl ||
    video.streamUrl;

  const handleTimeUpdate = async (event) => {
    if (!user?.uid) {
      return;
    }

    const player = event.currentTarget;
    if (!player.duration || Number.isNaN(player.duration)) {
      return;
    }

    const now = Date.now();
    if (now - lastSavedRef.current < 10000) {
      return;
    }

    lastSavedRef.current = now;

    await setPath(`watchHistory/${user.uid}/${video.id}`, {
      userId: user.uid,
      videoId: video.id,
      episodeId: activeEpisode.id,
      progress: player.currentTime / player.duration,
      positionSeconds: Math.round(player.currentTime),
      durationSeconds: Math.round(player.duration),
      updatedAt: new Date().toISOString(),
    });
  };

  const handleEnded = async (event) => {
    if (user?.uid) {
      const player = event.currentTarget;
      await setPath(`watchHistory/${user.uid}/${video.id}`, {
        userId: user.uid,
        videoId: video.id,
        episodeId: activeEpisode.id,
        progress: 1,
        positionSeconds: Math.round(player.duration || 0),
        durationSeconds: Math.round(player.duration || 0),
        updatedAt: new Date().toISOString(),
      });
    }

    if (nextEpisode) {
      navigate(getWatchHref(video.id, nextEpisode.id));
      toast.success('Playing next episode');
    }
  };

  return (
    <div className="page-container space-y-6 py-4 sm:space-y-8 md:py-8">
      {!user ? (
        <AccessNotice
          title="Watching as a guest is supported"
          description="Playback is open without an account. Sign in later if you want your watch progress and personal library to stay with you."
          actionLabel="Sign In"
          actionTo="/auth"
        />
      ) : null}

      <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr] lg:gap-8">
        <div className="space-y-4 sm:space-y-5">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-black shadow-card sm:rounded-2xl">
            <video
              ref={videoRef}
              key={sourceUrl}
              src={sourceUrl}
              controls
              autoPlay
              className="aspect-video w-full bg-black"
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleEnded}
            />
          </div>

          <div className="surface-panel p-4 sm:p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-4">
              <div>
                <p className="eyebrow">Now Playing</p>
                <h1 className="mt-2 font-display text-xl text-white sm:text-3xl">{video.title}</h1>
                <p className="mt-1.5 text-[0.875rem] leading-6 text-slate-400 sm:mt-2 sm:text-sm sm:leading-7">
                  Episode {activeEpisode.number}: {activeEpisode.title}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={selectedQuality}
                  onChange={(event) => setSelectedQuality(event.target.value)}
                  className="field-input w-auto min-w-[8rem] pr-10"
                >
                  {Object.keys(activeEpisode.qualities ?? {}).length ? (
                    Object.keys(activeEpisode.qualities).map((quality) => (
                      <option key={quality} value={quality}>
                        {quality}
                      </option>
                    ))
                  ) : (
                    <option value="default">Auto</option>
                  )}
                </select>
                <Link to={getVideoHref(video.id)} className="btn-secondary">
                  View Details
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 md:gap-4">
            <button
              type="button"
              onClick={() => previousEpisode && navigate(getWatchHref(video.id, previousEpisode.id))}
              disabled={!previousEpisode}
              className="btn-ghost justify-center py-3 disabled:cursor-not-allowed disabled:opacity-40 sm:py-4"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous Episode
            </button>
            <button
              type="button"
              onClick={() => nextEpisode && navigate(getWatchHref(video.id, nextEpisode.id))}
              disabled={!nextEpisode}
              className="btn-primary justify-center py-3 disabled:cursor-not-allowed disabled:opacity-40 sm:py-4"
            >
              Next Episode
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="surface-panel p-4 sm:p-6">
            <h2 className="font-display text-xl text-white sm:text-2xl">Episode Summary</h2>
            <p className="mt-3 text-[0.875rem] leading-6 text-slate-300 sm:mt-4 sm:text-sm sm:leading-7">
              {activeEpisode.description}
            </p>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-5">
          <div className="surface-panel p-4 sm:p-6">
            <div className="flex items-center gap-3">
              <ListVideo className="h-5 w-5 text-slate-400" />
              <h2 className="font-display text-xl text-white sm:text-2xl">Episode Selector</h2>
            </div>
            <div className="mt-4 sm:mt-5">
              <EpisodeList
                videoId={video.id}
                episodes={episodeList}
                activeEpisodeId={activeEpisode.id}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
