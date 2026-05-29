import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const StorySection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="py-32 px-4 md:px-20 min-h-screen flex items-center bg-[#020202]" ref={ref} id="story">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <h2 className="text-6xl md:text-[6rem] leading-[0.9] font-black uppercase tracking-tighter text-white mb-8">
              Origin <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d00] to-[#ff8c00]">Story</span>
            </h2>
            <div className="w-24 h-2 bg-[#ff4d00] mb-8" />
            <blockquote className="text-3xl font-bold tracking-tight text-white/90 border-l-4 border-white/20 pl-6 py-2">
              "We don't just adapt to the future; we build it."
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center gap-8 text-xl md:text-2xl text-white/50 font-light leading-relaxed"
          >
            <p>
              Born from the desire to innovate and push boundaries, the Phoenix Club started as a small gathering of passionate minds. We realized that true potential is unlocked only when diverse talents converge.
            </p>
            <p>
              Just as the mythical bird rises reborn from its ashes, our members continuously reinvent themselves. We tear down old structures, we learn, we build, and we rise above every challenge thrown our way.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mt-8">
              <div className="bg-[#0a0a0a] p-8 rounded-[2rem] border border-white/5">
                <div className="text-5xl font-black text-white mb-2">50+</div>
                <div className="text-sm uppercase tracking-widest text-white/40 font-bold">Active Members</div>
              </div>
              <div className="bg-[#0a0a0a] p-8 rounded-[2rem] border border-[#ff4d00]/20">
                <div className="text-5xl font-black text-[#ff4d00] mb-2">10+</div>
                <div className="text-sm uppercase tracking-widest text-[#ff4d00]/60 font-bold">Major Projects</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default StorySection;
