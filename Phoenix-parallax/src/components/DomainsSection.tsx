import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { BrainCircuit, Globe, BarChart3, Clapperboard, Megaphone } from 'lucide-react';

const domains = [
  { name: 'AI Domain', icon: BrainCircuit, color: 'text-[#ff4d00]', bg: 'bg-[#ff4d00]/10', desc: 'Exploring the frontiers of Machine Learning and GenAI to build intelligent, self-learning systems of tomorrow.' },
  { name: 'Web Dev', icon: Globe, color: 'text-blue-500', bg: 'bg-blue-500/10', desc: 'Architecting scalable, lightning-fast, and stunning web applications that push the boundaries of modern UX.' },
  { name: 'Data Analytics', icon: BarChart3, color: 'text-emerald-500', bg: 'bg-emerald-500/10', desc: 'Turning vast oceans of complex data into precise, actionable insights and powerful visualizations.' },
  { name: 'Media', icon: Clapperboard, color: 'text-purple-500', bg: 'bg-purple-500/10', desc: 'Crafting compelling visual stories, cinematic experiences, and breathtaking digital art for our brand.' },
  { name: 'PR & Marketing', icon: Megaphone, color: 'text-amber-500', bg: 'bg-amber-500/10', desc: 'Amplifying our voice, building massive community presence, and forging strategic industry partnerships.' },
];

const DomainsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["20%", "-40%"]);

  return (
    <section className="py-32 overflow-hidden bg-[#020202]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-20 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-4">
              Our <span className="text-phoenix-flame">Arsenal</span>
            </h2>
            <p className="text-xl text-white/60 max-w-xl font-light">
              We operate across five core domains, each a powerhouse of specialized talent and cutting-edge technology.
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <span className="text-white/40 text-sm uppercase tracking-widest font-bold">Scroll to explore</span>
            <div className="w-16 h-[1px] bg-white/20 relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-phoenix-flame" 
                animate={{ width: ["0%", "100%", "0%"], left: ["0%", "0%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      <div ref={containerRef} className="relative h-[60vh] min-h-[500px] flex items-center">
        <motion.div 
          style={{ x }}
          className="flex gap-8 px-4 md:px-20 absolute left-0"
        >
          {domains.map((domain, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
              className="w-[350px] md:w-[450px] shrink-0 bg-[#0a0a0a] border border-white/5 rounded-[2rem] p-10 hover:border-white/20 transition-colors group relative overflow-hidden flex flex-col justify-between"
            >
              {/* Strong background accent */}
              <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] ${domain.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
              
              <div>
                <div className="mb-8 p-5 bg-[#111] rounded-2xl inline-block border border-white/5 group-hover:scale-110 transition-transform duration-500">
                  <domain.icon className={`w-10 h-10 ${domain.color}`} />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-wide mb-4 group-hover:text-white transition-colors text-white/90">{domain.name}</h3>
                <p className="text-white/50 text-lg leading-relaxed group-hover:text-white/80 transition-colors">
                  {domain.desc}
                </p>
              </div>
              
              <div className="mt-12 flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white/30 group-hover:text-white/70 transition-colors cursor-pointer">
                <span>Explore Domain</span>
                <span className="w-8 h-[1px] bg-current group-hover:w-16 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DomainsSection;
