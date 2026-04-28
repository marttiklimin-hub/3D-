import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { 
  Book, 
  Dna, 
  FlaskConical, 
  Globe, 
  ArrowLeft, 
  Play, 
  Download,
  Star,
  Clock,
  ChevronRight,
  Zap,
  Box,
  Layers
} from 'lucide-react';

import CellViewer from './CellViewer';
import ActivityChart from './ActivityChart';

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('Генетика');

  const categories = [
    { name: 'Генетика', icon: <Dna size={20} />, count: '24 курса' },
    { name: 'Микроморфология', icon: <Box size={20} />, count: '18 курсов', special: true },
    { name: 'Экосистемы', icon: <Globe size={20} />, count: '12 курсов' },
    { name: 'Нейробиология', icon: <Zap size={20} />, count: '31 курс' },
  ];

  const lessons = [
    {
      title: "Эволюция CRISPR-Cas9",
      instructor: "Д-р Елена Ростова",
      duration: "45 мин",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800",
      tag: "Spatial Data"
    },
    {
      title: "Жизнь в Марианской впадине",
      instructor: "Проф. Марк Соколов",
      duration: "60 мин",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1583212292354-0837cc33c744?auto=format&fit=crop&q=80&w=800",
      tag: "360° Bio"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050A05] flex text-white overflow-hidden selection:bg-green-500 selection:text-black">
      {/* Immersive Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/10 blur-[150px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[150px] -ml-64 -mb-64" />
      </div>

      {/* Sidebar - Glassmorphism UI */}
      <aside className="w-20 lg:w-72 bg-white/5 backdrop-blur-3xl border-r border-white/10 flex flex-col p-8 z-20 relative">
        <div className="flex items-center gap-4 mb-16 overflow-hidden">
          <div className="w-12 h-12 bg-green-500 rounded-2xl flex-shrink-0 flex items-center justify-center text-black shadow-[0_0_30px_rgba(34,197,94,0.3)]">
            <Layers size={24} />
          </div>
          <span className="text-2xl font-serif font-black text-white italic tracking-tighter hidden lg:block uppercase">BioCore</span>
        </div>

        <nav className="flex-1 space-y-4">
          {[
            { label: 'Монитор', icon: <Zap size={20} />, active: true },
            { label: '3D Архивы', icon: <Box size={20} /> },
            { label: 'Сим-Центр', icon: <Globe size={20} /> },
            { label: 'Лаборатория', icon: <FlaskConical size={20} /> },
            { label: 'База данных', icon: <Book size={20} /> },
          ].map((item, i) => (
            <motion.a 
              key={item.label} 
              href="#" 
              whileHover={{ x: 8, backgroundColor: "rgba(255,255,255,0.08)" }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all border group ${
                item.active 
                  ? 'bg-green-500 text-black border-transparent shadow-[0_10px_40px_rgba(34,197,94,0.3)]' 
                  : 'text-white/40 border-transparent hover:text-white'
              }`}
            >
              <div className={`flex-shrink-0 transition-transform group-hover:rotate-12 ${item.active ? 'text-black' : 'text-green-400/60 group-hover:text-green-400'}`}>
                {item.icon}
              </div>
              <span className="font-black text-[10px] uppercase tracking-[0.2em] hidden lg:block">{item.label}</span>
              {item.active && (
                <motion.div 
                  layoutId="active-nav"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-black shadow-[0_0_10px_rgba(0,0,0,0.5)] hidden lg:block"
                />
              )}
            </motion.a>
          ))}
        </nav>

        <motion.button 
          whileHover={{ x: 5, color: "#f87171" }}
          onClick={onLogout}
          className="mt-auto flex items-center gap-4 p-4 text-white/20 transition-all group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-black text-xs uppercase tracking-[0.2em] hidden lg:block">Завершить сессию</span>
        </motion.button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8 lg:p-14 z-10 relative">
        <header className="flex items-center justify-between mb-20">
          <div>
            <h1 className="text-6xl font-display font-black text-white leading-tight mb-4 uppercase tracking-tighter">
              Центр <span className="text-green-400">управления</span>
            </h1>
            <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] font-mono">Status: Neural Link Synchronized // ID: X-2204</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-6 p-2 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 pr-6"
          >
            <div className="w-14 h-14 rounded-full border-2 border-green-500 p-1">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover grayscale brightness-125"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden md:flex flex-col">
              <span className="text-xs font-black uppercase tracking-widest text-green-400">LVL_04</span>
              <span className="text-md font-bold text-white uppercase tracking-tighter">Исследователь_X</span>
            </div>
          </motion.div>
        </header>

        {/* 3D Visual Hub */}
        <section className="grid lg:grid-cols-12 gap-10 mb-20">
          <div className="lg:col-span-8 group relative overflow-hidden rounded-[3rem] bg-white/5 border border-white/10 p-1 min-h-[450px]">
             <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
             <div className="relative h-full w-full bg-black/40 rounded-[2.8rem] overflow-hidden">
                {activeSimulation === 'cell' ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-20"
                  >
                    <CellViewer />
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveSimulation(null);
                      }}
                      className="absolute top-8 left-8 z-30 px-6 py-3 bg-black/60 backdrop-blur-xl border border-white/20 rounded-2xl text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-500/80 hover:border-red-500/50 transition-all active:scale-95 flex items-center gap-3"
                    >
                      <ArrowLeft size={14} /> Завершить сессию
                    </button>
                  </motion.div>
                ) : (
                  <div className="flex items-center justify-center h-full w-full">
                    <motion.div 
                       animate={{ rotateY: 360, rotateX: [0, 10, 0] }}
                       transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                       className="text-green-400/20"
                    >
                       <Dna size={220} />
                    </motion.div>
                    <div className="absolute inset-0 flex flex-col justify-end p-12">
                       <div className="flex items-center gap-4 mb-6">
                          <div className="px-4 py-2 bg-green-500 text-black rounded-xl text-xs font-black uppercase tracking-tighter">ARCHIVE_SOMA</div>
                          <div className="px-4 py-2 bg-white/10 backdrop-blur-xl rounded-xl text-xs font-black uppercase tracking-tighter">VOLUMETRIC_READY</div>
                       </div>
                       <h2 className="text-4xl font-serif font-black italic mb-2 tracking-tighter text-white">Модель эукариотической клетки</h2>
                       <p className="text-white/40 font-bold uppercase tracking-widest text-xs italic">Интерактивный 3D атлас высокого разрешения</p>
                    </div>
                    <button 
                      onClick={() => setActiveSimulation('cell')}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-green-500 text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_50px_rgba(34,197,94,0.4)] group"
                    >
                       <Play size={32} fill="currentColor" className="ml-1" />
                    </button>
                  </div>
                )}
             </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 hover:bg-white/[0.07] transition-all flex flex-col h-full">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-green-500">Биометрический поток</h3>
                  <div className="flex gap-1">
                     <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                     <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse delay-75" />
                     <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse delay-150" />
                  </div>
               </div>
               <div className="flex-1 min-h-[250px]">
                  <ActivityChart />
               </div>
               <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Стабильность</p>
                    <p className="text-lg font-mono font-bold text-green-400">98.4%</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">Эффективность</p>
                    <p className="text-lg font-mono font-bold text-white">0.92</p>
                  </div>
               </div>
            </div>
            
            <div className="bg-green-400 rounded-[2.5rem] p-10 flex flex-col justify-center text-black">
               <Zap className="mb-6" size={40} />
               <h4 className="text-2xl font-serif font-black uppercase italic leading-none mb-2 tracking-tighter text-black">Ускорение потока</h4>
               <p className="text-sm font-bold text-black/60 uppercase tracking-tight">Откройте Pro-доступ для 3D анализа высшего порядка.</p>
            </div>
          </div>
        </section>

        {/* Categories Bar */}
        <div className="grid md:grid-cols-4 gap-6 mb-20 text-white">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <motion.button 
                key={cat.name}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveCategory(cat.name)}
                className={`p-6 rounded-3xl backdrop-blur-xl border flex flex-col gap-4 text-left group transition-all relative overflow-hidden ${
                  isActive 
                    ? cat.special 
                      ? 'bg-green-500/10 border-green-400 shadow-[0_0_50px_rgba(34,197,94,0.2)]' 
                      : 'bg-white/10 border-white/40 shadow-xl'
                    : 'bg-white/5 border-white/5 hover:border-white/20'
                }`}
              >
                {isActive && cat.special && (
                  <motion.div 
                    layoutId="glow"
                    className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
                
                <div className={`p-4 rounded-2xl w-fit transition-all ${
                  isActive 
                    ? cat.special ? 'bg-green-500 text-black shadow-[0_0_20px_rgba(34,197,94,0.4)]' : 'bg-white text-black' 
                    : 'bg-white/5 text-white/40 group-hover:text-green-400'
                }`}>
                  {cat.icon}
                </div>
                <div className="relative z-10">
                  <p className={`font-black text-xs uppercase tracking-widest ${isActive ? 'text-white' : 'text-white/60'}`}>{cat.name}</p>
                  <p className={`text-[10px] font-bold uppercase mt-1 ${isActive ? (cat.special ? 'text-green-400' : 'text-white/80') : 'text-white/20'}`}>{cat.count}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Featured Lectures */}
        <section>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-4xl font-display font-black italic tracking-tighter uppercase">Доступные потоки</h2>
            <button className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-green-400 transition-colors bg-white/5 px-6 py-2 rounded-full border border-white/5">Весь архив</button>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {lessons.map((lesson, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="group relative h-[350px] overflow-hidden rounded-[3rem] bg-white/5 border border-white/10"
              >
                <img src={lesson.image} className="w-full h-full object-cover opacity-40 grayscale group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-x-10 bottom-10 flex justify-between items-end">
                   <div className="space-y-3">
                      <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-green-400">{lesson.tag}</span>
                      <h3 className="text-3xl font-display font-black text-white italic leading-tight uppercase tracking-tighter">{lesson.title}</h3>
                   </div>
                   <div className="flex flex-col items-end gap-4">
                       <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full flex items-center gap-2 text-[10px] font-black text-white/60">
                          <Star className="fill-green-400 text-green-400" size={10} /> {lesson.rating}
                       </div>
                       <motion.button 
                         whileHover={{ scale: 1.1, backgroundColor: "#22c55e" }}
                         whileTap={{ scale: 0.9 }}
                         className="p-5 bg-white text-black rounded-3xl transition-all shadow-xl"
                       >
                          <ChevronRight size={24} />
                       </motion.button>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
