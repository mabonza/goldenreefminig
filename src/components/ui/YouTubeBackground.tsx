import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/useReveal";

interface YouTubeBackgroundProps {
  videoId: string;
  title: string;
}

interface YTPlayer {
  destroy: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
}

interface YTPlayerEvent {
  data: number;
  target: YTPlayer;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    options: {
      videoId: string;
      host?: string;
      playerVars: Record<string, number | string>;
      events: {
        onReady?: (event: YTPlayerEvent) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: { ENDED: number; PLAYING: number };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiLoadPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise((resolve) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      resolve(window.YT as YTNamespace);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);
  });

  return apiLoadPromise;
}

export default function YouTubeBackground({ videoId, title }: YouTubeBackgroundProps) {
  const reducedMotion = usePrefersReducedMotion();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (reducedMotion || !mountRef.current) return;

    let cancelled = false;

    loadYouTubeApi().then((YT) => {
      if (cancelled || !mountRef.current) return;
      playerRef.current = new YT.Player(mountRef.current, {
        videoId,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          iv_load_policy: 3,
        },
        events: {
          onReady: (event) => event.target.playVideo(),
          onStateChange: (event) => {
            // Loop by manually restarting on end instead of the loop+playlist URL
            // trick — that trick puts the player in "playlist mode," which shows
            // prev/next navigation controls even with controls=0.
            if (event.data === YT.PlayerState.ENDED) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
        },
      });
    });

    // The player shows its own pause-icon/suggestion chrome for a variable,
    // unpredictable period after autoplay starts (not reliably tied to the
    // PLAYING event — confirmed by direct observation, anywhere from ~2s to
    // ~7s across repeated loads). A static cover hides that flash; reveal
    // only after a generous fixed delay that comfortably outlasts it.
    const revealTimer = window.setTimeout(() => setIsPlaying(true), 8000);

    return () => {
      cancelled = true;
      window.clearTimeout(revealTimer);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [videoId, reducedMotion]);

  if (reducedMotion) {
    // Respect prefers-reduced-motion: show a static frame instead of an autoplaying,
    // looping video (avoids indefinite motion for vestibular-sensitive users).
    return (
      <div className="hero-video hero-video--static">
        <img
          src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
          alt={title}
          className="hero-video__poster"
        />
      </div>
    );
  }

  return (
    <div className="hero-video" aria-hidden="true">
      <div ref={mountRef} className="hero-video__mount" />
      <img
        src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
        alt=""
        className={`hero-video__poster hero-video__poster--cover ${isPlaying ? "is-hidden" : ""}`.trim()}
      />
      {/* Permanent click/hover shield. The video is purely decorative — this
          guarantees the cursor can never reach the embedded player, since
          relying on the iframe's own pointer-events isn't reliable across
          browsers for this cross-origin embed (YouTube's hover UI — pause
          icon, suggestions — can still appear even with pointer-events: none
          set on the iframe itself). */}
      <div className="hero-video__shield" />
    </div>
  );
}
