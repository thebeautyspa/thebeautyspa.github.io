(function(){
"use strict";
/* ---------- iconos ---------- */
const I={
 venta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h3M8 17h6"/></svg>',
 agenda:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
 clientes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c1.9.7 3.1 2.5 3.5 5.4"/></svg>',
 catalogo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.5 3 2.5 6 0 9-2.5-3-2.5-6 0-9zM12 12c3-2.5 6-2.5 9 0-3 2.5-6 2.5-9 0zM12 12c-3-2.5-6-2.5-9 0 3 2.5 6 2.5 9 0zM12 12v9"/></svg>',
 equipo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11c-2-1-3-3-2-5.5S9 2 12 3s4.5 3.5 4 6M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/><circle cx="12" cy="8" r="0.5"/></svg>',
 reportes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 ajustes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg>',
 right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
};
const VIEWS=[["venta","Venta"],["agenda","Agenda"],["clientes","Clientes"],["catalogo","Catálogo"],["equipo","Equipo"],["reportes","Reportes"],["ajustes","Ajustes"]];
const METHODS={efectivo_crc:"Efectivo ₡",efectivo_usd:"Efectivo $",tarjeta:"Tarjeta",sinpe:"SINPE Móvil",transferencia:"Transferencia",giftcard:"Tarjeta de regalo",sena:"Seña (adelanto)"};
const STATUS={reservada:["Reservada","p-info"],confirmada:["Confirmada","p-acc"],llego:["En el spa","p-warn"],completada:["Completada","p-ok"],noshow:["No llegó","p-bad"],cancelada:["Cancelada","p-mute"]};
const KIND={service:"Servicio",product:"Producto",package:"Paquete",giftcard:"Tarjeta de regalo",sena:"Seña (adelanto)"};
const COLORS=["#B8326E","#3F7A62","#3B5F9E","#A86A12","#7A4FA0","#2E8A8A","#C0563A","#6B6B2E"];
const DEFAULT_SETTINGS={name:"The Beauty Spa",place:"Playa Guiones, Nosara, Guanacaste",phone:"",email:"",rate:510,taxMode:"included",taxPct:13,rooms:["Sala 1","Sala 2","Sala de parejas","Mani/Pedi"],depositPct:30,pointsPerUSD:1,pointsRedeem:100,pointsValue:5,open:"09:00",close:"18:00",slot:15,footer:"Gracias por visitarnos. Pura vida."};

/* ---------- estado ---------- */
const S={view:"venta",settings:{...DEFAULT_SETTINGS},services:[],staff:[],clients:[],appts:[],sales:[],waitlist:[],giftcards:[],
 cart:newCart(),posCat:"Todo",posQ:"",agDate:today(),cSel:null,cQ:"",catTab:"service",rep:"hoy",repFrom:today(),repTo:today(),live:false,loaded:{}};
function newCart(){return{items:[],clientId:null,discType:"%",discVal:0,tips:{},points:0,apptId:null,note:""}}
let downloads=null;S.canEdit=false;
const WRITE=new Set("addcart qty rmitem usepkg clearcart disctype tippct points pickclient cartclient cartnoclient checkout paym quickcash addpay rmpay finish voidask void openapptlist chargeappt newappt apstatus saveappt delappt newblock saveblock newwait savewait waitdel waitbook newclient editclient saveclient delclient sellclient bookclient newsvc editsvc savesvc delsvc newstaff editstaff swatch savestaff delstaff".split(" "));
function applyRO(root){if(S.canEdit||!root)return;root.querySelectorAll("[data-act]").forEach(el=>{if(!WRITE.has(el.dataset.act))return;if(el.classList.contains("slot")||el.tagName==="TR"||el.classList.contains("tile")){el.style.cursor="default";if(el.tagName==="BUTTON")el.disabled=true;return}el.hidden=true});
  root.querySelectorAll('#setform input,#setform select,#setform button,.m-b input,.m-b select,.m-b textarea,.cart input,.cart select').forEach(el=>el.disabled=true)}

/* ---------- utilidades ---------- */
function today(d){const x=d?new Date(d):new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")}
function addDays(s,n){const d=new Date(s+"T12:00:00");d.setDate(d.getDate()+n);return today(d)}
function uid(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function r2(n){return Math.round((+n||0)*100)/100}
function usd(n){const v=r2(n);return(v<0?"-$":"$")+Math.abs(v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function crc(n){return"₡"+Math.round((+n||0)*(+S.settings.rate||0)).toLocaleString("es-CR")}
function crcRaw(n){return"₡"+Math.round(+n||0).toLocaleString("es-CR")}
function initials(n){return String(n||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase()}
function fmtDate(s){if(!s)return"";const d=new Date(s.length<=10?s+"T12:00:00":s);return d.toLocaleDateString("es-CR",{weekday:"short",day:"numeric",month:"short"})}
function fmtDT(ts){const d=new Date(ts);return d.toLocaleDateString("es-CR",{day:"2-digit",month:"short"})+" "+d.toLocaleTimeString("es-CR",{hour:"2-digit",minute:"2-digit"})}
function tmin(t){const[a,b]=String(t||"0:0").split(":").map(Number);return a*60+(b||0)}
function mint(m){return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")}
function byId(col,id){return S[col].find(x=>x.id===id)}
function staffName(id){const s=byId("staff",id);return s?s.name:"Sin asignar"}
function staffColor(id){const s=byId("staff",id);return s?s.color:"#8A7A82"}
function toast(msg){const r=document.getElementById("toastRoot");r.innerHTML='<div class="toast" role="status">'+esc(msg)+'</div>';clearTimeout(toast.t);toast.t=setTimeout(()=>{r.innerHTML=""},2600)}
function ticketNo(ts){const d=new Date(ts);return"BB-"+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0")+"-"+String(d.getHours()).padStart(2,"0")+String(d.getMinutes()).padStart(2,"0")+String(d.getSeconds()).padStart(2,"0")}
function cats(){const s=new Set();S.services.filter(x=>x.active!==false).forEach(x=>s.add(x.cat||KIND[x.kind]));return["Todo",...s]}

/* ---------- capa de datos (Supabase: REST/RPC + tiempo real) ---------- */
/* Solo la clave PUBLICABLE. Los permisos reales los decide la base de datos (RLS + funciones con chequeo de recepción). */
const SB_URL="https://euhgwhtrwvdocribbcvz.supabase.co",SB_KEY="sb_publishable_7-kA_Dg6gcHMNlUf9w5IbA_QW5SsVk1",TENANT=1;
const EMPTY_BASE={rol:"lectura",config:{},servicios:[],recursos:[]};
let sb=null,chan=null,BASE=EMPTY_BASE,DOCS={},CITAS=[],lastDoc="",citasSig="",timers=[],started=false,rtOk=false,pollFail=0,seenCod=null,userEmail="",syncing=null,needFrom="";
const reColor=/^#[0-9a-fA-F]{3,8}$/,reTime=/^([01]\d|2[0-3]):[0-5]\d$/,reDate=/^\d{4}-\d{2}-\d{2}$/,reId=/^[A-Za-z0-9_-]{1,40}$/;
function errMsg(e){const m=String(e&&(e.message||e.error_description)||e||"");
  if(/SLOT_NO_DISPONIBLE/.test(m))return"Ese horario no está disponible. Revisa el horario ("+S.settings.open+" a "+S.settings.close+"), los 15 min de pausa entre citas, el máximo de 2 camillas a la vez y que la terapeuta esté libre.";
  if(/NO_AUTORIZADO|row-level security|permission denied/i.test(m))return"Tu usuario no tiene permiso para hacer este cambio.";
  if(/DATOS_INVALIDOS: telefono/.test(m))return"Revisa el teléfono: solo números, espacios, + ( ) y guiones (máximo 20).";
  if(/DATOS_INVALIDOS: nombre/.test(m))return"Revisa el nombre (entre 2 y 100 letras).";
  if(/DATOS_INVALIDOS: notas/.test(m))return"Las notas no pueden pasar de 500 letras.";
  if(/DATOS_INVALIDOS: horario/.test(m))return"Revisa el horario: la hora de abrir debe ser antes de la de cerrar.";
  if(/DATOS_INVALIDOS/.test(m))return"Revisa los datos ("+m.replace(/[\s\S]*DATOS_INVALIDOS:?\s*/,"").slice(0,30)+").";
  if(/NO_ENCONTRAD/.test(m))return"Ese registro ya no existe. La pantalla se actualizó.";
  if(/SERVICIO_INVALIDO/.test(m))return"Elige un servicio del catálogo.";
  if(/TERAPEUTA_INVALIDA/.test(m))return"Elige una terapeuta de la lista.";
  if(/Failed to fetch|NetworkError|Load failed|network/i.test(m))return"Sin conexión. No se guardó; inténtalo de nuevo.";
  return"No se pudo guardar. Inténtalo de nuevo."}
async function rpc(fn,args){const r=await sb.rpc(fn,args);if(r.error)throw r.error;return r.data}
function setDoc(col,id,data){(DOCS[col]=DOCS[col]||{})[id]=data}
async function putDoc(col,id,data){
  if(!reId.test(id))throw new Error("DATOS_INVALIDOS: id");
  const r=await sb.from("spa_pos_docs").upsert({tenant_id:TENANT,col,id,data},{onConflict:"tenant_id,col,id"});if(r.error)throw r.error;
  setDoc(col,id,data);rebuild();render()}
async function delDoc(col,id){
  const r=await sb.from("spa_pos_docs").delete().eq("tenant_id",TENANT).eq("col",col).eq("id",id);if(r.error)throw r.error;
  if(DOCS[col])delete DOCS[col][id];rebuild();render()}
function recId(staffId){return /^t\d+$/.test(String(staffId||""))?+String(staffId).slice(1):null}
async function putCita(id,a){
  const cur=byId("appts",id);const sv=byId("services",a.serviceId||(cur&&cur.svcId)||"");
  if(!sv||sv.extId==null)throw new Error("SERVICIO_INVALIDO");
  if(!reDate.test(a.date||"")||!reTime.test(a.time||""))throw new Error("DATOS_INVALIDOS: fecha y hora");
  await rpc("spa_pos_cita_guardar",{p_tenant:TENANT,p_codigo:cur&&cur.codigo?cur.codigo:null,p_servicio:sv.extId,p_fecha:a.date,p_hora:a.time,p_recurso:recId(a.staffId),
    p_nombre:a.clientName||"",p_telefono:a.phone||"",p_notas:a.note||"",p_estado:a.status||"reservada",p_cliente_id:a.clientId||null,p_sala:a.room||null,p_sena:+a.deposit||0});
  needFrom=[needFrom,a.date,cur&&cur.date].filter(Boolean).sort()[0]||"";await fresh(false)}
async function putServicio(id,d){
  const cur=byId("services",id);const extra={name:d.name,room:d.room||"",commission:d.commission==null||d.commission===""?null:+d.commission};if(d.deleted)extra.deleted=true;
  await rpc("spa_pos_servicio_guardar",{p_tenant:TENANT,p_id:cur&&cur.extId!=null?cur.extId:null,p_nombre:d.name,p_categoria:d.cat||"Servicios",p_descripcion:d.desc||"",p_dur:+d.dur||60,p_precio:+d.price||0,p_activo:d.active!==false,p_extra:extra});
  await fresh(true)}
async function putStaff(id,d){
  const cur=byId("staff",id);const extra={color:reColor.test(d.color||"")?d.color:COLORS[0],commission:+d.commission||0,retailCommission:+d.retailCommission||0,role:String(d.role||"Terapeuta").slice(0,60),phone:String(d.phone||"").slice(0,30)};if(d.deleted)extra.deleted=true;
  await rpc("spa_pos_recurso_guardar",{p_tenant:TENANT,p_id:cur&&cur.extId!=null?cur.extId:null,p_nombre:d.name,p_activo:d.active!==false,p_extra:extra});
  await fresh(true)}
async function put(col,id,data){
  const clean=JSON.parse(JSON.stringify(data));delete clean.id;
  if(col==="appts"&&clean.kind!=="bloqueo")return putCita(id,clean);
  if(col==="services"&&clean.kind==="service")return putServicio(id,clean);
  if(col==="staff")return putStaff(id,clean);
  await putDoc(col,id,clean)}
async function add(col,data){const id=uid();await put(col,id,data);return id}
async function patch(col,id,p){const cur=byId(col,id)||{};await put(col,id,{...cur,...p})}
async function del(col,id){
  const cur=byId(col,id);
  if(col==="appts"&&cur&&cur.kind!=="bloqueo"){await rpc("spa_pos_cita_eliminar",{p_tenant:TENANT,p_codigo:cur.codigo});needFrom=[needFrom,cur.date].filter(Boolean).sort()[0]||"";await fresh(false);return}
  if(col==="services"&&cur&&cur.kind==="service"){await putServicio(id,{...cur,active:false,deleted:true});return}
  if(col==="staff"&&cur){await putStaff(id,{...cur,active:false,deleted:true});return}
  await delDoc(col,id)}
async function saveSettings(p){
  const next={...S.settings,...p};const h=((BASE.config||{}).horario||{})["1"]||[];
  if(reTime.test(next.open||"")&&reTime.test(next.close||"")&&(next.open!==h[0]||next.close!==h[1])){
    if(next.open>=next.close)throw new Error("DATOS_INVALIDOS: horario");
    await rpc("spa_pos_horario_guardar",{p_tenant:TENANT,p_abre:next.open,p_cierra:next.close});await loadBase()}
  await putDoc("config","settings",next)}

/* Convierte lo que llega de la base en el estado que usan las pantallas. Todo valor que va a HTML sin escapar se valida aquí. */
function num(v,d){const n=+v;return isFinite(n)?n:d}
function rebuild(){
  const o=c=>DOCS[c]||{};const cfg=BASE.config||{};
  const st={...DEFAULT_SETTINGS,...(o("config").settings||{})};
  ["rate","taxPct","slot","depositPct","pointsPerUSD","pointsRedeem","pointsValue"].forEach(k=>st[k]=num(st[k],DEFAULT_SETTINGS[k]));
  if(![15,30].includes(st.slot))st.slot=15;if(!Array.isArray(st.rooms))st.rooms=[];st.rooms=st.rooms.map(String);
  if(!["included","add","none"].includes(st.taxMode))st.taxMode=DEFAULT_SETTINGS.taxMode;
  const h=(cfg.horario||{})["1"];if(h&&reTime.test(h[0]||"")&&reTime.test(h[1]||"")){st.open=h[0];st.close=h[1]}
  if(!reTime.test(st.open||""))st.open=DEFAULT_SETTINGS.open;if(!reTime.test(st.close||""))st.close=DEFAULT_SETTINGS.close;
  S.settings=st;
  const list=c=>Object.entries(o(c)).filter(([id])=>reId.test(id)).map(([id,d])=>({...d,id}));
  S.clients=list("clients").map(c=>({...c,name:String(c.name||"Cliente"),points:num(c.points,0),packages:Array.isArray(c.packages)?c.packages.filter(p=>p&&typeof p==="object").map(p=>({...p,total:num(p.total,0),left:num(p.left,0)})):[]})).sort((a,b)=>a.name.localeCompare(b.name));
  S.sales=list("sales").map(s=>({...s,ts:num(s.ts,0)})).sort((a,b)=>b.ts-a.ts);
  S.waitlist=list("waitlist").map(w=>({...w,name:String(w.name||"")})).sort((a,b)=>num(a.ts,0)-num(b.ts,0));
  S.giftcards=list("giftcards");
  const sx=o("services"),dup={};(BASE.servicios||[]).forEach(s=>dup[s.nombre]=(dup[s.nombre]||0)+1);
  const svc=(BASE.servicios||[]).filter(s=>!(sx["s"+s.id]||{}).deleted).map(s=>{const x=sx["s"+s.id]||{};
    return{id:"s"+s.id,extId:s.id,kind:"service",name:String(x.name||(s.nombre+(dup[s.nombre]>1?" · "+s.duracion_min+" min":""))),cat:s.categoria||"",desc:s.descripcion||"",
      dur:num(s.duracion_min,60),price:num(s.precio_usd,0),active:s.activo!==false,buffer:num(cfg.buffer_min,15),pair:num(s.terapeutas,1)>1,room:String(x.room||""),commission:x.commission==null?null:num(x.commission,null)}});
  const otros=Object.entries(sx).filter(([id,d])=>reId.test(id)&&!/^s\d+$/.test(id)&&d&&d.kind&&d.kind!=="service"&&KIND[d.kind]).map(([id,d])=>({...d,id,name:String(d.name||""),price:num(d.price,0),cost:num(d.cost,0),stock:num(d.stock,0),lowStock:num(d.lowStock,3),sessions:num(d.sessions,1)}));
  S.services=[...svc,...otros];
  const tx=o("staff");
  S.staff=(BASE.recursos||[]).filter(r=>!(tx["t"+r.id]||{}).deleted).map((r,i)=>{const x=tx["t"+r.id]||{};
    return{id:"t"+r.id,extId:r.id,name:String(r.nombre||""),active:r.activo!==false,color:reColor.test(x.color||"")?x.color:COLORS[i%COLORS.length],commission:num(x.commission,40),retailCommission:num(x.retailCommission,10),role:String(x.role||"Terapeuta"),phone:String(x.phone||"")}});
  const byName={},byPhone={};S.clients.forEach(c=>{byName[c.name.trim().toLowerCase()]=c.id;const p=String(c.phone||"").replace(/\D/g,"");if(p.length>=7)byPhone[p]=c.id});
  const seen={};
  const citas=CITAS.filter(r=>reDate.test(r.fecha||"")&&reTime.test(r.hora||"")&&/^[A-Z0-9]{4,12}$/.test(r.codigo||"")).map(r=>{
    const n=seen[r.codigo]=(seen[r.codigo]||0)+1,main=n===1;
    const status=r.estado==="cancelada"?(r.estado_pos==="noshow"?"noshow":"cancelada"):r.estado==="completada"?"completada":(["reservada","confirmada","llego"].includes(r.estado_pos)?r.estado_pos:"confirmada");
    const sv=svc.find(x=>x.extId===r.servicio_id);const ph=String(r.telefono||"").replace(/\D/g,"");
    const cid=reId.test(r.cliente_id||"")?r.cliente_id:(byPhone[ph]||byName[String(r.nombre||"").trim().toLowerCase()]||"");
    return{id:main?r.codigo:r.codigo+"-"+n,codigo:r.codigo,main,kind:"cita",date:r.fecha,time:r.hora,dur:num(r.dur,60),buffer:num(r.pausa,0),
      serviceId:main?"s"+r.servicio_id:"",svcId:"s"+r.servicio_id,serviceName:sv?sv.name:"Servicio",staffId:"t"+r.recurso_id,status,
      clientId:cid,clientName:String(r.nombre||"Cliente"),phone:String(r.telefono||""),email:String(r.email||""),note:String(r.notas||""),room:String(r.sala||""),
      deposit:main?num(r.sena,0):0,origen:String(r.origen||""),createdAt:num(r.creado,0)}});
  const bloqueos=Object.entries(o("appts")).filter(([id,d])=>reId.test(id)&&d&&d.kind==="bloqueo"&&reDate.test(d.date||"")&&reTime.test(d.time||"")).map(([id,d])=>({...d,id,dur:num(d.dur,60),buffer:0,status:"reservada",staffId:String(d.staffId||""),note:String(d.note||"")}));
  S.appts=[...citas,...bloqueos];
  if(S.cart&&S.cart.apptId&&!byId("appts",S.cart.apptId))S.cart.apptId=null;
}

/* ---------- sincronización ---------- */
async function loadBase(){const b=await rpc("spa_pos_base",{p_tenant:TENANT});BASE=b&&typeof b==="object"?b:EMPTY_BASE;S.canEdit=BASE.rol==="admin"}

/* ---------- alarma sonora de reservas nuevas ---------- */
const ALARM={ctx:null,on:(function(){try{return localStorage.getItem("spa-alarma")!=="off"}catch(e){return true}})(),timer:null,stopT:null,title:document.title,blink:null,
  unlocked(){return!!this.ctx&&this.ctx.state==="running"},
  unlock(){try{if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C()}
    if(this.ctx.state!=="running")this.ctx.resume().then(()=>this.ui()).catch(()=>{});
    const b=this.ctx.createBuffer(1,1,22050),n=this.ctx.createBufferSource();n.buffer=b;n.connect(this.ctx.destination);n.start(0)}catch(e){}this.ui()},
  tone(f,t0,d,v){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=f;
    g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
    o.connect(g);g.connect(c.destination);o.start(t0);o.stop(t0+d+0.05)},
  chime(){if(!this.unlocked())return;const t=this.ctx.currentTime;
    [[880,0],[1175,0.28],[1480,0.56],[880,1.0],[1175,1.28],[1480,1.56]].forEach(x=>this.tone(x[0],t+x[1],0.55,0.9));
    try{if(navigator.vibrate)navigator.vibrate([300,150,300,150,300])}catch(e){}},
  ring(msg){if(!this.on)return;this.show(msg);this.chime();clearInterval(this.timer);this.timer=setInterval(()=>this.chime(),4000);
    clearTimeout(this.stopT);this.stopT=setTimeout(()=>this.silence(),180000);
    clearInterval(this.blink);let k=0;this.blink=setInterval(()=>{document.title=(k++%2?this.title:"🔔 NUEVA RESERVA")},900)},
  silence(){clearInterval(this.timer);clearTimeout(this.stopT);clearInterval(this.blink);this.timer=null;document.title=this.title;
    const el=document.getElementById("alarmBar");if(el)el.remove()},
  show(msg){let el=document.getElementById("alarmBar");if(!el){el=document.createElement("div");el.id="alarmBar";el.setAttribute("role","alert");
      el.innerHTML='<span id="alarmTxt"></span><button type="button" id="alarmOk">Silenciar</button>';document.body.appendChild(el);
      document.getElementById("alarmOk").addEventListener("click",()=>ALARM.silence())}
    document.getElementById("alarmTxt").textContent="🔔 "+msg+(this.unlocked()?"":" · toca la pantalla para activar el sonido")},
  toggle(){this.on=!this.on;try{localStorage.setItem("spa-alarma",this.on?"on":"off")}catch(e){}if(this.on){this.unlock();this.chime()}else this.silence();this.ui()},
  test(){this.unlock();setTimeout(()=>{this.on=true;this.ring("Prueba de alarma")},60)},
  ui(){const bs=document.querySelectorAll(".alarmBtn");const b={set textContent(v){bs.forEach(x=>x.textContent=v)},set className(v){bs.forEach(x=>{x.classList.toggle("warn",/warn/.test(v))})}};if(!bs.length)return;
    b.textContent=!this.on?"🔕 Alarma apagada":this.unlocked()?"🔔 Alarma activa":"🔔 Toca para activar sonido";
    b.className=(this.on&&!this.unlocked()?"warn":"")}};
["pointerdown","touchend","keydown","click"].forEach(ev=>document.addEventListener(ev,()=>{if(!ALARM.unlocked())ALARM.unlock()},{passive:true}));
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".alarmBtn");if(b)ALARM.toggle();const t=e.target.closest&&e.target.closest(".alarmTest");if(t)ALARM.test()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)ALARM.unlock()});
window.ALARM=ALARM;setInterval(()=>ALARM.ui(),3000);

/* ---------- aviso push (suena con la pantalla bloqueada) ---------- */
const PUSH={ok(){return"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window},
  b64(v){const p="=".repeat((4-v.length%4)%4),r=(v+p).replace(/-/g,"+").replace(/_/g,"/"),a=atob(r),o=new Uint8Array(a.length);for(let i=0;i<a.length;i++)o[i]=a.charCodeAt(i);return o},
  async sub(){const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();
    if(!s){const k=await rpc("spa_push_clave",{p_tenant:TENANT});s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:this.b64(k)})}
    const j=s.toJSON();await rpc("spa_push_guardar",{p_tenant:TENANT,p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});return s},
  async enable(){if(!this.ok()){toast("Para el aviso con pantalla bloqueada agrega la app a la pantalla de inicio (Compartir > Agregar a inicio) y ábrela desde ahí.");return}
    try{const p=await Notification.requestPermission();if(p!=="granted"){toast("Permiso de notificaciones denegado. Actívalo en Ajustes del iPad > Notificaciones > The Beauty Spa.");this.ui();return}
      await this.sub();toast("Aviso activado: sonará aunque el iPad esté bloqueado");}catch(e){toast("No se pudo activar el aviso: "+(e&&e.message||e))}this.ui()},
  async sync(){try{if(this.ok()&&Notification.permission==="granted")await this.sub()}catch(e){console.warn("push",e&&e.message)}this.ui()},
  ui(){const ps=document.querySelectorAll(".pushBtn");if(!ps.length)return;const b={set textContent(v){ps.forEach(x=>x.textContent=v)}};
    b.textContent=!this.ok()?"📲 Aviso bloqueado: agrega a inicio":Notification.permission==="granted"?"📲 Aviso con pantalla bloqueada: activo":"📲 Activar aviso con pantalla bloqueada"}};
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".pushBtn"))PUSH.enable()});
async function syncCitas(full){
  const t=today();let desde=full?addDays(t,-400):addDays(t,-1);if(!full&&needFrom&&needFrom<desde)desde=needFrom<addDays(t,-400)?addDays(t,-400):needFrom;needFrom="";
  const rows=await rpc("spa_pos_citas_listar",{p_tenant:TENANT,p_desde:desde,p_hasta:addDays(t,365)})||[];
  const next=(full?[]:CITAS.filter(r=>r.fecha<desde)).concat(rows);
  if(seenCod){const nu=rows.filter(r=>!seenCod.has(r.codigo)&&r.origen!=="mostrador"&&r.estado==="confirmada");if(nu.length){const m="Nueva reserva: "+nu[0].nombre+" · "+fmtDate(nu[0].fecha)+" "+nu[0].hora+(nu.length>1?" (+"+(nu.length-1)+")":"");toast(m);ALARM.ring(m)}}
  seenCod=new Set(next.map(r=>r.codigo));
  const sig=JSON.stringify(next);if(sig===citasSig)return false;citasSig=sig;CITAS=next;return true}
async function syncDocs(full){
  const sel="col,id,data,actualizado";let rows=[];
  if(full||!lastDoc){
    for(let from=0;;from+=1000){const r=await sb.from("spa_pos_docs").select(sel).eq("tenant_id",TENANT).neq("col","sales").order("col").order("id").range(from,from+999);if(r.error)throw r.error;rows=rows.concat(r.data);if(r.data.length<1000)break}
    const s=await sb.from("spa_pos_docs").select(sel).eq("tenant_id",TENANT).eq("col","sales").order("data->ts",{ascending:false}).limit(1000);if(s.error)throw s.error;
    rows=rows.concat(s.data);
    const sig=JSON.stringify(rows);const same=sig===syncDocs.sig;syncDocs.sig=sig;
    DOCS={};rows.forEach(r=>{setDoc(r.col,r.id,r.data);if(!lastDoc||Date.parse(r.actualizado)>Date.parse(lastDoc))lastDoc=r.actualizado});
    return!same}
  const r=await sb.from("spa_pos_docs").select(sel).eq("tenant_id",TENANT).gte("actualizado",lastDoc).order("actualizado").limit(1000);if(r.error)throw r.error;
  let ch=false;r.data.forEach(x=>{if(Date.parse(x.actualizado)>Date.parse(lastDoc))lastDoc=x.actualizado;const prev=DOCS[x.col]&&DOCS[x.col][x.id];if(JSON.stringify(prev)!==JSON.stringify(x.data)){setDoc(x.col,x.id,x.data);ch=true}});
  return ch}
function sync(full){
  if(syncing)return syncing;
  syncing=(async()=>{try{
    if(!started)return;
    if(full)await loadBase();
    const a=await syncCitas(full),b=await syncDocs(full);
    pollFail=0;if(full||a||b){rebuild();softRender()}
  }catch(e){pollFail++;console.warn("sync",e&&e.message);if(/NO_AUTORIZADO|JWT|401/i.test(String(e&&e.message)))checkSession()}
  finally{syncing=null;netState()}})();
  return syncing}
async function fresh(full){if(syncing){try{await syncing}catch(e){}}return sync(full)}
function softRender(){const ae=document.activeElement;if(S.view==="ajustes"&&ae&&ae.closest&&ae.closest("#setform"))return;render()}
function bump(){clearTimeout(bump.t);bump.t=setTimeout(()=>fresh(false),250)}
function startRT(){
  if(chan){try{sb.removeChannel(chan)}catch(e){}chan=null}
  chan=sb.channel("spa-pos-"+TENANT)
    .on("postgres_changes",{event:"*",schema:"public",table:"spa_reservas"},bump)
    .on("postgres_changes",{event:"*",schema:"public",table:"spa_pos_citas"},bump)
    .on("postgres_changes",{event:"*",schema:"public",table:"spa_pos_docs"},p=>{
      if(p.eventType==="DELETE"){const d=p.old||{};if(d.tenant_id===TENANT&&DOCS[d.col]&&d.id in DOCS[d.col]){delete DOCS[d.col][d.id];rebuild();softRender()}return}
      const n=p.new||{};if(n.col==="services"||n.col==="staff"){clearTimeout(startRT.t);startRT.t=setTimeout(()=>fresh(true),400)}else bump()})
    .subscribe(st=>{const was=rtOk;rtOk=st==="SUBSCRIBED";netState();if(rtOk&&!was)fresh(true)});
}
function setSync(ok,msg){S.live=ok;const el=document.getElementById("syncState");if(el)el.innerHTML='<span class="dot'+(ok?"":" off")+'"></span>'+esc(msg)}
function netState(){
  const el=document.getElementById("netBanner");clearTimeout(netState.t);
  if(!started){if(el)el.hidden=true;return}
  const off=navigator.onLine===false||pollFail>0,ok=!off&&rtOk;
  if(ok){if(el)el.hidden=true;setSync(true,S.canEdit?"Administradora · guardado en la nube":"Modo consulta · solo lectura");return}
  setSync(false,off?"Sin conexión":"Reconectando…");
  netState.t=setTimeout(()=>{if(!el||!started)return;const off2=navigator.onLine===false||pollFail>0;if(!off2&&rtOk){el.hidden=true;return}
    el.textContent=off2?"Sin conexión. Lo que ves puede no estar al día; reintentando…":"Tiempo real en pausa: la agenda se actualiza sola cada 20 segundos. Reconectando…";el.hidden=false},4000)}

/* ---------- acceso de recepción ---------- */
function gate(mode,msg){
  const g=document.getElementById("gate"),f=document.getElementById("loginForm"),l=document.getElementById("gateLoad"),m=document.getElementById("lg_msg");
  if(mode==="off"){g.hidden=true;document.body.classList.remove("gated");return}
  document.body.classList.add("gated");g.hidden=false;f.hidden=mode!=="login";l.hidden=mode!=="load";
  if(mode==="load")l.textContent=msg||"Cargando…";else{m.textContent=msg||"";m.hidden=!msg}}
function stop(){
  started=false;timers.forEach(clearInterval);timers=[];clearTimeout(bump.t);clearTimeout(startRT.t);clearTimeout(start.t);
  if(chan){try{sb.removeChannel(chan)}catch(e){}chan=null}
  rtOk=false;pollFail=0;BASE=EMPTY_BASE;DOCS={};CITAS=[];lastDoc="";citasSig="";syncDocs.sig="";seenCod=null;userEmail="";S.canEdit=false;S.cart=newCart();S.cSel=null;
  rebuild();closeModal();render();netState()}
async function start(session){
  clearTimeout(start.t);userEmail=String(session&&session.user&&session.user.email||"");gate("load","Cargando la agenda…");
  try{await loadBase()}catch(e){
    if(/NO_AUTORIZADO/.test(String(e&&e.message))){try{await sb.auth.signOut()}catch(x){}gate("login","Este correo no está autorizado para la recepción de The Beauty Spa.");return}
    if(/JWT|401|invalid.*token/i.test(String(e&&e.message))){try{await sb.auth.signOut()}catch(x){}gate("login","La sesión venció. Entra de nuevo.");return}
    gate("load","Sin conexión. Reintentando…");start.t=setTimeout(()=>start(session),5000);return}
  started=true;lastDoc="";citasSig="";syncDocs.sig="";seenCod=null;
  await sync(true);gate("off");render();startRT();PUSH.sync();
  timers=[setInterval(()=>{if(!document.hidden)fresh(false)},20000),setInterval(()=>{if(!document.hidden)fresh(true)},300000)];
}
async function checkSession(){try{const r=await sb.auth.getSession();if(!r.data.session&&started){stop();gate("login","La sesión venció. Entra de nuevo.")}}catch(e){}}
function boot(){
  if(!window.supabase||!window.supabase.createClient){gate("load","No se pudo cargar la app. Revisa el internet y vuelve a abrirla.");return}
  sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:"thebeautyspa-pos"},realtime:{params:{eventsPerSecond:5}}});
  sb.auth.onAuthStateChange(ev=>{if(ev==="SIGNED_OUT")setTimeout(()=>{if(started){stop();gate("login","")}},0)});
  sb.auth.getSession().then(r=>{const s=r&&r.data&&r.data.session;if(s)start(s);else gate("login","")}).catch(()=>gate("login",""));
  document.addEventListener("submit",async e=>{
    if(e.target.id!=="loginForm")return;e.preventDefault();
    const em=val("lg_e").toLowerCase(),pe=document.getElementById("lg_p"),pw=pe.value,btn=document.getElementById("lg_btn");if(!em||!pw)return;
    btn.disabled=true;gate("login","");
    try{const r=await sb.auth.signInWithPassword({email:em,password:pw});if(r.error)throw r.error;pe.value="";await start(r.data.session)}
    catch(err){const m=String(err&&err.message||"");gate("login",/invalid/i.test(m)?"Correo o clave incorrectos.":/rate|many|429/i.test(m)?"Demasiados intentos. Espera un momento e inténtalo de nuevo.":"No se pudo iniciar sesión. Revisa el internet.")}
    finally{btn.disabled=false}});
  window.addEventListener("online",()=>{netState();if(started)fresh(true)});
  window.addEventListener("offline",netState);
  document.addEventListener("visibilitychange",()=>{if(document.hidden||!started)return;if(!rtOk)startRT();fresh(true)});
  window.addEventListener("unhandledrejection",e=>{if(!started)return;e.preventDefault();console.warn(e.reason&&e.reason.message||e.reason);toast(errMsg(e.reason))});
}
downloads={save:async({filename,data})=>{
  const name=String(filename||"archivo.txt").replace(/[^\w.\-]+/g,"_"),type=/\.csv$/i.test(name)?"text/csv":"text/plain";
  try{const f=new File([data],name,{type});if(navigator.canShare&&navigator.canShare({files:[f]})&&/iPad|iPhone|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1){await navigator.share({files:[f]});return}}
  catch(e){if(e&&e.name==="AbortError")return}
  const u=URL.createObjectURL(new Blob([data],{type:type+";charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}};


/* ---------- navegación ---------- */
function renderNav(){
  const html=VIEWS.map(([k,l])=>'<button data-act="nav" data-v="'+k+'"'+(S.view===k?' aria-current="page"':"")+'>'+I[k]+'<span>'+l+'</span></button>').join("");
  document.getElementById("nav").innerHTML=html;
  document.getElementById("mnav").innerHTML=VIEWS.map(([k,l])=>'<button data-act="nav" data-v="'+k+'"'+(S.view===k?' aria-current="page"':"")+'>'+I[k]+'<span>'+l+'</span></button>').join("");
  document.getElementById("fxState").textContent="Tipo de cambio: ₡"+S.settings.rate+" por $1";
}
function render(){
  const ae=document.activeElement;const fid=ae&&ae.id;const sel=fid&&ae.selectionStart!=null?[ae.selectionStart,ae.selectionEnd]:null;
  renderNav();
  const m=document.getElementById("main");
  const fn={venta:vVenta,agenda:vAgenda,clientes:vClientes,catalogo:vCatalogo,equipo:vEquipo,reportes:vReportes,ajustes:vAjustes}[S.view];
  m.innerHTML=(S.canEdit?"":'<div class="banner" style="background:var(--blue-soft);color:var(--blue)">Modo consulta: puedes ver la agenda, clientes, ventas y reportes. Solo las administradoras pueden cobrar o hacer cambios.</div>')+fn();
  applyRO(m);
  if(fid){const el=document.getElementById(fid);if(el){el.focus();if(sel&&el.setSelectionRange)try{el.setSelectionRange(sel[0],sel[1])}catch(e){}}}
  if(S.view==="agenda")scrollAgenda();
}

/* ---------- carrito ---------- */
function cartCalc(c){
  c=c||S.cart;const st=S.settings;
  const sub=r2(c.items.reduce((a,i)=>a+(i.pkgUse?0:i.price*i.qty),0));
  const disc=r2(c.discType==="%"?sub*(+c.discVal||0)/100:Math.min(sub,+c.discVal||0));
  const pts=r2((+c.points||0)/(+st.pointsRedeem||100)*(+st.pointsValue||0));
  const base=Math.max(0,r2(sub-disc-pts));
  const pct=(+st.taxPct||0)/100;let tax=0,net=base,total=base;
  if(st.taxMode==="add"){tax=r2(base*pct);total=r2(base+tax)}
  else if(st.taxMode==="included"){net=r2(base/(1+pct));tax=r2(base-net)}
  const tip=r2(Object.values(c.tips||{}).reduce((a,v)=>a+(+v||0),0));
  return{sub,disc,pts,base,net,tax,tip,total:r2(total+tip),beforeTip:r2(total)};
}
const HOME_FEE=35,HOME_TAG="[DOMICILIO]";
function isHomeCat(s){return!!s&&s.kind==="service"&&/^(masajes?|faciales?)$/i.test(String(s.cat||"").trim())}
function homeFee(s){return isHomeCat(s)?HOME_FEE:0}
function apptHome(a){return String((a&&a.note)||"").startsWith(HOME_TAG)}
function stripHome(n){return String(n||"").replace(HOME_TAG,"").replace(/^\s+/,"")}
function addToCart(sid){
  const s=byId("services",sid);if(!s)return;
  if(s.kind==="product"&&(+s.stock||0)<=0){toast("Sin existencias de "+s.name);return}
  const ex=S.cart.items.find(i=>i.sid===sid&&!i.pkgUse&&s.kind!=="service");
  const hf=S.posHome?homeFee(s):0;
  if(ex)ex.qty++;else S.cart.items.push({key:uid(),sid,kind:s.kind,name:s.name+(hf?" · Domicilio":""),price:(+s.price||0)+hf,qty:1,staffId:s.kind==="service"?(S.staff.find(x=>x.active!==false)||{}).id||"":"",cat:s.cat||"",commission:s.commission});
  render();
}
function cartClient(){return S.cart.clientId?byId("clients",S.cart.clientId):null}

/* ---------- VISTA: Venta ---------- */
function vVenta(){
  const q=S.posQ.toLowerCase();
  const list=S.services.filter(s=>s.active!==false&&(S.posCat==="Todo"||(s.cat||KIND[s.kind])===S.posCat)&&(!q||s.name.toLowerCase().includes(q)));
  const c=cartCalc();const cl=cartClient();
  const tiles=list.length?list.map(s=>{
    const low=s.kind==="product"&&(+s.stock||0)<=(+s.lowStock||3);
    const meta=s.kind==="service"?(s.dur||60)+" min":s.kind==="product"?(low?'<span class="pill '+((+s.stock||0)<=0?"p-bad":"p-warn")+'">'+(+s.stock||0)+' en bodega</span>':(+s.stock||0)+" en bodega"):s.kind==="package"?(s.sessions||1)+" sesiones":"Monto libre";
    const col=s.kind==="service"?"var(--accent)":s.kind==="product"?"var(--sage)":s.kind==="package"?"var(--blue)":"var(--amber)";
    return'<button class="tile" data-act="addcart" data-id="'+s.id+'"><i class="stripe" style="background:'+col+'"></i><span class="t-name">'+esc(s.name)+'</span><span class="t-meta">'+meta+'</span><span class="t-price"><b>'+usd((+s.price||0)+(S.posHome?homeFee(s):0))+'</b><span>'+crc((+s.price||0)+(S.posHome?homeFee(s):0))+'</span></span></button>';
  }).join(""):'<div class="empty card" style="grid-column:1/-1"><b>'+(S.services.length?"Nada coincide con la búsqueda":"Tu catálogo está vacío")+'</b>'+(S.services.length?"Prueba con otra palabra o categoría.":"Agrega servicios y productos en Catálogo.")+'</div>';
  const pk=cl&&(cl.packages||[]).filter(p=>p.left>0);
  const items=S.cart.items.length?S.cart.items.map(i=>{
    const canPkg=pk&&i.kind==="service"&&pk.find(p=>p.serviceId===i.sid);
    return'<div class="ci"><div class="n">'+esc(i.name)+(i.pkgUse?' <span class="pill p-info">Paquete</span>':"")+'</div><div class="p">'+(i.pkgUse?usd(0):usd(i.price*i.qty))+'</div><div class="ctl">'
    +(i.kind!=="service"&&i.kind!=="giftcard"?'<span class="qty"><button data-act="qty" data-k="'+i.key+'" data-d="-1" aria-label="Menos">−</button><span>'+i.qty+'</span><button data-act="qty" data-k="'+i.key+'" data-d="1" aria-label="Más">+</button></span>':"")
    +(i.kind==="service"?'<select data-chg="itemstaff" data-k="'+i.key+'" aria-label="Terapeuta">'+'<option value="">Sin terapeuta</option>'+S.staff.filter(x=>x.active!==false).map(s=>'<option value="'+s.id+'"'+(s.id===i.staffId?" selected":"")+'>'+esc(s.name)+'</option>').join("")+'</select>':"")
    +(i.kind==="giftcard"?'<input data-chg="gcamt" data-k="'+i.key+'" id="gc_'+i.key+'" type="number" min="1" step="1" value="'+i.price+'" style="width:100px" aria-label="Monto en dólares">':"")
    +(canPkg&&!i.pkgUse?'<button class="btn ghost small" data-act="usepkg" data-k="'+i.key+'">Usar paquete</button>':"")
    +'<span class="grow"></span><button class="btn ghost small" data-act="rmitem" data-k="'+i.key+'" aria-label="Quitar">'+I.x+'</button></div></div>'}).join("")
    :'<div class="empty"><b>Venta nueva</b>Toca un servicio o producto para empezar.</div>';
  const tipStaff=[...new Set(S.cart.items.filter(i=>i.kind==="service"&&i.staffId).map(i=>i.staffId))];
  const ptsAvail=cl?(+cl.points||0):0;
  return'<div class="top"><div><h1>Punto de <em>venta</em></h1><div class="sub">'+new Date().toLocaleDateString("es-CR",{weekday:"long",day:"numeric",month:"long"})+' · '+S.sales.filter(s=>s.status!=="anulada"&&today(s.ts)===today()).length+' ventas hoy</div></div>'
  +'<div class="row"><button class="btn" data-act="openapptlist">Cobrar una cita</button></div></div>'
  +'<div class="pos"><section>'
  +'<div class="row"><div class="grow" style="position:relative"><input id="posq" data-chg="posq" placeholder="Buscar servicio o producto" value="'+esc(S.posQ)+'" aria-label="Buscar"></div></div>'
  +'<div class="chips" style="margin-top:10px">'+cats().map(c=>'<button class="chip" data-act="poscat" data-c="'+esc(c)+'" aria-pressed="'+(S.posCat===c)+'">'+esc(c)+'</button>').join("")+'<button class="chip" data-act="poshome" aria-pressed="'+(!!S.posHome)+'" style="margin-left:auto">Domicilio +'+usd(HOME_FEE)+'</button></div>'
  +'<div class="tiles">'+tiles+'</div></section>'
  +'<aside class="card cart"><div class="cart-h"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Venta actual</h2>'+(S.cart.items.length?'<button class="btn ghost small" data-act="clearcart">Vaciar</button>':"")+'</div>'
  +(S.cart.apptId?'<div class="small muted" style="margin-top:4px">Cobro de cita · '+esc((byId("appts",S.cart.apptId)||{}).time||"")+'</div>':"")
  +'<div style="margin-top:10px">'+(cl?'<div class="clientbox"><span class="avatar">'+esc(initials(cl.name))+'</span><div class="grow"><b>'+esc(cl.name)+'</b><div class="small muted">'+ptsAvail+' puntos'+(pk&&pk.length?' · '+pk.length+' paquete(s) activo(s)':"")+'</div>'+(cl.allergies?'<div class="small" style="color:var(--red)">Alergias: '+esc(cl.allergies)+'</div>':"")+'</div><button class="btn ghost small" data-act="pickclient">Cambiar</button></div>':'<button class="btn" style="width:100%;justify-content:center" data-act="pickclient">'+I.plus+'Agregar cliente</button>')+'</div></div>'
  +'<div class="cart-items">'+items+'</div>'
  +(S.cart.items.length?'<div style="padding:0 16px;display:flex;flex-direction:column;gap:8px">'
    +'<div class="row"><label class="f grow">Descuento<input id="discv" data-chg="disc" type="number" min="0" step="1" value="'+(S.cart.discVal||"")+'" placeholder="0"></label><div class="chips" style="align-self:flex-end"><button class="chip" data-act="disctype" data-t="%" aria-pressed="'+(S.cart.discType==="%")+'">%</button><button class="chip" data-act="disctype" data-t="$" aria-pressed="'+(S.cart.discType==="$")+'">$</button></div></div>'
    +(tipStaff.length?'<div><h3 style="margin:4px 0 6px">Propina</h3>'+tipStaff.map(id=>'<div class="row" style="margin-bottom:6px"><span class="grow">'+esc(staffName(id))+'</span><div class="chips">'+[10,15,20].map(p=>'<button class="chip" data-act="tippct" data-s="'+id+'" data-p="'+p+'">'+p+'%</button>').join("")+'</div><input id="tip_'+id+'" data-chg="tip" data-s="'+id+'" type="number" min="0" step="1" style="width:76px" value="'+(S.cart.tips[id]||"")+'" placeholder="$0" aria-label="Propina en dólares"></div>').join("")+'</div>':"")
    +(cl&&ptsAvail>=(+S.settings.pointsRedeem||100)?'<div class="row"><span class="grow small">Canjear puntos ('+S.settings.pointsRedeem+' pts = '+usd(S.settings.pointsValue)+')</span><button class="btn small" data-act="points">'+(S.cart.points?"Quitar":"Canjear "+(Math.floor(ptsAvail/S.settings.pointsRedeem)*S.settings.pointsRedeem)+" pts")+'</button></div>':"")
    +'<input id="cnote" data-chg="cnote" placeholder="Nota para el ticket (opcional)" value="'+esc(S.cart.note)+'"></div>':"")
  +'<div class="totals"><div class="tl"><span>Subtotal</span><span class="num">'+usd(c.sub)+'</span></div>'
  +(c.disc?'<div class="tl"><span>Descuento</span><span class="num">−'+usd(c.disc)+'</span></div>':"")
  +(c.pts?'<div class="tl"><span>Puntos canjeados</span><span class="num">−'+usd(c.pts)+'</span></div>':"")
  +(S.settings.taxMode!=="none"?'<div class="tl muted small"><span>IVA '+S.settings.taxPct+'%'+(S.settings.taxMode==="included"?" (incluido)":"")+'</span><span class="num">'+usd(c.tax)+'</span></div>':"")
  +(c.tip?'<div class="tl"><span>Propinas</span><span class="num">'+usd(c.tip)+'</span></div>':"")
  +'<div class="tl grand"><span>Total</span><span class="num">'+usd(c.total)+'<span class="crc">'+crc(c.total)+'</span></span></div>'
  +'<button class="btn primary big" style="margin-top:8px" data-act="checkout"'+(S.cart.items.length?"":" disabled")+'>Cobrar '+usd(c.total)+'</button></div></aside></div>';
}

/* ---------- VISTA: Agenda ---------- */
function dayAppts(d){return S.appts.filter(a=>a.date===d)}
function vAgenda(){
  const st=S.settings,open=tmin(st.open||"08:00"),close=tmin(st.close||"20:00"),slot=+st.slot||30;
  const staff=S.staff.filter(x=>x.active!==false);const ids=staff.map(s=>s.id);
  const allCols=[...staff.map(s=>({id:s.id,name:s.name,color:s.color})),{id:"",name:"Sin asignar",color:"#8A7A82"}];
  const cols=S.agStaff?allCols.filter(c=>c.id===S.agStaff):allCols;
  const ap=dayAppts(S.agDate).map(a=>ids.includes(a.staffId)?a:{...a,staffId:""});
  const slots=[];for(let m=open;m<close;m+=slot)slots.push(m);
  const H=28*(60/slot);
  let grid='<div class="cal-grid" style="grid-template-columns:56px repeat('+cols.length+',minmax(150px,1fr))">';
  grid+='<div class="cal-head" style="left:0;position:sticky;z-index:4"></div>'+cols.map(c=>'<div class="cal-head"><span class="sw" style="background:'+c.color+'"></span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(c.name)+'</span><span class="pill p-mute" style="margin-left:auto">'+ap.filter(a=>(a.staffId||"")===c.id&&a.kind!=="bloqueo"&&!["cancelada","noshow"].includes(a.status)).length+'</span></div>').join("");
  grid+='<div class="cal-time">'+slots.map(m=>'<div style="height:28px;line-height:1;padding-top:2px">'+(m%60===0?mint(m):"")+'</div>').join("")+'</div>';
  cols.forEach(c=>{
    grid+='<div class="cal-col">'+slots.map(m=>'<div class="slot '+((m+slot)%60===0?"hour":"half")+'" data-act="newappt" data-t="'+mint(m)+'" data-s="'+c.id+'" title="Nueva cita '+mint(m)+'"></div>').join("");
    ap.filter(a=>(a.staffId||"")===c.id).forEach(a=>{
      const top=(tmin(a.time)-open)/60*H;const dur=+a.dur||60;const buf=+a.buffer||0;const h=Math.max(22,(dur+buf)/60*H-2);
      if(a.kind==="bloqueo"){grid+='<div class="appt block" style="top:'+top+'px;height:'+h+'px" data-act="openappt" data-id="'+a.id+'"><b>'+esc(a.note||"Bloqueado")+'</b><span>'+a.time+' · '+dur+' min</span></div>';return}
      const col=c.color;const stt=STATUS[a.status||"reservada"];
      grid+='<div class="appt st-'+(a.status||"reservada")+'" style="top:'+top+'px;height:'+h+'px;background:color-mix(in srgb,'+col+' 14%,var(--surface));border-color:color-mix(in srgb,'+col+' 45%,transparent)" data-act="openappt" data-id="'+a.id+'">'
      +'<b>'+esc(a.clientName||"Cliente")+'</b><span>'+a.time+' · '+esc(a.serviceName||"")+(apptHome(a)?' · Domicilio':"")+'</span>'+(h>58?'<span><span class="pill '+stt[1]+'">'+stt[0]+'</span>'+(a.room?' '+esc(a.room):"")+(a.deposit?' · seña '+usd(a.deposit):"")+'</span>':"")
      +(buf?'<i class="buf" style="height:'+(buf/60*H)+'px" title="Limpieza '+buf+' min"></i>':"")+'</div>';
    });
    if(S.agDate===today()){const nm=new Date().getHours()*60+new Date().getMinutes();if(nm>=open&&nm<=close)grid+='<div class="nowline" style="top:'+((nm-open)/60*H)+'px"></div>'}
    grid+='</div>';
  });
  grid+='</div>';
  const live=ap.filter(a=>a.kind!=="bloqueo"&&a.main!==false);
  const conf=live.filter(a=>["confirmada","llego","completada"].includes(a.status)).length;
  const exp=live.filter(a=>!["cancelada","noshow"].includes(a.status)).reduce((s,a)=>{const sv=byId("services",a.serviceId)||{};return s+(+sv.price||0)+(apptHome(a)?homeFee(sv):0)},0);
  return'<div class="top"><div><h1><em>Agenda</em> del día</h1><div class="sub">'+new Date(S.agDate+"T12:00:00").toLocaleDateString("es-CR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+'</div></div>'
  +'<div class="row"><button class="btn" data-act="agday" data-d="-1" aria-label="Día anterior">'+I.left+'</button><input type="date" id="agdate" data-chg="agdate" value="'+S.agDate+'" style="width:auto"><button class="btn" data-act="agday" data-d="1" aria-label="Día siguiente">'+I.right+'</button><button class="btn" data-act="agtoday">Hoy</button><button class="btn" data-act="newblock">Bloquear horario</button><button class="btn primary" data-act="newappt" data-t="" data-s="">'+I.plus+'Nueva cita</button></div></div>'
  +'<div class="row" style="margin-bottom:12px"><div class="chips grow"><button class="chip" data-act="agstaff" data-s="" aria-pressed="'+(!S.agStaff)+'">Todas ('+staff.length+')</button>'+staff.map(s=>'<button class="chip" data-act="agstaff" data-s="'+s.id+'" aria-pressed="'+(S.agStaff===s.id)+'"><span class="dot" style="background:'+s.color+'"></span>'+esc(s.name)+'</button>').join("")+'</div><button class="btn" data-act="newstaff">'+I.plus+'Terapeuta</button><button class="btn ghost" data-act="nav" data-v="equipo">Editar o eliminar terapeutas</button></div>'
  +'<div class="kpis" style="margin-bottom:14px"><div class="kpi"><small>Citas</small><b>'+live.length+'</b><span>'+conf+' confirmadas</span></div><div class="kpi"><small>Ingreso esperado</small><b>'+usd(exp)+'</b><span>'+crc(exp)+'</span></div><div class="kpi"><small>Señas recibidas</small><b>'+usd(live.reduce((s,a)=>s+(+a.deposit||0),0))+'</b><span>adelantos del día</span></div><div class="kpi"><small>No llegaron</small><b>'+live.filter(a=>a.status==="noshow").length+'</b><span>'+live.filter(a=>a.status==="cancelada").length+' canceladas</span></div></div>'
  +'<div class="agenda-wrap"><div class="cal" id="cal" style="max-height:72vh">'+grid+'</div>'
  +'<aside class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Lista de espera</h2><button class="btn small" data-act="newwait">'+I.plus+'Agregar</button></div><p class="small muted" style="margin:4px 0 8px">Clientes que quieren un espacio si alguien cancela.</p><div class="list">'
  +(S.waitlist.length?S.waitlist.map(w=>'<div class="li"><span class="avatar">'+esc(initials(w.name))+'</span><div class="grow"><b>'+esc(w.name)+'</b><div class="small muted">'+esc(w.service||"Cualquier servicio")+(w.pref?' · '+esc(w.pref):"")+'</div>'+(w.phone?'<div class="small num">'+esc(w.phone)+'</div>':"")+'</div><div class="row" style="gap:4px"><button class="btn small" data-act="waitbook" data-id="'+w.id+'">Agendar</button><button class="btn ghost small" data-act="waitdel" data-id="'+w.id+'" aria-label="Quitar">'+I.x+'</button></div></div>').join(""):'<div class="empty small">Nadie en espera.</div>')
  +'</div></aside></div>';
}
function scrollAgenda(){const c=document.getElementById("cal");if(!c||c.dataset.done)return;c.dataset.done="1";const st=S.settings;const open=tmin(st.open||"08:00");const H=28*(60/(+st.slot||30));const nm=new Date().getHours()*60;c.scrollTop=Math.max(0,(nm-open-60)/60*H)}

/* ---------- VISTA: Clientes ---------- */
function clientStats(id){
  const ss=S.sales.filter(s=>s.clientId===id&&s.status!=="anulada");
  const spent=ss.reduce((a,s)=>a+(+s.total||0)-(+s.tip||0),0);
  const last=ss[0]?ss[0].ts:null;
  const svc={};ss.forEach(s=>(s.items||[]).forEach(i=>{if(i.kind==="service")svc[i.name]=(svc[i.name]||0)+1}));
  const fav=Object.entries(svc).sort((a,b)=>b[1]-a[1])[0];
  const next=S.appts.filter(a=>a.clientId===id&&a.date>=today()&&!["cancelada","noshow","completada"].includes(a.status)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const noshow=S.appts.filter(a=>a.clientId===id&&a.status==="noshow").length;
  return{ss,spent,last,fav:fav?fav[0]:"",next,noshow,visits:ss.length};
}
function vClientes(){
  const q=S.cQ.toLowerCase();
  const list=S.clients.filter(c=>!q||(c.name+" "+(c.phone||"")+" "+(c.email||"")).toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name));
  const c=S.cSel?byId("clients",S.cSel):null;
  let det='<div class="card empty"><b>Elige un cliente</b>Aquí verás su historial, preferencias, ficha de salud, paquetes y puntos.</div>';
  if(c){const st=clientStats(c.id);const pr=c.prefs||{};const it=c.intake||{};
    const bday=c.birthday&&c.birthday.slice(5)===today().slice(5);
    det='<div class="card"><div class="row" style="align-items:flex-start"><span class="avatar" style="width:52px;height:52px;font-size:18px">'+esc(initials(c.name))+'</span><div class="grow"><h2 style="margin:0">'+esc(c.name)+(bday?' <span class="pill p-acc">Cumple hoy</span>':"")+(st.noshow>=2?' <span class="pill p-bad">'+st.noshow+' ausencias</span>':"")+'</h2><div class="small muted">Cliente desde '+(c.createdAt?fmtDate(today(c.createdAt)):"—")+(c.source?' · '+esc(c.source):"")+'</div></div><div class="row"><button class="btn" data-act="editclient" data-id="'+c.id+'">Editar</button><button class="btn" data-act="bookclient" data-id="'+c.id+'">Agendar</button><button class="btn primary" data-act="sellclient" data-id="'+c.id+'">Nueva venta</button></div></div>'
    +'<div class="kpis" style="margin-top:14px"><div class="kpi"><small>Visitas</small><b>'+st.visits+'</b><span>'+(st.last?"Última: "+fmtDate(today(st.last)):"Sin visitas")+'</span></div><div class="kpi"><small>Total gastado</small><b>'+usd(st.spent)+'</b><span>'+crc(st.spent)+'</span></div><div class="kpi"><small>Puntos</small><b>'+(+c.points||0)+'</b><span>'+usd(Math.floor((+c.points||0)/S.settings.pointsRedeem)*S.settings.pointsValue)+' para canjear</span></div><div class="kpi"><small>Favorito</small><b style="font-family:var(--f-body);font-size:15px;font-weight:600">'+esc(st.fav||"—")+'</b><span>servicio más pedido</span></div></div>'
    +'<div class="sections"><div><h3>Contacto</h3><dl class="dl"><dt>Teléfono</dt><dd class="num">'+esc(c.phone||"—")+'</dd><dt>Correo</dt><dd>'+esc(c.email||"—")+'</dd><dt>Cumpleaños</dt><dd>'+(c.birthday?fmtDate(c.birthday):"—")+'</dd><dt>Idioma</dt><dd>'+esc(c.lang||"—")+'</dd></dl>'
    +'<h3 style="margin-top:16px">Preferencias</h3><dl class="dl"><dt>Presión</dt><dd>'+esc(pr.pressure||"—")+'</dd><dt>Aroma</dt><dd>'+esc(pr.aroma||"—")+'</dd><dt>Música</dt><dd>'+esc(pr.music||"—")+'</dd><dt>Temperatura</dt><dd>'+esc(pr.temp||"—")+'</dd><dt>Terapeuta</dt><dd>'+esc(pr.staffId?staffName(pr.staffId):"—")+'</dd></dl>'
    +(c.notes?'<h3 style="margin-top:16px">Notas</h3><p style="margin:0">'+esc(c.notes)+'</p>':"")+'</div>'
    +'<div><h3>Ficha de salud</h3><dl class="dl"><dt>Alergias</dt><dd'+(c.allergies?' style="color:var(--red);font-weight:600"':"")+'>'+esc(c.allergies||"Ninguna registrada")+'</dd><dt>Condiciones</dt><dd>'+esc(it.conditions||"—")+'</dd><dt>Embarazo</dt><dd>'+esc(it.pregnant||"—")+'</dd><dt>Lesiones</dt><dd>'+esc(it.injuries||"—")+'</dd><dt>Medicamentos</dt><dd>'+esc(it.meds||"—")+'</dd><dt>Ficha firmada</dt><dd>'+(it.signed?'<span class="pill p-ok">Sí · '+esc(it.signed)+'</span>':'<span class="pill p-warn">Pendiente</span>')+'</dd></dl>'
    +'<h3 style="margin-top:16px">Paquetes</h3>'+((c.packages||[]).length?(c.packages||[]).map(p=>'<div class="li"><div class="grow"><b>'+esc(p.name)+'</b><div class="small muted">Comprado '+fmtDate(today(p.ts))+'</div></div><span class="pill '+(p.left>0?"p-ok":"p-mute")+'">'+p.left+' de '+p.total+' restantes</span></div>').join(""):'<p class="small muted" style="margin:0">Sin paquetes.</p>')
    +(st.next.length?'<h3 style="margin-top:16px">Próximas citas</h3>'+st.next.map(a=>'<div class="li"><div class="grow"><b>'+fmtDate(a.date)+' · '+a.time+'</b><div class="small muted">'+esc(a.serviceName)+' con '+esc(staffName(a.staffId))+'</div></div><span class="pill '+STATUS[a.status||"reservada"][1]+'">'+STATUS[a.status||"reservada"][0]+'</span></div>').join(""):"")+'</div></div>'
    +'<h3 style="margin-top:18px">Historial de compras</h3>'+(st.ss.length?'<div class="tw"><table><thead><tr><th>Fecha</th><th>Detalle</th><th>Terapeuta</th><th class="r">Total</th></tr></thead><tbody>'+st.ss.slice(0,30).map(s=>'<tr><td class="num small">'+fmtDT(s.ts)+'</td><td>'+esc((s.items||[]).map(i=>i.name+(i.qty>1?" ×"+i.qty:"")).join(", "))+'</td><td class="small">'+esc([...new Set((s.items||[]).filter(i=>i.staffId).map(i=>staffName(i.staffId)))].join(", ")||"—")+'</td><td class="r num">'+usd(s.total)+'</td></tr>').join("")+'</tbody></table></div>':'<p class="small muted">Todavía no ha comprado.</p>')+'</div>';}
  return'<div class="top"><div><h1><em>Clientes</em></h1><div class="sub">'+S.clients.length+' clientes registrados</div></div><button class="btn primary" data-act="newclient">'+I.plus+'Nuevo cliente</button></div>'
  +'<div class="split"><div class="card" style="padding:10px"><input id="cq" data-chg="cq" placeholder="Buscar por nombre, teléfono o correo" value="'+esc(S.cQ)+'" aria-label="Buscar cliente"><div class="clist">'
  +(list.length?list.map(x=>'<button class="cli" data-act="selclient" data-id="'+x.id+'" aria-current="'+(x.id===S.cSel)+'"><span class="avatar">'+esc(initials(x.name))+'</span><span class="grow" style="min-width:0"><b style="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(x.name)+'</b><span class="small muted num">'+esc(x.phone||x.email||"")+'</span></span>'+(x.allergies?'<span class="pill p-bad" title="Alergias">!</span>':"")+'</button>').join(""):'<div class="empty small">'+(S.clients.length?"Sin resultados.":"Aún no hay clientes. Se agregan aquí o al cobrar.")+'</div>')
  +'</div></div><div style="min-width:0">'+det+'</div></div>';
}

/* ---------- VISTA: Catálogo ---------- */
function vCatalogo(){
  const t=S.catTab;const list=S.services.filter(s=>s.kind===t).sort((a,b)=>(a.cat||"").localeCompare(b.cat||"")||a.name.localeCompare(b.name));
  const tabs=Object.entries(KIND).map(([k,l])=>'<button role="tab" aria-selected="'+(t===k)+'" data-act="cattab" data-t="'+k+'">'+l+'s <span class="muted">'+S.services.filter(s=>s.kind===k).length+'</span></button>').join("");
  let head,rows;
  if(t==="service"){head='<th>Servicio</th><th>Categoría</th><th class="r">Duración</th><th class="r">Limpieza</th><th class="r">Precio</th><th class="r">Colones</th><th>Estado</th>';
    rows=list.map(s=>'<tr data-act="editsvc" data-id="'+s.id+'" style="cursor:pointer"><td><b>'+esc(s.name)+'</b>'+(s.desc?'<div class="small muted">'+esc(s.desc)+'</div>':"")+'</td><td>'+esc(s.cat||"")+'</td><td class="r num">'+(s.dur||60)+' min</td><td class="r num">'+(s.buffer||0)+' min</td><td class="r num">'+usd(s.price)+'</td><td class="r num muted">'+crc(s.price)+'</td><td>'+(s.active===false?'<span class="pill p-mute">Oculto</span>':'<span class="pill p-ok">Activo</span>')+'</td></tr>').join("")}
  else if(t==="product"){head='<th>Producto</th><th>Categoría</th><th class="r">Costo</th><th class="r">Precio</th><th class="r">Margen</th><th class="r">Existencias</th>';
    rows=list.map(s=>{const st=+s.stock||0;const low=st<=(+s.lowStock||3);const mg=s.price?Math.round((1-(+s.cost||0)/s.price)*100):0;return'<tr data-act="editsvc" data-id="'+s.id+'" style="cursor:pointer"><td><b>'+esc(s.name)+'</b>'+(s.sku?'<div class="small muted num">'+esc(s.sku)+'</div>':"")+'</td><td>'+esc(s.cat||"")+'</td><td class="r num">'+usd(s.cost||0)+'</td><td class="r num">'+usd(s.price)+'</td><td class="r num">'+mg+'%</td><td class="r"><span class="pill '+(st<=0?"p-bad":low?"p-warn":"p-ok")+' num">'+st+'</span></td></tr>'}).join("")}
  else if(t==="package"){head='<th>Paquete</th><th>Servicio incluido</th><th class="r">Sesiones</th><th class="r">Precio</th><th class="r">Ahorro</th>';
    rows=list.map(s=>{const sv=byId("services",s.serviceId);const reg=sv?sv.price*(s.sessions||1):0;return'<tr data-act="editsvc" data-id="'+s.id+'" style="cursor:pointer"><td><b>'+esc(s.name)+'</b></td><td>'+esc(sv?sv.name:"—")+'</td><td class="r num">'+(s.sessions||1)+'</td><td class="r num">'+usd(s.price)+'</td><td class="r num">'+(reg>s.price?usd(reg-s.price):"—")+'</td></tr>'}).join("")}
  else{head='<th>Código</th><th>Comprador</th><th>Para</th><th class="r">Inicial</th><th class="r">Saldo</th><th>Fecha</th>';
    rows=S.giftcards.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).map(g=>'<tr><td class="num"><b>'+esc(g.code)+'</b></td><td>'+esc(g.buyer||"—")+'</td><td>'+esc(g.recipient||"—")+'</td><td class="r num">'+usd(g.initial)+'</td><td class="r"><span class="pill '+(g.balance>0?"p-ok":"p-mute")+' num">'+usd(g.balance)+'</span></td><td class="small num">'+(g.ts?fmtDate(today(g.ts)):"")+'</td></tr>').join("");}
  const gcInfo=t==="giftcard"?'<p class="small muted" style="margin:0 0 10px">Las tarjetas de regalo se venden desde Venta con el producto “Tarjeta de regalo”. Aquí ves cada código y su saldo.</p>':"";
  const empty=(t==="giftcard"?S.giftcards.length:list.length)?"":'<div class="empty"><b>Nada por aquí todavía</b>'+(t==="giftcard"?"Cuando vendas una tarjeta de regalo aparecerá su código.":"Agrega el primero con el botón de arriba.")+'</div>';
  return'<div class="top"><div><h1><em>Catálogo</em></h1><div class="sub">Servicios, productos, paquetes y tarjetas de regalo. Toca una fila para editarla.</div></div>'+(t!=="giftcard"?'<button class="btn primary" data-act="newsvc">'+I.plus+'Agregar '+KIND[t].toLowerCase()+'</button>':(S.services.some(s=>s.kind==="giftcard")?"":'<button class="btn primary" data-act="newsvc">'+I.plus+'Crear tarjeta de regalo</button>'))+'</div>'
  +'<div class="tabs" role="tablist">'+tabs+'</div><div class="card">'+gcInfo+(empty||'<div class="tw"><table><thead><tr>'+head+'</tr></thead><tbody>'+rows+'</tbody></table></div>')+'</div>';
}

/* ---------- VISTA: Equipo ---------- */
function staffStats(id,from,to){
  let svc=0,ret=0,com=0,tips=0,n=0;
  S.sales.filter(s=>s.status!=="anulada"&&today(s.ts)>=from&&today(s.ts)<=to).forEach(s=>{
    const f=s.sub?(s.base/s.sub):1;
    (s.items||[]).forEach(i=>{if(i.staffId!==id||i.pkgUse)return;const v=i.price*i.qty*f;const st=byId("staff",id)||{};
      if(i.kind==="service"){svc+=v;n++;com+=v*((i.commission!=null&&i.commission!==""?+i.commission:+st.commission||0)/100)}else{ret+=v;com+=v*((+st.retailCommission||0)/100)}});
    tips+=+((s.tips||{})[id]||0);
  });
  return{svc:r2(svc),ret:r2(ret),com:r2(com),tips:r2(tips),n};
}
function vEquipo(){
  const from=today().slice(0,8)+"01",to=today();
  const cards=S.staff.length?S.staff.map(s=>{const st=staffStats(s.id,from,to);const tA=S.appts.filter(a=>a.staffId===s.id&&a.date===today()&&a.kind!=="bloqueo"&&!["cancelada","noshow"].includes(a.status));
    return'<div class="card"><div class="row"><span class="avatar" style="background:color-mix(in srgb,'+s.color+' 18%,var(--surface));color:'+s.color+'">'+esc(initials(s.name))+'</span><div class="grow"><b>'+esc(s.name)+'</b><div class="small muted">'+esc(s.role||"Terapeuta")+' · comisión '+(+s.commission||0)+'%</div></div>'+(s.active===false?'<span class="pill p-mute">Inactivo</span>':"")+'<button class="btn small" data-act="editstaff" data-id="'+s.id+'">Editar</button></div>'
    +'<div class="kpis" style="margin-top:12px"><div class="kpi"><small>Citas hoy</small><b>'+tA.length+'</b><span>'+(tA[0]?"Primera "+tA.sort((a,b)=>a.time.localeCompare(b.time))[0].time:"Libre")+'</span></div><div class="kpi"><small>Servicios del mes</small><b>'+usd(st.svc)+'</b><span>'+st.n+' servicios</span></div><div class="kpi"><small>Comisión del mes</small><b>'+usd(st.com)+'</b><span>'+crc(st.com)+'</span></div><div class="kpi"><small>Propinas del mes</small><b>'+usd(st.tips)+'</b><span>'+crc(st.tips)+'</span></div></div></div>'}).join(""):'<div class="card empty"><b>Agrega a tu equipo</b>Cada terapeuta tiene su columna en la agenda, su comisión y sus propinas.</div>';
  return'<div class="top"><div><h1><em>Equipo</em></h1><div class="sub">Comisiones y propinas del mes en curso</div></div><button class="btn primary" data-act="newstaff">'+I.plus+'Agregar terapeuta</button></div><div style="display:flex;flex-direction:column;gap:12px">'+cards+'</div>';
}

/* ---------- VISTA: Reportes ---------- */
function repRange(){const t=today();switch(S.rep){case"hoy":return[t,t];case"ayer":{const y=addDays(t,-1);return[y,y]}case"7":return[addDays(t,-6),t];case"mes":return[t.slice(0,8)+"01",t];case"mesant":{const d=new Date(t+"T12:00:00");d.setDate(0);const e=today(d);return[e.slice(0,8)+"01",e]}default:return[S.repFrom,S.repTo]}}
function vReportes(){
  const[from,to]=repRange();
  const ss=S.sales.filter(s=>today(s.ts)>=from&&today(s.ts)<=to);const ok=ss.filter(s=>s.status!=="anulada");
  const gross=r2(ok.reduce((a,s)=>a+(+s.total||0),0)),tips=r2(ok.reduce((a,s)=>a+(+s.tip||0),0)),tax=r2(ok.reduce((a,s)=>a+(+s.tax||0),0)),disc=r2(ok.reduce((a,s)=>a+(+s.disc||0)+(+s.pts||0),0));
  const net=r2(gross-tips);const avg=ok.length?net/ok.length:0;
  const days=[];for(let d=from;d<=to&&days.length<62;d=addDays(d,1))days.push(d);
  const perDay=days.map(d=>ok.filter(s=>today(s.ts)===d).reduce((a,s)=>a+(+s.total||0)-(+s.tip||0),0));const mx=Math.max(1,...perDay);
  const pm={};ok.forEach(s=>(s.payments||[]).forEach(p=>{pm[p.method]=pm[p.method]||{usd:0,orig:0,n:0,cur:p.currency};pm[p.method].usd+=+p.usd||0;pm[p.method].orig+=+p.amount||0;pm[p.method].n++}));
  const items={};ok.forEach(s=>{const f=s.sub?(s.base/s.sub):1;(s.items||[]).forEach(i=>{const k=i.name;items[k]=items[k]||{n:0,v:0,kind:i.kind};items[k].n+=i.qty;items[k].v+=i.pkgUse?0:i.price*i.qty*f})});
  const top=Object.entries(items).sort((a,b)=>b[1].v-a[1].v).slice(0,10);const tmx=Math.max(1,...top.map(t=>t[1].v));
  const ap=S.appts.filter(a=>a.date>=from&&a.date<=to&&a.kind!=="bloqueo"&&a.main!==false);
  const cash=cashFor(from,to,ok);
  return'<div class="top"><div><h1><em>Reportes</em></h1><div class="sub">'+(from===to?fmtDate(from):fmtDate(from)+" – "+fmtDate(to))+'</div></div><div class="row"><div class="chips">'+[["hoy","Hoy"],["ayer","Ayer"],["7","7 días"],["mes","Este mes"],["mesant","Mes anterior"],["rango","Rango"]].map(([k,l])=>'<button class="chip" data-act="rep" data-r="'+k+'" aria-pressed="'+(S.rep===k)+'">'+l+'</button>').join("")+'</div>'
  +(S.rep==="rango"?'<input type="date" id="rf" data-chg="rf" value="'+S.repFrom+'" style="width:auto"><input type="date" id="rt" data-chg="rt" value="'+S.repTo+'" style="width:auto">':"")+'<button class="btn" data-act="csv">Exportar CSV</button></div></div>'
  +'<div class="kpis"><div class="kpi"><small>Ventas netas</small><b>'+usd(net)+'</b><span>'+crc(net)+'</span></div><div class="kpi"><small>Tickets</small><b>'+ok.length+'</b><span>promedio '+usd(avg)+'</span></div><div class="kpi"><small>Propinas</small><b>'+usd(tips)+'</b><span>para el equipo</span></div><div class="kpi"><small>IVA</small><b>'+usd(tax)+'</b><span>'+crc(tax)+'</span></div><div class="kpi"><small>Descuentos</small><b>'+usd(disc)+'</b><span>incluye puntos</span></div><div class="kpi"><small>Citas</small><b>'+ap.filter(a=>a.status==="completada").length+' / '+ap.length+'</b><span>'+ap.filter(a=>a.status==="noshow").length+' no llegaron</span></div></div>'
  +(days.length>1?'<div class="card" style="margin-top:16px"><h3>Ventas por día</h3><div class="bars">'+perDay.map((v,i)=>'<div class="bar" style="height:'+(v/mx*100)+'%" title="'+fmtDate(days[i])+': '+usd(v)+'"></div>').join("")+'</div><div class="bar-l">'+days.map((d,i)=>'<span>'+(days.length<=14||i%Math.ceil(days.length/10)===0?d.slice(8):"")+'</span>').join("")+'</div></div>':"")
  +'<div class="sections"><div class="card"><h3>Formas de pago</h3>'+(Object.keys(pm).length?'<div class="tw"><table><thead><tr><th>Método</th><th class="r">Pagos</th><th class="r">Monto</th><th class="r">En USD</th></tr></thead><tbody>'+Object.entries(pm).map(([k,v])=>'<tr><td>'+METHODS[k]+'</td><td class="r num">'+v.n+'</td><td class="r num">'+(v.cur==="CRC"?crcRaw(v.orig):usd(v.orig))+'</td><td class="r num">'+usd(v.usd)+'</td></tr>').join("")+'</tbody></table></div>':'<p class="muted small">Sin pagos en este periodo.</p>')+'</div>'
  +'<div class="card"><h3>Cierre de caja</h3><dl class="dl"><dt>Efectivo en colones esperado</dt><dd class="num"><b>'+crcRaw(cash.crc)+'</b></dd><dt>Efectivo en dólares esperado</dt><dd class="num"><b>'+usd(cash.usd)+'</b></dd><dt>Vueltos entregados</dt><dd class="num">'+crcRaw(cash.change)+'</dd></dl><div class="grid2" style="margin-top:12px"><label class="f">Contado en colones<input id="cnt_crc" type="number" data-chg="count" placeholder="0"></label><label class="f">Contado en dólares<input id="cnt_usd" type="number" data-chg="count" placeholder="0"></label></div><div id="cashdiff" class="small" style="margin-top:8px"></div></div>'
  +'<div class="card"><h3>Lo más vendido</h3>'+(top.length?top.map(([n,v])=>'<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span>'+esc(n)+' <span class="muted small">×'+v.n+'</span></span><span class="num">'+usd(v.v)+'</span></div><div class="hbar"><i style="width:'+(v.v/tmx*100)+'%"></i></div></div>').join(""):'<p class="muted small">Sin ventas.</p>')+'</div>'
  +'<div class="card"><h3>Equipo</h3>'+(S.staff.length?'<div class="tw"><table><thead><tr><th>Terapeuta</th><th class="r">Servicios</th><th class="r">Productos</th><th class="r">Comisión</th><th class="r">Propinas</th></tr></thead><tbody>'+S.staff.map(s=>{const st=staffStats(s.id,from,to);return'<tr><td>'+esc(s.name)+'</td><td class="r num">'+usd(st.svc)+'</td><td class="r num">'+usd(st.ret)+'</td><td class="r num"><b>'+usd(st.com)+'</b></td><td class="r num">'+usd(st.tips)+'</td></tr>'}).join("")+'</tbody></table></div>':'<p class="muted small">Agrega terapeutas en Equipo.</p>')+'</div></div>'
  +'<div class="card" style="margin-top:16px"><h3>Ventas del periodo</h3>'+(ss.length?'<div class="tw"><table><thead><tr><th>Ticket</th><th>Hora</th><th>Cliente</th><th>Detalle</th><th>Pago</th><th class="r">Total</th><th></th></tr></thead><tbody>'+ss.map(s=>'<tr'+(s.status==="anulada"?' style="opacity:.5"':"")+'><td class="num small">'+esc(s.number)+'</td><td class="num small">'+fmtDT(s.ts)+'</td><td>'+esc(s.clientName||"—")+'</td><td class="small">'+esc((s.items||[]).map(i=>i.name).join(", "))+'</td><td class="small">'+esc((s.payments||[]).map(p=>METHODS[p.method]).join(" + "))+'</td><td class="r num">'+usd(s.total)+(s.status==="anulada"?' <span class="pill p-bad">Anulada</span>':"")+'</td><td class="r"><button class="btn ghost small" data-act="viewsale" data-id="'+s.id+'">Ver</button></td></tr>').join("")+'</tbody></table></div>':'<div class="empty"><b>Sin ventas</b>Las ventas que cobres aparecen aquí.</div>')+'</div>';
}
function cashFor(from,to,ok){let c=0,u=0,ch=0;ok.forEach(s=>{(s.payments||[]).forEach(p=>{if(p.method==="efectivo_crc")c+=+p.amount||0;if(p.method==="efectivo_usd")u+=+p.amount||0});ch+=+s.changeCRC||0});return{crc:c-ch,usd:u,change:ch}}

/* ---------- VISTA: Ajustes ---------- */
function vAjustes(){
  const s=S.settings;
  return'<div class="top"><div><h1><em>Ajustes</em></h1><div class="sub">Datos del negocio, impuestos, tipo de cambio, salas y lealtad</div></div></div>'
  +'<div class="card" style="display:flex;flex-direction:column;gap:12px;max-width:820px;margin-bottom:14px"><h3>Avisos de reservas nuevas</h3><div class="sub">Para que suene cuando entra una reserva del link. Con el iPad bloqueado solo suena el aviso de pantalla bloqueada (la app debe estar agregada a la pantalla de inicio).</div><div class="row" style="gap:10px;flex-wrap:wrap"><button class="btn primary pushBtn" type="button">📲 Activar aviso con pantalla bloqueada</button><button class="btn alarmBtn" type="button">🔔 Alarma activa</button><button class="btn alarmTest" type="button">Probar alarma</button></div></div>'
  +'<form id="setform" class="card" style="display:flex;flex-direction:column;gap:14px;max-width:820px">'
  +'<h3>Negocio</h3><div class="grid2"><label class="f">Nombre<input id="s_name" name="name" value="'+esc(s.name)+'"></label><label class="f">Ubicación<input id="s_place" name="place" value="'+esc(s.place)+'"></label><label class="f">Teléfono / WhatsApp<input id="s_phone" name="phone" value="'+esc(s.phone)+'"></label><label class="f">Correo<input id="s_email" name="email" value="'+esc(s.email)+'"></label></div>'
  +'<h3>Moneda e impuestos</h3><div class="grid3"><label class="f">Colones por $1<input id="s_rate" name="rate" type="number" step="0.01" value="'+esc(s.rate)+'"></label><label class="f">IVA<select id="s_taxMode" name="taxMode"><option value="included"'+(s.taxMode==="included"?" selected":"")+'>Incluido en el precio</option><option value="add"'+(s.taxMode==="add"?" selected":"")+'>Se suma al cobrar</option><option value="none"'+(s.taxMode==="none"?" selected":"")+'>No cobrar IVA</option></select></label><label class="f">Porcentaje de IVA<input id="s_taxPct" name="taxPct" type="number" step="0.5" value="'+esc(s.taxPct)+'"></label></div>'
  +'<p class="small muted" style="margin:-6px 0 0">Los precios se guardan en dólares y se muestran también en colones con este tipo de cambio. Actualízalo cuando cambie.</p>'
  +'<h3>Agenda</h3><div class="grid3"><label class="f">Abre<input id="s_open" name="open" type="time" value="'+esc(s.open)+'"></label><label class="f">Cierra<input id="s_close" name="close" type="time" value="'+esc(s.close)+'"></label><label class="f">Intervalo de la agenda<select id="s_slot" name="slot">'+[15,30].map(v=>'<option value="'+v+'"'+(+s.slot===v?" selected":"")+'>'+v+' min</option>').join("")+'</select></label></div>'
  +'<div class="grid2"><label class="f">Salas (separadas por coma)<input id="s_rooms" name="rooms" value="'+esc((s.rooms||[]).join(", "))+'"></label><label class="f">Seña sugerida al reservar (%)<input id="s_dep" name="depositPct" type="number" value="'+esc(s.depositPct)+'"></label></div>'
  +'<h3>Programa de puntos</h3><div class="grid3"><label class="f">Puntos por cada $1<input id="s_ppu" name="pointsPerUSD" type="number" step="0.5" value="'+esc(s.pointsPerUSD)+'"></label><label class="f">Puntos para canjear<input id="s_pr" name="pointsRedeem" type="number" value="'+esc(s.pointsRedeem)+'"></label><label class="f">Valen (USD)<input id="s_pv" name="pointsValue" type="number" step="0.5" value="'+esc(s.pointsValue)+'"></label></div>'
  +'<label class="f">Mensaje al pie del ticket<input id="s_footer" name="footer" value="'+esc(s.footer)+'"></label>'
  +'<div class="row" style="justify-content:flex-end"><button class="btn primary" type="submit">Guardar ajustes</button></div></form>'
  +'<div class="card row" style="max-width:820px;margin-top:14px;justify-content:space-between"><div><b>Sesión de recepción</b><div class="small muted">'+esc(userEmail)+'</div></div><button class="btn" type="button" data-act="logout">Cerrar sesión</button></div>';
}

/* ---------- modales ---------- */
function modal(title,body,foot,wide){
  document.getElementById("modalRoot").innerHTML='<div class="scrim" data-act="scrim"><div class="modal'+(wide?" wide":"")+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="m-h"><h2 style="margin:0">'+title+'</h2><button class="btn ghost" data-act="close" aria-label="Cerrar">'+I.x+'</button></div><div class="m-b">'+body+'</div>'+(foot?'<div class="m-f">'+foot+'</div>':"")+'</div></div>';
  applyRO(document.getElementById("modalRoot"));
  const f=document.querySelector("#modalRoot input:not([disabled]),#modalRoot select:not([disabled]),#modalRoot textarea:not([disabled])");if(f)f.focus();
}
function closeModal(){document.getElementById("modalRoot").innerHTML=""}
function val(id){const e=document.getElementById(id);return e?e.value.trim():""}
function staffOpts(sel,blank){return(blank?'<option value="">'+blank+'</option>':"")+S.staff.filter(x=>x.active!==false||x.id===sel).map(s=>'<option value="'+s.id+'"'+(s.id===sel?" selected":"")+'>'+esc(s.name)+'</option>').join("")}

function mClientPicker(){
  modal("Elegir cliente",'<input id="pq" data-chg="pq" placeholder="Buscar o escribir nombre nuevo"><div id="plist" class="list" style="max-height:50vh;overflow:auto"></div>','<button class="btn" data-act="cartnoclient">Venta sin cliente</button><button class="btn primary" data-act="newclient" data-from="cart">'+I.plus+'Cliente nuevo</button>');
  fillPicker("");
}
function fillPicker(q){q=q.toLowerCase();const l=S.clients.filter(c=>!q||(c.name+" "+(c.phone||"")).toLowerCase().includes(q)).slice(0,40);
  document.getElementById("plist").innerHTML=l.length?l.map(c=>'<button class="cli" data-act="cartclient" data-id="'+c.id+'"><span class="avatar">'+esc(initials(c.name))+'</span><span class="grow"><b>'+esc(c.name)+'</b><span class="small muted num" style="display:block">'+esc(c.phone||"")+'</span></span><span class="small muted">'+(+c.points||0)+' pts</span></button>').join(""):'<div class="empty small">Sin coincidencias. Crea el cliente nuevo.</div>'}

function mClient(id,from){
  const c=id?byId("clients",id):{};const p=c.prefs||{};const it=c.intake||{};
  modal(id?"Editar cliente":"Nuevo cliente",
  '<div class="grid2"><label class="f">Nombre completo<input id="c_name" value="'+esc(c.name||(from==="cart"?val("pq"):""))+'" required></label><label class="f">Teléfono / WhatsApp<input id="c_phone" value="'+esc(c.phone||"")+'"></label><label class="f">Correo<input id="c_email" type="email" value="'+esc(c.email||"")+'"></label><label class="f">Cumpleaños<input id="c_bday" type="date" value="'+esc(c.birthday||"")+'"></label><label class="f">Idioma<select id="c_lang">'+["Español","English","Français","Deutsch","Otro"].map(l=>'<option'+(c.lang===l?" selected":"")+'>'+l+'</option>').join("")+'</select></label><label class="f">¿Cómo nos conoció?<select id="c_src">'+["","Instagram","Recomendación","Hotel","Google","Pasó por el local","Otro"].map(l=>'<option'+(c.source===l?" selected":"")+'>'+l+'</option>').join("")+'</select></label></div>'
  +'<h3 style="margin-top:6px">Preferencias</h3><div class="grid2"><label class="f">Presión<select id="c_pr">'+["","Suave","Media","Firme","Muy firme"].map(l=>'<option'+(p.pressure===l?" selected":"")+'>'+l+'</option>').join("")+'</select></label><label class="f">Aroma<input id="c_ar" value="'+esc(p.aroma||"")+'" placeholder="Lavanda, eucalipto, sin aroma…"></label><label class="f">Música<input id="c_mu" value="'+esc(p.music||"")+'"></label><label class="f">Temperatura<select id="c_te">'+["","Fresca","Templada","Cálida"].map(l=>'<option'+(p.temp===l?" selected":"")+'>'+l+'</option>').join("")+'</select></label><label class="f">Terapeuta preferida<select id="c_st">'+staffOpts(p.staffId,"Sin preferencia")+'</select></label></div>'
  +'<h3 style="margin-top:6px">Ficha de salud</h3><div class="grid2"><label class="f">Alergias<input id="c_al" value="'+esc(c.allergies||"")+'" placeholder="Nueces, látex, aceites…"></label><label class="f">Condiciones médicas<input id="c_co" value="'+esc(it.conditions||"")+'" placeholder="Presión alta, diabetes…"></label><label class="f">Embarazo<select id="c_pg">'+["","No","Sí","No aplica"].map(l=>'<option'+(it.pregnant===l?" selected":"")+'>'+l+'</option>').join("")+'</select></label><label class="f">Lesiones o zonas a evitar<input id="c_in" value="'+esc(it.injuries||"")+'"></label><label class="f">Medicamentos<input id="c_me" value="'+esc(it.meds||"")+'"></label><label class="f">Ficha firmada el<input id="c_sg" type="date" value="'+esc(it.signed||"")+'"></label></div>'
  +'<label class="f">Notas internas<textarea id="c_notes">'+esc(c.notes||"")+'</textarea></label>',
  (id?'<button class="btn danger" data-act="delclient" data-id="'+id+'">Eliminar</button><span class="grow"></span>':"")+'<button class="btn" data-act="close">Cancelar</button><button class="btn primary" data-act="saveclient" data-id="'+(id||"")+'" data-from="'+(from||"")+'">Guardar</button>',true);
}
async function saveClient(id,from){
  const name=val("c_name");if(!name){toast("Escribe el nombre del cliente");return}
  const cur=id?byId("clients",id):{};
  const data={...cur,name,phone:val("c_phone"),email:val("c_email"),birthday:val("c_bday"),lang:val("c_lang"),source:val("c_src"),allergies:val("c_al"),notes:val("c_notes"),
    prefs:{pressure:val("c_pr"),aroma:val("c_ar"),music:val("c_mu"),temp:val("c_te"),staffId:val("c_st")},
    intake:{conditions:val("c_co"),pregnant:val("c_pg"),injuries:val("c_in"),meds:val("c_me"),signed:val("c_sg")},
    points:cur.points||0,packages:cur.packages||[],createdAt:cur.createdAt||Date.now()};
  let nid=id;if(id)await put("clients",id,data);else nid=await add("clients",data);
  closeModal();toast("Cliente guardado");
  if(from==="cart"){S.cart.clientId=nid;S.view="venta"}else if(from==="appt"){S.cSel=nid}else S.cSel=nid;
  render();
}

function mService(id){
  const s=id?byId("services",id):{kind:S.catTab,active:true};const k=s.kind;
  const catList=[...new Set(S.services.filter(x=>x.kind===k).map(x=>x.cat).filter(Boolean))];
  let body='<div class="grid2"><label class="f">Nombre<input id="v_name" value="'+esc(s.name||"")+'"></label><label class="f">Categoría<input id="v_cat" list="catl" value="'+esc(s.cat||"")+'"><datalist id="catl">'+catList.map(c=>'<option value="'+esc(c)+'">').join("")+'</datalist></label>';
  if(k!=="giftcard")body+='<label class="f">Precio (USD)<input id="v_price" type="number" step="0.01" min="0" value="'+esc(s.price||"")+'"></label>';
  if(k==="service")body+='<label class="f">Duración (min)<input id="v_dur" type="number" step="5" value="'+esc(s.dur||60)+'"></label><label class="f">Limpieza después (min)<input id="v_buf" type="number" step="5" value="'+esc(s.buffer||10)+'"></label><label class="f">Comisión especial (%)<input id="v_com" type="number" step="1" value="'+esc(s.commission!=null?s.commission:"")+'" placeholder="Usa la de la terapeuta"></label><label class="f">Sala<select id="v_room"><option value="">Cualquiera</option>'+(S.settings.rooms||[]).map(r=>'<option'+(s.room===r?" selected":"")+'>'+esc(r)+'</option>').join("")+'</select></label>';
  if(k==="product")body+='<label class="f">Costo (USD)<input id="v_cost" type="number" step="0.01" value="'+esc(s.cost||"")+'"></label><label class="f">Existencias<input id="v_stock" type="number" step="1" value="'+esc(s.stock||0)+'"></label><label class="f">Avisar cuando queden<input id="v_low" type="number" step="1" value="'+esc(s.lowStock||3)+'"></label><label class="f">Código / SKU<input id="v_sku" value="'+esc(s.sku||"")+'"></label>';
  if(k==="package")body+='<label class="f">Servicio incluido<select id="v_svc">'+S.services.filter(x=>x.kind==="service").map(x=>'<option value="'+x.id+'"'+(x.id===s.serviceId?" selected":"")+'>'+esc(x.name)+' · '+usd(x.price)+'</option>').join("")+'</select></label><label class="f">Sesiones<input id="v_ses" type="number" min="1" value="'+esc(s.sessions||5)+'"></label>';
  body+='</div>'+(k==="service"?'<label class="f">Descripción corta<input id="v_desc" value="'+esc(s.desc||"")+'"></label>':"")+'<label class="row small" style="gap:8px"><input id="v_act" type="checkbox" style="width:auto"'+(s.active!==false?" checked":"")+'> Mostrar en Venta</label>';
  modal((id?"Editar ":"Nuevo ")+KIND[k].toLowerCase(),body,(id?'<button class="btn danger" data-act="delsvc" data-id="'+id+'">Eliminar</button><span class="grow"></span>':"")+'<button class="btn" data-act="close">Cancelar</button><button class="btn primary" data-act="savesvc" data-id="'+(id||"")+'" data-k="'+k+'">Guardar</button>');
}
async function saveService(id,k){
  const name=val("v_name");if(!name){toast("Escribe el nombre");return}
  const cur=id?byId("services",id):{};
  const d={...cur,kind:k,name,cat:val("v_cat"),price:k==="giftcard"?50:r2(val("v_price")),active:document.getElementById("v_act").checked};
  if(k==="service")Object.assign(d,{dur:+val("v_dur")||60,buffer:+val("v_buf")||0,commission:val("v_com")===""?null:+val("v_com"),room:val("v_room"),desc:val("v_desc")});
  if(k==="product")Object.assign(d,{cost:r2(val("v_cost")),stock:+val("v_stock")||0,lowStock:+val("v_low")||0,sku:val("v_sku")});
  if(k==="package")Object.assign(d,{serviceId:val("v_svc"),sessions:+val("v_ses")||1});
  if(id)await put("services",id,d);else await add("services",d);closeModal();toast("Guardado");
}

function mStaff(id){
  const s=id?byId("staff",id):{color:COLORS[S.staff.length%COLORS.length],commission:40,retailCommission:10,active:true};
  modal(id?"Editar terapeuta":"Nueva terapeuta",'<div class="grid2"><label class="f">Nombre<input id="t_name" value="'+esc(s.name||"")+'"></label><label class="f">Puesto<input id="t_role" value="'+esc(s.role||"Terapeuta")+'"></label><label class="f">Comisión en servicios (%)<input id="t_com" type="number" value="'+esc(s.commission)+'"></label><label class="f">Comisión en productos (%)<input id="t_rcom" type="number" value="'+esc(s.retailCommission||0)+'"></label><label class="f">Teléfono<input id="t_phone" value="'+esc(s.phone||"")+'"></label></div><div><div class="small muted" style="font-weight:600;margin-bottom:6px">Color en la agenda</div><div class="row" id="swatches">'+COLORS.map(c=>'<button type="button" class="swatch" style="background:'+c+'" data-act="swatch" data-c="'+c+'" aria-pressed="'+(c===s.color)+'" aria-label="Color"></button>').join("")+'</div></div><label class="row small" style="gap:8px"><input id="t_act" type="checkbox" style="width:auto"'+(s.active!==false?" checked":"")+'> Activa (aparece en la agenda)</label><input type="hidden" id="t_color" value="'+s.color+'">',
  (id?'<button class="btn danger" data-act="delstaff" data-id="'+id+'">Eliminar</button><span class="grow"></span>':"")+'<button class="btn" data-act="close">Cancelar</button><button class="btn primary" data-act="savestaff" data-id="'+(id||"")+'">Guardar</button>');
}

function mAppt(id,pre){
  const a=id?byId("appts",id):{date:S.agDate,time:(pre&&pre.t)||"09:00",staffId:pre&&pre.s!=null?pre.s:"",status:"reservada",clientId:pre&&pre.clientId||"",clientName:pre&&pre.clientName||"",phone:pre&&pre.phone||"",serviceName:pre&&pre.service||""};
  const svcs=S.services.filter(x=>x.kind==="service"&&x.active!==false);
  const selSvc=a.serviceId||(svcs.find(x=>x.name===a.serviceName)||{}).id||"";
  const body='<div class="grid2"><label class="f">Cliente<input id="a_cl" list="clientsdl" value="'+esc(a.clientName||"")+'" placeholder="Nombre del cliente"><datalist id="clientsdl">'+S.clients.map(c=>'<option value="'+esc(c.name)+'">').join("")+'</datalist></label><label class="f">Teléfono<input id="a_ph" value="'+esc(a.phone||((byId("clients",a.clientId)||{}).phone)||"")+'"></label>'
  +'<label class="f">Servicio<select id="a_svc" data-chg="apsvc">'+svcs.map(x=>'<option value="'+x.id+'"'+(x.id===selSvc?" selected":"")+'>'+esc(x.name)+' · '+(x.dur||60)+' min · '+usd(x.price)+'</option>').join("")+'</select></label><label class="f">Terapeuta<select id="a_st">'+staffOpts(a.staffId,"Sin asignar")+'</select></label>'
  +'<label class="f">Fecha<input id="a_dt" type="date" value="'+esc(a.date)+'"></label><label class="f">Hora<input id="a_tm" type="time" step="300" value="'+esc(a.time)+'"></label>'
  +'<label class="f">Sala<select id="a_rm"><option value="">Sin sala</option>'+(S.settings.rooms||[]).map(r=>'<option'+(a.room===r?" selected":"")+'>'+esc(r)+'</option>').join("")+'</select></label><label class="f">Seña recibida (USD)<input id="a_dep" type="number" step="1" min="0" value="'+esc(a.deposit||"")+'" placeholder="Sugerida '+S.settings.depositPct+'%"></label></div>'
  +'<div><div class="small muted" style="font-weight:600;margin-bottom:6px">Estado</div><div class="chips" id="a_status">'+Object.entries(STATUS).map(([k,v])=>'<button type="button" class="chip" data-act="apstatus" data-s="'+k+'" aria-pressed="'+((a.status||"reservada")===k)+'">'+v[0]+'</button>').join("")+'</div></div>'
  +'<label class="f" style="flex-direction:row;align-items:center;gap:8px"><input id="a_home" type="checkbox"'+(apptHome(a)?" checked":"")+' style="width:auto"><span>Servicio a domicilio (+'+usd(HOME_FEE)+' en masajes y faciales)</span></label>'
  +'<label class="f">Notas<textarea id="a_nt" placeholder="Pedidos especiales, alergias, ocasión…">'+esc(stripHome(a.note))+'</textarea></label><div id="a_warn"></div>';
  modal(id?"Cita":"Nueva cita",body,(id?'<button class="btn danger" data-act="delappt" data-id="'+id+'">Eliminar</button><span class="grow"></span><button class="btn" data-act="chargeappt" data-id="'+id+'">Cobrar</button>':"")+'<button class="btn" data-act="close">Cancelar</button><button class="btn primary" data-act="saveappt" data-id="'+(id||"")+'">Guardar</button>',true);
  document.getElementById("modalRoot").dataset.status=a.status||"reservada";
}
function overlap(a,ignore){const s=tmin(a.time),e=s+(+a.dur||60)+(+a.buffer||0);return S.appts.filter(x=>x.id!==ignore&&x.date===a.date&&!["cancelada","noshow"].includes(x.status)&&((a.staffId&&x.staffId===a.staffId)||(a.room&&x.room===a.room))).filter(x=>{const xs=tmin(x.time),xe=xs+(+x.dur||60)+(+x.buffer||0);return s<xe&&xs<e})}
async function saveAppt(id,force){
  const cn=val("a_cl");if(cn.length<2){toast("Escribe el nombre del cliente");return}
  if(!val("a_svc")){toast("Elige un servicio");return}
  const sv=byId("services",val("a_svc"))||{};
  let cl=S.clients.find(c=>c.name.toLowerCase()===cn.toLowerCase());
  if(!cl){const nid=await add("clients",{name:cn,phone:val("a_ph"),points:0,packages:[],createdAt:Date.now(),prefs:{},intake:{}});cl={id:nid,name:cn}}
  const cur=id?byId("appts",id):{};
  const a={...cur,kind:"cita",date:val("a_dt"),time:val("a_tm"),serviceId:sv.id||"",serviceName:sv.name||"",dur:sv.dur||60,buffer:sv.buffer||0,staffId:val("a_st"),room:val("a_rm"),deposit:r2(val("a_dep")),status:document.getElementById("modalRoot").dataset.status||"reservada",clientId:cl.id,clientName:cl.name,phone:val("a_ph"),note:((document.getElementById("a_home")||{}).checked?HOME_TAG+" ":"")+val("a_nt"),createdAt:cur.createdAt||Date.now()};
  const ov=overlap(a,id).filter(x=>x.kind==="bloqueo");
  if(ov.length&&!force){document.getElementById("a_warn").innerHTML='<div class="banner" style="margin:0">Choca con '+ov.map(x=>esc(x.clientName||x.note||"un bloqueo")+" ("+x.time+")").join(", ")+'. <button class="btn small" data-act="saveappt" data-id="'+(id||"")+'" data-force="1">Guardar de todos modos</button></div>';return}
  try{if(id)await put("appts",id,a);else await add("appts",a)}
  catch(e){const w=document.getElementById("a_warn");if(w)w.innerHTML='<div class="banner" style="margin:0">'+esc(errMsg(e))+'</div>';else toast(errMsg(e));return}
  closeModal();S.agDate=a.date;toast("Cita guardada");render();
}
function mBlock(){modal("Bloquear horario",'<div class="grid2"><label class="f">Terapeuta<select id="b_st">'+staffOpts("","Todo el spa")+'</select></label><label class="f">Motivo<input id="b_nt" value="Almuerzo"></label><label class="f">Fecha<input id="b_dt" type="date" value="'+S.agDate+'"></label><label class="f">Desde<input id="b_tm" type="time" value="12:00"></label><label class="f">Duración (min)<input id="b_du" type="number" step="15" value="60"></label></div>','<button class="btn" data-act="close">Cancelar</button><button class="btn primary" data-act="saveblock">Bloquear</button>')}
function mWait(){modal("Agregar a lista de espera",'<div class="grid2"><label class="f">Nombre<input id="w_n"></label><label class="f">Teléfono<input id="w_p"></label><label class="f">Servicio<select id="w_s"><option value="">Cualquiera</option>'+S.services.filter(x=>x.kind==="service").map(x=>'<option>'+esc(x.name)+'</option>').join("")+'</select></label><label class="f">Preferencia<input id="w_pr" placeholder="Mañanas, viernes, con Ana…"></label></div>','<button class="btn" data-act="close">Cancelar</button><button class="btn primary" data-act="savewait">Agregar</button>')}
function mApptList(){const ap=dayAppts(today()).filter(a=>a.kind!=="bloqueo"&&a.main!==false&&!["cancelada","noshow","completada"].includes(a.status)).sort((a,b)=>a.time.localeCompare(b.time));
  modal("Cobrar una cita de hoy",ap.length?'<div class="list">'+ap.map(a=>'<div class="li"><span class="num" style="width:48px">'+a.time+'</span><div class="grow"><b>'+esc(a.clientName)+'</b><div class="small muted">'+esc(a.serviceName)+' · '+esc(staffName(a.staffId))+(a.deposit?' · seña '+usd(a.deposit):"")+'</div></div><button class="btn primary small" data-act="chargeappt" data-id="'+a.id+'">Cobrar</button></div>').join("")+'</div>':'<div class="empty"><b>No hay citas pendientes hoy</b>Las citas completadas o canceladas no aparecen.</div>')}
function loadAppt(id){const a=byId("appts",id);if(!a)return;const sv=byId("services",a.serviceId);S.cart=newCart();S.cart.apptId=id;S.cart.clientId=a.clientId||null;
  const hf=apptHome(a)?homeFee(sv):0;
  if(sv)S.cart.items.push({key:uid(),sid:sv.id,kind:"service",name:sv.name+(hf?" · Domicilio":""),price:(+sv.price||0)+hf,qty:1,staffId:a.staffId||"",cat:sv.cat||"",commission:sv.commission});
  if(a.deposit){S.cart.depositApplied=+a.deposit}
  closeModal();S.view="venta";render();toast("Cita cargada en la venta")}

/* ---------- cobro ---------- */
let PAY=null;
function mCheckout(){
  const c=cartCalc();const dep=+S.cart.depositApplied||0;
  if(S.cart.items.some(i=>i.kind==="package")&&!S.cart.clientId){toast("Para vender un paquete, agrega el cliente");return}
  PAY={payments:dep?[{method:"sena",currency:"USD",amount:dep,usd:dep}]:[],method:"tarjeta",total:c.total};
  drawPay();
}
function payDue(){const paid=PAY.payments.reduce((a,p)=>a+p.usd,0);return r2(PAY.total-paid)}
function drawPay(){
  const due=payDue();const m=PAY.method;const isCRC=m==="efectivo_crc";
  const def=due>0?(isCRC?Math.round(due*S.settings.rate):due):0;
  const body='<div class="row" style="justify-content:space-between;align-items:baseline"><span class="muted">Total</span><span class="num" style="font-size:22px;font-weight:700">'+usd(PAY.total)+' <span class="muted" style="font-size:13px;font-weight:500">'+crc(PAY.total)+'</span></span></div>'
  +(PAY.payments.length?'<div class="list">'+PAY.payments.map((p,i)=>'<div class="li"><span class="grow">'+METHODS[p.method]+(p.ref?' <span class="small muted">'+esc(p.ref)+'</span>':"")+'</span><span class="num">'+(p.currency==="CRC"?crcRaw(p.amount):usd(p.amount))+'</span>'+(p.method==="sena"?"":'<button class="btn ghost small" data-act="rmpay" data-i="'+i+'" aria-label="Quitar pago">'+I.x+'</button>')+'</div>').join("")+'</div>':"")
  +(due>0.004?'<div class="paygrid">'+Object.entries(METHODS).filter(([k])=>k!=="sena").map(([k,l])=>'<button class="paym" data-act="paym" data-m="'+k+'" aria-pressed="'+(m===k)+'">'+l+'</button>').join("")+'</div>'
   +'<div class="grid2"><label class="f">Monto '+(isCRC?"en colones":"en dólares")+'<input id="payamt" type="number" step="'+(isCRC?"100":"0.01")+'" value="'+def+'"></label>'
   +(m==="giftcard"?'<label class="f">Código de la tarjeta<input id="payref" placeholder="BB-XXXX" style="text-transform:uppercase"></label>':(m==="sinpe"||m==="transferencia"||m==="tarjeta")?'<label class="f">Referencia (opcional)<input id="payref" placeholder="'+(m==="tarjeta"?"Últimos 4 dígitos o autorización":"Número de comprobante")+'"></label>':'<div></div>')+'</div>'
   +(isCRC?'<div class="chips">'+[5000,10000,20000,50000].map(v=>'<button class="chip" data-act="quickcash" data-v="'+v+'">'+crcRaw(v)+'</button>').join("")+'</div>':m==="efectivo_usd"?'<div class="chips">'+[20,50,100].map(v=>'<button class="chip" data-act="quickcash" data-v="'+v+'">$'+v+'</button>').join("")+'</div>':"")
   +'<button class="btn" data-act="addpay">'+I.plus+'Agregar este pago</button><div class="small muted">Por cobrar: <b class="num">'+usd(due)+'</b> · '+crc(due)+'</div>'
  :'<div class="banner" style="background:var(--sage-soft);color:var(--sage);margin:0">'+(due<-0.004?'Vuelto: <b class="num">'+crcRaw(-due*S.settings.rate)+'</b> ('+usd(-due)+')':'Pago completo')+'</div>');
  modal("Cobrar",body,'<button class="btn" data-act="close">Volver</button><button class="btn primary" data-act="finish"'+(due>0.004?" disabled":"")+'>Finalizar venta</button>');
}
function addPay(){
  const m=PAY.method;let amt=+document.getElementById("payamt").value;if(!(amt>0)){toast("Escribe un monto");return}
  const ref=(document.getElementById("payref")||{}).value||"";
  const cur=m==="efectivo_crc"?"CRC":"USD";let u=cur==="CRC"?amt/S.settings.rate:amt;
  if(m==="giftcard"){const g=S.giftcards.find(x=>x.code.toUpperCase()===ref.trim().toUpperCase());if(!g){toast("No encontré esa tarjeta de regalo");return}if(g.balance<=0){toast("Esa tarjeta ya no tiene saldo");return}
    const due=payDue();u=Math.min(u,g.balance,due);amt=u}
  if(m!=="efectivo_crc"&&m!=="efectivo_usd"){const due=payDue();if(u>due+0.004){u=due;amt=due}}
  PAY.payments.push({method:m,currency:cur,amount:r2(amt),usd:cur==="CRC"?u:r2(u),ref:ref.trim().toUpperCase()});drawPay();
}
async function finishSale(){
  const c=cartCalc();const cart=S.cart;const ts=Date.now();const cl=cartClient();
  const due=payDue();const changeUSD=due<0?-due:0;
  const sale={ts,number:ticketNo(ts),status:"pagada",clientId:cl?cl.id:"",clientName:cl?cl.name:"",apptId:cart.apptId||"",
   items:cart.items.map(i=>({sid:i.sid,kind:i.kind,name:i.name,price:i.price,qty:i.qty,staffId:i.staffId||"",pkgUse:!!i.pkgUse,commission:i.commission==null?null:i.commission})),
   sub:c.sub,disc:c.disc,pts:c.pts,pointsUsed:+cart.points||0,base:c.base,tax:c.tax,taxMode:S.settings.taxMode,tip:c.tip,tips:cart.tips,total:c.total,rate:S.settings.rate,
   payments:PAY.payments.map(p=>({...p})),changeCRC:Math.round(changeUSD*S.settings.rate),note:cart.note||"",gcCodes:[]};
  const btn=document.querySelector('[data-act="finish"]');if(btn){btn.disabled=true;btn.textContent="Guardando…"}
  try{
    for(const i of cart.items){
      const s=byId("services",i.sid);
      if(i.kind==="product"&&s)await patch("services",s.id,{stock:(+s.stock||0)-i.qty});
      if(i.kind==="giftcard"){const code="BB-"+Math.random().toString(36).slice(2,6).toUpperCase()+Math.floor(10+Math.random()*89);await add("giftcards",{code,initial:i.price,balance:i.price,buyer:cl?cl.name:"",recipient:"",ts});sale.gcCodes.push(code)}
    }
    for(const p of PAY.payments)if(p.method==="giftcard"){const g=S.giftcards.find(x=>x.code===p.ref);if(g)await patch("giftcards",g.id,{balance:r2(g.balance-p.usd)})}
    if(cl){const fresh=byId("clients",cl.id)||cl;let pk=(fresh.packages||[]).map(x=>({...x}));
      cart.items.filter(i=>i.pkgUse).forEach(i=>{const p=pk.find(x=>x.serviceId===i.sid&&x.left>0);if(p)p.left--});
      cart.items.filter(i=>i.kind==="package").forEach(i=>{const s=byId("services",i.sid)||{};for(let q=0;q<i.qty;q++)pk.push({id:uid(),name:s.name||i.name,serviceId:s.serviceId,total:+s.sessions||1,left:+s.sessions||1,ts})});
      const earn=Math.floor(Math.max(0,c.beforeTip)*(+S.settings.pointsPerUSD||0));
      await patch("clients",cl.id,{packages:pk,points:Math.max(0,(+fresh.points||0)-(+cart.points||0)+earn),lastVisit:ts});sale.pointsEarned=earn}
    if(cart.apptId)await patch("appts",cart.apptId,{status:"completada"});
    const sid=await add("sales",sale);
    S.cart=newCart();closeModal();render();mReceipt({id:sid,...sale});
  }catch(e){console.error(e);toast("No se pudo guardar la venta. Revisa tu conexión e inténtalo otra vez.");if(btn){btn.disabled=false;btn.textContent="Finalizar venta"}}
}
function ticketText(s){
  const st=S.settings;const L=[];const line="--------------------------------";
  L.push(st.name.toUpperCase());if(st.place)L.push(st.place);if(st.phone)L.push("Tel. "+st.phone);L.push(line);
  L.push("Ticket "+s.number);L.push(new Date(s.ts).toLocaleString("es-CR"));if(s.clientName)L.push("Cliente: "+s.clientName);L.push(line);
  (s.items||[]).forEach(i=>{const t=i.name+(i.qty>1?" x"+i.qty:"");const p=i.pkgUse?"PAQUETE":usd(i.price*i.qty);L.push(t.slice(0,32-p.length-1).padEnd(32-p.length)+p);if(i.staffId)L.push("  con "+staffName(i.staffId))});
  L.push(line);const row=(a,b)=>L.push(a.padEnd(32-b.length)+b);
  row("Subtotal",usd(s.sub));if(s.disc)row("Descuento","-"+usd(s.disc));if(s.pts)row("Puntos","-"+usd(s.pts));
  if(s.taxMode!=="none")row("IVA "+st.taxPct+"%"+(s.taxMode==="included"?" incl.":""),usd(s.tax));if(s.tip)row("Propina",usd(s.tip));
  row("TOTAL",usd(s.total));row("",crcRaw(s.total*s.rate));L.push(line);
  (s.payments||[]).forEach(p=>row(METHODS[p.method],p.currency==="CRC"?crcRaw(p.amount):usd(p.amount)));
  if(s.changeCRC)row("Vuelto",crcRaw(s.changeCRC));
  if(s.gcCodes&&s.gcCodes.length){L.push(line);s.gcCodes.forEach(c=>L.push("Tarjeta de regalo: "+c))}
  if(s.pointsEarned)L.push("Puntos ganados: "+s.pointsEarned);
  if(s.note){L.push(line);L.push(s.note)}
  if(s.status==="anulada"){L.push(line);L.push("*** VENTA ANULADA ***")}
  L.push(line);L.push(st.footer||"");return L.join("\n");
}
function mReceipt(s){
  modal(s.status==="anulada"?"Venta anulada":"Venta "+(s.status==="anulada"?"":"lista"),'<div class="ticket" id="tkt">'+esc(ticketText(s))+'</div>',
  (s.status!=="anulada"?'<button class="btn danger" data-act="voidask" data-id="'+s.id+'">Anular</button><span class="grow"></span>':"")+'<button class="btn" data-act="copytkt">Copiar ticket</button>'+(downloads?'<button class="btn" data-act="savetkt" data-n="'+esc(s.number)+'">Descargar</button>':"")+'<button class="btn primary" data-act="close">Nueva venta</button>');
}

/* ---------- export ---------- */
async function exportCSV(){
  const[from,to]=repRange();const ss=S.sales.filter(s=>today(s.ts)>=from&&today(s.ts)<=to);
  const q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
  const rows=[["Ticket","Fecha","Cliente","Detalle","Terapeutas","Subtotal","Descuento","IVA","Propina","Total USD","Total CRC","Pagos","Estado"].map(q).join(",")];
  ss.forEach(s=>rows.push([s.number,new Date(s.ts).toLocaleString("es-CR"),s.clientName,(s.items||[]).map(i=>i.name+(i.qty>1?" x"+i.qty:"")).join("; "),[...new Set((s.items||[]).filter(i=>i.staffId).map(i=>staffName(i.staffId)))].join("; "),s.sub,r2((+s.disc||0)+(+s.pts||0)),s.tax,s.tip,s.total,Math.round(s.total*s.rate),(s.payments||[]).map(p=>METHODS[p.method]+" "+p.amount+" "+p.currency).join("; "),s.status].map(q).join(",")));
  if(!downloads){toast("La descarga no está disponible en esta vista");return}
  try{await downloads.save({filename:"ventas_"+from+"_"+to+".csv",data:"﻿"+rows.join("\n")});}catch(e){if(e&&e.code!=="declined")toast("No se pudo descargar el archivo")}
}

/* ---------- eventos ---------- */
document.addEventListener("click",async e=>{
  const t=e.target.closest("[data-act]");if(!t)return;const a=t.dataset.act,d=t.dataset;
  if(a==="scrim"){if(e.target===t)closeModal();return}
  if(!S.canEdit&&WRITE.has(a)){toast("Solo las administradoras pueden hacer cambios");return}
  switch(a){
   case"nav":S.view=d.v;render();window.scrollTo(0,0);break;
   case"close":closeModal();break;
   case"logout":if(t.dataset.sure){if(sb)await sb.auth.signOut()}else{t.dataset.sure="1";t.textContent="Confirmar salir"}break;
   case"addcart":addToCart(d.id);break;
   case"poscat":S.posCat=d.c;render();break;
   case"poshome":S.posHome=!S.posHome;render();break;
   case"qty":{const i=S.cart.items.find(x=>x.key===d.k);if(i){i.qty+=+d.d;if(i.qty<=0)S.cart.items=S.cart.items.filter(x=>x!==i)}render();break}
   case"rmitem":S.cart.items=S.cart.items.filter(x=>x.key!==d.k);render();break;
   case"usepkg":{const i=S.cart.items.find(x=>x.key===d.k);if(i)i.pkgUse=true;render();break}
   case"clearcart":S.cart=newCart();render();break;
   case"disctype":S.cart.discType=d.t;render();break;
   case"tippct":{const base=S.cart.items.filter(i=>i.staffId===d.s&&!i.pkgUse).reduce((s,i)=>s+i.price*i.qty,0);S.cart.tips[d.s]=r2(base*(+d.p)/100);render();break}
   case"points":{const cl=cartClient();if(S.cart.points)S.cart.points=0;else{const pr=+S.settings.pointsRedeem||100;S.cart.points=Math.floor((+cl.points||0)/pr)*pr}render();break}
   case"pickclient":mClientPicker();break;
   case"cartclient":S.cart.clientId=d.id;closeModal();render();break;
   case"cartnoclient":S.cart.clientId=null;closeModal();render();break;
   case"checkout":mCheckout();break;
   case"paym":PAY.method=d.m;drawPay();break;
   case"quickcash":document.getElementById("payamt").value=d.v;break;
   case"addpay":addPay();break;
   case"rmpay":PAY.payments.splice(+d.i,1);drawPay();break;
   case"finish":finishSale();break;
   case"copytkt":{const tx=document.getElementById("tkt").textContent;try{await navigator.clipboard.writeText(tx);toast("Ticket copiado. Pégalo en WhatsApp o correo.")}catch(err){const r=document.createRange();r.selectNodeContents(document.getElementById("tkt"));const s=getSelection();s.removeAllRanges();s.addRange(r);toast("Ticket seleccionado: cópialo con Ctrl+C")}break}
   case"savetkt":try{await downloads.save({filename:"ticket_"+d.n+".txt",data:document.getElementById("tkt").textContent})}catch(err){if(err&&err.code!=="declined")toast("No se pudo descargar")}break;
   case"viewsale":mReceipt(byId("sales",d.id));break;
   case"voidask":t.outerHTML='<span class="small" style="color:var(--red)">¿Anular esta venta?</span><button class="btn danger" data-act="void" data-id="'+d.id+'">Sí, anular</button>';break;
   case"void":{const s=byId("sales",d.id);if(!s)break;await patch("sales",s.id,{status:"anulada",voidedAt:Date.now()});
     for(const i of s.items||[]){const sv=byId("services",i.sid);if(i.kind==="product"&&sv)await patch("services",sv.id,{stock:(+sv.stock||0)+i.qty})}
     closeModal();toast("Venta anulada. El inventario se devolvió.");break}
   case"openapptlist":mApptList();break;
   case"chargeappt":{const ap=byId("appts",d.id);loadAppt(ap&&ap.codigo?ap.codigo:d.id);break}
   case"agday":S.agDate=addDays(S.agDate,+d.d);render();break;
   case"agtoday":S.agDate=today();render();break;
   case"agstaff":S.agStaff=d.s;render();break;
   case"newappt":mAppt(null,{t:d.t||"09:00",s:d.s});break;
   case"openappt":{const ap=byId("appts",d.id);if(ap&&ap.kind==="bloqueo")modal("Horario bloqueado",'<p>'+esc(ap.note||"Bloqueado")+' · '+ap.time+' · '+ap.dur+' min · '+esc(staffName(ap.staffId))+'</p>','<button class="btn danger" data-act="delappt" data-id="'+ap.id+'">Quitar bloqueo</button><button class="btn" data-act="close">Cerrar</button>');else mAppt(ap&&ap.codigo?ap.codigo:d.id);break}
   case"apstatus":document.getElementById("modalRoot").dataset.status=d.s;document.querySelectorAll("#a_status .chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.s===d.s));break;
   case"saveappt":saveAppt(d.id||null,d.force==="1");break;
   case"delappt":if(t.dataset.sure){await del("appts",d.id);closeModal();toast("Eliminado")}else{t.dataset.sure="1";t.textContent="Confirmar eliminar"}break;
   case"newblock":mBlock();break;
   case"saveblock":await add("appts",{kind:"bloqueo",date:val("b_dt"),time:val("b_tm"),dur:+val("b_du")||60,buffer:0,staffId:val("b_st"),note:val("b_nt"),status:"reservada"});closeModal();toast("Horario bloqueado");break;
   case"newwait":mWait();break;
   case"savewait":if(!val("w_n")){toast("Escribe el nombre");break}await add("waitlist",{name:val("w_n"),phone:val("w_p"),service:val("w_s"),pref:val("w_pr"),ts:Date.now()});closeModal();break;
   case"waitdel":await del("waitlist",d.id);break;
   case"waitbook":{const w=byId("waitlist",d.id);mAppt(null,{t:"09:00",s:"",clientName:w.name,phone:w.phone,service:w.service});await del("waitlist",d.id);break}
   case"newclient":mClient(null,d.from);break;
   case"editclient":mClient(d.id);break;
   case"saveclient":saveClient(d.id||null,d.from);break;
   case"delclient":if(t.dataset.sure){await del("clients",d.id);S.cSel=null;closeModal();toast("Cliente eliminado")}else{t.dataset.sure="1";t.textContent="Confirmar eliminar"}break;
   case"selclient":S.cSel=d.id;render();break;
   case"sellclient":S.cart.clientId=d.id;S.view="venta";render();break;
   case"bookclient":{const c=byId("clients",d.id);S.view="agenda";render();mAppt(null,{t:"09:00",s:(c.prefs||{}).staffId||"",clientId:c.id,clientName:c.name,phone:c.phone});break}
   case"cattab":S.catTab=d.t;render();break;
   case"newsvc":mService(null);break;
   case"editsvc":mService(d.id);break;
   case"savesvc":saveService(d.id||null,d.k);break;
   case"delsvc":if(t.dataset.sure){await del("services",d.id);closeModal();toast("Eliminado")}else{t.dataset.sure="1";t.textContent="Confirmar eliminar"}break;
   case"newstaff":mStaff(null);break;
   case"editstaff":mStaff(d.id);break;
   case"swatch":document.getElementById("t_color").value=d.c;document.querySelectorAll("#swatches .swatch").forEach(s=>s.setAttribute("aria-pressed",s.dataset.c===d.c));break;
   case"savestaff":{const n=val("t_name");if(!n){toast("Escribe el nombre");break}const cur=d.id?byId("staff",d.id):{};const x={...cur,name:n,role:val("t_role"),commission:+val("t_com")||0,retailCommission:+val("t_rcom")||0,phone:val("t_phone"),color:val("t_color"),active:document.getElementById("t_act").checked};if(d.id)await put("staff",d.id,x);else await add("staff",x);closeModal();toast("Guardado");break}
   case"delstaff":if(t.dataset.sure){await del("staff",d.id);if(S.agStaff===d.id)S.agStaff="";closeModal();toast("Terapeuta eliminada. Sus citas pasan a Sin asignar.")}else{t.dataset.sure="1";t.textContent="Confirmar eliminar"}break;
   case"rep":S.rep=d.r;render();break;
   case"csv":exportCSV();break;
  }
});
document.addEventListener("input",e=>{
  const t=e.target;const k=t.dataset.chg;if(!k)return;
  if(k==="posq"){S.posQ=t.value;render()}
  else if(k==="cq"){S.cQ=t.value;render()}
  else if(k==="pq"){fillPicker(t.value)}
  else if(k==="disc"){S.cart.discVal=+t.value||0;clearTimeout(t._t);t._t=setTimeout(render,350)}
  else if(k==="tip"){S.cart.tips[t.dataset.s]=+t.value||0;clearTimeout(t._t);t._t=setTimeout(render,350)}
  else if(k==="cnote"){S.cart.note=t.value}
  else if(k==="gcamt"){const i=S.cart.items.find(x=>x.key===t.dataset.k);if(i){i.price=r2(t.value);clearTimeout(t._t);t._t=setTimeout(render,450)}}
  else if(k==="count"){const[from,to]=repRange();const ok=S.sales.filter(s=>s.status!=="anulada"&&today(s.ts)>=from&&today(s.ts)<=to);const c=cashFor(from,to,ok);const dc=(+val("cnt_crc")||0)-c.crc,du=(+val("cnt_usd")||0)-c.usd;
    document.getElementById("cashdiff").innerHTML='Diferencia: <b class="num" style="color:'+(Math.abs(dc)<1?"var(--sage)":"var(--red)")+'">'+(dc>=0?"+":"")+crcRaw(dc)+'</b> · <b class="num" style="color:'+(Math.abs(du)<0.01?"var(--sage)":"var(--red)")+'">'+(du>=0?"+":"")+usd(du)+'</b>'}
});
document.addEventListener("change",e=>{
  const t=e.target;const k=t.dataset.chg;if(!k)return;
  if(k==="itemstaff"){const i=S.cart.items.find(x=>x.key===t.dataset.k);if(i)i.staffId=t.value;render()}
  else if(k==="agdate"){S.agDate=t.value||today();render()}
  else if(k==="rf"){S.repFrom=t.value;render()}else if(k==="rt"){S.repTo=t.value;render()}
});
document.addEventListener("submit",async e=>{
  if(e.target.id!=="setform")return;e.preventDefault();if(!S.canEdit){toast("Solo las administradoras pueden cambiar los ajustes");return}const f=new FormData(e.target);const o={};f.forEach((v,k)=>o[k]=v);
  ["rate","taxPct","slot","depositPct","pointsPerUSD","pointsRedeem","pointsValue"].forEach(k=>o[k]=+o[k]||0);
  o.rooms=String(o.rooms||"").split(",").map(s=>s.trim()).filter(Boolean);
  await saveSettings(o);toast("Ajustes guardados");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.querySelector("#modalRoot .scrim"))closeModal()});

/* ---------- arranque ---------- */
rebuild();render();boot();
if("serviceWorker" in navigator)window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});
setInterval(()=>{if(S.view==="agenda"&&!document.querySelector("#modalRoot .scrim"))render()},60000);
})();
