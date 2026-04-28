import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialMode: 'login' | 'register';
}

export default function AuthModal({ isOpen, onClose, onSuccess, initialMode }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  const handleAction = () => {
    // Simulate a successful authentication
    onSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40, rotateX: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40, rotateX: -20 }}
          className="relative w-full max-w-xl p-10 md:p-14 bg-white/5 backdrop-blur-3xl rounded-[3.5rem] border border-white/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden"
          id="auth-modal-container"
        >
          {/* Internal Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-500/20 blur-[60px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/20 blur-[60px] rounded-full pointer-events-none" />

          <motion.button
            whileHover={{ rotate: 90, scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-8 right-8 p-3 text-white/30 hover:text-white border border-white/5 hover:border-white/20 rounded-2xl transition-all backdrop-blur-md z-10"
            id="close-auth-modal"
          >
            <X size={20} />
          </motion.button>

          <AnimatePresence mode="wait">
            {mode === 'register' ? (
              <motion.div
                key="register"
                initial={{ opacity: 0, x: -20, rotateY: 10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: 20, rotateY: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                id="register-form"
                className="relative z-0"
              >
                <h2 className="text-5xl font-serif font-black text-white mb-2 uppercase italic tracking-tighter">Синхронизация</h2>
                <p className="text-white/40 mb-10 text-sm font-bold uppercase tracking-widest">Создайте нейронный профиль для доступа к BioSphere</p>
                
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-green-400 transition-colors">Кодовое имя</label>
                    <input 
                      type="text" 
                      className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/10 focus:ring-2 focus:ring-green-500/30 focus:border-green-500/50 outline-none transition-all font-bold shadow-inner"
                      placeholder="Исследователь_X"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-green-400 transition-colors">Квантовый адрес</label>
                    <input 
                      type="email" 
                      className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/10 focus:ring-2 focus:ring-green-500/30 focus:border-green-500/50 outline-none transition-all font-bold shadow-inner"
                      placeholder="node@biosphere.io"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-green-400 transition-colors">Ключ доступа</label>
                    <input 
                      type="password" 
                      className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/10 focus:ring-2 focus:ring-green-500/30 focus:border-green-500/50 outline-none transition-all font-bold shadow-inner"
                      placeholder="••••••••"
                    />
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02, boxShadow: "0 0 50px rgba(34,197,94,0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAction}
                    className="group relative w-full py-5 bg-green-500 text-black font-black uppercase tracking-tighter text-xl rounded-2xl border-2 border-green-400 shadow-[0_15px_40px_rgba(34,197,94,0.3)] transition-all overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">Инициализировать поток <ChevronRight size={20} /></span>
                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                  </motion.button>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center">
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest">
                    Узел уже активен?{' '}
                    <motion.button 
                      whileHover={{ scale: 1.05, color: "#4ade80" }}
                      onClick={() => setMode('login')}
                      className="text-green-400 font-black transition-all"
                      id="switch-to-login"
                    >
                      Нажмите сюда
                    </motion.button>
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -20, rotateY: 10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                id="login-form"
                className="relative z-0"
              >
                <h2 className="text-4xl font-serif font-black text-white mb-2 uppercase italic tracking-tighter">Восход</h2>
                <p className="text-white/40 mb-10 text-sm font-bold uppercase tracking-widest">Введите данные для возобновления сеанса</p>
                
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-green-400 transition-colors">Адрес узла</label>
                    <input 
                      type="email" 
                      className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/10 focus:ring-2 focus:ring-green-500/30 focus:border-green-500/50 outline-none transition-all font-bold shadow-inner"
                      placeholder="node@biosphere.io"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-2 px-1 group-focus-within:text-green-400 transition-colors">Код доступа</label>
                    <input 
                      type="password" 
                      className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/10 focus:ring-2 focus:ring-green-500/30 focus:border-green-500/50 outline-none transition-all font-bold shadow-inner"
                      placeholder="••••••••"
                    />
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02, backgroundColor: "#4ade80", boxShadow: "0 0 50px rgba(74,222,128,0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAction}
                    className="group relative w-full py-5 bg-white text-black font-black uppercase tracking-tighter text-xl rounded-2xl transition-all overflow-hidden shadow-[0_15px_40px_rgba(255,255,255,0.1)]"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">Авторизовать вход <ChevronRight size={20} /></span>
                    <div className="absolute inset-0 bg-green-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                  </motion.button>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center">
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest">
                    Нет доступа?{' '}
                    <motion.button 
                      whileHover={{ scale: 1.05, color: "#4ade80" }}
                      onClick={() => setMode('register')}
                      className="text-green-400 font-black transition-all"
                      id="switch-to-register"
                    >
                      Создать профиль
                    </motion.button>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
