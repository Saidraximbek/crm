import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { collection, onSnapshot, orderBy, query, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase.js';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal.jsx';
import StudentCard from '../components/StudentCard.jsx';

function Students() {
  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', balance: '', groupId: '', groupName: '' });

  useEffect(() => {
    const q = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setStudents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'groups'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setGroups(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, []);

  const totalBalance = useMemo(
    () => students.reduce((sum, student) => sum + Number(student.balance || 0), 0),
    [students]
  );

  const handleAdd = async (event) => {
    event.preventDefault();
    const balance = Number(form.balance || 0);

    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Iltimos, barcha maydonlarni to‘ldiring');
      return;
    }

    try {
      await addDoc(collection(db, 'students'), {
        name: form.name.trim(),
        phone: form.phone.trim(),
        balance,
        groupId: form.groupId || '',
        groupName: form.groupName || '',
        createdAt: serverTimestamp(),
      });
      toast.success('O‘quvchi qo‘shildi');
      setForm({ name: '', phone: '', balance: '', groupId: '', groupName: '' });
      setOpen(false);
    } catch (error) {
      toast.error('Xatolik yuz berdi');
      console.error(error);
    }
  };

  return (
    <div className="mb-32">
      <div className="mb-5 rounded-[2rem] bg-white px-5 py-5 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Jami o‘quvchilar</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">{students.length}</h2>
          </div>
          <div className="rounded-3xl bg-brand-light px-4 py-3 text-right text-base font-semibold text-brand-dark">
            {totalBalance.toFixed(2)} so‘m
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <AnimatePresence>
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-28 rounded-[2rem] bg-slate-200/70 p-5 shadow-soft animate-pulse"
              />
            ))
          ) : students.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[2rem] bg-white p-7 text-center shadow-soft"
            >
              <p className="text-slate-500">Hozircha o‘quvchilar yo‘q. Tezda qo‘shing!</p>
            </motion.div>
          ) : (
            students.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))
          )}
        </AnimatePresence>
      </section>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-soft transition duration-200 hover:scale-95 sm:right-8"
      >
        +
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Yangi o‘quvchi qo‘shish">
        <form className="space-y-4" onSubmit={handleAdd}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Ism</span>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
              placeholder="Anvar Akbarov"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Telefon</span>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
              placeholder="+998 90 123 45 67"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Guruh</span>
            <select
              value={form.groupId}
              onChange={(e) => {
                const group = groups.find((item) => item.id === e.target.value) || {};
                setForm({
                  ...form,
                  groupId: group.id || '',
                  groupName: group.name || '',
                });
              }}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
            >
              <option value="">Guruh tanlamay</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Boshlang‘ich balans</span>
            <input
              value={form.balance}
              onChange={(e) => setForm({ ...form, balance: e.target.value })}
              type="number"
              min="0"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
              placeholder="250000"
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

export default Students;
