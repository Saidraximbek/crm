import { motion } from 'framer-motion';

const overlay = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

const container = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 },
};

function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null;

  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-end justify-center bg-slate-950/20 px-4 py-6 backdrop-blur-sm"
      variants={overlay}
      initial="hidden"
      animate="show"
      exit="hidden"
    >
      <motion.div
        className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-soft"
        variants={container}
        initial="hidden"
        animate="show"
        exit="hidden"
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-slate-200"
          >
            ×
          </button>
        </div>
        <div className="space-y-4">{children}</div>
        {footer && <div className="mt-6">{footer}</div>}
      </motion.div>
    </motion.div>
  );
}

export default Modal;
