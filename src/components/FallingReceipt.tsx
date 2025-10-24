import { motion } from "motion/react";
import { GripVertical } from "lucide-react";
import { useEffect, useState } from "react";

export interface Receipt {
  id: string;
  amount: string;
  vendor: string;
  date: string;
  category: string;
  readability: "clear" | "stained" | "messy";
  description: string;
}

interface FallingReceiptProps {
  receipt: Receipt;
  onGrab: (receipt: Receipt) => void;
  speed: number;
  startX: number;
}

export function FallingReceipt({
  receipt,
  onGrab,
  speed,
  startX,
}: FallingReceiptProps) {
  const [grabbed, setGrabbed] = useState(false);
  const drift = Math.random() * 200 - 100; // wind drift delta

  const getReceiptStyle = () => {
    switch (receipt.readability) {
      case "stained":
        return "bg-amber-50 border-amber-800 opacity-75";
      case "messy":
        return "bg-gray-200 border-gray-600 opacity-60";
      default:
        return "bg-white border-gray-800";
    }
  };

  const handleGrab = () => {
    if (!grabbed) {
      setGrabbed(true);
      onGrab(receipt);
    }
  };

  if (grabbed) return null;

  return (
    <motion.div
      initial={{ y: -100, x: startX, rotate: Math.random() * 10 - 5 }}
      animate={{
        y: window.innerHeight + 100,
        x: [startX, startX + drift / 2, startX + drift],
        rotate: [
          Math.random() * 10 - 5,
          Math.random() * 20 - 10,
          Math.random() * 10 - 5,
        ],
      }}
      transition={{
        duration: speed,
        ease: "linear",
        x: { duration: speed, ease: "easeInOut" },
        rotate: {
          duration: speed / 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className={`absolute w-48 border-2 p-3 rounded shadow-lg cursor-pointer hover:scale-105 transition-transform ${getReceiptStyle()}`}
      onClick={handleGrab}
    >
      <div className="flex items-center justify-between mb-2">
        <GripVertical className="w-4 h-4" />
        <span className="text-xs">{receipt.date}</span>
      </div>
      <div className={receipt.readability === "messy" ? "blur-[1px]" : ""}>
        <p className="mb-1">{receipt.vendor}</p>
        <p className="text-xs text-gray-600">{receipt.description}</p>
        <p className="mt-2">${receipt.amount}</p>
      </div>
      {receipt.readability === "stained" && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-amber-900 rounded-full opacity-20 blur-md" />
      )}
    </motion.div>
  );
}
