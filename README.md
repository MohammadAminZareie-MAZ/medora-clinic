# MEDORA CLINIC — Demo Frontend

Modern klinik yönetimi ve online randevu platformu (portföy demosu). Gerçek klinik, doktor, hasta kaydı veya ödeme hizmeti **değildir**.

## Kurulum
```
npm install
cp .env.example .env
npm run dev      # geliştirme
npm run build    # production build
```

## Demo hesaplar (şifre: `MedoraDemo2026!`)
owner@medora.demo · manager@medora.demo · reception@medora.demo · doctor@medora.demo · hasta@medora.demo (hasta)

Bunlar yalnızca frontend demo hesaplarıdır; gerçek güvenlik sağlamaz.

## Mimari
- React 19 + Vite + Tailwind CSS 4, React Router, Zustand, Recharts, date-fns, Axios
- Veri: `src/data/seed.js` + `src/store/db.js` (localStorage). Backend (Flask + PostgreSQL) için `src/services/api/client.js` hazırdır (`VITE_USE_MOCK`, `VITE_API_URL`).
- Rol bazlı menü ve route koruması: `ACCESS` (src/store/db.js)

## Sınırlamalar
- Veriler tarayıcıda tutulur; sunucu yoktur. Doktor fotoğrafları yerine baş harf avatarları kullanılır.
- Bildirimler/e-postalar simülasyondur; ödeme yalnızca demo kayıttır.
- Formlar elle doğrulanır (React Hook Form/Zod, TanStack Query, Framer Motion kullanılmadı).
