import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, orderBy, query, addDoc, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase.js';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal.jsx';
import PaymentCard from '../components/PaymentCard.jsx';

const monthOptions = [
  'Yanvar',
  'Fevral',
  'Mart',
  'Aprel',
  'May',
  'Iyun',
  'Iyul',
  'Avgust',
  'Sentyabr',
  'Oktabr',
  'Noyabr',
  'Dekabr',
];

function getPaymentMonth(payment) {
  if (payment.month) return payment.month;
  const createdAt = payment.createdAt?.toDate?.() || (payment.createdAt ? new Date(payment.createdAt) : null);
  return createdAt ? monthOptions[createdAt.getMonth()] : 'Nomaʼlum';
}

function Payments() {
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [form, setForm] = useState({ studentId: '', amount: '', month: monthOptions[new Date().getMonth()] });

  useEffect(() => {
    const paymentsQuery = query(collection(db, 'payments'), orderBy('createdAt', 'desc'));
    const paymentsUnsub = onSnapshot(paymentsQuery, (snapshot) => {
      setPayments(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    const studentsQuery = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
    const studentsUnsub = onSnapshot(studentsQuery, (snapshot) => {
      setStudents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    return () => {
      paymentsUnsub();
      studentsUnsub();
    };
  }, []);

  const activeStudent = students.find((item) => item.id === form.studentId);

  const handleAdd = async (event) => {
    event.preventDefault();
    const amount = Number(form.amount || 0);

    if (!form.studentId || amount <= 0 || !form.month) {
      toast.error('Iltimos, o‘quvchini tanlang, oyni belgilang va to‘lovni kiriting');
      return;
    }

    try {
      const studentRef = doc(db, 'students', form.studentId);
      const newBalance = Number(activeStudent.balance || 0) - amount;
      await updateDoc(studentRef, { balance: newBalance });

      await addDoc(collection(db, 'payments'), {
        studentId: form.studentId,
        studentName: activeStudent.name,
        amount,
        month: form.month,
        createdAt: serverTimestamp(),
      });

      toast.success('To‘lov kiritildi');
      setForm({ studentId: '', amount: '', month: monthOptions[new Date().getMonth()] });
      setOpen(false);
    } catch (error) {
      toast.error('Xatolik yuz berdi');
      console.error(error);
    }
  };

  const monthFilters = useMemo(() => {
    const months = payments.reduce((acc, payment) => {
      const month = getPaymentMonth(payment);
      if (!acc.includes(month)) acc.push(month);
      return acc;
    }, []);
    return ['all', ...months];
  }, [payments]);

  const filteredPayments = useMemo(
    () => selectedMonth === 'all' ? payments : payments.filter((payment) => getPaymentMonth(payment) === selectedMonth),
    [payments, selectedMonth]
  );

  const groupedPayments = useMemo(() => {
    return filteredPayments.reduce((acc, payment) => {
      const month = getPaymentMonth(payment);
      acc[month] = acc[month] || [];
      acc[month].push(payment);
      return acc;
    }, {});
  }, [filteredPayments]);

  const totalPayments = useMemo(
    () => filteredPayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
    [filteredPayments]
  );

  return (
    <div className="mb-32 space-y-4">
      <div className="rounded-[2rem] bg-white px-5 py-5 shadow-soft">
        <p className="text-sm text-slate-500">Jami to‘lovlar</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">{totalPayments.toFixed(2)} so‘m</h2>
      </div>

      <div className="rounded-[2rem] bg-white px-5 py-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Oy bo‘yicha filtrlash</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">{selectedMonth === 'all' ? 'Barcha oylar' : selectedMonth}</h3>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {monthFilters.map((month) => (
            <button
              key={month}
              type="button"
              onClick={() => setSelectedMonth(month)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedMonth === month
                  ? 'bg-brand text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {month === 'all' ? 'Barchasi' : month}
            </button>
          ))}
        </div>
      </div>

      <section className="space-y-5">
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-28 rounded-[2rem] bg-slate-200/70 p-5 shadow-soft animate-pulse" />
          ))
        ) : filteredPayments.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-7 text-center shadow-soft">
            <p className="text-slate-500">Tanlangan oy uchun to‘lovlar topilmadi.</p>
          </div>
        ) : (
          Object.entries(groupedPayments).map(([month, group]) => (
            <div key={month} className="space-y-4">
              <div className="rounded-[2rem] bg-brand-light px-5 py-4 text-slate-700 shadow-soft">
                <p className="text-sm uppercase tracking-[0.18em]">{month}</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{group.length} ta to‘lov</p>
              </div>
              <div className="space-y-4">
                {group.map((payment) => (
                  <PaymentCard key={payment.id} payment={payment} />
                ))}
              </div>
            </div>
          ))
        )}
      </section>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-soft transition duration-200 hover:scale-[0.99] sm:right-8"
      >
        +
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Yangi to‘lov kiritish">
        <form className="space-y-4" onSubmit={handleAdd}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">O‘quvchi</span>
            <select
              value={form.studentId}
              onChange={(e) => setForm({ ...form, studentId: e.target.value })}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
            >
              <option value="">Tanlang</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name} — {student.balance?.toFixed(2)} so‘m
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Oy</span>
            <select
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
            >
              {monthOptions.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Summasi</span>
            <input
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              type="number"
              min="0"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
              placeholder="125000"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-3xl bg-brand px-4 py-3 text-sm font-semibold text-white transition duration-200 hover:scale-[0.99]"
          >
            Saqlash
          </button>
        </form>
      </Modal>
    </div>
  );
}

export default Payments;
