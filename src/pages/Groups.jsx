import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { collection, onSnapshot, orderBy, query, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase.js';
import { toast } from 'react-hot-toast';
import Modal from '../components/Modal.jsx';

function Groups() {
  const [groups, setGroups] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    const q = query(collection(db, 'groups'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      setGroups(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'students'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      setStudents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return unsub;
  }, []);

  const totalStudents = useMemo(() => students.length, [students]);

  const selectedStudentList = useMemo(() => {
    if (!selectedGroup) return students;
    return students.filter((student) => student.groupId === selectedGroup.id);
  }, [students, selectedGroup]);

  const handleDeleteStudent = async (studentId) => {
    try {
      await deleteDoc(doc(db, 'students', studentId));
      toast.success('O‘quvchi o‘chirildi');
    } catch (error) {
      toast.error('O‘chirishda xatolik');
      console.error(error);
    }
  };

  const handleAdd = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      toast.error('Guruh nomini kiriting');
      return;
    }

    try {
      await addDoc(collection(db, 'groups'), {
        name: form.name.trim(),
        description: form.description.trim(),
        createdAt: serverTimestamp(),
      });
      toast.success('Guruh qo‘shildi');
      setForm({ name: '', description: '' });
      setOpen(false);
    } catch (error) {
      toast.error('Xatolik yuz berdi');
      console.error(error);
    }
  };

  return (
    <div className="mb-32 space-y-4">
      <div className="grid gap-4 rounded-[2rem] bg-white px-5 py-5 shadow-soft sm:grid-cols-2">
        <div>
          <p className="text-sm text-slate-500">Jami o‘quvchilarim</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">{totalStudents}</h2>
        </div>
        <div>
          <p className="text-sm text-slate-500">Guruhlar soni</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">{groups.length}</h2>
        </div>
      </div>

      <div className="rounded-[2rem] bg-white px-5 py-5 shadow-soft">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroup(group)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedGroup?.id === group.id
                  ? 'bg-brand text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {group.name}
            </button>
          ))}
        </div>

        <div className="mb-4 rounded-[2rem] border border-slate-200 bg-brand-light px-5 py-4 text-slate-700 shadow-soft">
          <p className="text-sm uppercase tracking-[0.18em]">{selectedGroup ? 'Tanlangan guruh' : 'Jami o‘quvchilar'}</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">
            {selectedGroup ? `${selectedGroup.name} — ${selectedStudentList.length} o‘quvchi` : `${selectedStudentList.length} ta o‘quvchi`}
          </p>
        </div>

        {selectedStudentList.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-7 text-center shadow-soft">
            <p className="text-slate-500">{selectedGroup ? 'Bu guruhga hech kim qo‘shilmagan.' : 'Hozircha o‘quvchilar yo‘q.'}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {selectedStudentList.map((student) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft"
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{student.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{student.phone}</p>
                  {student.groupName && (
                    <p className="mt-2 text-sm text-brand-dark">{student.groupName}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteStudent(student.id)}
                  className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  O‘chirish
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <section className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-24 rounded-[2rem] bg-slate-200/70 p-5 shadow-soft animate-pulse" />
          ))
        ) : groups.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-7 text-center shadow-soft">
            <p className="text-slate-500">Hozircha guruhlar yo‘q. Birinchi guruhni qo‘shing.</p>
          </div>
        ) : (
          groups.map((group) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{group.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{group.description || 'Hech qanday tavsif yo‘q'}</p>
                </div>
                <div className="rounded-3xl bg-brand-light px-3 py-2 text-sm font-semibold text-brand-dark">Guruh</div>
              </div>
            </motion.div>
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

      <Modal open={open} onClose={() => setOpen(false)} title="Yangi guruh qo‘shish">
        <form className="space-y-4" onSubmit={handleAdd}>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Guruh nomi</span>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
              placeholder="Frontend guruhi"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Tavsif</span>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows="3"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
              placeholder="Guruh uchun qisqacha ma'lumot"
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

export default Groups;
