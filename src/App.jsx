import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Students from './pages/Students.jsx';
import Groups from './pages/Groups.jsx';
import Payments from './pages/Payments.jsx';

const tabs = [
  { id: 'students', label: "O‘quvchilar" },
  { id: 'groups', label: 'Guruhlar' },
  { id: 'payments', label: 'To‘lovlar' },
];

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

function App() {
  const [activeTab, setActiveTab] = useState('students');

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#edf2ff] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col px-4 pb-24 pt-6 sm:px-6">
        <header className="mb-4 flex items-center justify-between rounded-[2rem] bg-white/80 px-5 py-4 shadow-soft backdrop-blur-xl">
          <div>
            <p className="text-sm text-slate-500">Saidraxim</p>
            <h1 className="mt-1 text-xl font-semibold text-slate-900">O'qituvchi yordamchisi</h1>
          </div>
          <div className="rounded-3xl bg-brand-light px-3 py-3 text-brand-dark shadow-soft">
            <div className="flex items-center gap-2">
              <motion.span
                className="inline-flex h-3.5 w-3.5 rounded-full bg-brand shadow-[0_0_16px_rgba(77,130,255,0.3)]"
                animate={{ y: [0, -4, 0], scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 0.3, ease: 'easeInOut' }}
              />
              
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25 }}
            className="flex-1"
          >
            {activeTab === 'students' && <Students />}
            {activeTab === 'groups' && <Groups />}
            {activeTab === 'payments' && <Payments />}
          </motion.div>
        </AnimatePresence>
      </div>

      <nav className="fixed bottom-4 left-1/2 z-20 w-[92vw] max-w-xl -translate-x-1/2 rounded-[2rem] bg-white/95 px-4 py-3 shadow-soft backdrop-blur-xl sm:w-[88vw]">
        <div className="grid grid-cols-3 gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-3xl px-3 py-3 text-center text-sm transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-brand text-white shadow-soft'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <Toaster position="top-center" toastOptions={{ duration: 2500 }} />
    </div>
  );
}

export default App;
