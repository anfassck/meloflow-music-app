import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import ReactPlayer from 'react-player';
import { useAudio } from '../context/AudioContext';
import { useRef } from 'react';

const Player = () => {
  const { 
    currentSong, isPlaying, togglePlayPause, 
    volume, handleVolumeChange,
    played, setPlayed, duration, setDuration
  } = useAudio();
  
  const playerRef = useRef(null);

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const handleSeek = (e) => {
    const newPlayed = parseFloat(e.target.value);
    setPlayed(newPlayed);
    if (playerRef.current) {
      playerRef.current.seekTo(newPlayed);
    }
  };

  if (!currentSong) return null; // Don't show player if no song is selected

  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-[#181818] border-t border-gray-800 px-4 flex items-center justify-between z-50">
      
      {/* Hidden React Player for actual Audio */}
      <div className="absolute w-0 h-0 opacity-0 pointer-events-none overflow-hidden">
        <ReactPlayer
          ref={playerRef}
          url={currentSong.youtubeUrl}
          playing={isPlaying}
          volume={volume}
          onProgress={(progress) => setPlayed(progress.played)}
          onDuration={(duration) => setDuration(duration)}
          onEnded={() => togglePlayPause()} // Can add next song logic here later
          config={{ youtube: { playerVars: { showinfo: 0 } } }}
        />
      </div>

      {/* Song Info */}
      <div className="flex items-center gap-4 w-1/4">
        <div className="w-14 h-14 bg-gray-800 rounded shrink-0 overflow-hidden hidden sm:block">
          <img src={currentSong.thumbnail} alt={currentSong.title} className="w-full h-full object-cover" />
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold line-clamp-1">{currentSong.title}</h4>
          <p className="text-gray-400 text-xs mt-1 line-clamp-1">{currentSong.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center justify-center w-2/4 gap-2">
        <div className="flex items-center gap-6">
          <button className="text-gray-400 hover:text-white transition-colors">
            <SkipBack size={20} />
          </button>
          <button 
            onClick={togglePlayPause}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <SkipForward size={20} />
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full max-w-md">
          <span className="text-xs text-gray-400 min-w-8.75 text-right">
            {formatTime(played * duration)}
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step="any"
            value={played}
            onChange={handleSeek}
            className="w-full h-1 bg-gray-700 rounded-full appearance-none cursor-pointer accent-primary"
          />
          <span className="text-xs text-gray-400 min-w-8.75">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Volume */}
      <div className="flex items-center justify-end w-1/4 gap-3">
        <button onClick={() => handleVolumeChange(volume > 0 ? 0 : 0.8)}>
          {volume === 0 ? <VolumeX size={20} className="text-gray-400 hover:text-white" /> : <Volume2 size={20} className="text-gray-400 hover:text-white" />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
          className="w-24 h-1 bg-gray-700 rounded-full appearance-none cursor-pointer accent-white hover:accent-primary"
        />
      </div>

    </div>
  );
};

export default Player;
