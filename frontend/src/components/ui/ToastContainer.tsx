'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.tone === 'error'
              ? AlertCircle
              : toast.tone === 'info'
                ? Info
                : CheckCircle2;
          const borderClass =
            toast.tone === 'error'
              ? 'border-rose-200 bg-rose-50/95 text-rose-900'
              : toast.tone === 'info'
                ? 'border-sage-medium bg-white/95 text-ink'
                : 'border-forest-200 bg-white/95 text-ink';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-3.5 shadow-card backdrop-blur-md ${borderClass}`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 mt-0.5 ${
                  toast.tone === 'error'
                    ? 'text-rose-600'
                    : toast.tone === 'info'
                      ? 'text-leaf'
                      : 'text-forest'
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold leading-tight">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs text-ink-muted mt-0.5 truncate">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-ink-subtle hover:text-ink rounded-lg p-0.5 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
