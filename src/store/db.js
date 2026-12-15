import {create} from 'zustand';import seed from '../data/seed';import {overlap} from '../utils/slots';
const KEY='medora-demo-db-v1',UKEY='medora-demo-user';
const load=()=>{try{const s=localStorage.getItem(KEY);return s?{...seed(),...JSON.parse(s)}:seed()}catch{return seed()}};
const now=()=>new Date().toISOString();
export const DEMO_PASS='MedoraDemo2026!';
export const USERS=[{email:'owner@medora.demo',name:'Deniz Aydın',role:'Klinik Sahibi'},{email:'manager@medora.demo',name:'Kerem Yalçın',role:'Yönetici'},{email:'reception@medora.demo',name:'Melis Tan',role:'Resepsiyonist'},{email:'doctor@medora.demo',name:'Dr. Elif Yıldırım',role:'Doktor',doctorId:1},{email:'hasta@medora.demo',name:'Ali Veli',role:'Hasta'}];
export const ACCESS={'Klinik Sahibi':'*','Yönetici':['/panel','/panel/randevular','/panel/hastalar','/panel/doktorlar','/panel/uzmanliklar','/panel/hizmetler','/panel/takvim','/panel/subeler','/panel/personel','/panel/odemeler','/panel/finans','/panel/giderler','/panel/raporlar','/panel/yorumlar','/panel/bildirimler','/panel/ayarlar','/panel/profil','/panel/islem-gecmisi'],'Resepsiyonist':['/panel','/panel/randevular','/panel/hastalar','/panel/takvim','/panel/odemeler','/panel/bildirimler','/panel/profil'],'Doktor':['/panel','/panel/randevular','/panel/takvim','/panel/profil']};
export const can=(role,path)=>ACCESS[role]==='*'||(ACCESS[role]||[]).includes(path);
export const useDB=create((set,get)=>({
 ...load(),user:(()=>{try{return JSON.parse(localStorage.getItem(UKEY))}catch{return null}})(),toasts:[],
 toast:(msg,type='ok')=>{const id=Math.random();set(s=>({toasts:[...s.toasts,{id,msg,type}]}));setTimeout(()=>set(s=>({toasts:s.toasts.filter(t=>t.id!==id)})),3500)},
 log:text=>set(s=>({logs:[{id:Math.random(),text,at:now(),user:s.user?.name||'Ziyaretçi'},...s.logs].slice(0,100)})),
 notify:text=>set(s=>({notifications:[{id:Math.random(),text,at:now(),read:false},...s.notifications]})),
 login:(email,pass)=>{const s=get();const u=USERS.find(x=>x.email===email.trim().toLowerCase());
  if(u&&pass===DEMO_PASS){set({user:u});localStorage.setItem(UKEY,JSON.stringify(u));return u}
  const a=s.accounts.find(x=>x.email===email.trim().toLowerCase()&&x.h===btoa(pass));if(a){const v={email:a.email,name:a.name,role:'Hasta'};set({user:v});localStorage.setItem(UKEY,JSON.stringify(v));return v}return null},
 register:({name,email,pass})=>{const s=get();email=email.trim().toLowerCase();if(USERS.some(u=>u.email===email)||s.accounts.some(a=>a.email===email))return false;
  set({accounts:[...s.accounts,{email,name,h:btoa(pass)}]});return get().login(email,pass)},
 logout:()=>{localStorage.removeItem(UKEY);set({user:null})},
 updateUser:p=>{const u={...get().user,...p};set({user:u});localStorage.setItem(UKEY,JSON.stringify(u))},
 add:(col,item)=>{set(s=>({[col]:[...s[col],{...item,id:Date.now()+Math.floor(Math.random()*999)}]}));get().log(`${col} kaydı eklendi: ${item.name||item.category||''}`)},
 update:(col,id,p)=>{set(s=>({[col]:s[col].map(x=>x.id===id?{...x,...p}:x)}));get().log(`${col} kaydı güncellendi`)},
 remove:(col,id)=>{set(s=>({[col]:s[col].filter(x=>x.id!==id)}));get().log(`${col} kaydı silindi`)},
 book:a=>{const s=get();if(s.appointments.some(x=>x.doctorId==a.doctorId&&x.date===a.date&&x.status!=='İptal Edildi'&&overlap(x,a)))return null;
  const id=Date.now(),ap={...a,id,code:'MDR-'+String(id).slice(-6),status:'Beklemede',timeline:[{status:'Beklemede',at:now()}]};
  set({appointments:[...s.appointments,ap]});get().notify(`Yeni randevu oluşturuldu: ${ap.code}`);get().log(`Randevu oluşturuldu: ${ap.code}`);return ap},
 setStatus:(id,status)=>{const s=get(),ap=s.appointments.find(x=>x.id===id);if(!ap)return;
  set({appointments:s.appointments.map(x=>x.id===id?{...x,status,timeline:[...x.timeline,{status,at:now()}]}:x)});
  if(status==='Tamamlandı'&&!s.payments.some(p=>p.apptId===id)){const sv=s.services.find(v=>v.id===ap.serviceId);set(t=>({payments:[...t.payments,{id:Date.now(),apptId:id,method:'Nakit',amount:sv?.price||0,date:ap.date,status:'Ödendi'}]}))}
  get().notify(`Randevu durumu "${status}" oldu: ${ap.code}`);get().log(`Randevu ${ap.code} → ${status}`)},
 reschedule:(id,date,time)=>{const s=get(),ap=s.appointments.find(x=>x.id===id);
  if(s.appointments.some(x=>x.id!==id&&x.doctorId==ap.doctorId&&x.date===date&&x.status!=='İptal Edildi'&&overlap(x,{time,duration:ap.duration})))return false;
  set({appointments:s.appointments.map(x=>x.id===id?{...x,date,time,status:'Beklemede',timeline:[...x.timeline,{status:'Yeniden planlandı',at:now()}]}:x)});get().notify(`Randevu yeniden planlandı: ${ap.code}`);return true}
}));
const DK=Object.keys(seed());
useDB.subscribe(s=>{const o={};DK.forEach(k=>o[k]=s[k]);try{localStorage.setItem(KEY,JSON.stringify(o))}catch{}});
