/* app.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al correr
   `npm run build:js` (que `npm start` ejecuta solo).
   Fuentes: js/*.js (ver js/README.md) + three@0.160.0 (tree-shaken).
   Edítalas y corre `npm run build:js`. */
var Pb=Object.defineProperty;var Ni=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Id=(i,e)=>{for(var t in e)Pb(i,t,{get:e[t],enumerable:!0})};var Oh,pw,mw,au,ln,LE,Sn,PE,AE,lu,D,at,Un,IE,DE,Er,Hh,wn,UE,cu,RE,CE,zh,NE,Bh,kh,Gh,FE,Vh,Wh,Hs=Ni(()=>{Oh=i=>String(i||"").trim().toLowerCase().startsWith("en")?"en":"es",pw=(i,e)=>{let t=new URLSearchParams(i||"").get("lang");return Oh(t||e)},mw=()=>{try{return typeof localStorage<"u"?localStorage.getItem("rpm-lang"):null}catch{return null}},au=typeof location<"u"?pw(location.search,mw()):"es",ln=au==="en",LE=ln?"en-US":"es-CL",Sn=ln?".":",",PE=i=>{au=Oh(i),ln=au==="en",LE=ln?"en-US":"es-CL",Sn=ln?".":","},AE=(i,e,t)=>{let n=i&&i[e]||e;return t?n.replace(/\{(\w+)\}/g,(r,o)=>Object.prototype.hasOwnProperty.call(t,o)?String(t[o]):r):n},lu=()=>typeof window<"u"&&window.__I18N_EN||null,D=(i,e)=>AE(ln?lu()?.texts:null,i,e),at=i=>Number(i).toLocaleString(LE),Un=(i,e=3)=>Number(i).toFixed(e).replace(".",Sn),IE=(i,e)=>{let[t,n,r]=String(e||"").split("-").map(Number);return!t||!n||!r?"":new Date(t,n-1,r).toLocaleDateString(i==="en"?"en-US":"es-CL",{day:"numeric",month:"long",year:"numeric"})},DE=i=>IE(au,i),Er=i=>i?ln?IE("en",i.date)||i.formatted_date||i.date||"":i.formatted_date||i.date||"":"",Hh=[],wn=i=>{typeof i=="function"&&!Hh.includes(i)&&Hh.push(i)},UE=()=>{Hh.forEach(i=>{try{i()}catch(e){console.warn("i18n: una secci\xF3n no pudo re-renderizarse al cambiar de idioma.",e)}})},cu=null,RE=(i,e)=>Object.fromEntries(Object.keys(e).map(t=>[t,i.getAttribute(t)])),CE=(i,e)=>{for(let[t,n]of Object.entries(e))n==null?i.removeAttribute(t):i.setAttribute(t,n)},zh=()=>{if(cu||typeof document>"u")return;let i=lu();if(!i)return;let e={title:document.title,html:{},htmlAll:{},attrs:{},attrsAll:{}};for(let t of Object.keys(i.html||{})){let n=document.querySelector(t);n&&(e.html[t]=n.innerHTML)}for(let t of Object.keys(i.htmlAll||{}))e.htmlAll[t]=[...document.querySelectorAll(t)].map(n=>n.innerHTML);for(let[t,n]of Object.entries(i.attrs||{})){let r=document.querySelector(t);r&&(e.attrs[t]=RE(r,n))}for(let[t,n]of Object.entries(i.attrsAll||{}))e.attrsAll[t]=[...document.querySelectorAll(t)].map((r,o)=>n[o]?RE(r,n[o]):null);cu=e},NE=()=>{if(!cu||typeof document>"u")return;let i=cu;document.documentElement.lang="es",document.title=i.title;for(let[e,t]of Object.entries(i.html)){let n=document.querySelector(e);n&&(n.innerHTML=t)}for(let[e,t]of Object.entries(i.htmlAll))document.querySelectorAll(e).forEach((n,r)=>{t[r]!=null&&(n.innerHTML=t[r])});for(let[e,t]of Object.entries(i.attrs)){let n=document.querySelector(e);n&&CE(n,t)}for(let[e,t]of Object.entries(i.attrsAll))document.querySelectorAll(e).forEach((n,r)=>{t[r]&&CE(n,t[r])})},Bh=null,kh=()=>!ln||typeof document>"u"||lu()?Promise.resolve():(Bh||(Bh=new Promise(i=>{let e=document.createElement("script"),t=!1,n=()=>{t||(t=!0,i())};e.src="js/data/i18n-en.min.js",e.async=!0,e.onload=n,e.onerror=n,document.head.appendChild(e),setTimeout(n,4e3)})),Bh),Gh=()=>{if(!ln||typeof document>"u")return;let i=lu();if(!i)return;document.documentElement.lang="en",i.title&&(document.title=i.title);let e=(n,r)=>{n.innerHTML=r};for(let[n,r]of Object.entries(i.html||{})){let o=document.querySelector(n);o&&e(o,r)}for(let[n,r]of Object.entries(i.htmlAll||{}))document.querySelectorAll(n).forEach((o,s)=>{r[s]!=null&&e(o,r[s])});let t=(n,r)=>{for(let[o,s]of Object.entries(r))n.setAttribute(o,s)};for(let[n,r]of Object.entries(i.attrs||{})){let o=document.querySelector(n);o&&t(o,r)}for(let[n,r]of Object.entries(i.attrsAll||{}))document.querySelectorAll(n).forEach((o,s)=>{r[s]&&t(o,r[s])})},FE=i=>{if(typeof document>"u"||document.getElementById("langToggle"))return;let e=document.createElement("button");e.id="langToggle",e.type="button",e.className="lang-toggle",e.addEventListener("click",()=>{if(typeof i=="function"){i();return}let t=ln?"es":"en";try{localStorage.setItem("rpm-lang",t)}catch{}let n=new URL(location.href);n.searchParams.set("lang",t),location.href=n.href}),document.body.appendChild(e),Vh()},Vh=()=>{if(typeof document>"u")return;let i=document.getElementById("langToggle");if(!i)return;let e=ln?"Ver la p\xE1gina en espa\xF1ol":"View page in English";i.textContent=ln?"ES":"EN",i.title=e,i.setAttribute("aria-label",e)},Wh=i=>{if(typeof document>"u")return;let e=document.getElementById("langToggle");e&&(e.disabled=i,e.classList.toggle("is-busy",i))}});function qr(){let i=document.documentElement,e=window.visualViewport;return{width:Math.max(i?.clientWidth||e?.width||window.innerWidth,1),height:Math.max(i?.clientHeight||e?.height||window.innerHeight,1)}}function VE(){return qr().width<=767}function _n(){return mu===null&&(mu=Object.freeze(qr())),mu}function $h(){mu=null}var mu,Kh=Ni(()=>{mu=null;typeof window<"u"&&(window.addEventListener("resize",$h),window.addEventListener("orientationchange",$h),window.visualViewport&&window.visualViewport.addEventListener("resize",$h))});function WE(){return Fn.pinned>=0?Fn.pinned:Fn.hover}function gu(){return Fn.pinned>=0}function Zh(i){Fn.hover=i}function Jh(){Fn.hover=-1}function zs(i){Fn.pinned=i,Fn.hover=-1}function xu(){Fn.pinned=-1,Fn.hover=-1}var Fn,Bn,Co,jr,Qh=Ni(()=>{Fn={hover:-1,pinned:-1};Bn={participant:null,rendered:null,quoteIndex:-1},Co={card:null},jr={index:-1}});var Pt,ww,Aw,ZE,rp,Yr,ks,JE,op,QE,Gs,Ja,vu,Mu=Ni(()=>{Pt=(i,e=0)=>{let t=Math.sin((i+1)*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},ww=(i,e,t)=>Math.min(Math.max(i,e),t),Aw=i=>{let e=i?.score;return e==null||e===""||!Number.isFinite(Number(e))?.7:ww(Math.abs(Number(e)),0,1)},ZE=i=>{let e=i?.label||"neutral",t=Aw(i),n=String(i?.date||"").length+String(i?.text||"").length,r=Math.sin(n*9301+49297)*233280,o=r-Math.floor(r);return e==="hawkish"?.3+t*.4:e==="dovish"?-(.3+t*.4):(o-.5)*.18},rp=(i,e)=>{if(i>=1)return 1;if(i<=0)return 0;let t=Math.min(e,100)/(1e3/60);return 1-Math.pow(1-i,t)},Yr=(i,e,t,n)=>i+(e-i)*rp(t,n),ks=i=>{let e=String(i??"");return e?/[“”«»"]/.test(e)?`\xAB${e}\xBB`:`\u201C${e}\u201D`:""},JE=i=>/^Comunicado\b/i.test(String(i?.text||"")),op=()=>typeof window<"u"&&window.CORPUS?window.CORPUS:null,QE=()=>op()?.anios||[],Gs=i=>{let e=op()?.actores||[];if(!i)return null;let t=r=>String(r||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),n=t(i);return e.find(r=>t(r.actor)===n)||null},Ja=()=>op()?.resumen||null,vu=(i=Ja())=>{let e=Number(i?.filasValidas??i?.filas);return Number.isFinite(e)&&e>0?e:null}});var hp,e4,rv,ov,sv,Tu=Ni(()=>{hp=Object.freeze(Array.from({length:11},(i,e)=>2005+e)),e4=hp.length,rv=10,ov=new Date(2005,0,1),sv=new Date(2015,11,31)});var Su,Rw,av,Cw,cv,lv=Ni(()=>{Su=i=>String(i||"").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g,""),Rw=["s","es","a","o","as","os","se","aria","arias","ario","arios"],av=new Map,Cw=i=>{let e=av.get(i);if(!e){let t=i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),n=Rw.join("|");e=new RegExp(`(^|[^a-z0-9])${t}(${n})?(?=$|[^a-z0-9])`),av.set(i,e)}return e},cv=(i,e)=>{let t=Su(e);return t?Cw(t).test(String(i||"")):!1}});var uv={};Id(uv,{initVoiceExplorer:()=>Lw});function Lw({quotes:i,openQuote:e,closeQuotePanel:t}){let n=document.getElementById("voiceRail"),r=document.getElementById("voiceDirectoryMeta"),o=document.getElementById("voiceDetailEmpty"),s=document.getElementById("voiceDetailContent"),a=document.getElementById("voiceDetailName"),c=document.getElementById("voiceDetailMeta"),l=document.getElementById("voiceDetailSummary"),u=document.getElementById("voiceDetailQuote"),d=document.getElementById("voiceDetailCitation");u?.setAttribute("lang","es");let f=document.getElementById("voiceDetailOpen"),h=document.getElementById("voiceProfileOpen"),g=document.getElementById("voiceProfilePanel"),x=document.getElementById("voiceProfileClose"),p=document.getElementById("voiceProfileTitle"),m=document.getElementById("voiceProfileSubtitle"),y=document.getElementById("voiceTopicList"),_=document.getElementById("voiceTopicOther"),M=document.getElementById("voiceProfileEvidenceQuote");M?.setAttribute("lang","es");let C=document.getElementById("voiceProfileEvidenceCitation"),w=document.getElementById("voiceProfileSource"),A=document.getElementById("voiceDetailCorpus"),L=document.getElementById("voiceDetailSource"),E=g?.querySelector(".voice-profile-dialog");if(!n||!r||!o||!s||!f||!h||!g||!E||!x||!y||!_||!M||!C||!w||!i.length)return;let b=H=>{let te=String(H.date||"").match(/^(\d{4})/);return Number(te?te[1]:H.year)},U=new Map;i.forEach((H,te)=>{let T=b(H);if(!Number.isFinite(T)||T<2005||T>2015)return;let v=H.participant||D("Participante an\xF3nimo");U.has(v)||U.set(v,[]),U.get(v).push({q:H,index:te,normalizedText:Su(H.text)})});let B=Array.from(U,([H,te])=>{let T=Gs(H);if(T?.tipo!=="miembro_consejo"||!T.n)return null;let v={hawkish:0,dovish:0,neutral:0},N=te.map(({q:J})=>b(J)).filter(Number.isFinite);return te.forEach(({q:J})=>{let Z=J.label in v?J.label:"neutral";v[Z]+=1}),{name:H,rows:te,count:te.length,toneCounts:v,minYear:N.length?Math.min(...N):"\u2014",maxYear:N.length?Math.max(...N):"\u2014"}}).filter(Boolean).sort((H,te)=>te.count-H.count||H.name.localeCompare(te.name,"es")),ie=B.filter(H=>Gs(H.name)?.apta).length,P=B.reduce((H,te)=>H+te.count,0);r.textContent=D("{voices} consejeros con citas \xB7 {comparable} con muestra apta para comparaci\xF3n \xB7 {curated} citas curadas",{voices:B.length,comparable:ie,curated:P}),n.innerHTML="";let z=[],k=null,Q={hawkish:D("hawkish (restrictiva)"),dovish:D("dovish (expansiva)"),neutral:"neutral"},$=H=>H===1?D("fragmento citado"):D("fragmentos citados"),j=H=>at(H),oe=(H,te=2)=>{let T=Number(H);return Number.isFinite(T)?`${T>=0?"+":"\u2212"}${Un(Math.abs(T),te)}`:"\u2014"},se=H=>{if(!H||!H.length)return null;let te=H.slice().sort((T,v)=>{let N=String(T.q.date||T.q.year||""),J=String(v.q.date||v.q.year||"");return N.localeCompare(J)||T.index-v.index});return te[Math.floor((te.length-1)/2)]},pe=H=>{let te=Gs(H.name),T=new Map((window.CORPUS?.topicos||[]).map(v=>[v.id,v]));return(te?.perfilTematico?.ejes||[]).map(v=>{let N=(v.componentes||[]).map(ee=>T.get(ee)).filter(Boolean),J=[...new Set(N.flatMap(ee=>ee.terminos||[]))].slice(0,5),Z=H.rows.filter(ee=>J.some(ge=>cv(ee.normalizedText,Su(ge))));return{definition:{id:v.id,short:v.corto,label:v.nombre},rows:Z,value:Number(v.prop||0)*100,corpusShare:Number(v.proporcionCorpus||0)*100,index:v.indiceBase100,components:N,terms:J,sampleSize:Number(te?.perfilTematico?.muestra||0),comparisonEligible:!!te?.perfilTematico?.aptaRadarComparativo}})},q=(H,te,T)=>{y.innerHTML="",H.forEach(v=>{let N=document.createElement("button");N.type="button",N.className="voice-topic-row",N.setAttribute("aria-pressed","false"),N.setAttribute("aria-label",D("{label}: {value} por ciento de la mezcla en los seis ejes seleccionados; referencia del corpus {share} por ciento.",{label:D(v.definition.label),value:Un(v.value,1),share:Un(v.corpusShare,1)}));let J=document.createElement("span");J.className="voice-topic-row-top";let Z=document.createElement("span");Z.textContent=D(v.definition.label);let ee=document.createElement("strong");ee.textContent=`${Un(v.value,1)} %`,J.append(Z,ee);let ge=document.createElement("span");ge.className="voice-topic-track",ge.setAttribute("aria-hidden","true");let ce=document.createElement("i");ce.className="voice-topic-bar",ce.style.width=`${Math.max(0,Math.min(100,v.value))}%`;let he=document.createElement("i");he.className="voice-topic-reference",he.style.left=`${Math.max(0,Math.min(100,v.corpusShare))}%`,ge.append(ce,he);let Te=document.createElement("span");Te.className="voice-topic-terms";let Oe=v.comparisonEligible?D("\xCDndice base 100 {index}",{index:Number(v.index??0).toFixed(0)}):D("Muestra NMF descriptiva {n}; \xEDndice comparativo omitido",{n:j(v.sampleSize)});Te.textContent=D("{comparison} \xB7 referencia corpus {share} %",{comparison:Oe,share:Un(v.corpusShare,1)}),N.append(J,ge,Te),N.addEventListener("click",()=>{y.querySelectorAll(".voice-topic-row").forEach(ne=>{let st=ne===N;ne.classList.toggle("is-active",st),ne.setAttribute("aria-pressed",String(st))}),Be(te,v.rows,D(v.definition.label),!1)}),y.appendChild(N)})},re=H=>{_.innerHTML="";let te=H?.perfilTematico?.otrosComponentes||[],T=document.createElement("details");T.className="voice-topic-other-details";let v=document.createElement("summary"),N=Number(H?.perfilTematico?.otrosProp||0)*100;v.textContent=`${D("Otros componentes")} \xB7 ${te.length} \xB7 ${Un(N,1)} ${D("% de los 14 t\xF3picos")}`,T.appendChild(v);let J=document.createElement("p");J.className="voice-topic-other-note",J.textContent=D("FASE_2 excluye estos componentes de la comparaci\xF3n de especializaci\xF3n: re\xFAnen estructura documental, decisiones comunes y un tema financiero mixto. Se muestran para transparencia y no se suman como un solo eje."),T.appendChild(J);let Z=document.createElement("ul");return Z.className="voice-topic-other-list",te.forEach(ee=>{let ge=document.createElement("li");ge.dataset.topicComponent=ee.id;let ce=document.createElement("span");ce.className="voice-topic-other-row";let he=document.createElement("span");he.className="voice-topic-other-heading",he.textContent=D(ee.nombre);let Te=document.createElement("strong"),Oe=Number(ee.proporcionSobre14||0)*100;Te.textContent=`${Un(Oe,1)} %`,he.appendChild(Te);let ne=document.createElement("span");ne.className="voice-topic-other-track",ne.setAttribute("aria-hidden","true");let st=document.createElement("i");st.style.width=`${Math.min(100,Math.max(0,Oe))}%`,ne.appendChild(st),ce.append(he,ne),ge.appendChild(ce),Z.appendChild(ge)}),T.appendChild(Z),_.appendChild(T),T},fe=null,Me=null,ye=null;function Be(H,te,T=null,v=!0){let N=se(te)||(v?se(H.rows):null);if(!N){M.textContent=T?D("La muestra curada no contiene una coincidencia l\xE9xica para \xAB{topic}\xBB; no se presenta una cita general como si representara ese tema.",{topic:T}):D("No hay una cita atribuida en la muestra curada para esta voz."),C.textContent="",w.hidden=!0,w.removeAttribute("href");return}M.textContent=ks(N.q.text||D("Sin texto disponible")),C.textContent=`\u2014 ${N.q.participant||H.name}, ${Er(N.q)||N.q.year||D("fecha no especificada")}`,N.q.source?(w.href=N.q.source,w.hidden=!1):(w.hidden=!0,w.removeAttribute("href"))}function He(H,te=null){if(!H)return;let T=pe(H),v=Gs(H.name);p.textContent=H.name;let N=v?.apta?D(" \xB7 muestra NMF apta para comparar"):D(" \xB7 muestra NMF descriptiva: bajo el m\xEDnimo de 100 intervenciones NMF para comparar perfiles");m.textContent=D("{n} filas H/D/N en {m} reuniones del corpus analizable \xB7 muestra curada visible: {count} fragmentos{sampleNote}",{n:at(Number(v?.n||0)),m:at(Number(v?.reuniones||0)),count:H.count,sampleNote:N}),q(T,H,H.count);let J=re(v),Z=T.find(ee=>ee.definition.id===te);if(Z){let ee=y.querySelectorAll(".voice-topic-row")[T.indexOf(Z)];ee?.classList.add("is-active"),ee?.setAttribute("aria-pressed","true")}else y.querySelector(".voice-topic-row")?.setAttribute("tabindex","0");J?.querySelector("summary")?.setAttribute("tabindex","0"),Be(H,Z?.rows||H.rows,Z?D(Z.definition.label):null,!Z)}function Ie(H){H&&(He(H),Me=H.name,ye=document.activeElement,g.hidden=!1,g.setAttribute("aria-hidden","false"),g.removeAttribute("inert"),document.body.classList.add("voice-profile-modal-open"),requestAnimationFrame(()=>g.classList.add("is-open")),x.focus({preventScroll:!0}))}function Ze(){g.hidden||(g.classList.remove("is-open"),g.setAttribute("aria-hidden","true"),g.setAttribute("inert",""),document.body.classList.remove("voice-profile-modal-open"),clearTimeout(fe),fe=setTimeout(()=>{g.hidden=!0,ye&&typeof ye.focus=="function"&&ye.focus({preventScroll:!0}),ye=null},340))}let G=()=>[...g.querySelectorAll('a[href], button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])')].map(H=>H).filter(H=>!H.hidden&&!H.closest("[hidden]")&&!H.closest("[inert]")&&(H.getClientRects().length>0||window.getComputedStyle(H).display!=="none"&&window.getComputedStyle(H).visibility!=="hidden"));g.setAttribute("inert",""),g.addEventListener("click",H=>{H.target===g&&Ze()}),x.addEventListener("click",Ze),g.querySelectorAll("[data-voice-profile-close]").forEach(H=>H.addEventListener("click",Ze)),g.querySelector(".voice-profile-dialog")?.addEventListener("keydown",H=>{H.key!=="Enter"&&H.key!==" "||!(H.target instanceof HTMLElement)||!H.target.matches(".voice-topic-row")||(H.preventDefault(),H.target.click())}),window.addEventListener("keydown",H=>{if(H.key==="Escape"&&!g.hidden){H.preventDefault(),Ze();return}if(H.key!=="Tab"||g.hidden)return;let te=G();if(!te.length){H.preventDefault(),x.focus({preventScroll:!0});return}let T=te[0],v=te[te.length-1];H.shiftKey&&(document.activeElement===T||!g.contains(document.activeElement))?(H.preventDefault(),v.focus()):!H.shiftKey&&(document.activeElement===v||!g.contains(document.activeElement))&&(H.preventDefault(),T.focus())});function we(H){if(!H){o.hidden=!1,s.hidden=!0,Bn.quoteIndex=-1;return}let te=se(H.rows),T=[`${H.toneCounts.hawkish} ${Q.hawkish}`,`${H.toneCounts.dovish} ${Q.dovish}`,`${H.toneCounts.neutral} neutral${H.toneCounts.neutral===1?"":ln?"s":"es"}`].join(" \xB7 ");if(o.hidden=!0,s.hidden=!1,a.textContent=H.name,c.textContent=`${H.count} ${$(H.count)} \xB7 ${H.minYear}\u2013${H.maxYear}`,l.textContent=D("Se\xF1ales detectadas en sus fragmentos citados: {tones}.",{tones:T}),u.textContent=ks(te.q.text||D("Sin texto disponible")),d.textContent=`\u2014 ${te.q.participant||H.name}, ${Er(te.q)||te.q.year||D("fecha no especificada")}`,Bn.quoteIndex=te.index,L&&(te.q.source?(L.hidden=!1,L.href=te.q.source):(L.hidden=!0,L.removeAttribute("href"))),A){let v=Gs(H.name);if(v){A.hidden=!1,A.innerHTML="";let N=document.createElement("strong");N.textContent=D("{n} filas H/D/N en el corpus analizable",{n:j(v.n)}),A.append(N,document.createTextNode(" "+D("({m} {meetings} de 132) \xB7 H {h} / D {d} / N {n} \xB7 score medio {score} (no calibrado)",{m:j(v.reuniones),meetings:v.reuniones===1?D("reuni\xF3n"):D("reuniones"),h:j(v.h),d:j(v.d),n:j(v.n_),score:oe(v.score)})))}else A.hidden=!0,A.textContent=""}}function Ne(H){k=k===H?null:H,Bn.participant=k,k&&(Bn.rendered=k),z.forEach(({card:te,voice:T})=>{let v=T.name===k;te.setAttribute("aria-pressed",String(v))}),we(k?B.find(te=>te.name===k):null),typeof t=="function"&&t()}h.addEventListener("click",()=>{let H=k?B.find(te=>te.name===k):null;Ie(H)}),B.forEach((H,te)=>{let T=document.createElement("div");T.setAttribute("role","listitem"),T.className="voice-card-item";let v=document.createElement("button");v.type="button",v.className="voice-card",v.setAttribute("aria-pressed","false"),v.setAttribute("aria-label",D("Seleccionar {name}: {count} {frag} entre {min} y {max}.",{name:H.name,count:H.count,frag:$(H.count),min:H.minYear,max:H.maxYear})),v.innerHTML=`
      <span class="voice-card-index"></span>
      <span class="voice-card-name"></span>
      <span class="voice-card-meta"></span>
      <span class="voice-card-years"></span>
      <span class="voice-signal-bar" aria-hidden="true">
        <i class="hawkish"></i><i class="dovish"></i><i class="neutral"></i>
      </span>`,v.querySelector(".voice-card-index").textContent=String(te+1).padStart(2,"0"),v.querySelector(".voice-card-name").textContent=H.name,v.querySelector(".voice-card-meta").textContent=`${H.count} ${$(H.count)}`,v.querySelector(".voice-card-years").textContent=`${H.minYear}\u2013${H.maxYear}`,["hawkish","dovish","neutral"].forEach(N=>{v.querySelector(`.voice-signal-bar .${N}`).style.width=`${H.toneCounts[N]/H.count*100}%`}),v.addEventListener("click",()=>Ne(H.name)),T.appendChild(v),n.appendChild(T),z.push({card:v,voice:H})});let ve="Enrique Marshall Rivera";B.some(H=>H.name===ve)&&Ne(ve),f.addEventListener("click",()=>{Bn.quoteIndex<0||(zs(Bn.quoteIndex),e(Bn.quoteIndex,{x:window.innerWidth*.54,y:window.innerHeight*.62}))}),wn(()=>{if(Q.hawkish=D("hawkish (restrictiva)"),Q.dovish=D("dovish (expansiva)"),Q.neutral="neutral",r.textContent=D("{voices} consejeros con citas \xB7 {comparable} con muestra apta para comparaci\xF3n \xB7 {curated} citas curadas",{voices:B.length,comparable:ie,curated:P}),z.forEach(({card:H,voice:te})=>{H.setAttribute("aria-label",D("Seleccionar {name}: {count} {frag} entre {min} y {max}.",{name:te.name,count:te.count,frag:$(te.count),min:te.minYear,max:te.maxYear}));let T=H.querySelector(".voice-card-meta");T&&(T.textContent=`${te.count} ${$(te.count)}`)}),we(k?B.find(H=>H.name===k):null),!g.hidden&&Me){let H=B.find(te=>te.name===Me);if(H){let te=[...y.querySelectorAll(".voice-topic-row")].findIndex(v=>v.classList.contains("is-active")),T=te>=0?pe(H)[te]?.definition.id:null;He(H,T)}}})}var dv=Ni(()=>{Qh();lv();Tu();Mu();Hs()});function ec(){return Lo||(window.d3?(Lo=Promise.resolve(window.d3),Lo):(Lo=new Promise((i,e)=>{let t=document.createElement("script");t.src="js/vendor/d3.min.js",t.async=!0,t.onload=()=>i(window.d3),t.onerror=()=>{Lo=null,e(new Error("No se pudo cargar js/vendor/d3.min.js"))},document.head.appendChild(t)}),Lo))}var Lo,pp=Ni(()=>{Lo=null});var xv={};Id(xv,{annualPointLabel:()=>mp,bindAnnualPointInteractions:()=>hv,getAnnualComposition:()=>Pw,getTimelineNote:()=>pv,initTimeline:()=>iA,renderAnnualDetail:()=>gp});function Nw(i){let e=i.height<620,t=Math.min(1060,i.width-40),n=e?Math.max(230,Math.min(300,i.height-132)):320,r=e?{top:24,right:18,bottom:44,left:46}:{top:40,right:30,bottom:60,left:56};return{shortViewport:e,width:t,height:n,margin:r,innerW:t-r.left-r.right,innerH:n-r.top-r.bottom}}function Fw(i,e,t){let n=d3.scaleTime().domain([ov,sv]).range([0,e]),r=d3.max(i,s=>Math.abs(s.value))||.1,o=d3.scaleLinear().domain([-r,r]).nice(5).range([t,0]);return{x:n,y:o}}function Bw(i,e,t,n,r,o){i.append("g").attr("transform",`translate(0,${r})`).call(d3.axisBottom(e).ticks(d3.timeYear.every(n<520?4:2)).tickFormat(d3.timeFormat("%Y"))).selectAll("text").style("fill","#e8ecf5").style("font-size","clamp(14px, 1.25vw, 16px)"),i.selectAll(".domain, .tick line").style("stroke","rgba(255,255,255,0.12)"),i.append("g").call(d3.axisLeft(t).ticks(4).tickFormat(s=>{if(Math.abs(s)<1e-9)return"0";let a=o===2?d3.format(".2f")(Math.abs(s)):d3.format(".1f")(Math.abs(s));return`${s>0?"+":"\u2212"}${a.replace(".",Sn)}`})).selectAll("text").style("fill","#e8ecf5").style("font-size","clamp(13px, 1.15vw, 15px)"),i.selectAll(".domain").style("stroke","none"),i.selectAll(".tick line").style("stroke","rgba(255,255,255,0.06)")}function Ow(i,e,t){i.append("line").attr("x1",0).attr("x2",t).attr("y1",e(0)).attr("y2",e(0)).style("stroke","rgba(255,255,255,0.15)").style("stroke-dasharray","4,4")}function Hw(i){let e="lineGrad",t=i.append("defs").append("linearGradient").attr("id",e).attr("x1","0%").attr("x2","100%");return t.append("stop").attr("offset","0%").attr("stop-color","#8ab4f8"),t.append("stop").attr("offset","50%").attr("stop-color","#ffd76a"),t.append("stop").attr("offset","100%").attr("stop-color","#8ab4f8"),e}function zw(i,e,t,n,r){let o=d3.line().defined(c=>c.value!==null).x(c=>t(c.date)).y(c=>n(c.value)).curve(d3.curveLinear),s=i.append("path").datum(e).attr("fill","none").attr("stroke",`url(#${r})`).attr("stroke-width",2.5).attr("d",o),a=s.node().getTotalLength();return s.attr("stroke-dasharray",a).attr("stroke-dashoffset",a),{path:s,totalLen:a}}function kw(i){let e=i.append("g").attr("class","timeline-spark").attr("opacity",0).attr("aria-hidden","true");e.append("circle").attr("class","timeline-spark-halo").attr("r",9),e.append("circle").attr("class","timeline-spark-core").attr("r",3.2);let t=i.append("text").attr("class","timeline-spark-year").attr("text-anchor","middle").attr("aria-hidden","true");return{spark:e,sparkYear:t}}function Gw(i,e,t){let n=[];return i.forEach(r=>{let o=e(r.date),s=t/(2*Math.max(1,i.length-1)),a=Math.max(0,Number(r.reuniones)||0);for(let c=0;c<a;c+=1)n.push({cx:o-s+(c+.5)/a*2*s})}),n}function Vw(i,e,t){return i.append("g").attr("class","timeline-meetings").attr("aria-hidden","true").selectAll("line").data(e).enter().append("line").attr("x1",n=>n.cx).attr("x2",n=>n.cx).attr("y1",t-8).attr("y2",t-2).style("stroke","rgba(255,255,255,0.13)").style("stroke-width",1.5)}function Xw(i,e,t,n){return i.append("g").attr("class","timeline-points").selectAll("circle").data(e).enter().append("circle").attr("class","timeline-point").attr("cx",r=>t(r.date)).attr("cy",r=>n(r.value)).attr("r",4).style("fill",Ww).style("stroke","#0a0e1a").style("stroke-width",2).style("opacity",.16)}function qw(i,e,t){let n=i.nodes();n.forEach((r,o)=>{r.setAttribute("role","button"),r.setAttribute("tabindex",o===0?"0":"-1"),r.setAttribute("aria-pressed",o===0?"true":"false"),r.setAttribute("aria-label",mp(r.__data__))}),hv(n,e,r=>gp(document,r),t),i.append("title").text(mp)}function jw(i,e,t,n,r,o){let s=o<520?2:1;return i.append("g").attr("class","timeline-values").selectAll("text").data(e.filter((a,c)=>c%s===0)).enter().append("text").attr("x",a=>t(a.date)).attr("y",a=>n(a.value)+(a.value>=0?-10:16)).attr("text-anchor","middle").style("fill","rgba(232,236,245,0.62)").style("font","600 10px var(--font-body)").style("font-variant-numeric","tabular-nums").style("opacity",.08).text(a=>`${a.value>=0?"+":"\u2212"}${Un(Math.abs(a.value),r)}`)}function Yw(i,e,t){i.append("text").attr("class","timeline-direction timeline-direction--high").attr("x",e).attr("y",12).attr("text-anchor","end").text(D("Hawkish \xB7 se\xF1al restrictiva +")),i.append("text").attr("class","timeline-direction timeline-direction--low").attr("x",e).attr("y",t+26).attr("text-anchor","end").text(D("Dovish \xB7 se\xF1al expansiva \u2212"))}function $w(i,e,t,n){let r=n,o=0;for(let s=0;s<e.length&&i>=t(e[s].date)-.5;s+=1)r=e[s].year,o=e[s].value;return{year:r,value:o}}function mv(i,e,t,n,r){let o=Uw();if(!o||wu())return null;let s=i.corpusSeries,a=document.createElement("canvas");return a.className="timeline-formation-canvas",a.setAttribute("aria-hidden","true"),e.appendChild(a),{api:o,canvas:a,ctx2d:a.getContext("2d"),formation:o.buildFormationParticles(s,{innerW:t.innerW,innerH:t.innerH,zeroY:r(0),xForYear:l=>n(new Date(l,6,1)),yearStep:s.length>1?(n(s[s.length-1].date)-n(s[0].date))/(s.length-1):t.innerW/10}),layout:t,slide:{x:0,y:0},dirty:!1}}function Kw(i){!i.dirty||!i.ctx2d||!i.canvas||(i.dirty=!1,i.ctx2d.setTransform(1,0,0,1,0,0),i.ctx2d.clearRect(0,0,i.canvas.width,i.canvas.height))}function gv(i,e,t){let{canvas:n,ctx2d:r,formation:o,layout:s,api:a,slide:c}=i;if(!n||!r||!n.clientWidth||!n.clientHeight)return;let l=Math.min(window.devicePixelRatio||1,2),u=Math.round(n.clientWidth*l),d=Math.round(n.clientHeight*l);(n.width!==u||n.height!==d)&&(n.width=u,n.height=d);let f=u/s.width,h=d/s.height;r.setTransform(f,0,0,h,s.margin.left*f,s.margin.top*h),r.clearRect(-s.margin.left,-s.margin.top,s.width,s.height);let g=s.width/n.clientWidth,x=1.25*Math.pow(o.factor,.35)*g;o.byClass.forEach((p,m)=>{let y=a.formationStyleAt(m,e);y.alpha<=.01||!p.length||(r.globalAlpha=y.alpha,r.fillStyle=`rgb(${y.color[0]},${y.color[1]},${y.color[2]})`,r.beginPath(),p.forEach(_=>{a.particlePositionAt(_,e.settle,t,c);let M=x*_.sizeJitter;r.moveTo(c.x+M,c.y),r.arc(c.x,c.y,M,0,Math.PI*2)}),r.fill())}),r.globalAlpha=1,i.dirty=!0}function Zw(i){return e=>{if(!i.path)return;let{state:t}=i,n=Math.max(0,Math.min(1,e));t.progress=n;let r=t.formationLayer||null,o=r?r.api.formationAt(n):null;t.lastPhases=o;let s=o?o.line:t.staticComplete?1:n,a=s*i.totalLen;i.path.attr("stroke-dashoffset",i.totalLen-a);let c=i.path.node().getPointAtLength(a),l=c.x,u=!t.staticComplete&&s>.004;i.spark.attr("transform",`translate(${c.x},${c.y})`).attr("opacity",u?1:0);let{year:d,value:f}=$w(l,i.series,i.x,2005);i.sparkYear.attr("x",Math.max(16,Math.min(i.innerW-16,l))).attr("y",f>=0?Math.min(i.innerH-14,c.y+24):Math.max(14,c.y-22)).attr("opacity",u?1:0).text(String(d));let h=x=>x<=l+.5,g=!!r&&s<=0;i.points.style("opacity",x=>g?0:h(i.x(x.date))?.95:.16),i.valueLabels.style("opacity",x=>g?0:h(i.x(x.date))?1:.08),i.meetingTicks.style("stroke",x=>!g&&h(x.cx)?"rgba(255,215,106,0.75)":"rgba(255,255,255,0.13)"),r&&(o.fade<1?gv(r,o,performance.now()/1e3):Kw(r))}}function Au(i){let{state:e}=i,t=document.getElementById("timelineContainer");if(!t)return;let n=i.yearSelect?.value||String(2005);e.built&&d3.select(t).selectAll("*").remove(),e.built=!0;let r=Nw(qr()),{width:o,height:s,margin:a,innerW:c,innerH:l}=r,u=i.corpusSeries,d=new Map(u.map(U=>[U.year,U])),f=Iw;i.noteEl&&(i.noteEl.innerHTML=f.note(Ja())),i.timelineDetail&&i.timelineDetail.setAttribute("aria-describedby","timelineSelectedSummary timelineCompositionText");let h=d3.select(t).append("svg").attr("width",o).attr("height",s).attr("viewBox",`0 0 ${o} ${s}`).attr("role","group").attr("aria-label",f.aria).attr("aria-describedby","timelineNote").style("max-width","100%").style("height","auto"),g=h.append("g").attr("transform",`translate(${a.left},${a.top})`),{x,y:p}=Fw(u,c,l),m=2;Bw(g,x,p,o,l,m),Ow(g,p,c);let y=Hw(h),_=i.years.map(U=>d.get(U)||{year:U,date:new Date(U,6,1),value:null,hasSample:!1}),{path:M,totalLen:C}=zw(g,_,x,p,y);e.path=M,e.totalLen=C;let{spark:w,sparkYear:A}=kw(g),L=Vw(g,Gw(u,x,c),l),E=Xw(g,u,x,p);qw(E,u,n);let b=jw(g,u,x,p,m,o);Yw(g,c,l),e.timelineGeom={layout:r,x,y:p},e.staticComplete=wu()||e.formationFailed,e.formationLayer=mv(i,t,r,x,p),gsap.to(t,{opacity:1,duration:.3}),e.render=Zw({path:M,totalLen:C,series:u,x,innerW:c,innerH:l,spark:w,sparkYear:A,points:E,valueLabels:b,meetingTicks:L,state:e}),e.render(Math.max(e.progress||0,e.formationAutoP||0)),i.syncPinHeight(),e.pinRefreshScheduled||(e.pinRefreshScheduled=!0,requestAnimationFrame(()=>{e.pinRefreshScheduled=!1,ScrollTrigger.refresh()}))}function Jw(i){return()=>{i.state.pending||i.state.built||(i.state.pending=!0,ec().then(()=>{i.state.pending=!1,Au(i),typeof i.kickFormationLoad=="function"&&i.kickFormationLoad()}).catch(t=>{i.state.pending=!1,console.warn("L\xEDnea de tiempo sin d3:",t)}))}}function Qw(){let i=Array.from({length:11},(o,s)=>2005+s),e=document.getElementById("timelineNote"),t=QE().filter(o=>i.includes(o.anio)).map(o=>({year:o.anio,date:new Date(o.anio,6,1),value:Number(o.tono),h:o.h,d:o.d,n_:o.n_,total:o.n,reuniones:o.reuniones})),n=document.getElementById("timelineDetail"),r=document.getElementById("timelineYearSelect");return r&&(r.innerHTML="",t.forEach(o=>{let s=document.createElement("option");s.value=String(o.year),s.textContent=String(o.year),r.appendChild(s)})),gp(document,t.find(o=>o.year===2005)),{years:i,corpusSeries:t,noteEl:e,timelineDetail:n,yearSelect:r}}function eA(i,e){return()=>{let n=[i,document.getElementById("timelineNote"),document.getElementById("timelineContainer"),document.querySelector(".timeline-next"),document.getElementById("timelineDetail")].filter(r=>r!==null).reduce((r,o)=>r+o.getBoundingClientRect().height,0);e.style.minHeight=`${Math.max(window.innerHeight,n+window.innerHeight*.16)}px`}}function tA(){let i=document.getElementById("stageResults");if(!i)return!1;let e=i.getBoundingClientRect();return e.top<window.innerHeight*2.5&&e.bottom>-window.innerHeight*1.5}function nA(i){let e=document.getElementById("stageResults");if(!e||typeof IntersectionObserver>"u")return;let t=new IntersectionObserver(n=>{n.some(r=>r.isIntersecting)&&(t.disconnect(),ec().catch(()=>{}),typeof i=="function"&&i())},{rootMargin:"150% 0px 150% 0px"});t.observe(e)}function iA(){let i=document.querySelector("[data-timeline-title]"),e=document.getElementById("stageTimeline"),t=document.querySelector(".timeline-pin-wrapper");if(!e||!t||!i)return;let n=eA(i,t);n(),window.addEventListener("resize",n),ScrollTrigger.addEventListener("refresh",n),window.__timelineResizeCleanup=()=>ScrollTrigger.removeEventListener("refresh",n),gsap.fromTo(i,{opacity:0,y:20},{opacity:1,y:0,duration:.8,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 88%",toggleActions:"play none none reverse"}});let r={built:!1,pending:!1,path:null,totalLen:0,render:()=>{},pinRefreshScheduled:!1,progress:0,formationLayer:null,formationFailed:!1,formationVisible:!1,driftRaf:0,lastPhases:null,timelineGeom:null,staticComplete:!1,scrubProgress:0,formationAutoP:0,formationAutoStarted:!1,formationAutoPending:!1},o={...Qw(),state:r,syncPinHeight:n,kickFormationLoad:()=>{},startFormationAutoplay:()=>{}};if(rA(o),o.state.driftRaf=requestAnimationFrame(function a(){o.state.driftRaf=requestAnimationFrame(a);let c=o.state.formationLayer,l=o.state.lastPhases;c&&l&&l.fade<1&&o.state.formationVisible&&gv(c,l,performance.now()/1e3)}),typeof IntersectionObserver<"u"){let a=new IntersectionObserver(l=>{o.state.formationVisible=l.some(u=>u.isIntersecting)}),c=document.getElementById("stageTimeline");c&&a.observe(c)}let s=Jw(o);wn(()=>{o.state.built&&Au(o),n()}),nA(()=>o.kickFormationLoad()),oA(o,s)}function rA(i){let e=r=>{if(!r){i.state.formationFailed=!0,i.state.built&&i.state.progress<.88&&Au(i);return}if(!i.state.built||i.state.formationLayer||wu())return;let o=document.getElementById("timelineContainer"),s=i.state.timelineGeom;!o||!s||(i.state.formationLayer=mv(i,o,s.layout,s.x,s.y),i.state.formationLayer&&(i.state.render(Math.max(i.state.progress||0,i.state.formationAutoP||0)),i.state.formationAutoPending&&(i.state.formationAutoPending=!1,n())))},t=()=>{Dw().then(e)};i.kickFormationLoad=t;let n=()=>{if(i.state.formationAutoStarted||wu())return;if(!i.state.formationLayer){i.state.formationAutoPending=!0;return}i.state.formationAutoStarted=!0;let r={p:i.state.formationAutoP||0};gsap.to(r,{p:1,duration:8*(1-r.p),ease:"none",onUpdate:()=>{i.state.formationAutoP=r.p,i.state.render(Math.max(r.p,i.state.scrubProgress||0))}})};i.startFormationAutoplay=n}function oA(i,e){if(typeof IntersectionObserver<"u"){let n=new IntersectionObserver(o=>{o.some(s=>s.isIntersecting)&&(n.disconnect(),i.kickFormationLoad(),e())},{rootMargin:"150% 0px 150% 0px"}),r=document.getElementById("stageTimeline");r&&n.observe(r)}ScrollTrigger.create({trigger:"#stageResults",start:"top 85%",once:!0,onEnter:()=>e()});let t;window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{i.state.built&&Au(i)},200)}),ScrollTrigger.create({trigger:"#stageTimeline",start:"top center",onEnter:()=>i.startFormationAutoplay(),onEnterBack:()=>i.startFormationAutoplay()}),ScrollTrigger.create({trigger:"#stageTimeline",start:"top top",end:"bottom bottom",pin:".timeline-pin-wrapper",scrub:.5,onUpdate:n=>{i.state.scrubProgress=n.progress,i.state.render(Math.max(n.progress,i.state.formationAutoP||0))},onRefresh:()=>{!i.state.built&&tA()&&e()}})}var gp,mp,fv,hv,pv,Pw,Iw,tc,Dw,Uw,wu,Ww,_v=Ni(()=>{pp();Kh();Tu();Mu();Hs();gp=(i,e)=>{let t=i.getElementById("timelineSelectedYear"),n=i.getElementById("timelineYearSelect"),r=i.getElementById("timelineSelectedSummary"),o=i.getElementById("timelineCompositionText"),s=i.getElementById("timelineHawkish"),a=i.getElementById("timelineDovish"),c=i.getElementById("timelineNeutral"),l=i.getElementById("timelineShareSummary");if(!e||!t||!r||!o||!s||!a||!c)return;let u=e.year??e.anio,d=Number(e.total??e.n)||0,f=Number(e.h)||0,h=Number(e.d)||0,g=Number(e.n_)||0;t.textContent=String(u),n&&(n.value=String(u));let x=Number(e.value??e.tono??0);if(r.textContent=D("{total} intervenciones H/D/N \xB7 {reuniones} reuniones \xB7 se\xF1al textual {signal}",{total:at(d),reuniones:at(Number(e.reuniones||0)),signal:`${x>=0?"+":"\u2212"}${Un(Math.abs(x),3)}`}),o.textContent=`Hawkish ${at(f)} \xB7 Dovish ${at(h)} \xB7 Neutral ${at(g)}`,l){let p=m=>`${d?Un(m/d*100,1):`0${Sn}0`} %`;l.textContent=D("Participaci\xF3n del a\xF1o \xB7 Hawkish {h} \xB7 Dovish {d} \xB7 Neutral {n}",{h:p(f),d:p(h),n:p(g)})}s.style.width=`${d?f/d*100:0}%`,a.style.width=`${d?h/d*100:0}%`,c.style.width=`${d?g/d*100:0}%`},mp=(i={})=>{let e=i.year??i.anio,t=Number(i.value??i.tono??0),n=Number(i.total??i.n)||0,r=Number(i.h)||0,o=Number(i.d)||0,s=Number(i.n_)||0,a=`${t>=0?"+":"\u2212"}${Un(Math.abs(t),3)}`;return D("{year}: se\xF1al textual {signal} \xB7 {total} intervenciones (H {h} / D {d} / N {n}) \xB7 {reuniones} reuniones",{year:e,signal:a,total:at(n),h:at(r),d:at(o),n:at(s),reuniones:at(Number(i.reuniones||0))})},fv=new WeakMap,hv=(i,e,t,n=null)=>{let r=Array.isArray(i[0])?i:[i],o=e.map((d,f)=>r.map(h=>h[f]).filter(Boolean)),a=o.flat()[0]?.ownerDocument?.getElementById("timelineYearSelect"),c=-1,l=(d,f=!1,h=0)=>{d<0||d>=e.length||!o[d]?.length||(c=d,o.forEach((g,x)=>{let p=x===c;g.forEach(m=>{m.setAttribute("aria-pressed",String(p)),m.setAttribute("tabindex",p?"0":"-1"),m.classList.toggle("is-selected",p),m.tagName.toLowerCase()==="circle"&&m.setAttribute("r",p?"6":"4")})}),f&&o[d][h]?.focus(),a&&(a.value=String(e[d].year??e[d].anio)),t(e[d]))};if(a){let d=fv.get(a);d||(d={selectYear:null},a.addEventListener("change",()=>d.selectYear?.(a.value)),fv.set(a,d)),d.selectYear=f=>{let h=e.findIndex(g=>String(g.year??g.anio)===String(f));h>=0&&l(h)}}r.forEach((d,f)=>{d.forEach((h,g)=>{h.addEventListener("click",()=>l(g)),h.addEventListener("keydown",x=>{let p=null;x.key==="Enter"||x.key===" "?p=g:x.key==="ArrowRight"||x.key==="ArrowDown"?p=Math.min(e.length-1,g+1):x.key==="ArrowLeft"||x.key==="ArrowUp"?p=Math.max(0,g-1):x.key==="Home"?p=0:x.key==="End"&&(p=e.length-1),p!==null&&(x.preventDefault(),l(p,p!==g,f))})})});let u=e.findIndex(d=>String(d.year??d.anio)===String(n));e.length&&l(u>=0?u:0)},pv=i=>{let e=vu(i)||0,t=i?.noDecidibles??0,n=e?Un(i.neutral/e*100,1):"\u2014";return D("Cada punto calcula <strong>(hawkish \u2212 dovish) / total H/D/N del a\xF1o</strong>, neutrales incluidas. La serie suma {analyzable} intervenciones clasificables, de {filas} filas brutas; {undecidable} no decidible queda fuera. Neutrales: {neutralShare} %. Es se\xF1al textual, no una medici\xF3n de la decisi\xF3n efectiva, y el score no est\xE1 calibrado.",{analyzable:at(e),filas:i?.filas!=null?at(i.filas):at(9725),undecidable:t,neutralShare:n})},Pw=i=>i.map(e=>{let t=Number(e.n)||0,n=Number(e.h)||0,r=Number(e.d)||0,o=Number(e.n_)||0;return{year:Number(e.year??e.anio),total:t,hawkish:n,dovish:r,neutral:o,shares:t>0?{hawkish:n/t,dovish:r/t,neutral:o/t}:{hawkish:0,dovish:0,neutral:0}}}),Iw={get aria(){return D("Se\xF1al textual anual del corpus: (hawkish \u2212 dovish) sobre el total de intervenciones H/D/N clasificables de cada a\xF1o")},note:pv},tc=null,Dw=()=>tc||(tc=new Promise(i=>{if(window.__rpmTimelineFormation){i(window.__rpmTimelineFormation);return}let e=document.createElement("script");e.src="js/timeline-formation.min.js",e.async=!0;let t=()=>{let n=window.__rpmTimelineFormation||null;n||(tc=null),i(n)};e.onload=t,e.onerror=t,setTimeout(()=>{window.__rpmTimelineFormation||(e.remove(),t())},4e3),document.head.appendChild(e)}),tc),Uw=()=>window.__rpmTimelineFormation||null,wu=()=>typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;Ww=i=>i.value>0?"#ffd76a":i.value<0?"#8ab4f8":"#cfd6e4"});var Lv={};Id(Lv,{INDEX_FACTOR:()=>vv,SHIFT_THRESHOLD:()=>Mv,formatEs:()=>ct,initValidation:()=>TA,meetingRankLabel:()=>Tv,meetingUncertainty:()=>bv,toIndex:()=>sA});function oc(i,e){let t=null;return()=>window[e]?Promise.resolve(window[e]):t||(t=new Promise((n,r)=>{let o=document.createElement("script");o.src=i,o.async=!0,o.onload=()=>{window[e]?n(window[e]):r(new Error(`${i} no defini\xF3 window.${e}`))},o.onerror=()=>{t=null,r(new Error(`No se pudo cargar ${i}`))},document.head.appendChild(o)}),t)}function Sv(i){let e=document.getElementById("anchorQuotes");if(!e)return;e.replaceChildren();let t={h:"Hawkish",d:"Dovish",n:"Neutral"};(i.citasAncla||[]).forEach(n=>{let r=document.createElement("article");r.className=`anchor-card anchor-card--${n.etiqueta}`;let o=document.createElement("span");o.className="anchor-tag",o.textContent=t[n.etiqueta]||n.etiqueta;let s=document.createElement("blockquote");s.textContent=n.texto,s.setAttribute("lang","es");let a=document.createElement("footer");a.textContent=`${n.actor} \xB7 ${Ws(n.fecha)} \xB7 prob. ${t[n.etiqueta]?.toLowerCase()||""} ${ct(n.prob,2)} ${D("(no calibrada)")} \xB7 score ${zt(n.score,2)}`;let c=document.createElement("a");c.href=n.fuente,c.target="_blank",c.rel="noopener noreferrer",c.textContent=D("Ver acta en bcentral.cl \u2197"),a.appendChild(document.createTextNode(" \xB7 ")),a.appendChild(c),r.append(o,s,a),e.appendChild(r)})}function wv(i){let e=document.getElementById("heatmapGrid"),t=document.getElementById("heatmapCaption");if(!e)return;let n=i.heatmap||[],r=document.createElement("table");r.className="heatmap-table";let o=document.createElement("thead"),s=document.createElement("tr");[D("Eje tem\xE1tico"),"Hawkish %","Dovish %","Neutral %",D("Tono neto"),"n"].forEach(c=>{let l=document.createElement("th");l.textContent=c,l.scope="col",s.appendChild(l)}),o.appendChild(s),r.appendChild(o);let a=document.createElement("tbody");if(n.forEach(c=>{let l=document.createElement("tr");[{text:`${D(c.corto)} \u2014 ${D(c.nombre)}`,className:"heatmap-axis"},{text:ct(c.h,1),shade:[255,215,106,Math.min(.85,c.h/25)]},{text:ct(c.d,1),shade:[138,180,248,Math.min(.85,c.d/25)]},{text:ct(c.n_,1),shade:[203,213,225,.12]},{text:zt(c.tono,3),className:c.tono>.02?"is-tonoh":c.tono<-.02?"is-tonod":""},{text:at(c.n),className:"heatmap-n"}].forEach((d,f)=>{let h=f===0?document.createElement("th"):document.createElement("td");if(f===0&&(h.scope="row"),h.textContent=d.text,d.className&&(h.className=d.className),d.shade){let[g,x,p,m]=d.shade;h.style.background=`rgba(${g},${x},${p},${m.toFixed(2)})`,m>=.4&&(h.style.color="#14100a")}l.appendChild(h)}),a.appendChild(l)}),r.appendChild(a),e.replaceChildren(r),t&&n.length){let c=n[0],l=n.slice(1),u=Math.min(...l.map(f=>f.tono)),d=Math.max(...l.map(f=>f.tono));t.textContent=D("Solo la inflaci\xF3n es direccional: hawkish {h}% \xB7 dovish {d}% \xB7 tono neto {tono} (n={n}). Los otros cinco ejes quedan entre {min} y {max}: la postura nace de la inflaci\xF3n, no del discurso general.",{h:ct(c.h,1),d:ct(c.d,1),tono:zt(c.tono,3),n:at(c.n),min:zt(u,3),max:zt(d,3)})}}function yv(i,e,t,n){let r=document.createElement("div");r.className="prevalence-row";let o=document.createElement("span");o.className="prevalence-name",o.textContent=e;let s=document.createElement("span");s.className="prevalence-track",["gold","natural"].forEach(c=>{let l=c==="gold"?t:n,u=document.createElement("i");u.className=`prevalence-bar prevalence-bar--${c}`,u.style.width=`${Math.round(l*100)}%`,u.title=`${c==="gold"?"Gold":D("Prevalencia natural")}: ${ct(l,3)}`,s.appendChild(u)});let a=document.createElement("span");a.className="prevalence-values",a.textContent=`${ct(t,3)} \u2192 ${ct(n,3)}`,r.append(o,s,a),i.appendChild(r)}function fA(i){let e=document.createElement("p");e.className="prevalence-legend";let t=(n,r)=>{let o=document.createElement("span");o.className="prevalence-legend-item";let s=document.createElement("i");return s.className=`legend-swatch legend-swatch--${n}`,s.setAttribute("aria-hidden","true"),o.append(s,document.createTextNode(r)),o};e.append(t("gold",D("Precisi\xF3n en el gold enriquecido (barra superior)")),t("natural",D("Precisi\xF3n con prevalencia natural del corpus (barra inferior)"))),i.appendChild(e)}function Av(i){let e=document.getElementById("prevalenceBanner");if(!e)return;e.replaceChildren();let t=i.prevalencia||{};fA(e),yv(e,D("Precisi\xF3n hawkish"),t.hGold,t.hNatural),yv(e,D("Precisi\xF3n dovish"),t.dGold,t.dNatural);let n=document.createElement("p");n.className="prevalence-chips",n.textContent=D("El gold es una muestra enriquecida (234 neutrales de 299), no la prevalencia natural del corpus (H {h}% \xB7 D {d}%). Baseline de diccionario: {diccionario} (cifra del cotejo previo, no recalculada en esta entrega) frente a {wc600} del W+C+600 en la misma evaluaci\xF3n ciega. Cuando el ensamble es un\xE1nime acierta {unanime}; con desacuerdo, {desacuerdo} (muestra chica: tambi\xE9n se declara). Solo {pct}% de las intervenciones ({n}) queda bajo 0,5 de probabilidad m\xE1xima no calibrada.",{h:ct(499/9724*100,1),d:ct(360/9724*100,1),diccionario:ct(t.diccionario,3),wc600:ct(t.wc600,3),unanime:ct(t.unanime,3),desacuerdo:ct(t.desacuerdo,3),pct:ct(t.probBajaPct,1),n:at(t.probBajaN)}),e.appendChild(n)}function Rv(i,e){let t=hA(),n={top:26,right:16,bottom:44,left:48};i.replaceChildren();let r=d3.select(i).append("svg").attr("width",t).attr("height",e).attr("viewBox",`0 0 ${t} ${e}`).style("max-width","100%").style("height","auto"),o=r.append("g").attr("transform",`translate(${n.left},${n.top})`),s=t-n.left-n.right,a=e-n.top-n.bottom;return{svg:r,g:o,width:t,height:e,innerW:s,innerH:a}}function Cv(i,e,t){i.append("g").attr("transform",`translate(0,${t})`).call(d3.axisBottom(e).ticks(d3.timeYear.every(2)).tickFormat(d3.timeFormat("%Y"))).selectAll("text").style("fill","#e8ecf5").style("font-size","12px"),i.selectAll(".domain, .tick line").style("stroke","rgba(255,255,255,0.12)")}function Ev(i){return`${Ws(i.fecha)} \xB7 ${D("\xEDndice")} ${zt(i.indice,1)} \xB7 ${D("Consejo:")} ${ic(i)}`}function mA(i,e,t,n,r){let o=i.append("g").attr("class","tpm-markers").selectAll("g").data(e.filter(a=>a.accion)).enter().append("g").attr("class","tpm-marker").attr("data-meeting",a=>a.id).attr("transform",a=>`translate(${t(nc(a.fecha))},${n(a.indice)})`).attr("tabindex",0).attr("role","button").attr("aria-label",a=>Ev(a)).style("cursor","pointer");o.each(function(c){let l=d3.select(this),u=Math.abs(Number(c.magPb||0)),d=3+Math.min(5,u/60);l.append("circle").attr("class","tpm-marker-hit").attr("r",10).style("fill","rgba(0,0,0,0)").style("pointer-events","all"),c.accion==="subir"?l.append("path").attr("d",`M0,${-d} L${d},${d} L${-d},${d} Z`):c.accion==="bajar"?l.append("path").attr("d",`M0,${d} L${d},${-d} L${-d},${-d} Z`):l.append("rect").attr("x",-5).attr("y",-1.4).attr("width",10).attr("height",2.8),l.selectAll("path, rect").attr("fill",pA[c.accion]).attr("fill-opacity",.92).attr("stroke","#0a0e1a").attr("stroke-width",1.3).style("pointer-events","none"),l.append("title").text(Ev(c))});let s=o.node()?.parentNode;if(s){let a=c=>{let u=(c instanceof Element?c.closest(".tpm-marker"):null)?.getAttribute("data-meeting");u&&r?.(u)};s.addEventListener("click",c=>a(c.target)),s.addEventListener("keydown",c=>{let l=c.key;l!=="Enter"&&l!==" "||(c.preventDefault(),a(c.target))})}return o}function gA(i,e){if(typeof d3>"u")return;let t=document.getElementById("tpmChart"),n=document.getElementById("tpmCaption");if(!t)return;let r=i.reuniones||[],o=window.innerHeight<620,{g:s,innerW:a,innerH:c}=Rv(t,o?260:340);t.setAttribute("role","img"),t.setAttribute("aria-label",D("\xCDndice de tono por reuni\xF3n en escala menos diez a m\xE1s diez, con la TPM acordada por el Consejo."));let l=d3.scaleTime().domain([new Date(2005,0,1),new Date(2015,11,31)]).range([0,a]),u=d3.scaleLinear().domain([-10,10]).range([c,0]);s.append("g").call(d3.axisLeft(u).ticks(4).tickFormat(g=>zt(g,0))).selectAll("text").style("fill","#e8ecf5").style("font-size","12px"),s.selectAll(".domain").style("stroke","none"),s.selectAll(".tick line").style("stroke","rgba(255,255,255,0.06)"),s.append("line").attr("x1",0).attr("x2",a).attr("y1",u(0)).attr("y2",u(0)).style("stroke","rgba(255,255,255,0.18)").style("stroke-dasharray","4,4"),Cv(s,l,c);let d=d3.line().x(g=>l(nc(g.fecha))).y(g=>u(g.indice)).curve(d3.curveLinear);s.append("path").datum(r).attr("fill","none").attr("stroke","#ffd76a").attr("stroke-width",2).attr("d",d);let f=a<560;if(s.append("g").attr("class","tpm-shifts").selectAll("circle").data(r.filter(g=>Math.abs(Number(g.shift3||0))>=Mv)).enter().append("circle").attr("cx",g=>l(nc(g.fecha))).attr("cy",g=>u(g.indice)).attr("r",f?5.25:6.5).attr("fill","none").attr("stroke",f?"rgba(255,255,255,0.38)":"rgba(255,255,255,0.45)").attr("stroke-dasharray","3,3"),[{id:"RPM-2009-02-12",texto:D("2009 \xB7 crisis: giro dovish"),anchor:"start",dx:10,yLabel:f?u(7.4):14},{id:"RPM-2015-03-19",texto:D("2015 \xB7 giro hawkish"),anchor:"end",dx:-12,dy:-36,yLabel:f?u(5.4):void 0}].forEach(({id:g,texto:x,anchor:p,dx:m,dy:y=-20,yLabel:_})=>{let M=r.find(L=>L.id===g);if(!M)return;let C=l(nc(M.fecha)),w=u(M.indice),A=_??Math.max(12,w+y);s.append("line").attr("class","chart-annotation-line").attr("x1",C).attr("x2",C).attr("y1",w).attr("y2",A+4),s.append("text").attr("class","chart-annotation").attr("x",C+m).attr("y",A).attr("text-anchor",p).text(x)}),mA(s,r,l,u,e),s.append("text").attr("class","chart-note-text").attr("x",a).attr("y",12).attr("text-anchor","end").text(D("Hawkish + \xB7 \xEDndice \u221210/+10 (tono \xD740)")),n){let g=i.validacion?.porAccion||{},x=p=>zt(g[p]?.tono,3);n.textContent=D("El \xEDndice por reuni\xF3n contra la magnitud firmada de los acuerdos: correlaci\xF3n {corr} en {nPares} de {total} reuniones (una sin magnitud registrada en el acta). Tono medio seg\xFAn lo acordado: subir {subir} \xB7 bajar {bajar} \xB7 mantener {mantener}. Los anillos marcan giros del shift (media de 3 reuniones vs las 3 previas, |shift| \u2265 0,08): 2009 crisis dovish y 2015. Tri\xE1ngulos: direcci\xF3n acordada; tama\xF1o: magnitud en pb. Es asociaci\xF3n descriptiva, no causalidad.",{corr:ct(i.validacion?.corr,3),nPares:i.validacion?.nPares||"\u2014",total:r.length,subir:x("subir"),bajar:x("bajar"),mantener:x("mantener")})}}function xA(i,e,t){let n=document.getElementById("dispersionChart");if(!xp?.dibujar||!rc?.filas?.length||!n)return 0;let r=xp.dibujar({contenedor:n,datos:rc,reuniones:i.reuniones||[],animar:e,alElegir:s=>{t?.(s);let a=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("meetingExplorer")?.scrollIntoView({behavior:a?"auto":"smooth",block:"center"})},decSep:Sn,textos:{institucional:D("Voz institucional"),verReunion:D("Ver esta reuni\xF3n en el explorador"),etiquetas:[D("Neutral"),D("Hawkish"),D("Dovish")],chips:[D("La nube"),D("Por fecha"),D("Por consejero"),D("Por etiqueta"),D("La banda")],replay:D("Reproducir el recorrido"),captions:[D("El universo: {n} intervenciones en una nube, todav\xEDa sin orden. (Muestra de 1 de cada {cada} sobre {total}.)"),D("Por fecha y score: el tiempo manda; arriba lo hawkish, abajo lo dovish, al centro la masa neutral."),D("Por consejero: cada columna es una voz, ordenada por su score medio; la institucional, en anillo dorado, va al final."),D("Por etiqueta: tres estratos sobre el tiempo. Las neutrales se aten\xFAan para leer las minor\xEDas direccionales."),D("La banda de siempre: m\xEDnimo\u2013m\xE1x. por consejero y l\xEDnea institucional sobre la nube.")],ejeY:s=>zt(s,1),fecha:s=>Ws(s),scoreLinea:(s,a)=>D("Etiqueta {etiqueta} \xB7 score {score} (no calibrado)",{etiqueta:s,score:a})}});if(!r)return 0;n.setAttribute("role","img"),n.setAttribute("aria-label",D("Nube de intervenciones que muta entre formaciones por fecha, consejero y etiqueta. Cada punto es una intervenci\xF3n; los botones cambian la formaci\xF3n y el cursor identifica cada punto para saltar a su reuni\xF3n."));let o=document.getElementById("dispersionNote");if(o){let s=i.dispersion||{};o.textContent=D("Cada punto es una intervenci\xF3n de un miembro del Consejo o de la voz institucional. La nube muta entre formaciones \u2014por fecha y score, por consejero y por etiqueta\u2014 y el cursor identifica cada punto para saltar a su reuni\xF3n. Dispersi\xF3n media {media}, m\xE1xima {maxima} en las medias por consejero; la voz institucional no se rankea contra las personas.",{media:ct(s.spreadMedio,3),maxima:ct(s.spreadMax,3)})+D(" Muestra determinista: 1 de cada {cada} intervenciones ({n} de {total}), en orden de palabra, as\xED que conserva las proporciones del universo.",{cada:r.cada,n:at(r.n),total:at(r.total)})}return r}function _A(i){if(typeof d3>"u")return;let e=document.getElementById("dispersionChart"),t=document.getElementById("dispersionNote");if(!e)return;let n=(i.reuniones||[]).filter(p=>p.consejeros&&p.consejo),r=window.innerHeight<620,{g:o,innerW:s,innerH:a}=Rv(e,r?240:320);e.setAttribute("role","img"),e.setAttribute("aria-label",D("Banda de dispersi\xF3n de los consejeros por reuni\xF3n y l\xEDnea del Consejo institucional."));let c=d3.scaleTime().domain([new Date(2005,0,1),new Date(2015,11,31)]).range([0,s]),l=d3.scaleLinear().domain([-1,1]).range([a,0]);o.append("g").call(d3.axisLeft(l).ticks(4).tickFormat(p=>zt(p,1))).selectAll("text").style("fill","#e8ecf5").style("font-size","12px"),o.selectAll(".domain").style("stroke","none"),o.selectAll(".tick line").style("stroke","rgba(255,255,255,0.06)"),o.append("line").attr("x1",0).attr("x2",s).attr("y1",l(0)).attr("y2",l(0)).style("stroke","rgba(255,255,255,0.18)").style("stroke-dasharray","4,4"),Cv(o,c,a);let u=p=>c(nc(p.fecha)),d=d3.area().x(u).y0(p=>l(p.consejeros.min)).y1(p=>l(p.consejeros.max));o.append("path").datum(n).attr("class","dispersion-band").attr("fill","rgba(138,180,248,0.20)").attr("stroke","none").attr("d",d);let f=d3.line().x(u).y(p=>l(p.consejeros.media));o.append("path").datum(n).attr("fill","none").attr("stroke","rgba(138,180,248,0.75)").attr("stroke-width",1.2).attr("stroke-dasharray","4,3").attr("d",f);let h=d3.line().x(u).y(p=>l(p.consejo.score));o.append("path").datum(n).attr("fill","none").attr("stroke","#ffd76a").attr("stroke-width",2).attr("d",h),o.append("g").selectAll("circle").data(n).enter().append("circle").attr("cx",u).attr("cy",p=>l(p.consejo.score)).attr("r",2.2).attr("fill","#ffd76a").append("title").text(p=>D("{fecha} \xB7 Consejo institucional {score} (n={n}) \xB7 consejeros {min} a {max} (n={n2})",{fecha:Ws(p.fecha),score:zt(p.consejo.score,2),n:p.consejo.n,min:zt(p.consejeros.min,2),max:zt(p.consejeros.max,2),n2:p.consejeros.n}));let x=o.append("g").attr("class","chart-legend").attr("transform",`translate(${s-264}, 0)`);if(x.append("rect").attr("x",0).attr("y",0).attr("width",256).attr("height",38).attr("rx",6).attr("fill","rgba(10,14,26,0.78)"),x.append("rect").attr("x",10).attr("y",6).attr("width",22).attr("height",8).attr("fill","rgba(138,180,248,0.35)"),x.append("text").attr("class","chart-legend-text").attr("x",40).attr("y",14).text(D("Banda: consejeros (m\xEDn.\u2013m\xE1x.)")),x.append("line").attr("x1",10).attr("x2",32).attr("y1",28).attr("y2",28).attr("stroke","#ffd76a").attr("stroke-width",2.5),x.append("text").attr("class","chart-legend-text").attr("x",40).attr("y",32).text(D("L\xEDnea dorada: Consejo institucional")),t){let p=i.dispersion||{};t.textContent=D("Banda: m\xEDnimo\u2013m\xE1ximo del score medio por consejero en cada reuni\xF3n (dispersi\xF3n media {media}, m\xE1xima {maxima}; score continuo no calibrado). L\xEDnea dorada: score medio de las intervenciones del Consejo institucional en esa reuni\xF3n (n visible en el explorador de abajo). La voz institucional no se rankea contra las personas: es una voz m\xE1s del acta, con muestra chica por reuni\xF3n.",{media:ct(p.spreadMedio,3),maxima:ct(p.spreadMax,3)})}}function yp(i,e,t,n){if(xA(i,e,n))return;if(t){_A(i);return}let r=document.getElementById("dispersionChart");r&&(r.textContent=D("Gr\xE1fico no disponible: no se pudo cargar D3. El resto de la secci\xF3n sigue visible."))}function yA(i,e,t){let n=document.getElementById("tpmChart");if(!_p?.dibujar||!rc?.filas?.length||!n)return 0;let r=_p.dibujar({contenedor:n,datos:rc,reuniones:i.reuniones||[],animar:e,d3:typeof d3<"u"?d3:null,alElegir:s=>{t?.(s);let a=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("meetingExplorer")?.scrollIntoView({behavior:a?"auto":"smooth",block:"center"})},decSep:Sn,textos:{institucional:D("Voz institucional"),verReunion:D("Ver esta reuni\xF3n en el explorador"),etiquetas:[D("Neutral"),D("Hawkish"),D("Dovish")],acciones:{subir:D("Subir"),mantener:D("Mantener"),bajar:D("Bajar")},chips:[D("El fondo"),D("En el tiempo"),D("Por decisi\xF3n"),D("Tono \xD7 TPM")],replay:D("Reproducir el recorrido"),captions:[D("El fondo: cientos de intervenciones todav\xEDa sin lugar. Al entrar, empiezan a formar el gr\xE1fico."),D("En el tiempo: cada reuni\xF3n es un pu\xF1ado; su altura es el tono acordado en esa sesi\xF3n."),D("Por decisi\xF3n: subir, mantener o bajar. El tono no siempre acompa\xF1a el gesto."),D("Tono \xD7 TPM: cada intervenci\xF3n queda sobre el acuerdo de su reuni\xF3n. La nube forma el gr\xE1fico de siempre.")],anotaciones:[D("2009 \xB7 crisis: giro dovish"),D("2015 \xB7 giro hawkish")],ejeY:s=>zt(s,0),ejeX:s=>zt(s,0),fecha:s=>Ws(s),setLinea:(s,a,c)=>D("Etiqueta {etiqueta} \xB7 score medio {score} \xB7 {n} intervenciones",{etiqueta:s,score:a,n:c}),accionDe:s=>ic(s)}});if(!r)return 0;n.setAttribute("role","img"),n.setAttribute("aria-label",D("Gr\xE1fico de tono contra TPM formado por intervenciones: la nube del fondo muta entre el tiempo, la decisi\xF3n y el tono por magnitud. Los botones cambian la formaci\xF3n y el cursor identifica cada conjunto."));let o=document.getElementById("tpmCaption");if(o){let s=i.reuniones||[],a=i.validacion?.porAccion||{},c=l=>zt(a[l]?.tono,3);o.textContent=D("El \xEDndice por reuni\xF3n contra la magnitud firmada de los acuerdos: correlaci\xF3n {corr} en {nPares} de {total} reuniones (una sin magnitud registrada en el acta). Tono medio seg\xFAn lo acordado: subir {subir} \xB7 bajar {bajar} \xB7 mantener {mantener}. Los anillos marcan giros del shift (media de 3 reuniones vs las 3 previas, |shift| \u2265 0,08): 2009 crisis dovish y 2015. Tri\xE1ngulos: direcci\xF3n acordada; tama\xF1o: magnitud en pb. Es asociaci\xF3n descriptiva, no causalidad.",{corr:ct(i.validacion?.corr,3),nPares:i.validacion?.nPares||"\u2014",total:s.length,subir:c("subir"),bajar:c("bajar"),mantener:c("mantener")})+D(" Cada p\xEDldora es un conjunto de intervenciones de un consejero en una reuni\xF3n; su largo es su volumen.")}return r}function Ep(i,e,t,n){if(yA(i,e,n))return;if(t){gA(i,n);return}let r=document.getElementById("tpmChart");r&&(r.textContent=D("Gr\xE1fico no disponible: no se pudo cargar D3. El resto de la secci\xF3n sigue visible."))}function EA(i){let e=document.createElement("article");e.className=`meeting-quote meeting-quote--${i.etiqueta}`;let t=document.createElement("blockquote");t.textContent=i.texto,t.setAttribute("lang","es");let n=document.createElement("footer"),r=i.etiqueta==="h"?"hawkish":i.etiqueta==="d"?"dovish":"neutral";return n.textContent=`${i.actor} \xB7 prob. ${r} ${ct(i.prob,2)} ${D("(no calibrada)")} \xB7 score ${zt(i.score,2)} \xB7 ${D("ensamble")} ${D(i.acuerdo)}`,e.append(t,n),e}function vA(i,e,t){let n=document.getElementById("meetingSummary"),r=document.getElementById("meetingQuotes"),o=document.getElementById("meetingFlag");if(!n||!r||!o||!i)return;if(n.textContent=`${Ws(i.fecha)} \xB7 ${D("\xEDndice")} ${zt(i.indice,1)} (${D("tono")} ${zt(i.tono,3)}) \xB7 ${D("TPM acordada:")} ${ic(i)} \xB7 ${at(i.n)} ${D("intervenciones")} (H ${i.h} \xB7 D ${i.d} \xB7 N ${at(i.n_)}; ${D("conteos del modelo, no verdad")})`+(t?D(" Es {rank}.",{rank:t}):""),r.replaceChildren(),e===void 0){let a=document.createElement("p");a.className="meeting-quotes-loading",a.textContent=D("Cargando las citas literales de esta reuni\xF3n\u2026"),r.appendChild(a)}else if(e===null){let a=document.createElement("p");a.className="meeting-quotes-loading",a.textContent=D("No se pudieron cargar las citas literales (payload diferido). La ficha de la reuni\xF3n y los gr\xE1ficos siguen disponibles."),r.appendChild(a)}else if(e.forEach(a=>r.appendChild(EA(a))),!e.length){let a=document.createElement("p");a.textContent=D("Sin cita con keyword de pol\xEDtica en esta reuni\xF3n."),r.appendChild(a)}let s=bv(i,e||void 0);if(o.classList.toggle("is-uncertain",s.incierto),s.incierto){let a=[];s.desacuerdo&&a.push(D("el ensamble discrepa en {pct}% de la reuni\xF3n",{pct:ct(i.desacuerdo*100,0)})),s.probBaja&&a.push(D("alguna cita mostrada queda bajo {t} de probabilidad no calibrada",{t:ct(.5,1)})),o.textContent=D("Lectura con incertidumbre: {motivos}. En la evaluaci\xF3n ciega, el ensamble un\xE1nime acierta {a} y con desacuerdo {b}.",{motivos:a.join(D(" y ")),a:ct(.868,3),b:ct(.583,3)})}else o.textContent=D("Lectura comparativamente firme: ensamble mayoritariamente un\xE1nime y citas sobre {t}.",{t:ct(.5,1)})}function MA(i,e,t){let n=document.getElementById("meetingSelect"),r=document.getElementById("meetingPrev"),o=document.getElementById("meetingNext");if(!n)return;let s=i.reuniones||[];s.forEach(g=>{let x=document.createElement("option");x.value=g.id,x.textContent=D("{fecha} \xB7 \xEDndice {indice} \xB7 {accion}",{fecha:g.fecha,indice:zt(g.indice,1),accion:ic(g)}),n.appendChild(x)});let a=null,c=!1,l=g=>{let x=g.id;if(c)return null;if(a)return x&&a[x]||[]},u=g=>vA(g,l(g),Tv(g,s)),d=0,f=g=>{g<0||g>=s.length||(d=g,n.value=s[g].id,u(s[g]),e?.(s[g].id))};n.addEventListener("change",()=>{let g=s.findIndex(x=>x.id===n.value);g>=0&&(t?.(),f(g))}),r?.addEventListener("click",()=>{t?.(),f(d-1)}),o?.addEventListener("click",()=>{t?.(),f(d+1)});let h=s.findIndex(g=>g.id==="RPM-2009-02-12");return f(h>=0?h:0),{selectById:g=>{let x=s.findIndex(p=>p.id===g);x>=0&&(t?.(),f(x))},setCitas:g=>{a=g,u(s[d])},setCitasFailed:()=>{c=!0,u(s[d])},rerender:()=>{s.forEach((g,x)=>{let p=n.options[x];p&&(p.textContent=D("{fecha} \xB7 \xEDndice {indice} \xB7 {accion}",{fecha:g.fecha,indice:zt(g.indice,1),accion:ic(g)}))}),u(s[d])}}}function vp(i){document.querySelectorAll("#tpmChart .tpm-marker.is-selected").forEach(t=>t.classList.remove("is-selected")),document.querySelector(`#tpmChart .tpm-marker[data-meeting="${i}"]`)?.classList.add("is-selected")}function bA(i){if(!i.data)return;Sv(i.data),wv(i.data),Av(i.data),Ep(i.data,!1,i.hasD3,t=>i.explorer?.selectById(t)),yp(i.data,!1,i.hasD3,t=>i.explorer?.selectById(t)),i.explorer?.rerender?.();let e=document.getElementById("meetingSelect");vp(e?.value)}function TA(){let i=document.getElementById("stageValidation");if(!i)return;let e=!1,t=!1,n=null,r=null,o=!1,s=()=>{o||!n||(o=!0,cA().then(u=>n?.setCitas(u)).catch(u=>{console.warn("Citas literales de Fase 3 no disponibles:",u),n?.setCitasFailed()}))},a=(u,d,f,h,g)=>{r=u,t=d,rc=f,xp=h,_p=g,Sv(u),wv(u),Av(u),Ep(u,!0,t,m=>n?.selectById(m)),yp(u,!0,t,m=>n?.selectById(m)),n=MA(u,vp,s);let x=document.getElementById("meetingExplorer");if(x&&typeof IntersectionObserver<"u"){let m=new IntersectionObserver(y=>{y.some(_=>_.isIntersecting)&&(m.disconnect(),s())},{rootMargin:"80% 0px 80% 0px"});m.observe(x)}else s();i.classList.add("is-loaded"),document.getElementById("validationFallback")?.remove();let p;window.addEventListener("resize",()=>{clearTimeout(p),p=setTimeout(()=>{Ep(r,!1,t,y=>n?.selectById(y)),yp(r,!1,t,y=>n?.selectById(y));let m=document.getElementById("meetingSelect");vp(m?.value)},200)})};wn(()=>bA({data:r,explorer:n,hasD3:t}));let c=()=>{if(e)return;e=!0;let u=ec().then(()=>!0).catch(f=>(console.warn("D3 no disponible para la secci\xF3n de validaci\xF3n:",f),!1)),d=Promise.all([lA().catch(()=>null),uA().catch(()=>null),dA().catch(()=>null)]);aA().then(f=>Promise.all([u,d]).then(([h,[g,x,p]])=>a(f,h,g,x,p))).catch(f=>console.warn("Secci\xF3n de validaci\xF3n sin datos:",f))};if(typeof IntersectionObserver>"u"){c();return}let l=new IntersectionObserver(u=>{u.some(d=>d.isIntersecting)&&(l.disconnect(),i.classList.add("is-inview"),c())},{rootMargin:"120% 0px 120% 0px"});l.observe(i)}var vv,Mv,sA,bv,Tv,ct,zt,nc,ic,Ws,aA,cA,rc,xp,lA,uA,_p,dA,hA,pA,Pv=Ni(()=>{pp();Hs();vv=40,Mv=.08,sA=i=>{if(i==null||i==="")return null;let e=Number(i);return Number.isFinite(e)?Math.round(e*vv*10)/10:null},bv=(i,e)=>{let t=Array.isArray(e)?e:Array.isArray(i?.citas)?i.citas:[],n=Number(i?.desacuerdo||0)>=.1,r=t.some(o=>Number(o?.prob)<.5);return{incierto:n||r,desacuerdo:n,probBaja:r}},Tv=(i,e)=>{let t=Array.isArray(e)?e:[],n=t.length;if(!i||!n)return"";let o=[...t].sort((s,a)=>Number(a?.indice||0)-Number(s?.indice||0)).findIndex(s=>s?.id===i.id)+1;return o===1?D("la lectura m\xE1s hawkish de las {total} reuniones",{total:n}):o===n?D("la lectura m\xE1s dovish de las {total} reuniones",{total:n}):o<=10&&n>10?D("entre las 10 lecturas m\xE1s hawkish (puesto {puesto} de {total})",{puesto:o,total:n}):n-o<10&&n>10?D("entre las 10 lecturas m\xE1s dovish (puesto {desde} de {total} desde abajo)",{desde:n-o+1,total:n}):D("una lectura intermedia (puesto {puesto} de {total} en orden hawkish)",{puesto:o,total:n})},ct=(i,e=3)=>{let t=Number(i);if(!Number.isFinite(t))return"\u2014";let n=Math.abs(t).toFixed(e).replace(".",Sn);return`${t<0?"\u2212":""}${n}`},zt=(i,e=3)=>`${Number(i)>=0?"+":"\u2212"}${ct(Math.abs(Number(i)),e)}`,nc=i=>{let[e,t,n]=String(i||"").split("-").map(Number);return new Date(e,(t||1)-1,n||1)},ic=i=>{if(!i?.accion)return D("Sin acuerdo registrado");let e={subir:D("Subir"),bajar:D("Bajar"),mantener:D("Mantener")}[i.accion]||i.accion,t=i.magPb===null||i.magPb===void 0?"":` ${ct(Math.abs(i.magPb),0)}${D(" pb")}`,n=i.tpm===null||i.tpm===void 0?"":D(" \xB7 TPM {tpm}%",{tpm:ct(i.tpm,2)});return`${e}${t}${n}`},Ws=i=>DE(i);aA=oc("js/data/fase3.min.js","FASE3"),cA=oc("js/data/fase3-citas.min.js","FASE3_CITAS"),rc=null,xp=null,lA=oc("js/data/dispersion.min.js","FASE3_DISP"),uA=oc("js/dispersion-particulas.min.js","FASE3_DISP_PARTICULAS"),_p=null,dA=oc("js/tpm-particulas.min.js","FASE3_TPM_PARTICULAS");hA=()=>Math.min(1060,document.documentElement.clientWidth-40);pA={subir:"#ffd76a",bajar:"#8ab4f8",mantener:"#cfd6e4"}});var Qm=0,Dd=1,eg=2;var Lc=1,tg=2,pi=3,nn=0,At=1,Ft=2;var Jn=0,Zi=1,Sr=2,Ud=3,_a=4,Pc=5,mi=100,ng=101,ig=102,Nd=103,Fd=104,Ic=200,jo=201,rg=202,og=203,ya=204,Ea=205,sg=206,ag=207,cg=208,lg=209,ug=210,dg=211,fg=212,hg=213,pg=214,mg=0,gg=1,xg=2,Yo=3,_g=4,yg=5,Eg=6,vg=7,Dc=0,Mg=1,bg=2,Qn=0,Tg=1,Sg=2,wg=3,Uc=4,Ag=5,Rg=6,Bd="attached",Cg="detached",Od=300,gi=301,Fi=302,va=303,Ma=304,wr=306,xi=1e3,qt=1001,ho=1002,Rt=1003,ba=1004;var $o=1005;var Vt=1006,Nc=1007;var ei=1008;var kn=1009,Lg=1010,Pg=1011,Ko=1012,Fc=1013,Gn=1014,bn=1015,Ji=1016,Bc=1017,Oc=1018,ti=1020,Ig=1021,jt=1023,Dg=1024,Ug=1025,_i=1026,Bi=1027,Ng=1028,Hc=1029,Fg=1030,zc=1031,kc=1033,Gc=33776,Vc=33777,Wc=33778,Xc=33779,Hd=35840,zd=35841,kd=35842,Gd=35843,qc=36196,Vd=37492,Wd=37496,Xd=37808,qd=37809,jd=37810,Yd=37811,$d=37812,Kd=37813,Zd=37814,Jd=37815,Qd=37816,ef=37817,tf=37818,nf=37819,rf=37820,of=37821,jc=36492,sf=36494,af=36495,Bg=36283,cf=36284,lf=36285,uf=36286;var Qi=2300,er=2301,Yc=2302,df=2400,ff=2401,hf=2402,Og=2500;var Hg=0,$c=1,Ta=2,Kc=3e3,yi=3001,zg=3200,kg=3201,Zc=0,Gg=1,rn="",tt="srgb",gt="srgb-linear",Zo="display-p3",po="display-p3-linear",Jo="linear",ut="srgb",Qo="rec709",es="p3";var mo=7680;var pf=519,Vg=512,Wg=513,Xg=514,Jc=515,qg=516,jg=517,Yg=518,$g=519,Sa=35044;var mf="300 es",wa=1035,Pn=2e3,go=2001;var In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kg=1234567,Ar=Math.PI/180,tr=180/Math.PI;function Yt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Qc(i,e){return(i%e+e)%e}function Ib(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Db(i,e,t){return i!==e?(t-i)/(e-i):0}function ts(i,e,t){return(1-t)*i+t*e}function Ub(i,e,t,n){return ts(i,e,1-Math.exp(-t*n))}function Nb(i,e=1){return e-Math.abs(Qc(i,e*2)-e)}function Fb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ob(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Hb(i,e){return i+Math.random()*(e-i)}function zb(i){return i*(.5-Math.random())}function kb(i){i!==void 0&&(Kg=i);let e=Kg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gb(i){return i*Ar}function Vb(i){return i*tr}function el(i){return(i&i-1)===0&&i!==0}function Wb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ns(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xb(i,e,t,n,r){let o=Math.cos,s=Math.sin,a=o(t/2),c=s(t/2),l=o((e+n)/2),u=s((e+n)/2),d=o((e-n)/2),f=s((e-n)/2),h=o((n-e)/2),g=s((n-e)/2);switch(r){case"XYX":i.set(a*u,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var F={DEG2RAD:Ar,RAD2DEG:tr,generateUUID:Yt,clamp:Ut,euclideanModulo:Qc,mapLinear:Ib,inverseLerp:Db,lerp:ts,damp:Ub,pingpong:Nb,smoothstep:Fb,smootherstep:Bb,randInt:Ob,randFloat:Hb,randFloatSpread:zb,seededRandom:kb,degToRad:Gb,radToDeg:Vb,isPowerOfTwo:el,ceilPowerOfTwo:Wb,floorPowerOfTwo:ns,setQuaternionFromProperEuler:Xb,normalize:dt,denormalize:ni};var xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*n-s*r+e.x,this.y=o*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Pe=class i{constructor(e,t,n,r,o,s,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,s,a,c,l)}set(e,t,n,r,o,s,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=n,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,s=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],h=n[5],g=n[8],x=r[0],p=r[3],m=r[6],y=r[1],_=r[4],M=r[7],C=r[2],w=r[5],A=r[8];return o[0]=s*x+a*y+c*C,o[3]=s*p+a*_+c*w,o[6]=s*m+a*M+c*A,o[1]=l*x+u*y+d*C,o[4]=l*p+u*_+d*w,o[7]=l*m+u*M+d*A,o[2]=f*x+h*y+g*C,o[5]=f*p+h*_+g*w,o[8]=f*m+h*M+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*a*l-n*o*u+n*a*c+r*o*l-r*s*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*s-a*l,f=a*c-u*o,h=l*o-s*c,g=t*d+n*f+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*l-u*n)*x,e[2]=(a*n-r*s)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*o-a*t)*x,e[6]=h*x,e[7]=(n*c-l*t)*x,e[8]=(s*t-n*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,s,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*s+l*a)+s+e,-r*l,r*c,-r*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gf.makeScale(e,t)),this}rotate(e){return this.premultiply(gf.makeRotation(-e)),this}translate(e,t){return this.premultiply(gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gf=new Pe;function tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jg(){let i=Rr("canvas");return i.style.display="block",i}var Zg={};function Cr(i){i in Zg||(Zg[i]=!0,console.warn(i))}var Qg=new Pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),e0=new Pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),nl={[gt]:{transfer:Jo,primaries:Qo,toReference:i=>i,fromReference:i=>i},[tt]:{transfer:ut,primaries:Qo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[po]:{transfer:Jo,primaries:es,toReference:i=>i.applyMatrix3(e0),fromReference:i=>i.applyMatrix3(Qg)},[Zo]:{transfer:ut,primaries:es,toReference:i=>i.convertSRGBToLinear().applyMatrix3(e0),fromReference:i=>i.applyMatrix3(Qg).convertLinearToSRGB()}},qb=new Set([gt,po]),$e={enabled:!0,_workingColorSpace:gt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!qb.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=nl[e].toReference,r=nl[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return nl[i].primaries},getTransfer:function(i){return i===rn?Jo:nl[i].transfer}};function Lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function il(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,rs=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=Rr("canvas")),is.width=e.width,is.height=e.height;let n=is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Lr(o[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Lr(t[n]/255)*255):t[n]=Lr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var jb=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=Yt(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(xf(r[s].image)):o.push(xf(r[s]))}else o=xf(r);n.url=o}return t||(e.images[this.uuid]=n),n}};function xf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yb=0,xt=class i extends In{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qt,r=qt,o=Vt,s=ei,a=jt,c=kn,l=i.DEFAULT_ANISOTROPY,u=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yb++}),this.uuid=Yt(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===yi?tt:rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case qt:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case qt:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===tt?yi:Kc}set encoding(e){Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===yi?tt:rn}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=Od;xt.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,o,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(h+1)/2,C=(m+1)/2,w=(u+f)/4,A=(d+x)/4,L=(g+p)/4;return _>M&&_>C?_<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(_),r=w/n,o=A/n):M>C?M<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(M),n=w/r,o=L/r):C<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(C),n=A/o,r=L/o),this.set(n,r,o,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+h+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var rl=class extends In{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Cr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===yi?tt:rn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new xt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new os(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dn=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}};var ss=class extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ol=class extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,o,s,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],f=o[s+0],h=o[s+1],g=o[s+2],x=o[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==f||l!==h||u!==g){let p=1-a,m=c*f+l*h+u*g+d*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),w=Math.atan2(C,m*y);p=Math.sin(p*w)/C,a=Math.sin(a*w)/C}let M=a*y;if(c=c*p+f*M,l=l*p+h*M,u=u*p+g*M,d=d*p+x*M,p===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=C,l*=C,u*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,o,s){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=o[s],f=o[s+1],h=o[s+2],g=o[s+3];return e[t]=a*g+u*d+c*h-l*f,e[t+1]=c*g+u*f+l*d-a*h,e[t+2]=l*g+u*h+a*f-c*d,e[t+3]=u*g-a*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(o/2),f=c(n/2),h=c(r/2),g=c(o/2);switch(s){case"XYZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"YZX":this._x=f*u*d+l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d-f*h*g;break;case"XZY":this._x=f*u*d-l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(o-l)*h,this._z=(s-r)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(o+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(o-l)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(s-r)/h,this._x=(o+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+s*a+r*l-o*c,this._y=r*u+s*c+o*a-n*l,this._z=o*u+s*l+n*c-r*a,this._w=s*u-n*a-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,o=this._z,s=this._w,a=s*e._w+n*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=n,this._y=r,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*s+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=s*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),o=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(o),n*Math.cos(o),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var S=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(t0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(t0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*r,this.y=o[1]*t+o[4]*n+o[7]*r,this.z=o[2]*t+o[5]*n+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*n+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*n+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*r-a*n),u=2*(a*t-o*r),d=2*(o*n-s*t);return this.x=t+c*l+s*d-a*u,this.y=n+c*u+a*l-o*d,this.z=r+c*d+o*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r,this.y=o[1]*t+o[5]*n+o[9]*r,this.z=o[2]*t+o[6]*n+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=r*c-o*a,this.y=o*s-n*c,this.z=n*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _f.copy(this).projectOnVector(e),this.sub(_f)}reflect(e){return this.sub(_f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_f=new S,t0=new on;var ft=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Ei):Ei.fromBufferAttribute(o,s),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),al.subVectors(this.max,Aa),as.subVectors(e.a,Aa),cs.subVectors(e.b,Aa),ls.subVectors(e.c,Aa),Pr.subVectors(cs,as),Ir.subVectors(ls,cs),xo.subVectors(as,ls);let t=[0,-Pr.z,Pr.y,0,-Ir.z,Ir.y,0,-xo.z,xo.y,Pr.z,0,-Pr.x,Ir.z,0,-Ir.x,xo.z,0,-xo.x,-Pr.y,Pr.x,0,-Ir.y,Ir.x,0,-xo.y,xo.x,0];return!yf(t,as,cs,ls,al)||(t=[1,0,0,0,1,0,0,0,1],!yf(t,as,cs,ls,al))?!1:(cl.crossVectors(Pr,Ir),t=[cl.x,cl.y,cl.z],yf(t,as,cs,ls,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},nr=[new S,new S,new S,new S,new S,new S,new S,new S],Ei=new S,sl=new ft,as=new S,cs=new S,ls=new S,Pr=new S,Ir=new S,xo=new S,Aa=new S,al=new S,cl=new S,_o=new S;function yf(i,e,t,n,r){for(let o=0,s=i.length-3;o<=s;o+=3){_o.fromArray(i,o);let a=r.x*Math.abs(_o.x)+r.y*Math.abs(_o.y)+r.z*Math.abs(_o.z),c=e.dot(_o),l=t.dot(_o),u=n.dot(_o);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var $b=new ft,Ra=new S,Ef=new S,Tt=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$b.setFromPoints(e).getCenter(n);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ra,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(Ef)),this.expandByPoint(Ra.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var ir=new S,vf=new S,ll=new S,Dr=new S,Mf=new S,ul=new S,bf=new S,ii=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vf.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(vf);let o=e.distanceTo(t)*.5,s=-this.direction.dot(ll),a=Dr.dot(this.direction),c=-Dr.dot(ll),l=Dr.lengthSq(),u=Math.abs(1-s*s),d,f,h,g;if(u>0)if(d=s*c-a,f=s*a-c,g=o*u,d>=0)if(f>=-g)if(f<=g){let x=1/u;d*=x,f*=x,h=d*(d+s*f+2*a)+f*(s*d+f+2*c)+l}else f=o,d=Math.max(0,-(s*f+a)),h=-d*d+f*(f+2*c)+l;else f=-o,d=Math.max(0,-(s*f+a)),h=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-s*o+a)),f=d>0?-o:Math.min(Math.max(-o,-c),o),h=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-o,-c),o),h=f*(f+2*c)+l):(d=Math.max(0,-(s*o+a)),f=d>0?o:Math.min(Math.max(-o,-c),o),h=-d*d+f*(f+2*c)+l);else f=s>0?-o:o,d=Math.max(0,-(s*f+a)),h=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(vf).addScaledVector(ll,f),h}intersectSphere(e,t){ir.subVectors(e.center,this.origin);let n=ir.dot(this.direction),r=ir.dot(ir)-n*n,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=n-s,c=n+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,o,s,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(o=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),n>s||o>r||((o>n||isNaN(n))&&(n=o),(s<r||isNaN(r))&&(r=s),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,n,r,o){Mf.subVectors(t,e),ul.subVectors(n,e),bf.crossVectors(Mf,ul);let s=this.direction.dot(bf),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Dr.subVectors(this.origin,e);let c=a*this.direction.dot(ul.crossVectors(Dr,ul));if(c<0)return null;let l=a*this.direction.dot(Mf.cross(Dr));if(l<0||c+l>s)return null;let u=-a*Dr.dot(bf);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ee=class i{constructor(e,t,n,r,o,s,a,c,l,u,d,f,h,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,s,a,c,l,u,d,f,h,g,x,p)}set(e,t,n,r,o,s,a,c,l,u,d,f,h,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=o,m[5]=s,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),o=1/us.setFromMatrixColumn(e,1).length(),s=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,o=e.z,s=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let f=s*u,h=s*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+h*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*u,h=c*d,g=l*u,x=l*d;t[0]=f+x*a,t[4]=g*a-h,t[8]=s*l,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=h*a-g,t[6]=x+f*a,t[10]=s*c}else if(e.order==="ZXY"){let f=c*u,h=c*d,g=l*u,x=l*d;t[0]=f-x*a,t[4]=-s*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=s*u,t[9]=x-f*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){let f=s*u,h=s*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-h,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,h=s*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*d,t[8]=g*d+h,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=s*c,h=s*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+x,t[5]=s*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kb,e,Zb)}lookAt(e,t,n){let r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Ur.crossVectors(n,Vn),Ur.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Ur.crossVectors(n,Vn)),Ur.normalize(),dl.crossVectors(Vn,Ur),r[0]=Ur.x,r[4]=dl.x,r[8]=Vn.x,r[1]=Ur.y,r[5]=dl.y,r[9]=Vn.y,r[2]=Ur.z,r[6]=dl.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,s=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],h=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],_=n[7],M=n[11],C=n[15],w=r[0],A=r[4],L=r[8],E=r[12],b=r[1],U=r[5],B=r[9],ie=r[13],P=r[2],z=r[6],k=r[10],Q=r[14],$=r[3],j=r[7],oe=r[11],se=r[15];return o[0]=s*w+a*b+c*P+l*$,o[4]=s*A+a*U+c*z+l*j,o[8]=s*L+a*B+c*k+l*oe,o[12]=s*E+a*ie+c*Q+l*se,o[1]=u*w+d*b+f*P+h*$,o[5]=u*A+d*U+f*z+h*j,o[9]=u*L+d*B+f*k+h*oe,o[13]=u*E+d*ie+f*Q+h*se,o[2]=g*w+x*b+p*P+m*$,o[6]=g*A+x*U+p*z+m*j,o[10]=g*L+x*B+p*k+m*oe,o[14]=g*E+x*ie+p*Q+m*se,o[3]=y*w+_*b+M*P+C*$,o[7]=y*A+_*U+M*z+C*j,o[11]=y*L+_*B+M*k+C*oe,o[15]=y*E+_*ie+M*Q+C*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+o*c*d-r*l*d-o*a*f+n*l*f+r*a*h-n*c*h)+x*(+t*c*h-t*l*f+o*s*f-r*s*h+r*l*u-o*c*u)+p*(+t*l*d-t*a*h-o*s*d+n*s*h+o*a*u-n*l*u)+m*(-r*a*u-t*c*d+t*a*f+r*s*d-n*s*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=d*p*l-x*f*l+x*c*h-a*p*h-d*c*m+a*f*m,_=g*f*l-u*p*l-g*c*h+s*p*h+u*c*m-s*f*m,M=u*x*l-g*d*l+g*a*h-s*x*h-u*a*m+s*d*m,C=g*d*c-u*x*c-g*a*f+s*x*f+u*a*p-s*d*p,w=t*y+n*_+r*M+o*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(x*f*o-d*p*o-x*r*h+n*p*h+d*r*m-n*f*m)*A,e[2]=(a*p*o-x*c*o+x*r*l-n*p*l-a*r*m+n*c*m)*A,e[3]=(d*c*o-a*f*o-d*r*l+n*f*l+a*r*h-n*c*h)*A,e[4]=_*A,e[5]=(u*p*o-g*f*o+g*r*h-t*p*h-u*r*m+t*f*m)*A,e[6]=(g*c*o-s*p*o-g*r*l+t*p*l+s*r*m-t*c*m)*A,e[7]=(s*f*o-u*c*o+u*r*l-t*f*l-s*r*h+t*c*h)*A,e[8]=M*A,e[9]=(g*d*o-u*x*o-g*n*h+t*x*h+u*n*m-t*d*m)*A,e[10]=(s*x*o-g*a*o+g*n*l-t*x*l-s*n*m+t*a*m)*A,e[11]=(u*a*o-s*d*o-u*n*l+t*d*l+s*n*h-t*a*h)*A,e[12]=C*A,e[13]=(u*x*r-g*d*r+g*n*f-t*x*f-u*n*p+t*d*p)*A,e[14]=(g*a*r-s*x*r-g*n*c+t*x*c+s*n*p-t*a*p)*A,e[15]=(s*d*r-u*a*r+u*n*c-t*d*c-s*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,o=e.z;return t[0]*=n,t[4]*=r,t[8]*=o,t[1]*=n,t[5]*=r,t[9]*=o,t[2]*=n,t[6]*=r,t[10]*=o,t[3]*=n,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),o=1-n,s=e.x,a=e.y,c=e.z,l=o*s,u=o*a;return this.set(l*s+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*s,0,l*c-r*a,u*c+r*s,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,o,s){return this.set(1,n,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,u=s+s,d=a+a,f=o*l,h=o*u,g=o*d,x=s*u,p=s*d,m=a*d,y=c*l,_=c*u,M=c*d,C=n.x,w=n.y,A=n.z;return r[0]=(1-(x+m))*C,r[1]=(h+M)*C,r[2]=(g-_)*C,r[3]=0,r[4]=(h-M)*w,r[5]=(1-(f+m))*w,r[6]=(p+y)*w,r[7]=0,r[8]=(g+_)*A,r[9]=(p-y)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,o=us.set(r[0],r[1],r[2]).length(),s=us.set(r[4],r[5],r[6]).length(),a=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],vi.copy(this);let l=1/o,u=1/s,d=1/a;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,t.setFromRotationMatrix(vi),n.x=o,n.y=s,n.z=a,this}makePerspective(e,t,n,r,o,s,a=Pn){let c=this.elements,l=2*o/(t-e),u=2*o/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),h,g;if(a===Pn)h=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(a===go)h=-s/(s-o),g=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,o,s,a=Pn){let c=this.elements,l=1/(t-e),u=1/(n-r),d=1/(s-o),f=(t+e)*l,h=(n+r)*u,g,x;if(a===Pn)g=(s+o)*d,x=-2*d;else if(a===go)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new S,vi=new Ee,Kb=new S(0,0,0),Zb=new S(1,1,1),Ur=new S,dl=new S,Vn=new S;var n0=new Ee,i0=new on,Nr=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return n0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(n0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return i0.setFromEuler(this),this.setFromQuaternion(i0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nr.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Jb=0,r0=new S,ds=new on,rr=new Ee,fl=new S,Ca=new S,Qb=new S,eT=new on,o0=new S(1,0,0),s0=new S(0,1,0),a0=new S(0,0,1),tT={type:"added"},nT={type:"removed"},ke=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jb++}),this.uuid=Yt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new S,t=new Nr,n=new on,r=new S(1,1,1);function o(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Pe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(o0,e)}rotateY(e){return this.rotateOnAxis(s0,e)}rotateZ(e){return this.rotateOnAxis(a0,e)}translateOnAxis(e,t){return r0.copy(e).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(o0,e)}translateY(e){return this.translateOnAxis(s0,e)}translateZ(e){return this.translateOnAxis(a0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fl.copy(e):fl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Ca,fl,this.up):rr.lookAt(fl,Ca,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(rr),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(tT)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nT)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,Qb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,eT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let o=t[n];(o.matrixWorldAutoUpdate===!0||e===!0)&&o.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++){let a=r[o];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(o(e.animations,c))}}if(t){let a=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),h=s(e.animations),g=s(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ke.DEFAULT_UP=new S(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new S,or=new S,Tf=new S,sr=new S,fs=new S,hs=new S,c0=new S,Sf=new S,wf=new S,Af=new S,hl=!1,ar=class i{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Mi.subVectors(e,t),r.cross(Mi);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,n,r,o){Mi.subVectors(r,t),or.subVectors(n,t),Tf.subVectors(e,t);let s=Mi.dot(Mi),a=Mi.dot(or),c=Mi.dot(Tf),l=or.dot(or),u=or.dot(Tf),d=s*l-a*a;if(d===0)return o.set(0,0,0),null;let f=1/d,h=(l*c-a*u)*f,g=(s*u-a*c)*f;return o.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getUV(e,t,n,r,o,s,a,c){return hl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),hl=!0),this.getInterpolation(e,t,n,r,o,s,a,c)}static getInterpolation(e,t,n,r,o,s,a,c){return this.getBarycoord(e,t,n,r,sr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,sr.x),c.addScaledVector(s,sr.y),c.addScaledVector(a,sr.z),c)}static isFrontFacing(e,t,n,r){return Mi.subVectors(n,t),or.subVectors(e,t),Mi.cross(or).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Mi.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,o){return hl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),hl=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}getInterpolation(e,t,n,r,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,o=this.c,s,a;fs.subVectors(r,n),hs.subVectors(o,n),Sf.subVectors(e,n);let c=fs.dot(Sf),l=hs.dot(Sf);if(c<=0&&l<=0)return t.copy(n);wf.subVectors(e,r);let u=fs.dot(wf),d=hs.dot(wf);if(u>=0&&d<=u)return t.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(n).addScaledVector(fs,s);Af.subVectors(e,o);let h=fs.dot(Af),g=hs.dot(Af);if(g>=0&&h<=g)return t.copy(o);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(hs,a);let p=u*g-h*d;if(p<=0&&d-u>=0&&h-g>=0)return c0.subVectors(o,r),a=(d-u)/(d-u+(h-g)),t.copy(r).addScaledVector(c0,a);let m=1/(p+x+f);return s=x*m,a=f*m,t.copy(n).addScaledVector(fs,s).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},pl={h:0,s:0,l:0};function Rf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=$e.workingColorSpace){if(e=Qc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,s=2*n-o;this.r=Rf(s,o,e+1/3),this.g=Rf(s,o,e),this.b=Rf(s,o,e-1/3)}return $e.toWorkingColorSpace(this,r),this}setStyle(e,t=tt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=l0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=il(e.r),this.g=il(e.g),this.b=il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return $e.fromWorkingColorSpace(mn.copy(this),e),Math.round(Ut(mn.r*255,0,255))*65536+Math.round(Ut(mn.g*255,0,255))*256+Math.round(Ut(mn.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,o=mn.b,s=Math.max(n,r,o),a=Math.min(n,r,o),c,l,u=(a+s)/2;if(a===s)c=0,l=0;else{let d=s-a;switch(l=u<=.5?d/(s+a):d/(2-s-a),s){case n:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-n)/d+2;break;case o:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=tt){$e.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Br),this.setHSL(Br.h+e,Br.s+t,Br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Br),e.getHSL(pl);let n=ts(Br.h,pl.h,t),r=ts(Br.s,pl.s,t),o=ts(Br.l,pl.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new K;K.NAMES=l0;var iT=0,Bt=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=Yt(),this.name="",this.type="Material",this.blending=Zi,this.side=nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Ea,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=Yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let s=[];for(let a in o){let c=o[a];delete c.metadata,s.push(c)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(n.textures=o),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ot=class extends Bt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new S,ml=new xe,Re=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),o=dt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sa&&(e.usage=this.usage),e}};var ps=class extends Re{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ms=class extends Re{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Re{constructor(e,t,n){super(new Float32Array(e),t,n)}};var rT=0,ri=new Ee,Cf=new ke,gs=new S,Wn=new ft,La=new ft,sn=new S,Ve=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rT++}),this.uuid=Yt(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tl(e)?ms:ps)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Pe().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Cf.lookAt(e),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let o=t[n];Wn.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];La.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Wn.min,La.min),Wn.expandByPoint(sn),sn.addVectors(Wn.max,La.max),Wn.expandByPoint(sn)):(Wn.expandByPoint(La.min),Wn.expandByPoint(La.max))}Wn.getCenter(n);let r=0;for(let o=0,s=e.count;o<s;o++)sn.fromBufferAttribute(e,o),r=Math.max(r,n.distanceToSquared(sn));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(e,l),sn.add(gs)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,o=t.normal.array,s=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let b=0;b<a;b++)l[b]=new S,u[b]=new S;let d=new S,f=new S,h=new S,g=new xe,x=new xe,p=new xe,m=new S,y=new S;function _(b,U,B){d.fromArray(r,b*3),f.fromArray(r,U*3),h.fromArray(r,B*3),g.fromArray(s,b*2),x.fromArray(s,U*2),p.fromArray(s,B*2),f.sub(d),h.sub(d),x.sub(g),p.sub(g);let ie=1/(x.x*p.y-p.x*x.y);isFinite(ie)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(h,-x.y).multiplyScalar(ie),y.copy(h).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(ie),l[b].add(m),l[U].add(m),l[B].add(m),u[b].add(y),u[U].add(y),u[B].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let b=0,U=M.length;b<U;++b){let B=M[b],ie=B.start,P=B.count;for(let z=ie,k=ie+P;z<k;z+=3)_(n[z+0],n[z+1],n[z+2])}let C=new S,w=new S,A=new S,L=new S;function E(b){A.fromArray(o,b*3),L.copy(A);let U=l[b];C.copy(U),C.sub(A.multiplyScalar(A.dot(U))).normalize(),w.crossVectors(L,U);let ie=w.dot(u[b])<0?-1:1;c[b*4]=C.x,c[b*4+1]=C.y,c[b*4+2]=C.z,c[b*4+3]=ie}for(let b=0,U=M.length;b<U;++b){let B=M[b],ie=B.start,P=B.count;for(let z=ie,k=ie+P;z<k;z+=3)E(n[z+0]),E(n[z+1]),E(n[z+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let r=new S,o=new S,s=new S,a=new S,c=new S,l=new S,u=new S,d=new S;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),s.fromBufferAttribute(t,p),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),h=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let m=0;m<u;m++)f[g++]=l[h++]}return new Re(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=e(f,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let o=e.morphAttributes;for(let l in o){let u=[],d=o[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var u0=new Ee,yo=new ii,gl=new Tt,d0=new S,xs=new S,_s=new S,ys=new S,Lf=new S,xl=new S,_l=new xe,yl=new xe,El=new xe,f0=new S,h0=new S,p0=new S,vl=new S,Ml=new S,Ce=class extends ke{constructor(e=new Ve,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,o=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){xl.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=a[c],d=o[c];u!==0&&(Lf.fromBufferAttribute(d,e),s?xl.addScaledVector(Lf,u):xl.addScaledVector(Lf.sub(t),u))}t.add(xl)}return t}raycast(e,t){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(o),yo.copy(e.ray).recast(e.near),!(gl.containsPoint(yo.origin)===!1&&(yo.intersectSphere(gl,d0)===null||yo.origin.distanceToSquared(d0)>(e.far-e.near)**2))&&(u0.copy(o).invert(),yo.copy(e.ray).applyMatrix4(u0),!(n.boundingBox!==null&&yo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,n){let r,o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=s[p.materialIndex],y=Math.max(p.start,h.start),_=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,C=_;M<C;M+=3){let w=a.getX(M),A=a.getX(M+1),L=a.getX(M+2);r=bl(this,m,e,n,l,u,d,w,A,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),M=a.getX(p+2);r=bl(this,s,e,n,l,u,d,y,_,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=s[p.materialIndex],y=Math.max(p.start,h.start),_=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let M=y,C=_;M<C;M+=3){let w=M,A=M+1,L=M+2;r=bl(this,m,e,n,l,u,d,w,A,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,M=p+2;r=bl(this,s,e,n,l,u,d,y,_,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function oT(i,e,t,n,r,o,s,a){let c;if(e.side===At?c=n.intersectTriangle(s,o,r,!0,a):c=n.intersectTriangle(r,o,s,e.side===nn,a),c===null)return null;Ml.copy(a),Ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ml);return l<t.near||l>t.far?null:{distance:l,point:Ml.clone(),object:i}}function bl(i,e,t,n,r,o,s,a,c,l){i.getVertexPosition(a,xs),i.getVertexPosition(c,_s),i.getVertexPosition(l,ys);let u=oT(i,e,t,n,xs,_s,ys,vl);if(u){r&&(_l.fromBufferAttribute(r,a),yl.fromBufferAttribute(r,c),El.fromBufferAttribute(r,l),u.uv=ar.getInterpolation(vl,xs,_s,ys,_l,yl,El,new xe)),o&&(_l.fromBufferAttribute(o,a),yl.fromBufferAttribute(o,c),El.fromBufferAttribute(o,l),u.uv1=ar.getInterpolation(vl,xs,_s,ys,_l,yl,El,new xe),u.uv2=u.uv1),s&&(f0.fromBufferAttribute(s,a),h0.fromBufferAttribute(s,c),p0.fromBufferAttribute(s,l),u.normal=ar.getInterpolation(vl,xs,_s,ys,f0,h0,p0,new S),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new S,materialIndex:0};ar.getNormal(xs,_s,ys,d.normal),u.face=d}return u}var oi=class i extends Ve{constructor(e=1,t=1,n=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let c=[],l=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,n,t,e,s,o,0),g("z","y","x",1,-1,n,t,-e,s,o,1),g("x","z","y",1,1,e,n,t,r,s,2),g("x","z","y",1,-1,e,n,-t,r,s,3),g("x","y","z",1,-1,e,t,n,r,o,4),g("x","y","z",-1,-1,e,t,-n,r,o,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function g(x,p,m,y,_,M,C,w,A,L,E){let b=M/A,U=C/L,B=M/2,ie=C/2,P=w/2,z=A+1,k=L+1,Q=0,$=0,j=new S;for(let oe=0;oe<k;oe++){let se=oe*U-ie;for(let pe=0;pe<z;pe++){let q=pe*b-B;j[x]=q*y,j[p]=se*_,j[m]=P,l.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[m]=w>0?1:-1,u.push(j.x,j.y,j.z),d.push(pe/A),d.push(1-oe/L),Q+=1}}for(let oe=0;oe<L;oe++)for(let se=0;se<A;se++){let pe=f+se+z*oe,q=f+se+z*(oe+1),re=f+(se+1)+z*(oe+1),fe=f+(se+1)+z*oe;c.push(pe,q,fe),c.push(q,re,fe),$+=6}a.addGroup(h,$,E),h+=$,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let r in n)e[r]=n[r]}return e}function m0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tl(i){return i.getRenderTarget()===null?i.outputColorSpace:$e.workingColorSpace}var g0={clone:cr,merge:gn};var x0=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var _0=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var cn=class extends Bt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=m0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}};var Es=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var _t=class extends Es{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,t-=s.offsetY*n/l,r*=s.width/c,n*=s.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var vs=-90,Ms=1,Sl=class extends ke{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _t(vs,Ms,e,t);r.layers=this.layers,this.add(r);let o=new _t(vs,Ms,e,t);o.layers=this.layers,this.add(o);let s=new _t(vs,Ms,e,t);s.layers=this.layers,this.add(s);let a=new _t(vs,Ms,e,t);a.layers=this.layers,this.add(a);let c=new _t(vs,Ms,e,t);c.layers=this.layers,this.add(c);let l=new _t(vs,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,o,s,a,c]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,o),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}};var bs=class extends xt{constructor(e,t,n,r,o,s,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:gi,super(e,t,n,r,o,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var wl=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Cr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===yi?tt:rn),this.texture=new bs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new oi(5,5,5),o=new cn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:Jn});o.uniforms.tEquirect.value=t;let s=new Ce(r,o),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=Vt),new Sl(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(o)}};var Pf=new S,sT=new S,aT=new Pe,bi=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pf.subVectors(n,t).cross(sT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||aT.getNormalMatrix(e),r=this.coplanarPoint(Pf).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var Eo=new Tt,Al=new S,Or=class{constructor(e=new bi,t=new bi,n=new bi,r=new bi,o=new bi,s=new bi){this.planes=[e,t,n,r,o,s]}set(e,t,n,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn){let n=this.planes,r=e.elements,o=r[0],s=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],f=r[7],h=r[8],g=r[9],x=r[10],p=r[11],m=r[12],y=r[13],_=r[14],M=r[15];if(n[0].setComponents(c-o,f-l,p-h,M-m).normalize(),n[1].setComponents(c+o,f+l,p+h,M+m).normalize(),n[2].setComponents(c+s,f+u,p+g,M+y).normalize(),n[3].setComponents(c-s,f-u,p-g,M-y).normalize(),n[4].setComponents(c-a,f-d,p-x,M-_).normalize(),t===Pn)n[5].setComponents(c+a,f+d,p+x,M+_).normalize();else if(t===go)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Eo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Eo)}intersectsSprite(e){return Eo.center.set(0,0,0),Eo.radius=.7071067811865476,Eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Eo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Al.x=r.normal.x>0?e.max.x:e.min.x,Al.y=r.normal.y>0?e.max.y:e.min.y,Al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rl(){let i=null,e=!1,t=null,n=null;function r(o,s){t(o,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function y0(i,e){let t=e.isWebGL2,n=new WeakMap;function r(l,u){let d=l.array,f=l.usage,h=d.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function o(l,u,d){let f=u.array,h=u._updateRange,g=u.updateRanges;if(i.bindBuffer(d,l),h.count===-1&&g.length===0&&i.bufferSubData(d,0,f),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(d,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}h.count!==-1&&(t?i.bufferSubData(d,h.offset*f.BYTES_PER_ELEMENT,f,h.offset,h.count):i.bufferSubData(d,h.offset*f.BYTES_PER_ELEMENT,f.subarray(h.offset,h.offset+h.count)),h.count=-1),u.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);u&&(i.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,r(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,l,u),d.version=l.version}}return{get:s,remove:a,update:c}}var Hr=class i extends Ve{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,d=e/a,f=t/c,h=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*f-s;for(let _=0;_<l;_++){let M=_*d-o;g.push(M,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,M=y+l*(m+1),C=y+1+l*(m+1),w=y+1+l*m;h.push(_,M,w),h.push(M,C,w)}this.setIndex(h),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var E0=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var v0=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var M0=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var b0=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var T0=`
#ifdef USE_ALPHATEST

	if ( diffuseColor.a < alphaTest ) discard;

#endif
`;var S0=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var w0=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

	#endif

#endif
`;var A0=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var R0=`
#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}
#endif
`;var C0=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif
`;var L0=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var P0=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var I0=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var D0=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var U0=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var N0=`
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

	}
	#pragma unroll_loop_end

	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

		bool clipped = true;

		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

		}
		#pragma unroll_loop_end

		if ( clipped ) discard;

	#endif

#endif
`;var F0=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var B0=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var O0=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var H0=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var z0=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var k0=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )

	varying vec3 vColor;

#endif
`;var G0=`
#if defined( USE_COLOR_ALPHA )

	vColor = vec4( 1.0 );

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )

	vColor = vec3( 1.0 );

#endif

#ifdef USE_COLOR

	vColor *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.xyz *= instanceColor.xyz;

#endif
`;var V0=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {

	// dir can be either a direction vector or a normal vector
	// upper-left 3x3 of matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );

}

mat3 transposeMat3( const in mat3 m ) {

	mat3 tmp;

	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );

	return tmp;

}

float luminance( const in vec3 rgb ) {

	// assumes rgb is in linear color space with sRGB primaries and D65 white point

	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );

	return dot( weights, rgb );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var W0=`
#ifdef ENVMAP_TYPE_CUBE_UV

	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0

	// These shader functions convert between the UV coordinates of a single face of
	// a cubemap, the 0-5 integer index of a cube face, and the direction vector for
	// sampling a textureCube (not generally normalized ).

	float getFace( vec3 direction ) {

		vec3 absDirection = abs( direction );

		float face = - 1.0;

		if ( absDirection.x > absDirection.z ) {

			if ( absDirection.x > absDirection.y )

				face = direction.x > 0.0 ? 0.0 : 3.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		} else {

			if ( absDirection.z > absDirection.y )

				face = direction.z > 0.0 ? 2.0 : 5.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		}

		return face;

	}

	// RH coordinate system; PMREM face-indexing convention
	vec2 getUV( vec3 direction, float face ) {

		vec2 uv;

		if ( face == 0.0 ) {

			uv = vec2( direction.z, direction.y ) / abs( direction.x ); // pos x

		} else if ( face == 1.0 ) {

			uv = vec2( - direction.x, - direction.z ) / abs( direction.y ); // pos y

		} else if ( face == 2.0 ) {

			uv = vec2( - direction.x, direction.y ) / abs( direction.z ); // pos z

		} else if ( face == 3.0 ) {

			uv = vec2( - direction.z, direction.y ) / abs( direction.x ); // neg x

		} else if ( face == 4.0 ) {

			uv = vec2( - direction.x, direction.z ) / abs( direction.y ); // neg y

		} else {

			uv = vec2( direction.x, direction.y ) / abs( direction.z ); // neg z

		}

		return 0.5 * ( uv + 1.0 );

	}

	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {

		float face = getFace( direction );

		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );

		mipInt = max( mipInt, cubeUV_minMipLevel );

		float faceSize = exp2( mipInt );

		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0; // #25071

		if ( face > 2.0 ) {

			uv.y += faceSize;

			face -= 3.0;

		}

		uv.x += face * faceSize;

		uv.x += filterInt * 3.0 * cubeUV_minTileSize;

		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );

		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;

		#ifdef texture2DGradEXT

			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb; // disable anisotropic filtering

		#else

			return texture2D( envMap, uv ).rgb;

		#endif

	}

	// These defines must match with PMREMGenerator

	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0

	float roughnessToMip( float roughness ) {

		float mip = 0.0;

		if ( roughness >= cubeUV_r1 ) {

			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;

		} else if ( roughness >= cubeUV_r4 ) {

			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;

		} else if ( roughness >= cubeUV_r5 ) {

			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;

		} else if ( roughness >= cubeUV_r6 ) {

			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;

		} else {

			mip = - 2.0 * log2( 1.16 * roughness ); // 1.16 = 1.79^0.25
		}

		return mip;

	}

	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {

		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );

		float mipF = fract( mip );

		float mipInt = floor( mip );

		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );

		if ( mipF == 0.0 ) {

			return vec4( color0, 1.0 );

		} else {

			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );

			return vec4( mix( color0, color1, mipF ), 1.0 );

		}

	}

#endif
`;var X0=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

	#ifdef FLIP_SIDED

		transformedTangent = - transformedTangent;

	#endif

#endif
`;var q0=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var j0=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Y0=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var $0=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var K0=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Z0=`

// http://www.russellcottrell.com/photo/matrixCalculator.htm

// Linear sRGB => XYZ => Linear Display P3
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);

// Linear Display P3 => XYZ => Linear sRGB
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);

vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}

vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

// @deprecated, r156
vec4 LinearToLinear( in vec4 value ) {
	return value;
}

// @deprecated, r156
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}
`;var J0=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );

	#else

		vec4 envColor = vec4( 0.0 );

	#endif

	#ifdef ENVMAP_BLENDING_MULTIPLY

		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_MIX )

		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_ADD )

		outgoingLight += envColor.xyz * specularStrength * reflectivity;

	#endif

#endif
`;var Q0=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var ex=`
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`;var tx=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var nx=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`;var ix=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var rx=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var ox=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var sx=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var ax=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var cx=`
#ifdef USE_LIGHTMAP

	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

	reflectedLight.indirectDiffuse += lightMapIrradiance;

#endif
`;var lx=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var ux=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var dx=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var fx=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	#if defined ( LEGACY_LIGHTS )

		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {

			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );

		}

		return 1.0;

	#else

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	#endif

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif
`;var hx=`
#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );

			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_CUBE_UV

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

#endif
`;var px=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var mx=`
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var gx=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var xx=`
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var _x=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

material.roughness = max( roughnessFactor, 0.0525 );// 0.0525 corresponds to the base mip of a 256 cubemap.
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var yx=`

struct PhysicalMaterial {

	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );

	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );

		return saturate(v);

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see referece)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approxmation to the "Charlie sheen" BRDF integrated over the hemisphere from 
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF". The analysis can be found
// in the Sheen section of https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;

	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;

	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;

	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );

	return saturate( DG * RECIPROCAL_PI );

}

// Analytical approximation of the DFG LUT, one half of the
// split-sum approximation used in indirect specular lighting.
// via 'environmentBRDF' from "Physically Based Shading on Mobile"
// https://www.unrealengine.com/blog/physically-based-shading-on-mobile
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );

	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );

	vec4 r = roughness * c0 + c1;

	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;

	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;

	return fab;

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

	#endif

	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

	#endif

	// Both indirect specular and indirect diffuse light accumulate here

	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );

	#else

		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );

	#endif

	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );

	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;

	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var Ex=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;var vx=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )

		iblIrradiance += getIBLIrradiance( geometryNormal );

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;var Mx=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var bx=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Tx=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Sx=`
#ifdef USE_LOGDEPTHBUF

	#ifdef USE_LOGDEPTHBUF_EXT

		varying float vFragDepth;
		varying float vIsPerspective;

	#else

		uniform float logDepthBufFC;

	#endif

#endif
`;var wx=`
#ifdef USE_LOGDEPTHBUF

	#ifdef USE_LOGDEPTHBUF_EXT

		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

	#else

		if ( isPerspectiveMatrix( projectionMatrix ) ) {

			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;

			gl_Position.z *= gl_Position.w;

		}

	#endif

#endif
`;var Ax=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_APLHA8 with video textures

		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Rx=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Cx=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`;var Lx=`
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Px=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Ix=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Dx=`
#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	vColor *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;var Ux=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	#ifdef MORPHTARGETS_TEXTURE

		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

		}

	#else

		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];

	#endif

#endif
`;var Nx=`
#ifdef USE_MORPHTARGETS

	uniform float morphTargetBaseInfluence;

	#ifdef MORPHTARGETS_TEXTURE

		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;

		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;

			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );

		}

	#else

		#ifndef USE_MORPHNORMALS

			uniform float morphTargetInfluences[ 8 ];

		#else

			uniform float morphTargetInfluences[ 4 ];

		#endif

	#endif

#endif
`;var Fx=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	#ifdef MORPHTARGETS_TEXTURE

		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

		}

	#else

		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];

		#ifndef USE_MORPHNORMALS

			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];

		#endif

	#endif

#endif
`;var Bx=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var Ox=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`;var Hx=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var zx=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var kx=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var Gx=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var Vx=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Wx=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Xx=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var qx=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var jx=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Yx=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)

const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );

const float ShiftRight8 = 1. / 256.;

vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8; // tidy overflow
	return r * PackUpscale;
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}

vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}

float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}

vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps orthographic depth in [ 0, 1 ] to viewZ
	return depth * ( near - far ) - near;
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps perspective depth in [ 0, 1 ] to viewZ
	return ( near * far ) / ( ( far - near ) * depth - far );
}
`;var $x=`
#ifdef PREMULTIPLIED_ALPHA

	// Get get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Kx=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Zx=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Jx=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var Qx=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var e_=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var t_=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): create uniforms for area light shadows

	#endif
	*/

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		float hard_shadow = step( compare , distribution.x ); // Hard Shadow

		if (hard_shadow != 1.0 ) {

			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return shadow;

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// dp = normalized distance from light to fragment position
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
		dp += shadowBias;

		// bd3D = base direction 3D
		vec3 bd3D = normalize( lightToPosition );

		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );

		#else // no percentage-closer filtering

			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

		#endif

	}

#endif
`;var n_=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var i_=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`;var r_=`
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var o_=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var s_=`
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`;var a_=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var c_=`
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`;var l_=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var u_=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var d_=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var f_=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 OptimizedCineonToneMapping( vec3 color ) {

	// optimized filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// Input and output encoded as Linear-sRGB.
vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	const float AgxMinEv = - 12.47393;  // log2(pow(2, LOG2_MIN) * MIDDLE_GRAY)
	const float AgxMaxEv = 4.026069;    // log2(pow(2, LOG2_MAX) * MIDDLE_GRAY)

	// AGX Tone Mapping implementation based on Filament, which is in turn based
	// on Blender's implementation for rec 2020 colors:
	// https://github.com/google/filament/pull/7236
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	return color;

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var h_=`
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`;var p_=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independant scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;

		// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;

		// Sample framebuffer to get pixel the refracted ray hits.
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );

		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job 
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var m_=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var g_=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var x_=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`;var __=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var y_=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,E_=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_APLHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var v_=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,M_=`

#ifdef ENVMAP_TYPE_CUBE

	uniform samplerCube envMap;

#elif defined( ENVMAP_TYPE_CUBE_UV )

	uniform sampler2D envMap;

#endif

uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;

varying vec3 vWorldDirection;

#include <cube_uv_reflection_fragment>

void main() {

	#ifdef ENVMAP_TYPE_CUBE

		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );

	#elif defined( ENVMAP_TYPE_CUBE_UV )

		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );

	#else

		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var b_=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,T_=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var S_=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`,w_=`
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( 1.0 );

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z. This assumes depthRange has been left to its default values.
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#endif

}
`;var A_=`
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`,R_=`
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main () {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( 1.0 );

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = packDepthToRGBA( dist );

}
`;var C_=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,L_=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var P_=`
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,I_=`
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var D_=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`,U_=`
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var N_=`
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,F_=`
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var B_=`
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`,O_=`
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var H_=`
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`,z_=`
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`;var k_=`
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,G_=`
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var V_=`
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`,W_=`
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN

		// Sheen energy compensation approximation calculation can be found at the end of
		// https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );

		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;

	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var X_=`
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,q_=`
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var j_=`
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`,Y_=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var $_=`
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,K_=`
uniform vec3 color;
uniform float opacity;

#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var Z_=`
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );

	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,J_=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var We={alphahash_fragment:E0,alphahash_pars_fragment:v0,alphamap_fragment:M0,alphamap_pars_fragment:b0,alphatest_fragment:T0,alphatest_pars_fragment:S0,aomap_fragment:w0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:L0,beginnormal_vertex:P0,bsdfs:I0,iridescence_fragment:D0,bumpmap_pars_fragment:U0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:O0,color_fragment:H0,color_pars_fragment:z0,color_pars_vertex:k0,color_vertex:G0,common:V0,cube_uv_reflection_fragment:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:j0,emissivemap_fragment:Y0,emissivemap_pars_fragment:$0,colorspace_fragment:K0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:ex,envmap_pars_vertex:tx,envmap_physical_pars_fragment:hx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:rx,fog_fragment:ox,fog_pars_fragment:sx,gradientmap_pars_fragment:ax,lightmap_fragment:cx,lightmap_pars_fragment:lx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:Ex,lights_fragment_maps:vx,lights_fragment_end:Mx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:wx,map_fragment:Ax,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Lx,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Ix,morphcolor_vertex:Dx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Nx,morphtarget_vertex:Fx,normal_fragment_begin:Bx,normal_fragment_maps:Ox,normal_pars_fragment:Hx,normal_pars_vertex:zx,normal_vertex:kx,normalmap_pars_fragment:Gx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Wx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:qx,opaque_fragment:jx,packing:Yx,premultiplied_alpha_fragment:$x,project_vertex:Kx,dithering_fragment:Zx,dithering_pars_fragment:Jx,roughnessmap_fragment:Qx,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:r_,skinbase_vertex:o_,skinning_pars_vertex:s_,skinning_vertex:a_,skinnormal_vertex:c_,specularmap_fragment:l_,specularmap_pars_fragment:u_,tonemapping_fragment:d_,tonemapping_pars_fragment:f_,transmission_fragment:h_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:x_,worldpos_vertex:__,background_vert:y_,background_frag:E_,backgroundCube_vert:v_,backgroundCube_frag:M_,cube_vert:b_,cube_frag:T_,depth_vert:S_,depth_frag:w_,distanceRGBA_vert:A_,distanceRGBA_frag:R_,equirect_vert:C_,equirect_frag:L_,linedashed_vert:P_,linedashed_frag:I_,meshbasic_vert:D_,meshbasic_frag:U_,meshlambert_vert:N_,meshlambert_frag:F_,meshmatcap_vert:B_,meshmatcap_frag:O_,meshnormal_vert:H_,meshnormal_frag:z_,meshphong_vert:k_,meshphong_frag:G_,meshphysical_vert:V_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:q_,points_vert:j_,points_frag:Y_,shadow_vert:$_,shadow_frag:K_,sprite_vert:Z_,sprite_frag:J_};var ae={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}};var si={basic:{uniforms:gn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:gn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new K(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:gn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:gn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:gn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new K(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:gn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:gn([ae.points,ae.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:gn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:gn([ae.common,ae.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:gn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:gn([ae.sprite,ae.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:gn([ae.common,ae.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:gn([ae.lights,ae.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};si.physical={uniforms:gn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Cl={r:0,b:0,g:0};function Q_(i,e,t,n,r,o,s){let a=new K(0),c=o===!0?0:1,l,u,d=null,f=0,h=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===wr)?(u===void 0&&(u=new Ce(new oi(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:cr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=$e.getTransfer(_.colorSpace)!==ut,(d!==_||f!==_.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,h=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ce(new Hr(2,2),new cn({name:"BackgroundMaterial",uniforms:cr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=$e.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,h=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,m){p.getRGB(Cl,Tl(i)),n.buffers.color.setClear(Cl.r,Cl.g,Cl.b,m,s)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function ey(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),o=n.isWebGL2?null:e.get("OES_vertex_array_object"),s=n.isWebGL2||o!==null,a={},c=p(null),l=c,u=!1;function d(P,z,k,Q,$){let j=!1;if(s){let oe=x(Q,k,z);l!==oe&&(l=oe,h(l.object)),j=m(P,Q,k,$),j&&y(P,Q,k,$)}else{let oe=z.wireframe===!0;(l.geometry!==Q.id||l.program!==k.id||l.wireframe!==oe)&&(l.geometry=Q.id,l.program=k.id,l.wireframe=oe,j=!0)}$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(j||u)&&(u=!1,L(P,z,k,Q),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function f(){return n.isWebGL2?i.createVertexArray():o.createVertexArrayOES()}function h(P){return n.isWebGL2?i.bindVertexArray(P):o.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):o.deleteVertexArrayOES(P)}function x(P,z,k){let Q=k.wireframe===!0,$=a[P.id];$===void 0&&($={},a[P.id]=$);let j=$[z.id];j===void 0&&(j={},$[z.id]=j);let oe=j[Q];return oe===void 0&&(oe=p(f()),j[Q]=oe),oe}function p(P){let z=[],k=[],Q=[];for(let $=0;$<r;$++)z[$]=0,k[$]=0,Q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:Q,object:P,attributes:{},index:null}}function m(P,z,k,Q){let $=l.attributes,j=z.attributes,oe=0,se=k.getAttributes();for(let pe in se)if(se[pe].location>=0){let re=$[pe],fe=j[pe];if(fe===void 0&&(pe==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),pe==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;oe++}return l.attributesNum!==oe||l.index!==Q}function y(P,z,k,Q){let $={},j=z.attributes,oe=0,se=k.getAttributes();for(let pe in se)if(se[pe].location>=0){let re=j[pe];re===void 0&&(pe==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),pe==="instanceColor"&&P.instanceColor&&(re=P.instanceColor));let fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),$[pe]=fe,oe++}l.attributes=$,l.attributesNum=oe,l.index=Q}function _(){let P=l.newAttributes;for(let z=0,k=P.length;z<k;z++)P[z]=0}function M(P){C(P,0)}function C(P,z){let k=l.newAttributes,Q=l.enabledAttributes,$=l.attributeDivisors;k[P]=1,Q[P]===0&&(i.enableVertexAttribArray(P),Q[P]=1),$[P]!==z&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,z),$[P]=z)}function w(){let P=l.newAttributes,z=l.enabledAttributes;for(let k=0,Q=z.length;k<Q;k++)z[k]!==P[k]&&(i.disableVertexAttribArray(k),z[k]=0)}function A(P,z,k,Q,$,j,oe){oe===!0?i.vertexAttribIPointer(P,z,k,$,j):i.vertexAttribPointer(P,z,k,Q,$,j)}function L(P,z,k,Q){if(n.isWebGL2===!1&&(P.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let $=Q.attributes,j=k.getAttributes(),oe=z.defaultAttributeValues;for(let se in j){let pe=j[se];if(pe.location>=0){let q=$[se];if(q===void 0&&(se==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),se==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let re=q.normalized,fe=q.itemSize,Me=t.get(q);if(Me===void 0)continue;let ye=Me.buffer,Be=Me.type,He=Me.bytesPerElement,Ie=n.isWebGL2===!0&&(Be===i.INT||Be===i.UNSIGNED_INT||q.gpuType===Fc);if(q.isInterleavedBufferAttribute){let Ze=q.data,G=Ze.stride,dn=q.offset;if(Ze.isInstancedInterleavedBuffer){for(let we=0;we<pe.locationSize;we++)C(pe.location+we,Ze.meshPerAttribute);P.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let we=0;we<pe.locationSize;we++)M(pe.location+we);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let we=0;we<pe.locationSize;we++)A(pe.location+we,fe/pe.locationSize,Be,re,G*He,(dn+fe/pe.locationSize*we)*He,Ie)}else{if(q.isInstancedBufferAttribute){for(let Ze=0;Ze<pe.locationSize;Ze++)C(pe.location+Ze,q.meshPerAttribute);P.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ze=0;Ze<pe.locationSize;Ze++)M(pe.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,ye);for(let Ze=0;Ze<pe.locationSize;Ze++)A(pe.location+Ze,fe/pe.locationSize,Be,re,fe*He,fe/pe.locationSize*Ze*He,Ie)}}else if(oe!==void 0){let re=oe[se];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(pe.location,re);break;case 3:i.vertexAttrib3fv(pe.location,re);break;case 4:i.vertexAttrib4fv(pe.location,re);break;default:i.vertexAttrib1fv(pe.location,re)}}}}w()}function E(){B();for(let P in a){let z=a[P];for(let k in z){let Q=z[k];for(let $ in Q)g(Q[$].object),delete Q[$];delete z[k]}delete a[P]}}function b(P){if(a[P.id]===void 0)return;let z=a[P.id];for(let k in z){let Q=z[k];for(let $ in Q)g(Q[$].object),delete Q[$];delete z[k]}delete a[P.id]}function U(P){for(let z in a){let k=a[z];if(k[P.id]===void 0)continue;let Q=k[P.id];for(let $ in Q)g(Q[$].object),delete Q[$];delete k[P.id]}}function B(){ie(),u=!0,l!==c&&(l=c,h(l.object))}function ie(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:B,resetDefaultState:ie,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:U,initAttributes:_,enableAttribute:M,disableUnusedAttributes:w}}function ty(i,e,t,n){let r=n.isWebGL2,o;function s(u){o=u}function a(u,d){i.drawArrays(o,u,d),t.update(d,o,1)}function c(u,d,f){if(f===0)return;let h,g;if(r)h=i,g="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[g](o,u,d,f),t.update(d,o,f)}function l(u,d,f){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<f;g++)this.render(u[g],d[g]);else{h.multiDrawArraysWEBGL(o,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x];t.update(g,o,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function ny(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=o(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=s||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=s||e.has("OES_texture_float"),C=_&&M,w=s?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:r,getMaxPrecision:o,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:h,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:C,maxSamples:w}}function iy(i){let e=this,t=null,n=0,r=!1,o=!1,s=new bi,a=new Pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||r;return r=f,n=d.length,h},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!r||g===null||g.length===0||o&&!p)o?u(null):l();else{let y=o?0:n,_=y*4,M=m.clippingState||null;c.value=M,M=u(g,f,_,h);for(let C=0;C!==_;++C)M[C]=t[C];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=h+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,M=h;_!==x;++_,M+=4)s.copy(d[_]).applyMatrix4(y,a),s.normal.toArray(p,M),p[M+3]=s.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function ry(i){let e=new WeakMap;function t(s,a){return a===va?s.mapping=gi:a===Ma&&(s.mapping=Fi),s}function n(s){if(s&&s.isTexture){let a=s.mapping;if(a===va||a===Ma)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new wl(c.height/2);return l.fromEquirectangularTexture(i,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){let a=s.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var lr=class extends Es{constructor(e=-1,t=1,n=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-e,s=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ss=4,oy=[.125,.215,.35,.446,.526,.582],Mo=20,If=new lr,sy=new K,Df=null,Uf=0,Nf=0,vo=(1+Math.sqrt(5))/2,Ts=1/vo,ay=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,vo,Ts),new S(0,vo,-Ts),new S(Ts,0,vo),new S(-Ts,0,vo),new S(vo,Ts,0),new S(-vo,Ts,0)],zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,r,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ly(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Df,Uf,Nf),e.scissorTest=!1,Ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gi||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Ji,format:jt,colorSpace:gt,depthBuffer:!1},r=cy(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cy(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ST(o)),this._blurMaterial=wT(o,e,t)}return r}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,If)}_sceneToCubeUV(e,t,n,r){let a=new _t(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(sy),u.toneMapping=Qn,u.autoClear=!1;let h=new Ot({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),g=new Ce(new oi,h),x=!1,p=e.background;p?p.isColor&&(h.color.copy(p),e.background=null,x=!0):(h.color.copy(sy),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;Ll(r,y*_,m>2?_:0,_,_),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===gi||e.mapping===Fi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=uy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ly());let o=r?this._cubemapMaterial:this._equirectMaterial,s=new Ce(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;Ll(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,If)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=ay[(r-1)%ay.length];this._blur(e,r-1,r,o,s)}t.autoClear=n}_blur(e,t,n,r,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",o),this._halfBlur(s,e,n,n,r,"longitudinal",o)}_halfBlur(e,t,n,r,o,s,a){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ce(this._lodPlanes[r],l),f=l.uniforms,h=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*Mo-1),x=o/g,p=isFinite(o)?1+Math.floor(u*x):Mo;p>Mo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mo}`);let m=[],y=0;for(let A=0;A<Mo;++A){let L=A/x,E=Math.exp(-L*L/2);m.push(E),A===0?y+=E:A<p&&(y+=2*E)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let M=this._sizeLods[r],C=3*M*(r>_-Ss?r-_+Ss:0),w=4*(this._cubeSize-M);Ll(t,C,w,3*M,2*M),c.setRenderTarget(t),c.render(d,If)}};function ST(i){let e=[],t=[],n=[],r=i,o=i-Ss+1+oy.length;for(let s=0;s<o;s++){let a=Math.pow(2,r);t.push(a);let c=1/a;s>i-Ss?c=oy[s-i+Ss-1]:s===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*h),_=new Float32Array(p*g*h),M=new Float32Array(m*g*h);for(let w=0;w<h;w++){let A=w%3*2/3-1,L=w>2?0:-1,E=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(E,x*g*w),_.set(f,p*g*w);let b=[w,w,w,w,w,w];M.set(b,m*g*w)}let C=new Ve;C.setAttribute("position",new Re(y,x)),C.setAttribute("uv",new Re(_,p)),C.setAttribute("faceIndex",new Re(M,m)),e.push(C),r>Ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cy(i,e,t){let n=new Dn(i,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ll(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function wT(i,e,t){let n=new Float32Array(Mo),r=new S(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Mo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function ly(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function uy(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ff(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===va||c===Ma,u=c===gi||c===Fi;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new zr(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||u&&d&&r(d)){t===null&&(t=new zr(i));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",o),f.texture}else return null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function hy(i,e,t,n){let r={},o=new WeakMap;function s(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}f.removeEventListener("dispose",s),delete r[f.id];let h=o.get(f);h&&(e.remove(h),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let h=d.morphAttributes;for(let g in h){let x=h[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(d){let f=[],h=d.index,g=d.attributes.position,x=0;if(h!==null){let y=h.array;x=h.version;for(let _=0,M=y.length;_<M;_+=3){let C=y[_+0],w=y[_+1],A=y[_+2];f.push(C,w,w,A,A,C)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let C=_+0,w=_+1,A=_+2;f.push(C,w,w,A,A,C)}}else return;let p=new(tl(f)?ms:ps)(f,1);p.version=x;let m=o.get(d);m&&e.remove(m),o.set(d,p)}function u(d){let f=o.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function py(i,e,t,n){let r=n.isWebGL2,o;function s(h){o=h}let a,c;function l(h){a=h.type,c=h.bytesPerElement}function u(h,g){i.drawElements(o,g,a,h*c),t.update(g,o,1)}function d(h,g,x){if(x===0)return;let p,m;if(r)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](o,g,a,h*c,x),t.update(g,o,x)}function f(h,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(h[m]/c,g[m]);else{p.multiDrawElementsWEBGL(o,g,0,a,h,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];t.update(m,o,1)}}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function my(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,s,a){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function AT(i,e){return i[0]-e[0]}function RT(i,e){return Math.abs(e[1])-Math.abs(i[1])}function gy(i,e,t){let n={},r=new Float32Array(8),o=new WeakMap,s=new nt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,d){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let h=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=h!==void 0?h.length:0,x=o.get(u);if(x===void 0||x.count!==g){let P=function(){B.dispose(),o.delete(u),u.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],A=u.morphAttributes.color||[],L=0;y===!0&&(L=1),_===!0&&(L=2),M===!0&&(L=3);let E=u.attributes.position.count*L,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let U=new Float32Array(E*b*4*g),B=new ss(U,E,b,g);B.type=bn,B.needsUpdate=!0;let ie=L*4;for(let z=0;z<g;z++){let k=C[z],Q=w[z],$=A[z],j=E*b*4*z;for(let oe=0;oe<k.count;oe++){let se=oe*ie;y===!0&&(s.fromBufferAttribute(k,oe),U[j+se+0]=s.x,U[j+se+1]=s.y,U[j+se+2]=s.z,U[j+se+3]=0),_===!0&&(s.fromBufferAttribute(Q,oe),U[j+se+4]=s.x,U[j+se+5]=s.y,U[j+se+6]=s.z,U[j+se+7]=0),M===!0&&(s.fromBufferAttribute($,oe),U[j+se+8]=s.x,U[j+se+9]=s.y,U[j+se+10]=s.z,U[j+se+11]=$.itemSize===4?s.w:1)}}x={count:g,texture:B,size:new xe(E,b)},o.set(u,x),u.addEventListener("dispose",P)}let p=0;for(let y=0;y<f.length;y++)p+=f[y];let m=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",m),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let h=f===void 0?0:f.length,g=n[u.id];if(g===void 0||g.length!==h){g=[];for(let _=0;_<h;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<h;_++){let M=g[_];M[0]=_,M[1]=f[_]}g.sort(RT);for(let _=0;_<8;_++)_<h&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(AT);let x=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let M=a[_],C=M[0],w=M[1];C!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+_)!==x[C]&&u.setAttribute("morphTarget"+_,x[C]),p&&u.getAttribute("morphNormal"+_)!==p[C]&&u.setAttribute("morphNormal"+_,p[C]),r[_]=w,m+=w):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),r[_]=0)}let y=u.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",y),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:c}}function xy(i,e,t,n){let r=new WeakMap;function o(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function s(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:s}}var ws=class extends xt{constructor(e,t,n,r,o,s,a,c,l,u){if(u=u!==void 0?u:_i,u!==_i&&u!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===_i&&(n=Gn),n===void 0&&u===Bi&&(n=ti),super(null,r,o,s,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Rt,this.minFilter=c!==void 0?c:Rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Ty=new xt,Sy=new ws(1,1);Sy.compareFunction=Jc;var wy=new ss,Ay=new ol,Ry=new bs,_y=[],yy=[],Ey=new Float32Array(16),vy=new Float32Array(9),My=new Float32Array(4);function As(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,o=_y[r];if(o===void 0&&(o=new Float32Array(r),_y[r]=o),e!==0){n.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,i[s].toArray(o,a)}return o}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pl(i,e){let t=yy[e];t===void 0&&(t=new Int32Array(e),yy[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function CT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function LT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function PT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function IT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function DT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;My.set(n),i.uniformMatrix2fv(this.addr,!1,My),Kt(t,n)}}function UT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;vy.set(n),i.uniformMatrix3fv(this.addr,!1,vy),Kt(t,n)}}function NT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Ey.set(n),i.uniformMatrix4fv(this.addr,!1,Ey),Kt(t,n)}}function FT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function BT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function OT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function HT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function zT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function GT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function VT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function WT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o=this.type===i.SAMPLER_2D_SHADOW?Sy:Ty;t.setTexture2D(e||o,r)}function XT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ay,r)}function qT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ry,r)}function jT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||wy,r)}function YT(i){switch(i){case 5126:return CT;case 35664:return LT;case 35665:return PT;case 35666:return IT;case 35674:return DT;case 35675:return UT;case 35676:return NT;case 5124:case 35670:return FT;case 35667:case 35671:return BT;case 35668:case 35672:return OT;case 35669:case 35673:return HT;case 5125:return zT;case 36294:return kT;case 36295:return GT;case 36296:return VT;case 35678:case 36198:case 36298:case 36306:case 35682:return WT;case 35679:case 36299:case 36307:return XT;case 35680:case 36300:case 36308:case 36293:return qT;case 36289:case 36303:case 36311:case 36292:return jT}}function $T(i,e){i.uniform1fv(this.addr,e)}function KT(i,e){let t=As(e,this.size,2);i.uniform2fv(this.addr,t)}function ZT(i,e){let t=As(e,this.size,3);i.uniform3fv(this.addr,t)}function JT(i,e){let t=As(e,this.size,4);i.uniform4fv(this.addr,t)}function QT(i,e){let t=As(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eS(i,e){let t=As(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tS(i,e){let t=As(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nS(i,e){i.uniform1iv(this.addr,e)}function iS(i,e){i.uniform2iv(this.addr,e)}function rS(i,e){i.uniform3iv(this.addr,e)}function oS(i,e){i.uniform4iv(this.addr,e)}function sS(i,e){i.uniform1uiv(this.addr,e)}function aS(i,e){i.uniform2uiv(this.addr,e)}function cS(i,e){i.uniform3uiv(this.addr,e)}function lS(i,e){i.uniform4uiv(this.addr,e)}function uS(i,e,t){let n=this.cache,r=e.length,o=Pl(t,r);$t(n,o)||(i.uniform1iv(this.addr,o),Kt(n,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Ty,o[s])}function dS(i,e,t){let n=this.cache,r=e.length,o=Pl(t,r);$t(n,o)||(i.uniform1iv(this.addr,o),Kt(n,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ay,o[s])}function fS(i,e,t){let n=this.cache,r=e.length,o=Pl(t,r);$t(n,o)||(i.uniform1iv(this.addr,o),Kt(n,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Ry,o[s])}function hS(i,e,t){let n=this.cache,r=e.length,o=Pl(t,r);$t(n,o)||(i.uniform1iv(this.addr,o),Kt(n,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||wy,o[s])}function pS(i){switch(i){case 5126:return $T;case 35664:return KT;case 35665:return ZT;case 35666:return JT;case 35674:return QT;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return rS;case 35669:case 35673:return oS;case 5125:return sS;case 36294:return aS;case 36295:return cS;case 36296:return lS;case 35678:case 36198:case 36298:case 36306:case 35682:return uS;case 35679:case 36299:case 36307:return dS;case 35680:case 36300:case 36308:case 36293:return fS;case 36289:case 36303:case 36311:case 36292:return hS}}var Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=YT(t.type)}},Hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pS(t.type)}},zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],n)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function by(i,e){i.seq.push(e),i.map[e.id]=e}function mS(i,e,t){let n=i.name,r=n.length;for(Bf.lastIndex=0;;){let o=Bf.exec(n),s=Bf.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){by(t,l===void 0?new Of(a,i,e):new Hf(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new zf(a),by(t,d)),t=d}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);mS(o,s,this)}}setValue(e,t,n,r){let o=this.map[t];o!==void 0&&o.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gS=37297,xS=0;function _S(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;n.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return n.join(`
`)}function yS(i){let e=$e.getPrimaries($e.workingColorSpace),t=$e.getPrimaries(i),n;switch(e===t?n="":e===es&&t===Qo?n="LinearDisplayP3ToLinearSRGB":e===Qo&&t===es&&(n="LinearSRGBToLinearDisplayP3"),i){case gt:case po:return[n,"LinearTransferOETF"];case tt:case Zo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Cy(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_S(i.getShaderSource(e),s)}else return r}function ES(i,e){let t=yS(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function vS(i,e){let t;switch(e){case Tg:t="Linear";break;case Sg:t="Reinhard";break;case wg:t="OptimizedCineon";break;case Uc:t="ACESFilmic";break;case Rg:t="AgX";break;case Ag:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function MS(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Rs).join(`
`)}function bS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Rs).join(`
`)}function TS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function SS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(e,r),s=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:i.getAttribLocation(e,s),locationSize:a}}return t}function Rs(i){return i!==""}function Ly(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Py(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(i){return i.replace(wS,RS)}var AS=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function RS(i,e){let t=We[e];if(t===void 0){let n=AS.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gf(t)}var CS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iy(i){return i.replace(CS,LS)}function LS(i,e,t,n){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Dy(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function PS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function IS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gi:case Fi:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fi&&(e="ENVMAP_MODE_REFRACTION"),e}function US(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Mg:e="ENVMAP_BLENDING_MIX";break;case bg:e="ENVMAP_BLENDING_ADD";break}return e}function NS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Uy(i,e,t,n){let r=i.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,c=PS(t),l=IS(t),u=DS(t),d=US(t),f=NS(t),h=t.isWebGL2?"":MS(t),g=bS(t),x=TS(o),p=r.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rs).join(`
`),m.length>0&&(m+=`
`),y=[h,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rs).join(`
`),y.length>0&&(y+=`
`)):(m=[Dy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),y=[h,Dy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?We.tonemapping_pars_fragment:"",t.toneMapping!==Qn?vS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,ES("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),s=Gf(s),s=Ly(s,t),s=Py(s,t),a=Gf(a),a=Ly(a,t),a=Py(a,t),s=Iy(s),a=Iy(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=_+m+s,C=_+y+a,w=kf(r,r.VERTEX_SHADER,M),A=kf(r,r.FRAGMENT_SHADER,C);r.attachShader(p,w),r.attachShader(p,A),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function L(B){if(i.debug.checkShaderErrors){let ie=r.getProgramInfoLog(p).trim(),P=r.getShaderInfoLog(w).trim(),z=r.getShaderInfoLog(A).trim(),k=!0,Q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,w,A);else{let $=Cy(r,w,"vertex"),j=Cy(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+$+`
`+j)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(P===""||z==="")&&(Q=!1);Q&&(B.diagnostics={runnable:k,programLog:ie,vertexShader:{log:P,prefix:m},fragmentShader:{log:z,prefix:y}})}r.deleteShader(w),r.deleteShader(A),E=new kr(r,p),b=SS(r,p)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(p,gS)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=A,this}var FS=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vf(e),t.set(e,n)),n}},Vf=class{constructor(e){this.id=FS++,this.code=e,this.usedTimes=0}};function Ny(i,e,t,n,r,o,s){let a=new Fr,c=new Il,l=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,f=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return E===0?"uv":`uv${E}`}function p(E,b,U,B,ie){let P=B.fog,z=ie.geometry,k=E.isMeshStandardMaterial?B.environment:null,Q=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),$=Q&&Q.mapping===wr?Q.image.height:null,j=g[E.type];E.precision!==null&&(h=r.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));let oe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=oe!==void 0?oe.length:0,pe=0;z.morphAttributes.position!==void 0&&(pe=1),z.morphAttributes.normal!==void 0&&(pe=2),z.morphAttributes.color!==void 0&&(pe=3);let q,re,fe,Me;if(j){let vn=si[j];q=vn.vertexShader,re=vn.fragmentShader}else q=E.vertexShader,re=E.fragmentShader,c.update(E),fe=c.getVertexShaderID(E),Me=c.getFragmentShaderID(E);let ye=i.getRenderTarget(),Be=ie.isInstancedMesh===!0,He=ie.isBatchedMesh===!0,Ie=!!E.map,Ze=!!E.matcap,G=!!Q,dn=!!E.aoMap,we=!!E.lightMap,Ne=!!E.bumpMap,ve=!!E.normalMap,H=!!E.displacementMap,te=!!E.emissiveMap,T=!!E.metalnessMap,v=!!E.roughnessMap,N=E.anisotropy>0,J=E.clearcoat>0,Z=E.iridescence>0,ee=E.sheen>0,ge=E.transmission>0,ce=N&&!!E.anisotropyMap,he=J&&!!E.clearcoatMap,Te=J&&!!E.clearcoatNormalMap,Oe=J&&!!E.clearcoatRoughnessMap,ne=Z&&!!E.iridescenceMap,st=Z&&!!E.iridescenceThicknessMap,et=ee&&!!E.sheenColorMap,ze=ee&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,_e=!!E.specularColorMap,Ye=!!E.specularIntensityMap,ht=ge&&!!E.transmissionMap,It=ge&&!!E.thicknessMap,Je=!!E.gradientMap,le=!!E.alphaMap,I=E.alphaTest>0,ue=!!E.alphaHash,de=!!E.extensions,Ue=!!z.attributes.uv1,Le=!!z.attributes.uv2,vt=!!z.attributes.uv3,Mt=Qn;return E.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Mt=i.toneMapping),{isWebGL2:u,shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:q,fragmentShader:re,defines:E.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:He,instancing:Be,instancingColor:Be&&ie.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:gt,map:Ie,matcap:Ze,envMap:G,envMapMode:G&&Q.mapping,envMapCubeUVHeight:$,aoMap:dn,lightMap:we,bumpMap:Ne,normalMap:ve,displacementMap:f&&H,emissiveMap:te,normalMapObjectSpace:ve&&E.normalMapType===Gg,normalMapTangentSpace:ve&&E.normalMapType===Zc,metalnessMap:T,roughnessMap:v,anisotropy:N,anisotropyMap:ce,clearcoat:J,clearcoatMap:he,clearcoatNormalMap:Te,clearcoatRoughnessMap:Oe,iridescence:Z,iridescenceMap:ne,iridescenceThicknessMap:st,sheen:ee,sheenColorMap:et,sheenRoughnessMap:ze,specularMap:Ae,specularColorMap:_e,specularIntensityMap:Ye,transmission:ge,transmissionMap:ht,thicknessMap:It,gradientMap:Je,opaque:E.transparent===!1&&E.blending===Zi,alphaMap:le,alphaTest:I,alphaHash:ue,combine:E.combine,mapUv:Ie&&x(E.map.channel),aoMapUv:dn&&x(E.aoMap.channel),lightMapUv:we&&x(E.lightMap.channel),bumpMapUv:Ne&&x(E.bumpMap.channel),normalMapUv:ve&&x(E.normalMap.channel),displacementMapUv:H&&x(E.displacementMap.channel),emissiveMapUv:te&&x(E.emissiveMap.channel),metalnessMapUv:T&&x(E.metalnessMap.channel),roughnessMapUv:v&&x(E.roughnessMap.channel),anisotropyMapUv:ce&&x(E.anisotropyMap.channel),clearcoatMapUv:he&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Te&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:et&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(E.sheenRoughnessMap.channel),specularMapUv:Ae&&x(E.specularMap.channel),specularColorMapUv:_e&&x(E.specularColorMap.channel),specularIntensityMapUv:Ye&&x(E.specularIntensityMap.channel),transmissionMapUv:ht&&x(E.transmissionMap.channel),thicknessMapUv:It&&x(E.thicknessMap.channel),alphaMapUv:le&&x(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ve||N),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Le,vertexUv3s:vt,pointsUvs:ie.isPoints===!0&&!!z.attributes.uv&&(Ie||le),fog:!!P,useFog:E.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ie.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ie&&E.map.isVideoTexture===!0&&$e.getTransfer(E.map.colorSpace)===ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ft,flipSided:E.side===At,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:de&&E.extensions.derivatives===!0,extensionFragDepth:de&&E.extensions.fragDepth===!0,extensionDrawBuffers:de&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:de&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:de&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function m(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)b.push(U),b.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(y(b,E),_(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function _(E,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function M(E){let b=g[E.type],U;if(b){let B=si[b];U=g0.clone(B.uniforms)}else U=E.uniforms;return U}function C(E,b){let U;for(let B=0,ie=l.length;B<ie;B++){let P=l[B];if(P.cacheKey===b){U=P,++U.usedTimes;break}}return U===void 0&&(U=new Uy(i,b,E,o),l.push(U)),U}function w(E){if(--E.usedTimes===0){let b=l.indexOf(E);l[b]=l[l.length-1],l.pop(),E.destroy()}}function A(E){c.remove(E)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:L}}function Fy(){let i=new WeakMap;function e(o){let s=i.get(o);return s===void 0&&(s={},i.set(o,s)),s}function t(o){i.delete(o)}function n(o,s,a){i.get(o)[s]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function BS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function By(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oy(){let i=[],e=0,t=[],n=[],r=[];function o(){e=0,t.length=0,n.length=0,r.length=0}function s(d,f,h,g,x,p){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},i[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=h,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=x,m.group=p),e++,m}function a(d,f,h,g,x,p){let m=s(d,f,h,g,x,p);h.transmission>0?n.push(m):h.transparent===!0?r.push(m):t.push(m)}function c(d,f,h,g,x,p){let m=s(d,f,h,g,x,p);h.transmission>0?n.unshift(m):h.transparent===!0?r.unshift(m):t.unshift(m)}function l(d,f){t.length>1&&t.sort(d||BS),n.length>1&&n.sort(f||By),r.length>1&&r.sort(f||By)}function u(){for(let d=e,f=i.length;d<f;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:o,push:a,unshift:c,finish:u,sort:l}}function Hy(){let i=new WeakMap;function e(n,r){let o=i.get(n),s;return o===void 0?(s=new Oy,i.set(n,[s])):r>=o.length?(s=new Oy,o.push(s)):s=o[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function OS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new K};break;case"SpotLight":t={position:new S,direction:new S,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new K,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new K,groundColor:new K};break;case"RectAreaLight":t={color:new K,position:new S,halfWidth:new S,halfHeight:new S};break}return i[e.id]=t,t}}}function HS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zS=0;function kS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zy(i,e){let t=new OS,n=HS(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new S);let o=new S,s=new Ee,a=new Ee;function c(u,d){let f=0,h=0,g=0;for(let B=0;B<9;B++)r.probe[B].set(0,0,0);let x=0,p=0,m=0,y=0,_=0,M=0,C=0,w=0,A=0,L=0,E=0;u.sort(kS);let b=d===!0?Math.PI:1;for(let B=0,ie=u.length;B<ie;B++){let P=u[B],z=P.color,k=P.intensity,Q=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=z.r*k*b,h+=z.g*k*b,g+=z.b*k*b;else if(P.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(P.sh.coefficients[j],k);E++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*b),P.castShadow){let oe=P.shadow,se=n.get(P);se.shadowBias=oe.bias,se.shadowNormalBias=oe.normalBias,se.shadowRadius=oe.radius,se.shadowMapSize=oe.mapSize,r.directionalShadow[x]=se,r.directionalShadowMap[x]=$,r.directionalShadowMatrix[x]=P.shadow.matrix,M++}r.directional[x]=j,x++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(z).multiplyScalar(k*b),j.distance=Q,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,r.spot[m]=j;let oe=P.shadow;if(P.map&&(r.spotLightMap[A]=P.map,A++,oe.updateMatrices(P),P.castShadow&&L++),r.spotLightMatrix[m]=oe.matrix,P.castShadow){let se=n.get(P);se.shadowBias=oe.bias,se.shadowNormalBias=oe.normalBias,se.shadowRadius=oe.radius,se.shadowMapSize=oe.mapSize,r.spotShadow[m]=se,r.spotShadowMap[m]=$,w++}m++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(z).multiplyScalar(k),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),r.rectArea[y]=j,y++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*b),j.distance=P.distance,j.decay=P.decay,P.castShadow){let oe=P.shadow,se=n.get(P);se.shadowBias=oe.bias,se.shadowNormalBias=oe.normalBias,se.shadowRadius=oe.radius,se.shadowMapSize=oe.mapSize,se.shadowCameraNear=oe.camera.near,se.shadowCameraFar=oe.camera.far,r.pointShadow[p]=se,r.pointShadowMap[p]=$,r.pointShadowMatrix[p]=P.shadow.matrix,C++}r.point[p]=j,p++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(k*b),j.groundColor.copy(P.groundColor).multiplyScalar(k*b),r.hemi[_]=j,_++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=h,r.ambient[2]=g;let U=r.hash;(U.directionalLength!==x||U.pointLength!==p||U.spotLength!==m||U.rectAreaLength!==y||U.hemiLength!==_||U.numDirectionalShadows!==M||U.numPointShadows!==C||U.numSpotShadows!==w||U.numSpotMaps!==A||U.numLightProbes!==E)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=y,r.point.length=p,r.hemi.length=_,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+A-L,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=E,U.directionalLength=x,U.pointLength=p,U.spotLength=m,U.rectAreaLength=y,U.hemiLength=_,U.numDirectionalShadows=M,U.numPointShadows=C,U.numSpotShadows=w,U.numSpotMaps=A,U.numLightProbes=E,r.version=zS++)}function l(u,d){let f=0,h=0,g=0,x=0,p=0,m=d.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let M=u[y];if(M.isDirectionalLight){let C=r.directional[f];C.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(m),f++}else if(M.isSpotLight){let C=r.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let C=r.rectArea[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let C=r.point[h];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let C=r.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:r}}function ky(i,e){let t=new zy(i,e),n=[],r=[];function o(){n.length=0,r.length=0}function s(d){n.push(d)}function a(d){r.push(d)}function c(d){t.setup(n,d)}function l(d){t.setupView(n,d)}return{init:o,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:c,setupLightsView:l,pushLight:s,pushShadow:a}}function Gy(i,e){let t=new WeakMap;function n(o,s=0){let a=t.get(o),c;return a===void 0?(c=new ky(i,e),t.set(o,[c])):s>=a.length?(c=new ky(i,e),a.push(c)):c=a[s],c}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dl=class extends Bt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Ul=class extends Bt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Wy=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

#include <packing>

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( squared_mean - mean * mean );

	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );

}
`;function Xy(i,e,t){let n=new Or,r=new xe,o=new xe,s=new nt,a=new Dl({depthPacking:kg}),c=new Ul,l={},u=t.maxTextureSize,d={[nn]:At,[At]:nn,[Ft]:Ft},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Vy,fragmentShader:Wy}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let m=this.type;this.render=function(w,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Jn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let ie=m!==pi&&this.type===pi,P=m===pi&&this.type!==pi;for(let z=0,k=w.length;z<k;z++){let Q=w[z],$=Q.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let j=$.getFrameExtents();if(r.multiply(j),o.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/j.x),r.x=o.x*j.x,$.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/j.y),r.y=o.y*j.y,$.mapSize.y=o.y)),$.map===null||ie===!0||P===!0){let se=this.type!==pi?{minFilter:Rt,magFilter:Rt}:{};$.map!==null&&$.map.dispose(),$.map=new Dn(r.x,r.y,se),$.map.texture.name=Q.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let oe=$.getViewportCount();for(let se=0;se<oe;se++){let pe=$.getViewport(se);s.set(o.x*pe.x,o.y*pe.y,o.x*pe.z,o.y*pe.w),B.viewport(s),$.updateMatrices(Q,se),n=$.getFrustum(),M(A,L,$.camera,Q,this.type)}$.isPointLightShadow!==!0&&this.type===pi&&y($,L),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,b,U)};function y(w,A){let L=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Dn(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,L,h,x,null)}function _(w,A,L,E){let b=null,U=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)b=U;else if(b=L.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=b.uuid,ie=A.uuid,P=l[B];P===void 0&&(P={},l[B]=P);let z=P[ie];z===void 0&&(z=b.clone(),P[ie]=z,A.addEventListener("dispose",C)),b=z}if(b.visible=A.visible,b.wireframe=A.wireframe,E===pi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=i.properties.get(b);B.light=L}return b}function M(w,A,L,E,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===pi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let ie=e.update(w),P=w.material;if(Array.isArray(P)){let z=ie.groups;for(let k=0,Q=z.length;k<Q;k++){let $=z[k],j=P[$.materialIndex];if(j&&j.visible){let oe=_(w,j,E,b);w.onBeforeShadow(i,w,A,L,ie,oe,$),i.renderBufferDirect(L,null,ie,oe,w,$),w.onAfterShadow(i,w,A,L,ie,oe,$)}}}else if(P.visible){let z=_(w,P,E,b);w.onBeforeShadow(i,w,A,L,ie,z,null),i.renderBufferDirect(L,null,ie,z,w,null),w.onAfterShadow(i,w,A,L,ie,z,null)}}let B=w.children;for(let ie=0,P=B.length;ie<P;ie++)M(B[ie],A,L,E,b)}function C(w){w.target.removeEventListener("dispose",C);for(let L in l){let E=l[L],b=w.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}function qy(i,e,t){let n=t.isWebGL2;function r(){let I=!1,ue=new nt,de=null,Ue=new nt(0,0,0,0);return{setMask:function(Le){de!==Le&&!I&&(i.colorMask(Le,Le,Le,Le),de=Le)},setLocked:function(Le){I=Le},setClear:function(Le,vt,Mt,en,vn){vn===!0&&(Le*=en,vt*=en,Mt*=en),ue.set(Le,vt,Mt,en),Ue.equals(ue)===!1&&(i.clearColor(Le,vt,Mt,en),Ue.copy(ue))},reset:function(){I=!1,de=null,Ue.set(-1,0,0,0)}}}function o(){let I=!1,ue=null,de=null,Ue=null;return{setTest:function(Le){Le?He(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Le){ue!==Le&&!I&&(i.depthMask(Le),ue=Le)},setFunc:function(Le){if(de!==Le){switch(Le){case mg:i.depthFunc(i.NEVER);break;case gg:i.depthFunc(i.ALWAYS);break;case xg:i.depthFunc(i.LESS);break;case Yo:i.depthFunc(i.LEQUAL);break;case _g:i.depthFunc(i.EQUAL);break;case yg:i.depthFunc(i.GEQUAL);break;case Eg:i.depthFunc(i.GREATER);break;case vg:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Le}},setLocked:function(Le){I=Le},setClear:function(Le){Ue!==Le&&(i.clearDepth(Le),Ue=Le)},reset:function(){I=!1,ue=null,de=null,Ue=null}}}function s(){let I=!1,ue=null,de=null,Ue=null,Le=null,vt=null,Mt=null,en=null,vn=null;return{setTest:function(bt){I||(bt?He(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(bt){ue!==bt&&!I&&(i.stencilMask(bt),ue=bt)},setFunc:function(bt,Mn,Ui){(de!==bt||Ue!==Mn||Le!==Ui)&&(i.stencilFunc(bt,Mn,Ui),de=bt,Ue=Mn,Le=Ui)},setOp:function(bt,Mn,Ui){(vt!==bt||Mt!==Mn||en!==Ui)&&(i.stencilOp(bt,Mn,Ui),vt=bt,Mt=Mn,en=Ui)},setLocked:function(bt){I=bt},setClear:function(bt){vn!==bt&&(i.clearStencil(bt),vn=bt)},reset:function(){I=!1,ue=null,de=null,Ue=null,Le=null,vt=null,Mt=null,en=null,vn=null}}}let a=new r,c=new o,l=new s,u=new WeakMap,d=new WeakMap,f={},h={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,M=null,C=null,w=null,A=null,L=null,E=new K(0,0,0),b=0,U=!1,B=null,ie=null,P=null,z=null,k=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(oe)[1]),$=j>=1):oe.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),$=j>=2);let se=null,pe={},q=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),fe=new nt().fromArray(q),Me=new nt().fromArray(re);function ye(I,ue,de,Ue){let Le=new Uint8Array(4),vt=i.createTexture();i.bindTexture(I,vt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<de;Mt++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(ue,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ue+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return vt}let Be={};Be[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Be[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),He(i.DEPTH_TEST),c.setFunc(Yo),te(!1),T(Dd),He(i.CULL_FACE),ve(Jn);function He(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function Ie(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function Ze(I,ue){return h[I]!==ue?(i.bindFramebuffer(I,ue),h[I]=ue,n&&(I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue)),!0):!1}function G(I,ue){let de=x,Ue=!1;if(I)if(de=g.get(ue),de===void 0&&(de=[],g.set(ue,de)),I.isWebGLMultipleRenderTargets){let Le=I.texture;if(de.length!==Le.length||de[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Mt=Le.length;vt<Mt;vt++)de[vt]=i.COLOR_ATTACHMENT0+vt;de.length=Le.length,Ue=!0}}else de[0]!==i.COLOR_ATTACHMENT0&&(de[0]=i.COLOR_ATTACHMENT0,Ue=!0);else de[0]!==i.BACK&&(de[0]=i.BACK,Ue=!0);Ue&&(t.isWebGL2?i.drawBuffers(de):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(de))}function dn(I){return p!==I?(i.useProgram(I),p=I,!0):!1}let we={[mi]:i.FUNC_ADD,[ng]:i.FUNC_SUBTRACT,[ig]:i.FUNC_REVERSE_SUBTRACT};if(n)we[Nd]=i.MIN,we[Fd]=i.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(we[Nd]=I.MIN_EXT,we[Fd]=I.MAX_EXT)}let Ne={[Ic]:i.ZERO,[jo]:i.ONE,[rg]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[ug]:i.SRC_ALPHA_SATURATE,[cg]:i.DST_COLOR,[sg]:i.DST_ALPHA,[og]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[lg]:i.ONE_MINUS_DST_COLOR,[ag]:i.ONE_MINUS_DST_ALPHA,[dg]:i.CONSTANT_COLOR,[fg]:i.ONE_MINUS_CONSTANT_COLOR,[hg]:i.CONSTANT_ALPHA,[pg]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(I,ue,de,Ue,Le,vt,Mt,en,vn,bt){if(I===Jn){m===!0&&(Ie(i.BLEND),m=!1);return}if(m===!1&&(He(i.BLEND),m=!0),I!==Pc){if(I!==y||bt!==U){if((_!==mi||w!==mi)&&(i.blendEquation(i.FUNC_ADD),_=mi,w=mi),bt)switch(I){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case Ud:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _a:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ud:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _a:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,C=null,A=null,L=null,E.set(0,0,0),b=0,y=I,U=bt}return}Le=Le||ue,vt=vt||de,Mt=Mt||Ue,(ue!==_||Le!==w)&&(i.blendEquationSeparate(we[ue],we[Le]),_=ue,w=Le),(de!==M||Ue!==C||vt!==A||Mt!==L)&&(i.blendFuncSeparate(Ne[de],Ne[Ue],Ne[vt],Ne[Mt]),M=de,C=Ue,A=vt,L=Mt),(en.equals(E)===!1||vn!==b)&&(i.blendColor(en.r,en.g,en.b,vn),E.copy(en),b=vn),y=I,U=!1}function H(I,ue){I.side===Ft?Ie(i.CULL_FACE):He(i.CULL_FACE);let de=I.side===At;ue&&(de=!de),te(de),I.blending===Zi&&I.transparent===!1?ve(Jn):ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),a.setMask(I.colorWrite);let Ue=I.stencilWrite;l.setTest(Ue),Ue&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),N(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?He(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(I){B!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),B=I)}function T(I){I!==Qm?(He(i.CULL_FACE),I!==ie&&(I===Dd?i.cullFace(i.BACK):I===eg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),ie=I}function v(I){I!==P&&($&&i.lineWidth(I),P=I)}function N(I,ue,de){I?(He(i.POLYGON_OFFSET_FILL),(z!==ue||k!==de)&&(i.polygonOffset(ue,de),z=ue,k=de)):Ie(i.POLYGON_OFFSET_FILL)}function J(I){I?He(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function Z(I){I===void 0&&(I=i.TEXTURE0+Q-1),se!==I&&(i.activeTexture(I),se=I)}function ee(I,ue,de){de===void 0&&(se===null?de=i.TEXTURE0+Q-1:de=se);let Ue=pe[de];Ue===void 0&&(Ue={type:void 0,texture:void 0},pe[de]=Ue),(Ue.type!==I||Ue.texture!==ue)&&(se!==de&&(i.activeTexture(de),se=de),i.bindTexture(I,ue||Be[I]),Ue.type=I,Ue.texture=ue)}function ge(){let I=pe[se];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ze(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(I){fe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),fe.copy(I))}function ht(I){Me.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Me.copy(I))}function It(I,ue){let de=d.get(ue);de===void 0&&(de=new WeakMap,d.set(ue,de));let Ue=de.get(I);Ue===void 0&&(Ue=i.getUniformBlockIndex(ue,I.name),de.set(I,Ue))}function Je(I,ue){let Ue=d.get(ue).get(I);u.get(ue)!==Ue&&(i.uniformBlockBinding(ue,Ue,I.__bindingPointIndex),u.set(ue,Ue))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},se=null,pe={},h={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,M=null,C=null,w=null,A=null,L=null,E=new K(0,0,0),b=0,U=!1,B=null,ie=null,P=null,z=null,k=null,fe.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:He,disable:Ie,bindFramebuffer:Ze,drawBuffers:G,useProgram:dn,setBlending:ve,setMaterial:H,setFlipSided:te,setCullFace:T,setLineWidth:v,setPolygonOffset:N,setScissorTest:J,activeTexture:Z,bindTexture:ee,unbindTexture:ge,compressedTexImage2D:ce,compressedTexImage3D:he,texImage2D:Ae,texImage3D:_e,updateUBOMapping:It,uniformBlockBinding:Je,texStorage2D:et,texStorage3D:ze,texSubImage2D:Te,texSubImage3D:Oe,compressedTexSubImage2D:ne,compressedTexSubImage3D:st,scissor:Ye,viewport:ht,reset:le}}function jy(i,e,t,n,r,o,s){let a=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return h?new OffscreenCanvas(T,v):Rr("canvas")}function x(T,v,N,J){let Z=1;if((T.width>J||T.height>J)&&(Z=J/Math.max(T.width,T.height)),Z<1||v===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let ee=v?ns:Math.floor,ge=ee(Z*T.width),ce=ee(Z*T.height);d===void 0&&(d=g(ge,ce));let he=N?g(ge,ce):d;return he.width=ge,he.height=ce,he.getContext("2d").drawImage(T,0,0,ge,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ge+"x"+ce+")."),he}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return el(T.width)&&el(T.height)}function m(T){return a?!1:T.wrapS!==qt||T.wrapT!==qt||T.minFilter!==Rt&&T.minFilter!==Vt}function y(T,v){return T.generateMipmaps&&v&&T.minFilter!==Rt&&T.minFilter!==Vt}function _(T){i.generateMipmap(T)}function M(T,v,N,J,Z=!1){if(a===!1)return v;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ee=v;if(v===i.RED&&(N===i.FLOAT&&(ee=i.R32F),N===i.HALF_FLOAT&&(ee=i.R16F),N===i.UNSIGNED_BYTE&&(ee=i.R8)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(ee=i.R8UI),N===i.UNSIGNED_SHORT&&(ee=i.R16UI),N===i.UNSIGNED_INT&&(ee=i.R32UI),N===i.BYTE&&(ee=i.R8I),N===i.SHORT&&(ee=i.R16I),N===i.INT&&(ee=i.R32I)),v===i.RG&&(N===i.FLOAT&&(ee=i.RG32F),N===i.HALF_FLOAT&&(ee=i.RG16F),N===i.UNSIGNED_BYTE&&(ee=i.RG8)),v===i.RGBA){let ge=Z?Jo:$e.getTransfer(J);N===i.FLOAT&&(ee=i.RGBA32F),N===i.HALF_FLOAT&&(ee=i.RGBA16F),N===i.UNSIGNED_BYTE&&(ee=ge===ut?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function C(T,v,N){return y(T,N)===!0||T.isFramebufferTexture&&T.minFilter!==Rt&&T.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function w(T){return T===Rt||T===ba||T===$o?i.NEAREST:i.LINEAR}function A(T){let v=T.target;v.removeEventListener("dispose",A),E(v),v.isVideoTexture&&u.delete(v)}function L(T){let v=T.target;v.removeEventListener("dispose",L),U(v)}function E(T){let v=n.get(T);if(v.__webglInit===void 0)return;let N=T.source,J=f.get(N);if(J){let Z=J[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(T),Object.keys(J).length===0&&f.delete(N)}n.remove(T)}function b(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let N=T.source,J=f.get(N);delete J[v.__cacheKey],s.memory.textures--}function U(T){let v=T.texture,N=n.get(T),J=n.get(v);if(J.__webglTexture!==void 0&&(i.deleteTexture(J.__webglTexture),s.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(N.__webglFramebuffer[Z]))for(let ee=0;ee<N.__webglFramebuffer[Z].length;ee++)i.deleteFramebuffer(N.__webglFramebuffer[Z][ee]);else i.deleteFramebuffer(N.__webglFramebuffer[Z]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[Z])}else{if(Array.isArray(N.__webglFramebuffer))for(let Z=0;Z<N.__webglFramebuffer.length;Z++)i.deleteFramebuffer(N.__webglFramebuffer[Z]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Z=0;Z<N.__webglColorRenderbuffer.length;Z++)N.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[Z]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let Z=0,ee=v.length;Z<ee;Z++){let ge=n.get(v[Z]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),s.memory.textures--),n.remove(v[Z])}n.remove(v),n.remove(T)}let B=0;function ie(){B=0}function P(){let T=B;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),B+=1,T}function z(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function k(T,v){let N=n.get(T);if(T.isVideoTexture&&H(T),T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(N,T,v);return}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function Q(T,v){let N=n.get(T);if(T.version>0&&N.__version!==T.version){fe(N,T,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function $(T,v){let N=n.get(T);if(T.version>0&&N.__version!==T.version){fe(N,T,v);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function j(T,v){let N=n.get(T);if(T.version>0&&N.__version!==T.version){Me(N,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let oe={[xi]:i.REPEAT,[qt]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},se={[Rt]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[$o]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Nc]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},pe={[Vg]:i.NEVER,[$g]:i.ALWAYS,[Wg]:i.LESS,[Jc]:i.LEQUAL,[Xg]:i.EQUAL,[Yg]:i.GEQUAL,[qg]:i.GREATER,[jg]:i.NOTEQUAL};function q(T,v,N){if(N?(i.texParameteri(T,i.TEXTURE_WRAP_S,oe[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,se[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,se[v.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(v.wrapS!==qt||v.wrapT!==qt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,w(v.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,w(v.minFilter)),v.minFilter!==Rt&&v.minFilter!==Vt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===Rt||v.minFilter!==$o&&v.minFilter!==ei||v.type===bn&&e.has("OES_texture_float_linear")===!1||a===!1&&v.type===Ji&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(i.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function re(T,v){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));let J=v.source,Z=f.get(J);Z===void 0&&(Z={},f.set(J,Z));let ee=z(v);if(ee!==T.__cacheKey){Z[ee]===void 0&&(Z[ee]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,N=!0),Z[ee].usedTimes++;let ge=Z[T.__cacheKey];ge!==void 0&&(Z[T.__cacheKey].usedTimes--,ge.usedTimes===0&&b(v)),T.__cacheKey=ee,T.__webglTexture=Z[ee].texture}return N}function fe(T,v,N){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let Z=re(T,v),ee=v.source;t.bindTexture(J,T.__webglTexture,i.TEXTURE0+N);let ge=n.get(ee);if(ee.version!==ge.__version||Z===!0){t.activeTexture(i.TEXTURE0+N);let ce=$e.getPrimaries($e.workingColorSpace),he=v.colorSpace===rn?null:$e.getPrimaries(v.colorSpace),Te=v.colorSpace===rn||ce===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Oe=m(v)&&p(v.image)===!1,ne=x(v.image,Oe,!1,r.maxTextureSize);ne=te(v,ne);let st=p(ne)||a,et=o.convert(v.format,v.colorSpace),ze=o.convert(v.type),Ae=M(v.internalFormat,et,ze,v.colorSpace,v.isVideoTexture);q(J,v,st);let _e,Ye=v.mipmaps,ht=a&&v.isVideoTexture!==!0&&Ae!==qc,It=ge.__version===void 0||Z===!0,Je=C(v,ne,st);if(v.isDepthTexture)Ae=i.DEPTH_COMPONENT,a?v.type===bn?Ae=i.DEPTH_COMPONENT32F:v.type===Gn?Ae=i.DEPTH_COMPONENT24:v.type===ti?Ae=i.DEPTH24_STENCIL8:Ae=i.DEPTH_COMPONENT16:v.type===bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===_i&&Ae===i.DEPTH_COMPONENT&&v.type!==Ko&&v.type!==Gn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Gn,ze=o.convert(v.type)),v.format===Bi&&Ae===i.DEPTH_COMPONENT&&(Ae=i.DEPTH_STENCIL,v.type!==ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=ti,ze=o.convert(v.type))),It&&(ht?t.texStorage2D(i.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ne.width,ne.height,0,et,ze,null));else if(v.isDataTexture)if(Ye.length>0&&st){ht&&It&&t.texStorage2D(i.TEXTURE_2D,Je,Ae,Ye[0].width,Ye[0].height);for(let le=0,I=Ye.length;le<I;le++)_e=Ye[le],ht?t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,et,ze,_e.data):t.texImage2D(i.TEXTURE_2D,le,Ae,_e.width,_e.height,0,et,ze,_e.data);v.generateMipmaps=!1}else ht?(It&&t.texStorage2D(i.TEXTURE_2D,Je,Ae,ne.width,ne.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,et,ze,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,ne.width,ne.height,0,et,ze,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ht&&It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,Ae,Ye[0].width,Ye[0].height,ne.depth);for(let le=0,I=Ye.length;le<I;le++)_e=Ye[le],v.format!==jt?et!==null?ht?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ne.depth,et,_e.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ae,_e.width,_e.height,ne.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ne.depth,et,ze,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ae,_e.width,_e.height,ne.depth,0,et,ze,_e.data)}else{ht&&It&&t.texStorage2D(i.TEXTURE_2D,Je,Ae,Ye[0].width,Ye[0].height);for(let le=0,I=Ye.length;le<I;le++)_e=Ye[le],v.format!==jt?et!==null?ht?t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,et,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ae,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,et,ze,_e.data):t.texImage2D(i.TEXTURE_2D,le,Ae,_e.width,_e.height,0,et,ze,_e.data)}else if(v.isDataArrayTexture)ht?(It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,Ae,ne.width,ne.height,ne.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,et,ze,ne.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,et,ze,ne.data);else if(v.isData3DTexture)ht?(It&&t.texStorage3D(i.TEXTURE_3D,Je,Ae,ne.width,ne.height,ne.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,et,ze,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,et,ze,ne.data);else if(v.isFramebufferTexture){if(It)if(ht)t.texStorage2D(i.TEXTURE_2D,Je,Ae,ne.width,ne.height);else{let le=ne.width,I=ne.height;for(let ue=0;ue<Je;ue++)t.texImage2D(i.TEXTURE_2D,ue,Ae,le,I,0,et,ze,null),le>>=1,I>>=1}}else if(Ye.length>0&&st){ht&&It&&t.texStorage2D(i.TEXTURE_2D,Je,Ae,Ye[0].width,Ye[0].height);for(let le=0,I=Ye.length;le<I;le++)_e=Ye[le],ht?t.texSubImage2D(i.TEXTURE_2D,le,0,0,et,ze,_e):t.texImage2D(i.TEXTURE_2D,le,Ae,et,ze,_e);v.generateMipmaps=!1}else ht?(It&&t.texStorage2D(i.TEXTURE_2D,Je,Ae,ne.width,ne.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,et,ze,ne)):t.texImage2D(i.TEXTURE_2D,0,Ae,et,ze,ne);y(v,st)&&_(J),ge.__version=ee.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Me(T,v,N){if(v.image.length!==6)return;let J=re(T,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+N);let ee=n.get(Z);if(Z.version!==ee.__version||J===!0){t.activeTexture(i.TEXTURE0+N);let ge=$e.getPrimaries($e.workingColorSpace),ce=v.colorSpace===rn?null:$e.getPrimaries(v.colorSpace),he=v.colorSpace===rn||ge===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Te=v.isCompressedTexture||v.image[0].isCompressedTexture,Oe=v.image[0]&&v.image[0].isDataTexture,ne=[];for(let le=0;le<6;le++)!Te&&!Oe?ne[le]=x(v.image[le],!1,!0,r.maxCubemapSize):ne[le]=Oe?v.image[le].image:v.image[le],ne[le]=te(v,ne[le]);let st=ne[0],et=p(st)||a,ze=o.convert(v.format,v.colorSpace),Ae=o.convert(v.type),_e=M(v.internalFormat,ze,Ae,v.colorSpace),Ye=a&&v.isVideoTexture!==!0,ht=ee.__version===void 0||J===!0,It=C(v,st,et);q(i.TEXTURE_CUBE_MAP,v,et);let Je;if(Te){Ye&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,_e,st.width,st.height);for(let le=0;le<6;le++){Je=ne[le].mipmaps;for(let I=0;I<Je.length;I++){let ue=Je[I];v.format!==jt?ze!==null?Ye?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,0,0,ue.width,ue.height,ze,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,_e,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,0,0,ue.width,ue.height,ze,Ae,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,_e,ue.width,ue.height,0,ze,Ae,ue.data)}}}else{Je=v.mipmaps,Ye&&ht&&(Je.length>0&&It++,t.texStorage2D(i.TEXTURE_CUBE_MAP,It,_e,ne[0].width,ne[0].height));for(let le=0;le<6;le++)if(Oe){Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ne[le].width,ne[le].height,ze,Ae,ne[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,_e,ne[le].width,ne[le].height,0,ze,Ae,ne[le].data);for(let I=0;I<Je.length;I++){let de=Je[I].image[le].image;Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,0,0,de.width,de.height,ze,Ae,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,_e,de.width,de.height,0,ze,Ae,de.data)}}else{Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ze,Ae,ne[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,_e,ze,Ae,ne[le]);for(let I=0;I<Je.length;I++){let ue=Je[I];Ye?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,0,0,ze,Ae,ue.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,_e,ze,Ae,ue.image[le])}}}y(v,et)&&_(i.TEXTURE_CUBE_MAP),ee.__version=Z.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ye(T,v,N,J,Z,ee){let ge=o.convert(N.format,N.colorSpace),ce=o.convert(N.type),he=M(N.internalFormat,ge,ce,N.colorSpace);if(!n.get(v).__hasExternalTextures){let Oe=Math.max(1,v.width>>ee),ne=Math.max(1,v.height>>ee);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,ee,he,Oe,ne,v.depth,0,ge,ce,null):t.texImage2D(Z,ee,he,Oe,ne,0,ge,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ve(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Z,n.get(N).__webglTexture,0,Ne(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Z,n.get(N).__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(T,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer&&!v.stencilBuffer){let J=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(N||ve(v)){let Z=v.depthTexture;Z&&Z.isDepthTexture&&(Z.type===bn?J=i.DEPTH_COMPONENT32F:Z.type===Gn&&(J=i.DEPTH_COMPONENT24));let ee=Ne(v);ve(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,J,v.width,v.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,J,v.width,v.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(v.depthBuffer&&v.stencilBuffer){let J=Ne(v);N&&ve(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,v.width,v.height):ve(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let J=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let Z=0;Z<J.length;Z++){let ee=J[Z],ge=o.convert(ee.format,ee.colorSpace),ce=o.convert(ee.type),he=M(ee.internalFormat,ge,ce,ee.colorSpace),Te=Ne(v);N&&ve(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,he,v.width,v.height):ve(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k(v.depthTexture,0);let J=n.get(v.depthTexture).__webglTexture,Z=Ne(v);if(v.depthTexture.format===_i)ve(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(v.depthTexture.format===Bi)ve(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ie(T){let v=n.get(T),N=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");He(v.__webglFramebuffer,T)}else if(N){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]=i.createRenderbuffer(),Be(v.__webglDepthbuffer[J],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=i.createRenderbuffer(),Be(v.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(T,v,N){let J=n.get(T);v!==void 0&&ye(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ie(T)}function G(T){let v=T.texture,N=n.get(T),J=n.get(v);T.addEventListener("dispose",L),T.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,s.memory.textures++);let Z=T.isWebGLCubeRenderTarget===!0,ee=T.isWebGLMultipleRenderTargets===!0,ge=p(T)||a;if(Z){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(a&&v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let he=0;he<v.mipmaps.length;he++)N.__webglFramebuffer[ce][he]=i.createFramebuffer()}else N.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)N.__webglFramebuffer[ce]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ee)if(r.drawBuffers){let ce=T.texture;for(let he=0,Te=ce.length;he<Te;he++){let Oe=n.get(ce[he]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&ve(T)===!1){let ce=ee?v:[v];N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let he=0;he<ce.length;he++){let Te=ce[he];N.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[he]);let Oe=o.convert(Te.format,Te.colorSpace),ne=o.convert(Te.type),st=M(Te.internalFormat,Oe,ne,Te.colorSpace,T.isXRRenderTarget===!0),et=Ne(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,st,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,N.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),q(i.TEXTURE_CUBE_MAP,v,ge);for(let ce=0;ce<6;ce++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)ye(N.__webglFramebuffer[ce][he],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else ye(N.__webglFramebuffer[ce],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);y(v,ge)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let ce=T.texture;for(let he=0,Te=ce.length;he<Te;he++){let Oe=ce[he],ne=n.get(Oe);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),q(i.TEXTURE_2D,Oe,ge),ye(N.__webglFramebuffer,T,Oe,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),y(Oe,ge)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?ce=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,J.__webglTexture),q(ce,v,ge),a&&v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)ye(N.__webglFramebuffer[he],T,v,i.COLOR_ATTACHMENT0,ce,he);else ye(N.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,ce,0);y(v,ge)&&_(ce),t.unbindTexture()}T.depthBuffer&&Ie(T)}function dn(T){let v=p(T)||a,N=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let J=0,Z=N.length;J<Z;J++){let ee=N[J];if(y(ee,v)){let ge=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ce=n.get(ee).__webglTexture;t.bindTexture(ge,ce),_(ge),t.unbindTexture()}}}function we(T){if(a&&T.samples>0&&ve(T)===!1){let v=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],N=T.width,J=T.height,Z=i.COLOR_BUFFER_BIT,ee=[],ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(T),he=T.isWebGLMultipleRenderTargets===!0;if(he)for(let Te=0;Te<v.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){ee.push(i.COLOR_ATTACHMENT0+Te),T.depthBuffer&&ee.push(ge);let Oe=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(Oe===!1&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),he&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]),Oe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ge]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ge])),he){let ne=n.get(v[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,N,J,0,0,N,J,Z,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Te=0;Te<v.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]);let Oe=n.get(v[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Ne(T){return Math.min(r.maxSamples,T.samples)}function ve(T){let v=n.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function H(T){let v=s.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function te(T,v){let N=T.colorSpace,J=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===wa||N!==gt&&N!==rn&&($e.getTransfer(N)===ut?a===!1?e.has("EXT_sRGB")===!0&&J===jt?(T.format=wa,T.minFilter=Vt,T.generateMipmaps=!1):v=rs.sRGBToLinear(v):(J!==jt||Z!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}this.allocateTextureUnit=P,this.resetTextureUnits=ie,this.setTexture2D=k,this.setTexture2DArray=Q,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=Ze,this.setupRenderTarget=G,this.updateRenderTargetMipmap=dn,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ve}function Yy(i,e,t){let n=t.isWebGL2;function r(o,s=rn){let a,c=$e.getTransfer(s);if(o===kn)return i.UNSIGNED_BYTE;if(o===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(o===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(o===Lg)return i.BYTE;if(o===Pg)return i.SHORT;if(o===Ko)return i.UNSIGNED_SHORT;if(o===Fc)return i.INT;if(o===Gn)return i.UNSIGNED_INT;if(o===bn)return i.FLOAT;if(o===Ji)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(o===Ig)return i.ALPHA;if(o===jt)return i.RGBA;if(o===Dg)return i.LUMINANCE;if(o===Ug)return i.LUMINANCE_ALPHA;if(o===_i)return i.DEPTH_COMPONENT;if(o===Bi)return i.DEPTH_STENCIL;if(o===wa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(o===Ng)return i.RED;if(o===Hc)return i.RED_INTEGER;if(o===Fg)return i.RG;if(o===zc)return i.RG_INTEGER;if(o===kc)return i.RGBA_INTEGER;if(o===Gc||o===Vc||o===Wc||o===Xc)if(c===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(o===Gc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(o===Gc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Vc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Wc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Xc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===Hd||o===zd||o===kd||o===Gd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(o===Hd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===zd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===kd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===Gd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===qc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(o===Vd||o===Wd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(o===Vd)return c===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(o===Wd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===Xd||o===qd||o===jd||o===Yd||o===$d||o===Kd||o===Zd||o===Jd||o===Qd||o===ef||o===tf||o===nf||o===rf||o===of)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(o===Xd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===qd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===jd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===Yd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===$d)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Kd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Zd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Jd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===Qd)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===ef)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===tf)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===nf)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===rf)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===of)return c===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===jc||o===sf||o===af)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(o===jc)return c===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===sf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===af)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===Bg||o===cf||o===lf||o===uf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(o===jc)return a.COMPRESSED_RED_RGTC1_EXT;if(o===cf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===lf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===uf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===ti?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[o]!==void 0?i[o]:null}return{convert:r}}var Nl=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var St=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}};var VS={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,o=null,s=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&f>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VS)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fl=class extends In{constructor(e,t){super();let n=this,r=null,o=1,s=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,g=null,x=t.getContextAttributes(),p=null,m=null,y=[],_=[],M=new xe,C=null,w=new _t;w.layers.enable(1),w.viewport=new nt;let A=new _t;A.layers.enable(2),A.viewport=new nt;let L=[w,A],E=new Nl;E.layers.enable(1),E.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=y[q];return re===void 0&&(re=new Cs,y[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=y[q];return re===void 0&&(re=new Cs,y[q]=re),re.getGripSpace()},this.getHand=function(q){let re=y[q];return re===void 0&&(re=new Cs,y[q]=re),re.getHandSpace()};function B(q){let re=_.indexOf(q.inputSource);if(re===-1)return;let fe=y[re];fe!==void 0&&(fe.update(q.inputSource,q.frame,l||s),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function ie(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",ie),r.removeEventListener("inputsourceschange",P);for(let q=0;q<y.length;q++){let re=_[q];re!==null&&(_[q]=null,y[q].disconnect(re))}b=null,U=null,e.setRenderTarget(p),h=null,f=null,d=null,r=null,m=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",ie),r.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let re={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),m=new Dn(h.framebufferWidth,h.framebufferHeight,{format:jt,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let re=null,fe=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?Bi:_i,fe=x.stencil?ti:Gn);let ye={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:o};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(ye),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new Dn(f.textureWidth,f.textureHeight,{format:jt,type:kn,depthTexture:new ws(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Be=e.properties.get(m);Be.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function P(q){for(let re=0;re<q.removed.length;re++){let fe=q.removed[re],Me=_.indexOf(fe);Me>=0&&(_[Me]=null,y[Me].disconnect(fe))}for(let re=0;re<q.added.length;re++){let fe=q.added[re],Me=_.indexOf(fe);if(Me===-1){for(let Be=0;Be<y.length;Be++)if(Be>=_.length){_.push(fe),Me=Be;break}else if(_[Be]===null){_[Be]=fe,Me=Be;break}if(Me===-1)break}let ye=y[Me];ye&&ye.connect(fe)}}let z=new S,k=new S;function Q(q,re,fe){z.setFromMatrixPosition(re.matrixWorld),k.setFromMatrixPosition(fe.matrixWorld);let Me=z.distanceTo(k),ye=re.projectionMatrix.elements,Be=fe.projectionMatrix.elements,He=ye[14]/(ye[10]-1),Ie=ye[14]/(ye[10]+1),Ze=(ye[9]+1)/ye[5],G=(ye[9]-1)/ye[5],dn=(ye[8]-1)/ye[0],we=(Be[8]+1)/Be[0],Ne=He*dn,ve=He*we,H=Me/(-dn+we),te=H*-dn;re.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(te),q.translateZ(H),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let T=He+H,v=Ie+H,N=Ne-te,J=ve+(Me-te),Z=Ze*Ie/v*T,ee=G*Ie/v*T;q.projectionMatrix.makePerspective(N,J,Z,ee,T,v),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function $(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;E.near=A.near=w.near=q.near,E.far=A.far=w.far=q.far,(b!==E.near||U!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),b=E.near,U=E.far);let re=q.parent,fe=E.cameras;$(E,re);for(let Me=0;Me<fe.length;Me++)$(fe[Me],re);fe.length===2?Q(E,w,A):E.projectionMatrix.copy(w.projectionMatrix),j(q,E,re)};function j(q,re,fe){fe===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=tr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)};let oe=null;function se(q,re){if(u=re.getViewerPose(l||s),g=re,u!==null){let fe=u.views;h!==null&&(e.setRenderTargetFramebuffer(m,h.framebuffer),e.setRenderTarget(m));let Me=!1;fe.length!==E.cameras.length&&(E.cameras.length=0,Me=!0);for(let ye=0;ye<fe.length;ye++){let Be=fe[ye],He=null;if(h!==null)He=h.getViewport(Be);else{let Ze=d.getViewSubImage(f,Be);He=Ze.viewport,ye===0&&(e.setRenderTargetTextures(m,Ze.colorTexture,f.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(m))}let Ie=L[ye];Ie===void 0&&(Ie=new _t,Ie.layers.enable(ye),Ie.viewport=new nt,L[ye]=Ie),Ie.matrix.fromArray(Be.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Be.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(He.x,He.y,He.width,He.height),ye===0&&(E.matrix.copy(Ie.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Me===!0&&E.cameras.push(Ie)}}for(let fe=0;fe<y.length;fe++){let Me=_[fe],ye=y[fe];Me!==null&&ye!==void 0&&ye.update(Me,re,l||s)}oe&&oe(q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let pe=new Rl;pe.setAnimationLoop(se),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}};function $y(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Tl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,_,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),d(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===At&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===At&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===At&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ky(i,e,t,n){let r={},o={},s=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let M=_.program;n.uniformBlockBinding(y,M)}function l(y,_){let M=r[y.id];M===void 0&&(g(y),M=u(y),r[y.id]=M,y.addEventListener("dispose",p));let C=_.program;n.updateUBOMapping(y,C);let w=e.render.frame;o[y.id]!==w&&(f(y),o[y.id]=w)}function u(y){let _=d();y.__bindingPointIndex=_;let M=i.createBuffer(),C=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function d(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=r[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=M.length;w<A;w++){let L=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,b=L.length;E<b;E++){let U=L[E];if(h(U,w,E,C)===!0){let B=U.__offset,ie=Array.isArray(U.value)?U.value:[U.value],P=0;for(let z=0;z<ie.length;z++){let k=ie[z],Q=x(k);typeof k=="number"||typeof k=="boolean"?(U.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,B+P,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,P),P+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,M,C){let w=y.value,A=_+"_"+M;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{let L=C[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){let _=y.uniforms,M=0,C=16;for(let A=0,L=_.length;A<L;A++){let E=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,U=E.length;b<U;b++){let B=E[b],ie=Array.isArray(B.value)?B.value:[B.value];for(let P=0,z=ie.length;P<z;P++){let k=ie[P],Q=x(k),$=M%C;$!==0&&C-$<Q.boundary&&(M+=C-$),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=Q.storage}}}let w=M%C;return w>0&&(M+=C-w),y.__size=M,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let M=s.indexOf(_.__bindingPointIndex);s.splice(M,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete o[_.id]}function m(){for(let y in r)i.deleteBuffer(r[y]);s=[],r={},o={}}return{bind:c,update:l,dispose:m}}var Pa=class{constructor(e={}){let{canvas:t=Jg(),context:n=null,depth:r=!0,stencil:o=!0,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=s;let h=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tt,this._useLegacyLights=!1,this.toneMapping=Qn,this.toneMappingExposure=1;let _=this,M=!1,C=0,w=0,A=null,L=-1,E=null,b=new nt,U=new nt,B=null,ie=new K(0),P=0,z=t.width,k=t.height,Q=1,$=null,j=null,oe=new nt(0,0,z,k),se=new nt(0,0,z,k),pe=!1,q=new Or,re=!1,fe=!1,Me=null,ye=new Ee,Be=new xe,He=new S,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return A===null?Q:1}let G=n;function dn(R,O){for(let W=0;W<R.length;W++){let X=R[W],V=t.getContext(X,O);if(V!==null)return V}return null}try{let R={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"160"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",ue,!1),G===null){let O=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&O.shift(),G=dn(O,R),G===null)throw dn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let we,Ne,ve,H,te,T,v,N,J,Z,ee,ge,ce,he,Te,Oe,ne,st,et,ze,Ae,_e,Ye,ht;function It(){we=new fy(G),Ne=new ny(G,we,e),we.init(Ne),_e=new Yy(G,we,Ne),ve=new qy(G,we,Ne),H=new my(G),te=new Fy,T=new jy(G,we,ve,te,Ne,_e,H),v=new ry(_),N=new dy(_),J=new y0(G,Ne),Ye=new ey(G,we,J,Ne),Z=new hy(G,J,H,Ye),ee=new xy(G,Z,J,H),et=new gy(G,Ne,T),Oe=new iy(te),ge=new Ny(_,v,N,we,Ne,Ye,Oe),ce=new $y(_,te),he=new Hy,Te=new Gy(we,Ne),st=new Q_(_,v,N,ve,ee,f,c),ne=new Xy(_,ee,Ne),ht=new Ky(G,H,Ne,ve),ze=new ty(G,we,H,Ne),Ae=new py(G,we,H,Ne),H.programs=ge.programs,_.capabilities=Ne,_.extensions=we,_.properties=te,_.renderLists=he,_.shadowMap=ne,_.state=ve,_.info=H}It();let Je=new Fl(_,G);this.xr=Je,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(z,k,!1))},this.getSize=function(R){return R.set(z,k)},this.setSize=function(R,O,W=!0){if(Je.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,k=O,t.width=Math.floor(R*Q),t.height=Math.floor(O*Q),W===!0&&(t.style.width=R+"px",t.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(z*Q,k*Q).floor()},this.setDrawingBufferSize=function(R,O,W){z=R,k=O,Q=W,t.width=Math.floor(R*W),t.height=Math.floor(O*W),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,O,W,X){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,O,W,X),ve.viewport(b.copy(oe).multiplyScalar(Q).floor())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,O,W,X){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,O,W,X),ve.scissor(U.copy(se).multiplyScalar(Q).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){ve.setScissorTest(pe=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(R=!0,O=!0,W=!0){let X=0;if(R){let V=!1;if(A!==null){let me=A.texture.format;V=me===kc||me===zc||me===Hc}if(V){let me=A.texture.type,be=me===kn||me===Gn||me===Ko||me===ti||me===Bc||me===Oc,De=st.getClearColor(),Fe=st.getClearAlpha(),Ke=De.r,Ge=De.g,Xe=De.b;be?(h[0]=Ke,h[1]=Ge,h[2]=Xe,h[3]=Fe,G.clearBufferuiv(G.COLOR,0,h)):(g[0]=Ke,g[1]=Ge,g[2]=Xe,g[3]=Fe,G.clearBufferiv(G.COLOR,0,g))}else X|=G.COLOR_BUFFER_BIT}O&&(X|=G.DEPTH_BUFFER_BIT),W&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),he.dispose(),Te.dispose(),te.dispose(),v.dispose(),N.dispose(),ee.dispose(),Ye.dispose(),ht.dispose(),ge.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",vn),Je.removeEventListener("sessionend",bt),Me&&(Me.dispose(),Me=null),Mn.stop()};function le(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=H.autoReset,O=ne.enabled,W=ne.autoUpdate,X=ne.needsUpdate,V=ne.type;It(),H.autoReset=R,ne.enabled=O,ne.autoUpdate=W,ne.needsUpdate=X,ne.type=V}function ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){let O=R.target;O.removeEventListener("dispose",de),Ue(O)}function Ue(R){Le(R),te.remove(R)}function Le(R){let O=te.get(R).programs;O!==void 0&&(O.forEach(function(W){ge.releaseProgram(W)}),R.isShaderMaterial&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,W,X,V,me){O===null&&(O=Ie);let be=V.isMesh&&V.matrixWorld.determinant()<0,De=Ab(R,O,W,X,V);ve.setMaterial(X,be);let Fe=W.index,Ke=1;if(X.wireframe===!0){if(Fe=Z.getWireframeAttribute(W),Fe===void 0)return;Ke=2}let Ge=W.drawRange,Xe=W.attributes.position,Nt=Ge.start*Ke,zn=(Ge.start+Ge.count)*Ke;me!==null&&(Nt=Math.max(Nt,me.start*Ke),zn=Math.min(zn,(me.start+me.count)*Ke)),Fe!==null?(Nt=Math.max(Nt,0),zn=Math.min(zn,Fe.count)):Xe!=null&&(Nt=Math.max(Nt,0),zn=Math.min(zn,Xe.count));let tn=zn-Nt;if(tn<0||tn===1/0)return;Ye.setup(V,X,De,W,Fe);let Ki,Lt=ze;if(Fe!==null&&(Ki=J.get(Fe),Lt=Ae,Lt.setIndex(Ki)),V.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*Ze()),Lt.setMode(G.LINES)):Lt.setMode(G.TRIANGLES);else if(V.isLine){let Qe=X.linewidth;Qe===void 0&&(Qe=1),ve.setLineWidth(Qe*Ze()),V.isLineSegments?Lt.setMode(G.LINES):V.isLineLoop?Lt.setMode(G.LINE_LOOP):Lt.setMode(G.LINE_STRIP)}else V.isPoints?Lt.setMode(G.POINTS):V.isSprite&&Lt.setMode(G.TRIANGLES);if(V.isBatchedMesh)Lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Lt.renderInstances(Nt,tn,V.count);else if(W.isInstancedBufferGeometry){let Qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rd=Math.min(W.instanceCount,Qe);Lt.renderInstances(Nt,tn,Rd)}else Lt.render(Nt,tn)};function vt(R,O,W){R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=At,R.needsUpdate=!0,Cc(R,O,W),R.side=nn,R.needsUpdate=!0,Cc(R,O,W),R.side=Ft):Cc(R,O,W)}this.compile=function(R,O,W=null){W===null&&(W=R),p=Te.get(W),p.init(),y.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),R!==W&&R.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights(_._useLegacyLights);let X=new Set;return R.traverse(function(V){let me=V.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){let De=me[be];vt(De,W,V),X.add(De)}else vt(me,W,V),X.add(me)}),y.pop(),p=null,X},this.compileAsync=function(R,O,W=null){let X=this.compile(R,O,W);return new Promise(V=>{function me(){if(X.forEach(function(be){te.get(be).currentProgram.isReady()&&X.delete(be)}),X.size===0){V(R);return}setTimeout(me,10)}we.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Mt=null;function en(R){Mt&&Mt(R)}function vn(){Mn.stop()}function bt(){Mn.start()}let Mn=new Rl;Mn.setAnimationLoop(en),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(R){Mt=R,Je.setAnimationLoop(R),R===null?Mn.stop():Mn.start()},Je.addEventListener("sessionstart",vn),Je.addEventListener("sessionend",bt),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(O),O=Je.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,O,A),p=Te.get(R,y.length),p.init(),y.push(p),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(ye),fe=this.localClippingEnabled,re=Oe.init(this.clippingPlanes,fe),x=he.get(R,m.length),x.init(),m.push(x),Ui(R,O,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort($,j),this.info.render.frame++,re===!0&&Oe.beginShadows();let W=p.state.shadowsArray;if(ne.render(W,R,O),re===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),st.render(x,R),p.setupLights(_._useLegacyLights),O.isArrayCamera){let X=O.cameras;for(let V=0,me=X.length;V<me;V++){let be=X[V];jm(x,R,be,be.viewport)}}else jm(x,R,O);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,O),Ye.resetDefaultState(),L=-1,E=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Ui(R,O,W,X){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){X&&He.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ye);let be=ee.update(R),De=R.material;De.visible&&x.push(R,be,De,W,He.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){let be=ee.update(R),De=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),He.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),He.copy(be.boundingSphere.center)),He.applyMatrix4(R.matrixWorld).applyMatrix4(ye)),Array.isArray(De)){let Fe=be.groups;for(let Ke=0,Ge=Fe.length;Ke<Ge;Ke++){let Xe=Fe[Ke],Nt=De[Xe.materialIndex];Nt&&Nt.visible&&x.push(R,be,Nt,W,He.z,Xe)}}else De.visible&&x.push(R,be,De,W,He.z,null)}}let me=R.children;for(let be=0,De=me.length;be<De;be++)Ui(me[be],O,W,X)}function jm(R,O,W,X){let V=R.opaque,me=R.transmissive,be=R.transparent;p.setupLightsView(W),re===!0&&Oe.setGlobalState(_.clippingPlanes,W),me.length>0&&wb(V,me,O,W),X&&ve.viewport(b.copy(X)),V.length>0&&Rc(V,O,W),me.length>0&&Rc(me,O,W),be.length>0&&Rc(be,O,W),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function wb(R,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let me=Ne.isWebGL2;Me===null&&(Me=new Dn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")?Ji:kn,minFilter:ei,samples:me?4:0})),_.getDrawingBufferSize(Be),me?Me.setSize(Be.x,Be.y):Me.setSize(ns(Be.x),ns(Be.y));let be=_.getRenderTarget();_.setRenderTarget(Me),_.getClearColor(ie),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let De=_.toneMapping;_.toneMapping=Qn,Rc(R,W,X),T.updateMultisampleRenderTarget(Me),T.updateRenderTargetMipmap(Me);let Fe=!1;for(let Ke=0,Ge=O.length;Ke<Ge;Ke++){let Xe=O[Ke],Nt=Xe.object,zn=Xe.geometry,tn=Xe.material,Ki=Xe.group;if(tn.side===Ft&&Nt.layers.test(X.layers)){let Lt=tn.side;tn.side=At,tn.needsUpdate=!0,Ym(Nt,W,X,zn,tn,Ki),tn.side=Lt,tn.needsUpdate=!0,Fe=!0}}Fe===!0&&(T.updateMultisampleRenderTarget(Me),T.updateRenderTargetMipmap(Me)),_.setRenderTarget(be),_.setClearColor(ie,P),_.toneMapping=De}function Rc(R,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let V=0,me=R.length;V<me;V++){let be=R[V],De=be.object,Fe=be.geometry,Ke=X===null?be.material:X,Ge=be.group;De.layers.test(W.layers)&&Ym(De,O,W,Fe,Ke,Ge)}}function Ym(R,O,W,X,V,me){R.onBeforeRender(_,O,W,X,V,me),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(_,O,W,X,R,me),V.transparent===!0&&V.side===Ft&&V.forceSinglePass===!1?(V.side=At,V.needsUpdate=!0,_.renderBufferDirect(W,O,X,V,R,me),V.side=nn,V.needsUpdate=!0,_.renderBufferDirect(W,O,X,V,R,me),V.side=Ft):_.renderBufferDirect(W,O,X,V,R,me),R.onAfterRender(_,O,W,X,V,me)}function Cc(R,O,W){O.isScene!==!0&&(O=Ie);let X=te.get(R),V=p.state.lights,me=p.state.shadowsArray,be=V.state.version,De=ge.getParameters(R,V.state,me,O,W),Fe=ge.getProgramCacheKey(De),Ke=X.programs;X.environment=R.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(R.isMeshStandardMaterial?N:v).get(R.envMap||X.environment),Ke===void 0&&(R.addEventListener("dispose",de),Ke=new Map,X.programs=Ke);let Ge=Ke.get(Fe);if(Ge!==void 0){if(X.currentProgram===Ge&&X.lightsStateVersion===be)return Km(R,De),Ge}else De.uniforms=ge.getUniforms(R),R.onBuild(W,De,_),R.onBeforeCompile(De,_),Ge=ge.acquireProgram(De,Fe),Ke.set(Fe,Ge),X.uniforms=De.uniforms;let Xe=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=Oe.uniform),Km(R,De),X.needsLights=Cb(R),X.lightsStateVersion=be,X.needsLights&&(Xe.ambientLightColor.value=V.state.ambient,Xe.lightProbe.value=V.state.probe,Xe.directionalLights.value=V.state.directional,Xe.directionalLightShadows.value=V.state.directionalShadow,Xe.spotLights.value=V.state.spot,Xe.spotLightShadows.value=V.state.spotShadow,Xe.rectAreaLights.value=V.state.rectArea,Xe.ltc_1.value=V.state.rectAreaLTC1,Xe.ltc_2.value=V.state.rectAreaLTC2,Xe.pointLights.value=V.state.point,Xe.pointLightShadows.value=V.state.pointShadow,Xe.hemisphereLights.value=V.state.hemi,Xe.directionalShadowMap.value=V.state.directionalShadowMap,Xe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xe.spotShadowMap.value=V.state.spotShadowMap,Xe.spotLightMatrix.value=V.state.spotLightMatrix,Xe.spotLightMap.value=V.state.spotLightMap,Xe.pointShadowMap.value=V.state.pointShadowMap,Xe.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=Ge,X.uniformsList=null,Ge}function $m(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=kr.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Km(R,O){let W=te.get(R);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Ab(R,O,W,X,V){O.isScene!==!0&&(O=Ie),T.resetTextureUnits();let me=O.fog,be=X.isMeshStandardMaterial?O.environment:null,De=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gt,Fe=(X.isMeshStandardMaterial?N:v).get(X.envMap||be),Ke=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ge=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Xe=!!W.morphAttributes.position,Nt=!!W.morphAttributes.normal,zn=!!W.morphAttributes.color,tn=Qn;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(tn=_.toneMapping);let Ki=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Lt=Ki!==void 0?Ki.length:0,Qe=te.get(X),Rd=p.state.lights;if(re===!0&&(fe===!0||R!==E)){let Zn=R===E&&X.id===L;Oe.setState(X,R,Zn)}let Dt=!1;X.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Rd.state.version||Qe.outputColorSpace!==De||V.isBatchedMesh&&Qe.batching===!1||!V.isBatchedMesh&&Qe.batching===!0||V.isInstancedMesh&&Qe.instancing===!1||!V.isInstancedMesh&&Qe.instancing===!0||V.isSkinnedMesh&&Qe.skinning===!1||!V.isSkinnedMesh&&Qe.skinning===!0||V.isInstancedMesh&&Qe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Qe.instancingColor===!1&&V.instanceColor!==null||Qe.envMap!==Fe||X.fog===!0&&Qe.fog!==me||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Oe.numPlanes||Qe.numIntersection!==Oe.numIntersection)||Qe.vertexAlphas!==Ke||Qe.vertexTangents!==Ge||Qe.morphTargets!==Xe||Qe.morphNormals!==Nt||Qe.morphColors!==zn||Qe.toneMapping!==tn||Ne.isWebGL2===!0&&Qe.morphTargetsCount!==Lt)&&(Dt=!0):(Dt=!0,Qe.__version=X.version);let uo=Qe.currentProgram;Dt===!0&&(uo=Cc(X,O,V));let Zm=!1,xa=!1,Cd=!1,fn=uo.getUniforms(),fo=Qe.uniforms;if(ve.useProgram(uo.program)&&(Zm=!0,xa=!0,Cd=!0),X.id!==L&&(L=X.id,xa=!0),Zm||E!==R){fn.setValue(G,"projectionMatrix",R.projectionMatrix),fn.setValue(G,"viewMatrix",R.matrixWorldInverse);let Zn=fn.map.cameraPosition;Zn!==void 0&&Zn.setValue(G,He.setFromMatrixPosition(R.matrixWorld)),Ne.logarithmicDepthBuffer&&fn.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&fn.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,xa=!0,Cd=!0)}if(V.isSkinnedMesh){fn.setOptional(G,V,"bindMatrix"),fn.setOptional(G,V,"bindMatrixInverse");let Zn=V.skeleton;Zn&&(Ne.floatVertexTextures?(Zn.boneTexture===null&&Zn.computeBoneTexture(),fn.setValue(G,"boneTexture",Zn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(fn.setOptional(G,V,"batchingTexture"),fn.setValue(G,"batchingTexture",V._matricesTexture,T));let Ld=W.morphAttributes;if((Ld.position!==void 0||Ld.normal!==void 0||Ld.color!==void 0&&Ne.isWebGL2===!0)&&et.update(V,W,uo),(xa||Qe.receiveShadow!==V.receiveShadow)&&(Qe.receiveShadow=V.receiveShadow,fn.setValue(G,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fo.envMap.value=Fe,fo.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),xa&&(fn.setValue(G,"toneMappingExposure",_.toneMappingExposure),Qe.needsLights&&Rb(fo,Cd),me&&X.fog===!0&&ce.refreshFogUniforms(fo,me),ce.refreshMaterialUniforms(fo,X,Q,k,Me),kr.upload(G,$m(Qe),fo,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(kr.upload(G,$m(Qe),fo,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&fn.setValue(G,"center",V.center),fn.setValue(G,"modelViewMatrix",V.modelViewMatrix),fn.setValue(G,"normalMatrix",V.normalMatrix),fn.setValue(G,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Zn=X.uniformsGroups;for(let Pd=0,Lb=Zn.length;Pd<Lb;Pd++)if(Ne.isWebGL2){let Jm=Zn[Pd];ht.update(Jm,uo),ht.bind(Jm,uo)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return uo}function Rb(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Cb(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,O,W){te.get(R.texture).__webglTexture=O,te.get(R.depthTexture).__webglTexture=W;let X=te.get(R);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,O){let W=te.get(R);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,W=0){A=R,C=O,w=W;let X=!0,V=null,me=!1,be=!1;if(R){let Fe=te.get(R);Fe.__useDefaultFramebuffer!==void 0?(ve.bindFramebuffer(G.FRAMEBUFFER,null),X=!1):Fe.__webglFramebuffer===void 0?T.setupRenderTarget(R):Fe.__hasExternalTextures&&T.rebindTextures(R,te.get(R.texture).__webglTexture,te.get(R.depthTexture).__webglTexture);let Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(be=!0);let Ge=te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?V=Ge[O][W]:V=Ge[O],me=!0):Ne.isWebGL2&&R.samples>0&&T.useMultisampledRTT(R)===!1?V=te.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[W]:V=Ge,b.copy(R.viewport),U.copy(R.scissor),B=R.scissorTest}else b.copy(oe).multiplyScalar(Q).floor(),U.copy(se).multiplyScalar(Q).floor(),B=pe;if(ve.bindFramebuffer(G.FRAMEBUFFER,V)&&Ne.drawBuffers&&X&&ve.drawBuffers(R,V),ve.viewport(b),ve.scissor(U),ve.setScissorTest(B),me){let Fe=te.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,Fe.__webglTexture,W)}else if(be){let Fe=te.get(R.texture),Ke=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fe.__webglTexture,W||0,Ke)}L=-1},this.readRenderTargetPixels=function(R,O,W,X,V,me,be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be]),De){ve.bindFramebuffer(G.FRAMEBUFFER,De);try{let Fe=R.texture,Ke=Fe.format,Ge=Fe.type;if(Ke!==jt&&_e.convert(Ke)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xe=Ge===Ji&&(we.has("EXT_color_buffer_half_float")||Ne.isWebGL2&&we.has("EXT_color_buffer_float"));if(Ge!==kn&&_e.convert(Ge)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ge===bn&&(Ne.isWebGL2||we.has("OES_texture_float")||we.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-X&&W>=0&&W<=R.height-V&&G.readPixels(O,W,X,V,_e.convert(Ke),_e.convert(Ge),me)}finally{let Fe=A!==null?te.get(A).__webglFramebuffer:null;ve.bindFramebuffer(G.FRAMEBUFFER,Fe)}}},this.copyFramebufferToTexture=function(R,O,W=0){let X=Math.pow(2,-W),V=Math.floor(O.image.width*X),me=Math.floor(O.image.height*X);T.setTexture2D(O,0),G.copyTexSubImage2D(G.TEXTURE_2D,W,0,0,R.x,R.y,V,me),ve.unbindTexture()},this.copyTextureToTexture=function(R,O,W,X=0){let V=O.image.width,me=O.image.height,be=_e.convert(W.format),De=_e.convert(W.type);T.setTexture2D(W,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment),O.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,X,R.x,R.y,V,me,be,De,O.image.data):O.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,X,R.x,R.y,O.mipmaps[0].width,O.mipmaps[0].height,be,O.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,X,R.x,R.y,be,De,O.image),X===0&&W.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),ve.unbindTexture()},this.copyTextureToTexture3D=function(R,O,W,X,V=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let me=R.max.x-R.min.x+1,be=R.max.y-R.min.y+1,De=R.max.z-R.min.z+1,Fe=_e.convert(X.format),Ke=_e.convert(X.type),Ge;if(X.isData3DTexture)T.setTexture3D(X,0),Ge=G.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)T.setTexture2DArray(X,0),Ge=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let Xe=G.getParameter(G.UNPACK_ROW_LENGTH),Nt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),zn=G.getParameter(G.UNPACK_SKIP_PIXELS),tn=G.getParameter(G.UNPACK_SKIP_ROWS),Ki=G.getParameter(G.UNPACK_SKIP_IMAGES),Lt=W.isCompressedTexture?W.mipmaps[V]:W.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,R.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,R.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,R.min.z),W.isDataTexture||W.isData3DTexture?G.texSubImage3D(Ge,V,O.x,O.y,O.z,me,be,De,Fe,Ke,Lt.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Ge,V,O.x,O.y,O.z,me,be,De,Fe,Lt.data)):G.texSubImage3D(Ge,V,O.x,O.y,O.z,me,be,De,Fe,Ke,Lt),G.pixelStorei(G.UNPACK_ROW_LENGTH,Xe),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,zn),G.pixelStorei(G.UNPACK_SKIP_ROWS,tn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ki),V===0&&X.generateMipmaps&&G.generateMipmap(Ge),ve.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){C=0,w=0,A=null,ve.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Zo?"display-p3":"srgb",t.unpackColorSpace=$e.workingColorSpace===po?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===tt?yi:Kc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===yi?tt:gt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}};var Ia=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new K(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bo=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Yt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};var Tn=new S,Ps=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),o=dt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new Re(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zy=new S,Jy=new nt,Qy=new nt,WS=new S,eE=new Ee,Bl=new S,Xf=new Tt,tE=new Ee,qf=new ii,Da=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bd,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bl),this.boundingBox.expandByPoint(Bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bl),this.boundingSphere.expandByPoint(Bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xf.copy(this.boundingSphere),Xf.applyMatrix4(r),e.ray.intersectsSphere(Xf)!==!1&&(tE.copy(r).invert(),qf.copy(e.ray).applyMatrix4(tE),!(this.boundingBox!==null&&qf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Jy.fromBufferAttribute(r.attributes.skinIndex,e),Qy.fromBufferAttribute(r.attributes.skinWeight,e),Zy.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let s=Qy.getComponent(o);if(s!==0){let a=Jy.getComponent(o);eE.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(WS.copy(Zy).applyMatrix4(eE),s)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}};var To=class extends ke{constructor(){super(),this.isBone=!0,this.type="Bone"}};var Ol=class extends xt{constructor(e=null,t=1,n=1,r,o,s,a,c,l=Rt,u=Rt,d,f){super(null,s,a,c,l,u,r,o,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nE=new Ee,XS=new Ee,Ua=class i{constructor(e=[],t=[]){this.uuid=Yt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let o=0,s=e.length;o<s;o++){let a=e[o]?e[o].matrixWorld:XS;nE.multiplyMatrices(a,t[o]),nE.toArray(n,o*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ol(t,e,e,jt,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let o=e.bones[n],s=t[o];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),s=new To),this.bones.push(s),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,o=t.length;r<o;r++){let s=t[r];e.bones.push(s.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}};var ur=class extends Re{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Is=new Ee,iE=new Ee,Hl=[],rE=new ft,qS=new Ee,Na=new Ce,Fa=new Tt,So=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,qS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),rE.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(rE)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Is),Fa.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),e.ray.intersectsSphere(Fa)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Is),iE.multiplyMatrices(n,Is),Na.matrixWorld=iE,Na.raycast(e,Hl);for(let s=0,a=Hl.length;s<a;s++){let c=Hl[s];c.instanceId=o,c.object=this,t.push(c)}Hl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ti=class extends Bt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var oE=new S,sE=new S,aE=new Ee,jf=new ii,zl=new Tt,dr=class extends ke{constructor(e=new Ve,t=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,o=t.count;r<o;r++)oE.fromBufferAttribute(t,r-1),sE.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=oE.distanceTo(sE);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(r),zl.radius+=o,e.ray.intersectsSphere(zl)===!1)return;aE.copy(r).invert(),jf.copy(e.ray).applyMatrix4(aE);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new S,u=new S,d=new S,f=new S,h=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,s.start),y=Math.min(g.count,s.start+s.count);for(let _=m,M=y-1;_<M;_+=h){let C=g.getX(_),w=g.getX(_+1);if(l.fromBufferAttribute(p,C),u.fromBufferAttribute(p,w),jf.distanceSqToSegment(l,u,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(f);L<e.near||L>e.far||t.push({distance:L,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,s.start),y=Math.min(p.count,s.start+s.count);for(let _=m,M=y-1;_<M;_+=h){if(l.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),jf.distanceSqToSegment(l,u,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(f);w<e.near||w>e.far||t.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};var cE=new S,lE=new S,fr=class extends dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,o=t.count;r<o;r+=2)cE.fromBufferAttribute(t,r),lE.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+cE.distanceTo(lE);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ba=class extends dr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var hr=class extends Bt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var uE=new Ee,Yf=new ii,kl=new Tt,Gl=new S,Oi=class extends ke{constructor(e=new Ve,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),kl.radius+=o,e.ray.intersectsSphere(kl)===!1)return;uE.copy(r).invert(),Yf.copy(e.ray).applyMatrix4(uE);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let g=f,x=h;g<x;g++){let p=l.getX(g);Gl.fromBufferAttribute(d,p),dE(Gl,p,c,r,e,t,this)}}else{let f=Math.max(0,s.start),h=Math.min(d.count,s.start+s.count);for(let g=f,x=h;g<x;g++)Gl.fromBufferAttribute(d,g),dE(Gl,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function dE(i,e,t,n,r,o,s){let a=Yf.distanceSqToPoint(i);if(a<t){let c=new S;Yf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:s})}}var wo=class extends xt{constructor(e,t,n,r,o,s,a,c,l){super(e,t,n,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oa=class i extends Ve{constructor(e=1,t=1,n=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),o=Math.floor(o);let u=[],d=[],f=[],h=[],g=0,x=[],p=n/2,m=0;y(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(h,2));function y(){let M=new S,C=new S,w=0,A=(t-e)/n;for(let L=0;L<=o;L++){let E=[],b=L/o,U=b*(t-e)+e;for(let B=0;B<=r;B++){let ie=B/r,P=ie*c+a,z=Math.sin(P),k=Math.cos(P);C.x=U*z,C.y=-b*n+p,C.z=U*k,d.push(C.x,C.y,C.z),M.set(z,A,k).normalize(),f.push(M.x,M.y,M.z),h.push(ie,1-b),E.push(g++)}x.push(E)}for(let L=0;L<r;L++)for(let E=0;E<o;E++){let b=x[E][L],U=x[E+1][L],B=x[E+1][L+1],ie=x[E][L+1];u.push(b,U,ie),u.push(U,B,ie),w+=6}l.addGroup(m,w,0),m+=w}function _(M){let C=g,w=new xe,A=new S,L=0,E=M===!0?e:t,b=M===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,p*b,0),f.push(0,b,0),h.push(.5,.5),g++;let U=g;for(let B=0;B<=r;B++){let P=B/r*c+a,z=Math.cos(P),k=Math.sin(P);A.x=E*k,A.y=p*b,A.z=E*z,d.push(A.x,A.y,A.z),f.push(0,b,0),w.x=z*.5+.5,w.y=k*.5*b+.5,h.push(w.x,w.y),g++}for(let B=0;B<r;B++){let ie=C+B,P=U+B;M===!0?u.push(P,P+1,ie):u.push(P+1,P,ie),L+=3}l.addGroup(m,L,M===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vl=class i extends Ve{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let o=[],s=[];a(r),l(n),u(),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(o.slice(),3)),this.setAttribute("uv",new qe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new S,M=new S,C=new S;for(let w=0;w<t.length;w+=3)h(t[w+0],_),h(t[w+1],M),h(t[w+2],C),c(_,M,C,y)}function c(y,_,M,C){let w=C+1,A=[];for(let L=0;L<=w;L++){A[L]=[];let E=y.clone().lerp(M,L/w),b=_.clone().lerp(M,L/w),U=w-L;for(let B=0;B<=U;B++)B===0&&L===w?A[L][B]=E:A[L][B]=E.clone().lerp(b,B/U)}for(let L=0;L<w;L++)for(let E=0;E<2*(w-L)-1;E++){let b=Math.floor(E/2);E%2===0?(f(A[L][b+1]),f(A[L+1][b]),f(A[L][b])):(f(A[L][b+1]),f(A[L+1][b+1]),f(A[L+1][b]))}}function l(y){let _=new S;for(let M=0;M<o.length;M+=3)_.x=o[M+0],_.y=o[M+1],_.z=o[M+2],_.normalize().multiplyScalar(y),o[M+0]=_.x,o[M+1]=_.y,o[M+2]=_.z}function u(){let y=new S;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];let M=p(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;s.push(M,1-C)}g(),d()}function d(){for(let y=0;y<s.length;y+=6){let _=s[y+0],M=s[y+2],C=s[y+4],w=Math.max(_,M,C),A=Math.min(_,M,C);w>.9&&A<.1&&(_<.2&&(s[y+0]+=1),M<.2&&(s[y+2]+=1),C<.2&&(s[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function h(y,_){let M=y*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function g(){let y=new S,_=new S,M=new S,C=new S,w=new xe,A=new xe,L=new xe;for(let E=0,b=0;E<o.length;E+=9,b+=6){y.set(o[E+0],o[E+1],o[E+2]),_.set(o[E+3],o[E+4],o[E+5]),M.set(o[E+6],o[E+7],o[E+8]),w.set(s[b+0],s[b+1]),A.set(s[b+2],s[b+3]),L.set(s[b+4],s[b+5]),C.copy(y).add(_).add(M).divideScalar(3);let U=p(C);x(w,b+0,y,U),x(A,b+2,_,U),x(L,b+4,M,U)}}function x(y,_,M,C){C<0&&y.x===1&&(s[_]=y.x-1),M.x===0&&M.z===0&&(s[_]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Wl=new S,Xl=new S,$f=new S,ql=new ar,Ds=class extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),o=Math.cos(Ar*t),s=e.getIndex(),a=e.getAttribute("position"),c=s?s.count:a.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),f={},h=[];for(let g=0;g<c;g+=3){s?(l[0]=s.getX(g),l[1]=s.getX(g+1),l[2]=s.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:p,c:m}=ql;if(x.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),ql.getNormal($f),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let _=(y+1)%3,M=d[y],C=d[_],w=ql[u[y]],A=ql[u[_]],L=`${M}_${C}`,E=`${C}_${M}`;E in f&&f[E]?($f.dot(f[E].normal)<=o&&(h.push(w.x,w.y,w.z),h.push(A.x,A.y,A.z)),f[E]=null):L in f||(f[L]={index0:l[y],index1:l[_],normal:$f.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:p}=f[g];Wl.fromBufferAttribute(a,x),Xl.fromBufferAttribute(a,p),h.push(Wl.x,Wl.y,Wl.z),h.push(Xl.x,Xl.y,Xl.z)}this.setAttribute("position",new qe(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ha=class i extends Vl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var jl=class i extends Ve{constructor(e=.5,t=1,n=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],u=[],d=e,f=(t-e)/r,h=new S,g=new xe;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let m=o+p/n*s;h.x=d*Math.cos(m),h.y=d*Math.sin(m),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let x=0;x<r;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,_=y,M=y+n+1,C=y+n+2,w=y+1;a.push(_,M,w),a.push(M,C,w)}}this.setIndex(a),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var za=class i extends Ve{constructor(e=1,t=32,n=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(s+a,Math.PI),l=0,u=[],d=new S,f=new S,h=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],_=m/n,M=0;m===0&&s===0?M=.5/t:m===n&&c===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){let w=C/t;d.x=-e*Math.cos(r+w*o)*Math.sin(s+_*a),d.y=e*Math.cos(s+_*a),d.z=e*Math.sin(r+w*o)*Math.sin(s+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(w+M,1-_),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=u[m][y+1],M=u[m][y],C=u[m+1][y],w=u[m+1][y+1];(m!==0||s>0)&&h.push(_,M,w),(m!==n-1||c<Math.PI)&&h.push(M,C,w)}this.setIndex(h),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yl=class i extends Ve{constructor(e=1,t=.4,n=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:o},n=Math.floor(n),r=Math.floor(r);let s=[],a=[],c=[],l=[],u=new S,d=new S,f=new S;for(let h=0;h<=n;h++)for(let g=0;g<=r;g++){let x=g/r*o,p=h/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=r;g++){let x=(r+1)*h+g-1,p=(r+1)*(h-1)+g-1,m=(r+1)*(h-1)+g,y=(r+1)*h+g;s.push(x,p,y),s.push(p,m,y)}this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var an=class extends Bt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xn=class extends an{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ka(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fE(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hE(i){function e(r,o){return i[r]-i[o]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Kf(i,e,t){let n=i.length,r=new i.constructor(n);for(let o=0,s=0;s!==n;++o){let a=t[o]*e;for(let c=0;c!==e;++c)r[s++]=i[a+c]}return r}function Zf(i,e,t,n){let r=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[r++];if(o===void 0)return;let s=o[n];if(s!==void 0)if(Array.isArray(s))do s=o[n],s!==void 0&&(e.push(o.time),t.push.apply(t,s)),o=i[r++];while(o!==void 0);else if(s.toArray!==void 0)do s=o[n],s!==void 0&&(e.push(o.time),s.toArray(t,t.length)),o=i[r++];while(o!==void 0);else do s=o[n],s!==void 0&&(e.push(o.time),t.push(s)),o=i[r++];while(o!==void 0)}var qn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],o=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=o,o=t[--n-1],e>=o)break e}s=n,n=0;break t}break n}for(;n<s;){let a=n+s>>>1;e<t[a]?s=a:n=a+1}if(r=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r;for(let s=0;s!==r;++s)t[s]=n[o+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}};var $l=class extends qn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,n){let r=this.parameterPositions,o=e-2,s=e+1,a=r[o],c=r[s];if(a===void 0)switch(this.getSettings_().endingStart){case ff:o=e,a=2*t-n;break;case hf:o=r.length-2,a=t+r[o]-r[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ff:s=e,c=2*n-t;break;case hf:s=1,c=n+r[1]-r[0];break;default:s=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-h)*p+(1.5+h)*x+.5*g,M=h*p-h*x;for(let C=0;C!==a;++C)o[C]=m*s[u+C]+y*s[l+C]+_*s[c+C]+M*s[d+C];return o}};var Kl=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)o[f]=s[l+f]*d+s[c+f]*u;return o}};var Zl=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}};var Zt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qi:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Yc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,o=0,s=r-1;for(;o!==r&&n[o]<e;)++o;for(;s!==-1&&n[s]>t;)--s;if(++s,o!==0||s!==r){o>=s&&(s=Math.max(s,1),o=s-1);let a=this.getValueSize();this.times=n.slice(o,s),this.values=this.values.slice(o*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,s),e=!1;break}s=c}if(r!==void 0&&fE(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Yc,o=e.length-1,s=1;for(let a=1;a<o;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,f=d-n,h=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[h+g]){c=!0;break}}}if(c){if(a!==s){e[s]=e[a];let d=a*n,f=s*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++s}}if(o>0){e[s]=e[o];for(let a=o*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[a+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=er;var pr=class extends Zt{};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Qi;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Zt{};Ga.prototype.ValueTypeName="color";var Si=class extends Zt{};Si.prototype.ValueTypeName="number";var Jl=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)on.slerpFlat(o,0,s,l-a,s,l,c);return o}};var ai=class extends Zt{InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.DefaultInterpolation=er;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Zt{};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Qi;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Zt{};wi.prototype.ValueTypeName="vector";var Va=class{constructor(e,t=-1,n,r=Og){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Yt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,a=n.length;s!==a;++s)t.push(YS(n[s]).scale(r));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,s=n.length;o!==s;++o)t.push(Zt.toJSON(n[o]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let o=t.length,s=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);let u=hE(c);c=Kf(c,1,u),l=Kf(l,1,u),!r&&c[0]===0&&(c.push(o),l.push(l[0])),s.push(new Si(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(o);if(u&&u.length>1){let d=u[1],f=r[d];f||(r[d]=f=[]),f.push(l)}}let s=[];for(let a in r)s.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,f,h,g,x){if(h.length!==0){let p=[],m=[];Zf(h,p,m,g),p.length!==0&&x.push(new d(f,p,m))}},r=[],o=e.name||"default",s=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let f=l[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let h={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)h[f[g].morphTargets[x]]=-1;for(let x in h){let p=[],m=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}r.push(new Si(".morphTargetInfluence["+x+"]",p,m))}c=h.length*s}else{let h=".bones["+t[d].name+"]";n(wi,h+".position",f,"pos",r),n(ai,h+".quaternion",f,"rot",r),n(wi,h+".scale",f,"scl",r)}}return r.length===0?null:new this(o,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function jS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return Ga;case"quaternion":return ai;case"bool":case"boolean":return pr;case"string":return mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function YS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jS(i.type);if(i.times===void 0){let t=[],n=[];Zf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};var Us=class{constructor(e,t,n){let r=this,o=!1,s=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,o===!1&&r.onStart!==void 0&&r.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,a),s===a&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},Jf=new Us;var xn=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,o){n.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr={},Qf=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends xn{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=Ai.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(gr[e]!==void 0){gr[e].push({onLoad:t,onProgress:n,onError:r});return}gr[e]=[],gr[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=gr[e],d=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),h=f?parseInt(f):0,g=h!==0,x=0,p=new ReadableStream({start(m){y();function y(){d.read().then(({done:_,value:M})=>{if(_)m.close();else{x+=M.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:h});for(let w=0,A=u.length;w<A;w++){let L=u[w];L.onProgress&&L.onProgress(C)}m.enqueue(M),y()}})}}});return new Response(p)}else throw new Qf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(f);return l.arrayBuffer().then(g=>h.decode(g))}}}).then(l=>{Ai.add(e,l);let u=gr[e];delete gr[e];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onLoad&&h.onLoad(l)}}).catch(l=>{let u=gr[e];if(u===void 0)throw this.manager.itemError(e),l;delete gr[e];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onError&&h.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ql=class extends xn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=Ai.get(e);if(s!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0),s;let a=Rr("img");function c(){u(),Ai.add(e,this),t&&t(this),o.manager.itemEnd(e)}function l(d){u(),r&&r(d),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var Wa=class extends xn{constructor(e){super(e)}load(e,t,n,r){let o=new xt,s=new Ql(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,r),o}};var Hi=class extends ke{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new K(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var eh=new Ee,mE=new S,gE=new S,Gr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mE.setFromMatrixPosition(e.matrixWorld),t.position.copy(mE),gE.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gE),t.updateMatrixWorld(),eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var eu=class extends Gr{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||r!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=r,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}};var _r=class extends Hi{constructor(e,t,n=0,r=Math.PI/3,o=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=n,this.angle=r,this.penumbra=o,this.decay=s,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xE=new Ee,Xa=new S,th=new S,tu=class extends Gr{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Xa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xa),th.copy(n.position),th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(th),n.updateMatrixWorld(),r.makeTranslation(-Xa.x,-Xa.y,-Xa.z),xE.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xE)}};var ci=class extends Hi{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var nu=class extends Gr{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Ri=class extends Hi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qa=class extends Hi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var yr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ja=class extends xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=Ai.get(e);if(s!==void 0){if(o.manager.itemStart(e),s.then){s.then(l=>{t&&t(l),o.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0),s}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(e,l),t&&t(l),o.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Ai.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});Ai.add(e,c),o.manager.itemStart(e)}};var Ya=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_E(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=_E();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function _E(){return(typeof performance>"u"?Date:performance).now()}var ih="\\[\\]\\.:\\/",$S=new RegExp("["+ih+"]","g"),rh="[^"+ih+"]",KS="[^"+ih.replace("\\.","")+"]",ZS=/((?:WC+[\/:])*)/.source.replace("WC",rh),JS=/(WCOD+)?/.source.replace("WCOD",KS),QS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),ew=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),tw=new RegExp("^"+ZS+JS+QS+ew+"$"),nw=["material","materials","bones","map"],nh=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($S,"")}static parseTrackName(e){let t=tw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);nw.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let s=0;s<o.length;s++){let a=o[s];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=nh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $a=class{constructor(e,t,n=0,r=1/0){this.ray=new ii(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(yE),n}intersectObjects(e,t=!0,n=[]){for(let r=0,o=e.length;r<o;r++)oh(e[r],this,n,t);return n.sort(yE),n}};function yE(i,e){return i.distance-e.distance}function oh(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let o=0,s=r.length;o<s;o++)oh(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function vE(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),o={},s={},a=i[0].morphTargetsRelative,c=new Ve,l=0;for(let u=0;u<i.length;++u){let d=i[u],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0,d=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(d)}for(let u in o){let d=EE(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in s){let d=s[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let x=0;x<s[u].length;++x)h.push(s[u][x][f]);let g=EE(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function EE(i){let e,t,n,r=-1,o=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.array.length}let s=new e(o),a=0;for(let l=0;l<i.length;++l)s.set(i[l].array,a),a+=i[l].array.length;let c=new Re(s,t,n);return r!==void 0&&(c.gpuType=r),c}function ah(i,e){if(e===Hg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ta||e===$c){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)s.push(c);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Ta)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=i.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Fs=class extends xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Ah(t)})}load(e,t,n,r){let o=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=yr.extractUrlBase(e);s=yr.resolveURL(l,this.path)}else s=yr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),o.manager.itemError(e),o.manager.itemEnd(e)},c=new xr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{o.parse(l,s,function(u){t(u),o.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let o,s={},a={},c=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wE){try{s[it.KHR_BINARY_GLTF]=new Rh(e)}catch(d){r&&r(d);return}o=JSON.parse(s[it.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Nh(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,s[d.name]=!0}if(o.extensionsUsed)for(let u=0;u<o.extensionsUsed.length;++u){let d=o.extensionsUsed[u],f=o.extensionsRequired||[];switch(d){case it.KHR_MATERIALS_UNLIT:s[d]=new fh;break;case it.KHR_DRACO_MESH_COMPRESSION:s[d]=new Ch(o,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:s[d]=new Lh;break;case it.KHR_MESH_QUANTIZATION:s[d]=new Ph;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(s),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,o){n.parse(e,t,r,o)})}};function iw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dh=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let o=t.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],l,u=new K(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],gt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ri(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ci(u),l.distance=d;break;case"spot":l=new _r(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Wr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},fh=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let s=o.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],gt),e.opacity=s[3]}o.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",o.baseColorTexture,tt))}return Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},ph=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let a=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(a,a)}return Promise.all(o)}},mh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(o)}},gh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=r.extensions[this.name];if(s.sheenColorFactor!==void 0){let a=s.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,tt)),s.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(o)}},xh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(o)}},_h=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let a=s.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(a[0],a[1],a[2],gt),Promise.all(o)}},yh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let a=s.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(a[0],a[1],a[2],gt),s.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,tt)),Promise.all(o)}},vh=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(o)}},Mh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(o)}},bh=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let o=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,s)}},Th=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,o=r.textures[e];if(!o.extensions||!o.extensions[t])return null;let s=o.extensions[t],a=r.images[s.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Sh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,o=r.textures[e];if(!o.extensions||!o.extensions[t])return null;let s=o.extensions[t],a=r.images[s.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wh=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,d=r.byteStride,f=new Uint8Array(a,c,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,d,f,r.mode,r.filter).then(function(h){return h.buffer}):s.ready.then(function(){let h=new ArrayBuffer(u*d);return s.decodeGltfBuffer(new Uint8Array(h),u,d,f,r.mode,r.filter),h})})}else return null}},Ah=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==li.TRIANGLES&&l.mode!==li.TRIANGLE_STRIP&&l.mode!==li.TRIANGLE_FAN&&l.mode!==void 0)return null;let s=n.extensions[this.name].attributes,a=[],c={};for(let l in s)a.push(this.parser.getDependency("accessor",s[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,h=[];for(let g of d){let x=new Ee,p=new S,m=new on,y=new S(1,1,1),_=new So(g.geometry,g.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&y.fromBufferAttribute(c.SCALE,M),_.setMatrixAt(M,x.compose(p,m,y));for(let M in c)if(M==="_COLOR_0"){let C=c[M];_.instanceColor=new ur(C.array,C.itemSize,C.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);ke.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),h.push(_)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},wE="glTF",Ka=12,ME={JSON:1313821514,BIN:5130562},Rh=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wE)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ka,o=new DataView(e,Ka),s=0;for(;s<r;){let a=o.getUint32(s,!0);s+=4;let c=o.getUint32(s,!0);if(s+=4,c===ME.JSON){let l=new Uint8Array(e,Ka+s,a);this.content=n.decode(l)}else if(c===ME.BIN){let l=Ka+s;this.body=e.slice(l,l+a)}s+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,o=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,a={},c={},l={};for(let u in s){let d=Dh[u]||u.toLowerCase();a[d]=s[u]}for(let u in e.attributes){let d=Dh[u]||u.toLowerCase();if(s[u]!==void 0){let f=n.accessors[e.attributes[u]],h=Ns[f.componentType];l[d]=h.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",o).then(function(u){return new Promise(function(d,f){r.decodeDracoFile(u,function(h){for(let g in h.attributes){let x=h.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}d(h)},a,l,gt,f)})})}},Lh=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ph=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},iu=class extends qn{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[o+s];return t}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,d=(n-t)/u,f=d*d,h=f*d,g=e*l,x=g-l,p=-2*h+3*f,m=h-f,y=1-p,_=m-f+d;for(let M=0;M!==a;M++){let C=s[x+M+a],w=s[x+M+c]*u,A=s[g+M+a],L=s[g+M]*u;o[M]=y*C+_*w+p*A+m*L}return o}},rw=new on,Ih=class extends iu{interpolate_(e,t,n,r){let o=super.interpolate_(e,t,n,r);return rw.fromArray(o).normalize().toArray(o),o}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bE={9728:Rt,9729:Vt,9984:ba,9985:Nc,9986:$o,9987:ei},TE={33071:qt,33648:ho,10497:xi},ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ow={CUBICSPLINE:void 0,LINEAR:er,STEP:Qi},lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new an({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:nn})),i.DefaultMaterial}function Ao(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aw(i,e,t){let n=!1,r=!1,o=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(o=!0),n&&r&&o)break}if(!n&&!r&&!o)return Promise.resolve(i);let s=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;s.push(f)}if(r){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(f)}if(o){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),o&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function cw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lw(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+uh(t.attributes):e=i.indices+":"+uh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+uh(i.targets[n]);return e}function uh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var dw=new Ee,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,o=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,o=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&o<98?this.textureLoader=new Wa(this.options.manager):this.textureLoader=new ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let a={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return Ao(o,a,r),Wr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,o=t.length;r<o;r++){let s=t[r].joints;for(let a=0,c=s.length;a<c;a++)e[s[a]].isBone=!0}for(let r=0,o=e.length;r<o;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),o=(s,a)=>{let c=this.associations.get(s);c!=null&&this.associations.set(a,c);for(let[l,u]of s.children.entries())o(u,a.children[l])};return o(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let o=e(t[r]);o&&n.push(o)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(o,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(o,s){n.load(yr.resolveURL(t.uri,r.path),o,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=ch[r.type],a=Ns[r.componentType],c=r.normalized===!0,l=new a(r.count*s);return Promise.resolve(new Re(l,s,c))}let o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(s){let a=s[0],c=ch[r.type],l=Ns[r.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=r.byteOffset||0,h=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(h&&h!==d){let m=Math.floor(f/h),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(y);_||(x=new l(a,m*h,r.count*h/u),_=new Ls(x,h/u),t.cache.add(y,_)),p=new Ps(_,c,f%h/u,g)}else a===null?x=new l(r.count*c):x=new l(a,f,r.count*c),p=new Re(x,c,g);if(r.sparse!==void 0){let m=ch.SCALAR,y=Ns[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,M=r.sparse.values.byteOffset||0,C=new y(s[1],_,r.sparse.count*m),w=new l(s[2],M,r.sparse.count*c);a!==null&&(p=new Re(p.array.slice(),p.itemSize,p.normalized));for(let A=0,L=C.length;A<L;A++){let E=C[A];if(p.setX(E,w[A*c]),c>=2&&p.setY(E,w[A*c+1]),c>=3&&p.setZ(E,w[A*c+2]),c>=4&&p.setW(E,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,o=t.textures[e].source,s=t.images[o],a=this.textureLoader;if(s.uri){let c=n.manager.getHandler(s.uri);c!==null&&(a=c)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){let r=this,o=this.json,s=o.textures[e],a=o.images[t],c=(a.uri||a.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(o.samplers||{})[s.sampler]||{};return u.magFilter=bE[f.magFilter]||Vt,u.minFilter=bE[f.minFilter]||ei,u.wrapS=TE[f.wrapS]||xi,u.wrapT=TE[f.wrapT]||xi,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let s=r.images[e],a=self.URL||self.webkitURL,c=s.uri||"",l=!1;if(s.bufferView!==void 0)c=n.getDependency("bufferView",s.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:s.mimeType});return c=a.createObjectURL(f),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(f,h){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let p=new xt(x);p.needsUpdate=!0,f(p)}),t.load(yr.resolveURL(d,o.path),g,void 0,h)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),d.userData.mimeType=s.mimeType||uw(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let o=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),o.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=o.associations.get(s);s=o.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(s,a),o.associations.set(s,c)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new hr,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ti,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||o||s){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),s&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),o&&(c.vertexColors=!0),s&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return an}loadMaterial(e){let t=this,n=this.json,r=this.extensions,o=n.materials[e],s,a={},c=o.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let d=r[it.KHR_MATERIALS_UNLIT];s=d.getMaterialType(),l.push(d.extendParams(a,o,t))}else{let d=o.pbrMetallicRoughness||{};if(a.color=new K(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gt),a.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,tt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),s=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=Ft);let u=o.alphaMode||lh.OPAQUE;if(u===lh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===lh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&s!==Ot&&(l.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new xe(1,1),o.normalTexture.scale!==void 0)){let d=o.normalTexture.scale;a.normalScale.set(d,d)}if(o.occlusionTexture!==void 0&&s!==Ot&&(l.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&s!==Ot){let d=o.emissiveFactor;a.emissive=new K().setRGB(d[0],d[1],d[2],gt)}return o.emissiveTexture!==void 0&&s!==Ot&&l.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,tt)),Promise.all(l).then(function(){let d=new s(a);return o.name&&(d.name=o.name),Wr(d,o),t.associations.set(d,{materials:e}),o.extensions&&Ao(r,d,o),d})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function o(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return SE(c,a,t)})}let s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=lw(l),d=r[u];if(d)s.push(d.promise);else{let f;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=o(l):f=SE(new Ve,l,t),r[u]={primitive:l,promise:f},s.push(f)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,o=n.meshes[e],s=o.primitives,a=[];for(let c=0,l=s.length;c<l;c++){let u=s[c].material===void 0?sw(this.cache):this.getDependency("material",s[c].material);a.push(u)}return a.push(t.loadGeometries(s)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let h=0,g=u.length;h<g;h++){let x=u[h],p=s[h],m,y=l[h];if(p.mode===li.TRIANGLES||p.mode===li.TRIANGLE_STRIP||p.mode===li.TRIANGLE_FAN||p.mode===void 0)m=o.isSkinnedMesh===!0?new Da(x,y):new Ce(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===li.TRIANGLE_STRIP?m.geometry=ah(m.geometry,$c):p.mode===li.TRIANGLE_FAN&&(m.geometry=ah(m.geometry,Ta));else if(p.mode===li.LINES)m=new fr(x,y);else if(p.mode===li.LINE_STRIP)m=new dr(x,y);else if(p.mode===li.LINE_LOOP)m=new Ba(x,y);else if(p.mode===li.POINTS)m=new Oi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&cw(m,o),m.name=t.createUniqueName(o.name||"mesh_"+e),Wr(m,o),p.extensions&&Ao(r,m,p),t.assignFinalMaterial(m),d.push(m)}for(let h=0,g=d.length;h<g;h++)t.associations.set(d[h],{meshes:e,primitives:h});if(d.length===1)return o.extensions&&Ao(r,d[0],o),d[0];let f=new St;o.extensions&&Ao(r,f,o),t.associations.set(f,{meshes:e});for(let h=0,g=d.length;h<g;h++)f.add(d[h]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(F.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new lr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,o=t.joints.length;r<o;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let o=r.pop(),s=r,a=[],c=[];for(let l=0,u=s.length;l<u;l++){let d=s[l];if(d){a.push(d);let f=new Ee;o!==null&&f.fromArray(o.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ua(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],o=r.name?r.name:"animation_"+e,s=[],a=[],c=[],l=[],u=[];for(let d=0,f=r.channels.length;d<f;d++){let h=r.channels[d],g=r.samplers[h.sampler],x=h.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(s.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(x))}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],h=d[1],g=d[2],x=d[3],p=d[4],m=[];for(let y=0,_=f.length;y<_;y++){let M=f[y],C=h[y],w=g[y],A=x[y],L=p[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let E=n._createAnimationTracks(M,C,w,A,L);if(E)for(let b=0;b<E.length;b++)m.push(E[b])}return new Va(o,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(o){let s=n._getNodeRef(n.meshCache,r.mesh,o);return r.weights!==void 0&&s.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],o=n._loadNodeShallow(e),s=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)s.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([o,Promise.all(s),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(f,dw)});for(let h=0,g=d.length;h<g;h++)u.add(d[h]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],s=o.name?r.createUniqueName(o.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),o.camera!==void 0&&a.push(r.getDependency("camera",o.camera).then(function(l){return r._getNodeRef(r.cameraCache,o.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(o.isBone===!0?u=new To:l.length>1?u=new St:l.length===1?u=l[0]:u=new ke,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(o.name&&(u.userData.name=o.name,u.name=s),Wr(u,o),o.extensions&&Ao(n,u,o),o.matrix!==void 0){let d=new Ee;d.fromArray(o.matrix),u.applyMatrix4(d)}else o.translation!==void 0&&u.position.fromArray(o.translation),o.rotation!==void 0&&u.quaternion.fromArray(o.rotation),o.scale!==void 0&&u.scale.fromArray(o.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,o=new St;n.name&&(o.name=r.createUniqueName(n.name)),Wr(o,n),n.extensions&&Ao(t,o,n);let s=n.nodes||[],a=[];for(let c=0,l=s.length;c<l;c++)a.push(r.getDependency("node",s[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)o.add(c[u]);let l=u=>{let d=new Map;for(let[f,h]of r.associations)(f instanceof Bt||f instanceof xt)&&d.set(f,h);return u.traverse(f=>{let h=r.associations.get(f);h!=null&&d.set(f,h)}),d};return r.associations=l(o),o})}_createAnimationTracks(e,t,n,r,o){let s=[],a=e.name?e.name:e.uuid,c=[];Vr[o.path]===Vr.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Vr[o.path]){case Vr.weights:l=Si;break;case Vr.rotation:l=ai;break;case Vr.position:case Vr.scale:l=wi;break;default:n.itemSize===1?l=Si:l=wi;break}let u=r.interpolation!==void 0?ow[r.interpolation]:er,d=this._getArrayFromAccessor(n);for(let f=0,h=c.length;f<h;f++){let g=new l(c[f]+"."+Vr[o.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),s.push(g)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uh(t.constructor),r=new Float32Array(t.length);for(let o=0,s=t.length;o<s;o++)r[o]=t[o]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof ai?Ih:iu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fw(i,e,t){let n=e.attributes,r=new ft;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new S(c[0],c[1],c[2]),new S(l[0],l[1],l[2])),a.normalized){let u=Uh(Ns[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new S,c=new S;for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],h=f.min,g=f.max;if(h!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(g[2]))),f.normalized){let x=Uh(Ns[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let s=new Tt;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function SE(i,e,t){let n=e.attributes,r=[];function o(s,a){return t.getDependency("accessor",s).then(function(c){i.setAttribute(a,c)})}for(let s in n){let a=Dh[s]||s.toLowerCase();a in i.attributes||r.push(o(n[s],a))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(s)}return $e.workingColorSpace!==gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Wr(i,e),fw(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?aw(i,e.targets,t):i})}var Fh=new WeakMap,Bs=class extends xn{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let o=new xr(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,s=>{this.parse(s,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,tt).catch(n)}decodeDracoFile(e,t,n,r,o=gt,s=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:o};return this.decodeGeometry(e,a).then(t).catch(s)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Fh.has(e)){let c=Fh.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,o=this.workerNextTaskID++,s=e.byteLength,a=this._getWorker(o,s).then(c=>(r=c,new Promise((l,u)=>{r._callbacks[o]={resolve:l,reject:u},r.postMessage({type:"decode",id:o,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{r&&o&&this._releaseTask(r,o)}),Fh.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new Ve;e.index&&t.setIndex(new Re(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let r=e.attributes[n],o=r.name,s=r.array,a=r.itemSize,c=new Re(s,a);o==="color"&&(this._assignVertexColorSpace(c,r.vertexColorSpace),c.normalized=!(s instanceof Float32Array)),t.setAttribute(o,c)}return t}_assignVertexColorSpace(e,t){if(t!==tt)return;let n=new K;for(let r=0,o=e.count;r<o;r++)n.fromBufferAttribute(e,r).convertSRGBToLinear(),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new xr(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,o)=>{n.load(e,r,void 0,o)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let r=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let o=hw.toString(),s=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([s]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(o){let s=o.data;switch(s.type){case"decode":r._callbacks[s.id].resolve(s);break;case"error":r._callbacks[s.id].reject(s);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+s.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,o){return r._taskLoad>o._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function hw(){let i,e;onmessage=function(s){let a=s.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(d){u({draco:d})},DracoDecoderModule(i)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(u=>{let d=u.draco,f=new d.Decoder;try{let h=t(d,f,new Int8Array(c),l),g=h.attributes.map(x=>x.array.buffer);h.index&&g.push(h.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:h},g)}catch(h){console.error(h),self.postMessage({type:"error",id:a.id,error:h.message})}finally{d.destroy(f)}});break}};function t(s,a,c,l){let u=l.attributeIDs,d=l.attributeTypes,f,h,g=a.GetEncodedGeometryType(c);if(g===s.TRIANGULAR_MESH)f=new s.Mesh,h=a.DecodeArrayToMesh(c,c.byteLength,f);else if(g===s.POINT_CLOUD)f=new s.PointCloud,h=a.DecodeArrayToPointCloud(c,c.byteLength,f);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!h.ok()||f.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+h.error_msg());let x={index:null,attributes:[]};for(let p in u){let m=self[d[p]],y,_;if(l.useUniqueIDs)_=u[p],y=a.GetAttributeByUniqueId(f,_);else{if(_=a.GetAttributeId(f,s[u[p]]),_===-1)continue;y=a.GetAttribute(f,_)}let M=r(s,a,f,p,m,y);p==="color"&&(M.vertexColorSpace=l.vertexColorSpace),x.attributes.push(M)}return g===s.TRIANGULAR_MESH&&(x.index=n(s,a,f)),s.destroy(f),x}function n(s,a,c){let u=c.num_faces()*3,d=u*4,f=s._malloc(d);a.GetTrianglesUInt32Array(c,d,f);let h=new Uint32Array(s.HEAPF32.buffer,f,u).slice();return s._free(f),{array:h,itemSize:1}}function r(s,a,c,l,u,d){let f=d.num_components(),g=c.num_points()*f,x=g*u.BYTES_PER_ELEMENT,p=o(s,u),m=s._malloc(x);a.GetAttributeDataArrayForAllPoints(c,d,p,x,m);let y=new u(s.HEAPF32.buffer,m,g).slice();return s._free(m),{name:l,array:y,itemSize:f}}function o(s,a){switch(a){case Float32Array:return s.DT_FLOAT32;case Int8Array:return s.DT_INT8;case Int16Array:return s.DT_INT16;case Int32Array:return s.DT_INT32;case Uint8Array:return s.DT_UINT8;case Uint16Array:return s.DT_UINT16;case Uint32Array:return s.DT_UINT32}}}var ru=class extends bo{constructor(e=null){super();let t=new oi;t.deleteAttribute("uv");let n=new an({side:At}),r=new an,o=5;e!==null&&e._useLegacyLights===!1&&(o=900);let s=new ci(16777215,o,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Ce(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Ce(t,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Ce(t,r);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let u=new Ce(t,r);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let d=new Ce(t,r);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let f=new Ce(t,r);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let h=new Ce(t,r);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let g=new Ce(t,Os(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Ce(t,Os(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new Ce(t,Os(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Ce(t,Os(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let y=new Ce(t,Os(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new Ce(t,Os(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Os(i){let e=new Ot;return e.color.setScalar(i),e}var Xr=(i,e)=>{let t=parseFloat(new URLSearchParams(location.search).get(i));return Number.isFinite(t)?t:e},zi={safeTopRatio:Xr("coinTop",.13),gapRatio:Xr("coinGap",.045),fillRatio:Xr("coinFill",.78),bandAnchor:Xr("coinAnchor",.47),coinWidthRatio:Xr("coinWide",.32),maxSizeRatio:Xr("coinSize",.335),minSizeRatio:Xr("coinMin",.165),centerYRatio:Xr("coinY",.31)},ou=-2,su=ou-4.3,Y={camera:{fov:38,x:0,y:.6,z:5.8},lights:{ambient:{color:16774367,intensity:.25},key:{color:16771248,intensity:2.2,x:3.5,y:4.5,z:4.5},fill:{color:11059432,intensity:.5,x:-4,y:1.5,z:3},rim:{color:16766826,intensity:1.5,x:-2.5,y:3.5,z:-4},front:{color:16773576,intensity:1,x:0,y:.8,z:5.5}},exposure:1.08,coin:{scale:2.15,swaySpeedY:.45,tiltBase:-.05,tiltOscillation:.025,tiltSpeed:.5,floatAmount:.04,floatSpeed:.7,baseY:1.05,color:"#ffd76a",metalness:1,roughness:.22,envMapIntensity:1.05,emissive:"#3d2508",emissiveIntensity:.05},door:{widthVsCoin:2.75,groundY:.15,baseX:0,baseZ:0,heroBaseZ:-.85,doorDepthSquash:.55,maxDepthWorld:3,shadowWidthMul:1.3,shadowDepthMul:2.2,color:"#ffd76a",metalness:1,roughness:.22,envMapIntensity:1.3,emissive:"#3d2508",emissiveIntensity:.05,leaf:{hero:{metalness:.12,roughness:.92,envMapIntensity:.12},meet:{metalness:.88,roughness:.5,envMapIntensity:.54},cross:{metalness:.95,roughness:.38,envMapIntensity:.72},meetOrn:{metalness:.95,roughness:.28,envMapIntensity:.88},crossOrn:{metalness:1,roughness:.23,envMapIntensity:1.05},meetDark:{metalness:.55,roughness:.72,envMapIntensity:.18},crossDark:{metalness:.65,roughness:.64,envMapIntensity:.24}},frameAnim:{hero:{metalness:.06,roughness:.9,envMapIntensity:.24,bumpScale:.045},meet:{metalness:.04,roughness:.88,envMapIntensity:.22,bumpScale:.03}},spots:{key:{color:16769973,intensity:120,angle:.45,penumbra:.5,decay:1.2,distance:0,x:1.2,y:5.5,z:2.5,tx:0,ty:.2,tz:0},rim:{color:9484799,intensity:45,angle:.6,penumbra:.7,decay:1.2,distance:0,x:-4.5,y:4,z:-4.5,tx:0,ty:-.2,tz:0},under:{color:16759424,intensity:12,angle:.9,penumbra:.8,decay:1.6,distance:0,x:0,y:-2,z:2.2,tx:0,ty:-.3,tz:0}},fog:725021,fogDensity:.08,transition:"doorway",roomCamZ:ou,roomCamY:.62,roomLook:{x:0,y:.55,z:ou-1.5},roomLight:{color:16760435,intensity:11,x:0,y:.9,z:ou+.05},veilFog:.06,exitFog:.16,exitFogSink:.14,fovKick:4,roomSwarm:{x:0,y:.55,leadOut:1.2,transitLead:2.8,lead:2,scale:.35},funnel:{z:-.89,cx:0,cy:1.3,halfW:.42,halfH:.85,depth:1.5,squeeze:.78,zSqueeze:.68},aimDoorT:[0,.45],aimRoomT:[.55,.95],leafFadeT:[.84,.94]},doorText:{bottomOffset:"9vh",horizontalOffset:"0px",maxWidth:"min(47rem, 90vw)",titleSize:"var(--fs-kicker)",textSize:"var(--fs-display)",gap:"1.4rem"},interaction:{hoverRadius:.075,hoverDelayMs:90,touchRadiusMul:2.2},room:{figure:{x:0,z:su},orbit:{count:12,trail:58,trailStep:.085,headSize:.15,tailSize:.08,minRadius:.46,maxRadius:.95,minY:.44,maxY:1.12,tilt:34,speed:.24,precession:.028,opacity:.82,neutralDim:.78},swarm:{ambientFloor:.62,stageFloor:.62,stageFalloff:.38,figureFloor:.6,chroma:1.16,nearFade:[.35,1.2]},accentIntensity:26,fillIntensity:10}};Y.door.widthVsCoin=4.2,Y.door.fogDensity=.026,Y.door.doorDepthSquash=.72,Y.door.maxDepthWorld=4.8,Y.camera.fov=32,Y.camera.y=1.55,Y.camera.z=7.7,Y.door.approachCamY=.62,Y.door.approachCamZ=5.6,Y.exposure=.94,Y.door.spots.key={color:16769973,intensity:15,angle:.72,penumbra:.62,decay:1.35,distance:0,x:-3.8,y:3.5,z:4.4,tx:0,ty:.2,tz:0},Y.door.spots.rim={color:10465995,intensity:6.5,angle:.8,penumbra:.75,decay:1.35,distance:0,x:3.5,y:1.6,z:2,tx:0,ty:.1,tz:-.35},Y.door.spots.under={color:16761455,intensity:4.4,angle:.7,penumbra:.85,decay:1.6,distance:0,x:0,y:.5,z:2.9,tx:0,ty:.25,tz:0};Hs();var Xh=[{id:"soporte",label:"Pedestal",subtitle:"Base de la pieza central",glb:"figures/soporte_v2.glb",available:!0,x:0,y:0,z:su,scale:.7,stretchY:1.6,color:10135229,finish:{byMaterial:{PiedraOscura:{metalness:.05,roughness:.7,color:4344931},Oro:{metalness:.9,roughness:.24,color:16766826}}}},{id:"balanza",label:"Balanza",subtitle:"Equilibrio hawkish / dovish",glb:"figures/balanza_v2.glb",available:!0,x:0,y:0,z:su,standsOn:"soporte",centerOn:"base",scale:1,color:16766826,finish:{byMaterial:{Piedra:{metalness:0,roughness:.82,color:13089188},Oro:{metalness:.9,roughness:.24,color:16766826}}}},{id:"inflacion",label:"Vela de precios",subtitle:"Presi\xF3n inflacionaria",glb:"figures/inflacion.glb",available:!1,x:-4.8,y:0,z:-3.2,scale:1,color:16747100},{id:"brote",label:"Brote",subtitle:"Crecimiento y holgura",glb:"figures/brote.glb",available:!1,x:4.8,y:0,z:-3.2,scale:1,color:9090296},{id:"acta",label:"Acta",subtitle:"Fuente trazable",glb:"figures/acta.glb",available:!1,x:0,y:0,z:-6.4,scale:.9,color:13620964},{id:"corpus",label:"Corpus",subtitle:"132 reuniones de referencia",glb:"figures/corpus.glb",available:!1,x:-4.6,y:0,z:-5.6,scale:.8,color:13620964},{id:"campana",label:"Campana",subtitle:"Inicio y cierre de sesi\xF3n",glb:"figures/campana.glb",available:!1,x:4.6,y:0,z:-5.6,scale:.8,color:16766826}];function BE(i,{onReady:e=null,debug:t=!1,dracoLoader:n=null}={}){let r=new Map,o=new St;o.name="dioramas",i.add(o);let s=n||(()=>{let p=new Bs;return p.setDecoderPath("js/vendor/draco/"),p})(),a=new Fs;a.setDRACOLoader(s);let c=new an({color:9081766,metalness:.55,roughness:.35,transparent:!0,opacity:.6}),l=new Ot({color:16766826,wireframe:!0,transparent:!0,opacity:.22}),u=new Ot({color:16766826,transparent:!0,opacity:.08,side:Ft});function d(p,m=.06){p.updateMatrixWorld(!0);let y=new ft().setFromObject(p),_=y.min.y+(y.max.y-y.min.y)*m,M=[],C=[],w=new S;if(p.traverse(L=>{let E=L.isMesh?L.geometry?.attributes?.position:null;if(E)for(let b=0;b<E.count;b++)w.fromBufferAttribute(E,b).applyMatrix4(L.matrixWorld),w.y<=_&&(M.push(w.x),C.push(w.z))}),M.length<8)return null;let A=L=>{L.sort((U,B)=>U-B);let E=L[Math.floor(L.length*.05)],b=L[Math.min(L.length-1,Math.floor(L.length*.95))];return(E+b)/2};return{x:A(M),z:A(C)}}function f(p){let m=new Ce(new Ha(.2,0),c);m.material=c.clone(),m.userData={...p,pending:!0};let y=new Ce(new Ha(.27,1),l),_=new Ce(new jl(.31,.38,32),u.clone());return _.rotation.x=-Math.PI/2,m.add(y),m.add(_),m}function h(){return document.getElementById("figureCabinet")}Xh.forEach(p=>{if(!t&&!p.available)return;let m=new St;m.name=`figure--${p.id}`,m.position.set(p.x,p.y,p.z),m.visible=!0,o.add(m);let y={def:p,root:m,model:null,status:"searching"};r.set(p.id,y);let _=C=>{let w=C.scene;w.updateMatrixWorld(!0);let A=new ft().setFromObject(w),L=A.getSize(new S),E=Math.max(L.x,L.y,L.z)||1,b=p.scale/E;w.scale.setScalar(b),p.stretchY&&(w.scale.y*=p.stretchY),A.setFromObject(w);let U=A.getCenter(new S),B=U.x,ie=U.z;if(p.centerOn==="base"){let P=d(w,p.footprintSlab??.06);P&&(B=P.x,ie=P.z)}w.position.x-=B,w.position.z-=ie,w.position.y-=A.min.y,A.setFromObject(w),y.height=A.max.y-A.min.y,w.traverse(P=>{if(!P.isMesh||!P.material)return;(Array.isArray(P.material)?P.material:[P.material]).filter(Boolean).forEach(k=>{let Q=p.finish,$=Q?.byMaterial?Q.byMaterial[k.name]:Q,j=$?.metalness??.82,oe=$?.roughness??.24;"metalness"in k&&(k.metalness=j),"roughness"in k&&(k.roughness=oe),k.color=k.color||new K,$?.color!=null?k.color.set($.color):P.name.toLowerCase().includes("gold")||P.name.toLowerCase().includes("oro")||(k.name||"").toLowerCase().includes("gold")||(k.name||"").toLowerCase().includes("oro")?k.color.set(16766826):(P.name.toLowerCase().includes("blue")||P.name.toLowerCase().includes("azul"))&&k.color.set(9090296),k.needsUpdate=!0})}),m.clear(),m.add(w),y.model=w,y.status="loaded",g(),x(p,"ready"),e?.(y)},M=()=>{y.status="pending";let C=f(p);m.add(C),y.placeholder=C,x(p,"pending"),e?.(y)};p.available?(t&&x(p,"searching"),a.loadAsync(p.glb).then(_).catch(()=>{t&&M()})):t&&M()});function g(){r.forEach(p=>{let m=p.def.standsOn?r.get(p.def.standsOn):null;if(!m)return;let y=m.height??0;p.root.position.y=(p.def.y??0)+(m.def.y??0)+y})}function x(p,m){let y=h();if(!y)return;let _=y.querySelector(`[data-figure="${p.id}"]`);_||(_=document.createElement("div"),_.className="figure-row",_.dataset.figure=p.id,_.innerHTML=`<span class="figure-row-dot"></span><span class="figure-row-name">${D(p.label)}</span><span class="figure-row-status">\u2026</span>`,y.appendChild(_));let M=_.querySelector(".figure-row-status");M&&(m==="ready"?(_.classList.add("is-ready"),M.textContent=D("listo")):m==="pending"?(_.classList.add("is-pending"),M.textContent=D("por modelar")):(_.classList.add("is-searching"),M.textContent=D("buscando\u2026")))}return wn(()=>{let p=h();p&&Xh.forEach(m=>{let y=p.querySelector(`[data-figure="${m.id}"]`);if(!y)return;let _=y.querySelector(".figure-row-name");_&&(_.textContent=D(m.label));let M=y.querySelector(".figure-row-status");M&&(y.classList.contains("is-ready")?M.textContent=D("listo"):y.classList.contains("is-pending")?M.textContent=D("por modelar"):M.textContent=D("buscando\u2026"))})}),{group:o,figures:r,defs:Xh,restack:g}}var Ht=3.5,Jt=6.2,Ro=Ht/2,Yh=.12,uu=.2,hu=.16,OE=.36,pu=5,kE=3.35,du=Ht/2+.06+.26+.14,fu=2.35,Nn=hu*pu;function Ci(i,e,t,n={}){return new an({color:i,metalness:e,roughness:t,...n})}var qh={stone:Ci(6709594,.05,.9),stone_dark:Ci(4867650,.05,.92),granite:Ci(2762532,.1,.6),marble:Ci(9207920,.05,.3),medal:Ci(13211455,1,.35),bronze:Ci(9071164,1,.38),bronze_dark:Ci(4864032,1,.55),bronze_matte:Ci(6966828,.9,.6),glow:new an({color:2363653,emissive:16749632,emissiveIntensity:.6,roughness:1,metalness:0})},HE={bronze:Ci(9071164,1,.38),bronze_dark:Ci(4864032,1,.55),bronze_matte:Ci(6966828,.9,.6)};function gw(){let i=new Map,e=new Map,t={},n=(f,h)=>{if(!f)return h;let g=f==="Door_L"?-Ht/2:Ht/2;return new Ee().makeTranslation(-g,0,-Nn).multiply(h)},r=(f,h,g)=>`${f}|${h}|${g||""}`;function o(f,h,g,x,p){let m=x.clone();m.applyMatrix4(n(g,p||new Ee));let y=r(f,h,g);i.has(y)||i.set(y,[]),i.get(y).push(m)}let s=(f,h,g,x=0,p=0,m=0)=>{let y=new Ee,_=new on().setFromEuler(new Nr(x,p,m));return y.compose(new S(f,h,g),_,new S(1,1,1)),y};function a(f,h,g,x,p,m,y,_,M,C){o(f,h,g,new oi(y,_,M),s(x,p,m,...C||[0,0,0]))}function c(f,h,g,x,p,m,y,_,M="Z",C=20,w=null){let A={Z:[0,0,0],Y:[Math.PI/2,0,0],X:[0,0,Math.PI/2]}[M];o(f,h,g,new Oa(y,y,_,C),s(x,p,m,...w||A))}function l(f,h,g,x,p,m,y,_,M="Z",C=20){let w=M==="Y"?[Math.PI/2,0,0]:M==="X"?[0,Math.PI/2,0]:[0,0,0];o(f,h,g,new Yl(y,_,10,C),s(x,p,m,...w))}function u(f,h,g,x,p,m,y,_,M,C,w=10,A=7){let L=new za(.5,w,A),E=s(x,p,m,...C||[0,0,0]),b=new Ee().makeScale(y,_,M);E.multiply(b),o(f,h,g,L,E)}function d(f,h,g,x){e.has(f)||e.set(f,[]),e.get(f).push(n(f,s(h,g,x)))}return{buckets:i,beadSets:e,pivots:t,push:o,M:s,box:a,cyl:c,torus:l,sphere:u,bead:d}}function jh(i,e,t,n,r,o,s){let{box:a,cyl:c,sphere:l,torus:u,bead:d}=i,f=-Yh/2;a("bronze_matte","leaf",e,t,f-.01,n,r,.02,o);let h=.07,g=.05;a("bronze","leaf",e,t,f-g/2+.01,n+o/2-h/2,r,g,h),a("bronze","leaf",e,t,f-g/2+.01,n-o/2+h/2,r,g,h),a("bronze","leaf",e,t-r/2+h/2,f-g/2+.01,n,h,g,o-2*h),a("bronze","leaf",e,t+r/2-h/2,f-g/2+.01,n,h,g,o-2*h);let x=.016,p=x*4.2,m=t-r/2+h+x,y=t+r/2-h-x,_=n-o/2+h+x,M=n+o/2-h-x,C=Math.max(2,Math.round((y-m)/p)),w=Math.max(2,Math.round((M-_)/p));for(let L=0;L<=C;L++){let E=m+(y-m)*L/C;d(e,E,f-.008,_),d(e,E,f-.008,M)}for(let L=1;L<w;L++){let E=_+(M-_)*L/w;d(e,m,f-.008,E),d(e,y,f-.008,E)}let A=f;if(s==="rosette"){let L=Math.min(r,o)*.62;a("bronze","leaf",e,t,A-.02,n,L,.04,L),a("bronze_dark","leaf",e,t,A-.045,n,L*.78,.02,L*.78),c("bronze","leaf",e,t,A-.075,n,L*.16,.05,"Y",16),l("bronze","leaf",e,t,A-.1,n,L*.14,L*.14,L*.14);for(let E=0;E<8;E++){let b=E*2*Math.PI/8;l("bronze","leaf",e,t+Math.cos(b)*L*.24,A-.07,n+Math.sin(b)*L*.24,L*.18,.04,L*.32,[0,-b+Math.PI/2,0],8,6)}for(let[E,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])l("bronze","leaf",e,t+E*L*.33,A-.06,n+b*L*.33,L*.2,.04,L*.12,[0,Math.atan2(b,E)+Math.PI/2,0],8,6)}else if(s==="knocker"){let L=A-.02,E=n+.1;l("bronze","leaf",e,t,L-.02,E+.12,.056,.04,.19,null,12,8);for(let b of[-1,1])l("bronze","leaf",e,t+b*.05,L-.02,E+.1,.044,.036,.14,[0,b*-.52,0],12,8),l("bronze","leaf",e,t+b*.078,L-.02,E+.06,.044,.032,.06,[0,b*-1.3,0],8,6),l("bronze","leaf",e,t+b*.035,L-.02,E-.02,.032,.03,.07,[0,b*.52,0],8,6);a("bronze","leaf",e,t,L-.025,E+.02,.11,.03,.03),l("bronze","leaf",e,t,L-.02,E-.03,.036,.03,.09,null,8,6),c("bronze_dark","leaf",e,t,L-.05,E-.06,.018,.06,"X",12),u("bronze","leaf",e,t,L-.05,E-.19,.13,.024,"Y",20),a("bronze","leaf",e,t,L-.05,E-.32,.05,.05,.05)}}function zE(i,e,t){let{box:n,cyl:r,pivots:o}=i,s=Math.sign(t)*Ht/2,a=new ke;a.name=`${e}_Pivot`,a.position.set(s,0,Nn),a.userData.openSign=t<0?1:-1;let c=e,l=Nn,u=l+Jt/2;n("bronze","leaf",c,t,0,u,Ro,Yh,Jt);let d=-Yh/2,f=Ro-2*uu;n("bronze","leaf",c,t,d-.015,l+.32,Ro-.04,.03,.62);let h=l+.65+uu+1.45/2,g=h+1.45/2+uu+2.05/2,x=g+2.05/2+uu+1.05/2;jh(i,c,t,h,f,1.45,"rosette"),jh(i,c,t,g,f,2.05,"knocker"),jh(i,c,t,x,f,1.05,"rosette");let p=t-Math.sign(t)*(Ro/2-.1);n("bronze_dark","leaf",c,p,d-.01,l+2.95,.06,.02,.3);let m=t+Math.sign(t)*(Ro/2+.02);for(let y of[.7,2.4,4.1,5.7])r("bronze_dark","leaf",c,m,d+.02,l+y,.035,.28,"Z",10);return o[e]=a,a}function xw(i,e,t,n,r){let{box:o,sphere:s,torus:a,push:c,M:l}=i,u="facade",d=.95,f=.28,h=1.1;o("stone",u,null,t,-f/2-.05,n+h/2,d+.16,f+.1,h),o("stone",u,null,t,-f/2-.08,n+h+.06,d+.26,f+.16,.12);let g=n+h+.12,x=1,p=r-x-g;o("stone",u,null,t,-f/2,g+p/2,d,f,p);for(let y of[-d*.28,0,d*.28])o("stone_dark",u,null,t+y,-f-.005,g+p/2,d*.12,.02,p-.5);let m=g+p;o("stone",u,null,t,-f/2-.02,m+.04,d+.06,f+.04,.08),c("stone",u,null,new Oa(d*.56,d*.38,.6,14),l(t,-f/2,m+.36,Math.PI/2));for(let[y,_,M]of[[.26,5,-.2],[.5,4,-.08]])for(let C=0;C<_;C++){let w=t-d/2+d*(C+.5)/_;s("stone",u,null,w,-f+.02,m+y,.17,.1,.44,[M,0,0],8,6)}for(let y of[-1,1])a("stone",u,null,t+y*(d/2-.06),-f-.1,m+.66,.12,.05,"Y",14);o("stone",u,null,t,-f/2-.06,m+x-.07,d+.36,f+.16,.14)}function _w(i){let{box:e}=i,t=8.6,r=Nn+Jt+1.15+1.1,o=r+.5,s=Nn+Jt+.75,a=(t-Ht)/2;for(let c of[-1,1])e("stone","facade",null,c*(Ht/2+a/2),.5,o/2,a,1,o);e("stone","facade",null,0,.5,(s+o)/2,Ht+.02,1,o-s),e("granite","facade",null,0,-.1,Nn/2,t,.2,Nn);for(let c of[-1,1])xw(i,`Pilaster_${c}`,c*kE,Nn,r);e("stone","facade",null,0,-.3,r+.25,t,.6,.5)}function yw(i){let{box:e,cyl:t,torus:n}=i,r=Nn,o=.55,s=.3,a=.75;for(let h of[-1,1]){let g=h*(Ht/2+o/2);e("stone","frame",null,g,-s/2,r+Jt/2,o,s,Jt),e("stone","frame",null,h*(Ht/2+.16),-s-.015,r+Jt/2,.2,.03,Jt)}e("stone","frame",null,0,-s/2,r+Jt+a/2,Ht+2*o,s,a),e("stone","frame",null,0,-s-.015,r+Jt+.08,Ht+.48,.03,.16),e("stone","frame",null,0,-s-.12,r+Jt+a+.08,Ht+2*o+.4,.24+s,.16);let c=.06;e("bronze","frame",null,0,-s/2-.02,r+Jt+c/2,Ht+2*c,s+.04,c);for(let h of[-1,1])e("bronze","frame",null,h*(Ht/2+c/2),-s/2-.02,r+Jt/2,c,s+.04,Jt);let l=Ht/2+o,d=kE-.95/2-.08-l+.02,f=Jt+a+.16;for(let h of[-1,1])e("stone","frame",null,h*(l+d/2-.01),-s/2+.031,r+f/2,d,s-.06,f);t("medal","medal",null,-du,-s-.02,r+fu+.35,.1,.03,"Z",24),n("medal","medal",null,-du,-s-.045,r+fu+.35,.08,.01,"Y",24),t("medal","medal",null,du,-s-.02,r+fu+.35,.1,.03,"Z",24),n("medal","medal",null,du,-s-.045,r+fu+.35,.08,.01,"Y",24)}function Ew(i){let{box:e}=i,t=Ht+2*.55+.9,n=OE*pu+.6;for(let o=0;o<pu;o++){let s=OE*(pu-o)+.6,a=hu*(o+.5);e("granite","frame",null,0,-s/2,a,t,s,hu),e("granite","frame",null,0,-s-.015,a+hu/2-.02,t,.03,.04)}let r=.45;for(let o of[-1,1]){let s=o*(t/2+r/2);e("stone","frame",null,s,-n/2,Nn/2+.06,r,n,Nn+.12),e("stone","frame",null,s,-n/2,Nn+.16,r+.08,n+.08,.08)}e("bronze_dark","frame",null,0,-.05,Nn+.01,Ht+.1,.3,.02)}function vw(i){let{box:e}=i,t=Nn,n=5,r=5,o=Jt+1;e("stone_dark","interior",null,0,n/2+.1,t-.05,r,n,.1),e("stone_dark","interior",null,0,n/2,t+o+.05,r,n,.1);for(let s of[-1,1])e("stone_dark","interior",null,s*(r/2+.05),n/2,t+o/2,.1,n,o);e("stone_dark","interior",null,0,.3,t+Jt+.5,r,.4,1);for(let s of[-1,1])e("stone_dark","interior",null,s*(Ht/2+(r-Ht)/4),.3,t+Jt/2,(r-Ht)/2,.4,Jt);e("glow","glow",null,0,n-.15,t+3.25,4.7,.05,6.7)}function Mw(i,e,t){let{buckets:n,beadSets:r}=i,o=new St;o.name="CentralBankDoor";let s={Door_L:e,Door_R:t};for(let[c,l]of n){let[u,d,f]=c.split("|"),h=vE(l,!1);if(!h)continue;let g=(d==="leaf"?HE:qh)[u]||qh[u],x=new Ce(h,g);x.name=`${d}_${u}${f?"_"+f:""}`,x.userData.role=d,x.userData.matName=u,x.matrixAutoUpdate=!1,x.matrix.identity(),(f?s[f]:o).add(x)}let a=new za(.012,6,4);for(let[c,l]of r){let u=new So(a,HE.bronze,l.length);l.forEach((d,f)=>u.setMatrixAt(f,d)),u.instanceMatrix.needsUpdate=!0,u.name=`leaf_beads_${c}`,u.userData.role="leaf",u.userData.matName="bronze",s[c].add(u)}return o.add(e,t),o.updateMatrixWorld(!0),{group:o,pivotL:e,pivotR:t,glowMat:qh.glow}}function GE(){let i=gw();_w(i),yw(i),Ew(i),vw(i);let e=zE(i,"Door_L",-Ro/2),t=zE(i,"Door_R",Ro/2);return Mw(i,e,t)}Kh();Qh();var ep=[],tp=[],np=[],_u=!1,Za=!1,qE=!1,bw=4e3,Tw=350,Sw=800;function jE(i=Tw){return new Promise(e=>{if(qE){setTimeout(e,0);return}typeof requestIdleCallback=="function"?requestIdleCallback(()=>e(),{timeout:i}):setTimeout(e,Math.min(i,200))})}function XE(i){jE(Sw).then(i)}function YE(){if(!_u)if(_u=!0,document.readyState==="complete")XE(yu);else{let i=()=>XE(yu);window.addEventListener("load",i,{once:!0}),setTimeout(i,bw)}}async function yu(){for(;ep.length;){await jE();let i=ep.shift();try{await i()}catch(e){console.warn("Tarea diferida del arranque incompleta:",e)}}for(Za=!0;tp.length;){let i=tp.shift();try{i()}catch(e){console.warn("Aviso tras el arranque diferido:",e)}}for(;np.length;)np.shift()()}function $E(){qE=!0,_u||(_u=!0,yu())}function KE(){return Za?Promise.resolve():new Promise(i=>np.push(i))}function Eu(i){ep.push(i),Za?(Za=!1,yu()):YE()}function ip(i){Za?i():tp.push(i)}YE();Mu();var sp=(i,e,t,n)=>{let r=Math.max(0,Math.min(1,i)),o=1-r;return{x:o*o*e.x+2*o*r*t.x+r*r*n.x,y:o*o*e.y+2*o*r*t.y+r*r*n.y,z:o*o*e.z+2*o*r*t.z+r*r*n.z}},bu=i=>{let e=Math.max(0,Math.min(1,i)),t=(n,r)=>{let o=Math.max(0,Math.min(1,(e-n)/(r-n)));return o*o*(3-2*o)};return{header:t(.16,.52),evidence:t(.58,.74)*(1-t(.82,.94)),camera:t(.12,.52)*(1-t(.82,.98)),zoom:t(.22,.5)*(1-t(.84,.96)),zoomIn:t(.22,.5)}},ap=i=>{let e=Math.max(0,Math.min(1,i/.9));return e*e*(3-2*e)},ev=i=>Math.max(0,Math.min(1,i/.95)),Vs=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},cp=i=>{let e=Math.max(0,Math.min(1,i)),t=Vs(.04,.22,e),n=Vs(.82,.98,e),r=Vs(.28,.44,e),o=Vs(.9,.995,e);return{gather:t,transit:r,release:n,escort:t*(1-n),leadMix:r*(1-o)}},tv=(i,e,t,n,r)=>{let o=t+(r-t)*Math.max(0,Math.min(1,e)),s=cp(i).leadMix;return o+(n-o)*s},nv=(i,e)=>{let t=Math.max(0,Math.min(1,i)),n=Vs(.12,.28,t)*(1-Vs(.86,.98,t));return Math.max(0,Math.min(1,e))*n},lp=(i,e={})=>{let t=Math.max(0,Math.min(1,i)),n=(c,l,u)=>{let d=Math.max(0,Math.min(1,(u-c)/(l-c)));return d*d*(3-2*d)},r=n(.25,.3,t),o=1-n(.46,.52,t),s=r*o;if(s<1e-6)return e.x=0,e.y=0,e.z=0,e;let a=(t-.25)/.25*Math.PI*2;return e.x=Math.sin(a)*.34*s,e.y=Math.sin(a*.5)*.1*s,e.z=(Math.cos(a)-1)*.22*s,e},iv=(i,e={})=>{let t=Math.max(0,Math.min(1,i)),n=(s,a,c)=>{let l=Math.max(0,Math.min(1,(c-s)/(a-s)));return l*l*(3-2*l)},r=n(.2,.42,t)*(1-n(.72,.94,t));if(r<1e-6)return e.x=0,e.y=0,e.weight=0,e;let o=(t-.2)/.74*Math.PI;return e.x=Math.sin(o)*.28*r,e.y=(1-Math.cos(o))*.12*r,e.weight=r,e},up=(i,e,t={})=>{let n=Math.max(0,Math.min(1,i)),r=e===1?1:0,o=r===0?-1:1,s=(d,f,h)=>{let g=Math.max(0,Math.min(1,(h-d)/(f-d)));return g*g*(3-2*g)},a=s(.34,.56,n),c=s(.52,.58,n)*(1-s(.78,.86,n)),l=(n-.52)/.34*Math.PI*2+r*Math.PI,u=1-s(.95,1,n);return t.x=o*(.7+-.49999999999999994*a)+Math.cos(l)*.16*c,t.y=-o*(.42+-.33999999999999997*a)+Math.sin(l)*.13*c,t.z=-.24+.18*a+Math.cos(l)*.06*c,t.opacity=a*u,t},dp=(i,e,t)=>{let n=t<0?Math.abs(e):-Math.abs(e);return Math.max(0,Math.min(1,i+n))},fp=(i,e)=>!i||i.width<=0||i.height<=0?e:{x:(i.left+i.right)*.5,y:(i.top+i.bottom)*.5};Tu();Hs();await kh();zh();Gh();var AM=!1,td=!1,Mp=!1,bp="",Iv='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',SA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';FE(()=>{Sb()});cC();gsap.registerPlugin(ScrollTrigger,CustomEase,SplitText);CustomEase.create("cinematicIn","0.22,1,0.36,1");CustomEase.create("cinematicOut","0.61,1,0.88,1");CustomEase.create("cinematicInOut","0.65,0,0.35,1");CustomEase.create("cinematicSilk","0.45,0.05,0.55,0.95");CustomEase.create("cinematicSnap","0.16,1,0.3,1");"scrollRestoration"in history&&(history.scrollRestoration="manual");window.scrollTo(0,0);window.addEventListener("load",()=>{window.scrollY!==0&&window.scrollTo(0,0)});window.addEventListener("pageshow",i=>{i.persisted&&window.scrollTo(0,0)});var ga=/[?&]debug\b/.test(location.search);if(!ga)["debugPanel","timelineScrubber","figureCabinet"].forEach(i=>{let e=document.getElementById(i);e&&(e.style.display="none")});else{let i=document.getElementById("figureCabinet");i&&(i.style.display="block")}var wt=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,wA=wt?0:1;await Promise.race([new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),new Promise(i=>setTimeout(i,100))]);var io=document.getElementById("canvas"),$i=document.getElementById("load"),bm=!1,RM=!1;function Tc(i){if(RM)return;let e=document.getElementById("loadPhase");e&&e.textContent!==i&&(e.textContent=i),e?.classList.toggle("is-sentence",i.length>42);try{window.dispatchEvent(new CustomEvent("experience:phase",{detail:i}))}catch{}}var Dv=!1,CM=[".top",".hero-title h1",".hero-title p",".scroll-hint"];function AA(){if(Dv||wt||typeof gsap>"u")return;Dv=!0,gsap.timeline({defaults:{ease:"power2.out"}}).to(".top",{opacity:1,duration:.6},.1).to(".hero-title h1",{opacity:1,duration:.7},.25).to(".hero-title p",{opacity:1,duration:.7},.45).to(".scroll-hint",{opacity:1,duration:.6},.75).set(CM,{clearProps:"opacity"})}function Tm(){bm=!0,Tc(D("Listo para explorar"));try{window.dispatchEvent(new Event("experience:ready"))}catch{}$i&&$i.classList.add("hidden"),setTimeout(AA,250)}var Xp=document.getElementById("haloWrap"),Ru=document.getElementById("objectReflection"),Uv=document.getElementById("scrollHint"),LM=document.getElementById("hero"),lc=document.querySelector(".hero-title");!wt&&typeof gsap<"u"&&gsap.set(CM,{opacity:0});function Sm(){let i=lc?.querySelector("h1");if(!i)return;let e=Math.max(window.devicePixelRatio||1,1),t=window.innerWidth/e;if(t<=900){let n=F.clamp(t*.04,16,24);i.style.setProperty("font-size",`${n}px`,"important"),i.style.setProperty("line-height","1.16","important")}else i.style.removeProperty("font-size"),i.style.removeProperty("line-height")}Sm();function wm(){let i=document.getElementById("stageObjectiveTitle"),e=document.getElementById("stageObjectiveParagraph"),t=Math.max(window.devicePixelRatio||1,1),n=window.innerWidth/t;if(n<=900||window.innerHeight<=760){let o=F.clamp(n*.04,15,20),s=F.clamp(n*.032,14,17);i?.style.setProperty("font-size",`${o}px`,"important"),e?.style.setProperty("font-size",`${s}px`,"important"),e?.style.setProperty("line-height","1.32","important")}else i?.style.removeProperty("font-size"),e?.style.removeProperty("font-size"),e?.style.removeProperty("line-height")}wm();window.addEventListener("resize",Sm);window.addEventListener("resize",wm);window.visualViewport&&window.visualViewport.addEventListener("resize",Sm);var ua=1;function Nv(i){i!==ua&&(ua=i,i===1?(Xp.classList.remove("hidden-stage"),Uv.classList.remove("hidden")):(Xp.classList.add("hidden-stage"),Uv.classList.add("hidden")),Xt.children.length>0&&(Xt.visible=i===1&&eo>.01))}var PM=new IntersectionObserver(i=>{i.forEach(e=>{if(e.target===LM){Nv(e.isIntersecting?1:2);return}e.isIntersecting&&Nv(2)})},{threshold:.45});PM.observe(LM);document.querySelectorAll(".stage-voices, .stage-pipeline, .stage-timeline, .stage-closing, .stage-results, #stageObjective, #stageRoomContainer").forEach(i=>PM.observe(i));var lt=new bo,Qs=.7;lt.fog=new Ia(Y.door?.fog??658970,0);var nd=_n(),Se=new _t(Y.camera.fov,nd.width/nd.height,.1,100);Se.position.set(Y.camera.x,Y.camera.y,Y.camera.z);Se.lookAt(0,.95,-.25);var je=null,Sc=/HeadlessChrome|Headless/.test(navigator.userAgent),IM=typeof navigator.cpuPerformance=="number"?navigator.cpuPerformance:0,mc=typeof navigator.deviceMemory=="number"&&navigator.deviceMemory<=4||IM===1,Ii=Math.min(window.devicePixelRatio||1,mc?1:1.25),On=Ii,da=!1,DM=0,Tp=null;function UM(){return Tp||(Tp=new Promise(i=>{let e=window;if(e.__rpmImpostor&&e.__rpmImpostor.libReady){i(!0);return}let t=!1,n=o=>{t||(t=!0,i(o))},r=document.createElement("script");r.src="js/impostor.min.js",r.async=!0,r.onload=()=>n(!!(e.__rpmImpostor&&e.__rpmImpostor.libReady)),r.onerror=()=>n(!1),document.head.appendChild(r),setTimeout(()=>n(!!(e.__rpmImpostor&&e.__rpmImpostor.libReady)),4e3)})),Tp}function Am(i,e){return UM().then(t=>{let n=window;return!t||!n.__rpmImpostor||typeof n.__rpmImpostor.engage!="function"?!1:n.__rpmImpostor.engage(i,e).then(r=>!!r).catch(()=>!1)}).catch(()=>!1)}try{je=new Pa({canvas:io,antialias:!mc,alpha:!0,powerPreference:"high-performance"}),je.setPixelRatio(On),je.setSize(nd.width,nd.height),je.outputColorSpace=tt,je.toneMapping=Uc,je.toneMappingExposure=Y.exposure,je.shadowMap.enabled=!1,je.debug.checkShaderErrors=ga}catch{je=null}new URLSearchParams(window.location.search).has("impostor")&&Am("forced",io);je||(document.getElementById("loadPhase")?Tc(D("Tu dispositivo no soporta WebGL. Se muestra una versi\xF3n simplificada.")):$i.innerHTML='<span style="opacity:.9">'+D("Tu dispositivo no soporta WebGL. Se muestra una versi\xF3n simplificada.")+"</span>",RM=!0,Am("nogl",io));je&&(io.addEventListener("webglcontextlost",i=>{i.preventDefault(),!da&&(document.getElementById("loadPhase")?Tc(D("Conexi\xF3n WebGL perdida. Recargue la p\xE1gina.")):$i.innerHTML='<span style="opacity:.9">'+D("Conexi\xF3n WebGL perdida. Recargue la p\xE1gina.")+"</span>",$i.style.display="flex")},!1),io.addEventListener("webglcontextrestored",()=>{da||window.location.reload()},!1));var qp="",md=!1,RA=/intel.*(hd graphics|uhd graphics|iris.{0,6}(xe|plus|pro)|gen[5-9])|adreno.*\b(3\d\d|4\d\d|5[01]\d|6[01]\d|64\d)\b|powervr|mali-t\d{2}|swiftshader|llvmpipe/i;if(je)try{let i=je.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");e&&(qp=String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)||"")),md=RA.test(qp)}catch{}if(md&&!Sc){Ii=Math.min(Ii,1),On=Ii;let i=_n();je.setPixelRatio(On),je.setSize(i.width,i.height,!1)}je&&typeof navigator.getBattery=="function"&&!Sc&&navigator.getBattery().then(i=>{i&&!i.charging&&i.level<=.2&&Ii>1&&(Ii=Math.min(Ii,1),Em(Math.min(On,Ii)))}).catch(()=>{});window.__D3_PERF={get gpu(){return qp},get tier(){return je?md||mc?"lite":"high":"none"},lowMem:mc,cpuTier:IM,headless:Sc,get armed(){return bc},get frames(){return fb},get samples(){return Do.length},get dpr(){return On},get cap(){return Ii},get poster(){return da},get impostor(){let i=window;return!!(i.__rpmImpostor&&i.__rpmImpostor.engaged)},get avgMs(){return DM}};if(je){let i=new zr(je);lt.environment=i.fromScene(new ru,.04).texture,i.dispose()}var Fv=["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","bumpMap","alphaMap","displacementMap","lightMap","envMap"],Bv=new Set,CA=0,Cu=null,Wi=null,jp=!1,fc=!1,Oo=new Set,gc=!1,Yp=[],Di=()=>new Promise(i=>setTimeout(i,0));function gd(i){if(!je)return Promise.resolve();let e=i?.root||null;return gc?(e?Oo.add(e):fc=!0,Wi||(Wi=NM(),Wi)):(e?Oo.add(e):fc=!0,new Promise(t=>{Yp.push(t)}))}async function NM(){do{let i=fc;fc=!1;let e=i?[]:[...Oo];Oo.clear();try{await LA(i?[null]:e)}catch(t){console.warn("Precalentado de la escena incompleto:",t)}}while(fc||Oo.size);Wi=null}async function LA(i){for(let e of i)await DA(e),await Di()}function PA(){if(gc)return Wi||Promise.resolve();gc=!0,Oo.add(Xt),Oo.add(Kn),Wi||(Wi=NM());let i=Yp;return Yp=[],Wi.then(()=>{i.forEach(e=>e()),bm&&gd()}),Wi}async function IA(i,e){let t=Xt.children.filter(s=>s.isLight);Cu=t.map(s=>[s,s.visible]);let n=Gi?Gi.visible:null,r=n===null?[{door:!0,coin:!0}]:[...n===!1?[{door:!1,coin:!0}]:[],{door:!0,coin:!0},{door:!0,coin:!1},{door:!1,coin:!1,figuresOnly:!0}],o=[];try{jp=!0;for(let a of r){if(e&&a.figuresOnly&&e!==mt.group)continue;Gi&&(Gi.visible=a.door);for(let l=0;l<t.length;l++)t[l].visible=a.coin;let c=a.figuresOnly?mt.group:e||lt;o.push(je.compileAsync(c,Se,lt)),c.traverse(l=>{let u=Array.isArray(l.material)?l.material:l.material?[l.material]:[];for(let d=0;d<u.length;d++){let f=u[d];if(!f)continue;let h=je.properties.get(f)?.currentProgram;h&&i.add(h)}})}await Promise.allSettled(o);let s=je.info?.programs;if(Array.isArray(s)){let a=0;for(;a++<500&&!s.every(c=>typeof c.isReady!="function"||c.isReady());)await Di()}}finally{jp=!1,Gi&&(Gi.visible=n);for(let s=0;s<Cu.length;s++)Cu[s][0].visible=Cu[s][1]}}async function DA(i){let e=`warmUpScene ${++CA}`;try{performance.mark(`${e} start`)}catch{}let t=[],n=new Set;try{lt.traverse(o=>{let s=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let a=0;a<s.length;a++){let c=s[a];c&&c.transparent&&c.side===Ft&&c.forceSinglePass===!1&&(t.push(c),c.forceSinglePass=!0)}}),await Di(),await IA(n,i);for(let o of n){try{o.getUniforms()}catch{}await Di()}let r=[];(i||lt).traverse(o=>{let s=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let a=0;a<s.length;a++){let c=s[a];if(c)for(let l=0;l<Fv.length;l++){let u=c[Fv[l]];!u||!u.isTexture||Bv.has(u.uuid)||(Bv.add(u.uuid),r.push(u))}}});for(let o=0;o<r.length;o++)je.initTexture(r[o]),o%4===3&&await Di()}catch(r){console.warn("Precalentado de la escena incompleto:",r)}finally{for(let r=0;r<t.length;r++)t[r].forceSinglePass=!1;try{performance.mark(`${e} end`),performance.measure("warmUpScene",`${e} start`,`${e} end`)}catch{}}}var Et=Y.lights,FM=new qa(Et.ambient.color,Et.ambient.intensity);lt.add(FM);var Rm=new Ri(Et.key.color,Et.key.intensity);Rm.position.set(Et.key.x,Et.key.y,Et.key.z);var Cm=new Ri(Et.fill.color,Et.fill.intensity);Cm.position.set(Et.fill.x,Et.fill.y,Et.fill.z);var Lm=new Ri(Et.rim.color,Et.rim.intensity);Lm.position.set(Et.rim.x,Et.rim.y,Et.rim.z);var Pm=new Ri(Et.front.color,Et.front.intensity);Pm.position.set(Et.front.x,Et.front.y,Et.front.z);lt.add(Rm,Cm,Lm,Pm);var BM=new ci(16773576,.4,8);lt.add(BM);var ea=new Bs,UA="https://www.gstatic.com/draco/versioned/decoders/1.5.6/",NA="https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/",Sp=i=>(ea.dispose(),ea.decoderPending=null,ea.setDecoderPath(i),ea.preload().decoderPending);Sp("js/vendor/draco/").catch(()=>(console.warn("Draco local no disponible \u2014 usando CDN gstatic"),Sp(UA))).catch(()=>(console.warn("Draco CDN primario no disponible \u2014 usando mirror jsDelivr"),Sp(NA))).catch(i=>console.warn("Ning\xFAn decodificador Draco disponible:",i));var mt=BE(lt,{dracoLoader:ea,debug:ga,onReady:()=>setTimeout(()=>gd({root:mt.group}),0)}),na=new _r(16767400,0,9,.55,.62,1.4);na.position.set(0,2.8,-3);var xd=new ke;xd.position.set(0,.6,-4.8);na.target=xd;lt.add(na);lt.add(xd);var hc=new ci(10466520,0,8,1.8);hc.position.set(-2.4,1.4,-2.4);lt.add(hc);var Pi=[];function FA(){let i=Y.door.spots,e=new St;e.name="doorLights";let t=o=>{let s=new _r(o.color,o.intensity,o.distance,o.angle,o.penumbra,o.decay);s.position.set(o.x,o.y,o.z);let a=new ke;return a.position.set(o.tx,o.ty,o.tz),s.target=a,e.add(s),e.add(a),Pi.push(s),s};t(i.key),t(i.rim),t(i.under);let n=new _r(16769712,9,0,.62,.9,1.4);n.position.set(0,1.3,4.4);let r=new ke;return r.position.set(0,.6,-.4),n.target=r,e.add(n),e.add(r),Pi.push(n),lt.add(e),e.visible=!1,e}var Gi=FA(),_d=document.createElement("canvas");_d.width=256;_d.height=256;var Im=_d.getContext("2d"),yd=Im.createRadialGradient(128,128,0,128,128,128);yd.addColorStop(0,"rgba(0, 0, 0, 0.9)");yd.addColorStop(.4,"rgba(0, 0, 0, 0.5)");yd.addColorStop(1,"rgba(0, 0, 0, 0)");Im.fillStyle=yd;Im.fillRect(0,0,256,256);var BA=new wo(_d),Mr=new Ce(new Hr(1,1),new Ot({map:BA,transparent:!0,opacity:.8,depthWrite:!1,blending:_a}));Mr.rotation.x=-Math.PI/2;Mr.position.set(0,0,0);lt.add(Mr);var Xt=new St;lt.add(Xt);var Gu=[],$p=null,Kp=0,Dm=0,fa={diameter:0,centerY:0,band:null};function OA(){return lc?Number.isFinite(lc.offsetTop)?lc.offsetTop:lc.getBoundingClientRect().top+(window.scrollY||0):NaN}function HA(){let{width:i,height:e}=_n(),t=F.clamp(e*zi.safeTopRatio,56,112),n=OA(),o=(Number.isFinite(n)&&n>0&&n<e*1.5?n:e*.78)-Math.max(18,e*zi.gapRatio);return{w:i,h:e,top:t,bottom:o,height:Math.max(0,o-t)}}function Um(){let i=HA(),{w:e,h:t}=i;if(!!0){let l=F.clamp(.028*e,16,34);return{diameter:Math.min(Math.max(l*9,Math.min(e,t)*(VE()?.46:.4)),Math.min(e*.5,680),i.height>0?i.height*.82:1/0),centerY:t*.41,band:i}}let n=Math.max(Math.min(e,t)*zi.minSizeRatio,Math.min(i.height*zi.fillRatio,e*zi.coinWidthRatio,t*zi.maxSizeRatio)),r=n/2,o=i.top+r,s=i.bottom-r,a=i.top+i.height*zi.bandAnchor,c=s>=o?F.clamp(a,o,s):(i.top+i.bottom)/2;return{diameter:n,centerY:c,band:i}}function zA(){return Um().diameter}function OM(){let{height:i}=_n(),e=Math.tan(Y.camera.fov*Math.PI/360),t=Y.camera.z,n=i/(2*e*t);return F.clamp(zA()/(Y.coin.scale*n),.25,3.4)}function HM(){let{height:i}=_n(),e=i*zi.centerYRatio,t=Math.tan(Y.camera.fov*Math.PI/360),n=i/(2*t*Y.camera.z);return F.clamp(Qs+(i*.5-e)/n,.15,2.5)}function zM(){fa=Um(),Dm=fa.diameter,$p&&Kp&&$p.scale.setScalar(Kp*OM()),Y.coin.baseY=HM()}function kA(){return Y.coin.scale*OM()}fa=Um();Dm=fa.diameter;Y.coin.baseY=HM();var xc=new Us;xc.onLoad=()=>{Tc(D("Preparando la visualizaci\xF3n\u2026")),rm.catch(()=>{}).then(()=>PA()).finally(()=>{setTimeout(()=>{Tm(),pb(),gc&&gd()},je?300:1200)})};var id=()=>$E();window.addEventListener("scroll",id,{passive:!0});window.addEventListener("keydown",id);KE().then(()=>{window.removeEventListener("scroll",id),window.removeEventListener("keydown",id)});xc.onError=i=>console.warn("Error cargando recurso:",i);setTimeout(()=>{je&&$i&&!$i.classList.contains("hidden")&&Tc(D("La carga est\xE1 tomando m\xE1s tiempo del esperado. Verifique su conexi\xF3n a internet."))},15e3);setTimeout(()=>{$i&&!$i.classList.contains("hidden")&&Tm(),pb()},3e4);var Nm=new Fs(xc);Nm.setDRACOLoader(ea);Nm.load("monedav7-draco.glb",i=>{let e=i.scene;e.rotation.y=-Math.PI/2;let t=new ft().setFromObject(e);if(!t.isEmpty()){let n=t.getCenter(new S);e.position.sub(n);let r=t.getSize(new S);Kp=Y.coin.scale/Math.max(r.x,r.y,r.z),$p=e,zM()}if(e.traverse(n=>{!n.isMesh||!n.material||[n.material].flat().forEach(r=>{!r||!("metalness"in r)||(r.side=nn,r.color&&r.color.setRGB(1,1.06,1.18),r.roughness=Math.min(r.roughness??.22,1.35),r.envMapIntensity=1.1,r.needsUpdate=!0,Gu.push(r))})}),Xt.add(e),!0){let n=new ci(16767392,.55,12,1.8),r=new Ri(16773852,.7);r.position.set(3.5,1.2,2),Xt.add(r),Xt.add(r.target),n.position.set(3.2,1.6,-2.6),Xt.add(n)}},void 0,i=>{je&&(console.error("Error cargando GLB:",i),$i.innerHTML='<span style="opacity:.9">'+D("No se pudo cargar la moneda")+"</span>"),setTimeout(Tm,1200)});var rt=new St;lt.add(rt);rt.visible=!1;var rd=new ci(Y.door?.roomLight?.color??16760435,0,16,1.8);rd.position.set(Y.door?.roomLight?.x??0,Y.door?.roomLight?.y??.9,Y.door?.roomLight?.z??-.45);lt.add(rd);var Kn=new St;rt.add(Kn);var fi=null,uc=[],br=null,Xi=null,Uo=null,Ks=null,od=null,sd=null,Zp=[],GA=[],Jp=[],to=[],Ct={vis:-1,colorT:-1,crossT:-1,scatter:-1,exitT:-1,fade:-1};function Ed(){if(!fi||!br)return;let i=Y.door,e=_n(),t=e.width/Math.max(e.height,1),n=F.clamp(1.9/t,.78,1),r=kA()*(i.widthVsCoin??1.4)*n,o=r/Math.max(br.width,.001),a=!!Xi&&fi===Xi?1:F.clamp(i.doorDepthSquash??1,.05,1),c=br.depth*o*a,l=Math.min(1,(i.maxDepthWorld??1/0)/Math.max(c,1e-6));Kn.scale.set(o,o,o*a*l),Mr.scale.set(r*(i.shadowWidthMul??1.3),c*l*(i.shadowDepthMul??2.2),1)}function Qp(i){return!!i&&!i.isEmpty()&&[i.min.x,i.min.y,i.min.z,i.max.x,i.max.y,i.max.z].every(e=>Number.isFinite(e))}function VA(i){i.updateMatrixWorld(!0);let e=new ft().setFromObject(i);if(!Qp(e))return null;let t=e.getCenter(new S);i.position.sub(t),i.updateMatrixWorld(!0);let n=new ft().setFromObject(i);if(!Qp(n))return null;let r=n.getSize(new S);return br={width:Math.max(r.x,.001),depth:Math.max(r.z,.001)},Vo=Math.max(r.y,.001),Go=n.min.y,ha=n.max.y,fi=i,Ed(),n}function kM(){let i=Y.doorText;if(!i)return;let e=document.getElementById("stageObjectiveContainer"),t=document.getElementById("stageObjectiveTitle"),n=document.getElementById("stageObjectiveParagraph");e&&(i.bottomOffset&&(e.style.paddingBottom=i.bottomOffset),i.horizontalOffset&&(e.style.transform=`translateX(${i.horizontalOffset})`)),t&&(i.titleSize&&(t.style.fontSize=i.titleSize),i.gap&&(t.style.marginBottom=i.gap),t.style.color="var(--color-gold)",t.style.letterSpacing="0.34em"),n&&(i.textSize&&(n.style.fontSize=i.textSize),i.maxWidth&&(n.style.maxWidth=i.maxWidth),n.style.lineHeight="1.38",n.style.fontWeight="500"),wm()}kM();function vd(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");e(n,i);let r=new wo(t);return r.wrapS=r.wrapT=xi,r.anisotropy=8,r.colorSpace=tt,r.needsUpdate=!0,r}function WA(){return vd(512,(i,e)=>{i.fillStyle="#243044",i.fillRect(0,0,e,e);for(let t=0;t<5200;t++){let n=.04+Math.random()*.16;i.fillStyle=Math.random()>.45?`rgba(210,224,240,${n})`:`rgba(4,8,14,${n*1.5})`,i.fillRect(Math.random()*e,Math.random()*e,1+Math.random()*4,1+Math.random()*3)}i.globalAlpha=.22;for(let t=0;t<e;t+=28)i.fillStyle=t%56===0?"#121820":"#3a4c62",i.fillRect(0,t,e,2);i.globalAlpha=1})}function XA(){return vd(256,(i,e)=>{i.fillStyle="#1a222e",i.fillRect(0,0,e,e),i.strokeStyle="#c5b48a",i.lineWidth=9,i.lineJoin="miter",i.lineCap="square";let t=64;for(let n=0;n<e;n+=t)for(let r=0;r<e;r+=t)i.beginPath(),i.moveTo(r+8,n+18),i.lineTo(r+46,n+18),i.lineTo(r+46,n+50),i.lineTo(r+22,n+50),i.lineTo(r+22,n+34),i.lineTo(r+8,n+34),i.closePath(),i.stroke()})}function qA(){return vd(512,(i,e)=>{let t=i.createLinearGradient(0,0,e,e);t.addColorStop(0,"#f0c875"),t.addColorStop(.48,"#d8a653"),t.addColorStop(1,"#fff0b1"),i.fillStyle=t,i.fillRect(0,0,e,e);for(let n=0;n<4200;n++){let r=.025+Math.random()*.1;i.fillStyle=Math.random()>.52?`rgba(255,238,178,${r})`:`rgba(72,43,13,${r*1.2})`;let o=Math.random()*e,s=Math.random()*e;i.fillRect(o,s,1+Math.random()*2.5,3+Math.random()*16)}i.globalAlpha=.18,i.strokeStyle="#211307",i.lineWidth=1;for(let n=6;n<e;n+=18+Math.random()*8)i.beginPath(),i.moveTo(n,0),i.lineTo(n+Math.sin(n)*5,e),i.stroke();i.globalAlpha=1})}function jA(){return vd(512,(i,e)=>{let t=i.createRadialGradient(e*.5,e*.45,0,e*.5,e*.48,e*.52);t.addColorStop(0,"rgba(255, 192, 94, 0.75)"),t.addColorStop(.3,"rgba(255, 150, 46, 0.26)"),t.addColorStop(.58,"rgba(146, 76, 20, 0.08)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=t,i.fillRect(0,0,e,e)})}var em=WA();em.repeat.set(2.4,3);var YA=qA();YA.repeat.set(1.4,4.6);var $A=XA();$A.repeat.set(6,8);var tm=jA();tm.wrapS=tm.wrapT=qt;var nm=new Ot({map:tm,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Sr,toneMapped:!1}),qi=new Ce(new Hr(1,1),nm);qi.name="doorEditorialAura";qi.renderOrder=-5;qi.visible=!1;rt.add(qi);var _c=[],im=[],Vu=[],KA=[],Wu=[],Ov=[],ta=[],GM=new K("#07090f"),ZA=new K("#6b4f28"),JA=new K("#d9a94f"),QA=new K("#201307"),e1=new K("#2d1b08"),t1=new K("#c9973f"),n1=new K("#ffd76a"),ad={stone:{hero:new K("#6e7d92"),meet:new K("#3a4048")},dark:{hero:new K("#4c5666"),meet:new K("#252b33")},granite:{hero:new K("#2a2724"),meet:new K("#22201e")},medal:{hero:new K("#c9973f"),meet:new K("#c9973f")}},i1=new K(13951218),r1=new K(15265526),o1=new K(7242140),s1=new K(9081763);function Hv(i){return i==="stone_dark"?"dark":i==="granite"?"granite":"stone"}var Xu=null,qu=null,ju=null,Go=-1.15,ha=1.15,Vo=0;{let i=GE(),e=i.group;Uo=e,e.rotation.x=-Math.PI/2,Xu=i.pivotL,qu=i.pivotR,ju=i.glowMat,e.updateMatrixWorld(!0);let t=new ft().setFromObject(e);if(!t.isEmpty()){let n=new ft;e.traverse(a=>{a.userData.role==="leaf"&&n.expandByObject(a)});let o=(n.isEmpty()?t:n).getCenter(new S);e.position.sub(o),e.updateMatrixWorld(!0);let s=t.getSize(new S);br={width:Math.max(s.x,.001),depth:Math.max(s.z,.001)},Vo=Math.max(s.y,.001),Go=t.min.y-o.y,ha=t.max.y-o.y,Ks={footprint:br,localHeight:Vo,bottomOffset:Go,topOffset:ha},fi=e,Ed(),fi=null}e.traverse(n=>{if(!n.isMesh||!n.material)return;let r=n.material;if(!("metalness"in r))return;let o=n.userData.role,s=o==="leaf",a=o==="glow",c=o==="facade",l=o==="medal",u=o==="frame",d=!!n.userData.glbMat;if(c&&KA.push(n),(n.userData.role==="interior"||n.userData.role==="glow")&&Wu.push(n),s){Ov.includes(n)||Ov.push(n);let f=n.userData.matName||"";if(f!=="bronze_dark"&&!d&&(r.map=null,r.bumpMap=null,r.bumpScale=0),!n.isInstancedMesh&&f!=="bronze_dark"&&n.geometry&&!n.userData.edgeLinesAdded){let h=new Ti({color:1444611,transparent:!0,opacity:.42,depthTest:!0,depthWrite:!1}),g=new fr(new Ds(n.geometry,38),h);g.name=`${n.name}_edgeLines`,g.renderOrder=3,n.add(g),im.push(h),n.userData.edgeLinesAdded=!0}}if((c||u)&&n.geometry&&!n.userData.edgeLinesAdded){let f=Hv(n.userData.matName||"stone"),h=f==="dark"?.22:f==="granite"?.28:.12,g=new Ti({color:f==="stone"?3945255:1117449,transparent:!0,opacity:h,depthTest:!0,depthWrite:!1}),x=new fr(new Ds(n.geometry,36),g);x.name=`${n.name}_stoneEdges`,x.renderOrder=2,n.add(x),Vu.push({m:g,baseOpacity:h}),n.userData.edgeLinesAdded=!0}if(a){r.transparent=!0,r.opacity=0,r.depthWrite=!1,r.depthTest=!0,r.side=Ft,r.blending=Sr,r.needsUpdate=!0;return}if(r.side=nn,d){r.color&&r.color.set("#ffffff"),r.vertexColors=!1;let f=(n.userData.matName||"").toLowerCase();if((f.includes("farol")||f.includes("globo"))&&(r.envMapIntensity=Math.max(r.envMapIntensity??1,1.15)),!ta.some(g=>g.m===r)){let g=f.includes("granite")?"granite":f.includes("farol")||f.includes("placa")?"dark":"stone";ta.push({m:r,tone:g})}uc.includes(r)||uc.push(r),to.includes(r)||to.push(r),r.needsUpdate=!0;return}if(s)if(!0){if(r.color.copy(GM),r.metalness=.12,r.roughness=.92,r.envMapIntensity=.12,r.emissive||(r.emissive=new K),r.emissive.set("#000000"),r.emissiveIntensity=0,!_c.some(f=>f.m===r)){let f=n.userData.matName||"",h=f==="bronze_dark"?"dark":f==="bronze_matte"?"base":"orn";_c.push({m:r,tone:h})}}else r.color.set("#ffd76a"),r.metalness=1,r.roughness=.22,r.envMapIntensity=1.3,r.emissive||(r.emissive=new K),r.emissive.set("#3d2508"),r.emissiveIntensity=.05;else if(l)r.color.set("#c9973f"),r.metalness=1,r.roughness=.35,r.envMapIntensity=.9,r.emissive||(r.emissive=new K),r.emissive.set("#000000"),r.emissiveIntensity=0;else if(!0){let f=Hv(n.userData.matName||"stone"),h=ad[f]||ad.stone;r.color.copy(h.hero),r.metalness=f==="granite"?.1:.04,r.roughness=f==="granite"?.68:.86,r.map=em,r.bumpMap=em,r.bumpScale=f==="dark"?.02:.04,r.envMapIntensity=f==="granite"?.2:.26,r.emissive||(r.emissive=new K),r.emissive.set("#000000"),r.emissiveIntensity=0,ta.some(g=>g.m===r)||ta.push({m:r,tone:f})}else r.color.set("#0d0f16"),r.metalness=.15,r.roughness=.75,r.envMapIntensity=.3,r.emissive||(r.emissive=new K),r.emissive.set("#000000"),r.emissiveIntensity=0;r.needsUpdate=!0,uc.includes(r)||uc.push(r),to.includes(r)||to.push(r)}),rt.visible=!0}var zv=new K("#2e3741"),a1=new K("#5c6874"),c1=new K("#232a32"),l1=new K("#9f6118"),u1=new K("#d9a23a"),d1=new K("#f2d16a"),f1=new K("#d6a030"),kv=new K("#090502"),VM=new K("#24251e"),h1=new K("#f1f0e7"),p1=new K("#211706"),m1=new K("#05070a"),g1=new K("#39434e");function pc(i,e,t){let n=F.clamp((t-i)/Math.max(e-i,1e-6),0,1);return n*n*(3-2*n)}function x1(i,e,t=!1,n=0){if(!t||e<-.86||e>.84||n<-.15||n>.24)return 0;let r=pc(-.86,-.72,e)*(1-pc(.74,.86,e));return F.clamp(.86+.14*r,0,1)}function _1(i,e=!1,t=new K){let n=i.x,r=i.y,o=i.z,s=Math.abs(n),a=r<-.62||r<-.48&&s>.42,c=r>.82,l=s>.47&&s<.86&&r>-.64&&r<.84,u=x1(n,r,e,o);if(e){let f=F.clamp(.42+.34*(r+.85)/1.7+(n>0?.03:0),0,.86);t.copy(l1).lerp(u1,f),t.lerp(f1,.16),t.lerp(d1,.16+.1*u);let h=(1-pc(0,.035,s))*pc(-.7,-.54,r)*(1-pc(.64,.82,r));return t.lerp(kv,h*.18),.94}let d=F.clamp(.24+.18*(r+.9)/1.8+.05*(1-Math.min(s,1)),0,.46);return t.copy(zv).lerp(a1,d),u>.01&&t.lerp(g1,.62),l&&t.lerp(zv,.38),c&&t.lerp(kv,.3),a&&t.lerp(c1,.78),u>.01?.16:.08}function y1(i="frame"){let e=new an({color:VM.clone(),vertexColors:!0,metalness:.1,roughness:.82,envMapIntensity:.72,emissive:0,emissiveIntensity:0,transparent:!0,opacity:0,depthWrite:!0,side:Ft});return e.userData.bcchKind=i,e.customProgramCacheKey=()=>`bcch-door-openable-recolor-v16-${i}`,e}function Lu(i,e=0,t=0){if(!i.length)return null;let n=new Map;for(let o of i){let s=o[0].mat;n.has(s)||n.set(s,[]),n.get(s).push(o)}let r=o=>{let s=!!o[0]?.mat?.map,a=new Float32Array(o.length*9),c=new Float32Array(o.length*9),l=new Float32Array(o.length*6),u=s?null:new Float32Array(o.length*9),d=new Float32Array(o.length*3),f=!1,h=0,g=0,x=0,p=0,m=0;for(let _ of o)for(let M of _)a[h++]=M.x-e,a[h++]=M.y,a[h++]=M.z-t,c[g++]=M.nx,c[g++]=M.ny,c[g++]=M.nz,M.uv?(l[x++]=M.uv.u,l[x++]=M.uv.v,f=!0):(l[x++]=0,l[x++]=0),u&&(u[p++]=M.r,u[p++]=M.g,u[p++]=M.b),d[m++]=M.mask;let y=new Ve;return y.setAttribute("position",new Re(a,3)),y.setAttribute("normal",new Re(c,3)),f&&y.setAttribute("uv",new Re(l,2)),u&&y.setAttribute("color",new Re(u,3)),y.setAttribute("bcchDoorMask",new Re(d,1)),y.computeBoundingSphere(),y};if(n.size===1){let[o,s]=[...n.entries()][0];return{geometry:r(s),material:o}}return[...n.entries()].map(([o,s])=>({geometry:r(s),material:o}))}function E1(i,e){i.transparent=!0,(i.opacity===void 0||i.opacity===1)&&(i.opacity=0),i.depthWrite=!0,i.userData.bcchKind=e,i.userData.bcchIsGlb=!!i.userData.bcchIsGlb||i.userData.bcchFromGlb===!0,i.needsUpdate=!0}function v1(i,e){let t=i&&/globo/i.test(i.name||""),n=i&&(e==="leaf"||t)?i.clone():i||y1(e);if(n.userData.bcchFromGlb=!!i,E1(n,e),i){n.color&&n.color.set("#ffffff"),n.vertexColors=!1,n.envMapIntensity=Math.max(n.envMapIntensity??1,1.15);let r=(n.name||"").toLowerCase();if(r==="globo")n.emissive&&n.emissive.set("#ffe7bc"),n.emissiveIntensity=3.2,n.envMapIntensity=1.4;else if(n.metalness>=.9){let o={"material.002":.31,laton_farol:.4,perlas:.3}[r];n.roughness=o??.3,n.metalness=.35,n.envMapIntensity=2,n.emissive&&(n.emissive.set("#2a1a05"),n.emissiveIntensity=0)}n.needsUpdate=!0}return n}function M1(i,e,t){if(t&&e==="leaf"&&i.color&&(i.userData.litColor=new K("#e8b45a"),i.userData.litEnv=2,i.userData.litEmissive=new K("#3a2408"),i.userData.litEmissiveIntensity=.5,i.color.set("#2a1c0d"),i.envMapIntensity=.4,i.emissive&&(i.emissive.set("#1a0f04"),i.emissiveIntensity=.12)),t&&e==="frame"&&i.color){let n=(i.name||"").toLowerCase();n.includes("farol")||n.includes("globo")||n.includes("laton")||(i.userData.litColor=new K("#ffffff"),i.userData.litEnv=Math.max(i.envMapIntensity??1,1.15),i.color.setRGB(.3,.3,.3),i.envMapIntensity=.32)}}function b1(i,e,t,n){if(e.attributes.position?.count>0){let r=n==="leaf"||n==="medal",o=new Ti({color:r?1181699:328707,transparent:!0,opacity:0,depthTest:!0,depthWrite:!1}),s=new fr(new Ds(e,r?26:34),o);s.name=`${t}_edgeLines`,s.renderOrder=6,i.add(s),Jp.push({m:o,baseOpacity:r?.22:.15,kind:n})}}function T1(i,e,t="frame",n=null){if(!i)return null;let r=v1(n,t),o=new Ce(i,r);return o.name=e,o.renderOrder=5,M1(r,t,n),o.userData.role=t==="frame"?"frame":t,o.userData.glbMat=n?n.name||"glb":null,o.userData.matName=n?n.name||"glb":o.userData.matName||"",b1(o,i,e,t),uc.push(r),Zp.push(r),t==="aperture"&&GA.push(r),o}var Cn={axisX:-.0153,slabZ:[-.34,-.14],slabY:[-.9267,.8333],slabX:1,ballY:.0986,pilasterInnerX:.5053,gap:.02,splay:.06},pt=(i,e,t,n,r,o,s,a)=>({x:i,y:e,z:t,nx:n,ny:r,nz:o,uv:s||null,mat:a,r:0,g:0,b:0,mask:0}),Pu=new S,Iu=new S,S1=i=>Math.abs(i-Cn.slabZ[0])<.003||Math.abs(i-Cn.slabZ[1])<.003;function w1(i,e){let t=[],n=[],r=[];return i.updateMatrixWorld(!0),i.traverse(o=>{if(!o.isMesh||!o.geometry)return;let s=o.geometry,a=s.attributes.position,c=s.attributes.normal;if(!a||!c)return;let l=s.attributes.uv||null,u=new Pe().getNormalMatrix(o.matrixWorld),d=/Puerta_Izquierda/i.test(o.name),f=/Puerta_Derecha/i.test(o.name),h=o.material||null,g=s.index,x=g?g.count/3:a.count/3;for(let p=0;p<x;p++){let y=(g?[g.getX(p*3),g.getX(p*3+1),g.getX(p*3+2)]:[p*3,p*3+1,p*3+2]).map(_=>(Pu.fromBufferAttribute(a,_).applyMatrix4(o.matrixWorld).sub(e),Iu.fromBufferAttribute(c,_).applyMatrix3(u).normalize(),pt(Pu.x,Pu.y,Pu.z,Iu.x,Iu.y,Iu.z,l?{u:l.getX(_),v:l.getY(_)}:null,h)));if(d){n.push(y);continue}if(f){r.push(y);continue}y.every(_=>S1(_.z))||t.push(y)}}),{staticTris:t,leftTris:n,rightTris:r}}function A1(i){let e=(r,o)=>{let s=r.map(a=>a[o]);return Math.max(...s)-Math.min(...s)},t=(r,o)=>{let s=1/0,a=-1/0,c=[];for(let u of r)if(o(u)){c.push(u);for(let d of u)s=Math.min(s,d.x),a=Math.max(a,d.x)}if(!c.length)return 0;let l=-(s+a)*.5;if(Math.abs(l)>1e-4)for(let u of c)for(let d of u)d.x+=l;return l};return{cornice:t(i,r=>r.every(o=>o.y>=Cn.slabY[1]+.002)&&(e(r,"x")>.5||e(r,"z")>.5)),capitals:t(i,r=>r.every(o=>o.y>=.629&&o.y<=.845&&Math.abs(o.x)<.53)),steps:t(i,r=>r.every(o=>o.y<=-.7028&&o.z>=-.27))}}function Gv(i,e){let t=e<0?1/0:-1/0;for(let n of i)for(let r of n)Math.abs(r.y-Cn.ballY)<.07||(t=e<0?Math.min(t,r.x):Math.max(t,r.x));return t}function Vv(i,e,t){let n=[],r=[];for(let o of i)(o.some(a=>t<0?a.x<e-1e-4:a.x>e+1e-4)?r:n).push(o);return{keep:n,medal:r}}function Wv(i,e,t,n){let r=new ft;r.makeEmpty();for(let E of e)for(let b of E)r.expandByPoint(P1.set(b.x,b.y,b.z));if(r.isEmpty())return;let o=r.getSize(new S),s=Math.min(o.x,o.y)*.5,a=Math.max(o.z,.02),c=(r.min.y+r.max.y)*.5,l=t<0?n.edgeL+n.leaves-Cn.gap:n.edgeR+n.leaves+Cn.gap,u=t*Cn.pilasterInnerX,d=(l+u)*.5,f=Cn.slabZ[1],h=f+a,g=28,x=E=>Array.from({length:g},(b,U)=>{let B=U/g*Math.PI*2;return new S(d+Math.cos(B)*s,c+Math.sin(B)*s,E)}),p=x(h),m=x(f),y=new S(d,c,h),_=new S(d,c,f),M=new S(0,0,1),C=new S(0,0,-1);for(let E=0;E<g;E++){let b=(E+1)%g;i.push([pt(y.x,y.y,y.z,M.x,M.y,M.z),pt(p[E].x,p[E].y,p[E].z,M.x,M.y,M.z),pt(p[b].x,p[b].y,p[b].z,M.x,M.y,M.z)]),i.push([pt(_.x,_.y,_.z,C.x,C.y,C.z),pt(m[b].x,m[b].y,m[b].z,C.x,C.y,C.z),pt(m[E].x,m[E].y,m[E].z,C.x,C.y,C.z)]);let U=new S(p[E].x-d,p[E].y-c,0).normalize(),B=new S(p[b].x-d,p[b].y-c,0).normalize();i.push([pt(m[E].x,m[E].y,m[E].z,U.x,U.y,U.z),pt(p[b].x,p[b].y,p[b].z,B.x,B.y,B.z),pt(p[E].x,p[E].y,p[E].z,U.x,U.y,U.z)]),i.push([pt(m[E].x,m[E].y,m[E].z,U.x,U.y,U.z),pt(m[b].x,m[b].y,m[b].z,B.x,B.y,B.z),pt(p[b].x,p[b].y,p[b].z,B.x,B.y,B.z)])}let w=h+a*.35,A=x(w).map(E=>E.sub(new S(d,c,0)).multiplyScalar(.55).add(new S(d,c,0))),L=new S(d,c,w);for(let E=0;E<g;E++){let b=(E+1)%g;i.push([pt(L.x,L.y,L.z,M.x,M.y,M.z),pt(A[E].x,A[E].y,A[E].z,M.x,M.y,M.z),pt(A[b].x,A[b].y,A[b].z,M.x,M.y,M.z)]);let U=new S(A[E].x-d,A[E].y-c,0).normalize(),B=new S(A[b].x-d,A[b].y-c,0).normalize(),ie=new S(A[E].x,A[E].y,h),P=new S(A[b].x,A[b].y,h);i.push([pt(ie.x,ie.y,ie.z,U.x,U.y,U.z),pt(A[b].x,A[b].y,A[b].z,B.x,B.y,B.z),pt(A[E].x,A[E].y,A[E].z,U.x,U.y,U.z)]),i.push([pt(ie.x,ie.y,ie.z,U.x,U.y,U.z),pt(P.x,P.y,P.z,B.x,B.y,B.z),pt(A[b].x,A[b].y,A[b].z,B.x,B.y,B.z)])}}function R1(i,e,t){let n=Gv(i,-1),r=Gv(e,1),o=Vv(i,n,-1),s=Vv(e,r,1);i.length=0,i.push(...o.keep),e.length=0,e.push(...s.keep);let a=[];t.leaves=-(n+r)*.5;let c={edgeL:n,edgeR:r,leaves:t.leaves};Wv(a,o.medal,-1,c),Wv(a,s.medal,1,c);for(let h of[i,e])for(let g of h)for(let x of g)x.x+=t.leaves;n+=t.leaves,r+=t.leaves;let l=1/0,u=-1/0;for(let h of[i,e])for(let g of h)for(let x of g)l=Math.min(l,x.z),u=Math.max(u,x.y);let d=n-Cn.gap,f=r+Cn.gap;return{edgeL:n,edgeR:r,backZ:l,top:u,openL:d,openR:f,medalTris:a,shifts:t}}function C1(i,e,t){let n=i,r=e,o=new ke,s=new ke;return o.name="Puerta_bcch_LeftPivot",s.name="Puerta_bcch_RightPivot",o.position.set(n,0,t),s.position.set(r,0,t),o.userData.openSign=1,s.userData.openSign=-1,{pivotL:o,pivotR:s}}function L1(i,e){let t=Cn.splay,n=e.openL,r=e.openR,[o,s]=Cn.slabZ,[a,c]=Cn.slabY,l=Cn.slabX,u=(f,h,g,x)=>{let p=[f,h,g,x].map(y=>new S(...y)),m=new S().crossVectors(new S().subVectors(p[1],p[0]),new S().subVectors(p[2],p[0])).normalize();i.push([pt(p[0].x,p[0].y,p[0].z,m.x,m.y,m.z),pt(p[1].x,p[1].y,p[1].z,m.x,m.y,m.z),pt(p[2].x,p[2].y,p[2].z,m.x,m.y,m.z)],[pt(p[0].x,p[0].y,p[0].z,m.x,m.y,m.z),pt(p[2].x,p[2].y,p[2].z,m.x,m.y,m.z),pt(p[3].x,p[3].y,p[3].z,m.x,m.y,m.z)])},d=f=>{let h=f*l,g=f<0?n:r,x=g+f*t,p=[h,s],m=[g,s],y=[x,o],_=[h,o],M=(C,w)=>f<0?u([C[0],a,C[1]],[w[0],a,w[1]],[w[0],c,w[1]],[C[0],c,C[1]]):u([w[0],a,w[1]],[C[0],a,C[1]],[C[0],c,C[1]],[w[0],c,w[1]]);M(p,m),M(m,y),M(y,_),M(_,p),f<0?(u([p[0],c,p[1]],[m[0],c,m[1]],[y[0],c,y[1]],[_[0],c,_[1]]),u([_[0],a,_[1]],[y[0],a,y[1]],[m[0],a,m[1]],[p[0],a,p[1]])):(u([m[0],c,m[1]],[p[0],c,p[1]],[_[0],c,_[1]],[y[0],c,y[1]]),u([y[0],a,y[1]],[_[0],a,_[1]],[p[0],a,p[1]],[m[0],a,m[1]]))};d(-1),d(1),u([n-t,a,o],[r+t,a,o],[r,a,s],[n,a,s])}var Xv=2e4,Du=new K,P1=new S;async function I1(i,e,t,n){let r=async(o,s)=>{for(let a=0;a<o.length;a+=Xv){let c=Math.min(a+Xv,o.length);for(let l=a;l<c;l++){let u=o[l];for(let d=0;d<u.length;d++){let f=u[d];f.mask=_1(f,s,Du),f.r=Du.r,f.g=Du.g,f.b=Du.b}}c<o.length&&await Di()}};await r(i,!1),await r(e,!0),await r(t,!0),await r(n,!0)}function Uu(i,e,t){if(!i)return[];let n=Array.isArray(i)?i:[i];return n.map((r,o)=>T1(r.geometry,n.length>1?`${e}_${o}`:e,t,r.material)).filter(Boolean)}async function D1(i,e,t,n){let{staticTris:r,leftTris:o,rightTris:s,medalTris:a,leaves:c}=n,l=c.edgeL,u=c.edgeR,d=c.backZ,f=Uu(Lu(r),"Puerta_bcch_frame","frame");await Di();let h=Uu(Lu(o,l,d),"Puerta_bcch_left_leaf","leaf");await Di();let g=Uu(Lu(s,u,d),"Puerta_bcch_right_leaf","leaf");await Di();let x=Uu(Lu(a),"Puerta_bcch_medals","medal");for(let p of f)i.add(p);for(let p of x)i.add(p);for(let p of h)e.add(p);for(let p of g)t.add(p);i.add(e,t)}async function U1(i,e,t){if(!Qp(t))throw new Error("El GLB de la puerta no contiene geometr\xEDa utilizable");let n=new St;n.name="Puerta_bcch_Openable";let r=e.clone();r.x+=Cn.axisX,i.updateMatrixWorld(!0);let{staticTris:o,leftTris:s,rightTris:a}=w1(i,r);if(!s.length||!a.length)throw new Error("El GLB de la puerta no contiene las dos hojas");await Di();let c=A1(o),l=R1(s,a,c);L1(o,l),await Di(),await I1(o,s,a,l.medalTris);let{pivotL:u,pivotR:d}=C1(l.edgeL,l.edgeR,l.backZ);return await D1(n,u,d,{staticTris:o,leftTris:s,rightTris:a,medalTris:l.medalTris,leaves:l}),n.add(u,d),od=u,sd=d,n.userData.bcchDoor={hingeL:l.edgeL,hingeR:l.edgeR,hingeZ:l.backZ,edgeL:l.edgeL,edgeR:l.edgeR,leafTop:l.top,openL:l.openL,openR:l.openR,shifts:c},n}var Yu="puerta-v7b-fix.glb";console.info("[puerta] cargando GLB \u2192",Yu,"\xB7 build","2026-12-29T17:00");var rm=Promise.resolve();function qv(){return Uo?(Xi&&(Kn.remove(Xi),Xi=null),od=null,sd=null,Ks&&(br=Ks.footprint,Vo=Ks.localHeight,Go=Ks.bottomOffset,ha=Ks.topOffset),Uo.parent||Kn.add(Uo),fi=Uo,Ed(),Ct.vis=-1,Ct.colorT=-1,Ct.crossT=-1,Ct.scatter=-1,Ct.exitT=-1,Ct.fade=-1,gc?gd({root:Kn}):Promise.resolve()):Promise.resolve()}Nm.load(Yu,i=>{let e=new ft().setFromObject(i.scene),t=e.getCenter(new S);rm=U1(i.scene,t,e).then(n=>{n.visible=!1,Xi=n;let r=VA(n);if(!r||r.isEmpty())throw new Error("El GLB de la puerta no contiene geometr\xEDa utilizable");Kn.add(n),Ct.vis=-1,Ct.colorT=-1,Ct.crossT=-1,Ct.scatter=-1,Ct.exitT=-1,Ct.fade=-1,rt.visible=!0}).catch(n=>(console.warn("No se pudo construir "+Yu+"; se usa la puerta procedural:",n),qv()))},void 0,i=>{console.warn("No se pudo cargar "+Yu+"; se usa la puerta procedural:",i),rm=qv()});var N1=new Ya,Po=Y.coin,wp=-1,WM=0,XM=0,yc=0,pa=0,qM=0,jM=0,Md=!1,om=0,sm=0,cd=0,ld=0;function Fm(i,e){let t=_n();WM=i/t.width*2-1,XM=e/t.height*2-1,Md&&(cd+=(i-om)*.005,ld+=(e-sm)*.005,om=i,sm=e)}function bd(i,e){Md=!0,om=i,sm=e,ua===1&&(document.body.style.cursor="grabbing")}function Td(){Md=!1,document.body.style.cursor==="grabbing"&&(document.body.style.cursor="")}var Bm=i=>!!(i.target&&i.target.closest&&i.target.closest("a, button, .signal-card, #quotePanel, #timelineContainer, .closing-cta, .jargon-term, .voice-explorer, .voice-card, .voice-detail, .voice-profile-panel"));window.addEventListener("pointermove",i=>{i.pointerType==="touch"||Bm(i)||(qM=i.clientX,jM=i.clientY,Fm(i.clientX,i.clientY))});var Qr=null;window.addEventListener("pointerdown",i=>{if(!Bm(i)){if(i.pointerType==="touch"){Qr={id:i.pointerId,x:i.clientX,y:i.clientY,at:performance.now()};return}bd(i.clientX,i.clientY,i)}});window.addEventListener("pointerup",i=>{if(Qr&&i.pointerType==="touch"&&i.pointerId===Qr.id){let e=i.clientX-Qr.x,t=i.clientY-Qr.y,n=e*e+t*t<100&&performance.now()-Qr.at<600;Qr=null,n&&!Bm(i)&&bd(i.clientX,i.clientY,i)}Td()});window.addEventListener("pointercancel",()=>{Qr=null,Td()});window.addEventListener("blur",Td);document.addEventListener("visibilitychange",Td);var Nu=new S,un=(window.QUOTES||[]).slice(),$n=new St;lt.add($n);var YM=Math.max(un.length,0),Ln=YM||1,$u=new Float32Array(Ln*3),ia=new Float32Array(Ln*3),ra=new Float32Array(Ln*3),oa=new Float32Array(Ln*3),sa=new Float32Array(Ln*3),Vi=new Float32Array(Ln*3),jv=new Int16Array(Ln),Yv=new Int16Array(Ln),no=Y.room?.swarm??{},An=Y.door?.funnel??null,ud=An?new Float32Array(Ln*2):null,jn=An?new S:null,$v=An?new Ee:null,Kv=new S,Ap=new Float32Array(Ln).fill(1),Om=new K(16766826),Hm=new K(9090296),zm=new K(13620964);function km(i,e){if(!e||e===1)return i;let t=.299*i.r+.587*i.g+.114*i.b;return new K(F.clamp(t+(i.r-t)*e,0,1),F.clamp(t+(i.g-t)*e,0,1),F.clamp(t+(i.b-t)*e,0,1))}var F1=km(Om,no.chroma),B1=km(Hm,no.chroma),O1=km(zm,no.chroma);for(let i=0;i<Ln;i++){let e=un[i],t=e?e.label:"neutral",n=O1;t==="hawkish"?n=F1:t==="dovish"&&(n=B1),Vi[i*3+0]=n.r,Vi[i*3+1]=n.g,Vi[i*3+2]=n.b;let r=i/Ln*Math.PI*2+(Pt(i,1)-.5)*.5,o=2.1+Pt(i,2)*1.5,s=(Pt(i,3)-.5)*1.6,a=Math.cos(r)*o,c=s,l=Math.sin(r)*o;ia[i*3+0]=a,ia[i*3+1]=c,ia[i*3+2]=l,$u[i*3+0]=a,$u[i*3+1]=c,$u[i*3+2]=l;let u=Pt(i,4)*Math.PI*2,d=3.8+Pt(i,5)*5.5;ra[i*3+0]=Math.cos(u)*d,ra[i*3+1]=(Pt(i,6)-.5)*6.5,ra[i*3+2]=(Pt(i,7)-.5)*4.5-1,An&&(ud[i*2]=(An.cx??0)+(Pt(i,8)-.5)*2*(An.halfW??.42),ud[i*2+1]=(An.cy??1.3)+(Pt(i,9)-.5)*2*(An.halfH??.85))}function $M(){let i=Ja();if(!i)return;let e=vu(),t=e?(i.neutral/e*100).toFixed(1).replace(".",Sn):null,n={filas:at(i.filas),filasValidas:e?at(e):null,relevantesAnalizables:i.relevantesAnalizables==null?null:at(i.relevantesAnalizables),irrelevantesAnalizables:i.irrelevantesAnalizables==null?null:at(i.irrelevantesAnalizables),reuniones:at(i.reuniones),actores:at(i.actores),anios:String(hp.length),neutralPct:t?`${t}\u2009%`:null};document.querySelectorAll("[data-corpus-stat]").forEach(r=>{let o=n[r.dataset.corpusStat];o&&(r.textContent=o)})}$M();wn($M);function H1(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.85)"),t.addColorStop(.7,"rgba(255,255,255,0.2)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle="#fff",e.fillRect(0,0,64,64),e.globalCompositeOperation="destination-in",e.fillStyle=t,e.fillRect(0,0,64,64);let n=new wo(i);return n.colorSpace=tt,n}var Rp=null;function Sd(){return Rp||(Rp=H1()),Rp}var Tr=new Ve;Tr.setAttribute("position",new Re($u,3));Tr.setAttribute("color",new Re(new Float32Array(Vi),3));Tr.boundingSphere=new Tt(new S,12);var KM=.14,Gm=new hr({size:KM,sizeAttenuation:!0,vertexColors:!0,map:Sd(),transparent:!0,alphaTest:.06,opacity:.82,blending:Sr,depthTest:!0,depthWrite:!1,fog:!1}),ZM=new Oi(Tr,Gm);$n.add(ZM);var $r={roomWarm:-1,voiceFocusMix:-1,quoteStageMix:-1,focusName:null,activeQuoteIndex:-1},Rn=Y.room?.orbit??{},Ho=Math.max(0,Rn.count??12),zo=Math.max(2,Rn.trail??58),wc=Ho*zo,am=[];{let i={hawkish:[],dovish:[],neutral:[]};un.forEach((t,n)=>{let r=["hawkish","dovish","neutral"].includes(t?.label)?t.label:"neutral";i[r].push(n)});let e=["hawkish","dovish","neutral"];for(let t=0;am.length<Ho&&t<Ho*3;t++){let n=i[e[t%3]];if(!n.length)continue;let r=Math.floor(t/3),o=n[Math.round((r+.5)*(n.length/Math.max(1,Math.ceil(Ho/3))))%n.length];o!=null&&am.push(o)}}var hi=new St;hi.name="roomOrbitals";hi.position.set(Y.room?.figure?.x??0,0,Y.room?.figure?.z??-4.8);hi.visible=!1;lt.add(hi);var Wo=am.map((i,e)=>{let t=Rn.minRadius??.46,n=t+Pt(e,11)*((Rn.maxRadius??.95)-t),r=F.degToRad((Pt(e,12)-.5)*2*(Rn.tilt??34));return{quoteIndex:i,radius:n,ecc:.86+Pt(e,13)*.26,y:(Rn.minY??.26)+Pt(e,14)*((Rn.maxY??1.14)-(Rn.minY??.26)),tilt:r,node:Pt(e,15)*Math.PI*2,phase:Pt(e,16)*Math.PI*2,speed:(Rn.speed??.24)/Math.pow(n/.6,1.15)*(Pt(e,17)>.5?1:-1),bob:.05+Pt(e,18)*.07}}),Ku=new Float32Array(wc*3),Zu=new Float32Array(wc*3),cm=new Float32Array(wc),lm=new Float32Array(wc),JM=new Float32Array(wc);Wo.forEach((i,e)=>{let t=un[i.quoteIndex],n=["hawkish","dovish","neutral"].includes(t?.label)?t.label:"neutral",r=n==="hawkish"?Om:n==="dovish"?Hm:zm,o=n==="neutral"?Rn.neutralDim??.78:1;for(let s=0;s<zo;s++){let a=e*zo+s;if(Zu[a*3+0]=r.r*o,Zu[a*3+1]=r.g*o,Zu[a*3+2]=r.b*o,JM[a]=e,s===0)cm[a]=Rn.headSize??.175,lm[a]=1;else{let c=1-(s-1)/Math.max(1,zo-2);cm[a]=(Rn.tailSize??.095)*(.34+.66*c),lm[a]=Math.pow(c,1.65)*.72}}});var co=new Ve;co.setAttribute("position",new Re(Ku,3));co.setAttribute("aColor",new Re(Zu,3));co.setAttribute("aSize",new Re(cm,1));co.setAttribute("aFade",new Re(lm,1));co.setAttribute("aOwner",new Re(JM,1));co.boundingSphere=new Tt(new S(0,.7,0),2.4);var Xo=new cn({uniforms:{uMap:{value:Sd()},uOpacity:{value:0},uScale:{value:450},uFocus:{value:-1}},vertexShader:`
    attribute float aSize;
    attribute float aFade;
    attribute float aOwner;
    attribute vec3 aColor;
    uniform float uScale;
    uniform float uFocus;
    varying vec3 vColor;
    varying float vFade;
    void main() {
      /* 1.0 solo en el fragmento con la cita activa (hover / fijada) */
      float focus = 1.0 - step(0.5, abs(aOwner - uFocus));
      vColor = mix(aColor, min(aColor * 1.55 + 0.16, vec3(1.0)), focus);
      vFade = aFade * (1.0 + 0.45 * focus);
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = aSize * (1.0 + 0.35 * focus) * (uScale / max(-mv.z, 0.001));
      gl_Position = projectionMatrix * mv;
    }
  `,fragmentShader:`
    uniform sampler2D uMap;
    uniform float uOpacity;
    varying vec3 vColor;
    varying float vFade;
    void main() {
      float a = texture2D(uMap, gl_PointCoord).a * vFade * uOpacity;
      if (a < 0.004) discard;
      gl_FragColor = vec4(vColor, a);
      /* Un ShaderMaterial no aplica solo el tone mapping ni la conversi\xF3n
         de espacio de color: sin estas dos l\xEDneas el oro y el azul de las
         estelas no coincidir\xEDan con los de la nube de part\xEDculas. */
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,transparent:!0,depthTest:!0,depthWrite:!1,blending:Sr}),Vm=new Oi(co,Xo);Vm.frustumCulled=!1;hi.add(Vm);var so=110,lo=new Ve,Io=new Float32Array(so*3),Ju=new Float32Array(so*3),um=new Float32Array(so),dm=new Float32Array(so);for(let i=0;i<so;i++){let e=Om;if(Ju[i*3]=e.r,Ju[i*3+1]=e.g,Ju[i*3+2]=e.b,i===0)um[i]=.17,dm[i]=1;else{let t=1-(i-1)/Math.max(1,so-2);um[i]=.095*(.34+.66*t),dm[i]=Math.pow(t,1.7)*.7}}lo.setAttribute("position",new Re(Io,3));lo.setAttribute("aColor",new Re(Ju,3));lo.setAttribute("aSize",new Re(um,1));lo.setAttribute("aFade",new Re(dm,1));lo.setAttribute("aOwner",new Re(new Float32Array(so).fill(-99),1));lo.boundingSphere=new Tt(new S(0,1,0),14);var ro=Xo.clone();ro.uniforms.uMap.value=Sd();ro.uniforms.uOpacity.value=0;ro.uniforms.uFocus.value=-1;var sc=document.getElementById("heraldBloom"),z1=document.getElementById("heraldCompanionNeutral"),k1=document.getElementById("heraldCompanionDovish"),No=new S,Cp=document.querySelector("#stagePipeline .pipe-header h2 em"),Lp=document.querySelector("#stagePipeline .demo-mark--hawk"),Ec=new Oi(lo,ro);Ec.frustumCulled=!1;Ec.visible=!1;lt.add(Ec);var Zr=28;function Zv(i,e){let t=new Ve,n=new Float32Array(Zr*3),r=new Float32Array(Zr*3),o=new Float32Array(Zr),s=new Float32Array(Zr),a=new Float32Array(Zr).fill(-99);for(let u=0;u<Zr;u++){let d=1-u/Math.max(1,Zr-1),f=u*3;r[f]=i.r,r[f+1]=i.g,r[f+2]=i.b,o[u]=u===0?.23:.085*(.35+.65*d),s[u]=u===0?1.2:Math.pow(d,1.6)*.78}t.setAttribute("position",new Re(n,3)),t.setAttribute("aColor",new Re(r,3)),t.setAttribute("aSize",new Re(o,1)),t.setAttribute("aFade",new Re(s,1)),t.setAttribute("aOwner",new Re(a,1)),t.boundingSphere=new Tt(new S,16);let c=Xo.clone();c.uniforms.uMap.value=Sd(),c.uniforms.uOpacity.value=0,c.uniforms.uFocus.value=-1;let l=new Oi(t,c);return l.frustumCulled=!1,l.visible=!1,lt.add(l),{geometry:t,material:c,points:l,positions:n,head:new S,trail:new S,bloomEl:e,offset:{x:0,y:0,z:0,opacity:0},trailOffset:{x:0,y:0,z:0,opacity:0}}}var G1=[Zv(zm,z1),Zv(Hm,k1)],aa=0,oo=0,fm=new S,Fu=new S,vr=new S,QM=new S,hm=new S,eb=new S,vc=new S,Bu=new S,Zs=new S,Jv=new S,ko=new S,ca=new S,Mc=new S,tb={x:0,y:0,z:0},Pp={title:{x:0,y:0},evidence:{x:0,y:0}},Ou=.25,dd=!1;function pm(i,e){let t=F.clamp(i,0,1);if(t<=Ou){let n=F.smoothstep(t/Ou,0,1),r=sp(n,fm,eb,vc);Bu.set(r.x,r.y,r.z)}else{let n=F.smoothstep((t-Ou)/(1-Ou),0,1),r=sp(n,vc,hm,Zs);Bu.set(r.x,r.y,r.z)}return Bu.add(lp(t,tb)),e.copy(Bu)}function Qv(i,e){G1.forEach((t,n)=>{let r=up(i,n,t.offset);if(r.opacity<=.005||e<=.005){t.points.visible=!1,t.material.uniforms.uOpacity.value=0,t.bloomEl&&(t.bloomEl.style.opacity="0");return}t.head.copy(vr).addScaledVector(ca,r.x).addScaledVector(Mc,r.y).addScaledVector(ko,r.z);for(let o=1;o<Zr;o++){let s=dp(i,o*.0015,Js),a=ap(s*.95);pm(a,t.trail);let c=up(s,n,t.trailOffset);t.trail.addScaledVector(ca,c.x).addScaledVector(Mc,c.y).addScaledVector(ko,c.z);let l=o*3;t.positions[l]=t.trail.x,t.positions[l+1]=t.trail.y,t.positions[l+2]=t.trail.z}if(t.positions[0]=t.head.x,t.positions[1]=t.head.y,t.positions[2]=t.head.z,t.geometry.attributes.position.needsUpdate=!0,t.material.uniforms.uOpacity.value=e*r.opacity,t.material.uniforms.uScale.value=ro.uniforms.uScale.value,t.points.visible=t.material.uniforms.uOpacity.value>.01,t.bloomEl){No.copy(t.head).project(Se);let o=(No.x*.5+.5)*innerWidth,s=(.5-No.y*.5)*innerHeight;t.bloomEl.style.transform=`translate3d(${o.toFixed(1)}px, ${s.toFixed(1)}px, 0) scale(${(.78+r.opacity*.22).toFixed(3)})`,t.bloomEl.style.opacity=(e*r.opacity*.72).toFixed(3)}})}var di=0,Xs=0,Fo=1,Js=1,Ip=null,V1=.3,Dp=new ft,ui=new S,Hu=new S,eM=new S(0,.1,1.9),qs=new S,tM=.36;function nM(){return 4.8}var nb=0;function wd(){if(wt)return 1;let i=document.getElementById("methodDemo");if(!i)return 1;let e=i.getBoundingClientRect(),t=e.top+window.scrollY+(e.height-window.innerHeight);return F.smoothstep(window.scrollY-t,window.innerHeight*1.3,window.innerHeight*1.7)}function mm(){return wt?0:F.smoothstep(di,.84,.95)*(1-wd())}function ib(){if(wt)return 0;let i=wd(),e=F.smoothstep(aa,.84,.95)*(1-i),t=F.smoothstep(di,.84,.95)*(1-i);return Math.max(e,t)}function gm(i){let e=mt?.figures?.get("balanza");return e?.root&&(Dp.setFromObject(e.root),!Dp.isEmpty())?(Dp.getCenter(i),i.y-=nb,i):i.set(Y.room?.figure?.x??0,1.9,Y.room?.figure?.z??-4.8)}var iM=new S(-.14,.89,.125),W1=new S(-.24,.666,.07),X1=new S(-.06,.666,.07),rM=.14,q1=.12,j1=.925,rb=0,Yn=null,Y1={H:{a:[1,.98,.86],b:[1,.84,.42],c:[1,.56,.16],base:[0,0,0],glow:[1,.72,.32]},D:{a:[.85,.95,1],b:[.4,.7,1],c:[.08,.3,.95],base:[0,0,0],glow:[.2,.5,1]}},$1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,K1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  uniform vec3 uBase;
  uniform vec3 uGlow;
  varying vec2 vUv;
  float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { s += a * n(p); p *= 2.03; a *= 0.5; }
    return s;
  }
  void main() {
    float t = mod(uTime, 600.0);
    vec2 v = vUv;
    float y = v.y - 0.08;
    float ruido = fbm(vec2(v.x * 5.0, v.y * 4.0 - t * 2.6));
    float x = (v.x - 0.5) + (fbm(vec2(v.y * 3.0 - t * 1.7, t * 0.6)) - 0.5) * 0.28 * max(y, 0.0);
    float ancho = 0.23 * sqrt(clamp(y / 0.18, 0.0, 1.0)) * (1.0 - smoothstep(0.15, 0.85, y));
    float d = 1.0 - abs(x) / max(ancho, 0.001);
    float f = clamp(d + (ruido - 0.5) * 1.9 * (y + 0.15), 0.0, 1.0) * smoothstep(-0.01, 0.07, y);
    float calor = f * (1.15 - y);
    vec3 col = uC * smoothstep(0.02, 0.35, calor);
    col = mix(col, uB, smoothstep(0.3, 0.6, calor));
    col = mix(col, uA, smoothstep(0.6, 0.95, calor));
    col += uBase * f * (1.0 - smoothstep(0.0, 0.14, y)) * 0.7;
    float borde = smoothstep(0.0, 0.3, v.x) * smoothstep(0.0, 0.3, 1.0 - v.x) * smoothstep(0.0, 0.2, v.y);
    float plumas = smoothstep(0.0, 0.22, v.x) * smoothstep(0.0, 0.22, 1.0 - v.x) * (1.0 - smoothstep(0.9, 1.0, v.y + (ruido - 0.5) * 0.12));
    f *= plumas;
    col += uGlow * 0.22 * exp(-9.0 * length(vec2(v.x - 0.5, (v.y - 0.28) * 0.8))) * borde;
    gl_FragColor = vec4(col * uOpacity, 1.0);
  }`;function Z1(i){let e=Y1[i],t=new cn({vertexShader:$1,fragmentShader:K1,uniforms:{uTime:{value:0},uOpacity:{value:0},uA:{value:new S(...e.a)},uB:{value:new S(...e.b)},uC:{value:new S(...e.c)},uBase:{value:new S(...e.base)},uGlow:{value:new S(...e.glow)}},transparent:!0,depthWrite:!1,blending:Pc,blendEquation:mi,blendSrc:jo,blendDst:jo,blendSrcAlpha:Ic,blendDstAlpha:jo});return new Ce(new Hr(.15,.24),t)}function J1(i,e,t=1/0){let n=i.index?i.toNonIndexed():i,r=["position","normal","color"].filter(c=>n.attributes[c]),o={scale:{},sword:{},top:{}};r.forEach(c=>{o.scale[c]=[],o.sword[c]=[],o.top[c]=[]});let s=n.attributes.position;for(let c=0;c<s.count;c+=3){let l=(s.getX(c)+s.getX(c+1)+s.getX(c+2))/3,u=(s.getY(c)+s.getY(c+1)+s.getY(c+2))/3,d=l>=e?o.sword:u>t?o.top:o.scale;for(let f=0;f<3;f++)r.forEach(h=>{let g=n.attributes[h];for(let x=0;x<g.itemSize;x++)d[h].push(g.array[(c+f)*g.itemSize+x])})}let a=c=>{let l=new Ve;return r.forEach(u=>{let d=n.attributes[u];l.setAttribute(u,new qe(c[u],d.itemSize))}),l};return{scale:a(o.scale),sword:a(o.sword),top:a(o.top)}}function Q1(i){let e=i.getObjectByName("mesh_0_1");if(!e?.geometry?.attributes?.position)return null;let t=e.parent,{scale:n,sword:r,top:o}=J1(e.geometry,q1,j1),s=new Ce(n,e.material),a=new Ce(r,e.material),c=new Ce(o,e.material);[s,a,c].forEach(d=>{d.position.copy(e.position),d.quaternion.copy(e.quaternion),d.scale.copy(e.scale)}),t.remove(e),t.add(a),t.add(c),t.add(s);let l=new St;l.position.copy(iM),t.add(l),l.attach(s);let u=(d,f,h=0)=>{let g=Z1(f);return g.position.copy(d).sub(iM).add(new S(h,.12,.05)),l.add(g),{mesh:g,phase:Math.random()*10}};return{pivot:l,flames:[u(W1,"H"),u(X1,"D",-.025)],angle:0,vel:0,last:performance.now()/1e3}}function eR(){let i=mt?.figures?.get("balanza");if(!i?.root||!Yn&&(Yn=Q1(i.root),!Yn))return;let e=performance.now()/1e3,t=Math.min(.05,Math.max(0,e-Yn.last));Yn.last=e;let n=rb,r=wt?0:n===1?rM:n===2?-rM:0,o=24,s=2*.7*Math.sqrt(o);Yn.vel+=(o*(r-Yn.angle)-s*Yn.vel)*t,Yn.angle+=Yn.vel*t,Yn.pivot.rotation.z=Yn.angle;let a=[n===1||n===3?1:0,n===2||n===3?1:0];Yn.flames.forEach((c,l)=>{let u=e+c.phase,d=.92+.06*Math.sin(u*11.7)+.03*Math.sin(u*23.1),f=c.mesh.material.uniforms;f.uTime.value=u;let h=l===1?.9:.8;f.uOpacity.value+=(a[l]*h*d-f.uOpacity.value)*.15,c.mesh.visible=f.uOpacity.value>.003})}function tR(){return wt?0:F.smoothstep(di,.84,.95)*(1-F.smoothstep(oo,.9,1))}function nR(i){i>.001?Se.setViewOffset(innerWidth,innerHeight,-i*innerWidth,0,innerWidth,innerHeight):Se.view&&Se.view.enabled&&Se.clearViewOffset()}function iR(i){let e=wt?0:F.smoothstep(i,.08,.62),t=V1*e;["soporte","balanza"].forEach(n=>{let r=mt?.figures?.get(n);r?.root&&(r.root.rotation.y=t)})}function rR(){gm(ui),Zs.copy(ui),Zs.z+=.18,Zs.y+=.02,hm.copy(vc).lerp(Zs,.5);let i=Math.min(vc.distanceTo(Zs)*.16,.55);hm.addScaledVector(Se.up,i)}function oR({time:i}){if(wt||Ip===null)di=aa,Xs=0;else{let p=F.clamp(i-Ip,0,.05),m=7,y=m*m*(aa-di)-2*m*Xs;Xs+=y*p,di+=Xs*p}Xs<-.001?Fo=Js=-1:Xs>.001&&(Fo=Js=1),Ip=i;let e=di;iR(e),Fo<0?Js=-1:Js=1;let t=wt?{header:1,evidence:1,camera:0,zoom:0}:bu(e);if(Cp&&Cp.style.setProperty("--sig",t.header.toFixed(3)),Lp&&Lp.style.setProperty("--herald-lit",t.evidence.toFixed(3)),wt||e<=5e-4||e>=.9995&&oo>=.999){Ec.visible=!1,ro.uniforms.uOpacity.value=0,sc&&(sc.style.opacity="0"),dd=!1,Qv(0,0);return}let n=F.clamp(e/.9,0,1),r=ap(e*(.9/.86)),o=mt?mt.group.position:null,s=(Y.room?.figure?.x??0)+(o?o.x:0),a=.78+(o?o.y:0),c=Y.room?.figure?.z??-4.8;fm.set(s+.16,a,c-.42),eb.set(s+.28,a+.38,c-.24),vc.set(s+.82,a+.16,c+.34);let l={x:innerWidth/2,y:innerHeight*.62},u=Cp?.getBoundingClientRect(),d=Lp?.getBoundingClientRect();Object.assign(Pp.title,fp(u,l)),Object.assign(Pp.evidence,fp(d,Pp.title)),rR(),pm(r,vr),No.copy(vr).project(Se),ko.copy(Se.getWorldDirection(ko)).normalize(),ca.setFromMatrixColumn(Se.matrixWorld,0).normalize(),Mc.setFromMatrixColumn(Se.matrixWorld,1).normalize(),QM.subVectors(vr,fm),dd=!0;for(let p=1;p<so;p++){let m=dp(r,p*.0017,Js);pm(m,Fu);let y=p*3;Io[y]=Fu.x,Io[y+1]=Fu.y,Io[y+2]=Fu.z}Io[0]=vr.x,Io[1]=vr.y,Io[2]=vr.z,lo.attributes.position.needsUpdate=!0;let f=F.smoothstep(n,0,.06),h=1-F.smoothstep(oo,.88,1);ro.uniforms.uOpacity.value=f*h,Ec.visible=f*h>.01,Qv(ev(e),f*h);let g=F.lerp(.6,1,F.smoothstep(n,0,.2)),x=1-.8*F.smoothstep(r,.55,1);if(ro.uniforms.uScale.value=Xo.uniforms.uScale.value*g*x,sc){No.copy(vr).project(Se);let p=(No.x*.5+.5)*innerWidth,m=(.5-No.y*.5)*innerHeight,y=lp(e,tb),_=(1-.88*F.smoothstep(e,.84,.92))*(1+Math.hypot(y.x,y.z)*.55);sc.style.transform=`translate3d(${p.toFixed(1)}px, ${m.toFixed(1)}px, 0) scale(${_.toFixed(3)})`;let M=Math.pow(F.smoothstep(n,.45,1),1.3)*(1-F.smoothstep(oo,.88,1))*(1-.85*F.smoothstep(e,.84,.92));sc.style.opacity=(M*.3).toFixed(3)}}function fd(){if(!je)return;let i=je.getSize(new xe);Xo.uniforms.uScale.value=i.y*je.getPixelRatio()*.5}fd();var zu=new S;function sR(i,e,t){let n=i.phase+i.speed*e,r=i.node+(Rn.precession??.028)*e,o=Math.cos(n)*i.radius,s=Math.sin(n)*i.radius*i.ecc,a=Math.cos(i.tilt),c=Math.sin(i.tilt),l=-s*c,u=s*a,d=Math.cos(r),f=Math.sin(r);return t.set(o*d+u*f,i.y+l+Math.sin(e*.5+i.phase)*i.bob,-o*f+u*d),t}var ob=0;function aR(i,e){if(ob=e,Xo.uniforms.uOpacity.value=e*(Rn.opacity??.95),lR(e>.35&&Ho>0),e<.004||Ho===0){hi.visible=!1;return}hi.visible=!0;let t=Rn.trailStep??.07;for(let n=0;n<Ho;n++){let r=Wo[n];for(let o=0;o<zo;o++){sR(r,i-o*t,zu);let s=(n*zo+o)*3;Ku[s]=zu.x,Ku[s+1]=zu.y,Ku[s+2]=zu.z}}co.attributes.position.needsUpdate=!0}var la=document.getElementById("roomVoiceNav"),hd=document.getElementById("roomVoiceNavList"),oM=null,pd=!1;function cR(){if(!la||!hd||Wo.length===0)return;let i=document.createDocumentFragment();Wo.forEach((e,t)=>{let n=un[e.quoteIndex];if(!n)return;let r=document.createElement("li");r.className="room-voice-nav-item";let o=document.createElement("button");o.type="button",o.className="room-voice-btn",o.dataset.quoteIndex=String(e.quoteIndex),o.dataset.tone=n.label||"neutral";let s=n.participant||D("Participante an\xF3nimo"),a=Er(n)||(n.year?`${D("A\xF1o")} ${n.year}`:D("fecha no especificada")),c=n.label||"neutral";o.appendChild(document.createTextNode(s));let l=document.createElement("span");l.className="room-voice-meta",l.textContent=`${a} \xB7 ${c}`,o.appendChild(l),o.setAttribute("aria-label",`${s}, ${a}, ${D("tono")} ${c}. ${D("Abrir la cita.")}`),o.addEventListener("focus",()=>{pd||(Zh(e.quoteIndex),ma())}),o.addEventListener("click",()=>{zs(e.quoteIndex),Co.card=o,Ac(e.quoteIndex,o.getBoundingClientRect());let u=document.getElementById("quotePanelClose");u&&u.focus({preventScroll:!0})}),r.appendChild(o),i.appendChild(r)}),hd.appendChild(i),la.addEventListener("focusout",e=>{pd||la.contains(e.relatedTarget)||gu()||(Jh(),ma())})}function lR(i){!la||i===oM||(oM=i,!i&&la.contains(document.activeElement)&&document.activeElement.blur(),la.hidden=!i)}cR();function uR(){hd&&hd.querySelectorAll(".room-voice-btn").forEach(i=>{let e=un[Number(i.dataset.quoteIndex)];if(!e)return;let t=e.participant||D("Participante an\xF3nimo"),n=Er(e)||(e.year?`${D("A\xF1o")} ${e.year}`:D("fecha no especificada")),r=e.label||"neutral";i.firstChild&&(i.firstChild.textContent=t);let o=i.querySelector(".room-voice-meta");o&&(o.textContent=`${n} \xB7 ${r}`),i.setAttribute("aria-label",`${t}, ${n}, ${D("tono")} ${r}. ${D("Abrir la cita.")}`)})}wn(uR);function dR(){if(typeof jr.index!="number"||jr.index<0)return-1;for(let i=0;i<Wo.length;i++)if(Wo[i].quoteIndex===jr.index)return i;return-1}var Qu=new $a,Up=new xe,Np=new S;function fR(i=1){let e=Y.interaction?.hoverRadius??.075,t=$n.scale?.x||1;Qu.params.Points.threshold=e*t*i}function sb(i,e,t=1){if(!YM)return-1;let n=_n();fR(t),Up.x=i/n.width*2-1,Up.y=-(e/n.height)*2+1,Qu.setFromCamera(Up,Se);let r=Qu.intersectObject(ZM,!1),o=ob>.35&&hi.visible?Qu.intersectObject(Vm,!1):[];if(r.length===0&&o.length===0)return-1;let s=-1,a=1/0,c=(l,u)=>{Np.copy(l.point).project(Se);let d=(Np.x*.5+.5)*n.width,f=(-Np.y*.5+.5)*n.height,h=d-i,g=f-e,x=h*h+g*g;x<a&&(a=x,s=u)};for(let l=0;l<r.length;l++)c(r[l],r[l].index);for(let l=0;l<o.length;l++){let u=Math.floor(o[l].index/zo),d=Wo[u]?.quoteIndex;d!=null&&c(o[l],d)}return s}function hR(){let i=document.getElementById("quotePanel");if(!i)return;let e=qr(),t=Math.max(180,e.height-24);i.style.maxHeight=`${t}px`,i.classList.remove("is-compact","is-ultra-compact"),i.scrollHeight>t&&i.classList.add("is-compact"),i.scrollHeight>t&&i.classList.add("is-ultra-compact")}function ab(i){let e=document.getElementById("quotePanel");if(!e)return;hR();let t=qr(),n=e.offsetWidth||t.width*.38,r=e.offsetHeight||t.height*.34,o=Math.max(12,Math.min(t.width,t.height)*.025),s=Math.max(10,Math.min(t.width,t.height)*.018),a=F.clamp(i&&typeof i.x=="number"?i.x:qM,0,t.width),c=F.clamp(i&&typeof i.y=="number"?i.y:jM,0,t.height),l=[{name:"right",left:a+s,top:c-r/2},{name:"left",left:a-n-s,top:c-r/2},{name:"below",left:a-n/2,top:c+s},{name:"above",left:a-n/2,top:c-r-s}],u=g=>g.left>=o&&g.top>=o&&g.left+n<=t.width-o&&g.top+r<=t.height-o,d=l.find(u)||l.map(g=>({...g,overflow:Math.max(0,o-g.left)+Math.max(0,o-g.top)+Math.max(0,g.left+n-t.width+o)+Math.max(0,g.top+r-t.height+o)})).sort((g,x)=>g.overflow-x.overflow)[0],f=F.clamp(d.left,o,Math.max(o,t.width-n-o)),h=F.clamp(d.top,o,Math.max(o,t.height-r-o));e.style.left=`${f}px`,e.style.top=`${h}px`,e.style.right="auto",e.style.bottom="auto",e.dataset.placement=d.name}function Ac(i,e){let t=un[i];if(!t)return;jr.index=i,document.getElementById("qpWho").textContent=t.participant||D("Participante an\xF3nimo");let n=document.getElementById("qpTag");n.textContent=(t.label||"neutral").charAt(0).toUpperCase()+(t.label||"neutral").slice(1),n.className="tag "+(t.label||"neutral"),document.getElementById("qpWhen").textContent=Er(t)||D("Fecha no especificada"),document.getElementById("qpText").setAttribute("lang","es"),document.getElementById("qpText").textContent=ks(t.text||D("Sin texto disponible")),document.getElementById("qpYear").textContent=t.year?`${D("A\xF1o")} ${t.year}`:D("A\xF1o no especificado");let r=document.getElementById("qpScore");if(r){let d=typeof t.score=="number"?t.score:null;if(d==null)r.style.display="none";else{r.style.display="flex";let f=document.getElementById("qpScoreBar"),h=F.clamp(Math.abs(d),0,1)*50;f.style.width=h.toFixed(0)+"%",f.parentElement.classList.toggle("negative",d<0),f.parentElement.classList.toggle("positive",d>0),f.parentElement.classList.toggle("neutral",d===0),document.getElementById("qpScoreVal").textContent=d.toFixed(2).replace(".",Sn)}}let o=document.getElementById("qpSource");o&&(t.source?(o.hidden=!1,o.href=t.source):(o.hidden=!0,o.removeAttribute("href")));let s=document.getElementById("quotePanel"),a=t.label||"neutral",c=typeof t.score=="number"?t.score:0,l=a==="hawkish"?"var(--color-gold)":a==="dovish"?"var(--color-dovish)":"rgba(223, 229, 240, 0.96)",u=1.9+Math.min(Math.abs(c),1)*1.4;s.dataset.tone=a,s.style.setProperty("--quote-border-color",l),s.style.setProperty("--quote-border-width",`${u.toFixed(2)}px`),s.hidden=!1,s.setAttribute("aria-hidden","false"),s.classList.add("visible"),ab(e),Co.card&&document.activeElement===Co.card&&document.getElementById("quotePanelClose").focus({preventScroll:!0})}var sM=!1,aM=0,Fp=null;function ma(){let i=WE();i>=0?Ac(i):qo()}function pR(i,e){if(!ji.classList.contains("visible"))return!1;let t=ji.getBoundingClientRect();return i>=t.left&&i<=t.right&&e>=t.top&&e<=t.bottom}function mR(i,e){let t=performance.now();if(t-aM<32)return;aM=t;let n=sb(i,e),r=n>=0;if(r!==sM&&(sM=r),!gu())if(r){if(pR(i,e)||n===Fn.hover&&Fn.hover>=0)return;Fp&&clearTimeout(Fp),Fp=setTimeout(()=>{Zh(n),ma()},Y.interaction?.hoverDelayMs??90)}else Fn.hover>=0?(Jh(),ma()):ji.classList.contains("visible")&&qo()}var gR=Fm;Fm=function(i,e){gR(i,e),mR(i,e)};var xR=bd;bd=function(i,e,t){let n=sb(i,e,t?.pointerType==="touch"?Y.interaction?.touchRadiusMul??2.2:1);if(n>=0){zs(n),Ac(n);return}gu()&&qo(),xR(i,e)};var En=0,cb=0,eo=1,yn=1,Qt=1,_R=["voices","timeline"],xm={voices:0,timeline:0},ao={voices:0,timeline:0},lb=!1,Bp=(i,e)=>{i in xm&&(xm[i]=F.clamp(Number(e)||0,0,1))},Gt=Y.door&&Y.door.transition==="doorway"?"doorway":"classic";Gt==="classic"&&document.body.classList.add("mode-classic");var kt=0,Op=1,_m=0,cM=0,Yi=0,Bo=0,Kr=new S(0,.7,0),ub=new S(Y.door?.roomLook?.x??0,Y.door?.roomLook?.y??.45,Y.door?.roomLook?.z??-2),lM=document.getElementById("roomTitle"),yR=new _t,ed=new ft,uM=new S,ku=Y.door?.roomLook?.y??.45,Wm=!0;function dM(i){let{width:e,height:t}=_n(),n=yR;return n.fov=Y.camera.fov,n.aspect=e/t,n.near=.1,n.far=100,n.position.set(Y.camera.x,Y.door?.roomCamY??.62,Y.door?.roomCamZ??-.5),n.up.set(0,1,0),n.lookAt(Y.door?.roomLook?.x??0,i,Y.door?.roomLook?.z??-2),n.updateMatrixWorld(!0),n.updateProjectionMatrix(),uM.set(Y.room?.figure?.x??0,ed.min.y,Y.room?.figure?.z??-4.8).project(n),(1-uM.y)*.5*t}function ER(){if(Wm=!1,!mt||!lM)return;let i=mt.figures.get("soporte")?.root;if(!i)return;let e=mt.group,t=e.scale.x,n=e.position.y;if(e.scale.setScalar(1),e.position.y=0,e.updateMatrixWorld(!0),ed.setFromObject(i),e.scale.setScalar(t),e.position.y=n,e.updateMatrixWorld(!0),ed.isEmpty()||!Number.isFinite(ed.min.y))return;let{height:r}=_n(),o=lM.offsetTop;if(!Number.isFinite(o)||o<=0)return;let s=o-Math.max(24,r*(zi.gapRatio??.045)),a=ku,c=ku+.15,l=dM(a),d=(dM(c)-l)/(c-a);!Number.isFinite(d)||Math.abs(d)<1||(ub.y=F.clamp(a+(s-l)/d,ku-.7,ku+.35))}var fM=new S(0,Qs,0),hM=new S,js=[{id:"hero",pos:[0,.72,7.15],look:[0,.95,-.25]},{id:"stageObjective",pos:[0,.7,4.45],look:[0,.78,-.55]},{id:"stagePipeline",pos:[1.5,.8,4.9],look:[0,.66,0]},{id:"stageResults",pos:[0,.66,5.55],look:[0,.7,0]},{id:"stageVoices",pos:[1.1,.74,5.2],look:[0,.68,0]},{id:"stageClosing",pos:[0,.6,5.8],look:[0,.7,0]}],ki=[];function db(){if(!0){let n=Y.coin.baseY;Y.camera.y=n+.38,js[0].pos=[0,Y.camera.y,Y.camera.z],js[0].look=[0,n,0];let r=Y.door.approachCamY??.62,o=Y.door.approachCamZ??Y.camera.z;js[1].pos=[0,r,o],js[1].look=[0,r,0]}let i=document.documentElement.scrollHeight-window.innerHeight,e=[],t=js.length;for(let n=0;n<t;n++){let r=js[n],o=document.getElementById(r.id),s;if(o&&i>0){let a=o.getBoundingClientRect(),c=a.top+window.scrollY+a.height/2;s=F.clamp((c-window.innerHeight*.5)/i,0,1)}else s=t>1?n/(t-1):0;if(r.id==="stageObjective"){let a=document.getElementById("hero"),c=a?a.offsetHeight:window.innerHeight;s=F.clamp(c/Math.max(i,1e-4),0,1)}e.push({id:r.id,p:s,pos:r.pos,look:r.look})}if(i>0){let n=e.find(o=>o.id==="stageObjective"),r=document.getElementById("stageRoom");if(n&&r){let o=r.getBoundingClientRect().top+window.scrollY-window.innerHeight*.85,s=F.clamp(o/i,0,1),a=e.indexOf(n);e.splice(a+1,0,{id:"doorwayHold",p:Math.max(s,n.p+.001),pos:n.pos,look:n.look})}}for(let n=1;n<e.length;n++)e[n].p<e[n-1].p&&(e[n].p=e[n-1].p+.001);ki=e}var Ys=new S,$s=new S;function vR(i){if(wt)return Ys.set(Y.camera.x,Qs,Y.camera.z),$s.set(0,Qs,0),{pos:Ys,look:$s};let e=F.clamp(i,0,1);if(!ki.length)return Ys.set(Y.camera.x,Qs,Y.camera.z),$s.set(0,Qs,0),{pos:Ys,look:$s};let t=ki[0],n=ki[ki.length-1];for(let s=0;s<ki.length-1;s++)if(e>=ki[s].p&&e<=ki[s+1].p){t=ki[s],n=ki[s+1];break}let r=Math.max(n.p-t.p,1e-4),o=F.smoothstep((e-t.p)/r,0,1);return Ys.set(F.lerp(t.pos[0],n.pos[0],o),F.lerp(t.pos[1],n.pos[1],o),F.lerp(t.pos[2],n.pos[2],o)),$s.set(F.lerp(t.look[0],n.look[0],o),F.lerp(t.look[1],n.look[1],o),F.lerp(t.look[2],n.look[2],o)),{pos:Ys,look:$s}}var pM=new S,mM=new S;Eu(async()=>{let{initVoiceExplorer:i}=await Promise.resolve().then(()=>(dv(),uv));i({quotes:un,openQuote:Ac,closeQuotePanel:qo})});var Do=[],ac=0,fb=0,ym=!1;document.addEventListener("visibilitychange",()=>{document.hidden&&(ym=!0)});var bc=!1,hb=0,Hp=0,gM=0;function pb(){bc||(bc=!0,hb=performance.now(),(mc||md)&&UM())}function Em(i){if(!je||Math.abs(i-On)<.05)return;On=i,je.setPixelRatio(On);let e=_n();je.setSize(e.width,e.height,!1),typeof fd=="function"&&fd()}function MR(){if(da||!je)return;da=!0;try{je.render(lt,Se)}catch{}let i=null;try{i=io.toDataURL("image/png")}catch{}let e=!1;if(i&&i.length>1e3)try{let t=document.createElement("img");t.id="canvasPoster",t.src=i,t.alt="",t.setAttribute("aria-hidden","true"),t.style.cssText="display:block; position:fixed; inset:0; width:100%; height:100%; z-index:2; object-fit:fill; pointer-events:none;",io.replaceWith(t),e=!0}catch{}if(gsap.ticker.remove(mb),e)try{let n=je.getContext().getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}document.body.dataset.perfPoster="1",Am("poster",io).then(t=>{t&&(document.body.dataset.perfImpostor="1")}),console.info("[perf] Modo p\xF3ster: la escena 3D queda como imagen fija (DPR 0,75 no fue suficiente). El relato sigue en el DOM.")}function mb(){let{now:i,frameDt:e,time:t}=bR(),{roomExitT:n,crossEff:r,roomPresence:o}=TR(kt);SR(e),wR(t);let s=FR(e),{roomSwarmT:a,roomSwarmLead:c,roomWarm:l}=BR({roomPresence:o,time:t}),{focusName:u,activeQuoteIndex:d,voiceStageMix:f}=OR(e);HR({roomWarm:l,voiceStageMix:f,focusName:u,activeQuoteIndex:d}),zR({roomSwarmT:a,frameDt:e,time:t,voiceStageMix:f,focusName:u}),kR(s),GR({roomSwarmLead:c,roomSwarmT:a,crossEff:r,roomExitT:n}),VR(o),WR(r);let h=XR({crossEff:r,roomExitT:n});qR({roomSwarmT:a,veilShape:h}),jR({roomExitT:n,time:t}),oR({time:t}),YR(i)}function bR(){fb++;let i=performance.now(),e=ac>0?Math.min(i-ac,100):1e3/60;if(ac>0&&bc)if(ym)ym=!1;else{let n=i-ac;n<2e3&&Do.push(n)}ac=i;let t=N1.getElapsedTime();return{now:i,frameDt:e,time:t}}function TR(i){let e=F.smoothstep(Yi,0,1),t=i,n=i*(1-e);if(Wu.length){let r=i<.55;for(let o=0;o<Wu.length;o++)Wu[o].visible=r}if(Xu&&qu){let r=F.smoothstep(i,.14,.72),o=F.degToRad(85)*r;Xu.rotation.z=o*(Xu.userData.openSign||1),qu.rotation.z=o*(qu.userData.openSign||-1)}if(od&&sd){let r=F.smoothstep(i,.04,.42),o=F.degToRad(78)*r;od.rotation.y=o,sd.rotation.y=-o}if(ju){let r=F.smoothstep(i,.02,.22),o=1-F.smoothstep(i,.32,.52),s=r*o;ju.opacity=.1*s,ju.emissiveIntensity=.03+.42*s}return{roomExitT:e,crossEff:t,roomPresence:n}}function SR(i){_R.forEach(e=>{ao[e]=Yr(ao[e],xm[e],wt?1:.14,i)}),yc=Yr(yc,WM,.06,i),pa=Yr(pa,XM,.06,i),Md||(cd=Yr(cd,0,.05,i),ld=Yr(ld,0,.05,i))}function wR(i){if(Xt.children.length>0){wp<0&&(wp=i);let e=i-wp,t=Math.min(e/(wt?1.2:1.8),1),n=1-Math.pow(1-t,3),r=wt?.12:1,o=typeof window.__coinHold=="number"?window.__coinHold:e;Xt.rotation.y=o*Po.swaySpeedY*n*r+yc*.08*r+cd,Xt.rotation.x=-.11+.018*Math.sin(e*Po.tiltSpeed*r)+pa*-.12*r+ld,Xt.position.y=Po.baseY+Po.floatAmount*Math.sin(e*Po.floatSpeed*r)*r,BM.position.set(yc*2.5,Y.coin.baseY+pa*-1.8,4),Xt.getWorldPosition(Nu),Nu.project(Se);let s=_n(),a=(Nu.x*.5+.5)*s.width,c=(-Nu.y*.5+.5)*s.height;if(Xp.style.transform=`translate3d(${a}px, ${c}px, 0)`,eo=F.clamp(1-En/.45,0,1),Ru)if(!0)Ru.style.opacity="0";else{let l=Math.max(20,Dm*.48);Ru.style.transform=`translate3d(${a}px, ${c+l}px, 0) scale(${.82+eo*.18})`,Ru.style.opacity=(eo*.46).toFixed(3)}if(Xt.visible=ua===1&&eo>.01,Xt.position.z=.55,Xt.visible){let l=eo<.999;for(let u=0;u<Gu.length;u++)Gu[u].transparent=l,Gu[u].opacity=eo}}}function AR(i){let e=yn;En<.02&&Yi<.01&&(Qt=1,yn=Math.max(yn,.98)),yn=Yr(yn,Qt,.12,i),Qt===0&&yn<.03&&(yn=0);let t=0,n=Gt==="doorway"?F.smoothstep(Yi,0,.18):0;e=yn*(1-t)*(1-n);let r=e>.001&&!!fi;return{doorVisOpacity:e,dissolve:t,visible:r}}function RR(){Gi&&(Gi.visible=!1),Mr.visible=!1,qi&&(qi.visible=!1),lt.fog&&(lt.fog.density=0)}function CR(){let i=yn*yn*(3-2*yn),e=1-F.smoothstep(En,.18,.88),t=1-e;rt.rotation.y=yc*.05*i*t,rt.position.x=Y.door.baseX,rt.position.z=Y.door.heroBaseZ??Y.door.baseZ??0;let n=F.lerp(1.25/Math.max(Y.door.widthVsCoin,.001),1,1-F.smoothstep(En,.18,.88)),r=F.lerp(1.55,1,e),o=(.94+.06*i)*n*r;kt<.001?Op=1:cM<=.001&&kt>.001&&(Op=rt.scale.x/Math.max(o,1e-6)),rt.scale.setScalar(o*Op),cM=kt;let s=_n();if(kt<.01&&fi&&Vo>0){let d=Vo*Kn.scale.y*rt.scale.y,f=Math.max(Se.position.distanceTo(rt.position),.1),h=d*s.height/(2*f*Math.tan(F.degToRad(Se.fov*.5)));mM.copy(rt.position).project(Se);let g=(-mM.y*.5+.5)*s.height,x=2*Math.max(80,Math.min(g-s.height*.02,(fa?.band?.bottom??s.height*.72)-g)),m=s.width/Math.max(window.devicePixelRatio||1,1)<=900||s.height<=760,y=s.height*(m?.42:.52),_=F.lerp(y,x,e);h>_&&rt.scale.multiplyScalar(_/h)}let a=fi?Go*Kn.scale.y*rt.scale.x:0,c=s.height*.035*(Y.door.approachCamZ??Y.camera.z)*2*Math.tan(F.degToRad(Se.fov*.5))/s.height;kt<.001&&(_m=c);let l=fi?_m:0,u=(Y.door.groundY??0)-a-l;return rt.rotation.x=-.12*e+pa*-.03*i*t,rt.position.y=F.lerp(u,Y.coin.baseY,e)+pa*-.06*i*t,{doorEase:i,doorBottomWorld:a}}function LR(i){let e=Xi?1:0,t=Xi?0:1;return Xi&&(Xi.visible=i>.001),Uo&&(Uo.visible=i>.001&&t>.001),{bcchVisualT:e,proceduralVisualT:t}}function PR(i,e){let t=F.smoothstep(En,.18,.88),[n,r]=Y.door?.leafFadeT??[.84,.94],o=1,s=1-F.smoothstep(kt,.86,.96),a=Math.abs(i-Ct.vis)>1e-4||Math.abs(t-Ct.colorT)>1e-4||Math.abs(kt-Ct.crossT)>1e-4||Math.abs(En-Ct.scatter)>1e-4||Math.abs(Yi-Ct.exitT)>1e-4||Math.abs(yn-Ct.fade)>1e-4;Ct.vis=i,Ct.colorT=t,Ct.crossT=kt,Ct.scatter=En,Ct.exitT=Yi,Ct.fade=yn,a&&(IR(i,{bcchVisualT:e.bcchVisualT,bcchColorT:t,lf0:n,lf1:r,apertureHold:o,porticoHold:s}),DR(i,{bcchVisualT:e.bcchVisualT,proceduralVisualT:e.proceduralVisualT,bcchColorT:t,lf0:n,lf1:r,apertureHold:o,porticoHold:s})),a&&!0&&_c.length&&UR()}function IR(i,e){let{bcchVisualT:t,bcchColorT:n,lf0:r,lf1:o,apertureHold:s,porticoHold:a}=e;for(let c=0;c<Zp.length;c++){let l=Zp[c],u=l.userData?.bcchKind||"frame",d=u==="leaf",f=d||u==="medal",h=u==="aperture",g=F.smoothstep(n,.1,1),x=d?1-F.smoothstep(kt,r,o):1,p=d?x:(h?s:1)*a,m=i*t*p;if(l.transparent=m<.999,l.opacity=m,l.visible=m>.001,l.userData?.bcchIsGlb){let y=l.userData.litColor;if(y){let _=F.smoothstep(n,.05,.95),C=u==="leaf"?.55:.1,w=F.lerp(C,1,_);l.color.setRGB(y.r*w,y.g*w,y.b*w),l.envMapIntensity=F.lerp(.2,l.userData.litEnv??1,_),l.emissive&&l.userData.litEmissive&&(l.emissive.copy(l.userData.litEmissive),l.emissiveIntensity=(l.userData.litEmissiveIntensity??0)*_)}continue}l.color.copy(VM).lerp(h1,n),l.envMapIntensity=f?F.lerp(.22,.58,g):F.lerp(.1,.24,g),l.emissive&&(l.emissive.copy(f?p1:m1),l.emissiveIntensity=(f?.006:.0015)*g)}}function DR(i,e){let{bcchVisualT:t,proceduralVisualT:n,bcchColorT:r,lf0:o,lf1:s,apertureHold:a,porticoHold:c}=e;for(let l=0;l<Jp.length;l++){let u=Jp[l],d=u.kind==="leaf"?1-F.smoothstep(kt,o,s):(u.kind==="aperture"?a:1)*c;u.m.opacity=u.baseOpacity*i*t*d*(.55+.45*r)}for(let l=0;l<to.length;l++){let u=i*n;to[l].transparent=u<.999,to[l].opacity=u,to[l].visible=u>.001}for(let l=0;l<im.length;l++)im[l].opacity=.42*i*n;for(let l=0;l<Vu.length;l++)Vu[l].m.opacity=Vu[l].baseOpacity*i*n}function UR(){let i=F.smoothstep(En,.28,.9),e=F.smoothstep(kt,.1,.6);for(let t=0;t<_c.length;t++){let n=_c[t],r=n.m,o=Y.door.leaf,s=n.tone==="orn",a=n.tone==="dark",c=s?o.meetOrn:a&&o.meetDark||o.meet,l=s?o.crossOrn:a&&o.crossDark||o.cross,u=s?t1:a?QA:ZA,d=s?n1:a?e1:JA;r.color.copy(GM).lerp(u,i).lerp(d,e),r.metalness=F.lerp(F.lerp(o.hero.metalness,c.metalness,i),l.metalness,e),r.roughness=F.lerp(F.lerp(o.hero.roughness,c.roughness,i),l.roughness,e),r.envMapIntensity=F.lerp(F.lerp(o.hero.envMapIntensity,c.envMapIntensity,i),l.envMapIntensity,e)}for(let t=0;t<ta.length;t++){let n=ta[t],r=n.m;if(r.userData?.bcchIsGlb)continue;let o=ad[n.tone]||ad.stone;r.color.copy(o.hero).lerp(o.meet,i);let s=Y.door.frameAnim,a=n.tone==="dark"?.72:n.tone==="granite"?.82:1;if(r.metalness=F.lerp(s.hero.metalness,s.meet.metalness,i)*a,r.roughness=F.lerp(s.hero.roughness,s.meet.roughness,i),r.envMapIntensity=F.lerp(s.hero.envMapIntensity,s.meet.envMapIntensity,i)*a,r.bumpScale!=null){let c=n.tone==="dark"?.55:1;r.bumpScale=F.lerp(s.hero.bumpScale,s.meet.bumpScale,i)*c}r.emissive&&(r.emissive.setRGB(0,0,0),r.emissiveIntensity=0)}Pi[0]&&(Pi[0].color.copy(i1).lerp(r1,i),Pi[0].intensity=F.lerp(8.5,13.5,i)),Pi[1]&&(Pi[1].color.copy(o1).lerp(s1,i),Pi[1].intensity=F.lerp(4.8,7.5,i)),Pi[2]&&(Pi[2].intensity=F.lerp(2.4,4.2,i))}function NR(i,e,t){let n=i.doorEase,r=i.doorBottomWorld,o=e>.01&&!!fi;Gi&&(Gi.visible=o);let s=Gt==="doorway"?(1-F.smoothstep(Yi,0,.18))*(1-F.smoothstep(kt,.45,.62)):1;if(Mr.visible=o&&s>.02&&!(En<.55),Mr.material.opacity=.8*n*(1-t)*s,lt.fog&&(lt.fog.density=o?Y.door.fogDensity*n:0),Mr.position.set(rt.position.x,rt.position.y+r,rt.position.z),qi&&fi&&br){let a=(Go+ha)*.5*Kn.scale.y;qi.position.set(0,a+.08,-.34),qi.scale.set(br.width*Kn.scale.x*1.78,Math.max(Vo*Kn.scale.y*1.08,1),1);let c=1-F.smoothstep(kt,.12,.36),l=F.smoothstep(En,.48,.92)*c;nm.opacity=o?.18*n*l:0,qi.visible=nm.opacity>.002}o&&(pM.set(rt.position.x,rt.position.y,rt.position.z),Pi.forEach(a=>{a.target.position.copy(pM),a.target.updateMatrixWorld()}))}function FR(i){let e=yn;if(rt.children.length>0){let t=AR(i);if(e=t.doorVisOpacity,rt.visible=t.visible,!t.visible)RR();else{let n=CR(),r=LR(e);PR(e,r),NR(n,e,t.dissolve)}}return e}function BR({roomPresence:i,time:e}){let t=Y.door?.roomSwarm??{x:0,y:.55,lead:2,leadOut:1.2,transitLead:.8,scale:.35},n=Gt==="doorway"&&i>0?F.smoothstep((i-.25)/.5,0,1):0,r=F.lerp(1,t.scale??.35,n),o=Gt==="doorway"?tv(kt,n,t.leadOut??1.2,t.transitLead??2.8,t.lead??2):F.lerp(t.leadOut??1.2,t.lead??2,n);$n.position.set(F.lerp(0,t.x??0,n),F.lerp(0,t.y??.55,n),$n.position.z),$n.scale.setScalar(r),Gm.size=KM*r;let s=e*.12+En*.8,a=n*Math.sin(e*.35)*.06,c=Math.max(ao.timeline,ao.voices*Bo);$n.rotation.y=s*(1-n)*(1-c)+a;let l=Gt==="doorway"?F.smoothstep((i-.3)/.5,0,1):0;return{roomSwarmT:n,roomSwarmLead:o,roomWarm:l}}function OR(i){let e=Bn.participant||Bn.rendered;Bo=Yr(Bo,Bn.participant?1:0,wt?1:.08,i),!Bn.participant&&Bo<.005&&(Bn.rendered=null);let t=jr.index>=0?jr.index:-1,n=ao.voices*Bo;return{focusName:e,activeQuoteIndex:t,voiceStageMix:n}}function HR({roomWarm:i,voiceStageMix:e,focusName:t,activeQuoteIndex:n}){let r=Math.abs(i-$r.roomWarm)>1e-4||Math.abs(Bo-$r.voiceFocusMix)>.001||t!==$r.focusName||n!==$r.activeQuoteIndex;$r.roomWarm=i,$r.voiceFocusMix=Bo,$r.focusName=t,$r.activeQuoteIndex=n;let o=no.nearFade??null,s=!1;if(o){let a=Tr.attributes.position.array;for(let c=0;c<Ln;c++){Kv.set(a[c*3],a[c*3+1],a[c*3+2]).applyMatrix4($n.matrixWorld);let l=F.smoothstep(Kv.distanceTo(Se.position),o[0],o[1]);Math.abs(l-Ap[c])>.01&&(Ap[c]=l,s=!0)}}if(r||s){let a=Tr.attributes.color.array;for(let c=0;c<Ln;c++){let l=c*3,u=un[c],d=!!(t&&u&&u.participant===t),f=c===n,h=t?F.lerp(1,d?1:.1,e):1,g=n>=0?F.lerp(1,f?1.15:.28,.55):1,x=h*g,p=i*.22,m=F.lerp(Vi[l],1,p),y=F.lerp(Vi[l+1],.8,p),_=F.lerp(Vi[l+2],.52,p),M=F.clamp(Math.max(x,.22),0,1),C=Math.max(1,x),w=Math.max(Vi[l]*.34,.14),A=Math.max(Vi[l+1]*.34,.16),L=Math.max(Vi[l+2]*.34,.2),E=Ap[c];a[l]=F.lerp(w,m,M)*C*E,a[l+1]=F.lerp(A,y,M)*C*E,a[l+2]=F.lerp(L,_,M)*C*E}Tr.attributes.color.needsUpdate=!0}}function zR({roomSwarmT:i,frameDt:e,time:t,voiceStageMix:n,focusName:r}){let o=Tr.attributes.position.array,s=F.lerp(En,.06,i),a=lb?ao.timeline:0,c=rp(wt?1:.16,e),l=Math.max(a,n),u=Gt==="doorway"?cp(kt):null,d=An&&u?nv(kt,u.escort):0;d>0&&($n.updateMatrixWorld(!0),$v.copy($n.matrixWorld).invert());for(let f=0;f<Ln;f++){let h=f*3,g=ia[h],x=ia[h+1],p=ia[h+2],m=ra[h],y=ra[h+1],_=ra[h+2],M=F.lerp(g,m,s),C=F.lerp(x,y,s),w=F.lerp(p,_,s),A=Math.sin(t*.9+f*.5)*.08*wA*(1-l),L=M+A,E=C+A,b=w,U=un[f];if(a>0&&(L=F.lerp(L,sa[h],a),E=F.lerp(E,sa[h+1],a),b=F.lerp(b,sa[h+2],a)),n>0&&r&&U?.participant===r&&(L=F.lerp(L,oa[h],n),E=F.lerp(E,oa[h+1],n),b=F.lerp(b,oa[h+2],n)),d>0){jn.set(L,E,b).applyMatrix4($n.matrixWorld);let B=1-F.smoothstep(Math.abs(jn.z-An.z)/An.depth,0,1);if(B>.002){let ie=B*(An.squeeze??.75)*d;jn.x+=(ud[f*2]-jn.x)*ie,jn.y+=(ud[f*2+1]-jn.y)*ie,jn.z>An.z&&(jn.z+=(An.z-jn.z)*B*(An.zSqueeze??.6)*d),jn.applyMatrix4($v),L=jn.x,E=jn.y,b=jn.z}}o[h]+=(L-o[h])*c,o[h+1]+=(E-o[h+1])*c,o[h+2]+=(b-o[h+2])*c}Tr.attributes.position.needsUpdate=!0}function kR(i){let t=1-(rt.children.length>0?i:0)*.85;Rm.intensity=Et.key.intensity*t,Cm.intensity=Et.fill.intensity*t,Lm.intensity=Et.rim.intensity*t,Pm.intensity=Et.front.intensity*t,FM.intensity=Et.ambient.intensity*t}function GR({roomSwarmLead:i,roomSwarmT:e,crossEff:t,roomExitT:n}){let r=vR(cb),o=1-F.smoothstep(En,.18,.88);if(o>0){let s=Y.door.approachCamY??.62,a=Y.door.approachCamZ??Y.camera.z;r.pos.set(0,F.lerp(s,Y.camera.y,o),F.lerp(a,Y.camera.z,o));let c=_n().height,l=Math.max(Y.camera.z-.55,.001),u=c/(2*Math.tan(Y.camera.fov*Math.PI/360)*l),d=Y.coin.baseY+(fa.centerY-c/2)/Math.max(u,1e-6);r.look.set(0,F.lerp(s,d,o),0)}if(Gt==="doorway"&&t>.001){let s=(Y.door.approachCamY??.62)-_m,a=Y.door.approachCamZ??Y.camera.z,c=F.smoothstep(t,0,1);Se.position.set(F.lerp(0,Y.camera.x,c),F.lerp(s,Y.door.roomCamY??.62,c),F.lerp(a,Y.door.roomCamZ??-.5,c));let l=wt?0:Math.max(F.smoothstep(di,.28,.6)*(1-F.smoothstep(oo,.9,1)),tR());if(n>.001){let C=F.smoothstep(n,.96,1)*(1-l),w=n*(1-l);Se.position.set(F.lerp(Se.position.x,r.pos.x,C),F.lerp(Se.position.y,r.pos.y,w),F.lerp(Se.position.z,r.pos.z,w))}$n.position.z=F.lerp(0,Se.position.z-i,e);let[u,d]=Y.door.aimDoorT??[0,.45],[f,h]=Y.door.aimRoomT??[.55,.95],g=F.smoothstep((t-u)/Math.max(d-u,.001),0,1),x=F.smoothstep((t-f)/Math.max(h-f,.001),0,1);fM.set(0,Y.door.approachCamY??.62,0),hM.set(rt.position.x,rt.position.y+(Go+ha)*.5*Kn.scale.y*rt.scale.x,rt.position.z),Kr.copy(fM).lerp(hM,g).lerp(ub,x),n>.001&&Kr.lerp(r.look,n);let p=dd?bu(di).camera:0;if(p>.001){Jv.copy(QM).multiplyScalar(p*.28),Se.position.add(Jv),Kr.lerp(vr,p*.78);let C=iv(di);ko.subVectors(Kr,Se.position).normalize(),ca.crossVectors(ko,Se.up).normalize(),Mc.crossVectors(ca,ko).normalize(),Se.position.addScaledVector(ca,C.x),Se.position.addScaledVector(Mc,C.y)}let m=wt?0:F.smoothstep(di,.28,.6)*(1-wd()),y=mm(),_=Math.max(m,y);_>.001&&(gm(ui),Hu.copy(ui).add(eM.setZ(nM())),Se.position.lerp(Hu,_*.9),qs.copy(ui),qs.y+=-.14,Kr.lerp(qs,_));let M=_*tM;M>.001?Se.setViewOffset(innerWidth,innerHeight,-M*innerWidth,0,innerWidth,innerHeight):Se.view&&Se.view.enabled&&Se.clearViewOffset(),Se.lookAt(Kr)}else{Se.position.copy(r.pos);let s=mm();s>.001?(gm(ui),Hu.copy(ui).add(eM.setZ(nM())),Se.position.lerp(Hu,s*.9),qs.copy(ui),qs.y+=-.14,Kr.copy(r.look).lerp(qs,s),Se.lookAt(Kr)):Se.lookAt(r.look),nR(s*tM)}}function VR(i){if(rd){let e=Gt==="doorway"?F.smoothstep(i,.1,.45):0;rd.intensity=e*(Y.door?.roomLight?.intensity??10)}}function WR(i){let e=Gt==="doorway"?Math.sin(Math.PI*F.clamp(i,0,1))*(Y.door?.fovKick??4):0,t=dd?bu(di).zoomIn*(1-wd()):0,n=Math.max(t,mm()),r=Y.camera.fov+e-Y.camera.fov*.28*n;Math.abs(Se.fov-r)>.01&&(Se.fov=r,Se.updateProjectionMatrix())}var zp=0;function XR({crossEff:i,roomExitT:e}){let t=Gt==="doorway"?Math.sin(Math.PI*F.clamp((i-.6)/.4,0,1)):0,n=1-F.smoothstep(e,.95,1);zp+=(ib()-zp)*.18;let r=1-zp,o=Gt==="doorway"?F.smoothstep(e,0,.5)*n*r:0,s=Gt==="doorway"?F.smoothstep(e,.55,.9)*n*r:0;if(lt.fog){let a=t*(Y.door?.veilFog??0),c=o*(Y.door?.exitFog??.16)+s*(Y.door?.exitFogSink??.14);lt.fog.density=Math.max(lt.fog.density,a,c)}return t}function qR({roomSwarmT:i,veilShape:e}){let t=Math.max(ao.voices*.72,ao.timeline*.78),n=Math.max(no.stageFloor??.62,1-(no.stageFalloff??.38)*t),r=Math.max(no.ambientFloor??.62,.82-.3*En),o=Gt==="doorway"?1-(1-(no.figureFloor??.6))*F.smoothstep((i-.1)/.5,0,1):1;Gm.opacity=r*(1-.5*e)*n*o}var cc=0,kp=null;function jR({roomExitT:i,time:e}){let t=Gt==="doorway"?F.smoothstep((kt-.04)/.3,0,1):ua!==1?1:0,n=0,r=new S,o=(()=>{let a=document.getElementById("methodDemo"),c=mt?.figures?.get("balanza");if(!a||!c?.root||wt)return cc=0,kp=null,0;let l=a.getBoundingClientRect(),u=l.height-window.innerHeight,d=l.top+window.scrollY+u,f=Math.max(0,window.scrollY-d);c.root.getWorldPosition(ui);let h=ui.y-cc;Se.updateMatrixWorld();let g=C=>(r.set(ui.x,h+C,ui.z).project(Se),(1-r.y)/2*window.innerHeight),x=g(0);if(f<=0)return cc=0,kp=x,0;let p=(kp??x)-f,m=cc,y=g(m)-p,_=m+f*.001,M=g(_)-p;for(let C=0;C<5&&Math.abs(M)>.05&&M!==y;C++){let w=_-M*(_-m)/(M-y);m=_,y=M,_=w,M=g(_)-p}return cc=_,_})();nb=o;let s=Math.max(1-F.smoothstep(i,.25,.85),ib());if(mt)if(Wm&&ER(),mt.group.visible=t>.01&&n<.99,!mt.group.visible)na.intensity=0,hc.intensity=0,hi.visible=!1,mt.group.scale.setScalar(.86+.14*t),mt.group.position.y=(1-t)*.5+o;else{mt.group.scale.setScalar(.86+.14*t),mt.group.position.y=(1-t)*.5+o;let a=!1,c=kt>.6&&i<.001;mt.figures.forEach(p=>{p.placeholder&&(p.placeholder.visible=c,p.placeholder.rotation.y=e*.18*t,p.placeholder.position.y=Math.sin(e*.6+p.def.x)*.04*t),p.model&&(a=!0)});let l=a?t*s*(1-n):0,u=mt.figures.get("balanza"),d=u?.def,f=(d?.x??0)+mt.group.position.x,h=d?.z??Y.room?.figure?.z??-4.8,g=mt.group.position.y+.55*(d?.scale??1.15)+(u?.root?.position.y??0);na.intensity=l*(Y.room?.accentIntensity??14),na.position.set(f+.9,3.1,h+2.2),xd.position.set(f,g,h),hc.position.set(f-2.2,1.5,h+2.1),hc.intensity=l*(Y.room?.fillIntensity??4);let x=mt.figures.get("soporte");hi.position.set(f,mt.group.position.y+(x?.height??0)*.25,h),hi.scale.setScalar(mt.group.scale.x),Xo.uniforms.uFocus.value=dR(),aR(wt?0:e,t*(1-n))}}function YR(i){if(je&&bm&&!jp&&(je.render(lt,Se),eR(),bc&&!wt&&!Sc&&Do.length>=48)){let e=0;for(let n=0;n<Do.length;n++)e+=Do[n];let t=e/Do.length;if(Do.length=0,DM=t,t>21&&On>.75){let n=Math.max(.62,Math.min(.9,16.7/t));Em(Math.max(.75,On*n))}else t<12&&On<Ii&&gM<16&&Em(Math.min(Ii,On+.25));gM=t,On<=.76&&t>42&&i-hb>15e3?(Hp++,Hp>=6&&MR()):Hp=0}}gsap.ticker.add(mb);var ji=document.getElementById("quotePanel"),xM=null;function qo(){ji.classList.remove("visible"),ji.setAttribute("aria-hidden","true"),clearTimeout(xM),xM=setTimeout(()=>{ji.classList.contains("visible")||(ji.hidden=!0)},360),xu(),jr.index=-1;let i=Co.card;if(Co.card=null,i){pd=!0;try{i.focus({preventScroll:!0})}finally{pd=!1}}}document.getElementById("quotePanelClose").addEventListener("click",qo);window.addEventListener("resize",()=>{ji.classList.contains("visible")&&ab()});window.addEventListener("keydown",i=>{i.key==="Escape"&&ji.classList.contains("visible")&&qo()});function Xm(){let{width:i,height:e}=qr();Se.aspect=i/e,Se.updateProjectionMatrix(),je&&!da&&(je.setPixelRatio(On),je.setSize(i,e)),fd(),zM(),Wm=!0,Ed(),kM()}window.addEventListener("resize",Xm);window.visualViewport&&window.visualViewport.addEventListener("resize",Xm);function gb(){if(!un.length)return;let i=new Map;un.forEach((e,t)=>{let n=e?.participant||D("Participante an\xF3nimo");i.has(n)||i.set(n,[]),i.get(n).push(t)}),i.forEach(e=>{e.forEach((t,n)=>{jv[t]=n,Yv[t]=e.length})}),un.forEach((e,t)=>{let n=t*3,r=ZE(e),o=e?.label==="hawkish"?.22:e?.label==="dovish"?-.22:0,s=Math.max(Yv[t],1),a=jv[t];oa[n]=(a-(s-1)/2)*.18,oa[n+1]=.66+o+(Pt(t,13)-.5)*.12,oa[n+2]=-1.35+(Pt(t,14)-.5)*.28;let c=String(e?.date||"").match(/^(\d{4})/),u=(F.clamp(Number(c?c[1]:e?.year)||2005,2005,2015)-2005)/rv;sa[n]=-2.65+u*5.3+(Pt(t,17)-.5)*.11,sa[n+1]=.66+r*1.05+(Pt(t,18)-.5)*.12,sa[n+2]=-.32+(Pt(t,19)-.5)*.18}),lb=!0}gb();var _M;function xb(){clearTimeout(_M),_M=setTimeout(()=>{gb(),db()},150)}window.addEventListener("resize",xb);window.visualViewport&&window.visualViewport.addEventListener("resize",xb);function $R(){let i=(e,t)=>{document.querySelector(e)&&ScrollTrigger.create({trigger:e,start:"top 82%",end:"bottom 18%",scrub:!0,onUpdate:n=>{let r=n.progress,o=F.smoothstep(r/.18,0,1),s=F.smoothstep((r-.82)/.18,0,1);Bp(t,Math.min(o,1-s))},onLeave:()=>Bp(t,0),onLeaveBack:()=>Bp(t,0)})};i(".voice-profile-phase","voices"),i("#stageTimeline","timeline")}var KR=document.getElementById("tsProgress"),ZR=document.getElementById("tsBar"),JR=document.getElementById("tsMarker"),QR=document.getElementById("tsSection"),Gp=[{label:"hero",start:0},{label:"door",start:.04},...Gt==="doorway"?[{label:"sala",start:.12}]:[],{label:"pipeline",start:.41},{label:"results",start:.69},{label:"timeline",start:.72},{label:"voices",start:.84},{label:"closing",start:.93}],yM=document.getElementById("progressBar"),Vp=document.getElementById("sectionIndicator"),EM,dc=-1;function _b(){dc=-1}window.addEventListener("resize",_b);ScrollTrigger.addEventListener("refresh",_b);var vM=-1;function yb(){let i=window.scrollY||document.documentElement.scrollTop;dc<0&&(dc=document.documentElement.scrollHeight-_n().height);let e=dc>0?i/dc:0;cb=e;let t=Math.round(e*100);if(t!==vM&&(vM=t,yM.style.transform="scaleX("+t/100+")",yM.setAttribute("aria-valuenow",String(t))),!ga)return;KR.textContent=t+"%",ZR.style.height=t+"%",JR.style.top=t+"%";let n="hero";for(let r=Gp.length-1;r>=0;r--)if(e>=Gp[r].start){n=Gp[r].label;break}QR.textContent=n,Vp.textContent=n,Vp.style.opacity="0.6",clearTimeout(EM),EM=setTimeout(()=>{Vp.style.opacity="0"},1500)}window.addEventListener("scroll",yb,{passive:!0});yb();$R();ga&&(window.__diag={get state(){return{stage:ua,scatter:Number(En.toFixed(3)),coinVisible:Xt.visible,coinChildren:Xt.children.length,coinFade:Number(eo.toFixed(3)),crossT:Number(kt.toFixed(3)),exitT:Number(Yi.toFixed(3)),y:Math.round(window.scrollY)}}},window.__objs={doorGroup:rt,doorFloor:Mr,swarm:$n,orbitGroup:hi,figureGroup:mt?mt.group:null,scene:lt,camera:Se,coin:Xt});var Hn=new Lenis({duration:wt?0:1.2,easing:i=>Math.min(1,1.001-Math.pow(2,-10*i)),smoothWheel:!wt});Hn.on("scroll",ScrollTrigger.update);var Eb=()=>{if(typeof Hn.resize=="function"&&Hn.resize(),typeof Hn.scroll=="number"){let i=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);Hn.scroll>i&&(Hn.scroll=i)}};if(typeof ResizeObserver=="function"){let i=0;new ResizeObserver(()=>{i||(i=requestAnimationFrame(()=>{i=0,Eb()}))}).observe(document.documentElement)}document.getElementById("stageTimeline")?.setAttribute("data-pin","");document.getElementById("stageVoices")?.setAttribute("data-pin","");document.getElementById("stageClosing")?.setAttribute("data-pin","");gsap.ticker.add(i=>{Hn.raf(i*1e3)});gsap.ticker.lagSmoothing(0);(ga||Sc)&&(window.lenis=Hn);document.querySelector(".closing-cta")?.addEventListener("click",i=>{i.preventDefault(),Hn.scrollTo(0,{duration:1.8,easing:e=>1-Math.pow(1-e,3)})});var qm=gsap.timeline({scrollTrigger:{trigger:".hero",start:"top top",end:"55% top",scrub:!0}});qm.to(".hero-title",{opacity:0,y:-34,ease:"cinematicSilk",duration:.32},0);qm.to(".scroll-hint",{opacity:0,ease:"cinematicSilk",duration:.22},0);qm.to("#haloWrap",{opacity:0,ease:"cinematicSilk",duration:.62},.38);ScrollTrigger.create({trigger:".hero",start:"top top",end:"bottom top",scrub:!0,onUpdate:i=>{En=i.progress,!!0&&i.progress<.25&&(Qt=0,yn=0,rt&&(rt.visible=!1))},onLeaveBack:()=>{if(!0){Qt=1;return}Qt=0,yn=0,rt&&(rt.visible=!1)}});Gt==="doorway"&&ScrollTrigger.create({trigger:"#stageObjective",start:"top 70%",end:"top 15%",scrub:!0,onUpdate:i=>{if(!0){Qt=1;return}Qt=F.clamp(i.progress,0,1)}});ScrollTrigger.create({trigger:"#stageObjective",start:"top top",end:"bottom top",scrub:!0,onUpdate:i=>{let e=i.progress;if(Gt==="doorway"){Qt=1;return}e<=0?Qt=0:e<.15?Qt=e/.15:e<=.35?Qt=1:e<.55?Qt=Math.max(0,1-(e-.35)/.2):Qt=0},onLeave:()=>{Gt!=="doorway"&&(Qt=0)},onLeaveBack:()=>{Gt!=="doorway"&&(Qt=0)}});if(Gt==="doorway"){ScrollTrigger.create({trigger:"#stageRoom",start:"top 85%",end:"+=250%",scrub:!0,onUpdate:r=>{kt=r.progress}}),ScrollTrigger.create({trigger:"#stagePipeline",start:"top 80%",end:"top 30%",scrub:!0,onUpdate:r=>{Yi=r.progress},onLeave:()=>{Yi=1},onLeaveBack:()=>{Yi=0}}),ScrollTrigger.create({trigger:"#stagePipeline",start:"top 85%",end:"top 20%",scrub:!0,onUpdate:r=>{Qt=1-F.clamp(r.progress,0,1)},onLeave:()=>{Qt=0},onEnterBack:()=>{Qt=1}}),ScrollTrigger.create({trigger:"#stageRoom",start:"top 100%",end:"bottom 0%",onLeave:()=>{xu(),ma()},onLeaveBack:()=>{xu(),ma()}});let i=document.getElementById("roomTitle"),e=document.getElementById("roomLead"),t=document.getElementById("roomSub");if(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches){let r=document.querySelector(".axes-reading-trace");r&&(r.textContent=D("toca un punto \u2192 fecha \xB7 voz \xB7 fragmento"))}let n=document.getElementById("stageRoomContainer");if(i&&e&&t){let r={v:0},o=()=>{n&&n.style.setProperty("--room-scrim",r.v.toFixed(3))},s=1/285;gsap.timeline({scrollTrigger:{trigger:"#stageRoom",start:"top top",end:"bottom bottom",scrub:!0}}).fromTo(r,{v:0},{v:1,duration:16*s,ease:"none",onUpdate:o},112*s).fromTo(i,{opacity:0,y:18},{opacity:1,y:0,duration:14*s,ease:"none"},118*s).fromTo(e,{opacity:0,y:18},{opacity:1,y:0,duration:14*s,ease:"none"},130*s).fromTo(t,{opacity:0,y:14},{opacity:1,y:0,duration:14*s,ease:"none"},144*s).to(i,{opacity:0,y:-14,duration:10*s,ease:"none"},255*s).to(e,{opacity:0,y:-14,duration:10*s,ease:"none"},259*s).to(t,{opacity:0,y:-12,duration:10*s,ease:"none"},263*s).to(r,{v:.5,duration:10*s,ease:"none",onUpdate:o},263*s).to(r,{v:0,duration:6*s,ease:"none",onUpdate:o},279*s)}}var Wp=document.querySelector(".voices-intro"),MM=document.getElementById("voiceExplorer");Wp&&MM&&gsap.timeline({scrollTrigger:{trigger:".voice-profile-phase",start:"top 85%",end:"bottom bottom",scrub:!0}}).fromTo(Wp,{opacity:0,y:18},{opacity:1,y:0,duration:.12,ease:"none"},.04).fromTo(MM,{opacity:0,y:24},{opacity:1,y:0,duration:.14,ease:"none"},.16).to(Wp,{opacity:0,y:-14,duration:.08,ease:"none"},.9);var eC=gsap.timeline({scrollTrigger:{trigger:"#stageObjective",start:"top top",end:"bottom bottom",scrub:!0}});eC.fromTo("[data-objective]",{opacity:0,y:30},{opacity:1,y:0,duration:.22,ease:"cinematicOut",stagger:.05},.06).to("[data-objective]",{opacity:0,y:-25,duration:.2,ease:"cinematicIn"},.8);(function(){let e=document.getElementById("stageBridge");if(!e)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches){e.classList.add("is-static");return}ScrollTrigger.create({trigger:e,start:"top 80%",end:"bottom 30%",onUpdate:o=>{aa=o.progress,o.getVelocity()<-1?Fo=-1:o.getVelocity()>1&&(Fo=1)},onLeave:()=>{aa=1,Fo=1},onLeaveBack:()=>{aa=0,Fo=1}});let n=document.querySelector("#stagePipeline .pipe-header"),r=document.getElementById("demoFrame");n&&r&&gsap.timeline({scrollTrigger:{trigger:n,start:"top 125%",end:"top 85%",scrub:.55}}).fromTo(n,{autoAlpha:0,y:14},{autoAlpha:1,y:0,ease:"none"},0).fromTo(r,{autoAlpha:0,y:18,scale:.985},{autoAlpha:1,y:0,scale:1,ease:"none"},0)})();(function(){let e=document.getElementById("methodDemo");!e||typeof ScrollTrigger>"u"||ScrollTrigger.create({trigger:e,start:"top top",end:"bottom bottom",onUpdate:t=>{oo=t.progress},onLeave:()=>{oo=1},onLeaveBack:()=>{oo=0}})})();(function(){let e=document.getElementById("methodDemo");if(!e)return;let t=e.querySelector(".demo-stage"),n=document.getElementById("demoFrame"),r=document.getElementById("demoCaption"),o=[...document.querySelectorAll("#demoSteps button")],s=[D("El mismo fragmento puede contener se\xF1ales que empujan la decisi\xF3n en direcciones distintas."),D("\xABLas holguras se han estrechado\xBB: menos capacidad ociosa empuja al lado restrictivo. Una se\xF1al hawkish."),D("El riesgo inflacionario queda contenido: la lectura se inclina al lado expansivo. Una se\xF1al dovish."),D("Las dos se\xF1ales conviven en una misma intervenci\xF3n. Aqu\xED se compensan: el modelo devuelve neutral, con un score de {score}.",{score:`\u22120${Sn}002`})],a=-1;wn(()=>{s=[D("El mismo fragmento puede contener se\xF1ales que empujan la decisi\xF3n en direcciones distintas."),D("\xABLas holguras se han estrechado\xBB: menos capacidad ociosa empuja al lado restrictivo. Una se\xF1al hawkish."),D("El riesgo inflacionario queda contenido: la lectura se inclina al lado expansivo. Una se\xF1al dovish."),D("Las dos se\xF1ales conviven en una misma intervenci\xF3n. Aqu\xED se compensan: el modelo devuelve neutral, con un score de {score}.",{score:`\u22120${Sn}002`})],r.textContent=s[Math.max(0,a)]});function c(f){f!==a&&(a=f,n.classList.remove("s0","s1","s2","s3"),n.classList.add(`s${f}`),rb=f,e&&(e.dataset.state=String(f)),r.textContent=s[f],o.forEach((h,g)=>{g===f?h.setAttribute("aria-current","step"):h.removeAttribute("aria-current")}))}let l=o.map(f=>f.querySelector(".demo-step-fill"));function u(f){let h=Math.min(3.9999,Math.max(0,f*4)),g=Math.floor(h),x=h-g,p=g===0?1/0:x/.1,m=g<3?(1-x)/.1:1/0;r.style.opacity=Math.min(1,p,m).toFixed(3),l.forEach((y,_)=>{y&&(y.style.width=`${Math.round(Math.min(1,Math.max(0,h-_))*100)}%`)})}let d=matchMedia("(prefers-reduced-motion: reduce)");if(o.forEach((f,h)=>{f.addEventListener("click",()=>{let g=e.getBoundingClientRect().top+window.scrollY,x=Math.max(1,e.offsetHeight-t.offsetHeight),p=g+x*((h+.5)/4);d.matches?Hn.scrollTo(p,{immediate:!0}):Hn.scrollTo(p,{duration:.9,easing:m=>1-Math.pow(1-m,3)})})}),c(0),d.matches){c(3),u(1);return}ScrollTrigger.create({trigger:e,start:"top top",end:"bottom bottom",scrub:!0,onUpdate:f=>{let h=Math.min(3,Math.max(0,Math.floor(f.progress*4)));c(h),u(f.progress)},onLeaveBack:()=>{c(0),u(0)},onLeave:()=>{c(3),u(1)}})})();Eu(async()=>{let{initTimeline:i}=await Promise.resolve().then(()=>(_v(),xv));i()});Eu(async()=>{let{initValidation:i}=await Promise.resolve().then(()=>(Pv(),Lv));i()});var vb=document.querySelectorAll("[data-quote]");function Mb(){vb.forEach(i=>{let e=i.dataset.quoteId,t=e?un.find(a=>a.id===e):null;if(!t)return;let n=i.querySelector(".quote-text"),r=i.querySelector(".quote-author"),o=i.querySelector(".quote-tag"),s=JE(t);n&&(n.setAttribute("lang","es"),n.textContent=s?t.text:ks(t.text)),r&&(r.textContent=`\u2014 ${t.participant}, ${Er(t)}${s?D(" (comunicado oficial)"):""}`),o&&(o.textContent=(t.label||"neutral").charAt(0).toUpperCase()+(t.label||"neutral").slice(1)),i.setAttribute("aria-label",D("Abrir cita {label} de {who}, {when}",{label:t.label,who:t.participant,when:Er(t)}))})}Mb();wn(Mb);vb.forEach(i=>{gsap.fromTo(i,{opacity:0,y:24},{opacity:1,y:0,duration:.8,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 88%",toggleActions:"play none none reverse"}}),i.addEventListener("click",()=>{let e=i.dataset.quoteId,t=i.dataset.quoteParticipant,n=parseInt(i.dataset.quoteYear,10),r=e?un.findIndex(o=>o.id===e):-1;if(r<0&&t&&(r=un.findIndex(o=>o.participant===t&&o.year===n)),r<0&&t&&(r=un.findIndex(o=>o.participant===t)),r>=0){Co.card=i,zs(r);let o=i.getBoundingClientRect();Ac(r,{x:o.left+o.width/2,y:o.top+o.height/2})}}),i.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),i.click())})});var vm=[],bM=!1;function bb(){document.querySelectorAll("[data-closing]").forEach(i=>{if(i.matches("a, button")){if(bM)return;gsap.fromTo(i,{opacity:0,y:16},{opacity:1,y:0,duration:.9,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 92%",toggleActions:"play none none reverse"}});return}let e=i.textContent.replace(/\s+/g," ").trim(),t=new SplitText(i,{type:"words",wordsClass:"word-reveal",aria:"none"});t.words.forEach(o=>o.setAttribute("aria-hidden","true"));let n=document.createElement("span");n.className="sr-only",n.textContent=e,i.appendChild(n);let r=gsap.fromTo(t.words,{opacity:0,y:12},{opacity:1,y:0,duration:.7,stagger:.028,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 85%",toggleActions:"play none none reverse"}});vm.push({split:t,tween:r,srOnly:n})}),bM=!0}function tC(){for(;vm.length;){let{split:i,tween:e,srOnly:t}=vm.pop();e&&(e.scrollTrigger?.kill(),e.kill()),t?.remove(),i.revert()}}bb();var nC=[{trigger:"#stageObjective",color:"#0c1020"},{trigger:"#stageRoom",color:"#0b0f1c"},{trigger:"#stagePipeline",color:"#0c1020"},{trigger:"#stageResults",color:"#0b0f1c"},{trigger:"#stageVoices",color:"#0b101c"},{trigger:"#stageClosing",color:"#0a0e1a"}];nC.forEach(({trigger:i,color:e})=>{ScrollTrigger.create({id:`bg${i}`,trigger:i,start:"top center",end:"bottom center",onToggle:t=>{t.isActive&&(gsap.to("html",{backgroundColor:e,duration:1.2,ease:"power2.inOut"}),gsap.to("body",{backgroundColor:e,duration:1.2,ease:"power2.inOut"}))}})});var Jr=document.getElementById("ambientGlow"),TM=Jr||document.documentElement,iC=[{trigger:"#hero",alpha:.16},{trigger:"#stageObjective",alpha:.14},{trigger:"#stageRoom",alpha:.07},{trigger:"#stagePipeline",alpha:.018},{trigger:"#stageResults",alpha:.035},{trigger:"#stageVoices",alpha:.035},{trigger:"#stageClosing",alpha:.08}];function Mm(i,e=!1){if(e){Jr?Jr.style.opacity=String(i):TM.style.setProperty("--ambient-alpha",String(i));return}let t=()=>Jr&&Jr.classList.remove("is-fading");Jr&&Jr.classList.add("is-fading"),gsap.to(TM,{...Jr?{opacity:i}:{"--ambient-alpha":i},duration:1.25,ease:"power2.inOut",overwrite:"auto",onComplete:t,onInterrupt:t})}Mm(.16,!0);iC.forEach(({trigger:i,alpha:e})=>{ScrollTrigger.create({id:`ambient${i}`,trigger:i,start:"top center",end:"bottom center",onEnter:()=>Mm(e),onEnterBack:()=>Mm(e)})});var SM=0,rC=()=>{ScrollTrigger.sort(),ScrollTrigger.refresh(),clearTimeout(SM),SM=setTimeout(()=>{ScrollTrigger.sort(),ScrollTrigger.refresh()},120)},Tb=()=>{Eb(),Xm(),db(),rC()},wM=0,oC=150;function Ad(){clearTimeout(wM),wM=setTimeout(Tb,oC)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(Ad);window.addEventListener("load",Ad);xc.onLoad=(()=>{let i=xc.onLoad;return()=>{i(),Ad()}})();ip(Ad);function sC(){let i=null;return document.querySelectorAll('section[id], [id^="stage"]').forEach(e=>{let t=e.getBoundingClientRect();t.top<=1&&t.bottom>1&&(!i||t.top>i.top)&&(i={el:e,offset:-t.top})}),i||{el:null,y:window.scrollY}}function aC(i){if(i.el){let e=i.el.getBoundingClientRect().top+window.scrollY;Hn.scrollTo(e+(i.offset||0),{immediate:!0})}else Hn.scrollTo(i.y||0,{immediate:!0})}async function Sb(){if(!Mp){if(!AM){td=!td;return}Mp=!0,Wh(!0);try{let i=ln?"es":"en";PE(i),i==="en"&&await kh(),tC();let e=sC();ji.classList.contains("visible")&&qo();try{localStorage.setItem("rpm-lang",i)}catch{}Vh();let t=new URL(location.href);t.searchParams.set("lang",i),history.replaceState(null,"",t.href),i==="en"?(zh(),Gh()):NE(),bb(),UE(),Tb(),aC(e)}finally{Mp=!1,Wh(!1)}}}(function(){if(!new URLSearchParams(location.search).has("probe"))return;let e=document.createElement("pre");e.style.cssText="position:fixed;left:8px;bottom:8px;z-index:99999;background:rgba(0,0,0,.85);color:#7CFC7C;font:12px/1.35 monospace;padding:8px;margin:0;pointer-events:none;border-radius:6px;max-width:92vw;white-space:pre-wrap",document.body.appendChild(e),window.__probe=[];let t=()=>{let n=document.querySelector("#methodDemo .demo-frame"),r=document.querySelector("#methodDemo .demo-stage");if(n&&r){let o=n.getBoundingClientRect(),s=r.getBoundingClientRect(),a={scrollY:Math.round(window.scrollY),stageTop:Math.round(s.top*10)/10,frameTop:Math.round(o.top*10)/10,offset:Math.round((o.top-s.top)*10)/10};window.__probe.push(a),window.__probe.length>3e3&&window.__probe.shift(),e.textContent=`scrollY ${a.scrollY}
stageTop ${a.stageTop}
frameTop ${a.frameTop}
offset ${a.offset}  (debe ser constante)`}requestAnimationFrame(t)};t()})();(function(){try{let l="color:#ffd76a;background:#0a0e1a;padding:2px 8px;border-radius:3px;",u="color:#8a93a6;background:#0a0e1a;padding:2px 0;";console.log("%cRPM \xB7 La sala donde ocurre la pol\xEDtica monetaria",l+"font-weight:bold;font-size:13px;"),console.log("%cThree.js + scroll cuadro a cuadro. Once a\xF1os de actas del Consejo del Banco Central de Chile, 2005\u20132015.",u),console.log("%cSi est\xE1s leyendo esto, eres de los nuestros: view-source bienvenido.",u)}catch{}let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?D("Vuelve a la sala \xB7 RPM 2005\u20132015"):t});let n=document.createElement("div");n.className="wow-grain",n.setAttribute("aria-hidden","true");let r=document.createElement("div");r.className="wow-vignette",r.setAttribute("aria-hidden","true"),document.body.appendChild(r),document.body.appendChild(n),document.addEventListener("click",l=>{let u=l.target?.closest?.('a[href^="#"]:not(.skip-link)');if(!u)return;let d=u.getAttribute("href");if(!d||d.length<2)return;let f=document.querySelector(d);f&&(l.preventDefault(),Hn.scrollTo(f,{duration:e?0:1.7,easing:h=>1-Math.pow(1-h,4)}),f.setAttribute("tabindex","-1"),f.focus({preventScroll:!0}))});let o=[...document.querySelectorAll(".closing-cta, .voice-detail-actions button, .voice-detail-actions a")],s=9,a=(l,u)=>{for(let d=0;d<o.length;d++){let f=o[d],h=f.getBoundingClientRect();if(h.width===0){f.style.transform&&(f.style.transform="");continue}let g=l-(h.left+h.width/2),x=u-(h.top+h.height/2),p=Math.max(h.width,h.height)*.75+46,m=Math.hypot(g,x);if(m<p){let y=(1-m/p)*.32,_=F.clamp(g*y,-s,s),M=F.clamp(x*y,-s,s);f.style.transition="transform .18s ease-out",f.style.transform=`translate(${_.toFixed(1)}px, ${M.toFixed(1)}px)`}else f.style.transform&&(f.style.transition="transform .55s cubic-bezier(0.22, 1.4, 0.36, 1)",f.style.transform="")}};window.addEventListener("pointermove",l=>{l.pointerType!=="touch"&&a(l.clientX,l.clientY)},{passive:!0});let c="border-color .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s cubic-bezier(0.16,1,0.3,1)";document.querySelectorAll(".quote-card").forEach(l=>{l.addEventListener("pointermove",u=>{if(u.pointerType==="touch")return;let d=l.getBoundingClientRect(),f=(u.clientX-d.left)/d.width-.5,h=(u.clientY-d.top)/d.height-.5;l.style.transition=`transform .12s ease-out, ${c}`,l.style.transform=`perspective(800px) rotateX(${(-h*5).toFixed(2)}deg) rotateY(${(f*6).toFixed(2)}deg) translateY(-3px)`}),l.addEventListener("pointerleave",()=>{l.style.transition=`transform .6s cubic-bezier(0.22, 1.2, 0.36, 1), ${c}`,l.style.transform=""})})})();(function(){let e=[...document.querySelectorAll("#methodEvaluation strong[data-count]")];if(!e.length||wt||!("IntersectionObserver"in window))return;let t=(r,o,s)=>r.toFixed(o).replace(".",Sn)+s.replace(/&nbsp;/g,"\xA0");wn(()=>{e.forEach(r=>{r.textContent=t(parseFloat(r.dataset.count),parseInt(r.dataset.decimals||"0",10),r.dataset.suffix||"")})});let n=(r,o)=>{let s=parseFloat(r.dataset.count),a=parseInt(r.dataset.decimals||"0",10),c=r.dataset.suffix||"",l=1500,u=performance.now()+o,d=f=>{let h=Math.min(Math.max((f-u)/l,0),1),g=1-Math.pow(1-h,4);r.textContent=t(s*g,a,c),h<1&&requestAnimationFrame(d)};requestAnimationFrame(d)};ip(()=>{let r=new IntersectionObserver(o=>{o.some(s=>s.isIntersecting)&&(r.disconnect(),e.forEach((s,a)=>n(s,a*120)))},{threshold:.4});r.observe(e[0].closest(".method-eval-grid")||e[0])})})();function cC(){let i=document.getElementById("langToggle");if(!i||document.getElementById("shareTools"))return;let e=document.createElement("div");e.id="shareTools",e.className="share-tools";let t=document.createElement("a");t.className="tool-btn"+(bp?"":" is-disabled"),t.href=bp||"#",t.textContent="GitHub",bp||(t.setAttribute("aria-disabled","true"),t.addEventListener("click",d=>d.preventDefault()));let n=document.createElement("button");n.type="button",n.className="tool-btn",n.innerHTML=Iv+'<span class="tool-label"></span>';let r=n.querySelector(".tool-label"),o=!1,s=0,a=()=>{n.setAttribute("aria-label",D("Compartir esta p\xE1gina")),r&&(r.textContent=o?D("Enlace copiado"):D("Compartir"))},c=d=>{let f=n.querySelector("svg");f&&(f.outerHTML=d)},l=()=>{o=!0,n.classList.add("is-copied"),c(SA),a(),clearTimeout(s),s=setTimeout(()=>{o=!1,n.classList.remove("is-copied"),c(Iv),a()},1800)};n.addEventListener("click",async()=>{let d=new URL(location.href);d.searchParams.set("lang",ln?"en":"es");let f=d.href;if(navigator.share){try{await navigator.share({title:document.title,url:f})}catch{}return}try{await navigator.clipboard.writeText(f),l()}catch{let h=document.createElement("textarea");h.value=f,h.style.position="fixed",h.style.opacity="0",document.body.appendChild(h),h.select();try{document.execCommand("copy")&&l()}catch{}h.remove()}});let u=()=>{let d=D("C\xF3digo en GitHub (pr\xF3ximamente)");t.setAttribute("aria-label",d),t.title=d};e.append(t,n,i),document.body.appendChild(e),a(),u(),wn(()=>{a(),u()})}AM=!0;window.__rpmReady=!0;td&&(td=!1,Sb());
