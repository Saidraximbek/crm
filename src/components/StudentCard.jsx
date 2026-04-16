import { motion } from 'framer-motion';

function StudentCard({ student }) {
  return (
    <motion.div
      layout
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-slate-400">O‘quvchi</p>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">{student.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{student.phone}</p>
          {student.groupName && (
            <p className="mt-2 text-sm text-brand-dark">{student.groupName}</p>
          )}
        </div>
        <div className="rounded-3xl bg-brand-light px-4 py-2 text-right text-sm font-semibold text-brand-dark">
          {student.balance?.toFixed(2)} so‘m
        </div>
      </div>
    </motion.div>
  );
}

export default StudentCard;
