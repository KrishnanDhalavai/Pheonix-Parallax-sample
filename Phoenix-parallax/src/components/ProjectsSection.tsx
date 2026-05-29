import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: 'Nexus Engine',
    domain: 'AI & Web Dev',
    desc: 'An intelligent recommendation system built with PyTorch and served via a Next.js frontend, capable of real-time learning.',
    videoSrc: 'https://cdn.coverr.co/videos/coverr-data-center-server-racks-2544/1080p.mp4',
    github: '#'
  },
  {
    title: 'Aura Analytics',
    domain: 'Data Analytics',
    desc: 'A sleek dashboard platform visualizing complex marketing pipelines with custom D3.js charts and Framer Motion.',
    videoSrc: 'https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-4015/1080p.mp4',
    github: '#'
  }
];

const ProjectCard = ({ project }: { project: any }) => {
  const { ref, inView } = useInView({ threshold: 0.5 });
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (inView && videoRef.current) {
      videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
    } else if (!inView && videoRef.current) {
      videoRef.current.pause();
    }
  }, [inView]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-phoenix-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl group flex flex-col"
    >
      <div className="relative h-64 overflow-hidden bg-zinc-900">
        <video 
          ref={videoRef}
          src={project.videoSrc}
          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-phoenix-black via-transparent to-transparent" />
      </div>
      
      <div className="p-8 flex flex-col flex-grow relative">
        <div className="absolute -top-6 right-8 bg-phoenix-ember text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {project.domain}
        </div>
        
        <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
        <p className="text-white/70 mb-8 flex-grow">
          {project.desc}
        </p>
        
        <div className="flex gap-4 border-t border-white/10 pt-6">
          <a href={project.github} className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
            <FaGithub className="w-4 h-4" /> Source
          </a>
          <a href="#" className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
            <ExternalLink className="w-4 h-4" /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section className="py-32 px-4 md:px-20 relative z-10 bg-gradient-to-b from-transparent to-black">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          Featured <span className="text-phoenix-flame">Projects</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((proj, idx) => (
            <ProjectCard key={idx} project={proj} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
