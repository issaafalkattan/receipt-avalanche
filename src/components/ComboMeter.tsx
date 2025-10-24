import { motion, AnimatePresence } from 'motion/react';
import { Flame } from 'lucide-react';

interface ComboMeterProps {
  combo: number;
  multiplier: number;
}

export function ComboMeter({ combo, multiplier }: ComboMeterProps) {
  if (combo === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0, rotate: 180 }}
        className="fixed top-32 right-8 z-40"
      >
        <motion.div
          animate={{ 
            scale: combo > 5 ? [1, 1.1, 1] : 1,
            rotate: combo > 5 ? [0, -5, 5, 0] : 0 
          }}
          transition={{ duration: 0.3, repeat: combo > 5 ? Infinity : 0 }}
          className={`bg-gradient-to-br ${
            combo >= 10 ? 'from-purple-600 to-pink-600' :
            combo >= 5 ? 'from-orange-600 to-red-600' :
            'from-yellow-500 to-orange-500'
          } text-white rounded-lg p-6 shadow-2xl border-4 border-white`}
        >
          <div className="flex items-center gap-3">
            <Flame className="w-8 h-8" />
            <div>
              <p className="text-sm opacity-90">COMBO</p>
              <p className="text-4xl">{combo}</p>
            </div>
          </div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="mt-2 text-center"
          >
            <p className="text-2xl">{multiplier}x</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
