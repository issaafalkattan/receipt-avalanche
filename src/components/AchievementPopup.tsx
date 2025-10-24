import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Zap, Target, Flame, Award } from 'lucide-react';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: 'trophy' | 'star' | 'zap' | 'target' | 'flame' | 'award';
}

interface AchievementPopupProps {
  achievement: Achievement | null;
}

export function AchievementPopup({ achievement }: AchievementPopupProps) {
  if (!achievement) return null;

  const icons = {
    trophy: Trophy,
    star: Star,
    zap: Zap,
    target: Target,
    flame: Flame,
    award: Award,
  };

  const Icon = icons[achievement.icon];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -200, opacity: 0 }}
        className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50"
      >
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, -2, 2, 0]
          }}
          transition={{ duration: 0.5, repeat: 2 }}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg p-6 shadow-2xl border-4 border-yellow-300 min-w-80"
        >
          <div className="flex items-center gap-4">
            <div className="bg-white text-yellow-600 rounded-full p-3">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm opacity-90">ACHIEVEMENT UNLOCKED!</p>
              <p className="text-xl">{achievement.title}</p>
              <p className="text-sm opacity-80">{achievement.description}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
