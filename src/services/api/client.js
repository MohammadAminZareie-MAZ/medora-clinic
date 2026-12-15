import axios from 'axios';
export const USE_MOCK=import.meta.env.VITE_USE_MOCK!=='false';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api'});
// Flask backend hazır olduğunda USE_MOCK=false yapıp zustand aksiyonlarını bu istemciyle değiştirin.
export const endpoints={doctors:'/doctors',services:'/services',appointments:'/appointments',patients:'/patients',payments:'/payments'};
