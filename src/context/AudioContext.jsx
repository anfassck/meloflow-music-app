import { createContext, useState, useContext } from 'react';

const AudioContext = createContext();

export const useAudio = () => useContext(AudioContext);

export const AudioProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [duration, setDuration] = useState(0);
  const [played, setPlayed] = useState(0);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const playSong = (song) => {
    if (!localStorage.getItem('meloflow_user')) {
      setShowLoginModal(true);
      return;
    }
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    if (currentSong) {
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
  };

  return (
    <AudioContext.Provider value={{
      currentSong, playSong, 
      isPlaying, setIsPlaying, togglePlayPause,
      volume, handleVolumeChange,
      duration, setDuration,
      played, setPlayed
    }}>
      {children}
      
      {/* Professional Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden shadow-lg shadow-primary/20 border border-gray-700">
              <img src="/logo.png" alt="Meloflow Logo" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Login to Listen</h3>
            <p className="text-gray-400 text-sm mb-6">Create an account or login to unlock unlimited ad-free music streaming.</p>
            <div className="space-y-3">
              <button 
                onClick={() => window.location.href = '/auth'}
                className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-lg transition-colors"
              >
                Sign In / Sign Up
              </button>
              <button 
                onClick={() => setShowLoginModal(false)}
                className="w-full bg-transparent hover:bg-gray-800 text-gray-300 font-semibold py-3 rounded-lg transition-colors border border-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AudioContext.Provider>
  );
};
