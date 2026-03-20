import { ImageIcon, Link2, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getImageUrlError, getOptionalUrlError, getVideoUrlError } from '@/lib/utils';

const createEpisodeDraft = (index = 1) => ({
  id: '',
  title: '',
  number: index,
  duration: '24m',
  description: '',
  streamUrl: '',
  quality1080: '',
  quality720: '',
});

const createFormState = (video, episodes) => {
  if (!video) {
    return {
      id: '',
      title: '',
      type: 'movie',
      description: '',
      shortDescription: '',
      year: new Date().getFullYear(),
      language: 'Japanese',
      status: 'ongoing',
      studio: '',
      maturityRating: 'PG-13',
      duration: '24m',
      thumbnailUrl: '',
      bannerUrl: '',
      trailerUrl: '',
      streamUrl: '',
      categoryIds: [],
      genres: [],
      tags: '',
      featured: false,
      isTrending: false,
      isNewRelease: true,
      popularity: 0,
      views: 0,
      episodes: [createEpisodeDraft(1)],
    };
  }

  return {
    id: video.id,
    title: video.title,
    type: video.type,
    description: video.description,
    shortDescription: video.shortDescription,
    year: video.year,
    language: video.language,
    status: video.status,
    studio: video.studio,
    maturityRating: video.maturityRating,
    duration: video.duration,
    thumbnailUrl: video.thumbnailUrl,
    bannerUrl: video.bannerUrl,
    trailerUrl: video.trailerUrl,
    streamUrl: video.streamUrl ?? '',
    categoryIds: video.categoryIds ?? [],
    genres: video.genres ?? [],
    tags: (video.tags ?? []).join(', '),
    featured: Boolean(video.featured),
    isTrending: Boolean(video.isTrending),
    isNewRelease: Boolean(video.isNewRelease),
    popularity: video.popularity ?? 0,
    views: video.views ?? 0,
    episodes:
      video.type === 'series' && episodes.length
        ? episodes.map((episode, index) => ({
            id: episode.id,
            title: episode.title,
            number: episode.number ?? index + 1,
            duration: episode.duration ?? '24m',
            description: episode.description ?? '',
            streamUrl: episode.streamUrl ?? '',
            quality1080: episode.qualities?.['1080p'] ?? '',
            quality720: episode.qualities?.['720p'] ?? '',
          }))
        : [createEpisodeDraft(1)],
  };
};

const MediaPreview = ({ label, url, error, tall = false }) => (
  <div className="surface-subtle p-4">
    <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-500">
      <ImageIcon className="h-3.5 w-3.5" />
      {label}
    </div>
    {url && !error ? (
      <img
        src={url}
        alt={`${label} preview`}
        className={`${tall ? 'aspect-[3/4]' : 'aspect-video'} w-full rounded-xl object-cover`}
      />
    ) : (
      <div
        className={`${tall ? 'aspect-[3/4]' : 'aspect-video'} surface-soft flex items-center justify-center text-sm text-slate-500`}
      >
        {error || 'Paste a valid public image URL to preview it.'}
      </div>
    )}
  </div>
);

const validateForm = (formState) => {
  const errors = {};

  if (!formState.title.trim()) {
    errors.title = 'Title is required.';
  }

  if (!formState.shortDescription.trim()) {
    errors.shortDescription = 'Short description is required.';
  }

  if (!formState.description.trim()) {
    errors.description = 'Description is required.';
  }

  if (!formState.categoryIds.length) {
    errors.categoryIds = 'Select at least one category.';
  }

  if (!formState.genres.length) {
    errors.genres = 'Select at least one genre.';
  }

  const thumbnailError = getImageUrlError(formState.thumbnailUrl);
  const bannerError = getImageUrlError(formState.bannerUrl);
  const trailerError = getOptionalUrlError(formState.trailerUrl, 'Trailer URL');

  if (thumbnailError) {
    errors.thumbnailUrl = thumbnailError;
  }

  if (bannerError) {
    errors.bannerUrl = bannerError;
  }

  if (trailerError) {
    errors.trailerUrl = trailerError;
  }

  if (formState.type === 'movie') {
    const streamError = getVideoUrlError(formState.streamUrl);
    if (streamError) {
      errors.streamUrl = streamError;
    }
  }

  if (formState.type === 'series') {
    const populatedEpisodes = formState.episodes.filter((episode) => episode.title.trim());
    if (!populatedEpisodes.length) {
      errors.episodes = 'Add at least one episode.';
    }

    formState.episodes.forEach((episode, index) => {
      if (!episode.title.trim()) {
        return;
      }

      if (getVideoUrlError(episode.streamUrl)) {
        errors[`episode-stream-${index}`] = 'Each episode needs a valid stream URL.';
      }

      const quality1080Error = getOptionalUrlError(episode.quality1080, '1080p URL');
      const quality720Error = getOptionalUrlError(episode.quality720, '720p URL');

      if (quality1080Error) {
        errors[`episode-1080-${index}`] = quality1080Error;
      }

      if (quality720Error) {
        errors[`episode-720-${index}`] = quality720Error;
      }
    });
  }

  return errors;
};

export const AdminVideoForm = ({
  categories,
  genres,
  initialVideo,
  initialEpisodes,
  submitting,
  onCancel,
  onSubmit,
}) => {
  const [formState, setFormState] = useState(createFormState(initialVideo, initialEpisodes));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormState(createFormState(initialVideo, initialEpisodes));
    setErrors({});
  }, [initialEpisodes, initialVideo]);

  const setFieldValue = (key, value) => {
    setFormState((current) => ({
      ...current,
      [key]: value,
    }));
    setErrors((current) => {
      if (!current[key]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[key];
      return nextErrors;
    });
  };

  const toggleChoice = (key, value) => {
    setFormState((current) => {
      const currentValues = current[key] ?? [];
      const exists = currentValues.includes(value);
      return {
        ...current,
        [key]: exists
          ? currentValues.filter((entry) => entry !== value)
          : [...currentValues, value],
      };
    });
    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[key];
      return nextErrors;
    });
  };

  const updateEpisode = (index, key, value) => {
    setFormState((current) => ({
      ...current,
      episodes: current.episodes.map((episode, episodeIndex) =>
        episodeIndex === index ? { ...episode, [key]: value } : episode,
      ),
    }));
    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[`episode-stream-${index}`];
      delete nextErrors[`episode-1080-${index}`];
      delete nextErrors[`episode-720-${index}`];
      delete nextErrors.episodes;
      return nextErrors;
    });
  };

  const addEpisode = () => {
    setFormState((current) => ({
      ...current,
      episodes: [...current.episodes, createEpisodeDraft(current.episodes.length + 1)],
    }));
  };

  const removeEpisode = (index) => {
    setFormState((current) => ({
      ...current,
      episodes: current.episodes.filter((_, episodeIndex) => episodeIndex !== index),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm(formState);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      return;
    }

    await onSubmit({ formState });
  };

  const thumbnailPreviewError = formState.thumbnailUrl
    ? getImageUrlError(formState.thumbnailUrl)
    : '';
  const bannerPreviewError = formState.bannerUrl ? getImageUrlError(formState.bannerUrl) : '';

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <section className="surface-subtle p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-500">
          <Link2 className="h-3.5 w-3.5" />
          Media Links
        </div>
        <p className="text-sm leading-7 text-slate-400">
          Paste approved poster, banner, trailer, and stream links for this release.
        </p>
      </section>

      <section className="surface-panel grid gap-4 p-4 sm:p-5 lg:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Title</span>
          <input
            value={formState.title}
            onChange={(event) => setFieldValue('title', event.target.value)}
            className="field-input"
            required
          />
          {errors.title ? <p className="text-xs text-rose-300">{errors.title}</p> : null}
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Type</span>
          <select
            value={formState.type}
            onChange={(event) => setFieldValue('type', event.target.value)}
            className="field-input"
          >
            <option value="movie">Movie</option>
            <option value="series">Series</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">
            Short Description
          </span>
          <input
            value={formState.shortDescription}
            onChange={(event) => setFieldValue('shortDescription', event.target.value)}
            className="field-input"
            required
          />
          {errors.shortDescription ? (
            <p className="text-xs text-rose-300">{errors.shortDescription}</p>
          ) : null}
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Language</span>
          <input
            value={formState.language}
            onChange={(event) => setFieldValue('language', event.target.value)}
            className="field-input"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300 lg:col-span-2">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Description</span>
          <textarea
            rows={4}
            value={formState.description}
            onChange={(event) => setFieldValue('description', event.target.value)}
            className="field-input"
            required
          />
          {errors.description ? <p className="text-xs text-rose-300">{errors.description}</p> : null}
        </label>
      </section>

      <section className="surface-panel grid gap-4 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Year</span>
          <input
            type="number"
            value={formState.year}
            onChange={(event) => setFieldValue('year', Number(event.target.value))}
            className="field-input"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Status</span>
          <select
            value={formState.status}
            onChange={(event) => setFieldValue('status', event.target.value)}
            className="field-input"
          >
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Duration</span>
          <input
            value={formState.duration}
            onChange={(event) => setFieldValue('duration', event.target.value)}
            className="field-input"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Maturity</span>
          <input
            value={formState.maturityRating}
            onChange={(event) => setFieldValue('maturityRating', event.target.value)}
            className="field-input"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300 sm:col-span-2">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Studio</span>
          <input
            value={formState.studio}
            onChange={(event) => setFieldValue('studio', event.target.value)}
            className="field-input"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300 sm:col-span-2">
          <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Tags</span>
          <input
            value={formState.tags}
            onChange={(event) => setFieldValue('tags', event.target.value)}
            placeholder="samurai, sci-fi, school arc"
            className="field-input"
          />
        </label>
      </section>

      <section className="surface-panel grid gap-4 p-4 sm:p-5 xl:grid-cols-[1fr,1fr,0.95fr]">
        <div className="space-y-4">
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">
              Thumbnail URL
            </span>
            <input
              value={formState.thumbnailUrl}
              onChange={(event) => setFieldValue('thumbnailUrl', event.target.value)}
              placeholder="https://cdn.example.com/poster.jpg"
              className="field-input"
            />
            {errors.thumbnailUrl ? <p className="text-xs text-rose-300">{errors.thumbnailUrl}</p> : null}
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">
              Banner URL
            </span>
            <input
              value={formState.bannerUrl}
              onChange={(event) => setFieldValue('bannerUrl', event.target.value)}
              placeholder="https://cdn.example.com/banner.jpg"
              className="field-input"
            />
            {errors.bannerUrl ? <p className="text-xs text-rose-300">{errors.bannerUrl}</p> : null}
          </label>
        </div>
        <div className="space-y-4">
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">
              Trailer URL
            </span>
            <input
              value={formState.trailerUrl}
              onChange={(event) => setFieldValue('trailerUrl', event.target.value)}
              placeholder="https://www.youtube.com/embed/..."
              className="field-input"
            />
            {errors.trailerUrl ? <p className="text-xs text-rose-300">{errors.trailerUrl}</p> : null}
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">
              {formState.type === 'movie' ? 'Movie Stream URL' : 'Primary Stream URL'}
            </span>
            <input
              value={formState.streamUrl}
              onChange={(event) => setFieldValue('streamUrl', event.target.value)}
              placeholder="https://cdn.example.com/video.m3u8"
              disabled={formState.type !== 'movie'}
              className="field-input disabled:opacity-50"
            />
            {errors.streamUrl ? <p className="text-xs text-rose-300">{errors.streamUrl}</p> : null}
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <MediaPreview
            label="Thumbnail Preview"
            url={formState.thumbnailUrl}
            error={thumbnailPreviewError}
            tall
          />
          <MediaPreview
            label="Banner Preview"
            url={formState.bannerUrl}
            error={bannerPreviewError}
          />
        </div>
      </section>

      <section className="surface-panel grid gap-4 p-4 sm:p-5 lg:grid-cols-2">
        <div>
          <div className="mb-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Categories</p>
            {errors.categoryIds ? <p className="mt-2 text-xs text-rose-300">{errors.categoryIds}</p> : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => toggleChoice('categoryIds', category.id)}
                className={`rounded-full px-3 py-2 text-xs transition ${
                  formState.categoryIds.includes(category.id)
                    ? 'border-slate-600 bg-slate-900/92 text-white'
                    : 'border border-slate-800 bg-slate-950/78 text-slate-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Genres</p>
            {errors.genres ? <p className="mt-2 text-xs text-rose-300">{errors.genres}</p> : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre.id}
                type="button"
                onClick={() => toggleChoice('genres', genre.id)}
                className={`rounded-full px-3 py-2 text-xs transition ${
                  formState.genres.includes(genre.id)
                    ? 'border-slate-600 bg-slate-900/92 text-white'
                    : 'border border-slate-800 bg-slate-950/78 text-slate-300'
                }`}
              >
                {genre.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-panel grid gap-4 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
        <label className="flex items-center gap-3 surface-subtle px-4 py-3 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={formState.featured}
            onChange={(event) => setFieldValue('featured', event.target.checked)}
          />
          Featured
        </label>
        <label className="flex items-center gap-3 surface-subtle px-4 py-3 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={formState.isTrending}
            onChange={(event) => setFieldValue('isTrending', event.target.checked)}
          />
          Trending
        </label>
        <label className="flex items-center gap-3 surface-subtle px-4 py-3 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={formState.isNewRelease}
            onChange={(event) => setFieldValue('isNewRelease', event.target.checked)}
          />
          New Release
        </label>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
          <input
            type="number"
            value={formState.popularity}
            onChange={(event) => setFieldValue('popularity', Number(event.target.value))}
            className="field-input"
            placeholder="Popularity"
          />
          <input
            type="number"
            value={formState.views}
            onChange={(event) => setFieldValue('views', Number(event.target.value))}
            className="field-input"
            placeholder="Views"
          />
        </div>
      </section>

      {formState.type === 'series' ? (
        <section className="surface-panel p-4 sm:p-5">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Episode Builder</p>
              <h3 className="mt-2 font-display text-2xl text-white">Series episodes</h3>
              {errors.episodes ? <p className="mt-2 text-xs text-rose-300">{errors.episodes}</p> : null}
            </div>
            <button
              type="button"
              onClick={addEpisode}
              className="btn-secondary"
            >
              <Plus className="h-4 w-4" />
              Add Episode
            </button>
          </div>
          <div className="grid gap-4">
            {formState.episodes.map((episode, index) => (
              <div
                key={`${episode.id || 'episode'}-${index + 1}`}
                className="surface-subtle p-4"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="font-medium text-white">Episode {index + 1}</p>
                  {formState.episodes.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeEpisode(index)}
                      className="btn-ghost px-3 py-1.5 text-xs"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  ) : null}
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    value={episode.title}
                    onChange={(event) => updateEpisode(index, 'title', event.target.value)}
                    className="field-input"
                    placeholder="Episode title"
                  />
                  <input
                    type="number"
                    value={episode.number}
                    onChange={(event) => updateEpisode(index, 'number', Number(event.target.value))}
                    className="field-input"
                    placeholder="Episode number"
                  />
                  <input
                    value={episode.duration}
                    onChange={(event) => updateEpisode(index, 'duration', event.target.value)}
                    className="field-input"
                    placeholder="24m"
                  />
                  <div>
                    <input
                      value={episode.streamUrl}
                      onChange={(event) => updateEpisode(index, 'streamUrl', event.target.value)}
                      className="w-full field-input"
                      placeholder="Primary stream URL"
                    />
                    {errors[`episode-stream-${index}`] ? (
                      <p className="mt-2 text-xs text-rose-300">{errors[`episode-stream-${index}`]}</p>
                    ) : null}
                  </div>
                  <div>
                    <input
                      value={episode.quality1080}
                      onChange={(event) => updateEpisode(index, 'quality1080', event.target.value)}
                      className="w-full field-input"
                      placeholder="1080p URL"
                    />
                    {errors[`episode-1080-${index}`] ? (
                      <p className="mt-2 text-xs text-rose-300">{errors[`episode-1080-${index}`]}</p>
                    ) : null}
                  </div>
                  <div>
                    <input
                      value={episode.quality720}
                      onChange={(event) => updateEpisode(index, 'quality720', event.target.value)}
                      className="w-full field-input"
                      placeholder="720p URL"
                    />
                    {errors[`episode-720-${index}`] ? (
                      <p className="mt-2 text-xs text-rose-300">{errors[`episode-720-${index}`]}</p>
                    ) : null}
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={episode.description}
                  onChange={(event) => updateEpisode(index, 'description', event.target.value)}
                  className="mt-4 w-full field-input"
                  placeholder="Episode summary"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <div className="surface-panel sticky bottom-4 z-20 p-3">
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary flex-1 disabled:opacity-60"
          >
            {submitting ? 'Saving...' : initialVideo ? 'Update Video' : 'Create Video'}
          </button>
          {initialVideo ? (
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel Edit
            </button>
          ) : null}
        </div>
      </div>
    </form>
  );
};

