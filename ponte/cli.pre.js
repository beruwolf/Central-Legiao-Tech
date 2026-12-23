const COLS=['clientes','notas','visitas','cobrancas'];
const ETAPAS=["Revisar pontos","Entregue o Projeto","Visita para configurar","Instalando dispositivos, configuração e suporte","Visitarmos para fazer revisão e gravar","PAUSADOS - PENDÊNCIA","Sumiram"];
const NOME=c=>String(c.nome||'').replace(/\s*\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/,'').replace(/\*\*/g,'').trim();
const DIA=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const dia=v=>/^\d{4}-\d\d-\d\d$/.test(v||'')?v:falta('Data deve ser AAAA-MM-DD.');
const cli=async i=>await um('clientes/'+id(i))||falta('Cliente não encontrado. Use a lista de clientes para pegar o id.');
const toca=i=>db.doc('clientes/'+i).update({mexido:new Date().toISOString()}).catch(()=>{});
