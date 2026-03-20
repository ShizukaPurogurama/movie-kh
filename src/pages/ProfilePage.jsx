import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { EmptyState } from '@/components/shared/EmptyState';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { VideoCard } from '@/components/shared/VideoCard';
import { useAuth } from '@/contexts/AuthContext';
import { useCatalogData } from '@/hooks/useCatalogData';
import { useUserLibrary } from '@/hooks/useUserLibrary';

export const ProfilePage = () => {
  const { user, profile, updateProfile } = useAuth();
  const { videos } = useCatalogData();
  const { favorites, watchHistory } = useUserLibrary(user?.uid);
  const [formState, setFormState] = useState({
    displayName: '',
    bio: '',
  });

  useEffect(() => {
    setFormState({
      displayName: profile?.displayName ?? '',
      bio: profile?.bio ?? '',
    });
  }, [profile?.bio, profile?.displayName]);

  const favoriteVideos = useMemo(
    () =>
      favorites
        .map((entry) => videos.find((video) => video.id === entry.videoId))
        .filter(Boolean),
    [favorites, videos],
  );

  const historyVideos = useMemo(
    () =>
      watchHistory
        .sort((first, second) => new Date(second.updatedAt) - new Date(first.updatedAt))
        .map((entry) => {
          const video = videos.find((item) => item.id === entry.videoId);
          return video ? { ...video, progress: entry.progress } : null;
        })
        .filter(Boolean),
    [videos, watchHistory],
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    await updateProfile({
      displayName: formState.displayName.trim(),
      bio: formState.bio.trim(),
    });
    toast.success('Profile updated');
  };

  return (
    <div className="page-container space-y-8 py-6 md:py-8">
      <section className="grid gap-8 lg:grid-cols-[0.92fr,1.08fr]">
        <div className="surface-panel p-6">
          <div className="flex items-center gap-4">
            <img
              src={
                profile?.avatar ||
                `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(
                  profile?.displayName || user?.email || 'Viewer',
                )}`
              }
              alt={profile?.displayName}
              className="h-20 w-20 rounded-full border border-slate-700 bg-slate-900"
            />
            <div>
              <p className="eyebrow">Profile</p>
              <h1 className="mt-2 font-display text-4xl text-white">{profile?.displayName}</h1>
              <p className="mt-2 text-sm text-slate-400">{profile?.email}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="stat-card p-4">
              <p className="eyebrow">Plan</p>
              <p className="mt-2 font-display text-2xl text-white">{profile?.plan ?? 'Pulse'}</p>
            </div>
            <div className="stat-card p-4">
              <p className="eyebrow">Favorites</p>
              <p className="mt-2 font-display text-2xl text-white">{favoriteVideos.length}</p>
            </div>
            <div className="stat-card p-4">
              <p className="eyebrow">History</p>
              <p className="mt-2 font-display text-2xl text-white">{historyVideos.length}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="surface-panel p-6">
          <SectionTitle
            eyebrow="Account"
            title="Edit your profile"
            description="Update how you appear across comments, favorites, and your personal watchlist."
          />
          <div className="mt-6 grid gap-4">
            <label className="space-y-2 text-sm text-slate-300">
              <span className="field-label">Display Name</span>
              <input
                value={formState.displayName}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, displayName: event.target.value }))
                }
                className="field-input"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span className="field-label">Bio</span>
              <textarea
                rows={4}
                value={formState.bio}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, bio: event.target.value }))
                }
                className="field-input min-h-[8rem] leading-6"
              />
            </label>
            <button type="submit" className="btn-primary w-fit">
              Save Profile
            </button>
          </div>
        </form>
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="My List"
          title="Saved favorites"
          description="Keep the titles you want to revisit, finish later, or recommend to friends."
        />
        {favoriteVideos.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {favoriteVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No saved favorites"
            description="Add titles from any details page to build a personal watch list."
          />
        )}
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Watch History"
          title="Recently watched"
          description="Resume progress or revisit previous movies and episodes."
        />
        {historyVideos.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {historyVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No watch history yet"
            description="Start a movie or episode and this section will populate automatically."
          />
        )}
      </section>
    </div>
  );
};
