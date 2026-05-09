import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Player from './components/Player';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import Auth from './pages/Auth';
import { AudioProvider } from './context/AudioContext';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <ToastProvider>
    <AudioProvider>
      <Router>
      <div className="flex flex-col min-h-screen bg-dark text-white pb-24">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </main>
        <Player />
      </div>
    </Router>
    </AudioProvider>
    </ToastProvider>
  );
}

export default App;
