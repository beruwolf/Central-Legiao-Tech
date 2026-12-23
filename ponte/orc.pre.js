const COLS=['orcamentos'],STATUS=['Rascunho','Enviado','Aprovado','Perdido'],TIPOS=['completo','inloco','remoto'];
const A=async()=>{for(let i=0;i<150;i++){const a=window.lgOrc;if(a&&a.pronto())return a;await new Promise(r=>setTimeout(r,200))}falta('O app de orçamentos não terminou de carregar.')};
const pega=(a,i)=>a.S.orcs[id(i)]||falta('Orçamento não encontrado. Use listar para pegar o id.');
const tot=(a,o)=>{try{const c=a.calc(a.normOrc(a.clone(o)));return {total:Math.round(c.total*100)/100,com_todo_material:Math.round(c.totalComMat*100)/100}}catch{return null}};
const quem=o=>(o.cliente||'Sem nome')+(o.pacoteTit?' · '+o.pacoteTit:'');
const grava=async(a,o,d)=>{const antes={};for(const k in d)antes[k]=o[k]===undefined?null:a.clone(o[k]);const n={...a.clone(o),...d,atualizado:Date.now()};delete n.id;await db.doc('orcamentos/'+o.id).set(n);a.solta(o.id);return {p:'orcamentos/'+o.id,antes}};
