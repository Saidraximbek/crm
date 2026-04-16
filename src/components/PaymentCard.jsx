import { motion } from 'framer-motion';

function PaymentCard({ payment }) {
  const paymentDate = payment.createdAt?.toDate?.() || (payment.createdAt ? new Date(payment.createdAt) : new Date());
  const monthLabel = payment.month || paymentDate.toLocaleDateString('uz-UZ', { month: 'long' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-sm text-slate-500">{payment.studentName}</p>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">{monthLabel}</h3>
          <p className="mt-2 text-sm text-slate-500">{paymentDate.toLocaleDateString('uz-UZ')}</p>
        </div>
        <div className="space-y-2 text-right">
          <div className="rounded-3xl bg-brand-light px-4 py-2 text-sm font-semibold text-brand-dark">
            -{payment.amount.toFixed(2)} so‘m
          </div>
          <div className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-500">
            {monthLabel}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default PaymentCard;
