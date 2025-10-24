import { motion } from 'motion/react';
import { Clock, AlertTriangle } from 'lucide-react';

interface GameTimerProps {
  timeLeft: number;
  isWarning: boolean;
}

export function GameTimer({ timeLeft, isWarning }: GameTimerProps) {
  return (
    <motion.div
      animate={isWarning ? { scale: [1, 1.1, 1] } : {}}
      transition={{ repeat: Infinity, duration: 0.5 }}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg ${
        isWarning ? 'bg-red-600 text-white' : 'bg-gray-800 text-white'
      }`}
    >
      {isWarning ? <AlertTriangle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
      <span className="text-2xl tabular-nums">
        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
      </span>
    </motion.div>
  );
}
