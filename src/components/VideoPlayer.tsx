import React, { useEffect, useRef, useState, useCallback } from 'react';
import { getSafeVideoEmbedUrl } from '../lib/security';


interface VideoPlayerProps {
  url: string;
  title?: string;
  onLoad?: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url, title = 'Video Player', onLoad }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (onLoad) onLoad();
  }, [url, onLoad]);

  // Fullscreen handling (works for any provider)
  const inFullscreen = useCallback(() => {
    const el: any = document.fullscreenElement || (document as any).webkitFullscreenElement || (document as any).mozFullScreenElement || (document as any).msFullscreenElement;
    return el === containerRef.current;
  }, []);

  const enterFullscreen = useCallback(async () => {
    const el = containerRef.current as any;
    if (!el) return;
    try {
      if (el.requestFullscreen) await el.requestFullscreen();
      else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
      else if (el.msRequestFullscreen) await el.msRequestFullscreen();
    } catch (e) {
      console.warn('Enter fullscreen failed', e);
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    const doc: any = document;
    try {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
      else if (doc.msExitFullscreen) await doc.msExitFullscreen();
    } catch (e) {
      console.warn('Exit fullscreen failed', e);
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (inFullscreen()) await exitFullscreen();
    else await enterFullscreen();
  }, [enterFullscreen, exitFullscreen, inFullscreen]);

  useEffect(() => {
    const onChange = () => setIsFullscreen(inFullscreen());
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange as any);
    document.addEventListener('mozfullscreenchange', onChange as any);
    document.addEventListener('MSFullscreenChange', onChange as any);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange as any);
      document.removeEventListener('mozfullscreenchange', onChange as any);
      document.removeEventListener('MSFullscreenChange', onChange as any);
    };
  }, [inFullscreen]);

  const embedUrl = getSafeVideoEmbedUrl(url);
  const isStreamtape = embedUrl ? /streamtape\.com/.test(embedUrl) : false;

  return (
    <div ref={containerRef} className="absolute inset-0">
      {embedUrl ? (
        <iframe
          ref={iframeRef}
          src={embedUrl}
          title={title}
          className="absolute top-0 left-0 w-full h-full"
          frameBorder="0"
          {...(!isStreamtape && {
            sandbox: 'allow-scripts allow-same-origin allow-presentation allow-popups'
          })}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-[#13131f] p-6 text-center">
          <div>
            <p className="text-sm font-semibold text-red-400">Blocked untrusted video source</p>
            <p className="mt-2 text-xs text-gray-400">
              This player URL is not on the trusted embed allowlist.
            </p>
          </div>
        </div>
      )}

      {embedUrl && !isStreamtape && (
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          className="absolute bottom-2 right-2 z-10 bg-black/60 hover:bg-black/70 text-white rounded px-2 py-1 text-xs flex items-center gap-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            {isFullscreen ? (
              <path fillRule="evenodd" d="M7 3a1 1 0 011 1v2h2a1 1 0 110 2H7a1 1 0 01-1-1V4a1 1 0 011-1zm6 0a1 1 0 00-1 1v3h-3a1 1 0 100 2h4a1 1 0 001-1V4a1 1 0 00-1-1zM7 12a1 1 0 011 1v3a1 1 0 11-2 0v-2H4a1 1 0 110-2h3zm9 1a1 1 0 00-1-1h-4a1 1 0 100 2h3v2a1 1 0 102 0v-3z" clipRule="evenodd" />
            ) : (
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h3a1 1 0 110 2H6v2a1 1 0 11-2 0V4zm11-1a1 1 0 00-1 1v2h-2a1 1 0 100 2h3a1 1 0 001-1V4a1 1 0 00-1-1zM4 13a1 1 0 011-1h2a1 1 0 110 2H5v2a1 1 0 11-2 0v-3zm12-1a1 1 0 00-1 1v2h-2a1 1 0 100 2h3a1 1 0 001-1v-3z" clipRule="evenodd" />
            )}
          </svg>
          <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
        </button>
      )}
    </div>
  );
};

export default VideoPlayer;
