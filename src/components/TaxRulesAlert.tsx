import { motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';

export function TaxRulesAlert() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ 
        scale: [0, 1.2, 1],
        rotate: 0,
      }}
      transition={{ duration: 0.6, ease: 'backOut' }}
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
    >
      <motion.div
        animate={{ 
          rotate: [0, 5, -5, 5, -5, 0],
          scale: [1, 1.05, 1, 1.05, 1]
        }}
        transition={{ duration: 0.5, repeat: 3 }}
        className="bg-red-600 text-white rounded-lg p-12 max-w-2xl mx-4 shadow-2xl border-4 border-yellow-400"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <AlertCircle className="w-16 h-16" />
          <h2 className="text-6xl">NEW TAX RULES!</h2>
        </div>
        <p className="text-2xl text-center">Categories have changed!</p>
        <p className="text-xl text-center mt-2 text-yellow-200">Reorganize everything!</p>
      </motion.div>
    </motion.div>
  );
}
