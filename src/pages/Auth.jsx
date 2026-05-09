import { useState } from 'react';
import { Mail, Lock, User } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { signInWithGoogle } from '../firebase';

const Auth = () => {
  const { showToast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    if (!email || !password) return showToast("Please fill all details", "error");
    if (!email.includes('@')) return showToast("Please enter a valid email address", "error");
    
    // Admin Check
    if (password === 'anfass@123' && email === 'admin@gmail.com') {
      localStorage.setItem('meloflow_admin', 'true');
      localStorage.setItem('meloflow_user', 'Admin Anfas');
      navigate('/admin');
      window.location.reload();
      return;
    }

    const users = JSON.parse(localStorage.getItem('meloflow_users') || '[]');

    if (!isLogin) {
      // Signup
      if (!name) return showToast("Please enter your name", "error");
      if (users.find(u => u.email === email)) return showToast("Email already registered!", "error");
      
      users.push({ name, email, password });
      localStorage.setItem('meloflow_users', JSON.stringify(users));
      showToast("Signup successful! Please login.");
      setIsLogin(true);
      setPassword('');
    } else {
      // Login
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) return showToast("Invalid email or password. Please Signup first.", "error");
      
      localStorage.setItem('meloflow_user', user.name);
      navigate('/');
      window.location.reload();
    }
  };

  const handleGoogleLogin = async () => {
    try {
      showToast("Connecting to Google...", "success");
      const user = await signInWithGoogle();
      localStorage.setItem('meloflow_user', user.displayName || user.email.split('@')[0]);
      showToast("Google Login Successful!", "success");
      setTimeout(() => {
        navigate('/');
        window.location.reload();
      }, 1000);
    } catch (error) {
      showToast("Firebase Config error! Please add your API keys in firebase.js", "error");
      console.log(error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700/50 w-full max-w-md shadow-2xl backdrop-blur-sm">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden shadow-lg shadow-primary/20 border border-gray-700">
            <img src="/logo.png" alt="Meloflow Logo" className="w-full h-full object-cover" />
          </div>
          <h2 className="text-3xl font-bold text-white">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-gray-400 mt-2">Listen to your favorite Meloflow tracks</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name" 
                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          )}
          
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address" 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password" 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <button type="submit" className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-lg transition-colors mt-2">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px bg-gray-700 flex-grow"></div>
          <span className="text-gray-500 text-sm">OR</span>
          <div className="h-px bg-gray-700 flex-grow"></div>
        </div>

        <button type="button" onClick={handleGoogleLogin} className="w-full bg-white hover:bg-gray-100 text-black font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
          <FcGoogle size={22} />
          Continue with Google
        </button>

        <p className="text-center text-gray-400 mt-6 text-sm">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary hover:text-white font-semibold transition-colors"
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
