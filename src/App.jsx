import { useCallback, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaBullseye,
  FaCameraRetro,
  FaChevronLeft,
  FaChevronRight,
  FaDice,
  FaGamepad,
  FaGift,
  FaHeart,
  FaMusic,
  FaPause,
  FaPlay,
  FaStar,
  FaVolumeMute,
  FaYoutube,
  FaVolumeUp
} from "react-icons/fa";
import { IoSparkles } from "react-icons/io5";
import { MdCelebration, MdOutlineCake } from "react-icons/md";
import { RiEmotionHappyFill } from "react-icons/ri";

const VIBES = [
  {
    icon: FaGift,
    title: "Banyak rezeki",
    text: "semoga ka err selalu dimudahkan rezeki."
  },
  {
    icon: IoSparkles,
    title: "Makin seksih",
    text: "Doaku selama ini semoga ka err makin cekcih tahun ini."
  },
  {
    icon: FaHeart,
    title: "Sehat selalu",
    text: "Ka err harus selalu fit yaa, semoga sehat selalu."
  },
  {
    icon: FaStar,
    title: "WYATB",
    text: "Wish You All The Best."
  }
];

const PLAYLIST = [
  {
    title: "Happy Birthday",
    artist: "Kak Err & The Vibes",
    icon: FaMusic,
    sourceType: "youtube",
    videoId: "DAnWSSfsQgs"
  },
  {
    title: "Gratitude Anthem",
    artist: "Local MP3",
    icon: FaVolumeUp,
    sourceType: "local",
    audioSrc: "/media/audio/gratitude-anthem.mp3"
  }
];

const GALLERY_ITEMS = [
  {
    src: "/media/gallery/01-neon-red.png",
    title: "Neon Red Statement",
    spot: "Pose fierce di lorong neon rainbow",
    tag: "Night Glow"
  },
  {
    src: "/media/gallery/02-street-couple.png",
    title: "Street Poster Date",
    spot: "Wall art + birthday doodle vibes",
    tag: "Urban Couple"
  },
  {
    src: "/media/gallery/03-yellow-style.png",
    title: "Yellow Swag Moment",
    spot: "All-yellow fit di backdrop SWAG",
    tag: "Bold Pop"
  },
  {
    src: "/media/gallery/04-edgy-subway.png",
    title: "Edgy Subway Twins",
    spot: "Metro pose dengan black monochrome energy",
    tag: "Dark Chic"
  },
  {
    src: "/media/gallery/05-jawa-pride-sunset.png",
    title: "Jawa Pride Sunset",
    spot: "Golden hour di pantai dengan nuansa batik",
    tag: "Cultural Glow"
  },
  {
    src: "/media/gallery/06-night-squad.png",
    title: "Midnight Squad",
    spot: "Formasi team hitam di stage malam",
    tag: "Squad Goals"
  },
  {
    src: "/media/gallery/07-surf-sunset.png",
    title: "Surf & Sunset Duo",
    spot: "Beach mood ungu sambil bawa surfboard",
    tag: "Ocean Vibes"
  },
  {
    src: "/media/gallery/08-friends-camp.png",
    title: "Friends Night Camp",
    spot: "Foto rame-rame di taman malam penuh heart sparkles",
    tag: "Bestie Frame"
  }
];

const WISH_OPTIONS = [
  { label: "Cuan", text: "Semoga rezeki datang dari banyak arah tanpa drama." },
  { label: "Health", text: "Semoga badan fit, pikiran chill, dan tidur selalu nyenyak." },
  { label: "Travel", text: "Semoga banyak trip seru dan itinerary yang memorable." },
  { label: "Career", text: "Semoga semua rencana kerja naik level dengan lancar." },
  { label: "Joy", text: "Semoga tiap hari ada alasan buat senyum dan ketawa." },
  { label: "Love", text: "Semoga dikelilingi orang tulus yang support kamu selalu." },
  { label: "Luck", text: "Semoga hoki nempel terus buat setiap langkah baru." },
  { label: "Growth", text: "Semoga makin percaya diri dan makin bersinar tahun ini." }
];

const FLOATERS = [
  { Icon: FaGift, top: "12%", left: "8%", delay: 0, size: 22 },
  { Icon: FaHeart, top: "8%", right: "14%", delay: 0.4, size: 24 },
  { Icon: MdCelebration, top: "42%", left: "6%", delay: 0.8, size: 26 },
  { Icon: RiEmotionHappyFill, top: "68%", right: "8%", delay: 1.1, size: 24 },
  { Icon: IoSparkles, top: "86%", left: "18%", delay: 1.5, size: 20 }
];

function randomArenaPoint() {
  return {
    x: Math.floor(Math.random() * 78) + 8,
    y: Math.floor(Math.random() * 70) + 10
  };
}

function App() {
  const [partyMode, setPartyMode] = useState(false);
  const [confettiCount, setConfettiCount] = useState(0);
  const [activeTrack, setActiveTrack] = useState(0);
  const [blastCountdown, setBlastCountdown] = useState(10);
  const [blastRound, setBlastRound] = useState(1);
  const [shockScreen, setShockScreen] = useState(false);
  const [blastFlash, setBlastFlash] = useState(false);

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activePhoto, setActivePhoto] = useState(0);
  const [galleryTilt, setGalleryTilt] = useState({ x: 0, y: 0 });
  const [autoPlayGallery, setAutoPlayGallery] = useState(true);
  const [galleryNudge, setGalleryNudge] = useState(0);

  const [catchRunning, setCatchRunning] = useState(false);
  const [catchScore, setCatchScore] = useState(0);
  const [catchTime, setCatchTime] = useState(20);
  const [bestCatchScore, setBestCatchScore] = useState(0);
  const [catchTarget, setCatchTarget] = useState({
    x: 50,
    y: 45,
    token: 0
  });

  const [wheelRotation, setWheelRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [activeWish, setActiveWish] = useState(
    "Tap spin lalu lihat lucky wish untuk Kak Err."
  );

  const [musicPlaying, setMusicPlaying] = useState(true);
  const [musicMuted, setMusicMuted] = useState(true);
  const [youtubeReady, setYoutubeReady] = useState(false);
  const [youtubeError, setYoutubeError] = useState("");

  const playerHostRef = useRef(null);
  const playerRef = useRef(null);
  const localAudioRef = useRef(null);

  const trackInfo = PLAYLIST[activeTrack];
  const nextTrack = PLAYLIST[(activeTrack + 1) % PLAYLIST.length];
  const localTrack = PLAYLIST.find((track) => track.sourceType === "local");
  const musicControlsReady =
    trackInfo.sourceType === "youtube" ? youtubeReady : true;
  const activePhotoData = GALLERY_ITEMS[activePhoto];
  const wheelSlice = 360 / WISH_OPTIONS.length;

  const launchPartyEffect = useCallback((mode = "manual") => {
    const palette = ["#ff6b6b", "#ffd166", "#06d6a0", "#00a6fb", "#f15bb5"];
    const introMode = mode === "intro";
    const spreadBoost = introMode ? 95 : 80;
    const particleBoost = introMode ? 95 : 120;

    confetti({
      particleCount: particleBoost,
      spread: spreadBoost,
      startVelocity: introMode ? 34 : 40,
      angle: 60,
      origin: { x: 0.15, y: 0.62 },
      colors: palette
    });

    confetti({
      particleCount: particleBoost,
      spread: spreadBoost,
      startVelocity: introMode ? 34 : 40,
      angle: 120,
      origin: { x: 0.85, y: 0.62 },
      colors: palette
    });

    confetti({
      particleCount: introMode ? 240 : 220,
      spread: 360,
      startVelocity: introMode ? 28 : 24,
      scalar: 0.95,
      origin: { x: 0.5, y: 0.52 },
      colors: palette
    });

    setConfettiCount((count) => count + 1);
    setPartyMode(true);
    window.setTimeout(() => setPartyMode(false), introMode ? 2200 : 1600);
  }, []);

  const triggerShockBlast = useCallback(() => {
    launchPartyEffect("intro");

    confetti({
      particleCount: 220,
      spread: 360,
      startVelocity: 55,
      scalar: 1.12,
      origin: { x: 0.5, y: 0.45 },
      colors: ["#ff6b6b", "#ffd166", "#06d6a0", "#00a6fb", "#ffffff"]
    });

    setShockScreen(true);
    setBlastFlash(true);
    setBlastRound((round) => round + 1);

    if (window.navigator.vibrate) {
      window.navigator.vibrate([110, 45, 110, 45, 160]);
    }

    window.setTimeout(() => setShockScreen(false), 820);
    window.setTimeout(() => setBlastFlash(false), 560);
  }, [launchPartyEffect]);

  useEffect(() => {
    const introKey = "hbd-kak-err-intro-party";

    if (window.sessionStorage.getItem(introKey)) {
      return undefined;
    }

    window.sessionStorage.setItem(introKey, "1");

    const timer = window.setTimeout(() => {
      launchPartyEffect("intro");
    }, 650);

    return () => window.clearTimeout(timer);
  }, [launchPartyEffect]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setBlastCountdown((current) => {
        if (current <= 1) {
          triggerShockBlast();
          return 10;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [triggerShockBlast]);

  useEffect(() => {
    let disposed = false;

    const initializePlayer = () => {
      if (disposed || playerRef.current || !playerHostRef.current) {
        return;
      }

      if (!window.YT || !window.YT.Player) {
        return;
      }

      playerRef.current = new window.YT.Player(playerHostRef.current, {
        width: "1",
        height: "1",
        videoId: PLAYLIST[0].videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          fs: 0
        },
        events: {
          onReady: (event) => {
            if (disposed) {
              return;
            }

            setYoutubeReady(true);
            setYoutubeError("");
            event.target.mute();
            event.target.playVideo();
          },
          onStateChange: (event) => {
            if (disposed || !window.YT || !window.YT.PlayerState) {
              return;
            }

            if (event.data === window.YT.PlayerState.ENDED) {
              setActiveTrack((current) => (current + 1) % PLAYLIST.length);
              setMusicPlaying(true);
            }

            if (event.data === window.YT.PlayerState.PLAYING) {
              setMusicPlaying(true);
            }
          },
          onError: () => {
            if (disposed) {
              return;
            }

            setYoutubeError(
              "Track YouTube ini tidak bisa diputar otomatis. Coba pilih track lain."
            );
          }
        }
      });
    };

    if (!window.YT || !window.YT.Player) {
      const existingScript = document.querySelector("script[data-youtube-api='true']");

      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.dataset.youtubeApi = "true";
        document.head.append(script);
      }
    }

    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      initializePlayer();
    };

    initializePlayer();

    const poller = window.setInterval(() => {
      if (window.YT && window.YT.Player) {
        initializePlayer();
        window.clearInterval(poller);
      }
    }, 320);

    return () => {
      disposed = true;
      window.clearInterval(poller);

      if (previousReady) {
        window.onYouTubeIframeAPIReady = previousReady;
      } else {
        delete window.onYouTubeIframeAPIReady;
      }

      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const selectedTrack = PLAYLIST[activeTrack];
    if (!selectedTrack) {
      return;
    }

    setYoutubeError("");

    if (selectedTrack.sourceType === "youtube") {
      const localAudio = localAudioRef.current;
      if (localAudio) {
        localAudio.pause();
        localAudio.currentTime = 0;
      }

      if (!youtubeReady || !playerRef.current || !selectedTrack.videoId) {
        return;
      }

      try {
        playerRef.current.loadVideoById(selectedTrack.videoId);
      } catch {
        setYoutubeError("Gagal pindah ke track playlist berikutnya.");
      }

      return;
    }

    if (youtubeReady && playerRef.current) {
      playerRef.current.pauseVideo();
    }

    const localAudio = localAudioRef.current;
    if (localAudio) {
      localAudio.currentTime = 0;
    }
  }, [activeTrack, youtubeReady]);

  useEffect(() => {
    if (!youtubeReady || !playerRef.current || PLAYLIST[activeTrack].sourceType !== "youtube") {
      return;
    }

    if (musicPlaying) {
      playerRef.current.playVideo();
    } else {
      playerRef.current.pauseVideo();
    }
  }, [activeTrack, musicPlaying, youtubeReady]);

  useEffect(() => {
    if (!youtubeReady || !playerRef.current || PLAYLIST[activeTrack].sourceType !== "youtube") {
      return;
    }

    if (musicMuted) {
      playerRef.current.mute();
    } else {
      playerRef.current.unMute();
    }
  }, [activeTrack, musicMuted, youtubeReady]);

  useEffect(() => {
    if (PLAYLIST[activeTrack].sourceType !== "local") {
      return;
    }

    const localAudio = localAudioRef.current;
    if (!localAudio) {
      return;
    }

    localAudio.muted = musicMuted;

    if (musicPlaying) {
      const playPromise = localAudio.play();

      if (playPromise?.catch) {
        playPromise.catch(() => {
          setYoutubeError(
            "Audio lokal belum bisa autoplay. Tekan Play atau Unmute sekali."
          );
        });
      }
    } else {
      localAudio.pause();
    }
  }, [activeTrack, musicMuted, musicPlaying]);

  useEffect(() => {
    if (!autoPlayGallery) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % GALLERY_ITEMS.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [autoPlayGallery]);

  useEffect(() => {
    if (autoPlayGallery) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setAutoPlayGallery(true);
    }, 7800);

    return () => window.clearTimeout(timeout);
  }, [autoPlayGallery, galleryNudge]);

  useEffect(() => {
    if (!catchRunning) {
      return undefined;
    }

    const moveInterval = window.setInterval(() => {
      setCatchTarget((prev) => ({
        ...randomArenaPoint(),
        token: prev.token + 1
      }));
    }, 650);

    const timerInterval = window.setInterval(() => {
      setCatchTime((seconds) => (seconds > 0 ? seconds - 1 : 0));
    }, 1000);

    return () => {
      window.clearInterval(moveInterval);
      window.clearInterval(timerInterval);
    };
  }, [catchRunning]);

  useEffect(() => {
    if (!catchRunning || catchTime > 0) {
      return;
    }

    setCatchRunning(false);
    setBestCatchScore((best) => Math.max(best, catchScore));

    if (catchScore >= 15) {
      confetti({
        particleCount: 90,
        spread: 86,
        origin: { x: 0.5, y: 0.65 },
        colors: ["#ff6b6b", "#ffd166", "#06d6a0", "#00a6fb"]
      });
    }
  }, [catchRunning, catchTime, catchScore]);

  const celebrate = () => {
    launchPartyEffect();
  };

  const nudgeGalleryMode = () => {
    setAutoPlayGallery(false);
    setGalleryNudge((value) => value + 1);
  };

  const showNextPhoto = () => {
    nudgeGalleryMode();
    setActivePhoto((current) => (current + 1) % GALLERY_ITEMS.length);
  };

  const showPrevPhoto = () => {
    nudgeGalleryMode();
    setActivePhoto((current) =>
      (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const toggleMusicPlay = () => {
    if (trackInfo.sourceType === "youtube" && !youtubeReady) {
      return;
    }

    setMusicPlaying((playing) => !playing);
  };

  const toggleMusicMute = () => {
    if (trackInfo.sourceType === "youtube" && !youtubeReady) {
      return;
    }

    setMusicMuted((muted) => !muted);

    if (!musicPlaying) {
      setMusicPlaying(true);
    }
  };

  const startCatchGame = () => {
    setCatchRunning(true);
    setCatchScore(0);
    setCatchTime(20);
    const point = randomArenaPoint();
    setCatchTarget((prev) => ({
      ...point,
      token: prev.token + 1
    }));
  };

  const popCake = () => {
    if (!catchRunning) {
      return;
    }

    setCatchScore((score) => score + 1);
    const point = randomArenaPoint();
    setCatchTarget((prev) => ({
      ...point,
      token: prev.token + 1
    }));
  };

  const spinWishWheel = () => {
    if (isSpinning) {
      return;
    }

    const chosenIndex = Math.floor(Math.random() * WISH_OPTIONS.length);
    const centerAngle = chosenIndex * wheelSlice + wheelSlice / 2;
    const nextRotation = wheelRotation + 1800 + (360 - centerAngle);

    setIsSpinning(true);
    setWheelRotation(nextRotation);

    window.setTimeout(() => {
      setActiveWish(WISH_OPTIONS[chosenIndex].text);
      setIsSpinning(false);
      confetti({
        particleCount: 60,
        spread: 68,
        startVelocity: 26,
        origin: { x: 0.7, y: 0.82 },
        colors: ["#ff6b6b", "#00a6fb", "#ffd166"]
      });
    }, 4100);
  };

  const handleTiltMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 12, y: py * -10 });
  };

  const handleGalleryTiltMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setGalleryTilt({ x: px * 8, y: py * -7 });
  };

  return (
    <div
      className={`birthday-page ${partyMode ? "party-mode" : ""} ${
        shockScreen ? "shock-screen" : ""
      }`}
    >
      <div className="glow-layer" />
      <div className={blastFlash ? "screen-flash active" : "screen-flash"} />

      {FLOATERS.map(({ Icon, ...floater }) => (
        <motion.div
          key={`${floater.top || "0"}-${floater.left || floater.right || "0"}`}
          className="floater"
          style={{ ...floater, fontSize: `${floater.size}px` }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{
            duration: 3.2,
            delay: floater.delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "mirror"
          }}
        >
          <Icon />
        </motion.div>
      ))}

      <main className="layout">
        <motion.section
          className="hero"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transform: `perspective(1100px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
          onMouseMove={handleTiltMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <p className="hero-tag">
            <IoSparkles /> Birthday Special Drop
          </p>

          <h1>
            Happy Birthday <span>Kak Err</span>
          </h1>

          <p className="hero-copy">
            Another year, another slay. Semoga semua hal baik datang beruntun:
            sehat, happy, rezeki lancar, dan dikelilingi orang yang tulus.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={celebrate}>
              <MdCelebration />
              {partyMode ? "Party Mode On" : "Tap for Confetti"}
            </button>
            <a href="#gallery" className="btn-ghost">
              <FaCameraRetro />
              Open Photo Gallery
            </a>
            <a href="#wish-board" className="btn-ghost">
              <FaHeart />
              Read the Wishes
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <span className="label">Confetti Launch</span>
              <strong>{confettiCount}</strong>
            </div>
            <div>
              <span className="label">Status</span>
              <strong>{partyMode ? "Super Lit" : "Ready to Pop"}</strong>
            </div>
            <div>
              <span className="label">Now Playing</span>
              <strong>{trackInfo.title}</strong>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="music-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <div className="music-panel-head">
            <h2>
              <FaYoutube /> Music Playlist
            </h2>
          </div>

          <div className="music-controls">
            <button
              type="button"
              className="chip-btn"
              onClick={toggleMusicPlay}
              disabled={!musicControlsReady}
            >
              {musicPlaying ? <FaPause /> : <FaPlay />}
              {musicPlaying ? "Pause" : "Play"}
            </button>

            <button
              type="button"
              className="chip-btn"
              onClick={toggleMusicMute}
              disabled={!musicControlsReady}
            >
              {musicMuted ? <FaVolumeUp /> : <FaVolumeMute />}
              {musicMuted ? "Unmute" : "Mute"}
            </button>

            <span className="music-state">
              {trackInfo.sourceType === "local"
                ? musicPlaying
                  ? musicMuted
                    ? "Audio lokal aktif (muted)"
                    : "Audio lokal aktif (dengan suara)"
                  : "Audio lokal pause"
                : youtubeReady
                  ? musicPlaying
                    ? musicMuted
                      ? "Track aktif (muted)"
                      : "Track aktif (dengan suara)"
                    : "Track pause"
                  : "Menyiapkan YouTube player..."}
            </span>
          </div>

          <p className="music-note">
            Playlist hanya 2 lagu: Happy Birthday (YouTube) dan Gratitude
            Anthem (local MP3). Saat track selesai, otomatis lanjut ke track
            berikutnya.
          </p>

          {youtubeError && <p className="music-error">{youtubeError}</p>}

          <div className="music-track-list">
            {PLAYLIST.map((track, index) => (
              <button
                key={track.title}
                type="button"
                className={
                  activeTrack === index
                    ? "music-track-item active"
                    : "music-track-item"
                }
                onClick={() => {
                  setActiveTrack(index);
                  setMusicPlaying(true);
                  setBlastCountdown(10);
                  setYoutubeError("");
                }}
              >
                <span className="music-track-title">
                  <track.icon /> {track.title}
                </span>
                <small>{track.artist}</small>
              </button>
            ))}
          </div>

          <p className="music-note">
            Sedang main: <strong>{trackInfo.title}</strong> | Selanjutnya: <strong>{nextTrack.title}</strong>
          </p>

          <div ref={playerHostRef} className="youtube-audio-embed" aria-hidden="true" />

          <audio
            ref={localAudioRef}
            className="local-audio-player"
            src={localTrack?.audioSrc}
            onEnded={() => {
              setActiveTrack((current) => (current + 1) % PLAYLIST.length);
              setMusicPlaying(true);
            }}
            preload="auto"
            aria-hidden="true"
          />
        </motion.section>

        <motion.section
          className="countdown"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2>
            <MdOutlineCake /> Countdown 10 Detik Party Blast
          </h2>

          <div className="count-grid">
            <article>
              <span>{String(blastCountdown).padStart(2, "0")}</span>
              <p>Seconds</p>
            </article>
            <article>
              <span>{String(blastRound).padStart(2, "0")}</span>
              <p>Blast Round</p>
            </article>
            <article>
              <span>{shockScreen ? "ON" : "OFF"}</span>
              <p>Screen Shake</p>
            </article>
            <article>
              <span>{partyMode ? "LIVE" : "READY"}</span>
              <p>Party Mode</p>
            </article>
          </div>
        </motion.section>

        <section className="vibes-grid" id="wish-board">
          {VIBES.map((vibe, index) => (
            <motion.article
              key={vibe.title}
              className="vibe-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="vibe-icon">
                <vibe.icon />
              </div>
              <h3>{vibe.title}</h3>
              <p>{vibe.text}</p>
            </motion.article>
          ))}
        </section>

        <motion.section
          className="gallery-shell"
          id="gallery"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="gallery-head">
            <h2>
              <FaCameraRetro /> Our Gallery
            </h2>
          </div>

          <div className="gallery-layout">
            <motion.div
              className="gallery-stage"
              style={{
                transform: `perspective(950px) rotateX(${galleryTilt.y}deg) rotateY(${galleryTilt.x}deg)`
              }}
              onMouseMove={handleGalleryTiltMove}
              onMouseLeave={() => setGalleryTilt({ x: 0, y: 0 })}
            >
              <button type="button" className="gallery-nav prev" onClick={showPrevPhoto}>
                <FaChevronLeft />
              </button>

              <button type="button" className="gallery-nav next" onClick={showNextPhoto}>
                <FaChevronRight />
              </button>

              <AnimatePresence mode="wait">
                <motion.figure
                  key={activePhotoData.src}
                  className="gallery-figure"
                  initial={{ opacity: 0, scale: 1.08, y: 28 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -12 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                >
                  <img
                    src={activePhotoData.src}
                    alt={`${activePhotoData.title} photo`}
                    loading="lazy"
                  />
                  <figcaption>
                    <span>{activePhotoData.tag}</span>
                    <h3>{activePhotoData.title}</h3>
                    <p>{activePhotoData.spot}</p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <div className="gallery-status">
                <strong>
                  {activePhoto + 1}/{GALLERY_ITEMS.length}
                </strong>
                <small>{autoPlayGallery ? "Auto flow on" : "Auto flow paused"}</small>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <section className="games-grid" id="minigames">
          <motion.article
            className="game-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <div className="game-head">
              <h2>
                <FaGamepad /> Mini Game 1: Cake Catch Rush
              </h2>
              <p>Tap icon kue secepat mungkin dalam 20 detik. Jangan miss.</p>
            </div>

            <div className="game-scoreboard">
              <div>
                <span>Time</span>
                <strong>{catchTime}s</strong>
              </div>
              <div>
                <span>Score</span>
                <strong>{catchScore}</strong>
              </div>
              <div>
                <span>Best</span>
                <strong>{bestCatchScore}</strong>
              </div>
            </div>

            <div className="catch-arena">
              <motion.button
                key={catchTarget.token}
                type="button"
                className="cake-target"
                style={{ left: `${catchTarget.x}%`, top: `${catchTarget.y}%` }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [0.92, 1.08, 0.92], opacity: 1 }}
                transition={{ duration: 0.45 }}
                onClick={popCake}
                disabled={!catchRunning}
              >
                <MdOutlineCake />
              </motion.button>

              {!catchRunning && (
                <div className="arena-overlay">
                  <strong>
                    {catchTime === 0
                      ? "Round selesai, gas lagi"
                      : "Ready buat challenge?"}
                  </strong>
                  <p>
                    {catchTime === 0
                      ? `Skor kamu ${catchScore}. Coba pecahin best score.`
                      : "Tekan tombol start lalu tap target kue secepat mungkin."}
                  </p>
                </div>
              )}
            </div>

            <button type="button" className="game-btn" onClick={startCatchGame}>
              <FaPlay /> {catchRunning ? "Restart Round" : "Start Rush"}
            </button>
          </motion.article>

          <motion.article
            className="game-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <div className="game-head">
              <h2>
                <FaDice /> Mini Game 2: Lucky Wish Wheel
              </h2>
              <p>Spin wheel buat dapetin wish random spesial untuk Kak Err.</p>
            </div>

            <div className="wheel-wrap">
              <div className="wheel-pointer">
                <FaBullseye />
              </div>

              <motion.div
                className="wish-wheel"
                animate={{ rotate: wheelRotation }}
                transition={{ duration: 4, ease: [0.22, 1, 0.36, 1] }}
              >
                {WISH_OPTIONS.map((item, index) => {
                  const angle = index * wheelSlice + wheelSlice / 2;
                  return (
                    <span
                      key={item.label}
                      className="wheel-label"
                      style={{ "--angle": `${angle}deg` }}
                    >
                      <i>{item.label}</i>
                    </span>
                  );
                })}
              </motion.div>
            </div>

            <p className="wish-result">{activeWish}</p>

            <button
              type="button"
              className="game-btn wheel-btn"
              onClick={spinWishWheel}
              disabled={isSpinning}
            >
              {isSpinning ? "Spinning..." : "Spin The Wheel"}
            </button>
          </motion.article>
        </section>
      </main>
    </div>
  );
}

export default App;
