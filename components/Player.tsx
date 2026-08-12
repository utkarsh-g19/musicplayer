"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playlist } from "@/data/playlist";

// ---------- Minimal YouTube IFrame API typings (kept local, not worth a dep) ----------
type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  loadVideoById: (id: string) => void;
  destroy: () => void;
};

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: Record<string, unknown>
      ) => YTPlayer;
      PlayerState: { PLAYING: number; PAUSED: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function Player() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);

  const playerRef = useRef<YTPlayer | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const track = playlist[index];

  // ---------- Load the IFrame API + construct the player once ----------
  useEffect(() => {
    function createPlayer() {
      if (!containerRef.current || !window.YT) return;
      playerRef.current = new window.YT.Player(containerRef.current, {
        height: "0",
        width: "0",
        videoId: playlist[0].id,
        playerVars: { playsinline: 1, controls: 0, disablekb: 1 },
        events: {
          onReady: () => setReady(true),
          onStateChange: (e: { data: number }) => {
            if (!window.YT) return;
            if (e.data === window.YT.PlayerState.PLAYING) setIsPlaying(true);
            if (e.data === window.YT.PlayerState.PAUSED) setIsPlaying(false);
            if (e.data === window.YT.PlayerState.ENDED) {
              setIndex((i) => (i + 1) % playlist.length);
            }
          },
        },
      });
    }

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
      window.onYouTubeIframeAPIReady = createPlayer;
    }

    return () => {
      playerRef.current?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Load the current track whenever index changes ----------
  useEffect(() => {
    if (!ready || !playerRef.current) return;
    playerRef.current.loadVideoById(track.id);
    setElapsed(0);
    setDuration(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, ready]);

  // ---------- Poll playback position while playing ----------
  useEffect(() => {
    if (isPlaying) {
      pollRef.current = setInterval(() => {
        const p = playerRef.current;
        if (!p) return;
        setElapsed(p.getCurrentTime());
        const d = p.getDuration();
        if (d) setDuration(d);
      }, 250);
    }
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [isPlaying]);

  const togglePlay = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    isPlaying ? p.pauseVideo() : p.playVideo();
  }, [isPlaying]);

  const next = useCallback(() => setIndex((i) => (i + 1) % playlist.length), []);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + playlist.length) % playlist.length),
    []
  );

  const seekToRatio = useCallback(
    (ratio: number) => {
      const p = playerRef.current;
      if (!p || !duration) return;
      const target = Math.min(Math.max(ratio, 0), 1) * duration;
      p.seekTo(target, true);
      setElapsed(target);
    },
    [duration]
  );

  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seekToRatio((e.clientX - rect.left) / rect.width);
  };

  const cover = `https://i.ytimg.com/vi/${track.id}/hqdefault.jpg`;
  const progress = duration ? elapsed / duration : 0;

  return (
    <div className="w-full max-w-xl px-4">
      {/* Hidden YouTube host element — the API replaces this div with an iframe */}
      <div ref={containerRef} className="pointer-events-none absolute h-0 w-0 opacity-0" />

      {/* ---------- Desktop: one horizontal glass pill ---------- */}
      <div className="glass hidden sm:flex items-center rounded-full p-3 pr-5 gap-4">
        <div className="relative h-[88px] w-[88px] shrink-0">
          <img
            src={cover}
            alt=""
            className={`h-full w-full rounded-full object-cover shadow-lg ${
              isPlaying ? "vinyl-spin" : ""
            }`}
            style={{ animationPlayState: isPlaying ? "running" : "paused" }}
          />
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[15px] font-semibold text-dusk-50">
            {track.title}
          </p>
          <p className="truncate text-[12.5px] text-dusk-50/70">{track.artist}</p>

          <div
            role="slider"
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            tabIndex={0}
            onClick={handleSeekClick}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") seekToRatio(progress + 0.02);
              if (e.key === "ArrowLeft") seekToRatio(progress - 0.02);
            }}
            className="group relative mt-2 flex h-6 cursor-pointer items-center"
          >
            <div className="seek-rail relative h-[3px] w-full overflow-hidden rounded-full">
              <div
                className="seek-fill absolute inset-y-0 left-0 rounded-full"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <div
              className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-dusk-50 opacity-0 shadow transition-opacity group-hover:opacity-100"
              style={{ left: `${progress * 100}%` }}
            />
          </div>

          <div className="mt-1 flex justify-between text-[10.5px] tabular-nums text-dusk-50/50">
            <span>{formatTime(elapsed)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <Transport
          isPlaying={isPlaying}
          onPrev={prev}
          onNext={next}
          onToggle={togglePlay}
          size="desktop"
        />
      </div>

      {/* ---------- Mobile: stacked card ---------- */}
      <div className="glass flex sm:hidden flex-col items-center gap-3 rounded-3xl p-5">
        <div className="relative h-40 w-40">
          <img
            src={cover}
            alt=""
            className={`h-full w-full rounded-full object-cover shadow-lg ${
              isPlaying ? "vinyl-spin" : ""
            }`}
            style={{ animationPlayState: isPlaying ? "running" : "paused" }}
          />
          <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 ring-2 ring-white/40" />
        </div>

        <div className="w-full text-center">
          <p className="truncate font-display text-lg font-semibold text-dusk-50">
            {track.title}
          </p>
          <p className="truncate text-[13px] text-dusk-50/70">{track.artist}</p>
        </div>

        <div
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          tabIndex={0}
          onClick={handleSeekClick}
          className="relative flex h-6 w-full cursor-pointer items-center"
        >
          <div className="seek-rail relative h-[3px] w-full overflow-hidden rounded-full">
            <div
              className="seek-fill absolute inset-y-0 left-0 rounded-full"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
        <div className="flex w-full justify-between text-[10.5px] tabular-nums text-dusk-50/50">
          <span>{formatTime(elapsed)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <Transport
          isPlaying={isPlaying}
          onPrev={prev}
          onNext={next}
          onToggle={togglePlay}
          size="mobile"
        />
      </div>
    </div>
  );
}

function Transport({
  isPlaying,
  onPrev,
  onNext,
  onToggle,
  size,
}: {
  isPlaying: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggle: () => void;
  size: "desktop" | "mobile";
}) {
  const gap = size === "desktop" ? "gap-3 ml-2" : "gap-6 mt-1";
  return (
    <div className={`flex shrink-0 items-center ${gap}`}>
      <IconButton label="Previous" onClick={onPrev}>
        <PrevIcon />
      </IconButton>
      <IconButton label={isPlaying ? "Pause" : "Play"} onClick={onToggle} primary>
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </IconButton>
      <IconButton label="Next" onClick={onNext}>
        <NextIcon />
      </IconButton>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  children,
  primary,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex items-center justify-center rounded-full transition hover:text-marigold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold-400/70 ${
        primary
          ? "h-10 w-10 bg-dusk-50 text-riverbrown-900 hover:text-riverbrown-900 hover:bg-marigold-400"
          : "h-8 w-8 text-dusk-50/85"
      }`}
    >
      {children}
    </button>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M4 2.5v11l9-5.5-9-5.5z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <rect x="3.5" y="2.5" width="3" height="11" rx="0.5" />
      <rect x="9.5" y="2.5" width="3" height="11" rx="0.5" />
    </svg>
  );
}
function PrevIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <rect x="2.5" y="2.5" width="1.8" height="11" />
      <path d="M13.5 2.5v11l-8.5-5.5 8.5-5.5z" />
    </svg>
  );
}
function NextIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <rect x="11.7" y="2.5" width="1.8" height="11" />
      <path d="M2.5 2.5v11l8.5-5.5-8.5-5.5z" />
    </svg>
  );
}
