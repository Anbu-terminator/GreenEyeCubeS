import { motion, AnimatePresence } from "framer-motion";
import { CloudRain, X } from "lucide-react";

interface AlertBannerProps {
  show: boolean;
  onClose: () => void;
}

export function AlertBanner({ show, onClose }: AlertBannerProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="mb-6"
          data-testid="rain-alert-banner"
        >
          <div className="bg-agri-red bg-opacity-10 border border-agri-red rounded-lg p-4">
            <div className="flex items-center">
              <CloudRain className="text-agri-red text-xl mr-3 animate-bounce-gentle" />
              <div>
                <h3 className="font-semibold text-agri-red">Rain Alert Active</h3>
                <p className="text-sm text-gray-700 mt-1">
                  Heavy rainfall expected in the next 24 hours. Consider protective measures for your crops.
                </p>
              </div>
              <button 
                className="ml-auto text-agri-red hover:text-red-800 transition-colors"
                onClick={onClose}
                data-testid="button-close-alert"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
