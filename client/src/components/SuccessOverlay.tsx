import { motion, AnimatePresence } from "framer-motion";
import { Check, Shield } from "lucide-react";

interface SuccessOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  type?: 'citizen' | 'admin';
}

export function SuccessOverlay({ isOpen, onClose, title, message, type = 'citizen' }: SuccessOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0B1220]/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.8, bounce: 0.3 }}
            className="w-full max-w-lg bg-white/5 backdrop-blur-2xl border border-white/15 rounded-[2.5rem] p-12 text-center shadow-2xl relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#2EC4B6]/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10">
              <div className="mb-10 relative inline-block">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="w-24 h-24 rounded-full bg-[#2EC4B6]/10 border border-[#2EC4B6]/20 flex items-center justify-center relative z-10"
                >
                  {type === 'citizen' ? (
                    <Check className="w-12 h-12 text-[#2EC4B6]" />
                  ) : (
                    <Shield className="w-12 h-12 text-[#2EC4B6]" />
                  )}
                </motion.div>
                
                {/* Pulsing Glow */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-[#2EC4B6] rounded-full blur-2xl -z-10"
                />
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl font-black text-[#E5E7EB] mb-4 tracking-tight"
              >
                {title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-[#64748B] font-medium leading-relaxed mb-12"
              >
                {message}
              </motion.p>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                onClick={onClose}
                className="px-10 py-4 rounded-xl bg-[#2EC4B6] text-[#0B1220] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Confirm
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
