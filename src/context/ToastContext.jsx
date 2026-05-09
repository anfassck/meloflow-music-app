import { createContext, useContext, useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' }); // type: success | error

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* 3D Toast Modal */}
      {toast.show && (
        <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-top-10 fade-in duration-300">
          <div className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border ${toast.type === 'error' ? 'bg-red-500/10 border-red-500/50' : 'bg-secondary/10 border-secondary/50'} backdrop-blur-md`}>
            {toast.type === 'error' ? <AlertCircle className="text-red-500" /> : <CheckCircle className="text-secondary" />}
            <span className="text-white font-medium">{toast.message}</span>
            <button onClick={() => setToast({ ...toast, show: false })} className="ml-4 text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};
