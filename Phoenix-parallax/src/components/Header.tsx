import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 py-4 px-8 md:px-16 flex justify-between items-center bg-phoenix-black/50 backdrop-blur-md border-b border-white/10"
    >
      <div className="flex items-center gap-4">
        <img src="/phoenix-file.jpeg" alt="Logo" className="w-10 h-10 object-contain rounded-full border border-phoenix-ember" />
        <span className="text-xl font-bold font-display tracking-widest uppercase">Tech Vayuna</span>
      </div>
      
      <nav className="hidden md:flex gap-8">
        {['Story', 'Domains', 'Members', 'Events', 'Projects', 'Contact'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase()}`} 
            className="text-sm uppercase tracking-widest text-white/70 hover:text-phoenix-gold transition-colors font-semibold"
          >
            {item}
          </a>
        ))}
      </nav>
      
      <div className="md:hidden">
        {/* Mobile menu button could go here */}
        <button className="text-white">Menu</button>
      </div>
    </motion.header>
  );
};

export default Header;
