import { motion } from "motion/react";
import { AlertCircle, DollarSign, Sparkles, Star } from "lucide-react";

interface SpecialReceiptProps {
  type: "audit" | "bonus" | "penalty" | "golden";
  onGrab: () => void;
  speed: number;
  startX: number;
}

export function SpecialReceipt({
  type,
  onGrab,
  speed,
  startX,
}: SpecialReceiptProps) {
  const config = {
    audit: {
      bg: "bg-gradient-to-br from-red-500 to-orange-600",
      icon: AlertCircle,
      text: "🚨 AUDIT ALERT!",
      glow: "shadow-red-500/50",
    },
    bonus: {
      bg: "bg-gradient-to-br from-green-500 to-emerald-600",
      icon: DollarSign,
      text: "💰 BONUS!",
      glow: "shadow-green-500/50",
    },
    penalty: {
      bg: "bg-gradient-to-br from-purple-500 to-pink-600",
      icon: Sparkles,
      text: "⚡ MYSTERY!",
      glow: "shadow-purple-500/50",
    },
    golden: {
      bg: "bg-gradient-to-br from-yellow-400 to-amber-500",
      icon: Star,
      text: "🌟 GOLDEN RECEIPT!",
      glow: "shadow-yellow-500/50",
    },
  };

  const { bg, icon: Icon, text, glow } = config[type];

  return (
    <motion.div
      initial={{ y: -100, x: startX, scale: 0 }}
      animate={{
        y: window.innerHeight + 100,
        scale: [0, 1.2, 1],
        rotate: [0, 360, 720, 1080],
      }}
      transition={{
        y: { duration: speed, ease: "linear" },
        scale: { duration: 0.5 },
        rotate: { duration: speed, ease: "linear" },
      }}
      className={`absolute w-52 ${bg} border-4 border-yellow-300 p-4 rounded-lg shadow-2xl ${glow} cursor-pointer z-10`}
      onClick={onGrab}
    >
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [1, 0.8, 1],
        }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="flex flex-col items-center text-white"
      >
        <Icon className="w-12 h-12 mb-2" />
        <p className="text-center">{text}</p>
      </motion.div>

      {/* Glow effect */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-white rounded-lg blur-md -z-10"
      />
    </motion.div>
  );
}
