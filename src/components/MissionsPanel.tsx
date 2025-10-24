import { motion, AnimatePresence } from "motion/react";
import { Trophy, CheckCircle2, Target } from "lucide-react";

export interface Mission {
  id: string;
  kind: "combo" | "messy" | "bonus" | "score" | "speed";
  target: number;
  progress: number;
  reward: number;
  completed: boolean;
  label: string;
}

interface MissionsPanelProps {
  missions: Mission[];
}

export function MissionsPanel({ missions }: MissionsPanelProps) {
  if (!missions || missions.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -80, opacity: 0 }}
        className="fixed top-48 left-8 z-30 space-y-2"
      >
        {missions.map((m) => {
          const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
          return (
            <div
              key={m.id}
              className={`border-2 border-gray-800 bg-white/90 rounded-lg shadow p-3 w-64 ${
                m.completed ? "opacity-80" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  {m.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  ) : (
                    <Target className="w-4 h-4 text-amber-600" />
                  )}
                  <p className="text-sm">{m.label}</p>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <Trophy className="w-3 h-3 text-yellow-600" />
                  <span>+{m.reward}</span>
                </div>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.3 }}
                  className={`h-full ${
                    m.completed ? "bg-green-500" : "bg-amber-500"
                  }`}
                />
              </div>
            </div>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
}
