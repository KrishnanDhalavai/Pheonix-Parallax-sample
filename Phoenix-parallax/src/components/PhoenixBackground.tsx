import { motion, MotionValue, useTransform } from 'framer-motion';
import AnimatedPhoenix from './AnimatedPhoenix';

interface Props {
  scrollYProgress: MotionValue<number>;
}

const PhoenixBackground = ({ scrollYProgress }: Props) => {
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 0.6, 0.3, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1.5]);

  return (
    <motion.div 
      className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden"
      style={{ opacity }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020202]/50 to-[#020202]/90 z-10" />
      
      {/* Container for the flying animation */}
      <motion.div
        className="w-full h-full max-w-5xl flex items-center justify-center absolute mix-blend-screen"
        style={{ y, scale }}
      >
        <AnimatedPhoenix />
      </motion.div>
    </motion.div>
  );
};

export default PhoenixBackground;
