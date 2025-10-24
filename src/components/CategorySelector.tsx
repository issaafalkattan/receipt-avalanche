import { motion } from 'motion/react';
import { Receipt } from './FallingReceipt';
import { Button } from './ui/button';

interface CategorySelectorProps {
  receipt: Receipt | null;
  categories: string[];
  onSelect: (category: string) => void;
  onCancel: () => void;
}

export function CategorySelector({ receipt, categories, onSelect, onCancel }: CategorySelectorProps) {
  if (!receipt) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="mb-4 text-center">Where does this receipt go?</h3>
        
        <div className="bg-gray-100 border-2 border-gray-800 rounded p-4 mb-6">
          <p className="mb-1">{receipt.vendor}</p>
          <p className="text-sm text-gray-600">{receipt.description}</p>
          <p className="mt-2">${receipt.amount}</p>
          <p className="text-xs text-gray-500 mt-1">{receipt.date}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => onSelect(category)}
              variant="outline"
              className="h-auto py-4 hover:bg-blue-100 hover:border-blue-500"
            >
              {category}
            </Button>
          ))}
        </div>

        <Button
          onClick={onCancel}
          variant="ghost"
          className="w-full mt-4"
        >
          Cancel
        </Button>
      </motion.div>
    </motion.div>
  );
}
