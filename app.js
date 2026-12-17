/* Lógica de la app de balonmano */
{
/* ---------- estado ---------- */
const $=i=>document.getElementById(i);
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TODAY=ymd(new Date());
let S={H:180,W:75,C:'m',pos:'lateral',lvl:'m',days:[],done:{},logs:{},marks:{}};
try{const o=JSON.parse(localStorage.getItem('bm2')||'null');if(o)S={...S,...o};else{const me=JSON.parse(localStorage.getItem('bm-me')||'null');if(me){S.H=me.H;S.W=me.W;S.C=me.C}const p=localStorage.getItem('bm-pos');if(p)S.pos=p}}catch(e){}
const save=()=>{try{localStorage.setItem('bm2',JSON.stringify(S))}catch(e){}};
let view='inicio',tab='sp',ctab='antes',A=null;
const P=()=>POS.find(p=>p.id===S.pos)||POS[2];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const TWO=id=>id==='lateral'||id==='central';
function analyze(){
 const pos=P(),ref=REF[pos.id]-(S.C==='f'?13:0),imc=S.W/((S.H/100)**2);
 const hc=S.H<ref-7?'bajo':S.H>ref+4?'alto':'medio',bc=imc<20.5?'ligero':imc>26?'pesado':'medio';
 const auto=S.H<ref-4?'bajo':'alto',sty=TWO(pos.id)?((S.sty||{})[pos.id]||auto):null;
 const pk=sty?pos.id+'_'+sty:pos.id,pr=PROF[pk];
 const t=HT[pos.id][sty||hc]||{y:[],n:[]};
 let y=[...t.y],n=[...t.n],adj={},eg=[],es=[],tip='';
 if(!sty){if(hc==='bajo'){adj.Agilidad=12;adj.Arrancada=10;adj.Lanzamiento=-15}if(hc==='alto'){adj.Lanzamiento=8}}
 if(bc==='ligero'){adj.Fuerza=15;adj.Contacto=10;y.push('Ganar peso y músculo para aguantar los choques');n.push('Entrar en la lucha cuerpo a cuerpo sin haber ganado fuerza');if(!pr.gym.includes('farmer'))eg.push('farmer');
  tip=(pos.id==='pivote'?'<b>Como pivote necesitas ser muy grande y fuerte: ahora mismo es tu prioridad número uno.</b> ':'')+'<b>Objetivo: ganar peso y músculo.</b> En los ejercicios marcados ya te he puesto 8-12 repeticiones. Sube el peso poco a poco, come suficiente con proteína en cada comida (huevos, carne, pescado, legumbres, lácteos) y duerme bien.'}
 if(bc==='pesado'){adj.Agilidad=12;adj.Velocidad=10;adj.Arrancada=8;y.push('Usar tu peso para ganar la posición');n.push('Jugar al ritmo de otros sin preparar tu resistencia');es.push('interv','land');
  tip='<b>Objetivo: ser más rápido y aguantar más.</b> Mantén la fuerza pero da prioridad a la agilidad y la resistencia. Te he añadido intervalos y caídas de salto para proteger rodillas y tobillos.'}
 if(bc==='medio'&&hc==='medio')y.push('Un juego completo: tu físico encaja bien con la posición');
 return {hc,bc,sty,auto,pr,y,n,adj,eg,es,tip,
  title:pr.st,
  txt:`Con ${S.H} cm y ${S.W} kg eres ${{bajo:'más bajo de lo habitual',medio:'de altura típica',alto:'más alto de lo habitual'}[hc]} para ${pos.n.toLowerCase()} y ${{ligero:'ligero',medio:'de peso equilibrado',pesado:'fuerte y pesado'}[bc]}.`,
  tags:[{bajo:'Bajo para la posición',medio:'Altura media',alto:'Alto para la posición'}[hc],{ligero:'Ligero',medio:'Peso equilibrado',pesado:'Fuerte / pesado'}[bc],'Nivel '+LV[S.lvl].n.toLowerCase()]};
}
const GL=()=>[...A.pr.gym,...A.eg],SL=()=>[...A.es,...A.pr.sp],TL=()=>A.pr.tec;
const src=id=>EX[id]?EX:SP[id]?SP:TEC;
function dose(id){const e=src(id)[id],st=Math.max(2,e.st+LV[S.lvl].d);let r=e.r;
 if(A.bc==='ligero'&&e.hy)r=r.includes('por')?'10-12 '+r.slice(r.indexOf('por')):'8-12';
 return {st,r,txt:`${st} × ${r} · descanso ${e.rest>=60&&e.rest%60===0?e.rest/60+' min':e.rest+' s'}`};}
function planDays(){const s=SL(),t=TL(),h=Math.ceil(s.length/2);return[
 {n:'Sesión 1',t:'Velocidad y arrancada',c:'',it:[...s.slice(0,h),t[0]]},
 {n:'Sesión 2',t:'Técnica en pista',c:'b',it:t.slice(1)},
 {n:'Sesión 3',t:'Potencia y específico',c:'c',it:[...s.slice(h),t[0]]}];}
function trained(d){if(!S.days.includes(d)){S.days.push(d);save()}}

/* ---------- semana y racha ---------- */
function monday(d){const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function weekCount(m){let c=0;for(let i=0;i<7;i++){const x=new Date(m);x.setDate(m.getDate()+i);if(S.days.includes(ymd(x)))c++}return c}
function streak(){const g=LV[S.lvl].g;let m=monday(new Date()),s=weekCount(m)>=g?1:0;for(let k=0;k<200;k++){m.setDate(m.getDate()-7);if(weekCount(m)>=g)s++;else break}return s}

/* ---------- render ---------- */
function rInicio(){
 const pos=P();
 $('toks').innerHTML=POS.flatMap(p=>[{x:p.x,y:p.y},...(p.alt||[])].map(c=>`<g class="tok${p===pos?' on':''}" data-p="${p.id}" tabindex="0" role="button" aria-label="${p.n}"><circle cx="${c.x}" cy="${c.y}" r="22"/><text x="${c.x}" y="${c.y}">${p.ab}</text></g>`)).join('');
 $('chips').innerHTML=POS.map(p=>`<button data-p="${p.id}" class="${p===pos?'on':''}">${p.n}</button>`).join('');
 $('h').value=S.H;$('w').value=S.W;$('hO').textContent=S.H;$('wO').textContent=S.W;
 document.querySelectorAll('#cat button').forEach(b=>b.classList.toggle('on',b.dataset.c===S.C));
 document.querySelectorAll('#lvl button').forEach(b=>b.classList.toggle('on',b.dataset.l===S.lvl));
 const bdy=BD();$('bodies').innerHTML=BODY.map(b=>`<button data-b="${b.id}" class="${b.id===bdy.id?'on':''}" aria-label="${b.n}">${sil(b,b.id===bdy.id)}${b.n}</button>`).join('');$('bd').value=BODY.indexOf(bdy);$('bdesc').textContent=bdy.d;
 $('pName').innerHTML='Eres <span>'+A.pr.st.toLowerCase()+'</span>';
 $('pRole').textContent=A.pr.role;
 const wc=weekCount(monday(new Date())),g=LV[S.lvl].g;
 $('ctaT').textContent=S.days.includes(TODAY)?'¡Hoy ya has entrenado!':wc>=g?'Objetivo semanal cumplido':'Te quedan '+(g-wc)+' entrenos esta semana';
 $('ctaP').textContent='Racha: '+streak()+' semanas seguidas cumpliendo';
 $('game').innerHTML=`<div class="top"><h3>Tu juego: ${A.title.toLowerCase()}</h3><p>${A.txt}</p><div class="tags">${A.tags.map(t=>`<span>${t}</span>`).join('')}</div>${A.sty?`<button class="btn ghost swap" data-sty="${A.sty==='alto'?'bajo':'alto'}">Cambiar a ${pos.n.toLowerCase()} ${A.sty==='alto'?'fintador':'tirador'}</button>`:''}</div>
 <div class="cols"><div class="col yes"><h4>Basa tu juego en</h4><ul>${A.y.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="col no"><h4>No abuses de</h4><ul>${A.n.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
 <div class="note">Comparado con jugadores adultos de ${S.C==='f'?'categoría femenina':'categoría masculina'}. Si todavía estás creciendo, tómalo como orientación.</div>`;
 $('game').querySelector('.tags').insertAdjacentHTML('beforeend',`<span>Objetivo: ${BD().n.toLowerCase()}</span>`);
 const bars=A.pr.bars.map(b=>[b[0],Math.max(20,Math.min(100,b[1]+(A.adj[b[0]]||0)))]).sort((a,b)=>b[1]-a[1]);
 $('bars').innerHTML=bars.map(b=>`<div class="bar"><span>${b[0]}</span><div class="track"><div class="fill" style="width:${b[1]}%"></div></div><b>${b[1]}</b></div>`).join('');
 $('keys').innerHTML=A.pr.keys.map(k=>`<span>${k}</span>`).join('');
}
function card(id,DD){
 const kind=EX[id]?'gym':SP[id]?'sp':'tec',e=src(id)[id],D=DD||dose(id),L=(S.logs[id]||[]).slice(-1)[0];
 const log=kind==='gym'&&!e.t?`<div class="logr"><label>Peso (kg)<input id="k-${id}" type="number" inputmode="decimal" step="0.5" min="0" placeholder="${L&&L.kg?L.kg:''}"></label><label>Repeticiones<input id="r-${id}" type="number" inputmode="numeric" min="1" placeholder="${parseInt(D.r)||''}"></label><button class="btn" data-log="${id}">Apuntar</button></div><div class="last" id="l-${id}">${L?`Última vez: ${L.kg?L.kg+' kg × ':''}${L.reps} reps (${L.d.slice(8)}/${L.d.slice(5,7)})`:'Apunta tu serie para ver tu progreso.'}</div>`:'';
 return `<details class="ex ${kind}"><summary><div class="ic">${IC[kind]}</div><div><h3>${e.n}</h3><div class="dose">${D.txt}</div></div><span class="chev">${IC.chev}</span></summary>
 <div class="body"><div class="why"><b>Por qué:</b> ${e.w}</div><div class="mus">${e.m.map(m=>`<span>${m}</span>`).join('')}</div><ol>${e.s.map(s=>`<li>${s}</li>`).join('')}</ol>${log}</div></details>`;
}
function rEntrenar(){
 const pos=P(),m=monday(new Date()),g=LV[S.lvl].g;
 $('eSub').textContent=A.pr.st+' · nivel '+LV[S.lvl].n.toLowerCase();
 $('week').innerHTML=['L','M','X','J','V','S','D'].map((l,i)=>{const x=new Date(m);x.setDate(m.getDate()+i);const k=ymd(x);return `<div class="wd${S.days.includes(k)?' ok':''}${k===TODAY?' today':''}">${l}<i>${S.days.includes(k)?'✓':x.getDate()}</i></div>`}).join('');
 $('wk').textContent=`${weekCount(m)}/${g} entrenos · racha ${streak()} sem.`;
 $('days').innerHTML=planDays().map((d,i)=>{const mins=Math.round(d.it.reduce((a,id)=>{const e=src(id)[id];return a+dose(id).st*((e.t||40)+e.rest)},0)/60)+10;
  return `<div class="card day ${d.c}"><h3>${d.n} · ${d.t}</h3><span class="dose">${d.it.length} ejercicios · unos ${mins} min</span><ul>${d.it.map(id=>`<li>${src(id)[id].n}</li>`).join('')}</ul><button class="btn${d.c==='b'?' or':''}" data-run="${i}">Empezar entreno guiado</button></div>`}).join('')+
  `<p class="dose" style="margin:0">Hazlas en días distintos al gimnasio de pierna, siempre descansado. El día antes del partido, solo la Sesión 2 y suave.</p>`;
 document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
 if(tab==='gym')tab='sp';
 $('list').innerHTML=(tab==='tec'?'<p class="dose" style="margin:0 0 4px">En el pabellón, con balón y, si puedes, con compañeros y portero.</p>':'')+({sp:SL,tec:TL}[tab])().map(card).join('');
}
function wlist(arr){return `<div class="card wl">${arr.map(w=>`<div class="wi"><div class="s">${w[1]>=60?Math.round(w[1]/60*10)/10+"'":w[1]+'"'}</div><div><b>${w[0]}</b><span>${w[2]}</span></div></div>`).join('')}</div>`}
const warmList=()=>[...WARM,...(S.pos==='portero'?WARM_P:WARM_T)];
const coolList=()=>[...COOL,...(S.pos==='portero'?[]:COOL_T)];
function rCalentar(){
 document.querySelectorAll('[data-ct]').forEach(b=>b.classList.toggle('on',b.dataset.ct===ctab));
 const tot=a=>Math.round(a.reduce((s,w)=>s+w[1],0)/60);
 if(ctab==='antes'){const a=warmList();$('cview').innerHTML=`<div class="rt"><div><h3>Calentamiento</h3><span class="dose">${a.length} ejercicios · ${tot(a)} min · adaptado a ${P().n.toLowerCase()}</span></div><button class="btn or" data-warm="antes">Empezar guiado</button></div>${wlist(a)}`}
 else if(ctab==='despues'){const a=coolList();$('cview').innerHTML=`<div class="rt"><div><h3>Estiramientos</h3><span class="dose">${a.length} ejercicios · ${tot(a)} min · después de entrenar</span></div><button class="btn" data-warm="despues">Empezar guiado</button></div>${wlist(a)}<p class="dose">Estira suave, sin rebotes y sin dolor. Respira lento.</p>`}
 else $('cview').innerHTML=`<h3 class="sub" style="margin-top:0">Zonas a proteger de ${P().n.toLowerCase()}</h3><div class="risk">${PREV[S.pos].map(r=>`<div class="card"><h4>${r[0]}</h4><p>${r[1]}</p><b>Qué hacer:</b> ${r[2]}</div>`).join('')}</div><p class="dose" style="margin-top:14px">Si un dolor no se va en unos días, o duele al apoyar o al lanzar, para y consulta con un fisioterapeuta o médico.</p>`;
}
function chart(svg,pts,low){
 const draw=()=>{const W=svg.clientWidth||320,H=180,p=28;if(pts.length<2){svg.innerHTML=`<text x="${W/2}" y="90" text-anchor="middle" fill="currentColor" opacity=".6" font-size="14">Apunta al menos 2 registros para ver la gráfica</text>`;return}
  const v=pts.map(x=>x.v),mn=Math.min(...v),mx=Math.max(...v),rg=(mx-mn)||1;
  const X=i=>p+i*(W-2*p)/(pts.length-1),Y=x=>H-p-(x-mn)/rg*(H-2*p);
  const d=pts.map((x,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(x.v).toFixed(1)).join('');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.innerHTML=`<line x1="${p}" x2="${W-p}" y1="${H-p}" y2="${H-p}" stroke="currentColor" opacity=".15"/><path d="${d}" fill="none" stroke="#ff8a3d" stroke-width="3" stroke-linejoin="round"/>`+
   pts.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x.v)}" r="4.5" fill="#1f4fd8"/>`).join('')+
   `<text x="${X(0)}" y="${Y(pts[0].v)-10}" font-size="12" fill="currentColor" text-anchor="start">${pts[0].v}</text><text x="${X(pts.length-1)}" y="${Y(pts[pts.length-1].v)-10}" font-size="13" font-weight="700" fill="currentColor" text-anchor="end">${pts[pts.length-1].v}</text>`};
 const ro=new ResizeObserver(draw);ro.observe(svg);draw();
}
function rProgreso(){
 const now=new Date(),mo=S.days.filter(d=>d.slice(0,7)===TODAY.slice(0,7)).length;
 $('stats').innerHTML=`<div class="card stat or"><b>${streak()}</b><span>semanas de racha</span></div><div class="card stat"><b>${weekCount(monday(now))}/${LV[S.lvl].g}</b><span>esta semana</span></div><div class="card stat"><b>${mo}</b><span>días este mes</span></div>`;
 if(!$('tSel').options.length)$('tSel').innerHTML=TESTS.map(t=>`<option value="${t.id}">${t.n} (${t.u})</option>`).join('');
 const t=TESTS.find(x=>x.id===$('tSel').value)||TESTS[0],M=S.marks[t.id]||[];
 $('tHow').textContent=t.how+(t.low?' Menos es mejor.':' Más es mejor.');
 const best=M.length?(t.low?Math.min(...M.map(x=>x.v)):Math.max(...M.map(x=>x.v))):null;
 const ch=M.length>1?Math.round((M[M.length-1].v-M[0].v)*100)/100:null;
 $('tOut').innerHTML=M.length?`<div class="big"><div>Mejor marca<b>${best} ${t.u}</b></div><div>Último<b>${M[M.length-1].v} ${t.u}</b></div>${ch!==null?`<div>Desde el principio<b style="color:${(t.low?ch<0:ch>0)?'var(--ok)':ch===0?'inherit':'var(--bad)'}">${ch>0?'+':''}${String(ch).replace('.',',')} ${t.u}</b></div>`:''}</div><svg class="chart" id="tC"></svg>`:'<p class="empty">Todavía no has apuntado ninguna marca en esta prueba.</p>';
 if(M.length)chart($('tC'),M,t.low);
 const ids=[...new Set([...Object.keys(S.logs).filter(k=>EX[k]&&S.logs[k].length),...routineIds().filter(k=>!EX[k].t)])];
 const cur=$('lSel').value;
 $('lSel').innerHTML=ids.map(k=>`<option value="${k}">${EX[k].n}${S.logs[k]&&S.logs[k].length?' · '+S.logs[k].length+' series':''}</option>`).join('');
 if(ids.includes(cur))$('lSel').value=cur;else{const f=ids.find(k=>S.logs[k]&&S.logs[k].length);if(f)$('lSel').value=f}
 const Lg=S.logs[$('lSel').value]||[];
 if(!Lg.length){$('lOut').innerHTML='<p class="empty">Sin series apuntadas. Apúntalas en el entreno guiado o desde cada ejercicio en Entrenar.</p>';return}
 const by={};Lg.forEach(x=>{const v=x.kg||x.reps;if(!by[x.d]||v>by[x.d])by[x.d]=v});
 const pts=Object.keys(by).sort().map(d=>({d,v:by[d]})),kg=Lg.some(x=>x.kg);
 $('lOut').innerHTML=`<div class="big"><div>Mejor ${kg?'peso':'repeticiones'}<b>${Math.max(...pts.map(x=>x.v))}${kg?' kg':''}</b></div><div>Series apuntadas<b>${Lg.length}</b></div></div><svg class="chart" id="lC"></svg><ul class="hist">${Lg.slice(-5).reverse().map(x=>`<li><span>${x.d.slice(8)}/${x.d.slice(5,7)}</span><b>${x.kg?x.kg+' kg × ':''}${x.reps} reps</b></li>`).join('')}</ul>`;
 chart($('lC'),pts);
}
function render(){A=analyze();
 document.querySelectorAll('.pg').forEach(p=>p.classList.toggle('on',p.id==='p-'+view));
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
 ({inicio:rInicio,entrenar:rEntrenar,gym:rGym,comida:rComida,calentar:rCalentar,progreso:rProgreso})[view]();}
function go(v){view=v;if(location.hash.slice(1)!==v)history.replaceState(null,'','#'+v);render();scrollTo(0,0)}


/* ---------- físico deseado ---------- */
const BODY=[
 {id:'fibra',n:'Delgado y definido',d:'Ligero, rápido y marcado: fibroso, con poca grasa.',w:.78,def:1},
 {id:'atleta',n:'Grande, ancho y definido',d:'Espalda y hombros anchos, potente y marcado.',w:1.08,def:1},
 {id:'fuerza',n:'Muy grande y fuerte',d:'Máxima fuerza y masa, aunque se marque menos.',w:1.32,def:0}];
const BD=()=>BODY.find(b=>b.id===S.body)||BODY.find(b=>b.id===({pivote:'fuerza',extremo:'fibra'}[S.pos]||'atleta'));
function sil(b,on){const k=b.w,c=on?'#ff6a2b':'#fff',sh=20*k,ws=13*k*.95,lg=7.5*Math.min(k,1.2),ar=5.5*k;
 const ab=b.def?`<path d="M40 40v22M34 46h12M34 53h12" stroke="${on?'#fff':'#1530c8'}" stroke-width="1.6" opacity=".7"/>`:'';
 return `<svg viewBox="0 0 80 112" aria-hidden="true"><circle cx="40" cy="12" r="8.5" fill="${c}"/>
 <path d="M${40-sh} 25 Q40 21 ${40+sh} 25 L${40+ws} 66 L${40-ws} 66Z" fill="${c}"/>
 <path d="M${40-sh+1} 27 L${40-sh-ar} 62" stroke="${c}" stroke-width="${ar*1.6}" stroke-linecap="round"/><path d="M${40+sh-1} 27 L${40+sh+ar} 62" stroke="${c}" stroke-width="${ar*1.6}" stroke-linecap="round"/>
 <path d="M${40-ws+lg*.6} 64 L${40-lg*.9} 106" stroke="${c}" stroke-width="${lg*1.5}" stroke-linecap="round"/><path d="M${40+ws-lg*.6} 64 L${40+lg*.9} 106" stroke="${c}" stroke-width="${lg*1.5}" stroke-linecap="round"/>${ab}</svg>`}

/* ---------- objetivo de gimnasio ---------- */
function GOAL(){const b=BD(),bc=A.bc;
 const gain=bc==='ligero'&&b.id!=='fibra', cut=bc==='pesado'&&b.id!=='fuerza';
 let main,acc,title,txt,rules=[],fin='';
 if(b.id==='fuerza'||gain){main=[5,'4-6',150];acc=[4,'6-8',90]}
 else if(b.id==='atleta'){main=[4,'6-8',120];acc=[3,'8-12',75]}
 else {main=[4,'8-10',75];acc=[3,'12-15',45]}
 if(cut){acc=[3,'12-15',45];fin='Al acabar: 10 minutos de intervalos (30 s rápido, 30 s suave) en bici o corriendo.'}
 if(b.id==='fibra')fin=fin||'Al acabar: 8 minutos de intervalos (30 s rápido, 30 s suave). Te ayudan a marcarte sin perder velocidad.';
 if(gain){title='Ganar peso y fuerza';txt=`Estás ligero para ${A.pr.st.toLowerCase()}${b.id==='fuerza'?' y quieres ser muy grande y fuerte':''}: menos repeticiones y el máximo peso que puedas mover con buena técnica.`;
  rules=['Ejercicio principal de cada día: 4-6 repeticiones con mucho peso.','Descansa 2-3 minutos entre series para poder mover el máximo.','Sube el peso en cuanto completes todas las repeticiones.','Sin comer más no ganarás peso: mira la pestaña Comida.']}
 else if(b.id==='fuerza'){title='Fuerza y masa';txt='Quieres ser muy grande y fuerte: series cortas y pesadas en los ejercicios básicos.';
  rules=['Básicos pesados a 4-6 repeticiones.','Descansos largos (2-3 min) en los principales.','Accesorios a 6-8 repeticiones.','Come abundante y duerme 8-9 horas.']}
 else if(b.id==='atleta'){title=cut?'Músculo y definición':'Músculo y potencia';txt='Grande, ancho y definido: mezcla de peso alto en los básicos y volumen en el resto.';
  rules=['Principales a 6-8 repeticiones, pesados.','Accesorios a 8-12 repeticiones, controlados.','Descansos de 1-2 minutos.',cut?'Intervalos al final para bajar grasa.':'Come suficiente proteína en cada comida.']}
 else {title='Definición y velocidad';txt='Delgado y definido: más repeticiones, descansos cortos y algo de cardio por intervalos.';
  rules=['Principales a 8-10 repeticiones.','Accesorios a 12-15 con descansos cortos (45 s).','Mueve el peso rápido en la subida: no pierdes velocidad.',bc==='ligero'?'Ya eres ligero: no comas menos, solo más limpio.':'Cuida la comida más que el peso que levantas.']}
 if(S.lvl==='p'){main=[main[0]-1,main[1]==='4-6'?'6-8':main[1],main[2]];acc=[acc[0]-1,acc[1],acc[2]];rules.unshift('Principiante: todavía no busques tu máximo. Primero aprende la técnica con pesos que controles.')}
 return {b,gain,cut,main,acc,title,txt,rules,fin};}
const OWN=['jsq','hclean','rot','face','cope','plat','farmer','nordic','hipflex','gem','rueda','chop','pallof'];
function rdose(id,main,G){const e=EX[id];if(e.t||OWN.includes(id)){const D=dose(id);return D}
 const [st,r,rest]=main?G.main:G.acc,suf=e.r.includes('por')?' '+e.r.slice(e.r.indexOf('por')):'';
 return {st,r:r+suf,rest,txt:`${st} × ${r+suf} · descanso ${rest>=60&&rest%60===0?rest/60+' min':rest+' s'}`}}

/* ---------- rutina semanal por grupos ---------- */
const GR={pierna:['sent','rdl','bulg','hip','prensa','nordic','step','gem','pm','frontsq','jsq','hclean','srdl','goblet','cossack','hipflex'],pecho:['banca','incl','fly','dips','landmine'],espalda:['domin','rowb','remo','pulldown','pullover','farmer'],hombro:['militar','lat','cablethrow','face','rot'],triceps:['skull','push','dips'],biceps:['curl','hammer'],core:['pallof','chop','rueda','plat','cope'],potencia:['hclean','jsq','bulg','srdl','nordic','step','gem','hipflex']};
const GN={pierna:'Pierna',pecho:'Pecho',espalda:'Espalda',hombro:'Hombro',triceps:'Tríceps',biceps:'Bíceps',core:'Core',potencia:'Pierna explosiva'};
const GS={pierna:'Pierna',pecho:'Pecho',espalda:'Espalda',hombro:'Hombro',triceps:'Trí',biceps:'Bí',core:'Core',potencia:'Salto'};
const DN=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'],DS=['L','M','X','J','V','S','D'];
function splitFor(){const b=BD().id,p=S.pos,G=A.gain||b==='fuerza';
 if(S.lvl==='p')return[['pierna','core'],['pecho','espalda'],['hombro','biceps','triceps']];
 const sp=[['pierna'],['pecho','triceps'],['espalda','biceps'],['hombro','core']];
 if(S.lvl==='a'){if(p==='extremo'||p==='portero'||b==='fibra')sp.splice(3,0,['potencia']);else if(p==='pivote'||G)sp.splice(3,0,['pierna','core']);else sp.splice(3,0,['espalda','hombro'])}
 return sp}
function pick(g,n){const pr=A.pr.gym,pool=GR[g];let a=[...pr.filter(x=>pool.includes(x)),...pool.filter(x=>!pr.includes(x))];
 if(g==='pierna'&&(BD().id!=='fibra'||A.gain)){const big=pr.find(x=>['sent','pm','frontsq'].includes(x))||'sent';a=[big,...a.filter(x=>x!==big)]}
 a=[...new Set(a)];if(g==='pierna'){const heavy=['sent','pm','frontsq'];let seen=0;a=a.filter(x=>!heavy.includes(x)||!seen++)}
 return a.slice(0,n)}
function routine(){const sp=splitFor(),G=GOAL(),m=S.match??5;
 const pref={3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4]}[sp.length];
 const bad=d=>d===m||d===(m+6)%7;
 let days=pref.slice(),used=new Set();
 days=days.map((d,i)=>{const leg=sp[i].some(g=>g==='pierna'||g==='potencia');let x=d;if(bad(x)||(leg&&x===(m+6)%7)){const after=(m+1)%7,cand=[0,1,2,3,4,5,6].filter(c=>c!==after).concat([after]);for(const c of cand){if(!bad(c)&&!used.has(c)&&!pref.slice(i+1).includes(c)){x=c;break}}}used.add(x);return x});
 return sp.map((gs,i)=>{const it=[],cnt=gs.length===1?6:gs.length===2?[4,3]:[2,2,2];
  gs.forEach((g,j)=>pick(g,Array.isArray(cnt)?cnt[j]:cnt).forEach((id,k)=>{if(!it.some(x=>x.id===id))it.push({id,main:k===0})}));
  if(gs.includes('hombro')&&S.pos!=='portero'&&!it.some(x=>x.id==='rot'))it.push({id:'rot',main:false});
  return {d:days[i],gs,it,G}}).sort((a,b)=>a.d-b.d)}
const routineIds=()=>[...new Set(routine().flatMap(r=>r.it.map(x=>x.id)))];
let gday=null,cday=null;
const todayIdx=()=>(new Date().getDay()+6)%7;
function rGym(){const R=routine(),G=R[0]?.G||GOAL(),m=S.match??5;
 $('gSub').textContent=`${A.pr.st} · ${G.b.n.toLowerCase()} · nivel ${LV[S.lvl].n.toLowerCase()}`;
 $('goal').innerHTML=`<h3>${G.title}</h3><p>${G.txt}</p><ul>${G.rules.map(r=>`<li>${r}</li>`).join('')}</ul>${A.bc==='ligero'&&G.b.id==='fibra'?'<div class="warn">Estás ligero para tu posición: aunque quieras estar definido, te vendrá bien ganar algo de músculo. No comas menos.</div>':''}${A.pr===PROF.pivote&&A.bc!=='pesado'?'<div class="warn">Como pivote necesitas ser muy grande y fuerte: ganar masa es tu prioridad número uno.</div>':''}`;
 if(gday===null){const t=todayIdx();gday=R.some(r=>r.d===t)?t:(R.find(r=>r.d>t)||R[0]).d}
 $('gwk').innerHTML=DS.map((l,i)=>{const r=R.find(x=>x.d===i);return `<button data-gd="${i}" class="${r?'g':i===m?'m':''}${i===gday?' on':''}"><b>${l}</b>${r?r.gs.map(g=>GS[g]).join('<br>'):i===m?'Partido':'Libre'}</button>`}).join('');
 const r=R.find(x=>x.d===gday);
 if(!r){$('gday').innerHTML=`<div class="card rest"><h3>${DN[gday]}: ${gday===m?'partido':'sin gimnasio'}</h3><p>${gday===m?'Hoy toca competir. Nada de gimnasio.':gday===(m+6)%7?'Día antes del partido: descansa o entrena suave con el equipo.':'Aprovecha para la sesión de físico o pista del apartado Entrenar, o descansa.'}</p></div>`;return}
 $('gday').innerHTML=`<div class="dayh"><div><h3>${DN[r.d]} · ${r.gs.map(g=>GN[g]).join(' + ')}</h3><span class="dose">${r.it.length} ejercicios · unos ${Math.round(r.it.reduce((a,x)=>{const D=rdose(x.id,x.main,r.G);return a+D.st*((EX[x.id].t||40)+D.rest)},0)/60)+8} min</span></div><button class="btn or" data-gr="${r.d}">Empezar guiado</button></div>
 <div class="list">${r.it.map(x=>card(x.id,rdose(x.id,x.main,r.G))).join('')}</div>${r.G.fin?`<div class="fin">${r.G.fin}</div>`:''}`;}
function startGym(d){const r=routine().find(x=>x.d===d);if(!r)return;const st=[];
 r.it.forEach((x,j)=>{const e=EX[x.id],D=rdose(x.id,x.main,r.G);for(let s=1;s<=D.st;s++){st.push({k:'set',id:x.id,s,of:D.st,r:D.r,t:e.t});const last=j===r.it.length-1&&s===D.st;if(!last)st.push({k:'rest',sec:D.rest,nx:s<D.st?e.n+' · serie '+(s+1):EX[r.it[j+1].id].n})}});
 openRun(DN[d]+' · '+r.gs.map(g=>GN[g]).join(' + '),st,true)}

/* ---------- alimentación ---------- */
const MENU={
 des:['Tostadas integrales con aceite de oliva, tomate y jamón serrano + vaso de leche + 1 fruta','Porridge de avena con leche, plátano y crema de cacahuete','Yogur griego con avena, frutos rojos y nueces + zumo de naranja natural','Tortilla francesa de 2 huevos + pan integral + 1 fruta','Tostadas con aguacate y huevo + vaso de leche','Tortitas de avena y plátano con miel + yogur','Pan con tomate y pavo + leche con cacao + kiwi'],
 mm:['Bocadillo pequeño de atún con tomate','Plátano + puñado de almendras','Yogur con un puñado de cereales','Bocadillo pequeño de pavo y queso fresco','Fruta + puñado de nueces','Barrita de avena casera + fruta','Bocadillo pequeño de tortilla'],
 com:['Lentejas con verduras + pechuga de pollo a la plancha + fruta','Arroz con pollo y verduras + ensalada','Pasta integral con atún y tomate + ensalada verde','Garbanzos con espinacas + filete de ternera','Salmón al horno con patata cocida y brócoli','Paella de pollo y verduras + ensalada','Pollo asado con patatas al horno + ensalada'],
 mer:['Bocadillo de pan integral con pavo y queso fresco','Batido de leche, plátano y avena','Yogur con fruta y nueces','Tostada con crema de cacahuete y plátano','Fruta + puñado de almendras','Queso fresco con miel y nueces','Bocadillo pequeño de jamón y tomate'],
 cen:['Merluza a la plancha con verduras salteadas y arroz','Tortilla de patata + ensalada de tomate','Pechuga de pavo con quinoa y verduras','Huevos revueltos con champiñones + pan integral','Pizza casera integral con pollo y verduras','Crema de verduras + caballa o sardinas con pan','Ensalada de pasta con huevo, atún y maíz']};
const SLOT=[['des','08:00','Desayuno'],['mm','11:00','Media mañana'],['com','14:00','Comida'],['mer','18:00','Merienda'],['cen','21:00','Cena']];
function DIET(){const b=BD().id,bc=A.bc;let k=bc==='ligero'?'vol':bc==='pesado'?(b==='fuerza'?'limpio':'def'):({fuerza:'vol',atleta:'limpio',fibra:'def'}[b]);
 return {k,...{
 vol:{t:'Ganar peso y músculo',p:'Necesitas comer más de lo que gastas para crecer. Ninguna comida se salta.',r:['5 comidas al día y una más antes de dormir.','Plato grande de hidratos (arroz, pasta, patata, pan) en comida y cena.','Proteína en todas las comidas: huevos, carne, pescado, legumbres, lácteos.','Batido de leche, plátano y avena después de entrenar.'],por:'Ración grande de hidratos y de proteína.',extra:'Antes de dormir: vaso de leche o yogur griego con un puñado de frutos secos.'},
 limpio:{t:'Músculo sin grasa',p:'Comer bien y suficiente, pero limpio: buena comida en vez de bollería y refrescos.',r:['Proteína en todas las comidas.','Hidratos alrededor del entreno; algo menos los días de descanso.','Mucha fruta y verdura.','Fuera refrescos, bollería y fritos.'],por:'Ración normal de hidratos y buena ración de proteína.',extra:''},
 def:{t:'Definir sin perder fuerza',p:'Comer limpio y sin pasar hambre. Nada de saltarse comidas: eso te hace perder músculo y rendimiento.',r:['Mitad del plato verdura en comida y cena.','Hidratos en ración pequeña, salvo antes de entrenar o jugar.','Proteína en todas las comidas para no perder músculo.','Fuera fritos, bollería, chucherías y refrescos.'],por:'Mitad del plato verdura, hidratos en ración pequeña y buena proteína.',extra:''}}[k]}}
function dayType(i){const m=S.match??5,R=routine();if(i===m)return['m','Partido'];if(i===(m+6)%7)return['p','Día antes del partido'];if(i===(m+1)%7)return['r','Recuperación'];const r=R.find(x=>x.d===i);return r?['g','Gimnasio: '+r.gs.map(g=>GN[g]).join(' + ')]:['n','Entreno con el equipo o descanso']}
function mealsFor(i){const D=DIET(),[t]=dayType(i),out=SLOT.map(([k,h,n])=>({h,n,f:MENU[k][i],x:'',key:0}));
 out[2].x=out[4].x=D.por;
 if(t==='m'){out[0].f='Desayuno con muchos hidratos: tostadas con miel o mermelada + leche + plátano';out[2].f='Comida 3-4 horas antes del partido: pasta o arroz blanco con pollo, con poca grasa y poca fibra';out[2].x='Nada de fritos ni platos pesados hoy.';out[2].key=1;out[3].f='1 hora antes del partido: plátano o barrita de cereales + agua';out[3].key=1;out[4].f='Cena de recuperación: arroz o patata + pescado o huevos + fruta';out[4].x='Bebe mucha agua: repón lo que has sudado.';out[4].key=1}
 if(t==='p'){out[2].x='Día antes del partido: un poco más de pasta, arroz o patata de lo normal.';out[4].x='Cena con hidratos (pasta o arroz) y sin fritos. Acuéstate pronto.';out[2].key=out[4].key=1}
 if(t==='r'){out[2].x+=' Día de recuperación: mucha fruta y verdura, y bebe agua.'}
 if(t==='g'||t==='n'){out[3].x='Si entrenas por la tarde, toma la merienda 1-2 h antes. Al terminar: proteína + hidratos (leche con cacao, yogur con fruta o un bocadillo).'}
 if(D.extra)out.push({h:'23:00',n:'Antes de dormir',f:D.extra,x:'',key:0});
 return out}
function rComida(){const D=DIET(),m=S.match??5;
 $('cSub').textContent=`Para ${A.pr.st.toLowerCase()} · objetivo: ${BD().n.toLowerCase()}`;
 $('dgoal').innerHTML=`<h3>${D.t}</h3><p>${D.p}</p><ul>${D.r.map(x=>`<li>${x}</li>`).join('')}<li>Agua: lleva siempre botella y bebe durante el entreno.</li></ul>`;
 $('mday').innerHTML=DS.map((l,i)=>`<button data-md="${i}" class="${i===m?'on':''}" aria-label="${DN[i]}">${l}</button>`).join('');
 if(cday===null)cday=todayIdx();
 $('cwk').innerHTML=DS.map((l,i)=>{const [t,n]=dayType(i);return `<button data-cd="${i}" class="${t==='m'?'m':t==='g'?'g':''}${i===cday?' on':''}"><b>${l}</b>${t==='m'?'Partido':t==='p'?'Pre-partido':t==='r'?'Recupera':t==='g'?'Gym':'Equipo'}</button>`}).join('');
 const [t,n]=dayType(cday);
 $('cday').innerHTML=`<div class="dayh"><div><h3>${DN[cday]}</h3><span class="dt${t==='m'?' m':''}">${n}</span></div></div><div class="meals">${mealsFor(cday).map(x=>`<div class="card meal${x.key?' k':''}"><div class="tm">${x.h}<span>${x.n}</span></div><div><b>${x.f}</b>${x.x?`<div class="x">${x.x}</div>`:''}</div></div>`).join('')}</div>`;
 $('cfull').innerHTML=`<table><thead><tr><th>Día</th>${SLOT.map(x=>`<th>${x[2]}</th>`).join('')}</tr></thead><tbody>${DN.map((d,i)=>{const ml=mealsFor(i);return `<tr><td data-l="Día"><b>${d}</b><br><span class="dose">${dayType(i)[1]}</span></td>${SLOT.map((x,j)=>`<td data-l="${x[2]}">${ml[j].f}</td>`).join('')}</tr>`}).join('')}</tbody></table>`;}

/* ---------- modo guiado ---------- */
let R=null,ac=null;
function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();[0,.18,.36].forEach((t,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=i===2?1175:880;g.gain.setValueAtTime(.25,ac.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t+.15);o.connect(g).connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.16)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function startDay(i){const d=planDays()[i],st=[];
 d.it.forEach((id,j)=>{const e=src(id)[id],D=dose(id);for(let s=1;s<=D.st;s++){st.push({k:'set',id,s,of:D.st,r:D.r,t:e.t});const last=j===d.it.length-1&&s===D.st;if(!last)st.push({k:'rest',sec:e.rest,nx:s<D.st?e.n+' · serie '+(s+1):src(d.it[j+1])[d.it[j+1]].n})}});
 openRun(d.n+' · '+d.t,st,true);}
function startWarm(w){const a=w==='antes'?warmList():coolList();openRun(w==='antes'?'Calentamiento':'Estiramientos',a.map((x,i)=>({k:'timed',n:x[0],d:x[2],sec:x[1],i:i+1,of:a.length})),false);}
function openRun(title,steps,isTrain){R={title,steps,i:-1,end:0,paused:0,isTrain,sets:0,kg:0,t0:Date.now(),quit:0};steps.push({k:'end'});$('run').classList.add('on');document.body.style.overflow='hidden';next()}
function next(){R.i++;R.quit=0;const s=R.steps[R.i];R.end=0;
 if(s.k==='rest'||s.k==='timed')R.end=Date.now()+s.sec*1000,R.dur=s.sec;
 rRun();}
function ring(left,dur){const f=Math.max(0,left/dur),C=2*Math.PI*90;return `<svg class="ring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="12"/><circle id="rg" cx="100" cy="100" r="90" fill="none" stroke="#ff6a2b" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-f)}" transform="rotate(-90 100 100)"/><text id="rt" x="100" y="100">${Math.ceil(left)}</text></svg>`}
function rRun(){const s=R.steps[R.i],tot=R.steps.length-1;
 $('rC').textContent=R.title;$('rP').style.width=Math.round(R.i/tot*100)+'%';
 $('rX').textContent=R.quit?'¿Salir? Toca otra vez':'Salir';
 if(s.k==='set'){const e=src(s.id)[s.id],L=(S.logs[s.id]||[]).slice(-1)[0],log=!!EX[s.id]&&!e.t;
  $('rM').innerHTML=`<div class="k">Serie ${s.s} de ${s.of}</div><h2>${e.n}</h2><div class="reps">${s.r}</div><p class="d">${e.s[0]} ${e.s[1]||''}</p>`+
  (log?`<div class="rin"><label>Peso (kg)<input id="rk" type="number" inputmode="decimal" step="0.5" min="0" value="${L&&L.kg?L.kg:''}" placeholder="—"></label><label>Repeticiones<input id="rr" type="number" inputmode="numeric" min="1" value="${parseInt(s.r)||''}"></label></div>`:'')+
  (s.t?(R.end?`${ring((R.end-Date.now())/1000,s.t)}<div class="rrow"><button class="btn g" data-r="skip">Terminar ya</button></div>`:`<div class="rrow"><button class="btn or" data-r="go">Empezar ${s.t} s</button></div>`):`<div class="rrow"><button class="btn or" data-r="done">Serie hecha ✓</button></div>`);}
 else if(s.k==='rest'){$('rM').innerHTML=`<div class="k">Descanso</div>${ring((R.end-Date.now())/1000,R.dur)}<p class="d">Siguiente: <b>${s.nx}</b></p><div class="rrow"><button class="btn g" data-r="minus">−15 s</button><button class="btn g" data-r="plus">+15 s</button><button class="btn or" data-r="skip">Saltar</button></div>`}
 else if(s.k==='timed'){$('rM').innerHTML=`<div class="k">${s.i} de ${s.of}</div><h2>${s.n}</h2>${ring((R.end-Date.now())/1000,R.dur)}<p class="d">${s.d}</p><div class="rrow"><button class="btn g" data-r="plus">+15 s</button><button class="btn or" data-r="skip">Siguiente</button></div>`}
 else{const min=Math.max(1,Math.round((Date.now()-R.t0)/60000));if(R.isTrain)trained(TODAY);
  $('rM').innerHTML=`<div class="k">¡Hecho!</div><h2>${R.isTrain?'Entreno completado':R.title+' completado'}</h2><div class="reps">${min} min</div>${R.isTrain?`<p class="d">${R.sets} series${R.kg?' · '+Math.round(R.kg)+' kg levantados en total':''}. Racha: ${streak()} semanas.</p>`:''}<p class="d">${R.isTrain?'No olvides estirar: tienes los estiramientos en la pestaña Calentar.':'¡Bien hecho!'}</p><div class="rrow"><button class="btn or" data-r="close">Cerrar</button></div>`}
}
function closeRun(){R=null;$('run').classList.remove('on');document.body.style.overflow='';render()}
$('run').addEventListener('click',e=>{if(!R)return;const b=e.target.closest('[data-r]');if(e.target.id==='rX'){if(R.quit)closeRun();else{R.quit=1;rRun()}return}
 if(!b)return;const a=b.dataset.r,s=R.steps[R.i];try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(x){}
 if(a==='done'){if($('rr')){const kg=parseFloat($('rk').value)||0,reps=parseInt($('rr').value)||0;if(reps){(S.logs[s.id]=S.logs[s.id]||[]).push({d:TODAY,kg,reps});R.kg+=kg*reps;save()}}R.sets++;next()}
 else if(a==='go'){R.end=Date.now()+s.t*1000;R.dur=s.t;rRun()}
 else if(a==='skip'){if(s.k==='set')R.sets++;next()}
 else if(a==='plus'){R.end+=15000;R.dur+=15;rRun()}
 else if(a==='minus'){R.end=Math.max(Date.now()+1000,R.end-15000);rRun()}
 else if(a==='close')closeRun();
});
setInterval(()=>{if(!R||!R.end)return;const left=(R.end-Date.now())/1000;
 if(left<=0){beep();const s=R.steps[R.i];if(s.k==='set')R.sets++;next();return}
 const t=$('rt'),g=$('rg');if(t){t.textContent=Math.ceil(left);const C=2*Math.PI*90;g.setAttribute('stroke-dashoffset',C*(1-left/R.dur))}},250);

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{
 if(e.target.closest('#run'))return;
 const t=e.target.closest('[data-p],[data-v],[data-go],[data-t],[data-ct],[data-c],[data-l],[data-run],[data-warm],[data-log],[data-sty],[data-gd],[data-cd],[data-md],[data-gr],[data-b]');if(!t)return;const d=t.dataset;
 if(d.p){S.pos=d.p;save();render();document.querySelector('.prof').scrollIntoView({behavior:'smooth'})}
 else if(d.v)go(d.v);else if(d.go)go(d.go);
 else if(d.t){tab=d.t;render()}else if(d.ct){ctab=d.ct;render()}
 else if(d.sty){S.sty={...(S.sty||{}),[S.pos]:d.sty};save();render()}
 else if(d.c){S.C=d.c;save();render()}else if(d.l){S.lvl=d.l;save();render()}
 else if(d.run)startDay(+d.run);else if(d.gd!==undefined){gday=+d.gd;rGym()}else if(d.cd!==undefined){cday=+d.cd;rComida()}else if(d.md!==undefined){S.match=+d.md;save();rComida()}else if(d.gr!==undefined)startGym(+d.gr);else if(d.b){S.body=d.b;save();render()}else if(d.warm)startWarm(d.warm);
 else if(d.log){const id=d.log,kg=parseFloat($('k-'+id).value)||0,reps=parseInt($('r-'+id).value)||0;
  if(!reps){$('l-'+id).textContent='Pon cuántas repeticiones hiciste.';return}
  (S.logs[id]=S.logs[id]||[]).push({d:TODAY,kg,reps});trained(TODAY);save();$('k-'+id).value='';$('r-'+id).value='';
  $('l-'+id).textContent=`Apuntado: ${kg?kg+' kg × ':''}${reps} reps. Lo verás en Progreso.`;
  $('week')&&rEntrenarWeek()}
});
function rEntrenarWeek(){const m=monday(new Date());$('week').innerHTML=['L','M','X','J','V','S','D'].map((l,i)=>{const x=new Date(m);x.setDate(m.getDate()+i);const k=ymd(x);return `<div class="wd${S.days.includes(k)?' ok':''}${k===TODAY?' today':''}">${l}<i>${S.days.includes(k)?'✓':x.getDate()}</i></div>`}).join('');$('wk').textContent=`${weekCount(m)}/${LV[S.lvl].g} entrenos · racha ${streak()} sem.`}
$('toks').addEventListener('keydown',e=>{const p=e.target.closest('[data-p]');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();p.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
const bodyIn=()=>{S.H=+$('h').value;S.W=+$('w').value;S.sty={};save();render()};
$('h').addEventListener('input',bodyIn);$('bd').addEventListener('input',()=>{S.body=BODY[+$('bd').value].id;save();render()});$('w').addEventListener('input',bodyIn);
$('tSel').addEventListener('change',rProgreso);$('lSel').addEventListener('change',rProgreso);
$('tAdd').addEventListener('click',()=>{const v=parseFloat($('tVal').value);if(!(v>0))return;const id=$('tSel').value;(S.marks[id]=S.marks[id]||[]).push({d:TODAY,v});$('tVal').value='';save();rProgreso()});
$('rst').addEventListener('click',e=>{if(e.target.id==='rB')$('rst').innerHTML='<p style="margin:0 0 8px;font-weight:600">Se borrarán tus pesos, marcas y días entrenados. No se puede deshacer.</p><button class="danger" id="rY">Sí, borrar</button> <button class="btn ghost" id="rN">Cancelar</button>';
 else if(e.target.id==='rY'){S.days=[];S.logs={};S.marks={};S.done={};save();$('rst').innerHTML='<button class="danger" id="rB">Borrar todos mis registros</button>';rProgreso()}
 else if(e.target.id==='rN')$('rst').innerHTML='<button class="danger" id="rB">Borrar todos mis registros</button>'});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(['inicio','entrenar','gym','comida','calentar','progreso'].includes(h)&&h!==view){view=h;render()}});

const start=d=>{if(d&&d.S)S={...S,...d.S};if(d&&d.view)view=d.view;if(d&&d.tab)tab=d.tab;
 const h=location.hash.slice(1);if(['inicio','entrenar','gym','comida','calentar','progreso'].includes(h))view=h;
 else if(POS.some(p=>p.id===h))S.pos=h;
 render()};
window.claude?.hot?.snapshot?.(()=>({S,view,tab}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
