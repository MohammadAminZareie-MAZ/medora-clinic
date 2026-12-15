import {format,parseISO} from 'date-fns';import {tr} from 'date-fns/locale';
export const tl=n=>Number(n||0).toLocaleString('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0});
export const dt=d=>d?format(parseISO(d),'d MMMM yyyy, EEEE',{locale:tr}):'';
export const dts=iso=>format(new Date(iso),'d MMM HH:mm',{locale:tr});
export const todayS=()=>format(new Date(),'yyyy-MM-dd');
export const slugify=s=>s.toLowerCase().replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const STATUSES=['Beklemede','Onaylandı','Geldi','Tamamlandı','İptal Edildi','Gelmedi'];
export const csv=(name,rows)=>{if(!rows.length)return;const h=Object.keys(rows[0]);const body=[h,...rows.map(r=>h.map(k=>`"${String(r[k]).replace(/"/g,'""')}"`))].map(r=>r.join(';')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+body],{type:'text/csv;charset=utf-8'}));a.download=name;a.click()};
