import { motion } from 'motion/react';
import { ActivitySquare } from 'lucide-react';

interface PanicMeterProps {
  level: number; // 0-100
}

export function PanicMeter({ level }: PanicMeterProps) {
  const color = level > 75 ? 'bg-red-600' : level > 50 ? 'bg-orange-500' : level > 25 ? 'bg-yellow-500' : 'bg-green-500';
  const textColor = level > 75 ? 'text-red-600' : level > 50 ? 'text-orange-500' : level > 25 ? 'text-yellow-600' : 'text-green-600';

  return (
    <div className="bg-white border-2 border-gray-800 rounded-lg p-3 shadow-lg">
      <div className="flex items-center gap-2 mb-2">
        <motion.div
          animate={level > 75 ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          <ActivitySquare className={`w-5 h-5 ${textColor}`} />
        </motion.div>
        <p className="text-sm">Panic Meter</p>
      </div>
      <div className="w-32 h-3 bg-gray-200 rounded-full overflow-hidden border border-gray-800">
        <motion.div
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.3 }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}
