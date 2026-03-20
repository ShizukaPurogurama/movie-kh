import { Film, MessageSquareMore, ShieldCheck, Trash2, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { AdminVideoForm } from '@/components/admin/AdminVideoForm';
import { EmptyState } from '@/components/shared/EmptyState';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { useCatalogData } from '@/hooks/useCatalogData';
import { useRealtimeList } from '@/hooks/useRealtimeList';
import { useRealtimeValue } from '@/hooks/useRealtimeValue';
import { getEpisodeList, parseCsv, slugify } from '@/lib/utils';
import { removePath, setPath, updatePath } from '@/services/realtimeService';

export const AdminDashboardPage = () => {
  const { videos, categories, genres, episodes } = useCatalogData();
  const usersQuery = useRealtimeList('users', { sortField: 'createdAt', direction: 'desc' });
  const commentsQuery = useRealtimeValue('comments', {});
  const [editingVideoId, setEditingVideoId] = useState('');
  const [savingVideo, setSavingVideo] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newGenreName, setNewGenreName] = useState('');

  const editingVideo = videos.find((video) => video.id === editingVideoId) ?? null;
  const editingEpisodes = editingVideo ? getEpisodeList(editingVideo, episodes) : [];

  const allComments = useMemo(
    () =>
      Object.entries(commentsQuery.data ?? {})
        .flatMap(([videoId, commentMap]) =>
          Object.entries(commentMap ?? {}).map(([commentId, comment]) => ({
            id: commentId,
            videoId,
            videoTitle: videos.find((video) => video.id === videoId)?.title ?? videoId,
            ...comment,
          })),
        )
        .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt)),
    [commentsQuery.data, videos],
  );

  const handleSaveVideo = async ({ formState }) => {
    if (!formState.title.trim()) {
      toast.error('Title is required.');
      return;
    }

    if (!formState.categoryIds.length || !formState.genres.length) {
      toast.error('Select at least one category and one genre.');
      return;
    }

    setSavingVideo(true);

    try {
      const videoId = formState.id || slugify(formState.title);
      const existingVideo = videos.find((video) => video.id === videoId);
      const thumbnailUrl = formState.thumbnailUrl.trim();
      const bannerUrl = formState.bannerUrl.trim();
      const streamUrl = formState.streamUrl.trim();

      const episodesPayload =
        formState.type === 'series'
          ? Object.fromEntries(
              formState.episodes
                .filter(
                  (episode) =>
                    episode.title.trim() &&
                    (episode.streamUrl.trim() ||
                      episode.quality1080.trim() ||
                      episode.quality720.trim()),
                )
                .map((episode, index) => {
                  const episodeId = episode.id || `ep-${episode.number || index + 1}`;
                  const qualities = {};

                  if (episode.quality1080.trim()) {
                    qualities['1080p'] = episode.quality1080.trim();
                  }

                  if (episode.quality720.trim()) {
                    qualities['720p'] = episode.quality720.trim();
                  }

                  return [
                    episodeId,
                    {
                      id: episodeId,
                      title: episode.title.trim(),
                      number: Number(episode.number) || index + 1,
                      duration: episode.duration || '24m',
                      description: episode.description.trim(),
                      streamUrl:
                        episode.streamUrl.trim() ||
                        qualities['1080p'] ||
                        qualities['720p'] ||
                        '',
                      qualities,
                      releasedAt: new Date().toISOString(),
                    },
                  ];
                }),
            )
          : {};

      if (formState.type === 'series' && !Object.keys(episodesPayload).length) {
        throw new Error('Add at least one episode with a valid stream URL.');
      }

      const payload = {
        id: videoId,
        slug: slugify(formState.title),
        title: formState.title.trim(),
        type: formState.type,
        description: formState.description.trim(),
        shortDescription: formState.shortDescription.trim(),
        year: Number(formState.year),
        language: formState.language.trim(),
        status: formState.status,
        studio: formState.studio.trim(),
        maturityRating: formState.maturityRating.trim(),
        duration: formState.duration.trim(),
        thumbnailUrl,
        bannerUrl,
        trailerUrl: formState.trailerUrl.trim(),
        streamUrl: formState.type === 'movie' ? streamUrl : '',
        qualities: formState.type === 'movie' && streamUrl ? { '1080p': streamUrl } : {},
        categoryIds: formState.categoryIds,
        genres: formState.genres,
        tags: parseCsv(formState.tags),
        featured: Boolean(formState.featured),
        isTrending: Boolean(formState.isTrending),
        isNewRelease: Boolean(formState.isNewRelease),
        popularity: Number(formState.popularity || 0),
        views: Number(formState.views || 0),
        totalEpisodes: formState.type === 'series' ? Object.keys(episodesPayload).length : 1,
        releaseAt: existingVideo?.releaseAt || new Date().toISOString(),
      };

      await setPath(`videos/${videoId}`, payload);

      if (formState.type === 'series') {
        await setPath(`episodes/${videoId}`, episodesPayload);
      } else {
        await removePath(`episodes/${videoId}`);
      }

      toast.success(existingVideo ? 'Video updated' : 'Video created');
      setEditingVideoId('');
    } catch {
      toast.error('Unable to save changes right now. Please try again.');
    } finally {
      setSavingVideo(false);
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!window.confirm('Delete this title and remove its related activity?')) {
      return;
    }

    await Promise.all([
      removePath(`videos/${videoId}`),
      removePath(`episodes/${videoId}`),
      removePath(`comments/${videoId}`),
      removePath(`ratings/${videoId}`),
    ]);
    toast.success('Video removed');
    if (editingVideoId === videoId) {
      setEditingVideoId('');
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      return;
    }

    const categoryId = slugify(newCategoryName);
    await setPath(`categories/${categoryId}`, {
      id: categoryId,
      name: newCategoryName.trim(),
      slug: categoryId,
      description: 'Curated collection.',
      spotlightVideoId: videos[0]?.id ?? '',
    });
    toast.success('Category added');
    setNewCategoryName('');
  };

  const handleAddGenre = async () => {
    if (!newGenreName.trim()) {
      return;
    }

    const genreId = slugify(newGenreName);
    await setPath(`genres/${genreId}`, {
      id: genreId,
      name: newGenreName.trim(),
    });
    toast.success('Genre added');
    setNewGenreName('');
  };

  const handleRemoveComment = async (videoId, commentId) => {
    await removePath(`comments/${videoId}/${commentId}`);
    toast.success('Comment removed');
  };

  return (
    <div className="page-container space-y-8 py-8">
      <section className="surface-panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Private Console</p>
            <h1 className="mt-2 font-display text-3xl text-white sm:text-4xl">
              Manage the slate and audience experience
            </h1>
          </div>
          <div className="meta-chip">
            <ShieldCheck className="h-4 w-4" />
            Restricted
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="stat-card">
            <Film className="h-5 w-5 text-slate-300" />
            <p className="eyebrow mt-4">Videos</p>
            <p className="mt-2 font-display text-4xl text-white">{videos.length}</p>
          </div>
          <div className="stat-card">
            <Users className="h-5 w-5 text-slate-300" />
            <p className="eyebrow mt-4">Users</p>
            <p className="mt-2 font-display text-4xl text-white">{usersQuery.data.length}</p>
          </div>
          <div className="stat-card">
            <MessageSquareMore className="h-5 w-5 text-slate-300" />
            <p className="eyebrow mt-4">Comments</p>
            <p className="mt-2 font-display text-4xl text-white">{allComments.length}</p>
          </div>
          <div className="stat-card">
            <ShieldCheck className="h-5 w-5 text-slate-300" />
            <p className="eyebrow mt-4">Featured</p>
            <p className="mt-2 font-display text-4xl text-white">
              {videos.filter((video) => video.featured).length}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.15fr,0.85fr]">
        <div className="surface-panel p-5 sm:p-6">
          <SectionTitle
            eyebrow="Video Management"
            title={editingVideo ? `Editing ${editingVideo.title}` : 'Add a new title'}
            description="Add premieres, update artwork, and prepare each release from a phone-friendly editor."
          />
          <div className="mt-6">
            <AdminVideoForm
              categories={categories}
              genres={genres}
              initialVideo={editingVideo}
              initialEpisodes={editingEpisodes}
              onSubmit={handleSaveVideo}
              onCancel={() => setEditingVideoId('')}
              submitting={savingVideo}
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="surface-panel p-5 sm:p-6">
            <SectionTitle
              eyebrow="Taxonomy"
              title="Categories and genres"
              description="Keep browse collections and discovery filters organized."
            />
            <div className="mt-6 grid gap-4">
              <div className="grid gap-3 md:grid-cols-[1fr,auto]">
                <input
                  value={newCategoryName}
                  onChange={(event) => setNewCategoryName(event.target.value)}
                  placeholder="Add category"
                  className="field-input"
                />
                <button
                  type="button"
                  onClick={handleAddCategory}
                  className="btn-primary"
                >
                  Add Category
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-[1fr,auto]">
                <input
                  value={newGenreName}
                  onChange={(event) => setNewGenreName(event.target.value)}
                  placeholder="Add genre"
                  className="field-input"
                />
                <button
                  type="button"
                  onClick={handleAddGenre}
                  className="btn-secondary"
                >
                  Add Genre
                </button>
              </div>
            </div>
          </div>

          <div className="surface-panel p-5 sm:p-6">
            <SectionTitle
              eyebrow="Users"
              title="Account overview"
              description="Review member accounts, plans, and display details at a glance."
            />
            <div className="mt-6 grid gap-3">
              {usersQuery.data.map((account) => (
                <div
                  key={account.id}
                  className="list-row flex items-center justify-between px-4 py-4"
                >
                  <div>
                    <p className="font-medium text-white">{account.displayName}</p>
                    <p className="mt-1 text-sm text-slate-400">{account.email}</p>
                  </div>
                  <span className="meta-chip">
                    {account.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.1fr,0.9fr]">
        <div className="surface-panel p-5 sm:p-6">
          <SectionTitle
            eyebrow="Existing Library"
            title="Edit or delete videos"
            description="Refresh artwork, adjust visibility, or remove titles from the lineup."
          />
          <div className="mt-6 grid gap-4">
            {videos.length ? (
              videos.map((video) => (
                <div
                  key={video.id}
                  className="list-row grid gap-4 p-4 md:grid-cols-[92px,1fr] xl:grid-cols-[92px,1fr,auto]"
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-display text-2xl text-white">{video.title}</p>
                    <p className="mt-2 text-sm text-slate-400">{video.shortDescription}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingVideoId(video.id)}
                        className="btn-ghost px-3 py-1.5 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => updatePath(`videos/${video.id}`, { featured: !video.featured })}
                        className="btn-ghost px-3 py-1.5 text-xs"
                      >
                        {video.featured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button
                        type="button"
                        onClick={() => updatePath(`videos/${video.id}`, { isTrending: !video.isTrending })}
                        className="btn-ghost px-3 py-1.5 text-xs"
                      >
                        {video.isTrending ? 'Untrend' : 'Trend'}
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteVideo(video.id)}
                    className="btn-ghost h-fit xl:self-start"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              ))
            ) : (
              <EmptyState
                title="No videos yet"
                description="Add the first movie or series to start shaping the catalog."
              />
            )}
          </div>
        </div>

        <div className="surface-panel p-5 sm:p-6">
          <SectionTitle
            eyebrow="Moderation"
            title="Latest comments"
            description="Review the latest audience conversation from across the catalog."
          />
          <div className="mt-6 grid gap-4">
            {allComments.length ? (
              allComments.slice(0, 8).map((comment) => (
                <div
                  key={`${comment.videoId}-${comment.id}`}
                  className="list-row p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-white">{comment.displayName}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500">
                        {comment.videoTitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveComment(comment.videoId, comment.id)}
                      className="btn-ghost px-3 py-1.5 text-xs"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{comment.body}</p>
                </div>
              ))
            ) : (
              <EmptyState
                title="No comments to moderate"
                description="Audience comments will appear here when viewers start the conversation."
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
