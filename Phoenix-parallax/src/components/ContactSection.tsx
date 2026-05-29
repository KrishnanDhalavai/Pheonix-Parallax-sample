import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, ArrowRight } from 'lucide-react';

const ContactSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-32 px-4 md:px-20 min-h-screen flex items-center bg-[#000000]" ref={ref} id="contact">
      <div className="max-w-7xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-[#050505] border border-white/10 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row relative"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#ff4d00]/5 blur-[120px] rounded-full pointer-events-none" />

          {/* Left Side: Info */}
          <div className="lg:w-5/12 p-12 md:p-20 bg-[#0a0a0a] border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-between relative z-10">
            <div>
              <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6 text-white leading-[0.9]">
                Join <br />
                <span className="text-[#ff4d00]">The Flock</span>
              </h2>
              <p className="text-xl text-white/50 font-light mb-12">
                We're always looking for ambitious builders and creative minds.
              </p>
            </div>

            <div className="space-y-8 mt-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/30 block mb-2">Reach Out</span>
                <a href="mailto:hello@techvayuna.com" className="text-2xl font-bold text-white/90 hover:text-[#ff4d00] transition-colors inline-flex items-center gap-3 group">
                  hello@techvayuna.com <ArrowRight className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </a>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/30 block mb-2">Headquarters</span>
                <span className="text-xl text-white/70 font-medium">Innovation Hub, Sector 7</span>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-7/12 p-12 md:p-20 relative z-10">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/50 pl-1">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#111] border border-white/5 rounded-2xl px-6 py-5 text-white text-lg focus:outline-none focus:border-[#ff4d00]/50 focus:bg-[#151515] transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-white/50 pl-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-[#111] border border-white/5 rounded-2xl px-6 py-5 text-white text-lg focus:outline-none focus:border-[#ff4d00]/50 focus:bg-[#151515] transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-white/50 pl-1">Select Domain</label>
                <div className="relative">
                  <select className="w-full bg-[#111] border border-white/5 rounded-2xl px-6 py-5 text-white text-lg focus:outline-none focus:border-[#ff4d00]/50 focus:bg-[#151515] transition-all appearance-none cursor-pointer">
                    <option value="" disabled selected hidden>Choose your field of expertise...</option>
                    <option>AI Domain</option>
                    <option>Web Dev</option>
                    <option>Data Analytics</option>
                    <option>Media</option>
                    <option>PR & Marketing</option>
                  </select>
                  {/* Custom dropdown arrow */}
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L7 7L13 1" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold uppercase tracking-widest text-white/50 pl-1">Tell us about yourself</label>
                <textarea 
                  rows={4}
                  className="w-full bg-[#111] border border-white/5 rounded-2xl px-6 py-5 text-white text-lg focus:outline-none focus:border-[#ff4d00]/50 focus:bg-[#151515] transition-all resize-none"
                  placeholder="What drives you to build?"
                />
              </div>

              <button className="w-full bg-white text-black font-black uppercase tracking-widest py-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#ff4d00] hover:text-white transition-all duration-300 group mt-4 text-lg">
                Submit Application 
                <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
