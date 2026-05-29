import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const members = [
  { name: 'Alex Rivera', role: 'President', img: 'https://i.pravatar.cc/300?img=11' },
  { name: 'Sarah Chen', role: 'Vice President', img: 'https://i.pravatar.cc/300?img=5' },
  { name: 'Marcus Johnson', role: 'Tech Lead', img: 'https://i.pravatar.cc/300?img=12' },
  { name: 'Elena Rodriguez', role: 'Design Lead', img: 'https://i.pravatar.cc/300?img=9' },
];

const MemberCard = ({ member }: { member: any }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
      className="relative w-full max-w-[300px] aspect-[3/4] mx-auto cursor-pointer group"
    >
      <div 
        className="absolute inset-0 rounded-2xl bg-[#0a0a0a] border border-white/5 overflow-hidden flex flex-col justify-end p-6 transition-all duration-300 shadow-2xl hover:shadow-phoenix-ember/30 hover:border-white/20"
        style={{ transform: "translateZ(30px)" }}
      >
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-phoenix-black via-phoenix-black/50 to-transparent opacity-90" />
        <img 
          src={member.img} 
          alt={member.name} 
          className="absolute inset-0 w-full h-full object-cover z-[-1] opacity-70 grayscale-[100%] group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
        />
        
        <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
          <h3 className="text-2xl font-bold mb-1 text-white/90 group-hover:text-white transition-colors">{member.name}</h3>
          <p className="text-phoenix-gold/70 group-hover:text-phoenix-gold font-medium mb-4 transition-colors">{member.role}</p>
          <div className="flex gap-4">
            <FaGithub className="w-5 h-5 text-white/40 hover:text-phoenix-flame transition-colors" />
            <FaLinkedin className="w-5 h-5 text-white/40 hover:text-phoenix-flame transition-colors" />
            <FaTwitter className="w-5 h-5 text-white/40 hover:text-phoenix-flame transition-colors" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const MembersSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-32 px-4 md:px-20 min-h-screen flex flex-col justify-center" ref={ref}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto w-full"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          Our <span className="text-phoenix-ember">Executives</span>
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 perspective-[1000px]">
          {members.map((member, idx) => (
            <MemberCard key={idx} member={member} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default MembersSection;
