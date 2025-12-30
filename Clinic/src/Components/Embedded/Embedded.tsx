// src/MediaPage.tsx
import { useRef, useState, type ReactNode } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import blue from "../../assets/blue.png";

type Track = {
  h: ReactNode;
  id: number;
  title: string;
  artist: string;
  url: string;
  artwork: string;
};

const tracks: Track[] = [
  {
    id: 1,
    title: "Oh! (Remastered 2025)",
    artist: "Vallis Alps",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    artwork: "https://picsum.photos/seed/va1/80",
    h: "39k",
  },
  {
    id: 2,
    title: "Young (Remastered 2025)",
    artist: "Vallis Alps",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    artwork: "https://picsum.photos/seed/va2/80",
    h: "239k",
  },
  {
    id: 3,
    title: "Banyiox (Remastered 2025)",
    artist: "Vallis Alps",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    artwork: "https://picsum.photos/seed/va3/80",
    h: "23k",
  },
  ...Array.from({ length: 5 }, (_, i) => ({
    id: 10 + i,
    title: `Extra demo track ${i + 1}`,
    artist: "Vallis Alps",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    artwork: `https://picsum.photos/seed/va${10 + i}/80`,
    h: "29k",
  })),
];

const Embedded = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playTrack = (t: Track) => {
    setCurrent(t);
    if (audioRef.current) {
      audioRef.current.src = t.url;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    isPlaying ? audioRef.current.pause() : audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="text-gray-800">
      {/* Hero */}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Blog Shortcode
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Blog Shortcode
            </p>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="min-h-screen flex flex-col items-center gap-16 p-8 bg-white">
        {/* YouTube */}
        <div className="text-center">
          <h2 className="text-xl font-medium mb-4">YouTube</h2>
          <iframe
            className="w-[560px] h-[315px] max-w-full rounded shadow-md"
            src="https://www.youtube.com/embed/NfCLgB-oUYs?rel=0&modestbranding=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="border-b border-gray-200 w-full max-w-3xl"></div>

        {/* Vimeo */}
        <div className="text-center">
          <h2 className="text-xl font-medium mb-4">Vimeo</h2>
          <iframe
            className="w-[560px] h-[315px] max-w-full rounded shadow-md"
            src="https://player.vimeo.com/video/76979871"
            title="Vimeo video player"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Audio Player */}
        <div className="w-full mx-auto mt-12 shadow-lg border border-gray-200 rounded overflow-hidden max-w-2xl mb-10">
          {/* Background */}
          <div
            className="relative h-45 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1504893930521-542ad42d5189?auto=format&fit=crop&w=1200&q=60')",
            }}
          >
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center" />
            {/* Overlay Content */}
            <div className="absolute top-4 left-4 text-white z-10 space-y-2">
              <div className="flex gap-3 items-center">
                <button
                  onClick={togglePlay}
                  className="h-14 w-14 rounded-full bg-orange-500 flex items-center justify-center 
                     text-white shadow-xl hover:scale-110 active:scale-95 transition-transform duration-200"
                >
                  {isPlaying ? <FaPause size={22} /> : <FaPlay size={22} />}
                </button>
                <div>
                  <div className="bg-black/50 px-3 py-1 rounded w-max shadow-md mb-1">
                    <span className="text-sm font-light tracking-wide">
                      🎧 Vallis Alps
                    </span>
                  </div>
                  <h2 className="text-xl tracking-tight bg-black/40 px-2 py-1 rounded shadow-sm backdrop-blur">
                    Latest Tracks
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Now Playing Info */}
          {current && (
            <div className="px-4 py-2 text-sm text-gray-700 font-medium bg-gray-50 border-t">
              Now Playing: {current.title} —{" "}
              <span className="text-gray-500">{current.artist}</span>
            </div>
          )}

          <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />

          {/* Track List */}
          <div className="max-h-30 w-full overflow-y-auto divide-y divide-gray-200">
            {tracks.map((t) => (
              <div
                key={t.id}
                onClick={() => playTrack(t)}
                className={`flex items-center gap-3 py-3 px-4 cursor-pointer transition-all duration-150
                  ${current?.id === t.id ? "bg-gray-100 font-stretch-normal" : "hover:bg-gray-50"}
                `}
              >
                <img
                  src={t.artwork}
                  alt={t.title}
                  className="w-10 h-10 rounded object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="truncate font-thin">{t.title}</p>
                  <p className="text-xs text-gray-500">{t.artist}</p>
                </div>
                {current?.id === t.id && (
                  <div className="flex items-center text-gray-500 text-xs gap-2">
                    <svg
                      className={`w-4 h-5 fill-gray-500 ${
                        isPlaying ? "animate-pulse" : ""
                      }`}
                      viewBox="0 0 16 16"
                    >
                      <polygon points="2,2 14,8 2,14" />
                    </svg>
                    <span>{t.h} plays</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-xs text-right px-4 py-2 text-gray-400">
            © 2025 Vallis Alps
          </div>
        </div>
      </div>
    </div>
  );
};

export default Embedded;
