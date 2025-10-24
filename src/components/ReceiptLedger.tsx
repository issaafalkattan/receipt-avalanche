import { motion } from "motion/react";
import { Receipt } from "./FallingReceipt";
import { FileText } from "lucide-react";

interface ReceiptLedgerProps {
  category: string;
  color: string;
  receipts: Receipt[];
}

export function ReceiptLedger({
  category,
  color,
  receipts,
}: ReceiptLedgerProps) {
  const getColorClasses = () => {
    switch (color) {
      case "blue":
        return "bg-blue-100 border-blue-500";
      case "green":
        return "bg-green-100 border-green-500";
      case "orange":
        return "bg-orange-100 border-orange-500";
      case "purple":
        return "bg-purple-100 border-purple-500";
      case "red":
        return "bg-red-100 border-red-500";
      case "yellow":
        return "bg-yellow-100 border-yellow-500";
      default:
        return "bg-gray-100 border-gray-500";
    }
  };

  return (
    <div className={`border-4 rounded-lg p-4 min-h-48 ${getColorClasses()}`}>
      <h3 className="mb-3 text-center">{category}</h3>
      <div className="space-y-2">
        {receipts.map((receipt) => (
          <motion.div
            key={receipt.id}
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="bg-white border-2 border-gray-800 p-2 rounded shadow-sm relative group"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <FileText className="w-4 h-4 inline mr-1" />
                <span className="text-sm">{receipt.vendor}</span>
                <p className="text-xs text-gray-600">${receipt.amount}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
