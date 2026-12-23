/* Ponte com a Central: a conversa da Central abre este app embutido e manda pedidos.
   Só responde a pedidos com a chave guardada em ponte/chave no banco deste app. */
(async()=>{
const e=await window.claude?.use?.('embed').catch(()=>null);if(!e?.onInput)return;
let db,chave;const feitos=new Set();let fila=Promise.resolve();
const txt=(v,m=4000)=>String(v??'').trim().slice(0,m);
const sem=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const falta=m=>{throw new Error(m)};
const todos=async c=>(await db.collection(c).get()).docs.map(d=>({...d.data(),id:d.id}));
const um=async p=>{const s=await db.doc(p).get();return s.exists?{...s.data()}:null};
const id=v=>/^[\w.~:@+-]{1,120}$/.test(String(v||''))?String(v):falta('id inválido');
/* cria: ids "cv…" marcam o que nasceu na conversa, e só isso pode ser apagado pelo desfazer */
const cria=async(c,pid,d)=>{const p=c+'/cv'+pid;await db.doc(p).set(d);return {p,antes:null}};
const muda=async(p,d)=>{const a=await um(p)||falta('Não encontrei esse item.');const antes={};for(const k in d)antes[k]=a[k]??null;await db.doc(p).update(d);return {p,antes}};
const OPS={/*OPS*/};
OPS.desfazer=async({u})=>{for(const x of (Array.isArray(u)?u:[]).slice().reverse()){const [c,i]=String(x.p).split('/');if(!COLS.includes(c))falta('Não dá para desfazer isso.');id(i);
 if(x.antes===null){if(!i.startsWith('cv'))falta('Não dá para desfazer isso.');await db.doc(c+'/'+i).delete()}else await db.doc(c+'/'+i).update(x.antes)}return {desfeito:true}};
async function trata(p){
 if(!p||typeof p!=='object'||!/^[a-z0-9]{6,40}$/.test(p.id||'')||feitos.has(p.id)||!(Math.abs(Date.now()-p.em)<120000))return;
 try{db??=await window.claude.use('db');chave=(await um('ponte/chave'))?.k}catch{return}
 if(!chave||p.k!==chave||feitos.has(p.id))return;feitos.add(p.id);
 try{if(!Object.hasOwn(OPS,p.op))falta('Pedido desconhecido');e.emit({id:p.id,ok:true,r:await OPS[p.op](p.a||{},p.id)})}
 catch(x){e.emit({id:p.id,ok:false,erro:String(x?.message||x?.code||x).slice(0,200)})}
}
const poe=p=>{fila=fila.then(()=>trata(p)).catch(()=>{})};
e.onInput(poe);poe(await e.input());
})();
