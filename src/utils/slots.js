import {todayS} from './fmt';
export const toM=t=>{const [h,m]=t.split(':');return +h*60+ +m};
export const fromM=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
export const overlap=(a,b)=>toM(a.time)<toM(b.time)+b.duration&&toM(b.time)<toM(a.time)+a.duration;
export function getSlots(db,doctorId,date,duration,ignoreId){
 const d=db.doctors.find(x=>x.id==doctorId);const today=todayS();
 if(!d||!date||date<today||d.offDays.includes(date)||new Date(date+'T00:00').getDay()===0)return [];
 const busy=db.appointments.filter(a=>a.doctorId==doctorId&&a.date===date&&a.status!=='İptal Edildi'&&a.id!==ignoreId);
 const now=new Date(),nm=now.getHours()*60+now.getMinutes(),out=[];
 for(let t=toM(d.start);t+duration<=toM(d.end);t+=30){
  if(d.breakStart&&t<toM(d.breakEnd)&&t+duration>toM(d.breakStart))continue;
  if(date===today&&t<=nm)continue;
  out.push({time:fromM(t),free:!busy.some(a=>overlap({time:fromM(t),duration},a))});
 }
 return out;
}
