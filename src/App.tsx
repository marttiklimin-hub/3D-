/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Leaf, 
  Dna, 
  Microscope, 
  Globe, 
  ChevronRight, 
  Search,
  BookOpen,
  Users,
  Menu,
  ChevronDown,
  Play
} from 'lucide-react';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isAuthenticated) {
    return <Dashboard onLogout={() => setIsAuthenticated(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#050A05] text-white font-sans selection:bg-green-500 selection:text-green-950 overflow-x-hidden">
      {/* Immersive 3D Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-green-500/10 blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -45, 0],
            x: [0, -50, 0],
            y: [0, 100, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-emerald-500/10 blur-[150px]"
        />
        
        {/* Floating 3D-like elements */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + '%', 
              y: Math.random() * 100 + '%',
              scale: Math.random() * 0.5 + 0.5,
              opacity: 0.1
            }}
            animate={{ 
              y: ['0%', '-20%', '0%'],
              x: ['0%', '10%', '0%'],
              rotate: [0, 360]
            }}
            transition={{ 
              duration: 15 + Math.random() * 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute"
          >
            <div className="p-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-3xl shadow-2xl">
              {i % 2 === 0 ? <Dna className="text-green-400/30" size={40 + i*10} /> : <Leaf className="text-emerald-400/30" size={35 + i*12} />}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/20 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl' : 'bg-transparent py-8'
        }`}
        id="main-nav"
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-3" id="logo">
            <motion.div 
              whileHover={{ rotate: 180 }}
              className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-[0_0_30px_rgba(34,197,94,0.3)]"
            >
              <Dna size={28} />
            </motion.div>
            <span className="text-2xl font-display font-black tracking-tighter text-white uppercase italic">BioSphere<span className="text-green-400 font-mono text-xs ml-1 not-italic tracking-normal">3D-CORE</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-12 text-xs font-mono font-black uppercase tracking-[0.2em] text-white/50">
            <a href="#" className="hover:text-green-400 transition-colors">Экосистемы</a>
            <a href="#" className="hover:text-green-400 transition-colors">Генетика</a>
            <a href="#" className="hover:text-green-400 transition-colors">XR Исследование</a>
          </div>

          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAuthModalOpen(true)}
              className="relative group px-10 py-3.5 overflow-hidden rounded-2xl transition-all shadow-[0_0_20px_rgba(34,197,94,0.1)] border border-white/10"
            >
              <div className="absolute inset-0 bg-white group-hover:bg-green-400 transition-colors" />
              <span className="relative z-10 text-black text-[10px] font-black uppercase tracking-widest font-display">Начать путь</span>
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden" id="hero-section">
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
        >
          <img 
            src="https://images.unsplash.com/photo-1518173946687-a4c8a9b749f5?auto=format&fit=crop&q=80&w=2574" 
            alt="Microscopic Biology" 
            className="w-full h-full object-cover scale-110 grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="w-full px-6 md:px-12 lg:px-24 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-green-500 mb-8" 
            />
            <h1 className="text-7xl md:text-[9.5rem] font-display font-black text-white leading-[0.85] mb-8 tracking-tighter uppercase relative">
              Жизнь <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 italic block mt-4">Объемна</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/40 mb-12 max-w-2xl leading-relaxed font-light italic font-sans">
              Откройте для себя биологию через интерактивные 3D-симуляции и пространственные данные. Мы превращаем теорию в опыт.
            </p>
            <div className="flex flex-wrap gap-8 items-center">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(34,197,94,0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAuthModalOpen(true)}
                className="group relative px-12 py-6 bg-green-500 text-black rounded-[2.5rem] font-display font-black text-2xl uppercase tracking-tighter transition-all flex items-center gap-4 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-4">Войти в поток <ChevronRight size={28} /></span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAuthModalOpen(true)}
                className="px-12 py-6 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-[2.5rem] font-display font-black text-2xl uppercase tracking-tighter transition-all hover:border-white/50 shadow-xl"
              >
                Исследовать
              </motion.button>
            </div>
          </motion.div>

          {/* 3D Centerpiece Effect */}
          <div className="relative group perspective-1000 hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateX: 20, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
              transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 bg-green-500/10 rounded-[5rem] blur-[100px] animate-pulse" />
              <div className="relative h-full w-full bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[5rem] overflow-hidden shadow-[0_80px_160px_-40px_rgba(0,0,0,0.8)] flex items-center justify-center p-12 group-hover:rotate-2 group-hover:scale-[1.02] transition-all duration-700">
                <motion.div 
                   animate={{ rotateY: 360, rotateZ: [0, 5, 0] }}
                   transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                   className="text-green-400 italic mix-blend-screen opacity-80"
                >
                   <Dna size={320} strokeWidth={0.5} />
                </motion.div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                
                <div className="absolute bottom-12 left-12 right-12">
                   <div className="flex justify-between items-end">
                      <div className="space-y-1">
                         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-green-500/60">Molecular scan</p>
                         <p className="text-2xl font-serif italic text-white">Chromatin_v4</p>
                      </div>
                      <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-xl">
                         <Play className="text-white ml-1" size={24} fill="currentColor" />
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3D Features Grid */}
      <section className="py-40 bg-black/40">
        <div className="w-full px-6 md:px-12 lg:px-24">
          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { 
                icon: <Microscope size={40} />, 
                title: "Микромир", 
                desc: "Детальные модели органелл и вирусов с возможностью манипуляции.",
                color: "from-green-500/20"
              },
              { 
                icon: <Dna size={40} />, 
                title: "XR Геномика", 
                desc: "Визуализация цепочек ДНК в пространстве для анализа мутаций.",
                color: "from-blue-500/20"
              },
              { 
                icon: <Globe size={40} />, 
                title: "Биомы 360°", 
                desc: "Виртуальное погружение в экосистемы планеты через VR.",
                color: "from-emerald-500/20"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -20, scale: 1.02 }}
                className="relative p-12 bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 group cursor-pointer overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                   <div className="mb-8 p-6 bg-white/5 rounded-3xl w-fit text-green-400">{feature.icon}</div>
                   <h3 className="text-3xl font-serif font-black mb-6 uppercase italic text-white">{feature.title}</h3>
                   <p className="text-lg text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-20 text-center border-t border-white/5">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">© 2026 BIOSPHERE HUMANITY / IMERSIVE_BIO_EXP</p>
      </footer>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onSuccess={() => setIsAuthenticated(true)}
        initialMode="register"
      />
    </div>
  );
}
