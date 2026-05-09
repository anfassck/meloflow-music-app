import { useState, useEffect } from 'react';
import { Plus, Trash2, Link as LinkIcon, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import axios from 'axios';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const [songs, setSongs] = useState([]);

  const fetchSongs = async () => {
    try {
      const res = await axios.get('https://meloflowapi.anfassck.online/api/songs');
      setSongs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (localStorage.getItem('meloflow_admin') !== 'true') {
      navigate('/auth');
    } else {
      fetchSongs();
    }
  }, [navigate]);

  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [songDetails, setSongDetails] = useState({ title: '', artist: '', category: 'Malayalam', thumbnail: '' });
  const [isFetching, setIsFetching] = useState(false);
  const [uploadType, setUploadType] = useState('link'); // 'link' or 'file'
  const [audioFile, setAudioFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // Auto-fetch logic mock
  const handleFetchDetails = async () => {
    if (!youtubeUrl) return;
    setIsFetching(true);
    
    // Extract video ID
    const match = youtubeUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    const videoId = match ? match[1] : null;

    if (videoId) {
      setTimeout(() => {
        setSongDetails({
          ...songDetails,
          title: "Fetched Song Title",
          artist: "Fetched Artist",
          thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
        });
        setIsFetching(false);
        showToast("Details fetched from YouTube!");
      }, 1000);
    } else {
      setIsFetching(false);
      showToast("Invalid YouTube URL", "error");
    }
  };

  const handleSaveSong = async () => {
    if (!songDetails.title) {
      return showToast("Song Title is required!", "error");
    }
    
    if (uploadType === 'link' && (!youtubeUrl || !songDetails.thumbnail)) {
      return showToast("YouTube URL and Thumbnail are required!", "error");
    }

    if (uploadType === 'file' && !audioFile) {
      return showToast("Please upload an audio file!", "error");
    }
    
    try {
      const formData = new FormData();
      formData.append('title', songDetails.title);
      formData.append('artist', songDetails.artist);
      formData.append('category', songDetails.category);
      
      if (uploadType === 'link') {
        formData.append('youtubeUrl', youtubeUrl);
        formData.append('thumbnail', songDetails.thumbnail);
      } else {
        formData.append('audio', audioFile);
        if (imageFile) formData.append('image', imageFile);
      }

      await axios.post('https://meloflowapi.anfassck.online/api/add-song', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      showToast("Song added successfully!", "success");
      
      // Reset form
      setYoutubeUrl('');
      setAudioFile(null);
      setImageFile(null);
      setSongDetails({ title: '', artist: '', category: 'Malayalam', thumbnail: '' });
      fetchSongs();
    } catch (err) {
      console.error(err);
      showToast("Failed to save song", "error");
    }
  };

  const handleDeleteSong = async (id) => {
    if (window.confirm("Are you sure you want to delete this song?")) {
      try {
        await axios.delete(`https://meloflowapi.anfassck.online/api/songs/${id}`);
        showToast("Song deleted successfully", "success");
        fetchSongs(); // refresh the list
      } catch (err) {
        console.error(err);
        showToast("Failed to delete song", "error");
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
          Logged in as Admin
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add New Song Form */}
        <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 h-fit">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Plus className="text-primary" /> Add New Song
          </h2>
          
          <div className="space-y-5">
            {/* Upload Type Toggle */}
            <div className="flex bg-gray-900 rounded-lg p-1">
              <button 
                onClick={() => setUploadType('link')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${uploadType === 'link' ? 'bg-primary text-white shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Use YouTube Link
              </button>
              <button 
                onClick={() => setUploadType('file')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${uploadType === 'file' ? 'bg-primary text-white shadow' : 'text-gray-400 hover:text-white'}`}
              >
                Upload from Device
              </button>
            </div>

            {uploadType === 'link' ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">YouTube URL</label>
                  <div className="flex gap-2">
                    <div className="relative flex-grow">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input 
                        type="text" 
                        value={youtubeUrl}
                        onChange={(e) => setYoutubeUrl(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:border-primary transition-colors"
                        placeholder="Paste link here..."
                      />
                    </div>
                    <button 
                      onClick={handleFetchDetails}
                      disabled={isFetching}
                      className="bg-gray-700 hover:bg-gray-600 text-white px-4 rounded-lg font-medium transition-colors disabled:opacity-50"
                    >
                      {isFetching ? 'Fetching...' : 'Fetch'}
                    </button>
                  </div>
                </div>

                {songDetails.thumbnail && (
                  <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-900 border border-gray-700">
                    <img src={songDetails.thumbnail} alt="Thumbnail preview" className="w-full h-full object-cover" />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Thumbnail Image URL</label>
                  <input 
                    type="text" 
                    value={songDetails.thumbnail || ''}
                    onChange={(e) => setSongDetails({...songDetails, thumbnail: e.target.value})}
                    placeholder="Paste custom image URL..."
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Upload MP3 Audio</label>
                  <input 
                    type="file" 
                    accept="audio/*"
                    onChange={(e) => setAudioFile(e.target.files[0])}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2 px-4 text-gray-300 focus:outline-none focus:border-primary transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/20 file:text-primary hover:file:bg-primary/30"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Upload Thumbnail Image</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files[0])}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2 px-4 text-gray-300 focus:outline-none focus:border-primary transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/20 file:text-primary hover:file:bg-primary/30"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Song Title</label>
              <input 
                type="text" 
                value={songDetails.title}
                onChange={(e) => setSongDetails({...songDetails, title: e.target.value})}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Artist</label>
              <input 
                type="text" 
                value={songDetails.artist}
                onChange={(e) => setSongDetails({...songDetails, artist: e.target.value})}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
              <select 
                value={songDetails.category}
                onChange={(e) => setSongDetails({...songDetails, category: e.target.value})}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-primary transition-colors"
              >
                <option>Malayalam</option>
                <option>Hindi</option>
                <option>Tamil</option>
                <option>Punjabi</option>
                <option>Kannada</option>
                <option>English</option>
              </select>
            </div>

            <button onClick={handleSaveSong} className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-lg transition-colors mt-4">
              Save Song
            </button>
          </div>
        </div>

        {/* Manage Songs Table */}
        <div className="lg:col-span-2 bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <h2 className="text-xl font-bold text-white">Manage Songs</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                className="bg-gray-900 border border-gray-700 rounded-full py-1.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary w-full sm:w-64"
                placeholder="Search library..."
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-700 text-gray-400 text-sm">
                  <th className="pb-3 font-medium w-1/2">Song</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Date Added</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {songs.map((song) => (
                  <tr key={song._id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-700 rounded overflow-hidden">
                          <img src={song.thumbnail} alt="thumb" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-white font-medium">{song.title}</p>
                          <p className="text-gray-500 text-xs">{song.artist}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="bg-gray-800 text-gray-300 px-2.5 py-1 rounded-full text-xs">{song.category}</span>
                    </td>
                    <td className="py-4 text-gray-400">{new Date(song.createdAt || Date.now()).toLocaleDateString()}</td>
                    <td className="py-4 text-right">
                      <button 
                        onClick={() => handleDeleteSong(song._id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {songs.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-8 text-center text-gray-500">No songs found in database. Add one above!</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
