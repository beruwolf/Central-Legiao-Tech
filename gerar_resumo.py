# Gera o documento resumo/atual da Central a partir dos exports (db_list as_file) dos 3 apps.
# Uso: python3 -I gerar_resumo.py ORCAMENTOS.txt CLIENTES.txt CARDS.txt DATA(AAAA-MM-DD) > resumo.json
import json,sys,collections,datetime
def load(f):
  out=[]
  for line in open(f):
    i=line.find('{')
    if i<0: continue
    try: out.append(json.loads(line[i:]))
    except Exception: pass
  return out
def br(iso): return iso[8:10]+'/'+iso[5:7] if iso else ''
orc,cli,cards=[load(f) for f in sys.argv[1:4]]
hoje=sys.argv[4]
def cnt(c,order=None):
  items=c.most_common() if not order else [(k,c[k]) for k in order if c.get(k)]
  return items
# Orçamentos
oc=collections.Counter(x['data'].get('status') or 'Sem status' for x in orc)
CATN={'automacao':'Automação','redes':'Redes','motorizacao':'Cortinas e persianas','acesso':'Controle de acesso','audio':'Áudio e vídeo','cftv':'CFTV','outros':'Outros'}
TIPO={'completo':'Completo','inloco':'Em loco','remoto':'Remoto'}
def oque(d):
  t=(d.get('pacoteTit') or '').strip() or (d.get('ident') or '').strip()
  if not t: t=', '.join(CATN.get(c,c) for c in (d.get('categorias') or []))
  tp=TIPO.get(d.get('tipo'),'')
  return ' · '.join(x for x in [tp,t] if x)
def cid(d): return (d.get('cidade') or '').strip().strip('()').strip()
rec=[]
for x in sorted(orc,key=lambda y:y['updatedAt'],reverse=True)[:4]:
  d=x['data'];rec.append({'t':d.get('cliente') or 'Sem nome','c':cid(d),'o':oque(d),'s':d.get('status') or '','d':br(x['updatedAt'])})
env=[]
for x in orc:
  d=x['data']
  if d.get('status')!='Enviado': continue
  ms=int(d.get('atualizado') or 0)
  dt=(datetime.datetime.fromtimestamp(ms/1000,datetime.timezone.utc)-datetime.timedelta(hours=3)) if ms else datetime.datetime.fromisoformat(x['updatedAt'][:19])
  env.append({'t':d.get('cliente') or 'Sem nome','c':cid(d),'o':oque(d),'iso':dt.strftime('%Y-%m-%d')})
env.sort(key=lambda e:e['iso'])
O={'total':len(orc),'partes':[[k,v] for k,v in cnt(oc)],'recentes':rec,'enviados':env}
# Clientes
cc=collections.Counter(x['data'].get('etapa') or 'Sem etapa' for x in cli)
rec=[{'t':x['data'].get('nome'),'s':x['data'].get('etapa') or '','d':br(x['data'].get('ultima',''))} for x in sorted(cli,key=lambda y:y['data'].get('ultima') or '',reverse=True)[:3]]
C={'total':len(cli),'partes':[[k,v] for k,v in cnt(cc)],'recentes':rec}
# Conteúdo
nm={'ideia':'Ideias','roteiro':'Roteiro','gravar':'Gravar','editar':'Editar','publicado':'Publicados'}
kc=collections.Counter(x['data'].get('stage') for x in cards)
rec=[]
for x in sorted(cards,key=lambda y:int(y['data'].get('touched') or 0),reverse=True)[:3]:
  t=int(x['data'].get('touched') or 0)/1000
  dd=datetime.datetime.fromtimestamp(t,datetime.timezone.utc)-datetime.timedelta(hours=3)
  rec.append({'t':x['data'].get('title'),'s':nm.get(x['data'].get('stage'),x['data'].get('stage') or ''),'d':dd.strftime('%d/%m')})
K={'total':len(cards),'partes':[[nm.get(k,k),kc[k]] for k in ['ideia','roteiro','gravar','editar','publicado'] if kc.get(k)],'recentes':rec}
print(json.dumps({'orcamentos':O,'clientes':C,'conteudo':K,'em':hoje},ensure_ascii=False))
