# Teacher CRM

Mobile-first Teacher CRM built with React + Vite, Firebase Firestore, Tailwind CSS, Framer Motion, and React Hot Toast.

## Xaritalar
- `src/App.jsx` — asosiy navigatsiya va sahifa o‘tkazishlar
- `src/pages/Students.jsx` — o‘quvchilar ro‘yxati va qo‘shish
- `src/pages/Groups.jsx` — guruhlar ro‘yxati va qo‘shish
- `src/pages/Payments.jsx` — to‘lovlar ro‘yxati va qo‘shish
- `src/components` — modal, kartalar va animatsiyalar komponentlari
- `src/firebase.js` — Firestore konfiguratsiyasi

## Ishga tushirish
1. `npm install`
2. `.env` faylini `.env.example` bo‘yicha to‘ldiring
3. `npm run dev`

## Firebase sozlash
`src/firebase.js` faylida `import.meta.env.VITE_FIREBASE_*` qiymatlari ishlatiladi. `.env` faylni quyidagicha to‘ldiring:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## Qo‘shimcha
- Ishlab chiqarish qurilishi tasdiqlandi
- Animatsiyalar va mobilga mos UI dizayn kiritildi
- To‘lov qo‘shilganda o‘quvchining balansini avtomatik yangilaydi
