
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  BarChart3, 
  PlusCircle, 
  User as UserIcon, 
  Package,
  Bell,
  Settings as SettingsIcon,
  CheckCircle2,
  X
} from 'lucide-react';
import Home from './views/Home';
import CarbonDashboard from './views/CarbonDashboard';
import CreatePot from './views/CreatePot';
import Activity from './views/Activity';
import Onboarding from './views/Onboarding';
import Login from './views/Login';
import ComplexVerification from './views/ComplexVerification';
import PotDetail from './views/PotDetail';
import Admin from './views/Admin';
import Settings from './views/Settings';
import Profile from './views/Profile';
import Notifications from './views/Notifications';
import Tracking from './views/Tracking';

// Toast Context for global feedback
interface ToastContextType {
  showToast: (message: string, type?: 'success' | 'info') => void;
}
const ToastContext = createContext<ToastContextType | undefined>(undefined);
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
};

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: <HomeIcon size={24} />, label: '홈' },
    { path: '/dashboard', icon: <BarChart3 size={24} />, label: '탄소' },
    { path: '/create', icon: <PlusCircle size={32} className="text-emerald-600" />, label: '개설', isCenter: true },
    { path: '/activity', icon: <Package size={24} />, label: '활동' },
    { path: '/profile', icon: <UserIcon size={24} />, label: '프로필' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-lg border-t border-slate-200 pb-6 pt-2 grid grid-cols-5 z-50">
      {navItems.map((item) => (
        <button
          key={item.path}
          onClick={() => navigate(item.path)}
          className={`flex flex-col items-center justify-center transition-all relative ${
            location.pathname === item.path ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-600'
          } ${item.isCenter ? '-top-6' : 'space-y-1'}`}
        >
          <div className={`${item.isCenter ? 'bg-white p-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100' : ''}`}>
            {item.icon}
          </div>
          {!item.isCenter && <span className="text-[10px] font-bold tracking-tight">{item.label}</span>}
        </button>
      ))}
    </nav>
  );
};

const Header: React.FC = () => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-4 py-3 flex justify-between items-center border-b border-slate-100">
      <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
          <div className="w-3 h-3 border-2 border-white rounded-full"></div>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-700">Green Pot</h1>
      </div>
      <div className="flex items-center space-x-2">
        <button onClick={() => navigate('/admin')} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
            <SettingsIcon size={20} />
        </button>
        <button onClick={() => navigate('/notifications')} className="relative p-2 text-slate-400 hover:text-emerald-600 transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
};

const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const isAuth = localStorage.getItem('gp_auth') === 'true';
  const isVerified = localStorage.getItem('gp_verified') === 'true';
  
  if (!isAuth) return <Navigate to="/onboarding" />;
  if (!isVerified) return <Navigate to="/verify" />;
  
  return <>{children}</>;
};

const App: React.FC = () => {
  const [toast, setToast] = useState<{message: string, type: string} | null>(null);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      <Router>
        <div className="flex flex-col min-h-screen max-w-md mx-auto bg-slate-50 shadow-2xl overflow-hidden relative">
          {/* Toast Notification */}
          {toast && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] animate-in slide-in-from-top-4 duration-300">
              <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 border border-white/10 backdrop-blur-md">
                <CheckCircle2 size={18} className="text-emerald-400" />
                <span className="text-sm font-bold">{toast.message}</span>
                <button onClick={() => setToast(null)}><X size={14} className="text-slate-400" /></button>
              </div>
            </div>
          )}

          <Routes>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify" element={<ComplexVerification />} />
            
            <Route path="/*" element={
              <ProtectedRoute>
                <div className="flex flex-col min-h-screen pb-24">
                  <Header />
                  <main className="flex-1 overflow-y-auto px-4 py-4 hide-scrollbar">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/dashboard" element={<CarbonDashboard />} />
                      <Route path="/create" element={<CreatePot />} />
                      <Route path="/activity" element={<Activity />} />
                      <Route path="/pot/:id" element={<PotDetail />} />
                      <Route path="/tracking/:id" element={<Tracking />} />
                      <Route path="/admin" element={<Admin />} />
                      <Route path="/settings" element={<Settings />} />
                      <Route path="/profile" element={<Profile />} />
                      <Route path="/notifications" element={<Notifications />} />
                    </Routes>
                  </main>
                  <Navbar />
                </div>
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </ToastContext.Provider>
  );
};

export default App;
