import {useState} from 'react';import {Plus} from 'lucide-react';import {useDB} from '../../store/db';import {PageHeader,Btn,Field,DataTable,Badge,Modal,Confirm} from '../../components/ui';import {slugify} from '../../utils/fmt';
export default function Resource({title,desc,col,fields,cols,filters=[],searchKeys=['name'],statusKey,slug,noAdd}){
 const rows=useDB(s=>s[col]);const add=useDB(s=>s.add),upd=useDB(s=>s.update),rem=useDB(s=>s.remove),toast=useDB(s=>s.toast);
 const [q,setQ]=useState('');const [fl,setFl]=useState({});const [form,setForm]=useState(null);const [err,setErr]=useState({});const [del,setDel]=useState(null);
 const list=rows.filter(r=>(!q||searchKeys.some(k=>String(r[k]??'').toLowerCase().includes(q.toLowerCase())))&&filters.every(f=>!fl[f.k]||String(r[f.k])===fl[f.k]));
 const open=r=>{setErr({});setForm(r?{...r}:Object.fromEntries(fields.map(f=>[f.k,f.def??''])))};
 const save=()=>{const e={};fields.forEach(f=>{const v=form[f.k];if(f.req&&!String(v??'').trim())e[f.k]=`${f.label} zorunludur.`;else if(f.type==='number'&&v!==''&&(isNaN(v)||Number(v)<0))e[f.k]='Geçerli bir sayı girin.';else if(f.type==='email'&&v&&!/^\S+@\S+\.\S+$/.test(v))e[f.k]='Geçerli bir e-posta girin.'});setErr(e);if(Object.keys(e).length)return;
  const it={...form};fields.forEach(f=>{if(f.type==='number'||f.num)it[f.k]=Number(it[f.k])});if(slug)it.slug=slugify(it.name);
  if(form.id){upd(col,form.id,it);toast('Kayıt güncellendi.')}else{add(col,it);toast('Kayıt eklendi.')}setForm(null)};
 const all=[...cols,{h:'İşlem',r:r=><div className="flex gap-1">
  <Btn v="ghost" className="!px-3 !py-1" onClick={()=>open(r)}>Düzenle</Btn>
  {statusKey&&<Btn v="ghost" className="!px-3 !py-1" onClick={()=>{upd(col,r.id,{[statusKey]:r[statusKey]==='Aktif'?'Pasif':'Aktif'});toast('Durum değiştirildi.')}}>{r[statusKey]==='Aktif'?'Pasife al':'Aktifleştir'}</Btn>}
  <Btn v="ghost" className="!px-3 !py-1 !text-danger" onClick={()=>setDel(r)}>Sil</Btn></div>}];
 return <><PageHeader title={title} desc={desc}>{!noAdd&&<Btn onClick={()=>open()}><Plus size={16}/>Ekle</Btn>}</PageHeader>
 <div className="mb-4 grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-3"><Field label="Ara" value={q} onChange={e=>setQ(e.target.value)}/>{filters.map(f=><Field key={f.k} label={f.label} as="select" options={f.options} value={fl[f.k]||''} onChange={e=>setFl({...fl,[f.k]:e.target.value})}/>)}</div>
 <DataTable rows={list} cols={all}/>
 <Modal open={!!form} onClose={()=>setForm(null)} title={form?.id?'Kaydı Düzenle':'Yeni Kayıt'}>{form&&<div className="space-y-3">{fields.map(f=><Field key={f.k} label={f.label} as={f.as||(f.options?'select':'input')} type={f.type==='number'?'number':f.type||'text'} options={f.options} error={err[f.k]} value={form[f.k]??''} onChange={e=>setForm({...form,[f.k]:e.target.value})}/>)}<div className="flex justify-end gap-2 pt-2"><Btn v="ghost" onClick={()=>setForm(null)}>Vazgeç</Btn><Btn onClick={save}>Kaydet</Btn></div></div>}</Modal>
 <Confirm open={!!del} onClose={()=>setDel(null)} onYes={()=>{rem(col,del.id);toast('Kayıt silindi.')}} text="Bu kaydı silmek istediğinize emin misiniz? Bu işlem geri alınamaz."/></>}
export const ST={k:'status',label:'Durum',options:['Aktif','Pasif'],def:'Aktif'};
export const SB=r=><Badge>{r.status}</Badge>;
