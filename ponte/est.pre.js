const COLS=['cards'],FASES=['ideia','roteiro','gravar','editar','publicado'],FORM=['reels','youtube','ambos'],FUN=['topo','meio','fundo'],TIP=['impactante','review','duvida','tutorial','problema'];
const campos=x=>{const d={},em=(k,v,l)=>{if(v==null||v==='')return;if(!l.includes(v))falta(k+': '+l.join(', '));d[k]=v};em('stage',x.fase,FASES);em('formato',x.formato,FORM);em('funil',x.funil,FUN);em('tipo',x.tipo,TIP);
 if(x.titulo)d.title=txt(x.titulo,200);if(x.palavra_chave!=null)d.kw=txt(x.palavra_chave,120);if(x.foco!=null)d.foco=!!x.foco;return d};
