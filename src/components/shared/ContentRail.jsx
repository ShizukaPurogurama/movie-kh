import { VideoCard } from '@/components/shared/VideoCard';

export const ContentRail = ({ videos }) => (
  <div className="-mx-3 overflow-x-auto px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-4 sm:px-4 sm:pb-4">
    <div className="flex snap-x snap-mandatory gap-3 sm:gap-4">
      {videos.map((video, index) => (
        <div
          key={video.id}
          className="min-w-[10.75rem] snap-start sm:min-w-[12.5rem] md:min-w-[15rem] lg:min-w-[17rem]"
        >
          <VideoCard video={video} priority={index < 2} />
        </div>
      ))}
    </div>
  </div>
);
