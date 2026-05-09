import { Play } from 'lucide-react';
import { useAudio } from '../context/AudioContext';
import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const { playSong } = useAudio();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');
  
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await axios.get('https://meloflowapi.anfassck.online/api/songs');
        setSongs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSongs();
  }, []);

  const [trendingIndex, setTrendingIndex] = useState(0);

  // Auto-slide logic for trending section
  useEffect(() => {
    if (songs.length === 0) return;
    const interval = setInterval(() => {
      setTrendingIndex((prev) => (prev + 1) % Math.min(songs.length, 5)); // Slide through last 5 songs
    }, 4000); // 4 seconds per slide
    return () => clearInterval(interval);
  }, [songs]);

  // Compute trending song
  const trendingSongsList = songs.length > 0 ? songs.slice(-5).reverse() : [{
    title: "Loading...",
    artist: "Meloflow",
    youtubeUrl: "",
    thumbnail: "/logo.png"
  }];
  const trendingSong = trendingSongsList[trendingIndex];

  // Group songs by category
  const categoriesMap = {
    "Malayalam": [],
    "Hindi": [],
    "Tamil": [],
    "Punjabi": [],
    "Kannada": [],
    "English": []
  };

  songs.forEach(song => {
    if (categoriesMap[song.category]) {
      categoriesMap[song.category].push(song);
    }
  });

  const categories = Object.keys(categoriesMap).map(name => ({
    name,
    songs: categoriesMap[name]
  })).filter(cat => cat.songs.length > 0);

  return (
    <div className="space-y-10 pb-10">
      {/* Hero Section */}
      <section className="relative h-80 rounded-2xl overflow-hidden group">
        <img 
          key={trendingSong._id || trendingIndex}
          src={trendingSong.thumbnail} 
          alt="Trending" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 animate-in fade-in zoom-in-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 w-full flex items-end justify-between">
          <div>
            <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 inline-block backdrop-blur-sm">Trending Now</span>
            <h1 className="text-5xl font-bold text-white mb-2">{trendingSong.title}</h1>
            <p className="text-xl text-gray-300">{trendingSong.artist}</p>
          </div>
          <button 
            onClick={() => playSong(trendingSong)}
            className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white hover:bg-secondary hover:scale-110 transition-all shadow-lg shadow-primary/30"
          >
            <Play size={28} className="ml-2" />
          </button>
        </div>
      </section>

      {/* Search Results (if searching) */}
      {searchQuery && (
        <section className="bg-gray-800/30 p-6 rounded-2xl border border-primary/20">
          <h2 className="text-2xl font-bold text-white mb-6">Search Results for "{searchQuery}"</h2>
          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
            {songs.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase())).map((song) => (
              <div key={song._id} className="min-w-[180px] group cursor-pointer">
                <div className="relative w-full aspect-square bg-gray-800 rounded-xl overflow-hidden mb-4 shadow-lg">
                  <img 
                    src={song.thumbnail} 
                    alt="Song" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => playSong(song)}
                      className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
                    >
                      <Play size={20} className="ml-1" />
                    </button>
                  </div>
                </div>
                <h3 className="text-white font-semibold text-base mb-1 line-clamp-1">{song.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-1">{song.artist}</p>
              </div>
            ))}
            {songs.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
              <p className="text-gray-400">No songs found.</p>
            )}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.map((category, idx) => (
        <section key={idx}>
          <h2 className="text-2xl font-bold text-white mb-6">{category.name}</h2>
          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
            {category.songs.map((song) => (
              <div key={song._id} className="min-w-[180px] group cursor-pointer">
                <div className="relative w-full aspect-square bg-gray-800 rounded-xl overflow-hidden mb-4 shadow-lg">
                  <img 
                    src={song.thumbnail} 
                    alt="Song" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => playSong(song)}
                      className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
                    >
                      <Play size={20} className="ml-1" />
                    </button>
                  </div>
                </div>
                <h3 className="text-white font-semibold text-base mb-1 line-clamp-1">{song.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-1">{song.artist}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Home;
