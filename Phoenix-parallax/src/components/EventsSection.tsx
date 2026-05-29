import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const events = [
  {
    id: 1,
    title: 'HackTheFuture 2025',
    date: 'Mar 2025',
    type: 'Hackathon',
    desc: 'Our flagship 48-hour hackathon bringing together over 500 developers to build AI-driven solutions for sustainability. A massive success with over 50 projects submitted.',
  },
  {
    id: 2,
    title: 'Web Summit Alpha',
    date: 'Nov 2024',
    type: 'Conference',
    desc: 'A full-day conference featuring industry leaders discussing the future of the decentralized web and modern frameworks. Featured 10 keynote speakers.',
  },
  {
    id: 3,
    title: 'DataThon Challenge',
    date: 'Aug 2024',
    type: 'Competition',
    desc: 'A rigorous competition where teams analyzed massive datasets to optimize urban mobility patterns. The winning model was deployed to production.',
  },
];

const EventsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-32 px-4 md:px-20 bg-[#020202]" ref={ref} id="events">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffb800] to-[#ff4d00]">Legacy</span>
          </h2>
          <p className="text-xl text-white/50 font-light max-w-2xl">
            A history of pushing limits. These are the milestones forged in the fire of our relentless ambition.
          </p>
        </motion.div>

        <div className="space-y-0">
          {events.map((evt, idx) => (
            <motion.div 
              key={evt.id}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="flex gap-6 md:gap-12 group"
            >
              {/* Date Column */}
              <div className="w-24 md:w-32 flex-shrink-0 text-right pt-1">
                <span className="text-[#ff4d00] font-black tracking-widest uppercase text-sm md:text-base">
                  {evt.date}
                </span>
              </div>

              {/* Timeline Line */}
              <div className="w-[2px] bg-white/10 group-hover:bg-[#ff4d00] transition-colors duration-500 relative flex-shrink-0">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-[3px] border-[#020202] bg-white/20 group-hover:bg-[#ffb800] group-hover:scale-150 transition-all duration-500 shadow-[0_0_0_rgba(255,184,0,0)] group-hover:shadow-[0_0_20px_rgba(255,184,0,0.5)]" />
              </div>

              {/* Content Column */}
              <div className="pb-20 pt-0">
                <div className="bg-[#0a0a0a] border border-white/5 group-hover:border-white/20 rounded-[2rem] p-8 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#ff4d00]/10">
                  <div className="flex items-center gap-4 mb-4">
                    <h3 className="text-3xl md:text-4xl font-black text-white/90 group-hover:text-white transition-colors">{evt.title}</h3>
                  </div>
                  <div className="inline-block px-3 py-1 rounded-md bg-white/5 text-xs font-bold uppercase tracking-wider text-white/40 mb-6">
                    {evt.type}
                  </div>
                  <p className="text-white/50 text-lg leading-relaxed group-hover:text-white/70 transition-colors">
                    {evt.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
