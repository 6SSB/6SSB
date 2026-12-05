import { useCallback, useEffect, useRef, useState } from "react";
import {
  Disc3,
  ExternalLink,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { alanWalkerTracks } from "../data/content";

let ytApiPromise = null;

function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.reject(new Error("No window"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    const timeoutId = window.setTimeout(() => {
      reject(new Error("YouTube API load timeout"));
    }, 6000);

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeoutId);
      if (typeof prevCallback === "function") prevCallback();
      resolve(window.YT);
    };

    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timeoutId);
        reject(new Error("YouTube API blocked or offline"));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

/**
 * Home sound controller playing Alan Walker's famous works via YouTube IFrame API,
 * with a Web Audio melodic synth fallback if YouTube is unavailable or offline.
 */
export default function SoundController() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(65);
  const [mode, setMode] = useState("loading"); // 'youtube' | 'synth' | 'loading'

  const playerHostRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const synthRef = useRef(null);
  const volumeRef = useRef(volume);
  const mutedRef = useRef(isMuted);

  useEffect(() => {
    volumeRef.current = volume;
    mutedRef.current = isMuted;
  }, [volume, isMuted]);

  const currentTrack = alanWalkerTracks[trackIndex];

  const stopSynth = useCallback(() => {
    const synth = synthRef.current;
    if (!synth) return;
    window.clearInterval(synth.intervalId);
    synth.nodes.forEach((n) => {
      try {
        n.stop();
      } catch {
        /* already stopped */
      }
    });
    synth.context.close().catch(() => {});
    synthRef.current = null;
  }, []);

  const startSynth = useCallback(async () => {
    stopSynth();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    if (context.state === "suspended") await context.resume();

    const masterGain = context.createGain();
    const effectiveVol = mutedRef.current ? 0 : (volumeRef.current / 100) * 0.16;
    masterGain.gain.value = effectiveVol;
    masterGain.connect(context.destination);

    // Atmospheric progression inspired by melodic EDM (Am -> F -> C -> G)
    const chords = [
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [130.81, 196.0, 261.63],
      [196.0, 246.94, 293.66],
    ];
    const leadPattern = [659.25, 523.25, 587.33, 659.25, 440.0, 523.25, 493.88, 392.0];

    const nodes = [];
    let step = 0;

    const triggerStep = () => {
      const now = context.currentTime;
      const chord = chords[Math.floor(step / 4) % chords.length];

      if (step % 4 === 0) {
        chord.forEach((freq) => {
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.18, now + 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.85);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(now);
          osc.stop(now + 1.9);
          nodes.push(osc);
        });
      }

      const leadOsc = context.createOscillator();
      const leadGain = context.createGain();
      leadOsc.type = "sine";
      leadOsc.frequency.setValueAtTime(leadPattern[step % leadPattern.length], now);
      leadGain.gain.setValueAtTime(0.001, now);
      leadGain.gain.exponentialRampToValueAtTime(0.26, now + 0.04);
      leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      leadOsc.connect(leadGain);
      leadGain.connect(masterGain);
      leadOsc.start(now);
      leadOsc.stop(now + 0.45);
      nodes.push(leadOsc);

      if (nodes.length > 32) {
        nodes.splice(0, nodes.length - 32);
      }
      step += 1;
    };

    triggerStep();
    const intervalId = window.setInterval(triggerStep, 460);
    synthRef.current = { context, masterGain, intervalId, nodes };
  }, [stopSynth]);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !playerHostRef.current) return;
        ytPlayerRef.current = new YT.Player(playerHostRef.current, {
          height: "1",
          width: "1",
          videoId: alanWalkerTracks[0].youtubeId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            playsinline: 1,
            rel: 0,
            loop: 1,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              event.target.setVolume(volumeRef.current);
              if (mutedRef.current) event.target.mute();
              setMode("youtube");
            },
            onStateChange: (event) => {
              if (cancelled) return;
              if (event.data === YT.PlayerState.ENDED) {
                setTrackIndex((prev) => (prev + 1) % alanWalkerTracks.length);
              } else if (event.data === YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (event.data === YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              }
            },
            onError: () => {
              if (!cancelled) setMode("synth");
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) setMode("synth");
      });

    return () => {
      cancelled = true;
      stopSynth();
      try {
        ytPlayerRef.current?.destroy?.();
      } catch {
        /* ignore cleanup errors */
      }
      ytPlayerRef.current = null;
    };
  }, [stopSynth]);

  // Sync track changes with YouTube player when active.
  useEffect(() => {
    const player = ytPlayerRef.current;
    if (mode !== "youtube" || !player) return;
    if (isPlaying && typeof player.loadVideoById === "function") {
      player.loadVideoById(currentTrack.youtubeId);
    } else if (typeof player.cueVideoById === "function") {
      player.cueVideoById(currentTrack.youtubeId);
    }
  }, [currentTrack.youtubeId, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  const applyVolumeToActiveEngine = (nextVol, nextMuted) => {
    const player = ytPlayerRef.current;
    if (mode === "youtube" && player) {
      if (typeof player.setVolume === "function") player.setVolume(nextVol);
      if (nextMuted && typeof player.mute === "function") player.mute();
      if (!nextMuted && typeof player.unMute === "function") player.unMute();
    }
    if (synthRef.current) {
      const target = nextMuted ? 0 : (nextVol / 100) * 0.16;
      synthRef.current.masterGain.gain.setTargetAtTime(
        target,
        synthRef.current.context.currentTime,
        0.04
      );
    }
  };

  const handleTogglePlay = async () => {
    if (mode === "youtube" && ytPlayerRef.current) {
      if (isPlaying) {
        ytPlayerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        ytPlayerRef.current.setVolume(volume);
        if (isMuted) ytPlayerRef.current.mute();
        else ytPlayerRef.current.unMute();
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
      }
      return;
    }

    // Fallback synth mode when YouTube is offline/loading
    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      await startSynth();
      setIsPlaying(true);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    applyVolumeToActiveEngine(volume, nextMuted);
  };

  const handleVolumeChange = (e) => {
    const nextVol = Number(e.target.value);
    const nextMuted = nextVol === 0;
    setVolume(nextVol);
    setIsMuted(nextMuted);
    applyVolumeToActiveEngine(nextVol, nextMuted);
  };

  const handleStepTrack = (delta) => {
    setTrackIndex((prev) => (prev + delta + alanWalkerTracks.length) % alanWalkerTracks.length);
  };

  return (
    <div className="glass-card sound-dock" aria-label="Home Audio Sound Controller">
      <div ref={playerHostRef} className="sound-yt-host" aria-hidden="true" />

      <div className="sound-dock-top">
        <div className="sound-track-info">
          <span className={`sound-disc ${isPlaying ? "is-spinning" : ""}`} aria-hidden="true">
            <Disc3 size={18} color="#126BFF" />
          </span>
          <div className="sound-track-meta">
            <div className="sound-track-title">
              {currentTrack.artist} — {currentTrack.title}
            </div>
            <div className="sound-track-sub">
              {mode === "youtube"
                ? isPlaying
                  ? "Playing Official Track"
                  : "Ready • Alan Walker Mix"
                : mode === "synth"
                  ? isPlaying
                    ? "Playing Offline Synth Tribute"
                    : "Offline Synth Mode Ready"
                  : "Initializing Audio..."}
            </div>
          </div>
        </div>

        <div className={`sound-eq ${isPlaying ? "is-active" : ""}`} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="sound-track-pills" role="group" aria-label="Alan Walker Tracks">
        {alanWalkerTracks.map((track, index) => (
          <button
            key={track.id}
            type="button"
            className={`sound-track-pill ${index === trackIndex ? "is-active" : ""}`}
            onClick={() => setTrackIndex(index)}
          >
            {track.title}
          </button>
        ))}
      </div>

      <div className="sound-controls-row">
        <div className="sound-transport">
          <button
            type="button"
            className="sound-icon-btn"
            onClick={() => handleStepTrack(-1)}
            aria-label="Previous Alan Walker track"
            title="Previous track"
          >
            <SkipBack size={15} />
          </button>

          <button
            type="button"
            className={`sound-play-btn ${isPlaying ? "is-playing" : ""}`}
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? "Sound On" : "Play Sound"}</span>
          </button>

          <button
            type="button"
            className="sound-icon-btn"
            onClick={() => handleStepTrack(1)}
            aria-label="Next Alan Walker track"
            title="Next track"
          >
            <SkipForward size={15} />
          </button>
        </div>

        <div className="sound-volume-group">
          <button
            type="button"
            className="sound-icon-btn"
            onClick={handleToggleMute}
            aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? <VolumeX size={16} color="#FF304F" /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="sound-volume-slider"
            aria-label="Sound volume"
          />
          <a
            href={currentTrack.spotifyUrl}
            target="_blank"
            rel="noreferrer"
            className="sound-icon-btn"
            title={`Open ${currentTrack.title} on Spotify`}
            aria-label={`Open ${currentTrack.title} on Spotify`}
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
