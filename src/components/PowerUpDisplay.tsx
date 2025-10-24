import { motion } from "motion/react";
import { Clock, Zap, Sparkles, Shield, Star, Flame } from "lucide-react";

export interface PowerUp {
  type: "freeze" | "slow" | "auto-sort" | "double" | "shield" | "fever";
  duration: number;
  active: boolean;
}

interface PowerUpDisplayProps {
  powerUps: PowerUp[];
}

export function PowerUpDisplay({ powerUps }: PowerUpDisplayProps) {
  const activePowerUps = powerUps.filter((p) => p.active);

  if (activePowerUps.length === 0) return null;

  return (
    <div className="fixed top-32 left-8 z-40 space-y-2">
      {activePowerUps.map((powerUp, index) => {
        const Icon =
          powerUp.type === "freeze"
            ? Clock
            : powerUp.type === "slow"
            ? Zap
            : powerUp.type === "auto-sort"
            ? Sparkles
            : powerUp.type === "double"
            ? Star
            : powerUp.type === "shield"
            ? Shield
            : Flame; // fever
        const color =
          powerUp.type === "freeze"
            ? "bg-blue-600"
            : powerUp.type === "slow"
            ? "bg-purple-600"
            : powerUp.type === "auto-sort"
            ? "bg-green-600"
            : powerUp.type === "double"
            ? "bg-amber-500"
            : powerUp.type === "shield"
            ? "bg-cyan-600"
            : "bg-red-600";

        return (
          <motion.div
            key={index}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className={`${color} text-white rounded-lg p-4 shadow-lg border-2 border-white`}
          >
            <div className="flex items-center gap-2">
              <Icon className="w-5 h-5" />
              <div>
                <p className="text-sm">
                  {powerUp.type === "freeze"
                    ? "TIME FROZEN"
                    : powerUp.type === "slow"
                    ? "SLOW MOTION"
                    : powerUp.type === "auto-sort"
                    ? "AUTO-SORT"
                    : powerUp.type === "double"
                    ? "DOUBLE POINTS"
                    : powerUp.type === "shield"
                    ? "SHIELD"
                    : "FEVER TIME"}
                </p>
                <div className="w-32 h-2 bg-white/30 rounded-full mt-1 overflow-hidden">
                  <motion.div
                    initial={{ width: "100%" }}
                    animate={{ width: "0%" }}
                    transition={{ duration: powerUp.duration, ease: "linear" }}
                    className="h-full bg-white"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
