
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';

export default function Toasts() {
  const { toasts } = useStore();

  return (
    <div className="toast-stack">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            layout
            className={`toast-item text-bg-${t.type}`}
            initial={{
              opacity: 0,
              x: 80,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1
            }}
            exit={{
              opacity: 0,
              x: 80
            }}
          >
            {t.msg}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
