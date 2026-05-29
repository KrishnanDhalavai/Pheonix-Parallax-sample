import { motion } from 'framer-motion';

const AnimatedPhoenix = () => {
  return (
    <div className="w-full h-full flex items-center justify-center opacity-40">
      <motion.svg
        width="800"
        height="800"
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [-20, 20] }}
        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className="drop-shadow-[0_0_50px_rgba(255,77,0,0.8)]"
      >
        <defs>
          <linearGradient id="phoenixGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffb800" />
            <stop offset="50%" stopColor="#ff4d00" />
            <stop offset="100%" stopColor="#b30000" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="15" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#glow)">
          {/* Body */}
          <motion.path
            d="M400 200 C420 300, 430 450, 400 600 C370 450, 380 300, 400 200 Z"
            fill="url(#phoenixGradient)"
          />
          
          {/* Head/Beak */}
          <motion.path
            d="M400 200 C380 150, 400 100, 420 80 C400 120, 420 150, 400 200 Z"
            fill="url(#phoenixGradient)"
          />

          {/* Left Wing */}
          <motion.g style={{ originX: "400px", originY: "300px" }} animate={{ rotate: [-10, 30, -10] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
            <path
              d="M400 300 C250 200, 100 150, 50 100 C150 250, 250 350, 400 400 Z"
              fill="url(#phoenixGradient)"
            />
            {/* Inner Left Feathers */}
            <path
              d="M400 350 C280 280, 150 250, 100 200 C200 320, 280 400, 400 450 Z"
              fill="url(#phoenixGradient)"
              opacity="0.8"
            />
            <path
              d="M400 400 C300 350, 200 350, 150 300 C220 380, 300 450, 400 500 Z"
              fill="url(#phoenixGradient)"
              opacity="0.6"
            />
          </motion.g>

          {/* Right Wing */}
          <motion.g style={{ originX: "400px", originY: "300px" }} animate={{ rotate: [10, -30, 10] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
            <path
              d="M400 300 C550 200, 700 150, 750 100 C650 250, 550 350, 400 400 Z"
              fill="url(#phoenixGradient)"
            />
            {/* Inner Right Feathers */}
            <path
              d="M400 350 C520 280, 650 250, 700 200 C600 320, 520 400, 400 450 Z"
              fill="url(#phoenixGradient)"
              opacity="0.8"
            />
            <path
              d="M400 400 C500 350, 600 350, 650 300 C580 380, 500 450, 400 500 Z"
              fill="url(#phoenixGradient)"
              opacity="0.6"
            />
          </motion.g>

          {/* Tail Feathers */}
          <motion.g style={{ originX: "400px", originY: "500px" }} animate={{ rotate: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <path
              d="M400 550 C350 650, 300 750, 250 800 C350 700, 400 650, 400 550 Z"
              fill="url(#phoenixGradient)"
              opacity="0.7"
            />
            <path
              d="M400 550 C400 650, 400 750, 400 800 C400 700, 400 650, 400 550 Z"
              fill="url(#phoenixGradient)"
            />
            <path
              d="M400 550 C450 650, 500 750, 550 800 C450 700, 400 650, 400 550 Z"
              fill="url(#phoenixGradient)"
              opacity="0.7"
            />
          </motion.g>

        </g>
      </motion.svg>
    </div>
  );
};

export default AnimatedPhoenix;
