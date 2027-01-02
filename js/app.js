/* app.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al correr
   `npm run build:js` (que `npm start` ejecuta solo).
   Fuentes: js/*.js (ver js/README.md) + three@0.160.0 (tree-shaken).
   Edítalas y corre `npm run build:js`. */
var jM=Object.defineProperty;var Ui=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var yd=(i,e)=>{for(var t in e)jM(i,t,{get:e[t],enumerable:!0})};var Jy,PS,IS,eE,oi,DS,Ai,Qy,Sf,X,at,Pn,tE,nE,Xr,Tf,iE,rE,oE,Fs=Ui(()=>{Jy=i=>String(i||"").trim().toLowerCase().startsWith("en")?"en":"es",PS=(i,e)=>{let t=new URLSearchParams(i||"").get("lang");return Jy(t||e)},IS=()=>{try{return typeof localStorage<"u"?localStorage.getItem("rpm-lang"):null}catch{return null}},eE=typeof location<"u"?PS(location.search,IS()):"es",oi=eE==="en",DS=oi?"en-US":"es-CL",Ai=oi?".":",",Qy=(i,e,t)=>{let n=i&&i[e]||e;return t?n.replace(/\{(\w+)\}/g,(r,o)=>Object.prototype.hasOwnProperty.call(t,o)?String(t[o]):r):n},Sf=()=>typeof window<"u"&&window.__I18N_EN||null,X=(i,e)=>Qy(oi?Sf()?.texts:null,i,e),at=i=>Number(i).toLocaleString(DS),Pn=(i,e=3)=>Number(i).toFixed(e).replace(".",Ai),tE=(i,e)=>{let[t,n,r]=String(e||"").split("-").map(Number);return!t||!n||!r?"":new Date(t,n-1,r).toLocaleDateString(i==="en"?"en-US":"es-CL",{day:"numeric",month:"long",year:"numeric"})},nE=i=>tE(eE,i),Xr=i=>i?oi?tE("en",i.date)||i.formatted_date||i.date||"":i.formatted_date||i.date||"":"",Tf=null,iE=()=>!oi||typeof document>"u"||Sf()?Promise.resolve():(Tf||(Tf=new Promise(i=>{let e=document.createElement("script"),t=!1,n=()=>{t||(t=!0,i())};e.src="js/data/i18n-en.min.js",e.async=!0,e.onload=n,e.onerror=n,document.head.appendChild(e),setTimeout(n,4e3)})),Tf),rE=()=>{if(!oi||typeof document>"u")return;let i=Sf();if(!i)return;document.documentElement.lang="en",i.title&&(document.title=i.title);let e=(n,r)=>{n.innerHTML=r};for(let[n,r]of Object.entries(i.html||{})){let o=document.querySelector(n);o&&e(o,r)}for(let[n,r]of Object.entries(i.htmlAll||{}))document.querySelectorAll(n).forEach((o,s)=>{r[s]!=null&&e(o,r[s])});let t=(n,r)=>{for(let[o,s]of Object.entries(r))n.setAttribute(o,s)};for(let[n,r]of Object.entries(i.attrs||{})){let o=document.querySelector(n);o&&t(o,r)}for(let[n,r]of Object.entries(i.attrsAll||{}))document.querySelectorAll(n).forEach((o,s)=>{r[s]&&t(o,r[s])})},oE=()=>{if(typeof document>"u"||document.getElementById("langToggle"))return;let i=document.createElement("button");i.id="langToggle",i.type="button",i.className="lang-toggle",i.textContent=oi?"ES":"EN",i.title=oi?"Ver la p\xE1gina en espa\xF1ol":"View page in English",i.setAttribute("aria-label",oi?"Ver la p\xE1gina en espa\xF1ol":"View page in English"),i.addEventListener("click",()=>{let e=oi?"es":"en";try{localStorage.setItem("rpm-lang",e)}catch{}let t=new URL(location.href);t.searchParams.set("lang",e),location.href=t.href}),document.body.appendChild(i)}});function qr(){let i=document.documentElement,e=window.visualViewport;return{width:Math.max(i?.clientWidth||e?.width||window.innerWidth,1),height:Math.max(i?.clientHeight||e?.height||window.innerHeight,1)}}function fE(){return qr().width<=767}function mn(){return ou===null&&(ou=Object.freeze(qr())),ou}function Cf(){ou=null}var ou,Lf=Ui(()=>{ou=null;typeof window<"u"&&(window.addEventListener("resize",Cf),window.addEventListener("orientationchange",Cf),window.visualViewport&&window.visualViewport.addEventListener("resize",Cf))});function pE(){return Dn.pinned>=0?Dn.pinned:Dn.hover}function su(){return Dn.pinned>=0}function Pf(i){Dn.hover=i}function If(){Dn.hover=-1}function Bs(i){Dn.pinned=i,Dn.hover=-1}function au(){Dn.pinned=-1,Dn.hover=-1}var Dn,Un,Ro,Yr,Df=Ui(()=>{Dn={hover:-1,pinned:-1};Un={participant:null,rendered:null,quoteIndex:-1},Ro={card:null},Yr={index:-1}});var Pt,WS,XS,vE,Of,jr,Os,ME,Hf,bE,Hs,Za,du,hu=Ui(()=>{Pt=(i,e=0)=>{let t=Math.sin((i+1)*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},WS=(i,e,t)=>Math.min(Math.max(i,e),t),XS=i=>{let e=i?.score;return e==null||e===""||!Number.isFinite(Number(e))?.7:WS(Math.abs(Number(e)),0,1)},vE=i=>{let e=i?.label||"neutral",t=XS(i),n=String(i?.date||"").length+String(i?.text||"").length,r=Math.sin(n*9301+49297)*233280,o=r-Math.floor(r);return e==="hawkish"?.3+t*.4:e==="dovish"?-(.3+t*.4):(o-.5)*.18},Of=(i,e)=>{if(i>=1)return 1;if(i<=0)return 0;let t=Math.min(e,100)/(1e3/60);return 1-Math.pow(1-i,t)},jr=(i,e,t,n)=>i+(e-i)*Of(t,n),Os=i=>{let e=String(i??"");return e?/[“”«»"]/.test(e)?`\xAB${e}\xBB`:`\u201C${e}\u201D`:""},ME=i=>/^Comunicado\b/i.test(String(i?.text||"")),Hf=()=>typeof window<"u"&&window.CORPUS?window.CORPUS:null,bE=()=>Hf()?.anios||[],Hs=i=>{let e=Hf()?.actores||[];if(!i)return null;let t=r=>String(r||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),n=t(i);return e.find(r=>t(r.actor)===n)||null},Za=()=>Hf()?.resumen||null,du=(i=Za())=>{let e=Number(i?.filasValidas??i?.filas);return Number.isFinite(e)&&e>0?e:null}});var Yf,r5,RE,CE,LE,pu=Ui(()=>{Yf=Object.freeze(Array.from({length:11},(i,e)=>2005+e)),r5=Yf.length,RE=10,CE=new Date(2005,0,1),LE=new Date(2015,11,31)});var mu,qS,PE,YS,IE,DE=Ui(()=>{mu=i=>String(i||"").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g,""),qS=["s","es","a","o","as","os","se","aria","arias","ario","arios"],PE=new Map,YS=i=>{let e=PE.get(i);if(!e){let t=i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),n=qS.join("|");e=new RegExp(`(^|[^a-z0-9])${t}(${n})?(?=$|[^a-z0-9])`),PE.set(i,e)}return e},IE=(i,e)=>{let t=mu(e);return t?YS(t).test(String(i||"")):!1}});var UE={};yd(UE,{initVoiceExplorer:()=>jS});function jS({quotes:i,openQuote:e,closeQuotePanel:t}){let n=document.getElementById("voiceRail"),r=document.getElementById("voiceDirectoryMeta"),o=document.getElementById("voiceDetailEmpty"),s=document.getElementById("voiceDetailContent"),a=document.getElementById("voiceDetailName"),c=document.getElementById("voiceDetailMeta"),l=document.getElementById("voiceDetailSummary"),u=document.getElementById("voiceDetailQuote"),d=document.getElementById("voiceDetailCitation"),h=document.getElementById("voiceDetailOpen"),f=document.getElementById("voiceProfileOpen"),g=document.getElementById("voiceProfilePanel"),x=document.getElementById("voiceProfileClose"),p=document.getElementById("voiceProfileTitle"),m=document.getElementById("voiceProfileSubtitle"),y=document.getElementById("voiceTopicList"),_=document.getElementById("voiceTopicOther"),v=document.getElementById("voiceProfileEvidenceQuote"),C=document.getElementById("voiceProfileEvidenceCitation"),w=document.getElementById("voiceProfileSource"),A=document.getElementById("voiceDetailCorpus"),L=document.getElementById("voiceDetailSource"),E=g?.querySelector(".voice-profile-dialog");if(!n||!r||!o||!s||!h||!f||!g||!E||!x||!y||!_||!v||!C||!w||!i.length)return;let T=U=>{let ue=String(U.date||"").match(/^(\d{4})/);return Number(ue?ue[1]:U.year)},D=new Map;i.forEach((U,ue)=>{let se=T(U);if(!Number.isFinite(se)||se<2005||se>2015)return;let b=U.participant||X("Participante an\xF3nimo");D.has(b)||D.set(b,[]),D.get(b).push({q:U,index:ue,normalizedText:mu(U.text)})});let O=Array.from(D,([U,ue])=>{let se=Hs(U);if(se?.tipo!=="miembro_consejo"||!se.n)return null;let b={hawkish:0,dovish:0,neutral:0},M=ue.map(({q:B})=>T(B)).filter(Number.isFinite);return ue.forEach(({q:B})=>{let J=B.label in b?B.label:"neutral";b[J]+=1}),{name:U,rows:ue,count:ue.length,toneCounts:b,minYear:M.length?Math.min(...M):"\u2014",maxYear:M.length?Math.max(...M):"\u2014"}}).filter(Boolean).sort((U,ue)=>ue.count-U.count||U.name.localeCompare(ue.name,"es")),ne=O.filter(U=>Hs(U.name)?.apta).length,P=O.reduce((U,ue)=>U+ue.count,0);r.textContent=X("{voices} consejeros con citas \xB7 {comparable} con muestra apta para comparaci\xF3n \xB7 {curated} citas curadas",{voices:O.length,comparable:ne,curated:P}),n.innerHTML="";let H=[],z=null,Q={hawkish:X("hawkish (restrictiva)"),dovish:X("dovish (expansiva)"),neutral:"neutral"},K=U=>U===1?X("fragmento citado"):X("fragmentos citados"),Y=U=>at(U),re=(U,ue=2)=>{let se=Number(U);return Number.isFinite(se)?`${se>=0?"+":"\u2212"}${Pn(Math.abs(se),ue)}`:"\u2014"},oe=U=>{if(!U||!U.length)return null;let ue=U.slice().sort((se,b)=>{let M=String(se.q.date||se.q.year||""),B=String(b.q.date||b.q.year||"");return M.localeCompare(B)||se.index-b.index});return ue[Math.floor((ue.length-1)/2)]},pe=U=>{let ue=Hs(U.name),se=new Map((window.CORPUS?.topicos||[]).map(b=>[b.id,b]));return(ue?.perfilTematico?.ejes||[]).map(b=>{let M=(b.componentes||[]).map(Z=>se.get(Z)).filter(Boolean),B=[...new Set(M.flatMap(Z=>Z.terminos||[]))].slice(0,5),J=U.rows.filter(Z=>B.some(ee=>IE(Z.normalizedText,mu(ee))));return{definition:{id:b.id,short:b.corto,label:b.nombre},rows:J,value:Number(b.prop||0)*100,corpusShare:Number(b.proporcionCorpus||0)*100,index:b.indiceBase100,components:M,terms:B,sampleSize:Number(ue?.perfilTematico?.muestra||0),comparisonEligible:!!ue?.perfilTematico?.aptaRadarComparativo}})},q=(U,ue,se)=>{y.innerHTML="",U.forEach(b=>{let M=document.createElement("button");M.type="button",M.className="voice-topic-row",M.setAttribute("aria-pressed","false"),M.setAttribute("aria-label",X("{label}: {value} por ciento de la mezcla en los seis ejes seleccionados; referencia del corpus {share} por ciento.",{label:X(b.definition.label),value:Pn(b.value,1),share:Pn(b.corpusShare,1)}));let B=document.createElement("span");B.className="voice-topic-row-top";let J=document.createElement("span");J.textContent=X(b.definition.label);let Z=document.createElement("strong");Z.textContent=`${Pn(b.value,1)} %`,B.append(J,Z);let ee=document.createElement("span");ee.className="voice-topic-track",ee.setAttribute("aria-hidden","true");let xe=document.createElement("i");xe.className="voice-topic-bar",xe.style.width=`${Math.max(0,Math.min(100,b.value))}%`;let ce=document.createElement("i");ce.className="voice-topic-reference",ce.style.left=`${Math.max(0,Math.min(100,b.corpusShare))}%`,ee.append(xe,ce);let me=document.createElement("span");me.className="voice-topic-terms";let we=b.comparisonEligible?X("\xCDndice base 100 {index}",{index:Number(b.index??0).toFixed(0)}):X("Muestra NMF descriptiva {n}; \xEDndice comparativo omitido",{n:Y(b.sampleSize)});me.textContent=X("{comparison} \xB7 referencia corpus {share} %",{comparison:we,share:Pn(b.corpusShare,1)}),M.append(B,ee,me),M.addEventListener("click",()=>{y.querySelectorAll(".voice-topic-row").forEach(De=>{let te=De===M;De.classList.toggle("is-active",te),De.setAttribute("aria-pressed",String(te))}),Me(ue,b.rows,X(b.definition.label),!1)}),y.appendChild(M)})},ie=U=>{_.innerHTML="";let ue=U?.perfilTematico?.otrosComponentes||[],se=document.createElement("details");se.className="voice-topic-other-details";let b=document.createElement("summary"),M=Number(U?.perfilTematico?.otrosProp||0)*100;b.textContent=`${X("Otros componentes")} \xB7 ${ue.length} \xB7 ${Pn(M,1)} ${X("% de los 14 t\xF3picos")}`,se.appendChild(b);let B=document.createElement("p");B.className="voice-topic-other-note",B.textContent=X("FASE_2 excluye estos componentes de la comparaci\xF3n de especializaci\xF3n: re\xFAnen estructura documental, decisiones comunes y un tema financiero mixto. Se muestran para transparencia y no se suman como un solo eje."),se.appendChild(B);let J=document.createElement("ul");return J.className="voice-topic-other-list",ue.forEach(Z=>{let ee=document.createElement("li");ee.dataset.topicComponent=Z.id;let xe=document.createElement("span");xe.className="voice-topic-other-row";let ce=document.createElement("span");ce.className="voice-topic-other-heading",ce.textContent=X(Z.nombre);let me=document.createElement("strong"),we=Number(Z.proporcionSobre14||0)*100;me.textContent=`${Pn(we,1)} %`,ce.appendChild(me);let De=document.createElement("span");De.className="voice-topic-other-track",De.setAttribute("aria-hidden","true");let te=document.createElement("i");te.style.width=`${Math.min(100,Math.max(0,we))}%`,De.appendChild(te),xe.append(ce,De),ee.appendChild(xe),J.appendChild(ee)}),se.appendChild(J),_.appendChild(se),se},fe=null,ve=null;function Me(U,ue,se=null,b=!0){let M=oe(ue)||(b?oe(U.rows):null);if(!M){v.textContent=se?X("La muestra curada no contiene una coincidencia l\xE9xica para \xAB{topic}\xBB; no se presenta una cita general como si representara ese tema.",{topic:se}):X("No hay una cita atribuida en la muestra curada para esta voz."),C.textContent="",w.hidden=!0,w.removeAttribute("href");return}v.textContent=Os(M.q.text||X("Sin texto disponible")),C.textContent=`\u2014 ${M.q.participant||U.name}, ${Xr(M.q)||M.q.year||X("fecha no especificada")}`,M.q.source?(w.href=M.q.source,w.hidden=!1):(w.hidden=!0,w.removeAttribute("href"))}function Oe(U,ue=null){if(!U)return;let se=pe(U),b=Hs(U.name);p.textContent=U.name;let M=b?.apta?X(" \xB7 muestra NMF apta para comparar"):X(" \xB7 muestra NMF descriptiva: bajo el m\xEDnimo de 100 intervenciones NMF para comparar perfiles");m.textContent=X("{n} filas H/D/N en {m} reuniones del corpus analizable \xB7 muestra curada visible: {count} fragmentos{sampleNote}",{n:at(Number(b?.n||0)),m:at(Number(b?.reuniones||0)),count:U.count,sampleNote:M}),q(se,U,U.count);let B=ie(b),J=se.find(Z=>Z.definition.id===ue);if(J){let Z=y.querySelectorAll(".voice-topic-row")[se.indexOf(J)];Z?.classList.add("is-active"),Z?.setAttribute("aria-pressed","true")}else y.querySelector(".voice-topic-row")?.setAttribute("tabindex","0");B?.querySelector("summary")?.setAttribute("tabindex","0"),Me(U,J?.rows||U.rows,J?X(J.definition.label):null,!J)}function ke(U){U&&(Oe(U),ve=document.activeElement,g.hidden=!1,g.setAttribute("aria-hidden","false"),g.removeAttribute("inert"),document.body.classList.add("voice-profile-modal-open"),requestAnimationFrame(()=>g.classList.add("is-open")),x.focus({preventScroll:!0}))}function Ae(){g.hidden||(g.classList.remove("is-open"),g.setAttribute("aria-hidden","true"),g.setAttribute("inert",""),document.body.classList.remove("voice-profile-modal-open"),clearTimeout(fe),fe=setTimeout(()=>{g.hidden=!0,ve&&typeof ve.focus=="function"&&ve.focus({preventScroll:!0}),ve=null},340))}let ot=()=>[...g.querySelectorAll('a[href], button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])')].map(U=>U).filter(U=>!U.hidden&&!U.closest("[hidden]")&&!U.closest("[inert]")&&(U.getClientRects().length>0||window.getComputedStyle(U).display!=="none"&&window.getComputedStyle(U).visibility!=="hidden"));g.setAttribute("inert",""),g.addEventListener("click",U=>{U.target===g&&Ae()}),x.addEventListener("click",Ae),g.querySelectorAll("[data-voice-profile-close]").forEach(U=>U.addEventListener("click",Ae)),g.querySelector(".voice-profile-dialog")?.addEventListener("keydown",U=>{U.key!=="Enter"&&U.key!==" "||!(U.target instanceof HTMLElement)||!U.target.matches(".voice-topic-row")||(U.preventDefault(),U.target.click())}),window.addEventListener("keydown",U=>{if(U.key==="Escape"&&!g.hidden){U.preventDefault(),Ae();return}if(U.key!=="Tab"||g.hidden)return;let ue=ot();if(!ue.length){U.preventDefault(),x.focus({preventScroll:!0});return}let se=ue[0],b=ue[ue.length-1];U.shiftKey&&(document.activeElement===se||!g.contains(document.activeElement))?(U.preventDefault(),b.focus()):!U.shiftKey&&(document.activeElement===b||!g.contains(document.activeElement))&&(U.preventDefault(),se.focus())});function an(U){if(!U){o.hidden=!1,s.hidden=!0,Un.quoteIndex=-1;return}let ue=oe(U.rows),se=[`${U.toneCounts.hawkish} ${Q.hawkish}`,`${U.toneCounts.dovish} ${Q.dovish}`,`${U.toneCounts.neutral} neutral${U.toneCounts.neutral===1?"":oi?"s":"es"}`].join(" \xB7 ");if(o.hidden=!0,s.hidden=!1,a.textContent=U.name,c.textContent=`${U.count} ${K(U.count)} \xB7 ${U.minYear}\u2013${U.maxYear}`,l.textContent=X("Se\xF1ales detectadas en sus fragmentos citados: {tones}.",{tones:se}),u.textContent=Os(ue.q.text||X("Sin texto disponible")),d.textContent=`\u2014 ${ue.q.participant||U.name}, ${Xr(ue.q)||ue.q.year||X("fecha no especificada")}`,Un.quoteIndex=ue.index,L&&(ue.q.source?(L.hidden=!1,L.href=ue.q.source):(L.hidden=!0,L.removeAttribute("href"))),A){let b=Hs(U.name);if(b){A.hidden=!1,A.innerHTML="";let M=document.createElement("strong");M.textContent=X("{n} filas H/D/N en el corpus analizable",{n:Y(b.n)}),A.append(M,document.createTextNode(" "+X("({m} {meetings} de 132) \xB7 H {h} / D {d} / N {n} \xB7 score medio {score} (no calibrado)",{m:Y(b.reuniones),meetings:b.reuniones===1?X("reuni\xF3n"):X("reuniones"),h:Y(b.h),d:Y(b.d),n:Y(b.n_),score:re(b.score)})))}else A.hidden=!0,A.textContent=""}}function Se(U){z=z===U?null:U,Un.participant=z,z&&(Un.rendered=z),H.forEach(({card:ue,voice:se})=>{let b=se.name===z;ue.setAttribute("aria-pressed",String(b))}),an(z?O.find(ue=>ue.name===z):null),typeof t=="function"&&t()}f.addEventListener("click",()=>{let U=z?O.find(ue=>ue.name===z):null;ke(U)}),O.forEach((U,ue)=>{let se=document.createElement("div");se.setAttribute("role","listitem"),se.className="voice-card-item";let b=document.createElement("button");b.type="button",b.className="voice-card",b.setAttribute("aria-pressed","false"),b.setAttribute("aria-label",X("Seleccionar {name}: {count} {frag} entre {min} y {max}.",{name:U.name,count:U.count,frag:K(U.count),min:U.minYear,max:U.maxYear})),b.innerHTML=`
      <span class="voice-card-index"></span>
      <span class="voice-card-name"></span>
      <span class="voice-card-meta"></span>
      <span class="voice-card-years"></span>
      <span class="voice-signal-bar" aria-hidden="true">
        <i class="hawkish"></i><i class="dovish"></i><i class="neutral"></i>
      </span>`,b.querySelector(".voice-card-index").textContent=String(ue+1).padStart(2,"0"),b.querySelector(".voice-card-name").textContent=U.name,b.querySelector(".voice-card-meta").textContent=`${U.count} ${K(U.count)}`,b.querySelector(".voice-card-years").textContent=`${U.minYear}\u2013${U.maxYear}`,["hawkish","dovish","neutral"].forEach(M=>{b.querySelector(`.voice-signal-bar .${M}`).style.width=`${U.toneCounts[M]/U.count*100}%`}),b.addEventListener("click",()=>Se(U.name)),se.appendChild(b),n.appendChild(se),H.push({card:b,voice:U})});let Fe="Enrique Marshall Rivera";O.some(U=>U.name===Fe)&&Se(Fe),h.addEventListener("click",()=>{Un.quoteIndex<0||(Bs(Un.quoteIndex),e(Un.quoteIndex,{x:window.innerWidth*.54,y:window.innerHeight*.62}))})}var NE=Ui(()=>{Df();DE();pu();hu();Fs()});function Qa(){return Co||(window.d3?(Co=Promise.resolve(window.d3),Co):(Co=new Promise((i,e)=>{let t=document.createElement("script");t.src="js/vendor/d3.min.js",t.async=!0,t.onload=()=>i(window.d3),t.onerror=()=>{Co=null,e(new Error("No se pudo cargar js/vendor/d3.min.js"))},document.head.appendChild(t)}),Co))}var Co,jf=Ui(()=>{Co=null});var zE={};yd(zE,{annualPointLabel:()=>Kf,bindAnnualPointInteractions:()=>BE,getAnnualComposition:()=>KS,getTimelineNote:()=>OE,initTimeline:()=>_w,renderAnnualDetail:()=>$f});function ZS(i){let e=i.height<620,t=Math.min(1060,i.width-40),n=e?Math.max(230,Math.min(300,i.height-132)):320,r=e?{top:24,right:18,bottom:44,left:46}:{top:40,right:30,bottom:60,left:56};return{shortViewport:e,width:t,height:n,margin:r,innerW:t-r.left-r.right,innerH:n-r.top-r.bottom}}function JS(i,e,t){let n=d3.scaleTime().domain([CE,LE]).range([0,e]),r=d3.max(i,s=>Math.abs(s.value))||.1,o=d3.scaleLinear().domain([-r,r]).nice(5).range([t,0]);return{x:n,y:o}}function QS(i,e,t,n,r,o){i.append("g").attr("transform",`translate(0,${r})`).call(d3.axisBottom(e).ticks(d3.timeYear.every(n<520?4:2)).tickFormat(d3.timeFormat("%Y"))).selectAll("text").style("fill","#e8ecf5").style("font-size","clamp(14px, 1.25vw, 16px)"),i.selectAll(".domain, .tick line").style("stroke","rgba(255,255,255,0.12)"),i.append("g").call(d3.axisLeft(t).ticks(4).tickFormat(s=>{if(Math.abs(s)<1e-9)return"0";let a=o===2?d3.format(".2f")(Math.abs(s)):d3.format(".1f")(Math.abs(s));return`${s>0?"+":"\u2212"}${a.replace(".",Ai)}`})).selectAll("text").style("fill","#e8ecf5").style("font-size","clamp(13px, 1.15vw, 15px)"),i.selectAll(".domain").style("stroke","none"),i.selectAll(".tick line").style("stroke","rgba(255,255,255,0.06)")}function ew(i,e,t){i.append("line").attr("x1",0).attr("x2",t).attr("y1",e(0)).attr("y2",e(0)).style("stroke","rgba(255,255,255,0.15)").style("stroke-dasharray","4,4")}function tw(i){let e="lineGrad",t=i.append("defs").append("linearGradient").attr("id",e).attr("x1","0%").attr("x2","100%");return t.append("stop").attr("offset","0%").attr("stop-color","#8ab4f8"),t.append("stop").attr("offset","50%").attr("stop-color","#ffd76a"),t.append("stop").attr("offset","100%").attr("stop-color","#8ab4f8"),e}function nw(i,e,t,n,r){let o=d3.line().defined(c=>c.value!==null).x(c=>t(c.date)).y(c=>n(c.value)).curve(d3.curveLinear),s=i.append("path").datum(e).attr("fill","none").attr("stroke",`url(#${r})`).attr("stroke-width",2.5).attr("d",o),a=s.node().getTotalLength();return s.attr("stroke-dasharray",a).attr("stroke-dashoffset",a),{path:s,totalLen:a}}function iw(i){let e=i.append("g").attr("class","timeline-spark").attr("opacity",0).attr("aria-hidden","true");e.append("circle").attr("class","timeline-spark-halo").attr("r",9),e.append("circle").attr("class","timeline-spark-core").attr("r",3.2);let t=i.append("text").attr("class","timeline-spark-year").attr("text-anchor","middle").attr("aria-hidden","true");return{spark:e,sparkYear:t}}function rw(i,e,t){let n=[];return i.forEach(r=>{let o=e(r.date),s=t/(2*Math.max(1,i.length-1)),a=Math.max(0,Number(r.reuniones)||0);for(let c=0;c<a;c+=1)n.push({cx:o-s+(c+.5)/a*2*s})}),n}function ow(i,e,t){return i.append("g").attr("class","timeline-meetings").attr("aria-hidden","true").selectAll("line").data(e).enter().append("line").attr("x1",n=>n.cx).attr("x2",n=>n.cx).attr("y1",t-8).attr("y2",t-2).style("stroke","rgba(255,255,255,0.13)").style("stroke-width",1.5)}function aw(i,e,t,n){return i.append("g").attr("class","timeline-points").selectAll("circle").data(e).enter().append("circle").attr("class","timeline-point").attr("cx",r=>t(r.date)).attr("cy",r=>n(r.value)).attr("r",4).style("fill",sw).style("stroke","#0a0e1a").style("stroke-width",2).style("opacity",.16)}function cw(i,e,t){let n=i.nodes();n.forEach((r,o)=>{r.setAttribute("role","button"),r.setAttribute("tabindex",o===0?"0":"-1"),r.setAttribute("aria-pressed",o===0?"true":"false"),r.setAttribute("aria-label",Kf(r.__data__))}),BE(n,e,r=>$f(document,r),t),i.append("title").text(Kf)}function lw(i,e,t,n,r,o){let s=o<520?2:1;return i.append("g").attr("class","timeline-values").selectAll("text").data(e.filter((a,c)=>c%s===0)).enter().append("text").attr("x",a=>t(a.date)).attr("y",a=>n(a.value)+(a.value>=0?-10:16)).attr("text-anchor","middle").style("fill","rgba(232,236,245,0.62)").style("font","600 10px var(--font-body)").style("font-variant-numeric","tabular-nums").style("opacity",.08).text(a=>`${a.value>=0?"+":"\u2212"}${Pn(Math.abs(a.value),r)}`)}function uw(i,e,t){i.append("text").attr("class","timeline-direction timeline-direction--high").attr("x",e).attr("y",12).attr("text-anchor","end").text(X("Hawkish \xB7 se\xF1al restrictiva +")),i.append("text").attr("class","timeline-direction timeline-direction--low").attr("x",e).attr("y",t+26).attr("text-anchor","end").text(X("Dovish \xB7 se\xF1al expansiva \u2212"))}function dw(i,e,t,n){let r=n,o=0;for(let s=0;s<e.length&&i>=t(e[s].date)-.5;s+=1)r=e[s].year,o=e[s].value;return{year:r,value:o}}function hw(i){return e=>{if(!i.path)return;let t=Math.max(0,Math.min(1,e)),n=t*i.totalLen;i.path.attr("stroke-dashoffset",i.totalLen-n);let r=i.path.node().getPointAtLength(n),o=r.x;i.spark.attr("transform",`translate(${r.x},${r.y})`).attr("opacity",t>.004?1:0);let{year:s,value:a}=dw(o,i.series,i.x,2005);i.sparkYear.attr("x",Math.max(16,Math.min(i.innerW-16,o))).attr("y",a>=0?Math.min(i.innerH-14,r.y+24):Math.max(14,r.y-22)).text(String(s));let c=l=>l<=o+.5;i.points.style("opacity",l=>c(i.x(l.date))?.95:.16),i.valueLabels.style("opacity",l=>c(i.x(l.date))?1:.08),i.meetingTicks.style("stroke",l=>c(l.cx)?"rgba(255,215,106,0.75)":"rgba(255,255,255,0.13)")}}function HE(i){let{state:e}=i,t=document.getElementById("timelineContainer");if(!t)return;let n=i.yearSelect?.value||String(2005);e.built&&d3.select(t).selectAll("*").remove(),e.built=!0;let r=ZS(qr()),{width:o,height:s,margin:a,innerW:c,innerH:l}=r,u=i.corpusSeries,d=new Map(u.map(D=>[D.year,D])),h=$S;i.noteEl&&(i.noteEl.innerHTML=h.note(Za())),i.timelineDetail&&i.timelineDetail.setAttribute("aria-describedby","timelineSelectedSummary timelineCompositionText");let f=d3.select(t).append("svg").attr("width",o).attr("height",s).attr("viewBox",`0 0 ${o} ${s}`).attr("role","group").attr("aria-label",h.aria).attr("aria-describedby","timelineNote").style("max-width","100%").style("height","auto"),g=f.append("g").attr("transform",`translate(${a.left},${a.top})`),{x,y:p}=JS(u,c,l),m=2;QS(g,x,p,o,l,m),ew(g,p,c);let y=tw(f),_=i.years.map(D=>d.get(D)||{year:D,date:new Date(D,6,1),value:null,hasSample:!1}),{path:v,totalLen:C}=nw(g,_,x,p,y);e.path=v,e.totalLen=C;let{spark:w,sparkYear:A}=iw(g),L=ow(g,rw(u,x,c),l),E=aw(g,u,x,p);cw(E,u,n);let T=lw(g,u,x,p,m,o);uw(g,c,l),gsap.to(t,{opacity:1,duration:.3}),e.render=hw({path:v,totalLen:C,series:u,x,innerW:c,innerH:l,spark:w,sparkYear:A,points:E,valueLabels:T,meetingTicks:L}),i.syncPinHeight(),e.pinRefreshScheduled||(e.pinRefreshScheduled=!0,requestAnimationFrame(()=>{e.pinRefreshScheduled=!1,ScrollTrigger.refresh()}))}function fw(i){return()=>{i.state.pending||(i.state.pending=!0,Qa().then(()=>{i.state.pending=!1,HE(i)}).catch(t=>{i.state.pending=!1,console.warn("L\xEDnea de tiempo sin d3:",t)}))}}function pw(){let i=Array.from({length:11},(o,s)=>2005+s),e=document.getElementById("timelineNote"),t=bE().filter(o=>i.includes(o.anio)).map(o=>({year:o.anio,date:new Date(o.anio,6,1),value:Number(o.tono),h:o.h,d:o.d,n_:o.n_,total:o.n,reuniones:o.reuniones})),n=document.getElementById("timelineDetail"),r=document.getElementById("timelineYearSelect");return r&&(r.innerHTML="",t.forEach(o=>{let s=document.createElement("option");s.value=String(o.year),s.textContent=String(o.year),r.appendChild(s)})),$f(document,t.find(o=>o.year===2005)),{years:i,corpusSeries:t,noteEl:e,timelineDetail:n,yearSelect:r}}function mw(i,e){return()=>{let n=[i,document.getElementById("timelineNote"),document.getElementById("timelineContainer"),document.querySelector(".timeline-next"),document.getElementById("timelineDetail")].filter(r=>r!==null).reduce((r,o)=>r+o.getBoundingClientRect().height,0);e.style.minHeight=`${Math.max(window.innerHeight,n+window.innerHeight*.16)}px`}}function gw(){let i=document.getElementById("stageResults");if(!i)return!1;let e=i.getBoundingClientRect();return e.top<window.innerHeight*2.5&&e.bottom>-window.innerHeight*1.5}function xw(){let i=document.getElementById("stageResults");if(!i||typeof IntersectionObserver>"u")return;let e=new IntersectionObserver(t=>{t.some(n=>n.isIntersecting)&&(e.disconnect(),Qa().catch(()=>{}))},{rootMargin:"150% 0px 150% 0px"});e.observe(i)}function _w(){let i=document.querySelector("[data-timeline-title]"),e=document.getElementById("stageTimeline"),t=document.querySelector(".timeline-pin-wrapper");if(!e||!t||!i)return;let n=mw(i,t);n(),window.addEventListener("resize",n),ScrollTrigger.addEventListener("refresh",n),window.__timelineResizeCleanup=()=>ScrollTrigger.removeEventListener("refresh",n),gsap.fromTo(i,{opacity:0,y:20},{opacity:1,y:0,duration:.8,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 88%",toggleActions:"play none none reverse"}});let r={built:!1,pending:!1,path:null,totalLen:0,render:()=>{},pinRefreshScheduled:!1},o={...pw(),state:r,syncPinHeight:n},s=fw(o);xw(),yw(o,s)}function yw(i,e){ScrollTrigger.create({trigger:"#stageResults",start:"top 85%",once:!0,onEnter:()=>e()});let t;window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{i.state.built&&HE(i)},200)}),ScrollTrigger.create({trigger:"#stageTimeline",start:"top top",end:"bottom bottom",pin:".timeline-pin-wrapper",scrub:.5,onUpdate:n=>i.state.render(n.progress),onRefresh:()=>{!i.state.built&&gw()&&e()}})}var $f,Kf,FE,BE,OE,KS,$S,sw,kE=Ui(()=>{jf();Lf();pu();hu();Fs();$f=(i,e)=>{let t=i.getElementById("timelineSelectedYear"),n=i.getElementById("timelineYearSelect"),r=i.getElementById("timelineSelectedSummary"),o=i.getElementById("timelineCompositionText"),s=i.getElementById("timelineHawkish"),a=i.getElementById("timelineDovish"),c=i.getElementById("timelineNeutral"),l=i.getElementById("timelineShareSummary");if(!e||!t||!r||!o||!s||!a||!c)return;let u=e.year??e.anio,d=Number(e.total??e.n)||0,h=Number(e.h)||0,f=Number(e.d)||0,g=Number(e.n_)||0;t.textContent=String(u),n&&(n.value=String(u));let x=Number(e.value??e.tono??0);if(r.textContent=X("{total} intervenciones H/D/N \xB7 {reuniones} reuniones \xB7 se\xF1al textual {signal}",{total:at(d),reuniones:at(Number(e.reuniones||0)),signal:`${x>=0?"+":"\u2212"}${Pn(Math.abs(x),3)}`}),o.textContent=`Hawkish ${at(h)} \xB7 Dovish ${at(f)} \xB7 Neutral ${at(g)}`,l){let p=m=>`${d?Pn(m/d*100,1):`0${Ai}0`} %`;l.textContent=X("Participaci\xF3n del a\xF1o \xB7 Hawkish {h} \xB7 Dovish {d} \xB7 Neutral {n}",{h:p(h),d:p(f),n:p(g)})}s.style.width=`${d?h/d*100:0}%`,a.style.width=`${d?f/d*100:0}%`,c.style.width=`${d?g/d*100:0}%`},Kf=(i={})=>{let e=i.year??i.anio,t=Number(i.value??i.tono??0),n=Number(i.total??i.n)||0,r=Number(i.h)||0,o=Number(i.d)||0,s=Number(i.n_)||0,a=`${t>=0?"+":"\u2212"}${Pn(Math.abs(t),3)}`;return X("{year}: se\xF1al textual {signal} \xB7 {total} intervenciones (H {h} / D {d} / N {n}) \xB7 {reuniones} reuniones",{year:e,signal:a,total:at(n),h:at(r),d:at(o),n:at(s),reuniones:at(Number(i.reuniones||0))})},FE=new WeakMap,BE=(i,e,t,n=null)=>{let r=Array.isArray(i[0])?i:[i],o=e.map((d,h)=>r.map(f=>f[h]).filter(Boolean)),a=o.flat()[0]?.ownerDocument?.getElementById("timelineYearSelect"),c=-1,l=(d,h=!1,f=0)=>{d<0||d>=e.length||!o[d]?.length||(c=d,o.forEach((g,x)=>{let p=x===c;g.forEach(m=>{m.setAttribute("aria-pressed",String(p)),m.setAttribute("tabindex",p?"0":"-1"),m.classList.toggle("is-selected",p),m.tagName.toLowerCase()==="circle"&&m.setAttribute("r",p?"6":"4")})}),h&&o[d][f]?.focus(),a&&(a.value=String(e[d].year??e[d].anio)),t(e[d]))};if(a){let d=FE.get(a);d||(d={selectYear:null},a.addEventListener("change",()=>d.selectYear?.(a.value)),FE.set(a,d)),d.selectYear=h=>{let f=e.findIndex(g=>String(g.year??g.anio)===String(h));f>=0&&l(f)}}r.forEach((d,h)=>{d.forEach((f,g)=>{f.addEventListener("click",()=>l(g)),f.addEventListener("keydown",x=>{let p=null;x.key==="Enter"||x.key===" "?p=g:x.key==="ArrowRight"||x.key==="ArrowDown"?p=Math.min(e.length-1,g+1):x.key==="ArrowLeft"||x.key==="ArrowUp"?p=Math.max(0,g-1):x.key==="Home"?p=0:x.key==="End"&&(p=e.length-1),p!==null&&(x.preventDefault(),l(p,p!==g,h))})})});let u=e.findIndex(d=>String(d.year??d.anio)===String(n));e.length&&l(u>=0?u:0)},OE=i=>{let e=du(i)||0,t=i?.noDecidibles??0,n=e?Pn(i.neutral/e*100,1):"\u2014";return X("Cada punto calcula <strong>(hawkish \u2212 dovish) / total H/D/N del a\xF1o</strong>; incluye las intervenciones neutrales. La serie suma {analyzable} intervenciones clasificables; el archivo bruto contiene {filas} filas y {undecidable} no decidible queda fuera. Neutrales en el universo clasificable: {neutralShare} %. H/D/N es se\xF1al textual, no una medici\xF3n de la decisi\xF3n efectiva; el score del modelo no est\xE1 calibrado.",{analyzable:at(e),filas:i?.filas!=null?at(i.filas):at(9725),undecidable:t,neutralShare:n})},KS=i=>i.map(e=>{let t=Number(e.n)||0,n=Number(e.h)||0,r=Number(e.d)||0,o=Number(e.n_)||0;return{year:Number(e.year??e.anio),total:t,hawkish:n,dovish:r,neutral:o,shares:t>0?{hawkish:n/t,dovish:r/t,neutral:o/t}:{hawkish:0,dovish:0,neutral:0}}}),$S={aria:X("Se\xF1al textual anual del corpus: (hawkish \u2212 dovish) sobre el total de intervenciones H/D/N clasificables de cada a\xF1o"),note:OE};sw=i=>i.value>0?"#ffd76a":i.value<0?"#8ab4f8":"#cfd6e4"});var ev={};yd(ev,{INDEX_FACTOR:()=>YE,SHIFT_THRESHOLD:()=>jE,formatEs:()=>ht,initValidation:()=>Dw,meetingRankLabel:()=>$E,meetingUncertainty:()=>KE,toIndex:()=>Ew});function ZE(i,e){let t=null;return()=>window[e]?Promise.resolve(window[e]):t||(t=new Promise((n,r)=>{let o=document.createElement("script");o.src=i,o.async=!0,o.onload=()=>{window[e]?n(window[e]):r(new Error(`${i} no defini\xF3 window.${e}`))},o.onerror=()=>{t=null,r(new Error(`No se pudo cargar ${i}`))},document.head.appendChild(o)}),t)}function bw(i){let e=document.getElementById("anchorQuotes");if(!e)return;let t={h:"Hawkish",d:"Dovish",n:"Neutral"};(i.citasAncla||[]).forEach(n=>{let r=document.createElement("article");r.className=`anchor-card anchor-card--${n.etiqueta}`;let o=document.createElement("span");o.className="anchor-tag",o.textContent=t[n.etiqueta]||n.etiqueta;let s=document.createElement("blockquote");s.textContent=n.texto;let a=document.createElement("footer");a.textContent=`${n.actor} \xB7 ${gu(n.fecha)} \xB7 prob. ${t[n.etiqueta]?.toLowerCase()||""} ${ht(n.prob,2)} ${X("(no calibrada)")} \xB7 score ${gn(n.score,2)}`;let c=document.createElement("a");c.href=n.fuente,c.target="_blank",c.rel="noopener noreferrer",c.textContent=X("Ver acta en bcentral.cl \u2197"),a.appendChild(document.createTextNode(" \xB7 ")),a.appendChild(c),r.append(o,s,a),e.appendChild(r)})}function Tw(i){let e=document.getElementById("heatmapGrid"),t=document.getElementById("heatmapCaption");if(!e)return;let n=i.heatmap||[],r=document.createElement("table");r.className="heatmap-table";let o=document.createElement("thead"),s=document.createElement("tr");[X("Eje tem\xE1tico"),"Hawkish %","Dovish %","Neutral %",X("Tono neto"),"n"].forEach(c=>{let l=document.createElement("th");l.textContent=c,l.scope="col",s.appendChild(l)}),o.appendChild(s),r.appendChild(o);let a=document.createElement("tbody");if(n.forEach(c=>{let l=document.createElement("tr");[{text:`${X(c.corto)} \u2014 ${X(c.nombre)}`,className:"heatmap-axis"},{text:ht(c.h,1),shade:[255,215,106,Math.min(.85,c.h/25)]},{text:ht(c.d,1),shade:[138,180,248,Math.min(.85,c.d/25)]},{text:ht(c.n_,1),shade:[203,213,225,.12]},{text:gn(c.tono,3),className:c.tono>.02?"is-tonoh":c.tono<-.02?"is-tonod":""},{text:at(c.n),className:"heatmap-n"}].forEach((d,h)=>{let f=h===0?document.createElement("th"):document.createElement("td");if(h===0&&(f.scope="row"),f.textContent=d.text,d.className&&(f.className=d.className),d.shade){let[g,x,p,m]=d.shade;f.style.background=`rgba(${g},${x},${p},${m.toFixed(2)})`,m>=.4&&(f.style.color="#14100a")}l.appendChild(f)}),a.appendChild(l)}),r.appendChild(a),e.replaceChildren(r),t&&n.length){let c=n[0],l=n.slice(1),u=Math.min(...l.map(h=>h.tono)),d=Math.max(...l.map(h=>h.tono));t.textContent=X("Solo la inflaci\xF3n es direccional: hawkish {h}% \xB7 dovish {d}% \xB7 tono neto {tono} (n={n}). Los otros cinco ejes quedan entre {min} y {max}: la postura nace de la inflaci\xF3n, no del discurso general.",{h:ht(c.h,1),d:ht(c.d,1),tono:gn(c.tono,3),n:at(c.n),min:gn(u,3),max:gn(d,3)})}}function GE(i,e,t,n){let r=document.createElement("div");r.className="prevalence-row";let o=document.createElement("span");o.className="prevalence-name",o.textContent=e;let s=document.createElement("span");s.className="prevalence-track",["gold","natural"].forEach(c=>{let l=c==="gold"?t:n,u=document.createElement("i");u.className=`prevalence-bar prevalence-bar--${c}`,u.style.width=`${Math.round(l*100)}%`,u.title=`${c==="gold"?"Gold":X("Prevalencia natural")}: ${ht(l,3)}`,s.appendChild(u)});let a=document.createElement("span");a.className="prevalence-values",a.textContent=`${ht(t,3)} \u2192 ${ht(n,3)}`,r.append(o,s,a),i.appendChild(r)}function Sw(i){let e=document.createElement("p");e.className="prevalence-legend";let t=(n,r)=>{let o=document.createElement("span");o.className="prevalence-legend-item";let s=document.createElement("i");return s.className=`legend-swatch legend-swatch--${n}`,s.setAttribute("aria-hidden","true"),o.append(s,document.createTextNode(r)),o};e.append(t("gold",X("Precisi\xF3n en el gold enriquecido (barra superior)")),t("natural",X("Precisi\xF3n con prevalencia natural del corpus (barra inferior)"))),i.appendChild(e)}function ww(i){let e=document.getElementById("prevalenceBanner");if(!e)return;let t=i.prevalencia||{};Sw(e),GE(e,X("Precisi\xF3n hawkish"),t.hGold,t.hNatural),GE(e,X("Precisi\xF3n dovish"),t.dGold,t.dNatural);let n=document.createElement("p");n.className="prevalence-chips",n.textContent=X("El gold es una muestra enriquecida (234 neutrales de 299), no la prevalencia natural del corpus (H {h}% \xB7 D {d}%). Baseline de diccionario: {diccionario} (cifra del cotejo previo, no recalculada en esta entrega) frente a {wc600} del W+C+600 en la misma evaluaci\xF3n ciega. Cuando el ensamble es un\xE1nime acierta {unanime}; con desacuerdo, {desacuerdo} (muestra chica: tambi\xE9n se declara). Solo {pct}% de las intervenciones ({n}) queda bajo 0,5 de probabilidad m\xE1xima no calibrada.",{h:ht(499/9724*100,1),d:ht(360/9724*100,1),diccionario:ht(t.diccionario,3),wc600:ht(t.wc600,3),unanime:ht(t.unanime,3),desacuerdo:ht(t.desacuerdo,3),pct:ht(t.probBajaPct,1),n:at(t.probBajaN)}),e.appendChild(n)}function JE(i,e){let t=Aw(),n={top:26,right:16,bottom:44,left:48};i.replaceChildren();let r=d3.select(i).append("svg").attr("width",t).attr("height",e).attr("viewBox",`0 0 ${t} ${e}`).style("max-width","100%").style("height","auto"),o=r.append("g").attr("transform",`translate(${n.left},${n.top})`),s=t-n.left-n.right,a=e-n.top-n.bottom;return{svg:r,g:o,width:t,height:e,innerW:s,innerH:a}}function QE(i,e,t){i.append("g").attr("transform",`translate(0,${t})`).call(d3.axisBottom(e).ticks(d3.timeYear.every(2)).tickFormat(d3.timeFormat("%Y"))).selectAll("text").style("fill","#e8ecf5").style("font-size","12px"),i.selectAll(".domain, .tick line").style("stroke","rgba(255,255,255,0.12)")}function VE(i){return`${gu(i.fecha)} \xB7 ${X("\xEDndice")} ${gn(i.indice,1)} \xB7 ${X("Consejo:")} ${Zf(i)}`}function Cw(i,e,t,n,r){let o=i.append("g").attr("class","tpm-markers").selectAll("g").data(e.filter(a=>a.accion)).enter().append("g").attr("class","tpm-marker").attr("data-meeting",a=>a.id).attr("transform",a=>`translate(${t(ec(a.fecha))},${n(a.indice)})`).attr("tabindex",0).attr("role","button").attr("aria-label",a=>VE(a)).style("cursor","pointer");o.each(function(c){let l=d3.select(this),u=Math.abs(Number(c.magPb||0)),d=3+Math.min(5,u/60);l.append("circle").attr("class","tpm-marker-hit").attr("r",10).style("fill","rgba(0,0,0,0)").style("pointer-events","all"),c.accion==="subir"?l.append("path").attr("d",`M0,${-d} L${d},${d} L${-d},${d} Z`):c.accion==="bajar"?l.append("path").attr("d",`M0,${d} L${d},${-d} L${-d},${-d} Z`):l.append("rect").attr("x",-5).attr("y",-1.4).attr("width",10).attr("height",2.8),l.selectAll("path, rect").attr("fill",Rw[c.accion]).attr("fill-opacity",.92).attr("stroke","#0a0e1a").attr("stroke-width",1.3).style("pointer-events","none"),l.append("title").text(VE(c))});let s=o.node()?.parentNode;if(s){let a=c=>{let u=(c instanceof Element?c.closest(".tpm-marker"):null)?.getAttribute("data-meeting");u&&r?.(u)};s.addEventListener("click",c=>a(c.target)),s.addEventListener("keydown",c=>{let l=c.key;l!=="Enter"&&l!==" "||(c.preventDefault(),a(c.target))})}return o}function WE(i,e){if(typeof d3>"u")return;let t=document.getElementById("tpmChart"),n=document.getElementById("tpmCaption");if(!t)return;let r=i.reuniones||[],o=window.innerHeight<620,{g:s,innerW:a,innerH:c}=JE(t,o?260:340);t.setAttribute("role","img"),t.setAttribute("aria-label",X("\xCDndice de tono por reuni\xF3n en escala menos diez a m\xE1s diez, con la TPM acordada por el Consejo."));let l=d3.scaleTime().domain([new Date(2005,0,1),new Date(2015,11,31)]).range([0,a]),u=d3.scaleLinear().domain([-10,10]).range([c,0]);s.append("g").call(d3.axisLeft(u).ticks(4).tickFormat(g=>gn(g,0))).selectAll("text").style("fill","#e8ecf5").style("font-size","12px"),s.selectAll(".domain").style("stroke","none"),s.selectAll(".tick line").style("stroke","rgba(255,255,255,0.06)"),s.append("line").attr("x1",0).attr("x2",a).attr("y1",u(0)).attr("y2",u(0)).style("stroke","rgba(255,255,255,0.18)").style("stroke-dasharray","4,4"),QE(s,l,c);let d=d3.line().x(g=>l(ec(g.fecha))).y(g=>u(g.indice)).curve(d3.curveLinear);s.append("path").datum(r).attr("fill","none").attr("stroke","#ffd76a").attr("stroke-width",2).attr("d",d);let h=a<560;if(s.append("g").attr("class","tpm-shifts").selectAll("circle").data(r.filter(g=>Math.abs(Number(g.shift3||0))>=jE)).enter().append("circle").attr("cx",g=>l(ec(g.fecha))).attr("cy",g=>u(g.indice)).attr("r",h?5.25:6.5).attr("fill","none").attr("stroke",h?"rgba(255,255,255,0.38)":"rgba(255,255,255,0.45)").attr("stroke-dasharray","3,3"),[{id:"RPM-2009-02-12",texto:X("2009 \xB7 crisis: giro dovish"),anchor:"start",dx:10,yLabel:h?u(7.4):14},{id:"RPM-2015-03-19",texto:X("2015 \xB7 giro hawkish"),anchor:"end",dx:-12,dy:-36,yLabel:h?u(5.4):void 0}].forEach(({id:g,texto:x,anchor:p,dx:m,dy:y=-20,yLabel:_})=>{let v=r.find(L=>L.id===g);if(!v)return;let C=l(ec(v.fecha)),w=u(v.indice),A=_??Math.max(12,w+y);s.append("line").attr("class","chart-annotation-line").attr("x1",C).attr("x2",C).attr("y1",w).attr("y2",A+4),s.append("text").attr("class","chart-annotation").attr("x",C+m).attr("y",A).attr("text-anchor",p).text(x)}),Cw(s,r,l,u,e),s.append("text").attr("class","chart-note-text").attr("x",a).attr("y",12).attr("text-anchor","end").text(X("Hawkish + \xB7 \xEDndice \u221210/+10 (tono \xD740)")),n){let g=i.validacion?.porAccion||{},x=p=>gn(g[p]?.tono,3);n.textContent=X("El \xEDndice por reuni\xF3n contra la magnitud firmada de los acuerdos: correlaci\xF3n {corr} en {nPares} de {total} reuniones (una sin magnitud registrada en el acta). Tono medio seg\xFAn lo acordado: subir {subir} \xB7 bajar {bajar} \xB7 mantener {mantener}. Los anillos marcan giros del shift (media de 3 reuniones vs las 3 previas, |shift| \u2265 0,08): 2009 crisis dovish y 2015. Tri\xE1ngulos: direcci\xF3n acordada; tama\xF1o: magnitud en pb. Es asociaci\xF3n descriptiva, no causalidad.",{corr:ht(i.validacion?.corr,3),nPares:i.validacion?.nPares||"\u2014",total:r.length,subir:x("subir"),bajar:x("bajar"),mantener:x("mantener")})}}function XE(i){if(typeof d3>"u")return;let e=document.getElementById("dispersionChart"),t=document.getElementById("dispersionNote");if(!e)return;let n=(i.reuniones||[]).filter(p=>p.consejeros&&p.consejo),r=window.innerHeight<620,{g:o,innerW:s,innerH:a}=JE(e,r?240:320);e.setAttribute("role","img"),e.setAttribute("aria-label",X("Banda de dispersi\xF3n de los consejeros por reuni\xF3n y l\xEDnea del Consejo institucional."));let c=d3.scaleTime().domain([new Date(2005,0,1),new Date(2015,11,31)]).range([0,s]),l=d3.scaleLinear().domain([-1,1]).range([a,0]);o.append("g").call(d3.axisLeft(l).ticks(4).tickFormat(p=>gn(p,1))).selectAll("text").style("fill","#e8ecf5").style("font-size","12px"),o.selectAll(".domain").style("stroke","none"),o.selectAll(".tick line").style("stroke","rgba(255,255,255,0.06)"),o.append("line").attr("x1",0).attr("x2",s).attr("y1",l(0)).attr("y2",l(0)).style("stroke","rgba(255,255,255,0.18)").style("stroke-dasharray","4,4"),QE(o,c,a);let u=p=>c(ec(p.fecha)),d=d3.area().x(u).y0(p=>l(p.consejeros.min)).y1(p=>l(p.consejeros.max));o.append("path").datum(n).attr("class","dispersion-band").attr("fill","rgba(138,180,248,0.20)").attr("stroke","none").attr("d",d);let h=d3.line().x(u).y(p=>l(p.consejeros.media));o.append("path").datum(n).attr("fill","none").attr("stroke","rgba(138,180,248,0.75)").attr("stroke-width",1.2).attr("stroke-dasharray","4,3").attr("d",h);let f=d3.line().x(u).y(p=>l(p.consejo.score));o.append("path").datum(n).attr("fill","none").attr("stroke","#ffd76a").attr("stroke-width",2).attr("d",f),o.append("g").selectAll("circle").data(n).enter().append("circle").attr("cx",u).attr("cy",p=>l(p.consejo.score)).attr("r",2.2).attr("fill","#ffd76a").append("title").text(p=>X("{fecha} \xB7 Consejo institucional {score} (n={n}) \xB7 consejeros {min} a {max} (n={n2})",{fecha:gu(p.fecha),score:gn(p.consejo.score,2),n:p.consejo.n,min:gn(p.consejeros.min,2),max:gn(p.consejeros.max,2),n2:p.consejeros.n}));let x=o.append("g").attr("class","chart-legend").attr("transform",`translate(${s-264}, 0)`);if(x.append("rect").attr("x",0).attr("y",0).attr("width",256).attr("height",38).attr("rx",6).attr("fill","rgba(10,14,26,0.78)"),x.append("rect").attr("x",10).attr("y",6).attr("width",22).attr("height",8).attr("fill","rgba(138,180,248,0.35)"),x.append("text").attr("class","chart-legend-text").attr("x",40).attr("y",14).text(X("Banda: consejeros (m\xEDn.\u2013m\xE1x.)")),x.append("line").attr("x1",10).attr("x2",32).attr("y1",28).attr("y2",28).attr("stroke","#ffd76a").attr("stroke-width",2.5),x.append("text").attr("class","chart-legend-text").attr("x",40).attr("y",32).text(X("L\xEDnea dorada: Consejo institucional")),t){let p=i.dispersion||{};t.textContent=X("Banda: m\xEDnimo\u2013m\xE1ximo del score medio por consejero en cada reuni\xF3n (dispersi\xF3n media {media}, m\xE1xima {maxima}; score continuo no calibrado). L\xEDnea dorada: score medio de las intervenciones del Consejo institucional en esa reuni\xF3n (n visible en el explorador de abajo). La voz institucional no se rankea contra las personas: es una voz m\xE1s del acta, con muestra chica por reuni\xF3n.",{media:ht(p.spreadMedio,3),maxima:ht(p.spreadMax,3)})}}function Lw(i){let e=document.createElement("article");e.className=`meeting-quote meeting-quote--${i.etiqueta}`;let t=document.createElement("blockquote");t.textContent=i.texto;let n=document.createElement("footer"),r=i.etiqueta==="h"?"hawkish":i.etiqueta==="d"?"dovish":"neutral";return n.textContent=`${i.actor} \xB7 prob. ${r} ${ht(i.prob,2)} ${X("(no calibrada)")} \xB7 score ${gn(i.score,2)} \xB7 ${X("ensamble")} ${X(i.acuerdo)}`,e.append(t,n),e}function Pw(i,e,t){let n=document.getElementById("meetingSummary"),r=document.getElementById("meetingQuotes"),o=document.getElementById("meetingFlag");if(!n||!r||!o||!i)return;if(n.textContent=`${gu(i.fecha)} \xB7 ${X("\xEDndice")} ${gn(i.indice,1)} (${X("tono")} ${gn(i.tono,3)}) \xB7 ${X("TPM acordada:")} ${Zf(i)} \xB7 ${at(i.n)} ${X("intervenciones")} (H ${i.h} \xB7 D ${i.d} \xB7 N ${at(i.n_)}; ${X("conteos del modelo, no verdad")})`+(t?X(" Es {rank}.",{rank:t}):""),r.replaceChildren(),e===void 0){let a=document.createElement("p");a.className="meeting-quotes-loading",a.textContent=X("Cargando las citas literales de esta reuni\xF3n\u2026"),r.appendChild(a)}else if(e===null){let a=document.createElement("p");a.className="meeting-quotes-loading",a.textContent=X("No se pudieron cargar las citas literales (payload diferido). La ficha de la reuni\xF3n y los gr\xE1ficos siguen disponibles."),r.appendChild(a)}else if(e.forEach(a=>r.appendChild(Lw(a))),!e.length){let a=document.createElement("p");a.textContent=X("Sin cita con keyword de pol\xEDtica en esta reuni\xF3n."),r.appendChild(a)}let s=KE(i,e||void 0);if(o.classList.toggle("is-uncertain",s.incierto),s.incierto){let a=[];s.desacuerdo&&a.push(X("el ensamble discrepa en {pct}% de la reuni\xF3n",{pct:ht(i.desacuerdo*100,0)})),s.probBaja&&a.push(X("alguna cita mostrada queda bajo {t} de probabilidad no calibrada",{t:ht(.5,1)})),o.textContent=X("Lectura con incertidumbre: {motivos}. En la evaluaci\xF3n ciega, el ensamble un\xE1nime acierta {a} y con desacuerdo {b}.",{motivos:a.join(X(" y ")),a:ht(.868,3),b:ht(.583,3)})}else o.textContent=X("Lectura comparativamente firme: ensamble mayoritariamente un\xE1nime y citas sobre {t}.",{t:ht(.5,1)})}function Iw(i,e,t){let n=document.getElementById("meetingSelect"),r=document.getElementById("meetingPrev"),o=document.getElementById("meetingNext");if(!n)return;let s=i.reuniones||[];s.forEach(g=>{let x=document.createElement("option");x.value=g.id,x.textContent=X("{fecha} \xB7 \xEDndice {indice} \xB7 {accion}",{fecha:g.fecha,indice:gn(g.indice,1),accion:Zf(g)}),n.appendChild(x)});let a=null,c=!1,l=g=>{let x=g.id;if(c)return null;if(a)return x&&a[x]||[]},u=g=>Pw(g,l(g),$E(g,s)),d=0,h=g=>{g<0||g>=s.length||(d=g,n.value=s[g].id,u(s[g]),e?.(s[g].id))};n.addEventListener("change",()=>{let g=s.findIndex(x=>x.id===n.value);g>=0&&(t?.(),h(g))}),r?.addEventListener("click",()=>{t?.(),h(d-1)}),o?.addEventListener("click",()=>{t?.(),h(d+1)});let f=s.findIndex(g=>g.id==="RPM-2009-02-12");return h(f>=0?f:0),{selectById:g=>{let x=s.findIndex(p=>p.id===g);x>=0&&(t?.(),h(x))},setCitas:g=>{a=g,u(s[d])},setCitasFailed:()=>{c=!0,u(s[d])}}}function qE(i){document.querySelectorAll("#tpmChart .tpm-marker.is-selected").forEach(t=>t.classList.remove("is-selected")),document.querySelector(`#tpmChart .tpm-marker[data-meeting="${i}"]`)?.classList.add("is-selected")}function Dw(){let i=document.getElementById("stageValidation");if(!i)return;let e=!1,t=null,n=null,r=!1,o=()=>{r||!t||(r=!0,Mw().then(u=>t?.setCitas(u)).catch(u=>{console.warn("Citas literales de Fase 3 no disponibles:",u),t?.setCitasFailed()}))},s=u=>{let d=document.getElementById(u);d&&(d.textContent=X("Gr\xE1fico no disponible: no se pudo cargar D3. El resto de la secci\xF3n sigue visible."))},a=(u,d)=>{n=u,bw(u),Tw(u),ww(u),d?(WE(u,g=>t?.selectById(g)),XE(u)):(s("tpmChart"),s("dispersionChart")),t=Iw(u,qE,o);let h=document.getElementById("meetingExplorer");if(h&&typeof IntersectionObserver<"u"){let g=new IntersectionObserver(x=>{x.some(p=>p.isIntersecting)&&(g.disconnect(),o())},{rootMargin:"80% 0px 80% 0px"});g.observe(h)}else o();i.classList.add("is-loaded"),document.getElementById("validationFallback")?.remove();let f;window.addEventListener("resize",()=>{clearTimeout(f),f=setTimeout(()=>{d&&(WE(n,x=>t?.selectById(x)),XE(n));let g=document.getElementById("meetingSelect");qE(g?.value)},200)})},c=()=>{if(e)return;e=!0;let u=Qa().then(()=>!0).catch(d=>(console.warn("D3 no disponible para la secci\xF3n de validaci\xF3n:",d),!1));vw().then(d=>u.then(h=>a(d,h))).catch(d=>console.warn("Secci\xF3n de validaci\xF3n sin datos:",d))};if(typeof IntersectionObserver>"u"){c();return}let l=new IntersectionObserver(u=>{u.some(d=>d.isIntersecting)&&(l.disconnect(),i.classList.add("is-inview"),c())},{rootMargin:"120% 0px 120% 0px"});l.observe(i)}var YE,jE,Ew,KE,$E,ht,gn,ec,Zf,gu,vw,Mw,Aw,Rw,tv=Ui(()=>{jf();Fs();YE=40,jE=.08,Ew=i=>{if(i==null||i==="")return null;let e=Number(i);return Number.isFinite(e)?Math.round(e*YE*10)/10:null},KE=(i,e)=>{let t=Array.isArray(e)?e:Array.isArray(i?.citas)?i.citas:[],n=Number(i?.desacuerdo||0)>=.1,r=t.some(o=>Number(o?.prob)<.5);return{incierto:n||r,desacuerdo:n,probBaja:r}},$E=(i,e)=>{let t=Array.isArray(e)?e:[],n=t.length;if(!i||!n)return"";let o=[...t].sort((s,a)=>Number(a?.indice||0)-Number(s?.indice||0)).findIndex(s=>s?.id===i.id)+1;return o===1?X("la lectura m\xE1s hawkish de las {total} reuniones",{total:n}):o===n?X("la lectura m\xE1s dovish de las {total} reuniones",{total:n}):o<=10&&n>10?X("entre las 10 lecturas m\xE1s hawkish (puesto {puesto} de {total})",{puesto:o,total:n}):n-o<10&&n>10?X("entre las 10 lecturas m\xE1s dovish (puesto {desde} de {total} desde abajo)",{desde:n-o+1,total:n}):X("una lectura intermedia (puesto {puesto} de {total} en orden hawkish)",{puesto:o,total:n})},ht=(i,e=3)=>{let t=Number(i);if(!Number.isFinite(t))return"\u2014";let n=Math.abs(t).toFixed(e).replace(".",Ai);return`${t<0?"\u2212":""}${n}`},gn=(i,e=3)=>`${Number(i)>=0?"+":"\u2212"}${ht(Math.abs(Number(i)),e)}`,ec=i=>{let[e,t,n]=String(i||"").split("-").map(Number);return new Date(e,(t||1)-1,n||1)},Zf=i=>{if(!i?.accion)return X("Sin acuerdo registrado");let e={subir:X("Subir"),bajar:X("Bajar"),mantener:X("Mantener")}[i.accion]||i.accion,t=i.magPb===null||i.magPb===void 0?"":` ${ht(Math.abs(i.magPb),0)}${X(" pb")}`,n=i.tpm===null||i.tpm===void 0?"":X(" \xB7 TPM {tpm}%",{tpm:ht(i.tpm,2)});return`${e}${t}${n}`},gu=i=>nE(i);vw=ZE("js/data/fase3.min.js","FASE3"),Mw=ZE("js/data/fase3-citas.min.js","FASE3_CITAS");Aw=()=>Math.min(1060,document.documentElement.clientWidth-40);Rw={subir:"#ffd76a",bajar:"#8ab4f8",mantener:"#cfd6e4"}});var Tm=0,Ed=1,Sm=2;var bc=1,wm=2,hi=3,tn=0,At=1,Ft=2;var Yn=0,Ki=1,Tr=2,vd=3,xa=4,Tc=5,fi=100,Am=101,Rm=102,Md=103,bd=104,Sc=200,Wo=201,Cm=202,Lm=203,_a=204,ya=205,Pm=206,Im=207,Dm=208,Um=209,Nm=210,Fm=211,Bm=212,Om=213,Hm=214,zm=0,km=1,Gm=2,Xo=3,Vm=4,Wm=5,Xm=6,qm=7,wc=0,Ym=1,jm=2,jn=0,Km=1,$m=2,Zm=3,Ac=4,Jm=5,Qm=6,Td="attached",eg="detached",Sd=300,pi=301,Ni=302,Ea=303,va=304,Sr=306,mi=1e3,Wt=1001,ho=1002,Rt=1003,Ma=1004;var qo=1005;var Gt=1006,Rc=1007;var Kn=1008;var Bn=1009,tg=1010,ng=1011,Yo=1012,Cc=1013,On=1014,Mn=1015,$i=1016,Lc=1017,Pc=1018,$n=1020,ig=1021,Xt=1023,rg=1024,og=1025,gi=1026,Fi=1027,sg=1028,Ic=1029,ag=1030,Dc=1031,Uc=1033,Nc=33776,Fc=33777,Bc=33778,Oc=33779,wd=35840,Ad=35841,Rd=35842,Cd=35843,Hc=36196,Ld=37492,Pd=37496,Id=37808,Dd=37809,Ud=37810,Nd=37811,Fd=37812,Bd=37813,Od=37814,Hd=37815,zd=37816,kd=37817,Gd=37818,Vd=37819,Wd=37820,Xd=37821,zc=36492,qd=36494,Yd=36495,cg=36283,jd=36284,Kd=36285,$d=36286;var Zi=2300,Ji=2301,kc=2302,Zd=2400,Jd=2401,Qd=2402,lg=2500;var ug=0,Gc=1,ba=2,Vc=3e3,xi=3001,dg=3200,hg=3201,Wc=0,fg=1,nn="",et="srgb",gt="srgb-linear",jo="display-p3",fo="display-p3-linear",Ko="linear",ct="srgb",$o="rec709",Zo="p3";var po=7680;var eh=519,pg=512,mg=513,gg=514,Xc=515,xg=516,_g=517,yg=518,Eg=519,Ta=35044;var th="300 es",Sa=1035,Rn=2e3,mo=2001;var Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vg=1234567,wr=Math.PI/180,Qi=180/Math.PI;function qt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function qc(i,e){return(i%e+e)%e}function KM(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function $M(i,e,t){return i!==e?(t-i)/(e-i):0}function Jo(i,e,t){return(1-t)*i+t*e}function ZM(i,e,t,n){return Jo(i,e,1-Math.exp(-t*n))}function JM(i,e=1){return e-Math.abs(qc(i,e*2)-e)}function QM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function eb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function nb(i,e){return i+Math.random()*(e-i)}function ib(i){return i*(.5-Math.random())}function rb(i){i!==void 0&&(vg=i);let e=vg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ob(i){return i*wr}function sb(i){return i*Qi}function Yc(i){return(i&i-1)===0&&i!==0}function ab(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cb(i,e,t,n,r){let o=Math.cos,s=Math.sin,a=o(t/2),c=s(t/2),l=o((e+n)/2),u=s((e+n)/2),d=o((e-n)/2),h=s((e-n)/2),f=o((n-e)/2),g=s((n-e)/2);switch(r){case"XYX":i.set(a*u,c*d,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var N={DEG2RAD:wr,RAD2DEG:Qi,generateUUID:qt,clamp:Ut,euclideanModulo:qc,mapLinear:KM,inverseLerp:$M,lerp:Jo,damp:ZM,pingpong:JM,smoothstep:QM,smootherstep:eb,randInt:tb,randFloat:nb,randFloatSpread:ib,seededRandom:rb,degToRad:ob,radToDeg:sb,isPowerOfTwo:Yc,ceilPowerOfTwo:ab,floorPowerOfTwo:Qo,setQuaternionFromProperEuler:cb,normalize:lt,denormalize:Zn};var _e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*n-s*r+e.x,this.y=o*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Ie=class i{constructor(e,t,n,r,o,s,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,s,a,c,l)}set(e,t,n,r,o,s,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=n,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,s=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=r[0],p=r[3],m=r[6],y=r[1],_=r[4],v=r[7],C=r[2],w=r[5],A=r[8];return o[0]=s*x+a*y+c*C,o[3]=s*p+a*_+c*w,o[6]=s*m+a*v+c*A,o[1]=l*x+u*y+d*C,o[4]=l*p+u*_+d*w,o[7]=l*m+u*v+d*A,o[2]=h*x+f*y+g*C,o[5]=h*p+f*_+g*w,o[8]=h*m+f*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*a*l-n*o*u+n*a*c+r*o*l-r*s*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*s-a*l,h=a*c-u*o,f=l*o-s*c,g=t*d+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*l-u*n)*x,e[2]=(a*n-r*s)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*o-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(s*t-n*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,s,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*s+l*a)+s+e,-r*l,r*c,-r*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nh.makeScale(e,t)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new Ie;function jc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bg(){let i=Ar("canvas");return i.style.display="block",i}var Mg={};function Rr(i){i in Mg||(Mg[i]=!0,console.warn(i))}var Tg=new Ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sg=new Ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Kc={[gt]:{transfer:Ko,primaries:$o,toReference:i=>i,fromReference:i=>i},[et]:{transfer:ct,primaries:$o,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[fo]:{transfer:Ko,primaries:Zo,toReference:i=>i.applyMatrix3(Sg),fromReference:i=>i.applyMatrix3(Tg)},[jo]:{transfer:ct,primaries:Zo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Sg),fromReference:i=>i.applyMatrix3(Tg).convertLinearToSRGB()}},lb=new Set([gt,fo]),Ke={enabled:!0,_workingColorSpace:gt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!lb.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Kc[e].toReference,r=Kc[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Kc[i].primaries},getTransfer:function(i){return i===nn?Ko:Kc[i].transfer}};function Cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $c(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,ts=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=Ar("canvas")),es.width=e.width,es.height=e.height;let n=es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Cr(o[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cr(t[n]/255)*255):t[n]=Cr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var ub=0,ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=qt(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(ih(r[s].image)):o.push(ih(r[s]))}else o=ih(r);n.url=o}return t||(e.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ts.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var db=0,xt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wt,r=Wt,o=Gt,s=Kn,a=Xt,c=Bn,l=i.DEFAULT_ANISOTROPY,u=nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=qt(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===xi?et:nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mi:e.x=e.x-Math.floor(e.x);break;case Wt:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mi:e.y=e.y-Math.floor(e.y);break;case Wt:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===et?xi:Vc}set encoding(e){Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===xi?et:nn}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=Sd;xt.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,o,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(f+1)/2,C=(m+1)/2,w=(u+h)/4,A=(d+x)/4,L=(g+p)/4;return _>v&&_>C?_<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(_),r=w/n,o=A/n):v>C?v<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(v),n=w/r,o=L/r):C<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(C),n=A/o,r=L/o),this.set(n,r,o,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Zc=class extends Cn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Rr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===xi?et:nn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new xt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ns(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ln=class extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}};var is=class extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jc=class extends xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,o,s,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=o[s+0],f=o[s+1],g=o[s+2],x=o[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==h||l!==f||u!==g){let p=1-a,m=c*h+l*f+u*g+d*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),w=Math.atan2(C,m*y);p=Math.sin(p*w)/C,a=Math.sin(a*w)/C}let v=a*y;if(c=c*p+h*v,l=l*p+f*v,u=u*p+g*v,d=d*p+x*v,p===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=C,l*=C,u*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,o,s){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=o[s],h=o[s+1],f=o[s+2],g=o[s+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(o/2),h=c(n/2),f=c(r/2),g=c(o/2);switch(s){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(s-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(o+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(o-l)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(s-r)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+s*a+r*l-o*c,this._y=r*u+s*c+o*a-n*l,this._z=o*u+s*l+n*c-r*a,this._w=s*u-n*a-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,o=this._z,s=this._w,a=s*e._w+n*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=n,this._y=r,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=s*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=o*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),o=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(o),n*Math.cos(o),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var S=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*r,this.y=o[1]*t+o[4]*n+o[7]*r,this.z=o[2]*t+o[5]*n+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*n+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*n+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*r-a*n),u=2*(a*t-o*r),d=2*(o*n-s*t);return this.x=t+c*l+s*d-a*u,this.y=n+c*u+a*l-o*d,this.z=r+c*d+o*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r,this.y=o[1]*t+o[5]*n+o[9]*r,this.z=o[2]*t+o[6]*n+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=r*c-o*a,this.y=o*s-n*c,this.z=n*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new S,wg=new rn;var ut=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,_i):_i.fromBufferAttribute(o,s),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qc.copy(n.boundingBox)),Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wa),el.subVectors(this.max,wa),rs.subVectors(e.a,wa),os.subVectors(e.b,wa),ss.subVectors(e.c,wa),Lr.subVectors(os,rs),Pr.subVectors(ss,os),go.subVectors(rs,ss);let t=[0,-Lr.z,Lr.y,0,-Pr.z,Pr.y,0,-go.z,go.y,Lr.z,0,-Lr.x,Pr.z,0,-Pr.x,go.z,0,-go.x,-Lr.y,Lr.x,0,-Pr.y,Pr.x,0,-go.y,go.x,0];return!oh(t,rs,os,ss,el)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,rs,os,ss,el))?!1:(tl.crossVectors(Lr,Pr),t=[tl.x,tl.y,tl.z],oh(t,rs,os,ss,el))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new S,new S,new S,new S,new S,new S,new S,new S],_i=new S,Qc=new ut,rs=new S,os=new S,ss=new S,Lr=new S,Pr=new S,go=new S,wa=new S,el=new S,tl=new S,xo=new S;function oh(i,e,t,n,r){for(let o=0,s=i.length-3;o<=s;o+=3){xo.fromArray(i,o);let a=r.x*Math.abs(xo.x)+r.y*Math.abs(xo.y)+r.z*Math.abs(xo.z),c=e.dot(xo),l=t.dot(xo),u=n.dot(xo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var hb=new ut,Aa=new S,sh=new S,Tt=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hb.setFromPoints(e).getCenter(n);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let t=Aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Aa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(sh)),this.expandByPoint(Aa.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var tr=new S,ah=new S,nl=new S,Ir=new S,ch=new S,il=new S,lh=new S,Jn=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ah.copy(e).add(t).multiplyScalar(.5),nl.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(ah);let o=e.distanceTo(t)*.5,s=-this.direction.dot(nl),a=Ir.dot(this.direction),c=-Ir.dot(nl),l=Ir.lengthSq(),u=Math.abs(1-s*s),d,h,f,g;if(u>0)if(d=s*c-a,h=s*a-c,g=o*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+s*h+2*a)+h*(s*d+h+2*c)+l}else h=o,d=Math.max(0,-(s*h+a)),f=-d*d+h*(h+2*c)+l;else h=-o,d=Math.max(0,-(s*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-s*o+a)),h=d>0?-o:Math.min(Math.max(-o,-c),o),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-o,-c),o),f=h*(h+2*c)+l):(d=Math.max(0,-(s*o+a)),h=d>0?o:Math.min(Math.max(-o,-c),o),f=-d*d+h*(h+2*c)+l);else h=s>0?-o:o,d=Math.max(0,-(s*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ah).addScaledVector(nl,h),f}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),r=tr.dot(tr)-n*n,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=n-s,c=n+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,o,s,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(o=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(o=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),n>s||o>r||((o>n||isNaN(n))&&(n=o),(s<r||isNaN(r))&&(r=s),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,r,o){ch.subVectors(t,e),il.subVectors(n,e),lh.crossVectors(ch,il);let s=this.direction.dot(lh),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ir.subVectors(this.origin,e);let c=a*this.direction.dot(il.crossVectors(Ir,il));if(c<0)return null;let l=a*this.direction.dot(ch.cross(Ir));if(l<0||c+l>s)return null;let u=-a*Ir.dot(lh);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ee=class i{constructor(e,t,n,r,o,s,a,c,l,u,d,h,f,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,s,a,c,l,u,d,h,f,g,x,p)}set(e,t,n,r,o,s,a,c,l,u,d,h,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=o,m[5]=s,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),o=1/as.setFromMatrixColumn(e,1).length(),s=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,o=e.z,s=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let h=s*u,f=s*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=s*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=s*l,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=s*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*a,t[4]=-s*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=s*u,t[9]=x-h*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){let h=s*u,f=s*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){let h=s*c,f=s*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=s*c,f=s*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=s*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fb,e,pb)}lookAt(e,t,n){let r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Dr.crossVectors(n,Hn),Dr.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Dr.crossVectors(n,Hn)),Dr.normalize(),rl.crossVectors(Hn,Dr),r[0]=Dr.x,r[4]=rl.x,r[8]=Hn.x,r[1]=Dr.y,r[5]=rl.y,r[9]=Hn.y,r[2]=Dr.z,r[6]=rl.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,s=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],_=n[7],v=n[11],C=n[15],w=r[0],A=r[4],L=r[8],E=r[12],T=r[1],D=r[5],O=r[9],ne=r[13],P=r[2],H=r[6],z=r[10],Q=r[14],K=r[3],Y=r[7],re=r[11],oe=r[15];return o[0]=s*w+a*T+c*P+l*K,o[4]=s*A+a*D+c*H+l*Y,o[8]=s*L+a*O+c*z+l*re,o[12]=s*E+a*ne+c*Q+l*oe,o[1]=u*w+d*T+h*P+f*K,o[5]=u*A+d*D+h*H+f*Y,o[9]=u*L+d*O+h*z+f*re,o[13]=u*E+d*ne+h*Q+f*oe,o[2]=g*w+x*T+p*P+m*K,o[6]=g*A+x*D+p*H+m*Y,o[10]=g*L+x*O+p*z+m*re,o[14]=g*E+x*ne+p*Q+m*oe,o[3]=y*w+_*T+v*P+C*K,o[7]=y*A+_*D+v*H+C*Y,o[11]=y*L+_*O+v*z+C*re,o[15]=y*E+_*ne+v*Q+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+o*c*d-r*l*d-o*a*h+n*l*h+r*a*f-n*c*f)+x*(+t*c*f-t*l*h+o*s*h-r*s*f+r*l*u-o*c*u)+p*(+t*l*d-t*a*f-o*s*d+n*s*f+o*a*u-n*l*u)+m*(-r*a*u-t*c*d+t*a*h+r*s*d-n*s*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=d*p*l-x*h*l+x*c*f-a*p*f-d*c*m+a*h*m,_=g*h*l-u*p*l-g*c*f+s*p*f+u*c*m-s*h*m,v=u*x*l-g*d*l+g*a*f-s*x*f-u*a*m+s*d*m,C=g*d*c-u*x*c-g*a*h+s*x*h+u*a*p-s*d*p,w=t*y+n*_+r*v+o*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(x*h*o-d*p*o-x*r*f+n*p*f+d*r*m-n*h*m)*A,e[2]=(a*p*o-x*c*o+x*r*l-n*p*l-a*r*m+n*c*m)*A,e[3]=(d*c*o-a*h*o-d*r*l+n*h*l+a*r*f-n*c*f)*A,e[4]=_*A,e[5]=(u*p*o-g*h*o+g*r*f-t*p*f-u*r*m+t*h*m)*A,e[6]=(g*c*o-s*p*o-g*r*l+t*p*l+s*r*m-t*c*m)*A,e[7]=(s*h*o-u*c*o+u*r*l-t*h*l-s*r*f+t*c*f)*A,e[8]=v*A,e[9]=(g*d*o-u*x*o-g*n*f+t*x*f+u*n*m-t*d*m)*A,e[10]=(s*x*o-g*a*o+g*n*l-t*x*l-s*n*m+t*a*m)*A,e[11]=(u*a*o-s*d*o-u*n*l+t*d*l+s*n*f-t*a*f)*A,e[12]=C*A,e[13]=(u*x*r-g*d*r+g*n*h-t*x*h-u*n*p+t*d*p)*A,e[14]=(g*a*r-s*x*r-g*n*c+t*x*c+s*n*p-t*a*p)*A,e[15]=(s*d*r-u*a*r+u*n*c-t*d*c-s*n*h+t*a*h)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,o=e.z;return t[0]*=n,t[4]*=r,t[8]*=o,t[1]*=n,t[5]*=r,t[9]*=o,t[2]*=n,t[6]*=r,t[10]*=o,t[3]*=n,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),o=1-n,s=e.x,a=e.y,c=e.z,l=o*s,u=o*a;return this.set(l*s+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*s,0,l*c-r*a,u*c+r*s,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,o,s){return this.set(1,n,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,u=s+s,d=a+a,h=o*l,f=o*u,g=o*d,x=s*u,p=s*d,m=a*d,y=c*l,_=c*u,v=c*d,C=n.x,w=n.y,A=n.z;return r[0]=(1-(x+m))*C,r[1]=(f+v)*C,r[2]=(g-_)*C,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(h+m))*w,r[6]=(p+y)*w,r[7]=0,r[8]=(g+_)*A,r[9]=(p-y)*A,r[10]=(1-(h+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,o=as.set(r[0],r[1],r[2]).length(),s=as.set(r[4],r[5],r[6]).length(),a=as.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],yi.copy(this);let l=1/o,u=1/s,d=1/a;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=d,yi.elements[9]*=d,yi.elements[10]*=d,t.setFromRotationMatrix(yi),n.x=o,n.y=s,n.z=a,this}makePerspective(e,t,n,r,o,s,a=Rn){let c=this.elements,l=2*o/(t-e),u=2*o/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),f,g;if(a===Rn)f=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(a===mo)f=-s/(s-o),g=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,o,s,a=Rn){let c=this.elements,l=1/(t-e),u=1/(n-r),d=1/(s-o),h=(t+e)*l,f=(n+r)*u,g,x;if(a===Rn)g=(s+o)*d,x=-2*d;else if(a===mo)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new S,yi=new Ee,fb=new S(0,0,0),pb=new S(1,1,1),Dr=new S,rl=new S,Hn=new S;var Ag=new Ee,Rg=new rn,Ur=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ag.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ag,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rg.setFromEuler(this),this.setFromQuaternion(Rg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ur.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var mb=0,Cg=new S,cs=new rn,nr=new Ee,ol=new S,Ra=new S,gb=new S,xb=new rn,Lg=new S(1,0,0),Pg=new S(0,1,0),Ig=new S(0,0,1),_b={type:"added"},yb={type:"removed"},ze=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mb++}),this.uuid=qt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new S,t=new Ur,n=new rn,r=new S(1,1,1);function o(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Lg,e)}rotateY(e){return this.rotateOnAxis(Pg,e)}rotateZ(e){return this.rotateOnAxis(Ig,e)}translateOnAxis(e,t){return Cg.copy(e).applyQuaternion(this.quaternion),this.position.add(Cg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lg,e)}translateY(e){return this.translateOnAxis(Pg,e)}translateZ(e){return this.translateOnAxis(Ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ol.copy(e):ol.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Ra,ol,this.up):nr.lookAt(ol,Ra,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(nr),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(_b)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yb)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,gb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,xb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let o=t[n];(o.matrixWorldAutoUpdate===!0||e===!0)&&o.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++){let a=r[o];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(o(e.animations,c))}}if(t){let a=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),d=s(e.shapes),h=s(e.skeletons),f=s(e.animations),g=s(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ze.DEFAULT_UP=new S(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new S,ir=new S,uh=new S,rr=new S,ls=new S,us=new S,Dg=new S,dh=new S,hh=new S,fh=new S,sl=!1,or=class i{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,n,r,o){Ei.subVectors(r,t),ir.subVectors(n,t),uh.subVectors(e,t);let s=Ei.dot(Ei),a=Ei.dot(ir),c=Ei.dot(uh),l=ir.dot(ir),u=ir.dot(uh),d=s*l-a*a;if(d===0)return o.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(s*u-a*c)*h;return o.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getUV(e,t,n,r,o,s,a,c){return sl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sl=!0),this.getInterpolation(e,t,n,r,o,s,a,c)}static getInterpolation(e,t,n,r,o,s,a,c){return this.getBarycoord(e,t,n,r,rr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,rr.x),c.addScaledVector(s,rr.y),c.addScaledVector(a,rr.z),c)}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ir.subVectors(e,t),Ei.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ei.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,o){return sl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sl=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}getInterpolation(e,t,n,r,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,o=this.c,s,a;ls.subVectors(r,n),us.subVectors(o,n),dh.subVectors(e,n);let c=ls.dot(dh),l=us.dot(dh);if(c<=0&&l<=0)return t.copy(n);hh.subVectors(e,r);let u=ls.dot(hh),d=us.dot(hh);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(n).addScaledVector(ls,s);fh.subVectors(e,o);let f=ls.dot(fh),g=us.dot(fh);if(g>=0&&f<=g)return t.copy(o);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(us,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Dg.subVectors(o,r),a=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(Dg,a);let m=1/(p+x+h);return s=x*m,a=h*m,t.copy(n).addScaledVector(ls,s).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},al={h:0,s:0,l:0};function ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=qc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,s=2*n-o;this.r=ph(s,o,e+1/3),this.g=ph(s,o,e),this.b=ph(s,o,e-1/3)}return Ke.toWorkingColorSpace(this,r),this}setStyle(e,t=et){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=et){let n=Ug[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=$c(e.r),this.g=$c(e.g),this.b=$c(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=et){return Ke.fromWorkingColorSpace(hn.copy(this),e),Math.round(Ut(hn.r*255,0,255))*65536+Math.round(Ut(hn.g*255,0,255))*256+Math.round(Ut(hn.b*255,0,255))}getHexString(e=et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,r=hn.g,o=hn.b,s=Math.max(n,r,o),a=Math.min(n,r,o),c,l,u=(a+s)/2;if(a===s)c=0,l=0;else{let d=s-a;switch(l=u<=.5?d/(s+a):d/(2-s-a),s){case n:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-n)/d+2;break;case o:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=et){Ke.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,r=hn.b;return e!==et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(al);let n=Jo(Fr.h,al.h,t),r=Jo(Fr.s,al.s,t),o=Jo(Fr.l,al.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new $;$.NAMES=Ug;var Eb=0,Bt=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=qt(),this.name="",this.type="Material",this.blending=Ki,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=ya,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==ya&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==po&&(n.stencilFail=this.stencilFail),this.stencilZFail!==po&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==po&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let s=[];for(let a in o){let c=o[a];delete c.metadata,s.push(c)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(n.textures=o),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ot=class extends Bt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new S,cl=new _e,Ce=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ta,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),o=lt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ta&&(e.usage=this.usage),e}};var ds=class extends Ce{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hs=class extends Ce{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends Ce{constructor(e,t,n){super(new Float32Array(e),t,n)}};var vb=0,Qn=new Ee,mh=new ze,fs=new S,zn=new ut,Ca=new ut,on=new S,Ve=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=qt(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?hs:ds)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Ie().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return mh.lookAt(e),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let o=t[n];zn.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new S,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(zn.min,Ca.min),zn.expandByPoint(on),on.addVectors(zn.max,Ca.max),zn.expandByPoint(on)):(zn.expandByPoint(Ca.min),zn.expandByPoint(Ca.max))}zn.getCenter(n);let r=0;for(let o=0,s=e.count;o<s;o++)on.fromBufferAttribute(e,o),r=Math.max(r,n.distanceToSquared(on));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)on.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(e,l),on.add(fs)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,o=t.normal.array,s=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let T=0;T<a;T++)l[T]=new S,u[T]=new S;let d=new S,h=new S,f=new S,g=new _e,x=new _e,p=new _e,m=new S,y=new S;function _(T,D,O){d.fromArray(r,T*3),h.fromArray(r,D*3),f.fromArray(r,O*3),g.fromArray(s,T*2),x.fromArray(s,D*2),p.fromArray(s,O*2),h.sub(d),f.sub(d),x.sub(g),p.sub(g);let ne=1/(x.x*p.y-p.x*x.y);isFinite(ne)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(f,-x.y).multiplyScalar(ne),y.copy(f).multiplyScalar(x.x).addScaledVector(h,-p.x).multiplyScalar(ne),l[T].add(m),l[D].add(m),l[O].add(m),u[T].add(y),u[D].add(y),u[O].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let T=0,D=v.length;T<D;++T){let O=v[T],ne=O.start,P=O.count;for(let H=ne,z=ne+P;H<z;H+=3)_(n[H+0],n[H+1],n[H+2])}let C=new S,w=new S,A=new S,L=new S;function E(T){A.fromArray(o,T*3),L.copy(A);let D=l[T];C.copy(D),C.sub(A.multiplyScalar(A.dot(D))).normalize(),w.crossVectors(L,D);let ne=w.dot(u[T])<0?-1:1;c[T*4]=C.x,c[T*4+1]=C.y,c[T*4+2]=C.z,c[T*4+3]=ne}for(let T=0,D=v.length;T<D;++T){let O=v[T],ne=O.start,P=O.count;for(let H=ne,z=ne+P;H<z;H+=3)E(n[H+0]),E(n[H+1]),E(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new S,o=new S,s=new S,a=new S,c=new S,l=new S,u=new S,d=new S;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),s.fromBufferAttribute(t,p),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new Ce(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let o=e.morphAttributes;for(let l in o){let u=[],d=o[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ng=new Ee,_o=new Jn,ll=new Tt,Fg=new S,ps=new S,ms=new S,gs=new S,gh=new S,ul=new S,dl=new _e,hl=new _e,fl=new _e,Bg=new S,Og=new S,Hg=new S,pl=new S,ml=new S,Le=class extends ze{constructor(e=new Ve,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,o=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){ul.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=a[c],d=o[c];u!==0&&(gh.fromBufferAttribute(d,e),s?ul.addScaledVector(gh,u):ul.addScaledVector(gh.sub(t),u))}t.add(ul)}return t}raycast(e,t){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(o),_o.copy(e.ray).recast(e.near),!(ll.containsPoint(_o.origin)===!1&&(_o.intersectSphere(ll,Fg)===null||_o.origin.distanceToSquared(Fg)>(e.far-e.near)**2))&&(Ng.copy(o).invert(),_o.copy(e.ray).applyMatrix4(Ng),!(n.boundingBox!==null&&_o.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_o)))}_computeIntersections(e,t,n){let r,o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,h=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=s[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=_;v<C;v+=3){let w=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);r=gl(this,m,e,n,l,u,d,w,A,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),v=a.getX(p+2);r=gl(this,s,e,n,l,u,d,y,_,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=s[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=_;v<C;v+=3){let w=v,A=v+1,L=v+2;r=gl(this,m,e,n,l,u,d,w,A,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,v=p+2;r=gl(this,s,e,n,l,u,d,y,_,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Mb(i,e,t,n,r,o,s,a){let c;if(e.side===At?c=n.intersectTriangle(s,o,r,!0,a):c=n.intersectTriangle(r,o,s,e.side===tn,a),c===null)return null;ml.copy(a),ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ml);return l<t.near||l>t.far?null:{distance:l,point:ml.clone(),object:i}}function gl(i,e,t,n,r,o,s,a,c,l){i.getVertexPosition(a,ps),i.getVertexPosition(c,ms),i.getVertexPosition(l,gs);let u=Mb(i,e,t,n,ps,ms,gs,pl);if(u){r&&(dl.fromBufferAttribute(r,a),hl.fromBufferAttribute(r,c),fl.fromBufferAttribute(r,l),u.uv=or.getInterpolation(pl,ps,ms,gs,dl,hl,fl,new _e)),o&&(dl.fromBufferAttribute(o,a),hl.fromBufferAttribute(o,c),fl.fromBufferAttribute(o,l),u.uv1=or.getInterpolation(pl,ps,ms,gs,dl,hl,fl,new _e),u.uv2=u.uv1),s&&(Bg.fromBufferAttribute(s,a),Og.fromBufferAttribute(s,c),Hg.fromBufferAttribute(s,l),u.normal=or.getInterpolation(pl,ps,ms,gs,Bg,Og,Hg,new S),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new S,materialIndex:0};or.getNormal(ps,ms,gs,d.normal),u.face=d}return u}var ei=class i extends Ve{constructor(e=1,t=1,n=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,s,o,0),g("z","y","x",1,-1,n,t,-e,s,o,1),g("x","z","y",1,1,e,n,t,r,s,2),g("x","z","y",1,-1,e,n,-t,r,s,3),g("x","y","z",1,-1,e,t,n,r,o,4),g("x","y","z",-1,-1,e,t,-n,r,o,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function g(x,p,m,y,_,v,C,w,A,L,E){let T=v/A,D=C/L,O=v/2,ne=C/2,P=w/2,H=A+1,z=L+1,Q=0,K=0,Y=new S;for(let re=0;re<z;re++){let oe=re*D-ne;for(let pe=0;pe<H;pe++){let q=pe*T-O;Y[x]=q*y,Y[p]=oe*_,Y[m]=P,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(pe/A),d.push(1-re/L),Q+=1}}for(let re=0;re<L;re++)for(let oe=0;oe<A;oe++){let pe=h+oe+H*re,q=h+oe+H*(re+1),ie=h+(oe+1)+H*(re+1),fe=h+(oe+1)+H*re;c.push(pe,q,fe),c.push(q,ie,fe),K+=6}a.addGroup(f,K,E),f+=K,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let r in n)e[r]=n[r]}return e}function zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xl(i){return i.getRenderTarget()===null?i.outputColorSpace:Ke.workingColorSpace}var kg={clone:sr,merge:fn};var Gg=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Vg=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var cn=class extends Bt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}};var xs=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Rn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var _t=class extends xs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,t-=s.offsetY*n/l,r*=s.width/c,n*=s.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _s=-90,ys=1,_l=class extends ze{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _t(_s,ys,e,t);r.layers=this.layers,this.add(r);let o=new _t(_s,ys,e,t);o.layers=this.layers,this.add(o);let s=new _t(_s,ys,e,t);s.layers=this.layers,this.add(s);let a=new _t(_s,ys,e,t);a.layers=this.layers,this.add(a);let c=new _t(_s,ys,e,t);c.layers=this.layers,this.add(c);let l=new _t(_s,ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,o,s,a,c]=t;for(let l of t)this.remove(l);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,o),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}};var Es=class extends xt{constructor(e,t,n,r,o,s,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:pi,super(e,t,n,r,o,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var yl=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Rr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xi?et:nn),this.texture=new Es(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ei(5,5,5),o=new cn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:Yn});o.uniforms.tEquirect.value=t;let s=new Le(r,o),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=Gt),new _l(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(o)}};var xh=new S,bb=new S,Tb=new Ie,vi=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xh.subVectors(n,t).cross(bb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tb.getNormalMatrix(e),r=this.coplanarPoint(xh).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var yo=new Tt,El=new S,Br=class{constructor(e=new vi,t=new vi,n=new vi,r=new vi,o=new vi,s=new vi){this.planes=[e,t,n,r,o,s]}set(e,t,n,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn){let n=this.planes,r=e.elements,o=r[0],s=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],h=r[7],f=r[8],g=r[9],x=r[10],p=r[11],m=r[12],y=r[13],_=r[14],v=r[15];if(n[0].setComponents(c-o,h-l,p-f,v-m).normalize(),n[1].setComponents(c+o,h+l,p+f,v+m).normalize(),n[2].setComponents(c+s,h+u,p+g,v+y).normalize(),n[3].setComponents(c-s,h-u,p-g,v-y).normalize(),n[4].setComponents(c-a,h-d,p-x,v-_).normalize(),t===Rn)n[5].setComponents(c+a,h+d,p+x,v+_).normalize();else if(t===mo)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yo)}intersectsSprite(e){return yo.center.set(0,0,0),yo.radius=.7071067811865476,yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(yo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(El.x=r.normal.x>0?e.max.x:e.min.x,El.y=r.normal.y>0?e.max.y:e.min.y,El.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vl(){let i=null,e=!1,t=null,n=null;function r(o,s){t(o,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Wg(i,e){let t=e.isWebGL2,n=new WeakMap;function r(l,u){let d=l.array,h=l.usage,f=d.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,d,h),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function o(l,u,d){let h=u.array,f=u._updateRange,g=u.updateRanges;if(i.bindBuffer(d,l),f.count===-1&&g.length===0&&i.bufferSubData(d,0,h),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?i.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count):i.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}f.count!==-1&&(t?i.bufferSubData(d,f.offset*h.BYTES_PER_ELEMENT,h,f.offset,f.count):i.bufferSubData(d,f.offset*h.BYTES_PER_ELEMENT,h.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);u&&(i.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let h=n.get(l);(!h||h.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,r(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,l,u),d.version=l.version}}return{get:s,remove:a,update:c}}var Or=class i extends Ve{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*h-s;for(let _=0;_<l;_++){let v=_*d-o;g.push(v,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,v=y+l*(m+1),C=y+1+l*(m+1),w=y+1+l*m;f.push(_,v,w),f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xg=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var qg=`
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
`;var Yg=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var jg=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Kg=`
#ifdef USE_ALPHATEST

	if ( diffuseColor.a < alphaTest ) discard;

#endif
`;var $g=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Zg=`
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
`;var Jg=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Qg=`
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
`;var e0=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif
`;var t0=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var n0=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var i0=`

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

`;var r0=`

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

`;var o0=`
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
`;var s0=`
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
`;var a0=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var c0=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var l0=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var u0=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var d0=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var h0=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )

	varying vec3 vColor;

#endif
`;var f0=`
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
`;var p0=`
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
`;var m0=`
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
`;var g0=`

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
`;var x0=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var _0=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var y0=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var E0=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var v0=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var M0=`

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
`;var b0=`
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
`;var T0=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var S0=`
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
`;var w0=`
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
`;var A0=`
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
`;var R0=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var C0=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var L0=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var P0=`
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
`;var I0=`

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
`;var D0=`
#ifdef USE_LIGHTMAP

	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

	reflectedLight.indirectDiffuse += lightMapIrradiance;

#endif
`;var U0=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var N0=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var F0=`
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
`;var B0=`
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
`;var O0=`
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
`;var H0=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var z0=`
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
`;var k0=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var G0=`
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
`;var V0=`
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
`;var W0=`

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
`;var X0=`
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
`;var q0=`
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
`;var Y0=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var j0=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var K0=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var $0=`
#ifdef USE_LOGDEPTHBUF

	#ifdef USE_LOGDEPTHBUF_EXT

		varying float vFragDepth;
		varying float vIsPerspective;

	#else

		uniform float logDepthBufFC;

	#endif

#endif
`;var Z0=`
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
`;var J0=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_APLHA8 with video textures

		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Q0=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var ex=`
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
`;var tx=`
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
`;var nx=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var ix=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var rx=`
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
`;var ox=`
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
`;var sx=`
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
`;var ax=`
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
`;var cx=`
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

`;var lx=`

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
`;var ux=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var dx=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var hx=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var fx=`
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
`;var px=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var mx=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var gx=`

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
`;var xx=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var _x=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var yx=`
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
`;var Ex=`
#ifdef PREMULTIPLIED_ALPHA

	// Get get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var vx=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Mx=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var bx=`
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
`;var Tx=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Sx=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var wx=`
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
`;var Ax=`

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
`;var Rx=`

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


`;var Cx=`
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
`;var Lx=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Px=`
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
`;var Ix=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var Dx=`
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
`;var Ux=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var Nx=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Fx=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Bx=`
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
`;var Ox=`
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
`;var Hx=`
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
`;var zx=`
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
`;var kx=`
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
`;var Gx=`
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
`;var Vx=`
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
`;var Wx=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Xx=`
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
`;var qx=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Yx=`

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
`;var jx=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Kx=`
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
`;var $x=`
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
`,Zx=`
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
`;var Jx=`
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
`,Qx=`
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
`;var e_=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,t_=`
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
`;var n_=`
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
`,i_=`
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
`;var r_=`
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
`,o_=`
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
`;var s_=`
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
`,a_=`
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
`;var c_=`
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
`,l_=`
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
`;var u_=`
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
`,d_=`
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
`;var h_=`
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
`,f_=`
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
`;var p_=`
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
`,m_=`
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
`;var g_=`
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
`,x_=`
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
`;var __=`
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
`,y_=`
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
`;var E_=`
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
`,v_=`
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
`;var M_=`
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
`,b_=`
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
`;var We={alphahash_fragment:Xg,alphahash_pars_fragment:qg,alphamap_fragment:Yg,alphamap_pars_fragment:jg,alphatest_fragment:Kg,alphatest_pars_fragment:$g,aomap_fragment:Zg,aomap_pars_fragment:Jg,batching_pars_vertex:Qg,batching_vertex:e0,begin_vertex:t0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:r0,bumpmap_pars_fragment:o0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:l0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:h0,color_vertex:f0,common:p0,cube_uv_reflection_fragment:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:_0,emissivemap_fragment:y0,emissivemap_pars_fragment:E0,colorspace_fragment:v0,colorspace_pars_fragment:M0,envmap_fragment:b0,envmap_common_pars_fragment:T0,envmap_pars_fragment:S0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:O0,envmap_vertex:A0,fog_vertex:R0,fog_pars_vertex:C0,fog_fragment:L0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_fragment:D0,lightmap_pars_fragment:U0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:F0,lights_pars_begin:B0,lights_toon_fragment:H0,lights_toon_pars_fragment:z0,lights_phong_fragment:k0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:Z0,map_fragment:J0,map_pars_fragment:Q0,map_particle_fragment:ex,map_particle_pars_fragment:tx,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphcolor_vertex:rx,morphnormal_vertex:ox,morphtarget_pars_vertex:sx,morphtarget_vertex:ax,normal_fragment_begin:cx,normal_fragment_maps:lx,normal_pars_fragment:ux,normal_pars_vertex:dx,normal_vertex:hx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:xx,opaque_fragment:_x,packing:yx,premultiplied_alpha_fragment:Ex,project_vertex:vx,dithering_fragment:Mx,dithering_pars_fragment:bx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Ax,shadowmap_vertex:Rx,shadowmask_pars_fragment:Cx,skinbase_vertex:Lx,skinning_pars_vertex:Px,skinning_vertex:Ix,skinnormal_vertex:Dx,specularmap_fragment:Ux,specularmap_pars_fragment:Nx,tonemapping_fragment:Fx,tonemapping_pars_fragment:Bx,transmission_fragment:Ox,transmission_pars_fragment:Hx,uv_pars_fragment:zx,uv_pars_vertex:kx,uv_vertex:Gx,worldpos_vertex:Vx,background_vert:Wx,background_frag:Xx,backgroundCube_vert:qx,backgroundCube_frag:Yx,cube_vert:jx,cube_frag:Kx,depth_vert:$x,depth_frag:Zx,distanceRGBA_vert:Jx,distanceRGBA_frag:Qx,equirect_vert:e_,equirect_frag:t_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:s_,meshlambert_frag:a_,meshmatcap_vert:c_,meshmatcap_frag:l_,meshnormal_vert:u_,meshnormal_frag:d_,meshphong_vert:h_,meshphong_frag:f_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:__,points_frag:y_,shadow_vert:E_,shadow_frag:v_,sprite_vert:M_,sprite_frag:b_};var ae={common:{diffuse:{value:new $(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new $(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}};var ti={basic:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new $(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new $(0)},specular:{value:new $(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:fn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new $(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:fn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new $(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:fn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:fn([ae.points,ae.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:fn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:fn([ae.common,ae.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:fn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:fn([ae.sprite,ae.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:fn([ae.common,ae.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:fn([ae.lights,ae.fog,{color:{value:new $(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ti.physical={uniforms:fn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new $(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new $(0)},specularColor:{value:new $(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Ml={r:0,b:0,g:0};function T_(i,e,t,n,r,o,s){let a=new $(0),c=o===!0?0:1,l,u,d=null,h=0,f=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Sr)?(u===void 0&&(u=new Le(new ei(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:sr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=Ke.getTransfer(_.colorSpace)!==ct,(d!==_||h!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new Or(2,2),new cn({name:"BackgroundMaterial",uniforms:sr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,m){p.getRGB(Ml,xl(i)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,m,s)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function S_(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),o=n.isWebGL2?null:e.get("OES_vertex_array_object"),s=n.isWebGL2||o!==null,a={},c=p(null),l=c,u=!1;function d(P,H,z,Q,K){let Y=!1;if(s){let re=x(Q,z,H);l!==re&&(l=re,f(l.object)),Y=m(P,Q,z,K),Y&&y(P,Q,z,K)}else{let re=H.wireframe===!0;(l.geometry!==Q.id||l.program!==z.id||l.wireframe!==re)&&(l.geometry=Q.id,l.program=z.id,l.wireframe=re,Y=!0)}K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,L(P,H,z,Q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function h(){return n.isWebGL2?i.createVertexArray():o.createVertexArrayOES()}function f(P){return n.isWebGL2?i.bindVertexArray(P):o.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):o.deleteVertexArrayOES(P)}function x(P,H,z){let Q=z.wireframe===!0,K=a[P.id];K===void 0&&(K={},a[P.id]=K);let Y=K[H.id];Y===void 0&&(Y={},K[H.id]=Y);let re=Y[Q];return re===void 0&&(re=p(h()),Y[Q]=re),re}function p(P){let H=[],z=[],Q=[];for(let K=0;K<r;K++)H[K]=0,z[K]=0,Q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:Q,object:P,attributes:{},index:null}}function m(P,H,z,Q){let K=l.attributes,Y=H.attributes,re=0,oe=z.getAttributes();for(let pe in oe)if(oe[pe].location>=0){let ie=K[pe],fe=Y[pe];if(fe===void 0&&(pe==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),pe==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),ie===void 0||ie.attribute!==fe||fe&&ie.data!==fe.data)return!0;re++}return l.attributesNum!==re||l.index!==Q}function y(P,H,z,Q){let K={},Y=H.attributes,re=0,oe=z.getAttributes();for(let pe in oe)if(oe[pe].location>=0){let ie=Y[pe];ie===void 0&&(pe==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),pe==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let fe={};fe.attribute=ie,ie&&ie.data&&(fe.data=ie.data),K[pe]=fe,re++}l.attributes=K,l.attributesNum=re,l.index=Q}function _(){let P=l.newAttributes;for(let H=0,z=P.length;H<z;H++)P[H]=0}function v(P){C(P,0)}function C(P,H){let z=l.newAttributes,Q=l.enabledAttributes,K=l.attributeDivisors;z[P]=1,Q[P]===0&&(i.enableVertexAttribArray(P),Q[P]=1),K[P]!==H&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,H),K[P]=H)}function w(){let P=l.newAttributes,H=l.enabledAttributes;for(let z=0,Q=H.length;z<Q;z++)H[z]!==P[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function A(P,H,z,Q,K,Y,re){re===!0?i.vertexAttribIPointer(P,H,z,K,Y):i.vertexAttribPointer(P,H,z,Q,K,Y)}function L(P,H,z,Q){if(n.isWebGL2===!1&&(P.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let K=Q.attributes,Y=z.getAttributes(),re=H.defaultAttributeValues;for(let oe in Y){let pe=Y[oe];if(pe.location>=0){let q=K[oe];if(q===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let ie=q.normalized,fe=q.itemSize,ve=t.get(q);if(ve===void 0)continue;let Me=ve.buffer,Oe=ve.type,ke=ve.bytesPerElement,Ae=n.isWebGL2===!0&&(Oe===i.INT||Oe===i.UNSIGNED_INT||q.gpuType===Cc);if(q.isInterleavedBufferAttribute){let ot=q.data,k=ot.stride,an=q.offset;if(ot.isInstancedInterleavedBuffer){for(let Se=0;Se<pe.locationSize;Se++)C(pe.location+Se,ot.meshPerAttribute);P.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Se=0;Se<pe.locationSize;Se++)v(pe.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Se=0;Se<pe.locationSize;Se++)A(pe.location+Se,fe/pe.locationSize,Oe,ie,k*ke,(an+fe/pe.locationSize*Se)*ke,Ae)}else{if(q.isInstancedBufferAttribute){for(let ot=0;ot<pe.locationSize;ot++)C(pe.location+ot,q.meshPerAttribute);P.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ot=0;ot<pe.locationSize;ot++)v(pe.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let ot=0;ot<pe.locationSize;ot++)A(pe.location+ot,fe/pe.locationSize,Oe,ie,fe*ke,fe/pe.locationSize*ot*ke,Ae)}}else if(re!==void 0){let ie=re[oe];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(pe.location,ie);break;case 3:i.vertexAttrib3fv(pe.location,ie);break;case 4:i.vertexAttrib4fv(pe.location,ie);break;default:i.vertexAttrib1fv(pe.location,ie)}}}}w()}function E(){O();for(let P in a){let H=a[P];for(let z in H){let Q=H[z];for(let K in Q)g(Q[K].object),delete Q[K];delete H[z]}delete a[P]}}function T(P){if(a[P.id]===void 0)return;let H=a[P.id];for(let z in H){let Q=H[z];for(let K in Q)g(Q[K].object),delete Q[K];delete H[z]}delete a[P.id]}function D(P){for(let H in a){let z=a[H];if(z[P.id]===void 0)continue;let Q=z[P.id];for(let K in Q)g(Q[K].object),delete Q[K];delete z[P.id]}}function O(){ne(),u=!0,l!==c&&(l=c,f(l.object))}function ne(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:ne,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:v,disableUnusedAttributes:w}}function w_(i,e,t,n){let r=n.isWebGL2,o;function s(u){o=u}function a(u,d){i.drawArrays(o,u,d),t.update(d,o,1)}function c(u,d,h){if(h===0)return;let f,g;if(r)f=i,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](o,u,d,h),t.update(d,o,h)}function l(u,d,h){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h;g++)this.render(u[g],d[g]);else{f.multiDrawArraysWEBGL(o,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x];t.update(g,o,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function A_(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=o(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=s||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=h>0,v=s||e.has("OES_texture_float"),C=_&&v,w=s?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:r,getMaxPrecision:o,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:h,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:C,maxSamples:w}}function R_(i){let e=this,t=null,n=0,r=!1,o=!1,s=new vi,a=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!r||g===null||g.length===0||o&&!p)o?u(null):l();else{let y=o?0:n,_=y*4,v=m.clippingState||null;c.value=v,v=u(g,h,_,f);for(let C=0;C!==_;++C)v[C]=t[C];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)s.copy(d[_]).applyMatrix4(y,a),s.normal.toArray(p,v),p[v+3]=s.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function C_(i){let e=new WeakMap;function t(s,a){return a===Ea?s.mapping=pi:a===va&&(s.mapping=Ni),s}function n(s){if(s&&s.isTexture){let a=s.mapping;if(a===Ea||a===va)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new yl(c.height/2);return l.fromEquirectangularTexture(i,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){let a=s.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var ar=class extends xs{constructor(e=-1,t=1,n=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-e,s=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ms=4,L_=[.125,.215,.35,.446,.526,.582],vo=20,_h=new ar,P_=new $,yh=null,Eh=0,vh=0,Eo=(1+Math.sqrt(5))/2,vs=1/Eo,I_=[new S(1,1,1),new S(-1,1,1),new S(1,1,-1),new S(-1,1,-1),new S(0,Eo,vs),new S(0,Eo,-vs),new S(vs,0,Eo),new S(-vs,0,Eo),new S(Eo,vs,0),new S(-Eo,vs,0)],Hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){yh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,r,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,Eh,vh),e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pi||e.mapping===Ni?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:$i,format:Xt,colorSpace:gt,depthBuffer:!1},r=D_(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=D_(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gb(o)),this._blurMaterial=Vb(o,e,t)}return r}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,_h)}_sceneToCubeUV(e,t,n,r){let a=new _t(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(P_),u.toneMapping=jn,u.autoClear=!1;let f=new Ot({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),g=new Le(new ei,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(P_),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;bl(r,y*_,m>2?_:0,_,_),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===pi||e.mapping===Ni;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=N_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U_());let o=r?this._cubemapMaterial:this._equirectMaterial,s=new Le(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;bl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,_h)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=I_[(r-1)%I_.length];this._blur(e,r-1,r,o,s)}t.autoClear=n}_blur(e,t,n,r,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",o),this._halfBlur(s,e,n,n,r,"longitudinal",o)}_halfBlur(e,t,n,r,o,s,a){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Le(this._lodPlanes[r],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*vo-1),x=o/g,p=isFinite(o)?1+Math.floor(u*x):vo;p>vo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vo}`);let m=[],y=0;for(let A=0;A<vo;++A){let L=A/x,E=Math.exp(-L*L/2);m.push(E),A===0?y+=E:A<p&&(y+=2*E)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;let v=this._sizeLods[r],C=3*v*(r>_-Ms?r-_+Ms:0),w=4*(this._cubeSize-v);bl(t,C,w,3*v,2*v),c.setRenderTarget(t),c.render(d,_h)}};function Gb(i){let e=[],t=[],n=[],r=i,o=i-Ms+1+L_.length;for(let s=0;s<o;s++){let a=Math.pow(2,r);t.push(a);let c=1/a;s>i-Ms?c=L_[s-i+Ms-1]:s===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*f),_=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let w=0;w<f;w++){let A=w%3*2/3-1,L=w>2?0:-1,E=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(E,x*g*w),_.set(h,p*g*w);let T=[w,w,w,w,w,w];v.set(T,m*g*w)}let C=new Ve;C.setAttribute("position",new Ce(y,x)),C.setAttribute("uv",new Ce(_,p)),C.setAttribute("faceIndex",new Ce(v,m)),e.push(C),r>Ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function D_(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Vb(i,e,t){let n=new Float32Array(vo),r=new S(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:vo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function U_(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function N_(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function F_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ea||c===va,u=c===pi||c===Ni;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Hr(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||u&&d&&r(d)){t===null&&(t=new Hr(i));let h=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,h),a.addEventListener("dispose",o),h.texture}else return null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function B_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function O_(i,e,t,n){let r={},o=new WeakMap;function s(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}h.removeEventListener("dispose",s),delete r[h.id];let f=o.get(h);f&&(e.remove(f),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let C=y[_+0],w=y[_+1],A=y[_+2];h.push(C,w,w,A,A,C)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let C=_+0,w=_+1,A=_+2;h.push(C,w,w,A,A,C)}}else return;let p=new(jc(h)?hs:ds)(h,1);p.version=x;let m=o.get(d);m&&e.remove(m),o.set(d,p)}function u(d){let h=o.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function H_(i,e,t,n){let r=n.isWebGL2,o;function s(f){o=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function u(f,g){i.drawElements(o,g,a,f*c),t.update(g,o,1)}function d(f,g,x){if(x===0)return;let p,m;if(r)p=i,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](o,g,a,f*c,x),t.update(g,o,x)}function h(f,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(f[m]/c,g[m]);else{p.multiDrawElementsWEBGL(o,g,0,a,f,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];t.update(m,o,1)}}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function z_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,s,a){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Wb(i,e){return i[0]-e[0]}function Xb(i,e){return Math.abs(e[1])-Math.abs(i[1])}function k_(i,e,t){let n={},r=new Float32Array(8),o=new WeakMap,s=new tt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,d){let h=l.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,x=o.get(u);if(x===void 0||x.count!==g){let P=function(){O.dispose(),o.delete(u),u.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,v=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],A=u.morphAttributes.color||[],L=0;y===!0&&(L=1),_===!0&&(L=2),v===!0&&(L=3);let E=u.attributes.position.count*L,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let D=new Float32Array(E*T*4*g),O=new is(D,E,T,g);O.type=Mn,O.needsUpdate=!0;let ne=L*4;for(let H=0;H<g;H++){let z=C[H],Q=w[H],K=A[H],Y=E*T*4*H;for(let re=0;re<z.count;re++){let oe=re*ne;y===!0&&(s.fromBufferAttribute(z,re),D[Y+oe+0]=s.x,D[Y+oe+1]=s.y,D[Y+oe+2]=s.z,D[Y+oe+3]=0),_===!0&&(s.fromBufferAttribute(Q,re),D[Y+oe+4]=s.x,D[Y+oe+5]=s.y,D[Y+oe+6]=s.z,D[Y+oe+7]=0),v===!0&&(s.fromBufferAttribute(K,re),D[Y+oe+8]=s.x,D[Y+oe+9]=s.y,D[Y+oe+10]=s.z,D[Y+oe+11]=K.itemSize===4?s.w:1)}}x={count:g,texture:O,size:new _e(E,T)},o.set(u,x),u.addEventListener("dispose",P)}let p=0;for(let y=0;y<h.length;y++)p+=h[y];let m=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",m),d.getUniforms().setValue(i,"morphTargetInfluences",h),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let f=h===void 0?0:h.length,g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<f;_++){let v=g[_];v[0]=_,v[1]=h[_]}g.sort(Xb);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Wb);let x=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let v=a[_],C=v[0],w=v[1];C!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+_)!==x[C]&&u.setAttribute("morphTarget"+_,x[C]),p&&u.getAttribute("morphNormal"+_)!==p[C]&&u.setAttribute("morphNormal"+_,p[C]),r[_]=w,m+=w):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),r[_]=0)}let y=u.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",y),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:c}}function G_(i,e,t,n){let r=new WeakMap;function o(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function s(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:s}}var bs=class extends xt{constructor(e,t,n,r,o,s,a,c,l,u){if(u=u!==void 0?u:gi,u!==gi&&u!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===gi&&(n=On),n===void 0&&u===Fi&&(n=$n),super(null,r,o,s,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Rt,this.minFilter=c!==void 0?c:Rt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var K_=new xt,$_=new bs(1,1);$_.compareFunction=Xc;var Z_=new is,J_=new Jc,Q_=new Es,V_=[],W_=[],X_=new Float32Array(16),q_=new Float32Array(9),Y_=new Float32Array(4);function Ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,o=V_[r];if(o===void 0&&(o=new Float32Array(r),V_[r]=o),e!==0){n.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,i[s].toArray(o,a)}return o}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=W_[e];t===void 0&&(t=new Int32Array(e),W_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function $b(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;Y_.set(n),i.uniformMatrix2fv(this.addr,!1,Y_),jt(t,n)}}function Zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;q_.set(n),i.uniformMatrix3fv(this.addr,!1,q_),jt(t,n)}}function Jb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Yt(t,n))return;X_.set(n),i.uniformMatrix4fv(this.addr,!1,X_),jt(t,n)}}function Qb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function eT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function tT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function nT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function iT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function oT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function sT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function aT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o=this.type===i.SAMPLER_2D_SHADOW?$_:K_;t.setTexture2D(e||o,r)}function cT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||J_,r)}function lT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Q_,r)}function uT(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Z_,r)}function dT(i){switch(i){case 5126:return qb;case 35664:return Yb;case 35665:return jb;case 35666:return Kb;case 35674:return $b;case 35675:return Zb;case 35676:return Jb;case 5124:case 35670:return Qb;case 35667:case 35671:return eT;case 35668:case 35672:return tT;case 35669:case 35673:return nT;case 5125:return iT;case 36294:return rT;case 36295:return oT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return aT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return uT}}function hT(i,e){i.uniform1fv(this.addr,e)}function fT(i,e){let t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function pT(i,e){let t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function mT(i,e){let t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function gT(i,e){let t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xT(i,e){let t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _T(i,e){let t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yT(i,e){i.uniform1iv(this.addr,e)}function ET(i,e){i.uniform2iv(this.addr,e)}function vT(i,e){i.uniform3iv(this.addr,e)}function MT(i,e){i.uniform4iv(this.addr,e)}function bT(i,e){i.uniform1uiv(this.addr,e)}function TT(i,e){i.uniform2uiv(this.addr,e)}function ST(i,e){i.uniform3uiv(this.addr,e)}function wT(i,e){i.uniform4uiv(this.addr,e)}function AT(i,e,t){let n=this.cache,r=e.length,o=Tl(t,r);Yt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||K_,o[s])}function RT(i,e,t){let n=this.cache,r=e.length,o=Tl(t,r);Yt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||J_,o[s])}function CT(i,e,t){let n=this.cache,r=e.length,o=Tl(t,r);Yt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Q_,o[s])}function LT(i,e,t){let n=this.cache,r=e.length,o=Tl(t,r);Yt(n,o)||(i.uniform1iv(this.addr,o),jt(n,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Z_,o[s])}function PT(i){switch(i){case 5126:return hT;case 35664:return fT;case 35665:return pT;case 35666:return mT;case 35674:return gT;case 35675:return xT;case 35676:return _T;case 5124:case 35670:return yT;case 35667:case 35671:return ET;case 35668:case 35672:return vT;case 35669:case 35673:return MT;case 5125:return bT;case 36294:return TT;case 36295:return ST;case 36296:return wT;case 35678:case 36198:case 36298:case 36306:case 35682:return AT;case 35679:case 36299:case 36307:return RT;case 35680:case 36300:case 36308:case 36293:return CT;case 36289:case 36303:case 36311:case 36292:return LT}}var Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dT(t.type)}},Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PT(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function j_(i,e){i.seq.push(e),i.map[e.id]=e}function IT(i,e,t){let n=i.name,r=n.length;for(bh.lastIndex=0;;){let o=bh.exec(n),s=bh.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){j_(t,l===void 0?new Th(a,i,e):new Sh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new wh(a),j_(t,d)),t=d}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);IT(o,s,this)}}setValue(e,t,n,r){let o=this.map[t];o!==void 0&&o.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Ah(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var DT=37297,UT=0;function NT(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;n.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return n.join(`
`)}function FT(i){let e=Ke.getPrimaries(Ke.workingColorSpace),t=Ke.getPrimaries(i),n;switch(e===t?n="":e===Zo&&t===$o?n="LinearDisplayP3ToLinearSRGB":e===$o&&t===Zo&&(n="LinearSRGBToLinearDisplayP3"),i){case gt:case fo:return[n,"LinearTransferOETF"];case et:case jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ey(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+NT(i.getShaderSource(e),s)}else return r}function BT(i,e){let t=FT(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function OT(i,e){let t;switch(e){case Km:t="Linear";break;case $m:t="Reinhard";break;case Zm:t="OptimizedCineon";break;case Ac:t="ACESFilmic";break;case Qm:t="AgX";break;case Jm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function HT(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ss).join(`
`)}function zT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ss).join(`
`)}function kT(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function GT(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(e,r),s=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:i.getAttribLocation(e,s),locationSize:a}}return t}function Ss(i){return i!==""}function ty(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ny(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var VT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(VT,XT)}var WT=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function XT(i,e){let t=We[e];if(t===void 0){let n=WT.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rh(t)}var qT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iy(i){return i.replace(qT,YT)}function YT(i,e,t,n){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function ry(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jT(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function KT(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pi:case Ni:e="ENVMAP_TYPE_CUBE";break;case Sr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $T(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ni&&(e="ENVMAP_MODE_REFRACTION"),e}function ZT(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ym:e="ENVMAP_BLENDING_MIX";break;case jm:e="ENVMAP_BLENDING_ADD";break}return e}function JT(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function oy(i,e,t,n){let r=i.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,c=jT(t),l=KT(t),u=$T(t),d=ZT(t),h=JT(t),f=t.isWebGL2?"":HT(t),g=zT(t),x=kT(o),p=r.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ss).join(`
`),y.length>0&&(y+=`
`)):(m=[ry(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),y=[f,ry(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?We.tonemapping_pars_fragment:"",t.toneMapping!==jn?OT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,BT("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),s=Rh(s),s=ty(s,t),s=ny(s,t),a=Rh(a),a=ty(a,t),a=ny(a,t),s=iy(s),a=iy(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+m+s,C=_+y+a,w=Ah(r,r.VERTEX_SHADER,v),A=Ah(r,r.FRAGMENT_SHADER,C);r.attachShader(p,w),r.attachShader(p,A),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function L(O){if(i.debug.checkShaderErrors){let ne=r.getProgramInfoLog(p).trim(),P=r.getShaderInfoLog(w).trim(),H=r.getShaderInfoLog(A).trim(),z=!0,Q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,w,A);else{let K=ey(r,w,"vertex"),Y=ey(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+ne+`
`+K+`
`+Y)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(P===""||H==="")&&(Q=!1);Q&&(O.diagnostics={runnable:z,programLog:ne,vertexShader:{log:P,prefix:m},fragmentShader:{log:H,prefix:y}})}r.deleteShader(w),r.deleteShader(A),E=new zr(r,p),T=GT(r,p)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(p,DT)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=A,this}var QT=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=QT++,this.code=e,this.usedTimes=0}};function sy(i,e,t,n,r,o,s){let a=new Nr,c=new Sl,l=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return E===0?"uv":`uv${E}`}function p(E,T,D,O,ne){let P=O.fog,H=ne.geometry,z=E.isMeshStandardMaterial?O.environment:null,Q=(E.isMeshStandardMaterial?t:e).get(E.envMap||z),K=Q&&Q.mapping===Sr?Q.image.height:null,Y=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,oe=re!==void 0?re.length:0,pe=0;H.morphAttributes.position!==void 0&&(pe=1),H.morphAttributes.normal!==void 0&&(pe=2),H.morphAttributes.color!==void 0&&(pe=3);let q,ie,fe,ve;if(Y){let En=ti[Y];q=En.vertexShader,ie=En.fragmentShader}else q=E.vertexShader,ie=E.fragmentShader,c.update(E),fe=c.getVertexShaderID(E),ve=c.getFragmentShaderID(E);let Me=i.getRenderTarget(),Oe=ne.isInstancedMesh===!0,ke=ne.isBatchedMesh===!0,Ae=!!E.map,ot=!!E.matcap,k=!!Q,an=!!E.aoMap,Se=!!E.lightMap,Fe=!!E.bumpMap,U=!!E.normalMap,ue=!!E.displacementMap,se=!!E.emissiveMap,b=!!E.metalnessMap,M=!!E.roughnessMap,B=E.anisotropy>0,J=E.clearcoat>0,Z=E.iridescence>0,ee=E.sheen>0,xe=E.transmission>0,ce=B&&!!E.anisotropyMap,me=J&&!!E.clearcoatMap,we=J&&!!E.clearcoatNormalMap,De=J&&!!E.clearcoatRoughnessMap,te=Z&&!!E.iridescenceMap,ft=Z&&!!E.iridescenceThicknessMap,Qe=ee&&!!E.sheenColorMap,He=ee&&!!E.sheenRoughnessMap,Re=!!E.specularMap,ye=!!E.specularColorMap,je=!!E.specularIntensityMap,dt=xe&&!!E.transmissionMap,It=xe&&!!E.thicknessMap,Ze=!!E.gradientMap,le=!!E.alphaMap,I=E.alphaTest>0,de=!!E.alphaHash,he=!!E.extensions,Ne=!!H.attributes.uv1,Pe=!!H.attributes.uv2,vt=!!H.attributes.uv3,Mt=jn;return E.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Mt=i.toneMapping),{isWebGL2:u,shaderID:Y,shaderType:E.type,shaderName:E.name,vertexShader:q,fragmentShader:ie,defines:E.defines,customVertexShaderID:fe,customFragmentShaderID:ve,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:ke,instancing:Oe,instancingColor:Oe&&ne.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:gt,map:Ae,matcap:ot,envMap:k,envMapMode:k&&Q.mapping,envMapCubeUVHeight:K,aoMap:an,lightMap:Se,bumpMap:Fe,normalMap:U,displacementMap:h&&ue,emissiveMap:se,normalMapObjectSpace:U&&E.normalMapType===fg,normalMapTangentSpace:U&&E.normalMapType===Wc,metalnessMap:b,roughnessMap:M,anisotropy:B,anisotropyMap:ce,clearcoat:J,clearcoatMap:me,clearcoatNormalMap:we,clearcoatRoughnessMap:De,iridescence:Z,iridescenceMap:te,iridescenceThicknessMap:ft,sheen:ee,sheenColorMap:Qe,sheenRoughnessMap:He,specularMap:Re,specularColorMap:ye,specularIntensityMap:je,transmission:xe,transmissionMap:dt,thicknessMap:It,gradientMap:Ze,opaque:E.transparent===!1&&E.blending===Ki,alphaMap:le,alphaTest:I,alphaHash:de,combine:E.combine,mapUv:Ae&&x(E.map.channel),aoMapUv:an&&x(E.aoMap.channel),lightMapUv:Se&&x(E.lightMap.channel),bumpMapUv:Fe&&x(E.bumpMap.channel),normalMapUv:U&&x(E.normalMap.channel),displacementMapUv:ue&&x(E.displacementMap.channel),emissiveMapUv:se&&x(E.emissiveMap.channel),metalnessMapUv:b&&x(E.metalnessMap.channel),roughnessMapUv:M&&x(E.roughnessMap.channel),anisotropyMapUv:ce&&x(E.anisotropyMap.channel),clearcoatMapUv:me&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:we&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(E.sheenRoughnessMap.channel),specularMapUv:Re&&x(E.specularMap.channel),specularColorMapUv:ye&&x(E.specularColorMap.channel),specularIntensityMapUv:je&&x(E.specularIntensityMap.channel),transmissionMapUv:dt&&x(E.transmissionMap.channel),thicknessMapUv:It&&x(E.thicknessMap.channel),alphaMapUv:le&&x(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(U||B),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Ne,vertexUv2s:Pe,vertexUv3s:vt,pointsUvs:ne.isPoints===!0&&!!H.attributes.uv&&(Ae||le),fog:!!P,useFog:E.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ne.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:pe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ae&&E.map.isVideoTexture===!0&&Ke.getTransfer(E.map.colorSpace)===ct,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ft,flipSided:E.side===At,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:he&&E.extensions.derivatives===!0,extensionFragDepth:he&&E.extensions.fragDepth===!0,extensionDrawBuffers:he&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function m(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)T.push(D),T.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(T,E),_(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function y(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function _(E,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function v(E){let T=g[E.type],D;if(T){let O=ti[T];D=kg.clone(O.uniforms)}else D=E.uniforms;return D}function C(E,T){let D;for(let O=0,ne=l.length;O<ne;O++){let P=l[O];if(P.cacheKey===T){D=P,++D.usedTimes;break}}return D===void 0&&(D=new oy(i,T,E,o),l.push(D)),D}function w(E){if(--E.usedTimes===0){let T=l.indexOf(E);l[T]=l[l.length-1],l.pop(),E.destroy()}}function A(E){c.remove(E)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:L}}function ay(){let i=new WeakMap;function e(o){let s=i.get(o);return s===void 0&&(s={},i.set(o,s)),s}function t(o){i.delete(o)}function n(o,s,a){i.get(o)[s]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function eS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ly(){let i=[],e=0,t=[],n=[],r=[];function o(){e=0,t.length=0,n.length=0,r.length=0}function s(d,h,f,g,x,p){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},i[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=x,m.group=p),e++,m}function a(d,h,f,g,x,p){let m=s(d,h,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function c(d,h,f,g,x,p){let m=s(d,h,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function l(d,h){t.length>1&&t.sort(d||eS),n.length>1&&n.sort(h||cy),r.length>1&&r.sort(h||cy)}function u(){for(let d=e,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:o,push:a,unshift:c,finish:u,sort:l}}function uy(){let i=new WeakMap;function e(n,r){let o=i.get(n),s;return o===void 0?(s=new ly,i.set(n,[s])):r>=o.length?(s=new ly,o.push(s)):s=o[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function tS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new $};break;case"SpotLight":t={position:new S,direction:new S,color:new $,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new $,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new $,groundColor:new $};break;case"RectAreaLight":t={color:new $,position:new S,halfWidth:new S,halfHeight:new S};break}return i[e.id]=t,t}}}function nS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iS=0;function rS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dy(i,e){let t=new tS,n=nS(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new S);let o=new S,s=new Ee,a=new Ee;function c(u,d){let h=0,f=0,g=0;for(let O=0;O<9;O++)r.probe[O].set(0,0,0);let x=0,p=0,m=0,y=0,_=0,v=0,C=0,w=0,A=0,L=0,E=0;u.sort(rS);let T=d===!0?Math.PI:1;for(let O=0,ne=u.length;O<ne;O++){let P=u[O],H=P.color,z=P.intensity,Q=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*z*T,f+=H.g*z*T,g+=H.b*z*T;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(P.sh.coefficients[Y],z);E++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity*T),P.castShadow){let re=P.shadow,oe=n.get(P);oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,r.directionalShadow[x]=oe,r.directionalShadowMap[x]=K,r.directionalShadowMatrix[x]=P.shadow.matrix,v++}r.directional[x]=Y,x++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(H).multiplyScalar(z*T),Y.distance=Q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,r.spot[m]=Y;let re=P.shadow;if(P.map&&(r.spotLightMap[A]=P.map,A++,re.updateMatrices(P),P.castShadow&&L++),r.spotLightMatrix[m]=re.matrix,P.castShadow){let oe=n.get(P);oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,r.spotShadow[m]=oe,r.spotShadowMap[m]=K,w++}m++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(H).multiplyScalar(z),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),r.rectArea[y]=Y,y++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity*T),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let re=P.shadow,oe=n.get(P);oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,oe.shadowCameraNear=re.camera.near,oe.shadowCameraFar=re.camera.far,r.pointShadow[p]=oe,r.pointShadowMap[p]=K,r.pointShadowMatrix[p]=P.shadow.matrix,C++}r.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(z*T),Y.groundColor.copy(P.groundColor).multiplyScalar(z*T),r.hemi[_]=Y,_++}}y>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=f,r.ambient[2]=g;let D=r.hash;(D.directionalLength!==x||D.pointLength!==p||D.spotLength!==m||D.rectAreaLength!==y||D.hemiLength!==_||D.numDirectionalShadows!==v||D.numPointShadows!==C||D.numSpotShadows!==w||D.numSpotMaps!==A||D.numLightProbes!==E)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=y,r.point.length=p,r.hemi.length=_,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+A-L,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=E,D.directionalLength=x,D.pointLength=p,D.spotLength=m,D.rectAreaLength=y,D.hemiLength=_,D.numDirectionalShadows=v,D.numPointShadows=C,D.numSpotShadows=w,D.numSpotMaps=A,D.numLightProbes=E,r.version=iS++)}function l(u,d){let h=0,f=0,g=0,x=0,p=0,m=d.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let v=u[y];if(v.isDirectionalLight){let C=r.directional[h];C.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(m),h++}else if(v.isSpotLight){let C=r.spot[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let C=r.rectArea[x];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let C=r.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let C=r.hemi[p];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:r}}function hy(i,e){let t=new dy(i,e),n=[],r=[];function o(){n.length=0,r.length=0}function s(d){n.push(d)}function a(d){r.push(d)}function c(d){t.setup(n,d)}function l(d){t.setupView(n,d)}return{init:o,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:c,setupLightsView:l,pushLight:s,pushShadow:a}}function fy(i,e){let t=new WeakMap;function n(o,s=0){let a=t.get(o),c;return a===void 0?(c=new hy(i,e),t.set(o,[c])):s>=a.length?(c=new hy(i,e),a.push(c)):c=a[s],c}function r(){t=new WeakMap}return{get:n,dispose:r}}var wl=class extends Bt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Al=class extends Bt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,my=`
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
`;function gy(i,e,t){let n=new Br,r=new _e,o=new _e,s=new tt,a=new wl({depthPacking:hg}),c=new Al,l={},u=t.maxTextureSize,d={[tn]:At,[At]:tn,[Ft]:Ft},h=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:py,fragmentShader:my}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ve;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let m=this.type;this.render=function(w,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Yn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let ne=m!==hi&&this.type===hi,P=m===hi&&this.type!==hi;for(let H=0,z=w.length;H<z;H++){let Q=w[H],K=Q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let Y=K.getFrameExtents();if(r.multiply(Y),o.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/Y.x),r.x=o.x*Y.x,K.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/Y.y),r.y=o.y*Y.y,K.mapSize.y=o.y)),K.map===null||ne===!0||P===!0){let oe=this.type!==hi?{minFilter:Rt,magFilter:Rt}:{};K.map!==null&&K.map.dispose(),K.map=new Ln(r.x,r.y,oe),K.map.texture.name=Q.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let re=K.getViewportCount();for(let oe=0;oe<re;oe++){let pe=K.getViewport(oe);s.set(o.x*pe.x,o.y*pe.y,o.x*pe.z,o.y*pe.w),O.viewport(s),K.updateMatrices(Q,oe),n=K.getFrustum(),v(A,L,K.camera,Q,this.type)}K.isPointLightShadow!==!0&&this.type===hi&&y(K,L),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,T,D)};function y(w,A){let L=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,L,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,L,f,x,null)}function _(w,A,L,E){let T=null,D=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)T=D;else if(T=L.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=T.uuid,ne=A.uuid,P=l[O];P===void 0&&(P={},l[O]=P);let H=P[ne];H===void 0&&(H=T.clone(),P[ne]=H,A.addEventListener("dispose",C)),T=H}if(T.visible=A.visible,T.wireframe=A.wireframe,E===hi?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:d[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=L}return T}function v(w,A,L,E,T){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===hi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let ne=e.update(w),P=w.material;if(Array.isArray(P)){let H=ne.groups;for(let z=0,Q=H.length;z<Q;z++){let K=H[z],Y=P[K.materialIndex];if(Y&&Y.visible){let re=_(w,Y,E,T);w.onBeforeShadow(i,w,A,L,ne,re,K),i.renderBufferDirect(L,null,ne,re,w,K),w.onAfterShadow(i,w,A,L,ne,re,K)}}}else if(P.visible){let H=_(w,P,E,T);w.onBeforeShadow(i,w,A,L,ne,H,null),i.renderBufferDirect(L,null,ne,H,w,null),w.onAfterShadow(i,w,A,L,ne,H,null)}}let O=w.children;for(let ne=0,P=O.length;ne<P;ne++)v(O[ne],A,L,E,T)}function C(w){w.target.removeEventListener("dispose",C);for(let L in l){let E=l[L],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function xy(i,e,t){let n=t.isWebGL2;function r(){let I=!1,de=new tt,he=null,Ne=new tt(0,0,0,0);return{setMask:function(Pe){he!==Pe&&!I&&(i.colorMask(Pe,Pe,Pe,Pe),he=Pe)},setLocked:function(Pe){I=Pe},setClear:function(Pe,vt,Mt,Qt,En){En===!0&&(Pe*=Qt,vt*=Qt,Mt*=Qt),de.set(Pe,vt,Mt,Qt),Ne.equals(de)===!1&&(i.clearColor(Pe,vt,Mt,Qt),Ne.copy(de))},reset:function(){I=!1,he=null,Ne.set(-1,0,0,0)}}}function o(){let I=!1,de=null,he=null,Ne=null;return{setTest:function(Pe){Pe?ke(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Pe){de!==Pe&&!I&&(i.depthMask(Pe),de=Pe)},setFunc:function(Pe){if(he!==Pe){switch(Pe){case zm:i.depthFunc(i.NEVER);break;case km:i.depthFunc(i.ALWAYS);break;case Gm:i.depthFunc(i.LESS);break;case Xo:i.depthFunc(i.LEQUAL);break;case Vm:i.depthFunc(i.EQUAL);break;case Wm:i.depthFunc(i.GEQUAL);break;case Xm:i.depthFunc(i.GREATER);break;case qm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ne!==Pe&&(i.clearDepth(Pe),Ne=Pe)},reset:function(){I=!1,de=null,he=null,Ne=null}}}function s(){let I=!1,de=null,he=null,Ne=null,Pe=null,vt=null,Mt=null,Qt=null,En=null;return{setTest:function(bt){I||(bt?ke(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(bt){de!==bt&&!I&&(i.stencilMask(bt),de=bt)},setFunc:function(bt,vn,Di){(he!==bt||Ne!==vn||Pe!==Di)&&(i.stencilFunc(bt,vn,Di),he=bt,Ne=vn,Pe=Di)},setOp:function(bt,vn,Di){(vt!==bt||Mt!==vn||Qt!==Di)&&(i.stencilOp(bt,vn,Di),vt=bt,Mt=vn,Qt=Di)},setLocked:function(bt){I=bt},setClear:function(bt){En!==bt&&(i.clearStencil(bt),En=bt)},reset:function(){I=!1,de=null,he=null,Ne=null,Pe=null,vt=null,Mt=null,Qt=null,En=null}}}let a=new r,c=new o,l=new s,u=new WeakMap,d=new WeakMap,h={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,v=null,C=null,w=null,A=null,L=null,E=new $(0,0,0),T=0,D=!1,O=null,ne=null,P=null,H=null,z=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Y=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(re)[1]),K=Y>=1):re.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),K=Y>=2);let oe=null,pe={},q=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),fe=new tt().fromArray(q),ve=new tt().fromArray(ie);function Me(I,de,he,Ne){let Pe=new Uint8Array(4),vt=i.createTexture();i.bindTexture(I,vt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<he;Mt++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(de,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(de+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return vt}let Oe={};Oe[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Oe[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ke(i.DEPTH_TEST),c.setFunc(Xo),se(!1),b(Ed),ke(i.CULL_FACE),U(Yn);function ke(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ae(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ot(I,de){return f[I]!==de?(i.bindFramebuffer(I,de),f[I]=de,n&&(I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de)),!0):!1}function k(I,de){let he=x,Ne=!1;if(I)if(he=g.get(de),he===void 0&&(he=[],g.set(de,he)),I.isWebGLMultipleRenderTargets){let Pe=I.texture;if(he.length!==Pe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Mt=Pe.length;vt<Mt;vt++)he[vt]=i.COLOR_ATTACHMENT0+vt;he.length=Pe.length,Ne=!0}}else he[0]!==i.COLOR_ATTACHMENT0&&(he[0]=i.COLOR_ATTACHMENT0,Ne=!0);else he[0]!==i.BACK&&(he[0]=i.BACK,Ne=!0);Ne&&(t.isWebGL2?i.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function an(I){return p!==I?(i.useProgram(I),p=I,!0):!1}let Se={[fi]:i.FUNC_ADD,[Am]:i.FUNC_SUBTRACT,[Rm]:i.FUNC_REVERSE_SUBTRACT};if(n)Se[Md]=i.MIN,Se[bd]=i.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(Se[Md]=I.MIN_EXT,Se[bd]=I.MAX_EXT)}let Fe={[Sc]:i.ZERO,[Wo]:i.ONE,[Cm]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[Nm]:i.SRC_ALPHA_SATURATE,[Dm]:i.DST_COLOR,[Pm]:i.DST_ALPHA,[Lm]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[Um]:i.ONE_MINUS_DST_COLOR,[Im]:i.ONE_MINUS_DST_ALPHA,[Fm]:i.CONSTANT_COLOR,[Bm]:i.ONE_MINUS_CONSTANT_COLOR,[Om]:i.CONSTANT_ALPHA,[Hm]:i.ONE_MINUS_CONSTANT_ALPHA};function U(I,de,he,Ne,Pe,vt,Mt,Qt,En,bt){if(I===Yn){m===!0&&(Ae(i.BLEND),m=!1);return}if(m===!1&&(ke(i.BLEND),m=!0),I!==Tc){if(I!==y||bt!==D){if((_!==fi||w!==fi)&&(i.blendEquation(i.FUNC_ADD),_=fi,w=fi),bt)switch(I){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFunc(i.ONE,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xa:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xa:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,C=null,A=null,L=null,E.set(0,0,0),T=0,y=I,D=bt}return}Pe=Pe||de,vt=vt||he,Mt=Mt||Ne,(de!==_||Pe!==w)&&(i.blendEquationSeparate(Se[de],Se[Pe]),_=de,w=Pe),(he!==v||Ne!==C||vt!==A||Mt!==L)&&(i.blendFuncSeparate(Fe[he],Fe[Ne],Fe[vt],Fe[Mt]),v=he,C=Ne,A=vt,L=Mt),(Qt.equals(E)===!1||En!==T)&&(i.blendColor(Qt.r,Qt.g,Qt.b,En),E.copy(Qt),T=En),y=I,D=!1}function ue(I,de){I.side===Ft?Ae(i.CULL_FACE):ke(i.CULL_FACE);let he=I.side===At;de&&(he=!he),se(he),I.blending===Ki&&I.transparent===!1?U(Yn):U(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),a.setMask(I.colorWrite);let Ne=I.stencilWrite;l.setTest(Ne),Ne&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),B(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ke(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(I){O!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),O=I)}function b(I){I!==Tm?(ke(i.CULL_FACE),I!==ne&&(I===Ed?i.cullFace(i.BACK):I===Sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),ne=I}function M(I){I!==P&&(K&&i.lineWidth(I),P=I)}function B(I,de,he){I?(ke(i.POLYGON_OFFSET_FILL),(H!==de||z!==he)&&(i.polygonOffset(de,he),H=de,z=he)):Ae(i.POLYGON_OFFSET_FILL)}function J(I){I?ke(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Z(I){I===void 0&&(I=i.TEXTURE0+Q-1),oe!==I&&(i.activeTexture(I),oe=I)}function ee(I,de,he){he===void 0&&(oe===null?he=i.TEXTURE0+Q-1:he=oe);let Ne=pe[he];Ne===void 0&&(Ne={type:void 0,texture:void 0},pe[he]=Ne),(Ne.type!==I||Ne.texture!==de)&&(oe!==he&&(i.activeTexture(he),oe=he),i.bindTexture(I,de||Oe[I]),Ne.type=I,Ne.texture=de)}function xe(){let I=pe[oe];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function He(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function je(I){fe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),fe.copy(I))}function dt(I){ve.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ve.copy(I))}function It(I,de){let he=d.get(de);he===void 0&&(he=new WeakMap,d.set(de,he));let Ne=he.get(I);Ne===void 0&&(Ne=i.getUniformBlockIndex(de,I.name),he.set(I,Ne))}function Ze(I,de){let Ne=d.get(de).get(I);u.get(de)!==Ne&&(i.uniformBlockBinding(de,Ne,I.__bindingPointIndex),u.set(de,Ne))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,pe={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,v=null,C=null,w=null,A=null,L=null,E=new $(0,0,0),T=0,D=!1,O=null,ne=null,P=null,H=null,z=null,fe.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ke,disable:Ae,bindFramebuffer:ot,drawBuffers:k,useProgram:an,setBlending:U,setMaterial:ue,setFlipSided:se,setCullFace:b,setLineWidth:M,setPolygonOffset:B,setScissorTest:J,activeTexture:Z,bindTexture:ee,unbindTexture:xe,compressedTexImage2D:ce,compressedTexImage3D:me,texImage2D:Re,texImage3D:ye,updateUBOMapping:It,uniformBlockBinding:Ze,texStorage2D:Qe,texStorage3D:He,texSubImage2D:we,texSubImage3D:De,compressedTexSubImage2D:te,compressedTexSubImage3D:ft,scissor:je,viewport:dt,reset:le}}function _y(i,e,t,n,r,o,s){let a=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return f?new OffscreenCanvas(b,M):Ar("canvas")}function x(b,M,B,J){let Z=1;if((b.width>J||b.height>J)&&(Z=J/Math.max(b.width,b.height)),Z<1||M===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let ee=M?Qo:Math.floor,xe=ee(Z*b.width),ce=ee(Z*b.height);d===void 0&&(d=g(xe,ce));let me=B?g(xe,ce):d;return me.width=xe,me.height=ce,me.getContext("2d").drawImage(b,0,0,xe,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+xe+"x"+ce+")."),me}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return Yc(b.width)&&Yc(b.height)}function m(b){return a?!1:b.wrapS!==Wt||b.wrapT!==Wt||b.minFilter!==Rt&&b.minFilter!==Gt}function y(b,M){return b.generateMipmaps&&M&&b.minFilter!==Rt&&b.minFilter!==Gt}function _(b){i.generateMipmap(b)}function v(b,M,B,J,Z=!1){if(a===!1)return M;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ee=M;if(M===i.RED&&(B===i.FLOAT&&(ee=i.R32F),B===i.HALF_FLOAT&&(ee=i.R16F),B===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(ee=i.R8UI),B===i.UNSIGNED_SHORT&&(ee=i.R16UI),B===i.UNSIGNED_INT&&(ee=i.R32UI),B===i.BYTE&&(ee=i.R8I),B===i.SHORT&&(ee=i.R16I),B===i.INT&&(ee=i.R32I)),M===i.RG&&(B===i.FLOAT&&(ee=i.RG32F),B===i.HALF_FLOAT&&(ee=i.RG16F),B===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RGBA){let xe=Z?Ko:Ke.getTransfer(J);B===i.FLOAT&&(ee=i.RGBA32F),B===i.HALF_FLOAT&&(ee=i.RGBA16F),B===i.UNSIGNED_BYTE&&(ee=xe===ct?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function C(b,M,B){return y(b,B)===!0||b.isFramebufferTexture&&b.minFilter!==Rt&&b.minFilter!==Gt?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function w(b){return b===Rt||b===Ma||b===qo?i.NEAREST:i.LINEAR}function A(b){let M=b.target;M.removeEventListener("dispose",A),E(M),M.isVideoTexture&&u.delete(M)}function L(b){let M=b.target;M.removeEventListener("dispose",L),D(M)}function E(b){let M=n.get(b);if(M.__webglInit===void 0)return;let B=b.source,J=h.get(B);if(J){let Z=J[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&T(b),Object.keys(J).length===0&&h.delete(B)}n.remove(b)}function T(b){let M=n.get(b);i.deleteTexture(M.__webglTexture);let B=b.source,J=h.get(B);delete J[M.__cacheKey],s.memory.textures--}function D(b){let M=b.texture,B=n.get(b),J=n.get(M);if(J.__webglTexture!==void 0&&(i.deleteTexture(J.__webglTexture),s.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(B.__webglFramebuffer[Z]))for(let ee=0;ee<B.__webglFramebuffer[Z].length;ee++)i.deleteFramebuffer(B.__webglFramebuffer[Z][ee]);else i.deleteFramebuffer(B.__webglFramebuffer[Z]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[Z])}else{if(Array.isArray(B.__webglFramebuffer))for(let Z=0;Z<B.__webglFramebuffer.length;Z++)i.deleteFramebuffer(B.__webglFramebuffer[Z]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let Z=0;Z<B.__webglColorRenderbuffer.length;Z++)B.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[Z]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let Z=0,ee=M.length;Z<ee;Z++){let xe=n.get(M[Z]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),s.memory.textures--),n.remove(M[Z])}n.remove(M),n.remove(b)}let O=0;function ne(){O=0}function P(){let b=O;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),O+=1,b}function H(b){let M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function z(b,M){let B=n.get(b);if(b.isVideoTexture&&ue(b),b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){let J=b.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(B,b,M);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function Q(b,M){let B=n.get(b);if(b.version>0&&B.__version!==b.version){fe(B,b,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function K(b,M){let B=n.get(b);if(b.version>0&&B.__version!==b.version){fe(B,b,M);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function Y(b,M){let B=n.get(b);if(b.version>0&&B.__version!==b.version){ve(B,b,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let re={[mi]:i.REPEAT,[Wt]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},oe={[Rt]:i.NEAREST,[Ma]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},pe={[pg]:i.NEVER,[Eg]:i.ALWAYS,[mg]:i.LESS,[Xc]:i.LEQUAL,[gg]:i.EQUAL,[yg]:i.GEQUAL,[xg]:i.GREATER,[_g]:i.NOTEQUAL};function q(b,M,B){if(B?(i.texParameteri(b,i.TEXTURE_WRAP_S,re[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,re[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,re[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,oe[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,oe[M.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==Wt||M.wrapT!==Wt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,w(M.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==Rt&&M.minFilter!==Gt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===Rt||M.minFilter!==qo&&M.minFilter!==Kn||M.type===Mn&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===$i&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function ie(b,M){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",A));let J=M.source,Z=h.get(J);Z===void 0&&(Z={},h.set(J,Z));let ee=H(M);if(ee!==b.__cacheKey){Z[ee]===void 0&&(Z[ee]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,B=!0),Z[ee].usedTimes++;let xe=Z[b.__cacheKey];xe!==void 0&&(Z[b.__cacheKey].usedTimes--,xe.usedTimes===0&&T(M)),b.__cacheKey=ee,b.__webglTexture=Z[ee].texture}return B}function fe(b,M,B){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let Z=ie(b,M),ee=M.source;t.bindTexture(J,b.__webglTexture,i.TEXTURE0+B);let xe=n.get(ee);if(ee.version!==xe.__version||Z===!0){t.activeTexture(i.TEXTURE0+B);let ce=Ke.getPrimaries(Ke.workingColorSpace),me=M.colorSpace===nn?null:Ke.getPrimaries(M.colorSpace),we=M.colorSpace===nn||ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let De=m(M)&&p(M.image)===!1,te=x(M.image,De,!1,r.maxTextureSize);te=se(M,te);let ft=p(te)||a,Qe=o.convert(M.format,M.colorSpace),He=o.convert(M.type),Re=v(M.internalFormat,Qe,He,M.colorSpace,M.isVideoTexture);q(J,M,ft);let ye,je=M.mipmaps,dt=a&&M.isVideoTexture!==!0&&Re!==Hc,It=xe.__version===void 0||Z===!0,Ze=C(M,te,ft);if(M.isDepthTexture)Re=i.DEPTH_COMPONENT,a?M.type===Mn?Re=i.DEPTH_COMPONENT32F:M.type===On?Re=i.DEPTH_COMPONENT24:M.type===$n?Re=i.DEPTH24_STENCIL8:Re=i.DEPTH_COMPONENT16:M.type===Mn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===gi&&Re===i.DEPTH_COMPONENT&&M.type!==Yo&&M.type!==On&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=On,He=o.convert(M.type)),M.format===Fi&&Re===i.DEPTH_COMPONENT&&(Re=i.DEPTH_STENCIL,M.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=$n,He=o.convert(M.type))),It&&(dt?t.texStorage2D(i.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,Qe,He,null));else if(M.isDataTexture)if(je.length>0&&ft){dt&&It&&t.texStorage2D(i.TEXTURE_2D,Ze,Re,je[0].width,je[0].height);for(let le=0,I=je.length;le<I;le++)ye=je[le],dt?t.texSubImage2D(i.TEXTURE_2D,le,0,0,ye.width,ye.height,Qe,He,ye.data):t.texImage2D(i.TEXTURE_2D,le,Re,ye.width,ye.height,0,Qe,He,ye.data);M.generateMipmaps=!1}else dt?(It&&t.texStorage2D(i.TEXTURE_2D,Ze,Re,te.width,te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,Qe,He,te.data)):t.texImage2D(i.TEXTURE_2D,0,Re,te.width,te.height,0,Qe,He,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){dt&&It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Re,je[0].width,je[0].height,te.depth);for(let le=0,I=je.length;le<I;le++)ye=je[le],M.format!==Xt?Qe!==null?dt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,te.depth,Qe,ye.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Re,ye.width,ye.height,te.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,te.depth,Qe,He,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Re,ye.width,ye.height,te.depth,0,Qe,He,ye.data)}else{dt&&It&&t.texStorage2D(i.TEXTURE_2D,Ze,Re,je[0].width,je[0].height);for(let le=0,I=je.length;le<I;le++)ye=je[le],M.format!==Xt?Qe!==null?dt?t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,ye.width,ye.height,Qe,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Re,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage2D(i.TEXTURE_2D,le,0,0,ye.width,ye.height,Qe,He,ye.data):t.texImage2D(i.TEXTURE_2D,le,Re,ye.width,ye.height,0,Qe,He,ye.data)}else if(M.isDataArrayTexture)dt?(It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Re,te.width,te.height,te.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Qe,He,te.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,Qe,He,te.data);else if(M.isData3DTexture)dt?(It&&t.texStorage3D(i.TEXTURE_3D,Ze,Re,te.width,te.height,te.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Qe,He,te.data)):t.texImage3D(i.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,Qe,He,te.data);else if(M.isFramebufferTexture){if(It)if(dt)t.texStorage2D(i.TEXTURE_2D,Ze,Re,te.width,te.height);else{let le=te.width,I=te.height;for(let de=0;de<Ze;de++)t.texImage2D(i.TEXTURE_2D,de,Re,le,I,0,Qe,He,null),le>>=1,I>>=1}}else if(je.length>0&&ft){dt&&It&&t.texStorage2D(i.TEXTURE_2D,Ze,Re,je[0].width,je[0].height);for(let le=0,I=je.length;le<I;le++)ye=je[le],dt?t.texSubImage2D(i.TEXTURE_2D,le,0,0,Qe,He,ye):t.texImage2D(i.TEXTURE_2D,le,Re,Qe,He,ye);M.generateMipmaps=!1}else dt?(It&&t.texStorage2D(i.TEXTURE_2D,Ze,Re,te.width,te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Qe,He,te)):t.texImage2D(i.TEXTURE_2D,0,Re,Qe,He,te);y(M,ft)&&_(J),xe.__version=ee.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function ve(b,M,B){if(M.image.length!==6)return;let J=ie(b,M),Z=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);let ee=n.get(Z);if(Z.version!==ee.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let xe=Ke.getPrimaries(Ke.workingColorSpace),ce=M.colorSpace===nn?null:Ke.getPrimaries(M.colorSpace),me=M.colorSpace===nn||xe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,De=M.image[0]&&M.image[0].isDataTexture,te=[];for(let le=0;le<6;le++)!we&&!De?te[le]=x(M.image[le],!1,!0,r.maxCubemapSize):te[le]=De?M.image[le].image:M.image[le],te[le]=se(M,te[le]);let ft=te[0],Qe=p(ft)||a,He=o.convert(M.format,M.colorSpace),Re=o.convert(M.type),ye=v(M.internalFormat,He,Re,M.colorSpace),je=a&&M.isVideoTexture!==!0,dt=ee.__version===void 0||J===!0,It=C(M,ft,Qe);q(i.TEXTURE_CUBE_MAP,M,Qe);let Ze;if(we){je&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,ye,ft.width,ft.height);for(let le=0;le<6;le++){Ze=te[le].mipmaps;for(let I=0;I<Ze.length;I++){let de=Ze[I];M.format!==Xt?He!==null?je?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,0,0,de.width,de.height,He,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,ye,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,0,0,de.width,de.height,He,Re,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I,ye,de.width,de.height,0,He,Re,de.data)}}}else{Ze=M.mipmaps,je&&dt&&(Ze.length>0&&It++,t.texStorage2D(i.TEXTURE_CUBE_MAP,It,ye,te[0].width,te[0].height));for(let le=0;le<6;le++)if(De){je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,te[le].width,te[le].height,He,Re,te[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ye,te[le].width,te[le].height,0,He,Re,te[le].data);for(let I=0;I<Ze.length;I++){let he=Ze[I].image[le].image;je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,0,0,he.width,he.height,He,Re,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,ye,he.width,he.height,0,He,Re,he.data)}}else{je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,He,Re,te[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ye,He,Re,te[le]);for(let I=0;I<Ze.length;I++){let de=Ze[I];je?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,0,0,He,Re,de.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,I+1,ye,He,Re,de.image[le])}}}y(M,Qe)&&_(i.TEXTURE_CUBE_MAP),ee.__version=Z.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Me(b,M,B,J,Z,ee){let xe=o.convert(B.format,B.colorSpace),ce=o.convert(B.type),me=v(B.internalFormat,xe,ce,B.colorSpace);if(!n.get(M).__hasExternalTextures){let De=Math.max(1,M.width>>ee),te=Math.max(1,M.height>>ee);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,ee,me,De,te,M.depth,0,xe,ce,null):t.texImage2D(Z,ee,me,De,te,0,xe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),U(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Z,n.get(B).__webglTexture,0,Fe(M)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Z,n.get(B).__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(b,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer&&!M.stencilBuffer){let J=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||U(M)){let Z=M.depthTexture;Z&&Z.isDepthTexture&&(Z.type===Mn?J=i.DEPTH_COMPONENT32F:Z.type===On&&(J=i.DEPTH_COMPONENT24));let ee=Fe(M);U(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,J,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,J,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(M.depthBuffer&&M.stencilBuffer){let J=Fe(M);B&&U(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,M.width,M.height):U(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let J=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let Z=0;Z<J.length;Z++){let ee=J[Z],xe=o.convert(ee.format,ee.colorSpace),ce=o.convert(ee.type),me=v(ee.internalFormat,xe,ce,ee.colorSpace),we=Fe(M);B&&U(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,me,M.width,M.height):U(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);let J=n.get(M.depthTexture).__webglTexture,Z=Fe(M);if(M.depthTexture.format===gi)U(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(M.depthTexture.format===Fi)U(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ae(b){let M=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ke(M.__webglFramebuffer,b)}else if(B){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]=i.createRenderbuffer(),Oe(M.__webglDepthbuffer[J],b,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Oe(M.__webglDepthbuffer,b,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(b,M,B){let J=n.get(b);M!==void 0&&Me(J.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ae(b)}function k(b){let M=b.texture,B=n.get(b),J=n.get(M);b.addEventListener("dispose",L),b.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,s.memory.textures++);let Z=b.isWebGLCubeRenderTarget===!0,ee=b.isWebGLMultipleRenderTargets===!0,xe=p(b)||a;if(Z){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let me=0;me<M.mipmaps.length;me++)B.__webglFramebuffer[ce][me]=i.createFramebuffer()}else B.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)B.__webglFramebuffer[ce]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ee)if(r.drawBuffers){let ce=b.texture;for(let me=0,we=ce.length;me<we;me++){let De=n.get(ce[me]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&U(b)===!1){let ce=ee?M:[M];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let me=0;me<ce.length;me++){let we=ce[me];B.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[me]);let De=o.convert(we.format,we.colorSpace),te=o.convert(we.type),ft=v(we.internalFormat,De,te,we.colorSpace,b.isXRRenderTarget===!0),Qe=Fe(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,ft,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,B.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),q(i.TEXTURE_CUBE_MAP,M,xe);for(let ce=0;ce<6;ce++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)Me(B.__webglFramebuffer[ce][me],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else Me(B.__webglFramebuffer[ce],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);y(M,xe)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let ce=b.texture;for(let me=0,we=ce.length;me<we;me++){let De=ce[me],te=n.get(De);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),q(i.TEXTURE_2D,De,xe),Me(B.__webglFramebuffer,b,De,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),y(De,xe)&&_(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?ce=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,J.__webglTexture),q(ce,M,xe),a&&M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)Me(B.__webglFramebuffer[me],b,M,i.COLOR_ATTACHMENT0,ce,me);else Me(B.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,ce,0);y(M,xe)&&_(ce),t.unbindTexture()}b.depthBuffer&&Ae(b)}function an(b){let M=p(b)||a,B=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let J=0,Z=B.length;J<Z;J++){let ee=B[J];if(y(ee,M)){let xe=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ce=n.get(ee).__webglTexture;t.bindTexture(xe,ce),_(xe),t.unbindTexture()}}}function Se(b){if(a&&b.samples>0&&U(b)===!1){let M=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],B=b.width,J=b.height,Z=i.COLOR_BUFFER_BIT,ee=[],xe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(b),me=b.isWebGLMultipleRenderTargets===!0;if(me)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let we=0;we<M.length;we++){ee.push(i.COLOR_ATTACHMENT0+we),b.depthBuffer&&ee.push(xe);let De=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(De===!1&&(b.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),me&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[we]),De===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xe])),me){let te=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,Z,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,ce.__webglColorRenderbuffer[we]);let De=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Fe(b){return Math.min(r.maxSamples,b.samples)}function U(b){let M=n.get(b);return a&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ue(b){let M=s.render.frame;u.get(b)!==M&&(u.set(b,M),b.update())}function se(b,M){let B=b.colorSpace,J=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Sa||B!==gt&&B!==nn&&(Ke.getTransfer(B)===ct?a===!1?e.has("EXT_sRGB")===!0&&J===Xt?(b.format=Sa,b.minFilter=Gt,b.generateMipmaps=!1):M=ts.sRGBToLinear(M):(J!==Xt||Z!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}this.allocateTextureUnit=P,this.resetTextureUnits=ne,this.setTexture2D=z,this.setTexture2DArray=Q,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=ot,this.setupRenderTarget=k,this.updateRenderTargetMipmap=an,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=U}function yy(i,e,t){let n=t.isWebGL2;function r(o,s=nn){let a,c=Ke.getTransfer(s);if(o===Bn)return i.UNSIGNED_BYTE;if(o===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(o===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(o===tg)return i.BYTE;if(o===ng)return i.SHORT;if(o===Yo)return i.UNSIGNED_SHORT;if(o===Cc)return i.INT;if(o===On)return i.UNSIGNED_INT;if(o===Mn)return i.FLOAT;if(o===$i)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(o===ig)return i.ALPHA;if(o===Xt)return i.RGBA;if(o===rg)return i.LUMINANCE;if(o===og)return i.LUMINANCE_ALPHA;if(o===gi)return i.DEPTH_COMPONENT;if(o===Fi)return i.DEPTH_STENCIL;if(o===Sa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(o===sg)return i.RED;if(o===Ic)return i.RED_INTEGER;if(o===ag)return i.RG;if(o===Dc)return i.RG_INTEGER;if(o===Uc)return i.RGBA_INTEGER;if(o===Nc||o===Fc||o===Bc||o===Oc)if(c===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(o===Nc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Bc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Oc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(o===Nc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Fc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Bc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Oc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===wd||o===Ad||o===Rd||o===Cd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(o===wd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===Ad)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Rd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===Cd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Hc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(o===Ld||o===Pd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(o===Ld)return c===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(o===Pd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===Id||o===Dd||o===Ud||o===Nd||o===Fd||o===Bd||o===Od||o===Hd||o===zd||o===kd||o===Gd||o===Vd||o===Wd||o===Xd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(o===Id)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===Dd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===Ud)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===Nd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===Fd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Bd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Od)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Hd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===zd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===kd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===Gd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===Vd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===Wd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===Xd)return c===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===zc||o===qd||o===Yd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(o===zc)return c===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===qd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Yd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===cg||o===jd||o===Kd||o===$d)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(o===zc)return a.COMPRESSED_RED_RGTC1_EXT;if(o===jd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Kd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===$d)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===$n?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[o]!==void 0?i[o]:null}return{convert:r}}var Rl=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var St=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}};var sS={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,o=null,s=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sS)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Cl=class extends Cn{constructor(e,t){super();let n=this,r=null,o=1,s=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,x=t.getContextAttributes(),p=null,m=null,y=[],_=[],v=new _e,C=null,w=new _t;w.layers.enable(1),w.viewport=new tt;let A=new _t;A.layers.enable(2),A.viewport=new tt;let L=[w,A],E=new Rl;E.layers.enable(1),E.layers.enable(2);let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=y[q];return ie===void 0&&(ie=new ws,y[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=y[q];return ie===void 0&&(ie=new ws,y[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=y[q];return ie===void 0&&(ie=new ws,y[q]=ie),ie.getHandSpace()};function O(q){let ie=_.indexOf(q.inputSource);if(ie===-1)return;let fe=y[ie];fe!==void 0&&(fe.update(q.inputSource,q.frame,l||s),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function ne(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",ne),r.removeEventListener("inputsourceschange",P);for(let q=0;q<y.length;q++){let ie=_[q];ie!==null&&(_[q]=null,y[q].disconnect(ie))}T=null,D=null,e.setRenderTarget(p),f=null,h=null,d=null,r=null,m=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",ne),r.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ie={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Xt,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ie=null,fe=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Fi:gi,fe=x.stencil?$n:On);let Me={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:o};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(Me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),m=new Ln(h.textureWidth,h.textureHeight,{format:Xt,type:Bn,depthTexture:new bs(h.textureWidth,h.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Oe=e.properties.get(m);Oe.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function P(q){for(let ie=0;ie<q.removed.length;ie++){let fe=q.removed[ie],ve=_.indexOf(fe);ve>=0&&(_[ve]=null,y[ve].disconnect(fe))}for(let ie=0;ie<q.added.length;ie++){let fe=q.added[ie],ve=_.indexOf(fe);if(ve===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=_.length){_.push(fe),ve=Oe;break}else if(_[Oe]===null){_[Oe]=fe,ve=Oe;break}if(ve===-1)break}let Me=y[ve];Me&&Me.connect(fe)}}let H=new S,z=new S;function Q(q,ie,fe){H.setFromMatrixPosition(ie.matrixWorld),z.setFromMatrixPosition(fe.matrixWorld);let ve=H.distanceTo(z),Me=ie.projectionMatrix.elements,Oe=fe.projectionMatrix.elements,ke=Me[14]/(Me[10]-1),Ae=Me[14]/(Me[10]+1),ot=(Me[9]+1)/Me[5],k=(Me[9]-1)/Me[5],an=(Me[8]-1)/Me[0],Se=(Oe[8]+1)/Oe[0],Fe=ke*an,U=ke*Se,ue=ve/(-an+Se),se=ue*-an;ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(se),q.translateZ(ue),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let b=ke+ue,M=Ae+ue,B=Fe-se,J=U+(ve-se),Z=ot*Ae/M*b,ee=k*Ae/M*b;q.projectionMatrix.makePerspective(B,J,Z,ee,b,M),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function K(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;E.near=A.near=w.near=q.near,E.far=A.far=w.far=q.far,(T!==E.near||D!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),T=E.near,D=E.far);let ie=q.parent,fe=E.cameras;K(E,ie);for(let ve=0;ve<fe.length;ve++)K(fe[ve],ie);fe.length===2?Q(E,w,A):E.projectionMatrix.copy(w.projectionMatrix),Y(q,E,ie)};function Y(q,ie,fe){fe===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Qi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)};let re=null;function oe(q,ie){if(u=ie.getViewerPose(l||s),g=ie,u!==null){let fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let ve=!1;fe.length!==E.cameras.length&&(E.cameras.length=0,ve=!0);for(let Me=0;Me<fe.length;Me++){let Oe=fe[Me],ke=null;if(f!==null)ke=f.getViewport(Oe);else{let ot=d.getViewSubImage(h,Oe);ke=ot.viewport,Me===0&&(e.setRenderTargetTextures(m,ot.colorTexture,h.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(m))}let Ae=L[Me];Ae===void 0&&(Ae=new _t,Ae.layers.enable(Me),Ae.viewport=new tt,L[Me]=Ae),Ae.matrix.fromArray(Oe.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Oe.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(ke.x,ke.y,ke.width,ke.height),Me===0&&(E.matrix.copy(Ae.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ve===!0&&E.cameras.push(Ae)}}for(let fe=0;fe<y.length;fe++){let ve=_[fe],Me=y[fe];ve!==null&&Me!==void 0&&Me.update(ve,ie,l||s)}re&&re(q,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let pe=new vl;pe.setAnimationLoop(oe),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}};function Ey(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),d(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===At&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===At&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===At&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vy(i,e,t,n){let r={},o={},s=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=r[y.id];v===void 0&&(g(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",p));let C=_.program;n.updateUBOMapping(y,C);let w=e.render.frame;o[y.id]!==w&&(h(y),o[y.id]=w)}function u(y){let _=d();y.__bindingPointIndex=_;let v=i.createBuffer(),C=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=r[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=v.length;w<A;w++){let L=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,T=L.length;E<T;E++){let D=L[E];if(f(D,w,E,C)===!0){let O=D.__offset,ne=Array.isArray(D.value)?D.value:[D.value],P=0;for(let H=0;H<ne.length;H++){let z=ne[H],Q=x(z);typeof z=="number"||typeof z=="boolean"?(D.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+P,D.__data)):z.isMatrix3?(D.__data[0]=z.elements[0],D.__data[1]=z.elements[1],D.__data[2]=z.elements[2],D.__data[3]=0,D.__data[4]=z.elements[3],D.__data[5]=z.elements[4],D.__data[6]=z.elements[5],D.__data[7]=0,D.__data[8]=z.elements[6],D.__data[9]=z.elements[7],D.__data[10]=z.elements[8],D.__data[11]=0):(z.toArray(D.__data,P),P+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,C){let w=y.value,A=_+"_"+v;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{let L=C[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){let _=y.uniforms,v=0,C=16;for(let A=0,L=_.length;A<L;A++){let E=Array.isArray(_[A])?_[A]:[_[A]];for(let T=0,D=E.length;T<D;T++){let O=E[T],ne=Array.isArray(O.value)?O.value:[O.value];for(let P=0,H=ne.length;P<H;P++){let z=ne[P],Q=x(z),K=v%C;K!==0&&C-K<Q.boundary&&(v+=C-K),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=Q.storage}}}let w=v%C;return w>0&&(v+=C-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let v=s.indexOf(_.__bindingPointIndex);s.splice(v,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete o[_.id]}function m(){for(let y in r)i.deleteBuffer(r[y]);s=[],r={},o={}}return{bind:c,update:l,dispose:m}}var La=class{constructor(e={}){let{canvas:t=bg(),context:n=null,depth:r=!0,stencil:o=!0,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;n!==null?h=n.getContextAttributes().alpha:h=s;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=et,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;let _=this,v=!1,C=0,w=0,A=null,L=-1,E=null,T=new tt,D=new tt,O=null,ne=new $(0),P=0,H=t.width,z=t.height,Q=1,K=null,Y=null,re=new tt(0,0,H,z),oe=new tt(0,0,H,z),pe=!1,q=new Br,ie=!1,fe=!1,ve=null,Me=new Ee,Oe=new _e,ke=new S,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ot(){return A===null?Q:1}let k=n;function an(R,F){for(let V=0;V<R.length;V++){let W=R[V],G=t.getContext(W,F);if(G!==null)return G}return null}try{let R={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"160"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",de,!1),k===null){let F=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&F.shift(),k=an(F,R),k===null)throw an(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Se,Fe,U,ue,se,b,M,B,J,Z,ee,xe,ce,me,we,De,te,ft,Qe,He,Re,ye,je,dt;function It(){Se=new B_(k),Fe=new A_(k,Se,e),Se.init(Fe),ye=new yy(k,Se,Fe),U=new xy(k,Se,Fe),ue=new z_(k),se=new ay,b=new _y(k,Se,U,se,Fe,ye,ue),M=new C_(_),B=new F_(_),J=new Wg(k,Fe),je=new S_(k,Se,J,Fe),Z=new O_(k,J,ue,je),ee=new G_(k,Z,J,ue),Qe=new k_(k,Fe,b),De=new R_(se),xe=new sy(_,M,B,Se,Fe,je,De),ce=new Ey(_,se),me=new uy,we=new fy(Se,Fe),ft=new T_(_,M,B,U,ee,h,c),te=new gy(_,ee,Fe),dt=new vy(k,ue,Fe,U),He=new w_(k,Se,ue,Fe),Re=new H_(k,Se,ue,Fe),ue.programs=xe.programs,_.capabilities=Fe,_.extensions=Se,_.properties=se,_.renderLists=me,_.shadowMap=te,_.state=U,_.info=ue}It();let Ze=new Cl(_,k);this.xr=Ze,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(H,z,!1))},this.getSize=function(R){return R.set(H,z)},this.setSize=function(R,F,V=!0){if(Ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,z=F,t.width=Math.floor(R*Q),t.height=Math.floor(F*Q),V===!0&&(t.style.width=R+"px",t.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(H*Q,z*Q).floor()},this.setDrawingBufferSize=function(R,F,V){H=R,z=F,Q=V,t.width=Math.floor(R*V),t.height=Math.floor(F*V),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(re)},this.setViewport=function(R,F,V,W){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,F,V,W),U.viewport(T.copy(re).multiplyScalar(Q).floor())},this.getScissor=function(R){return R.copy(oe)},this.setScissor=function(R,F,V,W){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,F,V,W),U.scissor(D.copy(oe).multiplyScalar(Q).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){U.setScissorTest(pe=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor.apply(ft,arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha.apply(ft,arguments)},this.clear=function(R=!0,F=!0,V=!0){let W=0;if(R){let G=!1;if(A!==null){let ge=A.texture.format;G=ge===Uc||ge===Dc||ge===Ic}if(G){let ge=A.texture.type,be=ge===Bn||ge===On||ge===Yo||ge===$n||ge===Lc||ge===Pc,Ue=ft.getClearColor(),Be=ft.getClearAlpha(),$e=Ue.r,Ge=Ue.g,Xe=Ue.b;be?(f[0]=$e,f[1]=Ge,f[2]=Xe,f[3]=Be,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=$e,g[1]=Ge,g[2]=Xe,g[3]=Be,k.clearBufferiv(k.COLOR,0,g))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT),V&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",de,!1),me.dispose(),we.dispose(),se.dispose(),M.dispose(),B.dispose(),ee.dispose(),je.dispose(),dt.dispose(),xe.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",En),Ze.removeEventListener("sessionend",bt),ve&&(ve.dispose(),ve=null),vn.stop()};function le(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=ue.autoReset,F=te.enabled,V=te.autoUpdate,W=te.needsUpdate,G=te.type;It(),ue.autoReset=R,te.enabled=F,te.autoUpdate=V,te.needsUpdate=W,te.type=G}function de(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let F=R.target;F.removeEventListener("dispose",he),Ne(F)}function Ne(R){Pe(R),se.remove(R)}function Pe(R){let F=se.get(R).programs;F!==void 0&&(F.forEach(function(V){xe.releaseProgram(V)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,V,W,G,ge){F===null&&(F=Ae);let be=G.isMesh&&G.matrixWorld.determinant()<0,Ue=WM(R,F,V,W,G);U.setMaterial(W,be);let Be=V.index,$e=1;if(W.wireframe===!0){if(Be=Z.getWireframeAttribute(V),Be===void 0)return;$e=2}let Ge=V.drawRange,Xe=V.attributes.position,Nt=Ge.start*$e,Fn=(Ge.start+Ge.count)*$e;ge!==null&&(Nt=Math.max(Nt,ge.start*$e),Fn=Math.min(Fn,(ge.start+ge.count)*$e)),Be!==null?(Nt=Math.max(Nt,0),Fn=Math.min(Fn,Be.count)):Xe!=null&&(Nt=Math.max(Nt,0),Fn=Math.min(Fn,Xe.count));let en=Fn-Nt;if(en<0||en===1/0)return;je.setup(G,W,Ue,V,Be);let ji,Lt=He;if(Be!==null&&(ji=J.get(Be),Lt=Re,Lt.setIndex(ji)),G.isMesh)W.wireframe===!0?(U.setLineWidth(W.wireframeLinewidth*ot()),Lt.setMode(k.LINES)):Lt.setMode(k.TRIANGLES);else if(G.isLine){let Je=W.linewidth;Je===void 0&&(Je=1),U.setLineWidth(Je*ot()),G.isLineSegments?Lt.setMode(k.LINES):G.isLineLoop?Lt.setMode(k.LINE_LOOP):Lt.setMode(k.LINE_STRIP)}else G.isPoints?Lt.setMode(k.POINTS):G.isSprite&&Lt.setMode(k.TRIANGLES);if(G.isBatchedMesh)Lt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Lt.renderInstances(Nt,en,G.count);else if(V.isInstancedBufferGeometry){let Je=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,md=Math.min(V.instanceCount,Je);Lt.renderInstances(Nt,en,md)}else Lt.render(Nt,en)};function vt(R,F,V){R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=At,R.needsUpdate=!0,Mc(R,F,V),R.side=tn,R.needsUpdate=!0,Mc(R,F,V),R.side=Ft):Mc(R,F,V)}this.compile=function(R,F,V=null){V===null&&(V=R),p=we.get(V),p.init(),y.push(p),V.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==V&&R.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights(_._useLegacyLights);let W=new Set;return R.traverse(function(G){let ge=G.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let Ue=ge[be];vt(Ue,V,G),W.add(Ue)}else vt(ge,V,G),W.add(ge)}),y.pop(),p=null,W},this.compileAsync=function(R,F,V=null){let W=this.compile(R,F,V);return new Promise(G=>{function ge(){if(W.forEach(function(be){se.get(be).currentProgram.isReady()&&W.delete(be)}),W.size===0){G(R);return}setTimeout(ge,10)}Se.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Mt=null;function Qt(R){Mt&&Mt(R)}function En(){vn.stop()}function bt(){vn.start()}let vn=new vl;vn.setAnimationLoop(Qt),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(R){Mt=R,Ze.setAnimationLoop(R),R===null?vn.stop():vn.start()},Ze.addEventListener("sessionstart",En),Ze.addEventListener("sessionend",bt),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera(F),F=Ze.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,F,A),p=we.get(R,y.length),p.init(),y.push(p),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Me),fe=this.localClippingEnabled,ie=De.init(this.clippingPlanes,fe),x=me.get(R,m.length),x.init(),m.push(x),Di(R,F,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(K,Y),this.info.render.frame++,ie===!0&&De.beginShadows();let V=p.state.shadowsArray;if(te.render(V,R,F),ie===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset(),ft.render(x,R),p.setupLights(_._useLegacyLights),F.isArrayCamera){let W=F.cameras;for(let G=0,ge=W.length;G<ge;G++){let be=W[G];_m(x,R,be,be.viewport)}}else _m(x,R,F);A!==null&&(b.updateMultisampleRenderTarget(A),b.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,F),je.resetDefaultState(),L=-1,E=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Di(R,F,V,W){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){W&&ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);let be=ee.update(R),Ue=R.material;Ue.visible&&x.push(R,be,Ue,V,ke.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){let be=ee.update(R),Ue=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ke.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ke.copy(be.boundingSphere.center)),ke.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray(Ue)){let Be=be.groups;for(let $e=0,Ge=Be.length;$e<Ge;$e++){let Xe=Be[$e],Nt=Ue[Xe.materialIndex];Nt&&Nt.visible&&x.push(R,be,Nt,V,ke.z,Xe)}}else Ue.visible&&x.push(R,be,Ue,V,ke.z,null)}}let ge=R.children;for(let be=0,Ue=ge.length;be<Ue;be++)Di(ge[be],F,V,W)}function _m(R,F,V,W){let G=R.opaque,ge=R.transmissive,be=R.transparent;p.setupLightsView(V),ie===!0&&De.setGlobalState(_.clippingPlanes,V),ge.length>0&&VM(G,ge,F,V),W&&U.viewport(T.copy(W)),G.length>0&&vc(G,F,V),ge.length>0&&vc(ge,F,V),be.length>0&&vc(be,F,V),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function VM(R,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let ge=Fe.isWebGL2;ve===null&&(ve=new Ln(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?$i:Bn,minFilter:Kn,samples:ge?4:0})),_.getDrawingBufferSize(Oe),ge?ve.setSize(Oe.x,Oe.y):ve.setSize(Qo(Oe.x),Qo(Oe.y));let be=_.getRenderTarget();_.setRenderTarget(ve),_.getClearColor(ne),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let Ue=_.toneMapping;_.toneMapping=jn,vc(R,V,W),b.updateMultisampleRenderTarget(ve),b.updateRenderTargetMipmap(ve);let Be=!1;for(let $e=0,Ge=F.length;$e<Ge;$e++){let Xe=F[$e],Nt=Xe.object,Fn=Xe.geometry,en=Xe.material,ji=Xe.group;if(en.side===Ft&&Nt.layers.test(W.layers)){let Lt=en.side;en.side=At,en.needsUpdate=!0,ym(Nt,V,W,Fn,en,ji),en.side=Lt,en.needsUpdate=!0,Be=!0}}Be===!0&&(b.updateMultisampleRenderTarget(ve),b.updateRenderTargetMipmap(ve)),_.setRenderTarget(be),_.setClearColor(ne,P),_.toneMapping=Ue}function vc(R,F,V){let W=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ge=R.length;G<ge;G++){let be=R[G],Ue=be.object,Be=be.geometry,$e=W===null?be.material:W,Ge=be.group;Ue.layers.test(V.layers)&&ym(Ue,F,V,Be,$e,Ge)}}function ym(R,F,V,W,G,ge){R.onBeforeRender(_,F,V,W,G,ge),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,F,V,W,R,ge),G.transparent===!0&&G.side===Ft&&G.forceSinglePass===!1?(G.side=At,G.needsUpdate=!0,_.renderBufferDirect(V,F,W,G,R,ge),G.side=tn,G.needsUpdate=!0,_.renderBufferDirect(V,F,W,G,R,ge),G.side=Ft):_.renderBufferDirect(V,F,W,G,R,ge),R.onAfterRender(_,F,V,W,G,ge)}function Mc(R,F,V){F.isScene!==!0&&(F=Ae);let W=se.get(R),G=p.state.lights,ge=p.state.shadowsArray,be=G.state.version,Ue=xe.getParameters(R,G.state,ge,F,V),Be=xe.getProgramCacheKey(Ue),$e=W.programs;W.environment=R.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(R.isMeshStandardMaterial?B:M).get(R.envMap||W.environment),$e===void 0&&(R.addEventListener("dispose",he),$e=new Map,W.programs=$e);let Ge=$e.get(Be);if(Ge!==void 0){if(W.currentProgram===Ge&&W.lightsStateVersion===be)return vm(R,Ue),Ge}else Ue.uniforms=xe.getUniforms(R),R.onBuild(V,Ue,_),R.onBeforeCompile(Ue,_),Ge=xe.acquireProgram(Ue,Be),$e.set(Be,Ge),W.uniforms=Ue.uniforms;let Xe=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=De.uniform),vm(R,Ue),W.needsLights=qM(R),W.lightsStateVersion=be,W.needsLights&&(Xe.ambientLightColor.value=G.state.ambient,Xe.lightProbe.value=G.state.probe,Xe.directionalLights.value=G.state.directional,Xe.directionalLightShadows.value=G.state.directionalShadow,Xe.spotLights.value=G.state.spot,Xe.spotLightShadows.value=G.state.spotShadow,Xe.rectAreaLights.value=G.state.rectArea,Xe.ltc_1.value=G.state.rectAreaLTC1,Xe.ltc_2.value=G.state.rectAreaLTC2,Xe.pointLights.value=G.state.point,Xe.pointLightShadows.value=G.state.pointShadow,Xe.hemisphereLights.value=G.state.hemi,Xe.directionalShadowMap.value=G.state.directionalShadowMap,Xe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xe.spotShadowMap.value=G.state.spotShadowMap,Xe.spotLightMatrix.value=G.state.spotLightMatrix,Xe.spotLightMap.value=G.state.spotLightMap,Xe.pointShadowMap.value=G.state.pointShadowMap,Xe.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=Ge,W.uniformsList=null,Ge}function Em(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function vm(R,F){let V=se.get(R);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function WM(R,F,V,W,G){F.isScene!==!0&&(F=Ae),b.resetTextureUnits();let ge=F.fog,be=W.isMeshStandardMaterial?F.environment:null,Ue=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gt,Be=(W.isMeshStandardMaterial?B:M).get(W.envMap||be),$e=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Xe=!!V.morphAttributes.position,Nt=!!V.morphAttributes.normal,Fn=!!V.morphAttributes.color,en=jn;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(en=_.toneMapping);let ji=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Lt=ji!==void 0?ji.length:0,Je=se.get(W),md=p.state.lights;if(ie===!0&&(fe===!0||R!==E)){let qn=R===E&&W.id===L;De.setState(W,R,qn)}let Dt=!1;W.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==md.state.version||Je.outputColorSpace!==Ue||G.isBatchedMesh&&Je.batching===!1||!G.isBatchedMesh&&Je.batching===!0||G.isInstancedMesh&&Je.instancing===!1||!G.isInstancedMesh&&Je.instancing===!0||G.isSkinnedMesh&&Je.skinning===!1||!G.isSkinnedMesh&&Je.skinning===!0||G.isInstancedMesh&&Je.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Je.instancingColor===!1&&G.instanceColor!==null||Je.envMap!==Be||W.fog===!0&&Je.fog!==ge||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==De.numPlanes||Je.numIntersection!==De.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==Ge||Je.morphTargets!==Xe||Je.morphNormals!==Nt||Je.morphColors!==Fn||Je.toneMapping!==en||Fe.isWebGL2===!0&&Je.morphTargetsCount!==Lt)&&(Dt=!0):(Dt=!0,Je.__version=W.version);let lo=Je.currentProgram;Dt===!0&&(lo=Mc(W,F,G));let Mm=!1,ga=!1,gd=!1,ln=lo.getUniforms(),uo=Je.uniforms;if(U.useProgram(lo.program)&&(Mm=!0,ga=!0,gd=!0),W.id!==L&&(L=W.id,ga=!0),Mm||E!==R){ln.setValue(k,"projectionMatrix",R.projectionMatrix),ln.setValue(k,"viewMatrix",R.matrixWorldInverse);let qn=ln.map.cameraPosition;qn!==void 0&&qn.setValue(k,ke.setFromMatrixPosition(R.matrixWorld)),Fe.logarithmicDepthBuffer&&ln.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ln.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,ga=!0,gd=!0)}if(G.isSkinnedMesh){ln.setOptional(k,G,"bindMatrix"),ln.setOptional(k,G,"bindMatrixInverse");let qn=G.skeleton;qn&&(Fe.floatVertexTextures?(qn.boneTexture===null&&qn.computeBoneTexture(),ln.setValue(k,"boneTexture",qn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(ln.setOptional(k,G,"batchingTexture"),ln.setValue(k,"batchingTexture",G._matricesTexture,b));let xd=V.morphAttributes;if((xd.position!==void 0||xd.normal!==void 0||xd.color!==void 0&&Fe.isWebGL2===!0)&&Qe.update(G,V,lo),(ga||Je.receiveShadow!==G.receiveShadow)&&(Je.receiveShadow=G.receiveShadow,ln.setValue(k,"receiveShadow",G.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(uo.envMap.value=Be,uo.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ga&&(ln.setValue(k,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&XM(uo,gd),ge&&W.fog===!0&&ce.refreshFogUniforms(uo,ge),ce.refreshMaterialUniforms(uo,W,Q,z,ve),zr.upload(k,Em(Je),uo,b)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(zr.upload(k,Em(Je),uo,b),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ln.setValue(k,"center",G.center),ln.setValue(k,"modelViewMatrix",G.modelViewMatrix),ln.setValue(k,"normalMatrix",G.normalMatrix),ln.setValue(k,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let qn=W.uniformsGroups;for(let _d=0,YM=qn.length;_d<YM;_d++)if(Fe.isWebGL2){let bm=qn[_d];dt.update(bm,lo),dt.bind(bm,lo)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return lo}function XM(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function qM(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,F,V){se.get(R.texture).__webglTexture=F,se.get(R.depthTexture).__webglTexture=V;let W=se.get(R);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,F){let V=se.get(R);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,V=0){A=R,C=F,w=V;let W=!0,G=null,ge=!1,be=!1;if(R){let Be=se.get(R);Be.__useDefaultFramebuffer!==void 0?(U.bindFramebuffer(k.FRAMEBUFFER,null),W=!1):Be.__webglFramebuffer===void 0?b.setupRenderTarget(R):Be.__hasExternalTextures&&b.rebindTextures(R,se.get(R.texture).__webglTexture,se.get(R.depthTexture).__webglTexture);let $e=R.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(be=!0);let Ge=se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[F])?G=Ge[F][V]:G=Ge[F],ge=!0):Fe.isWebGL2&&R.samples>0&&b.useMultisampledRTT(R)===!1?G=se.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[V]:G=Ge,T.copy(R.viewport),D.copy(R.scissor),O=R.scissorTest}else T.copy(re).multiplyScalar(Q).floor(),D.copy(oe).multiplyScalar(Q).floor(),O=pe;if(U.bindFramebuffer(k.FRAMEBUFFER,G)&&Fe.drawBuffers&&W&&U.drawBuffers(R,G),U.viewport(T),U.scissor(D),U.setScissorTest(O),ge){let Be=se.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Be.__webglTexture,V)}else if(be){let Be=se.get(R.texture),$e=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.__webglTexture,V||0,$e)}L=-1},this.readRenderTargetPixels=function(R,F,V,W,G,ge,be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Ue=Ue[be]),Ue){U.bindFramebuffer(k.FRAMEBUFFER,Ue);try{let Be=R.texture,$e=Be.format,Ge=Be.type;if($e!==Xt&&ye.convert($e)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xe=Ge===$i&&(Se.has("EXT_color_buffer_half_float")||Fe.isWebGL2&&Se.has("EXT_color_buffer_float"));if(Ge!==Bn&&ye.convert(Ge)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ge===Mn&&(Fe.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!Xe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-W&&V>=0&&V<=R.height-G&&k.readPixels(F,V,W,G,ye.convert($e),ye.convert(Ge),ge)}finally{let Be=A!==null?se.get(A).__webglFramebuffer:null;U.bindFramebuffer(k.FRAMEBUFFER,Be)}}},this.copyFramebufferToTexture=function(R,F,V=0){let W=Math.pow(2,-V),G=Math.floor(F.image.width*W),ge=Math.floor(F.image.height*W);b.setTexture2D(F,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,R.x,R.y,G,ge),U.unbindTexture()},this.copyTextureToTexture=function(R,F,V,W=0){let G=F.image.width,ge=F.image.height,be=ye.convert(V.format),Ue=ye.convert(V.type);b.setTexture2D(V,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,W,R.x,R.y,G,ge,be,Ue,F.image.data):F.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,W,R.x,R.y,F.mipmaps[0].width,F.mipmaps[0].height,be,F.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,W,R.x,R.y,be,Ue,F.image),W===0&&V.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),U.unbindTexture()},this.copyTextureToTexture3D=function(R,F,V,W,G=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ge=R.max.x-R.min.x+1,be=R.max.y-R.min.y+1,Ue=R.max.z-R.min.z+1,Be=ye.convert(W.format),$e=ye.convert(W.type),Ge;if(W.isData3DTexture)b.setTexture3D(W,0),Ge=k.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)b.setTexture2DArray(W,0),Ge=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let Xe=k.getParameter(k.UNPACK_ROW_LENGTH),Nt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Fn=k.getParameter(k.UNPACK_SKIP_PIXELS),en=k.getParameter(k.UNPACK_SKIP_ROWS),ji=k.getParameter(k.UNPACK_SKIP_IMAGES),Lt=V.isCompressedTexture?V.mipmaps[G]:V.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,R.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,R.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,R.min.z),V.isDataTexture||V.isData3DTexture?k.texSubImage3D(Ge,G,F.x,F.y,F.z,ge,be,Ue,Be,$e,Lt.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Ge,G,F.x,F.y,F.z,ge,be,Ue,Be,Lt.data)):k.texSubImage3D(Ge,G,F.x,F.y,F.z,ge,be,Ue,Be,$e,Lt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Xe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fn),k.pixelStorei(k.UNPACK_SKIP_ROWS,en),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ji),G===0&&W.generateMipmaps&&k.generateMipmap(Ge),U.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?b.setTextureCube(R,0):R.isData3DTexture?b.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?b.setTexture2DArray(R,0):b.setTexture2D(R,0),U.unbindTexture()},this.resetState=function(){C=0,w=0,A=null,U.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jo?"display-p3":"srgb",t.unpackColorSpace=Ke.workingColorSpace===fo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===et?xi:Vc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xi?et:gt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}};var Pa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mo=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var As=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ta,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=qt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};var bn=new S,Rs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),r=lt(r,this.array),o=lt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new Ce(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var My=new S,by=new tt,Ty=new tt,aS=new S,Sy=new Ee,Ll=new S,Ph=new Tt,wy=new Ee,Ih=new Jn,Ia=class extends Le{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Td,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ut),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ll),this.boundingBox.expandByPoint(Ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ll),this.boundingSphere.expandByPoint(Ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ph.copy(this.boundingSphere),Ph.applyMatrix4(r),e.ray.intersectsSphere(Ph)!==!1&&(wy.copy(r).invert(),Ih.copy(e.ray).applyMatrix4(wy),!(this.boundingBox!==null&&Ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===eg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;by.fromBufferAttribute(r.attributes.skinIndex,e),Ty.fromBufferAttribute(r.attributes.skinWeight,e),My.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let s=Ty.getComponent(o);if(s!==0){let a=by.getComponent(o);Sy.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(aS.copy(My).applyMatrix4(Sy),s)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}};var bo=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}};var Pl=class extends xt{constructor(e=null,t=1,n=1,r,o,s,a,c,l=Rt,u=Rt,d,h){super(null,s,a,c,l,u,r,o,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ay=new Ee,cS=new Ee,Da=class i{constructor(e=[],t=[]){this.uuid=qt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let o=0,s=e.length;o<s;o++){let a=e[o]?e[o].matrixWorld:cS;Ay.multiplyMatrices(a,t[o]),Ay.toArray(n,o*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pl(t,e,e,Xt,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let o=e.bones[n],s=t[o];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),s=new bo),this.bones.push(s),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,o=t.length;r<o;r++){let s=t[r];e.bones.push(s.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}};var cr=class extends Ce{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Cs=new Ee,Ry=new Ee,Il=[],Cy=new ut,lS=new Ee,Ua=new Le,Na=new Tt,To=class extends Le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,lS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ut),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Cy.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Cy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Na.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),e.ray.intersectsSphere(Na)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Cs),Ry.multiplyMatrices(n,Cs),Ua.matrixWorld=Ry,Ua.raycast(e,Il);for(let s=0,a=Il.length;s<a;s++){let c=Il[s];c.instanceId=o,c.object=this,t.push(c)}Il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Mi=class extends Bt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var Ly=new S,Py=new S,Iy=new Ee,Dh=new Jn,Dl=new Tt,lr=class extends ze{constructor(e=new Ve,t=new Mi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,o=t.count;r<o;r++)Ly.fromBufferAttribute(t,r-1),Py.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ly.distanceTo(Py);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(r),Dl.radius+=o,e.ray.intersectsSphere(Dl)===!1)return;Iy.copy(r).invert(),Dh.copy(e.ray).applyMatrix4(Iy);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new S,u=new S,d=new S,h=new S,f=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,s.start),y=Math.min(g.count,s.start+s.count);for(let _=m,v=y-1;_<v;_+=f){let C=g.getX(_),w=g.getX(_+1);if(l.fromBufferAttribute(p,C),u.fromBufferAttribute(p,w),Dh.distanceSqToSegment(l,u,h,d)>c)continue;h.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(h);L<e.near||L>e.far||t.push({distance:L,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,s.start),y=Math.min(p.count,s.start+s.count);for(let _=m,v=y-1;_<v;_+=f){if(l.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),Dh.distanceSqToSegment(l,u,h,d)>c)continue;h.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(h);w<e.near||w>e.far||t.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};var Dy=new S,Uy=new S,ur=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,o=t.count;r<o;r+=2)Dy.fromBufferAttribute(t,r),Uy.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Dy.distanceTo(Uy);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fa=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var dr=class extends Bt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var Ny=new Ee,Uh=new Jn,Ul=new Tt,Nl=new S,Bi=class extends ze{constructor(e=new Ve,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=o,e.ray.intersectsSphere(Ul)===!1)return;Ny.copy(r).invert(),Uh.copy(e.ray).applyMatrix4(Ny);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,s.start),f=Math.min(l.count,s.start+s.count);for(let g=h,x=f;g<x;g++){let p=l.getX(g);Nl.fromBufferAttribute(d,p),Fy(Nl,p,c,r,e,t,this)}}else{let h=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let g=h,x=f;g<x;g++)Nl.fromBufferAttribute(d,g),Fy(Nl,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function Fy(i,e,t,n,r,o,s){let a=Uh.distanceSqToPoint(i);if(a<t){let c=new S;Uh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:s})}}var So=class extends xt{constructor(e,t,n,r,o,s,a,c,l){super(e,t,n,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ba=class i extends Ve{constructor(e=1,t=1,n=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),o=Math.floor(o);let u=[],d=[],h=[],f=[],g=0,x=[],p=n/2,m=0;y(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function y(){let v=new S,C=new S,w=0,A=(t-e)/n;for(let L=0;L<=o;L++){let E=[],T=L/o,D=T*(t-e)+e;for(let O=0;O<=r;O++){let ne=O/r,P=ne*c+a,H=Math.sin(P),z=Math.cos(P);C.x=D*H,C.y=-T*n+p,C.z=D*z,d.push(C.x,C.y,C.z),v.set(H,A,z).normalize(),h.push(v.x,v.y,v.z),f.push(ne,1-T),E.push(g++)}x.push(E)}for(let L=0;L<r;L++)for(let E=0;E<o;E++){let T=x[E][L],D=x[E+1][L],O=x[E+1][L+1],ne=x[E][L+1];u.push(T,D,ne),u.push(D,O,ne),w+=6}l.addGroup(m,w,0),m+=w}function _(v){let C=g,w=new _e,A=new S,L=0,E=v===!0?e:t,T=v===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,p*T,0),h.push(0,T,0),f.push(.5,.5),g++;let D=g;for(let O=0;O<=r;O++){let P=O/r*c+a,H=Math.cos(P),z=Math.sin(P);A.x=E*z,A.y=p*T,A.z=E*H,d.push(A.x,A.y,A.z),h.push(0,T,0),w.x=H*.5+.5,w.y=z*.5*T+.5,f.push(w.x,w.y),g++}for(let O=0;O<r;O++){let ne=C+O,P=D+O;v===!0?u.push(P,P+1,ne):u.push(P+1,P,ne),L+=3}l.addGroup(m,L,v===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fl=class i extends Ve{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let o=[],s=[];a(r),l(n),u(),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(o.slice(),3)),this.setAttribute("uv",new qe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new S,v=new S,C=new S;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],v),f(t[w+2],C),c(_,v,C,y)}function c(y,_,v,C){let w=C+1,A=[];for(let L=0;L<=w;L++){A[L]=[];let E=y.clone().lerp(v,L/w),T=_.clone().lerp(v,L/w),D=w-L;for(let O=0;O<=D;O++)O===0&&L===w?A[L][O]=E:A[L][O]=E.clone().lerp(T,O/D)}for(let L=0;L<w;L++)for(let E=0;E<2*(w-L)-1;E++){let T=Math.floor(E/2);E%2===0?(h(A[L][T+1]),h(A[L+1][T]),h(A[L][T])):(h(A[L][T+1]),h(A[L+1][T+1]),h(A[L+1][T]))}}function l(y){let _=new S;for(let v=0;v<o.length;v+=3)_.x=o[v+0],_.y=o[v+1],_.z=o[v+2],_.normalize().multiplyScalar(y),o[v+0]=_.x,o[v+1]=_.y,o[v+2]=_.z}function u(){let y=new S;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];let v=p(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;s.push(v,1-C)}g(),d()}function d(){for(let y=0;y<s.length;y+=6){let _=s[y+0],v=s[y+2],C=s[y+4],w=Math.max(_,v,C),A=Math.min(_,v,C);w>.9&&A<.1&&(_<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),C<.2&&(s[y+4]+=1))}}function h(y){o.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new S,_=new S,v=new S,C=new S,w=new _e,A=new _e,L=new _e;for(let E=0,T=0;E<o.length;E+=9,T+=6){y.set(o[E+0],o[E+1],o[E+2]),_.set(o[E+3],o[E+4],o[E+5]),v.set(o[E+6],o[E+7],o[E+8]),w.set(s[T+0],s[T+1]),A.set(s[T+2],s[T+3]),L.set(s[T+4],s[T+5]),C.copy(y).add(_).add(v).divideScalar(3);let D=p(C);x(w,T+0,y,D),x(A,T+2,_,D),x(L,T+4,v,D)}}function x(y,_,v,C){C<0&&y.x===1&&(s[_]=y.x-1),v.x===0&&v.z===0&&(s[_]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Bl=new S,Ol=new S,Nh=new S,Hl=new or,Ls=class extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),o=Math.cos(wr*t),s=e.getIndex(),a=e.getAttribute("position"),c=s?s.count:a.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let g=0;g<c;g+=3){s?(l[0]=s.getX(g),l[1]=s.getX(g+1),l[2]=s.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:p,c:m}=Hl;if(x.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Hl.getNormal(Nh),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=d[y],C=d[_],w=Hl[u[y]],A=Hl[u[_]],L=`${v}_${C}`,E=`${C}_${v}`;E in h&&h[E]?(Nh.dot(h[E].normal)<=o&&(f.push(w.x,w.y,w.z),f.push(A.x,A.y,A.z)),h[E]=null):L in h||(h[L]={index0:l[y],index1:l[_],normal:Nh.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:p}=h[g];Bl.fromBufferAttribute(a,x),Ol.fromBufferAttribute(a,p),f.push(Bl.x,Bl.y,Bl.z),f.push(Ol.x,Ol.y,Ol.z)}this.setAttribute("position",new qe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Oa=class i extends Fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zl=class i extends Ve{constructor(e=.5,t=1,n=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:o,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/r,f=new S,g=new _e;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let m=o+p/n*s;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<r;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,_=y,v=y+n+1,C=y+n+2,w=y+1;a.push(_,v,w),a.push(v,C,w)}}this.setIndex(a),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ha=class i extends Ve{constructor(e=1,t=32,n=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(s+a,Math.PI),l=0,u=[],d=new S,h=new S,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&s===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let w=C/t;d.x=-e*Math.cos(r+w*o)*Math.sin(s+_*a),d.y=e*Math.cos(s+_*a),d.z=e*Math.sin(r+w*o)*Math.sin(s+_*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(w+v,1-_),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=u[m][y+1],v=u[m][y],C=u[m+1][y],w=u[m+1][y+1];(m!==0||s>0)&&f.push(_,v,w),(m!==n-1||c<Math.PI)&&f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kl=class i extends Ve{constructor(e=1,t=.4,n=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:o},n=Math.floor(n),r=Math.floor(r);let s=[],a=[],c=[],l=[],u=new S,d=new S,h=new S;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let x=g/r*o,p=f/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,p=(r+1)*(f-1)+g-1,m=(r+1)*(f-1)+g,y=(r+1)*f+g;s.push(x,p,y),s.push(p,m,y)}this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var sn=class extends Bt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var kn=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function za(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function By(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Oy(i){function e(r,o){return i[r]-i[o]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Fh(i,e,t){let n=i.length,r=new i.constructor(n);for(let o=0,s=0;s!==n;++o){let a=t[o]*e;for(let c=0;c!==e;++c)r[s++]=i[a+c]}return r}function Bh(i,e,t,n){let r=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[r++];if(o===void 0)return;let s=o[n];if(s!==void 0)if(Array.isArray(s))do s=o[n],s!==void 0&&(e.push(o.time),t.push.apply(t,s)),o=i[r++];while(o!==void 0);else if(s.toArray!==void 0)do s=o[n],s!==void 0&&(e.push(o.time),s.toArray(t,t.length)),o=i[r++];while(o!==void 0);else do s=o[n],s!==void 0&&(e.push(o.time),t.push(s)),o=i[r++];while(o!==void 0)}var Gn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],o=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=o,o=t[--n-1],e>=o)break e}s=n,n=0;break t}break n}for(;n<s;){let a=n+s>>>1;e<t[a]?s=a:n=a+1}if(r=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r;for(let s=0;s!==r;++s)t[s]=n[o+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}};var Gl=class extends Gn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zd,endingEnd:Zd}}intervalChanged_(e,t,n){let r=this.parameterPositions,o=e-2,s=e+1,a=r[o],c=r[s];if(a===void 0)switch(this.getSettings_().endingStart){case Jd:o=e,a=2*t-n;break;case Qd:o=r.length-2,a=t+r[o]-r[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jd:s=e,c=2*n-t;break;case Qd:s=1,c=n+r[1]-r[0];break;default:s=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*u,this._offsetNext=s*u}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,y=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-f)*p+(1.5+f)*x+.5*g,v=f*p-f*x;for(let C=0;C!==a;++C)o[C]=m*s[u+C]+y*s[l+C]+_*s[c+C]+v*s[d+C];return o}};var Vl=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)o[h]=s[l+h]*d+s[c+h]*u;return o}};var Wl=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}};var Kt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zi:t=this.InterpolantFactoryMethodDiscrete;break;case Ji:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return Ji;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,o=0,s=r-1;for(;o!==r&&n[o]<e;)++o;for(;s!==-1&&n[s]>t;)--s;if(++s,o!==0||s!==r){o>=s&&(s=Math.max(s,1),o=s-1);let a=this.getValueSize();this.times=n.slice(o,s),this.values=this.values.slice(o*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,s),e=!1;break}s=c}if(r!==void 0&&By(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===kc,o=e.length-1,s=1;for(let a=1;a<o;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==s){e[s]=e[a];let d=a*n,h=s*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++s}}if(o>0){e[s]=e[o];for(let a=o*n,c=s*n,l=0;l!==n;++l)t[c+l]=t[a+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Kt.prototype.TimeBufferType=Float32Array;Kt.prototype.ValueBufferType=Float32Array;Kt.prototype.DefaultInterpolation=Ji;var hr=class extends Kt{};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Zi;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Kt{};ka.prototype.ValueTypeName="color";var bi=class extends Kt{};bi.prototype.ValueTypeName="number";var Xl=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)rn.slerpFlat(o,0,s,l-a,s,l,c);return o}};var ni=class extends Kt{InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.DefaultInterpolation=Ji;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Kt{};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Zi;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Kt{};Ti.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t=-1,n,r=lg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=qt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let s=0,a=n.length;s!==a;++s)t.push(dS(n[s]).scale(r));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,s=n.length;o!==s;++o)t.push(Kt.toJSON(n[o]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let o=t.length,s=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);let u=Oy(c);c=Fh(c,1,u),l=Fh(l,1,u),!r&&c[0]===0&&(c.push(o),l.push(l[0])),s.push(new bi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(o);if(u&&u.length>1){let d=u[1],h=r[d];h||(r[d]=h=[]),h.push(l)}}let s=[];for(let a in r)s.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,h,f,g,x){if(f.length!==0){let p=[],m=[];Bh(f,p,m,g),p.length!==0&&x.push(new d(h,p,m))}},r=[],o=e.name||"default",s=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let p=[],m=[];for(let y=0;y!==h[g].morphTargets.length;++y){let _=h[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}r.push(new bi(".morphTargetInfluence["+x+"]",p,m))}c=f.length*s}else{let f=".bones["+t[d].name+"]";n(Ti,f+".position",h,"pos",r),n(ni,f+".quaternion",h,"rot",r),n(Ti,f+".scale",h,"scl",r)}}return r.length===0?null:new this(o,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function uS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bi;case"vector":case"vector2":case"vector3":case"vector4":return Ti;case"color":return ka;case"quaternion":return ni;case"bool":case"boolean":return hr;case"string":return fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=uS(i.type);if(i.times===void 0){let t=[],n=[];Bh(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};var Ps=class{constructor(e,t,n){let r=this,o=!1,s=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,o===!1&&r.onStart!==void 0&&r.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,a),s===a&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Oh=new Ps;var pn=class{constructor(e){this.manager=e!==void 0?e:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,o){n.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pn.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr={},Hh=class extends Error{constructor(e,t){super(e),this.response=t}},mr=class extends pn{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=Si.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(pr[e]!==void 0){pr[e].push({onLoad:t,onProgress:n,onError:r});return}pr[e]=[],pr[e].push({onLoad:t,onProgress:n,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=pr[e],d=l.body.getReader(),h=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=h?parseInt(h):0,g=f!==0,x=0,p=new ReadableStream({start(m){y();function y(){d.read().then(({done:_,value:v})=>{if(_)m.close();else{x+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,A=u.length;w<A;w++){let L=u[w];L.onProgress&&L.onProgress(C)}m.enqueue(v),y()}})}}});return new Response(p)}else throw new Hh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Si.add(e,l);let u=pr[e];delete pr[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=pr[e];if(u===void 0)throw this.manager.itemError(e),l;delete pr[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ql=class extends pn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=Si.get(e);if(s!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0),s;let a=Ar("img");function c(){u(),Si.add(e,this),t&&t(this),o.manager.itemEnd(e)}function l(d){u(),r&&r(d),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var Va=class extends pn{constructor(e){super(e)}load(e,t,n,r){let o=new xt,s=new ql(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,r),o}};var Oi=class extends ze{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var zh=new Ee,zy=new S,ky=new S,kr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zy.setFromMatrixPosition(e.matrixWorld),t.position.copy(zy),ky.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ky),t.updateMatrixWorld(),zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yl=class extends kr{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Qi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||r!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=r,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}};var gr=class extends Oi{constructor(e,t,n=0,r=Math.PI/3,o=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=n,this.angle=r,this.penumbra=o,this.decay=s,this.map=null,this.shadow=new Yl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gy=new Ee,Wa=new S,kh=new S,jl=class extends kr{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wa),kh.copy(n.position),kh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(kh),n.updateMatrixWorld(),r.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Gy.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gy)}};var ii=class extends Oi{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var Kl=class extends kr{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var wi=class extends Oi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Kl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class extends Oi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var xr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qa=class extends pn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=Si.get(e);if(s!==void 0){if(o.manager.itemStart(e),s.then){s.then(l=>{t&&t(l),o.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0),s}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(e,l),t&&t(l),o.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Si.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});Si.add(e,c),o.manager.itemStart(e)}};var Ya=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vy(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vy();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vy(){return(typeof performance>"u"?Date:performance).now()}var Vh="\\[\\]\\.:\\/",hS=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",fS="[^"+Vh.replace("\\.","")+"]",pS=/((?:WC+[\/:])*)/.source.replace("WC",Wh),mS=/(WCOD+)?/.source.replace("WCOD",fS),gS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),xS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),_S=new RegExp("^"+pS+mS+gS+xS+"$"),yS=["material","materials","bones","map"],Gh=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hS,"")}static parseTrackName(e){let t=_S.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);yS.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let s=0;s<o.length;s++){let a=o[s];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Gh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ja=class{constructor(e,t,n=0,r=1/0){this.ray=new Jn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Xh(e,this,n,t),n.sort(Wy),n}intersectObjects(e,t=!0,n=[]){for(let r=0,o=e.length;r<o;r++)Xh(e[r],this,n,t);return n.sort(Wy),n}};function Wy(i,e){return i.distance-e.distance}function Xh(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let o=0,s=r.length;o<s;o++)Xh(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function qy(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),o={},s={},a=i[0].morphTargetsRelative,c=new Ve,l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in o){let d=Xy(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in s){let d=s[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<s[u].length;++x)f.push(s[u][x][h]);let g=Xy(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Xy(i){let e,t,n,r=-1,o=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.array.length}let s=new e(o),a=0;for(let l=0;l<i.length;++l)s.set(i[l].array,a),a+=i[l].array.length;let c=new Ce(s,t,n);return r!==void 0&&(c.gpuType=r),c}function Yh(i,e){if(e===ug)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ba||e===Gc){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)s.push(c);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ba)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=i.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ds=class extends pn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ef(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new pf(t)})}load(e,t,n,r){let o=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=xr.extractUrlBase(e);s=xr.resolveURL(l,this.path)}else s=xr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),o.manager.itemError(e),o.manager.itemEnd(e)},c=new mr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{o.parse(l,s,function(u){t(u),o.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let o,s={},a={},c=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zy){try{s[nt.KHR_BINARY_GLTF]=new mf(e)}catch(d){r&&r(d);return}o=JSON.parse(s[nt.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Mf(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,s[d.name]=!0}if(o.extensionsUsed)for(let u=0;u<o.extensionsUsed.length;++u){let d=o.extensionsUsed[u],h=o.extensionsRequired||[];switch(d){case nt.KHR_MATERIALS_UNLIT:s[d]=new Jh;break;case nt.KHR_DRACO_MESH_COMPRESSION:s[d]=new gf(o,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:s[d]=new xf;break;case nt.KHR_MESH_QUANTIZATION:s[d]=new _f;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(s),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,o){n.parse(e,t,r,o)})}};function ES(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let o=t.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],l,u=new $(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],gt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ii(u),l.distance=d;break;case"spot":l=new gr(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Vr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Jh=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ot}extendParams(e,t,n){let r=[];e.color=new $(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let s=o.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],gt),e.opacity=s[3]}o.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",o.baseColorTexture,et))}return Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let a=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(a,a)}return Promise.all(o)}},tf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(o)}},nf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new $(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=r.extensions[this.name];if(s.sheenColorFactor!==void 0){let a=s.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gt)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",s.sheenColorTexture,et)),s.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(o)}},rf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(o)}},of=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let a=s.attenuationColor||[1,1,1];return t.attenuationColor=new $().setRGB(a[0],a[1],a[2],gt),Promise.all(o)}},sf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",s.specularTexture));let a=s.specularColorFactor||[1,1,1];return t.specularColor=new $().setRGB(a[0],a[1],a[2],gt),s.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",s.specularColorTexture,et)),Promise.all(o)}},cf=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(o)}},lf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(o)}},uf=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let o=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,s)}},df=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,o=r.textures[e];if(!o.extensions||!o.extensions[t])return null;let s=o.extensions[t],a=r.images[s.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,o=r.textures[e];if(!o.extensions||!o.extensions[t])return null;let s=o.extensions[t],a=r.images[s.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,s.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ff=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(a,c,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(u*d);return s.decodeGltfBuffer(new Uint8Array(f),u,d,h,r.mode,r.filter),f})})}else return null}},pf=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==ri.TRIANGLES&&l.mode!==ri.TRIANGLE_STRIP&&l.mode!==ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let s=n.extensions[this.name].attributes,a=[],c={};for(let l in s)a.push(this.parser.getDependency("accessor",s[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let x=new Ee,p=new S,m=new rn,y=new S(1,1,1),_=new To(g.geometry,g.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(p,m,y));for(let v in c)if(v==="_COLOR_0"){let C=c[v];_.instanceColor=new cr(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);ze.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Zy="glTF",Ka=12,Yy={JSON:1313821514,BIN:5130562},mf=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ka,o=new DataView(e,Ka),s=0;for(;s<r;){let a=o.getUint32(s,!0);s+=4;let c=o.getUint32(s,!0);if(s+=4,c===Yy.JSON){let l=new Uint8Array(e,Ka+s,a);this.content=n.decode(l)}else if(c===Yy.BIN){let l=Ka+s;this.body=e.slice(l,l+a)}s+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},gf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,o=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,a={},c={},l={};for(let u in s){let d=Ef[u]||u.toLowerCase();a[d]=s[u]}for(let u in e.attributes){let d=Ef[u]||u.toLowerCase();if(s[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Is[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",o).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}d(f)},a,l,gt,h)})})}},xf=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_f=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},$l=class extends Gn{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=e*r*3+r;for(let s=0;s!==r;s++)t[s]=n[o+s];return t}interpolate_(e,t,n,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,d=(n-t)/u,h=d*d,f=h*d,g=e*l,x=g-l,p=-2*f+3*h,m=f-h,y=1-p,_=m-h+d;for(let v=0;v!==a;v++){let C=s[x+v+a],w=s[x+v+c]*u,A=s[g+v+a],L=s[g+v]*u;o[v]=y*C+_*w+p*A+m*L}return o}},vS=new rn,yf=class extends $l{interpolate_(e,t,n,r){let o=super.interpolate_(e,t,n,r);return vS.fromArray(o).normalize().toArray(o),o}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Is={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jy={9728:Rt,9729:Gt,9984:Ma,9985:Rc,9986:qo,9987:Kn},Ky={33071:Wt,33648:ho,10497:mi},jh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},MS={CUBICSPLINE:void 0,LINEAR:Ji,STEP:Zi},Kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:tn})),i.DefaultMaterial}function wo(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function TS(i,e,t){let n=!1,r=!1,o=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(o=!0),n&&r&&o)break}if(!n&&!r&&!o)return Promise.resolve(i);let s=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;s.push(h)}if(r){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(h)}if(o){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),o&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function SS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wS(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$h(t.attributes):e=i.indices+":"+$h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+$h(i.targets[n]);return e}function $h(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function AS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var RS=new Ee,Mf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ES,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,o=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,o=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&o<98?this.textureLoader=new Va(this.options.manager):this.textureLoader=new qa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let a={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:n,userData:{}};return wo(o,a,r),Vr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,o=t.length;r<o;r++){let s=t[r].joints;for(let a=0,c=s.length;a<c;a++)e[s[a]].isBone=!0}for(let r=0,o=e.length;r<o;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),o=(s,a)=>{let c=this.associations.get(s);c!=null&&this.associations.set(a,c);for(let[l,u]of s.children.entries())o(u,a.children[l])};return o(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let o=e(t[r]);o&&n.push(o)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(o,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(o,s){n.load(xr.resolveURL(t.uri,r.path),o,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=jh[r.type],a=Is[r.componentType],c=r.normalized===!0,l=new a(r.count*s);return Promise.resolve(new Ce(l,s,c))}let o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(s){let a=s[0],c=jh[r.type],l=Is[r.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(f&&f!==d){let m=Math.floor(h/f),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(y);_||(x=new l(a,m*f,r.count*f/u),_=new As(x,f/u),t.cache.add(y,_)),p=new Rs(_,c,h%f/u,g)}else a===null?x=new l(r.count*c):x=new l(a,h,r.count*c),p=new Ce(x,c,g);if(r.sparse!==void 0){let m=jh.SCALAR,y=Is[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,C=new y(s[1],_,r.sparse.count*m),w=new l(s[2],v,r.sparse.count*c);a!==null&&(p=new Ce(p.array.slice(),p.itemSize,p.normalized));for(let A=0,L=C.length;A<L;A++){let E=C[A];if(p.setX(E,w[A*c]),c>=2&&p.setY(E,w[A*c+1]),c>=3&&p.setZ(E,w[A*c+2]),c>=4&&p.setW(E,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,o=t.textures[e].source,s=t.images[o],a=this.textureLoader;if(s.uri){let c=n.manager.getHandler(s.uri);c!==null&&(a=c)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){let r=this,o=this.json,s=o.textures[e],a=o.images[t],c=(a.uri||a.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=s.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(o.samplers||{})[s.sampler]||{};return u.magFilter=jy[h.magFilter]||Gt,u.minFilter=jy[h.minFilter]||Kn,u.wrapS=Ky[h.wrapS]||mi,u.wrapT=Ky[h.wrapT]||mi,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let s=r.images[e],a=self.URL||self.webkitURL,c=s.uri||"",l=!1;if(s.bufferView!==void 0)c=n.getDependency("bufferView",s.bufferView).then(function(d){l=!0;let h=new Blob([d],{type:s.mimeType});return c=a.createObjectURL(h),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let p=new xt(x);p.needsUpdate=!0,h(p)}),t.load(xr.resolveURL(d,o.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),d.userData.mimeType=s.mimeType||AS(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let o=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),o.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=o.associations.get(s);s=o.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(s,a),o.associations.set(s,c)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new dr,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Mi,Bt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||o||s){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),s&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),o&&(c.vertexColors=!0),s&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,r=this.extensions,o=n.materials[e],s,a={},c=o.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let d=r[nt.KHR_MATERIALS_UNLIT];s=d.getMaterialType(),l.push(d.extendParams(a,o,t))}else{let d=o.pbrMetallicRoughness||{};if(a.color=new $(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],gt),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,et)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),s=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=Ft);let u=o.alphaMode||Kh.OPAQUE;if(u===Kh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Kh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&s!==Ot&&(l.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new _e(1,1),o.normalTexture.scale!==void 0)){let d=o.normalTexture.scale;a.normalScale.set(d,d)}if(o.occlusionTexture!==void 0&&s!==Ot&&(l.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&s!==Ot){let d=o.emissiveFactor;a.emissive=new $().setRGB(d[0],d[1],d[2],gt)}return o.emissiveTexture!==void 0&&s!==Ot&&l.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,et)),Promise.all(l).then(function(){let d=new s(a);return o.name&&(d.name=o.name),Vr(d,o),t.associations.set(d,{materials:e}),o.extensions&&wo(r,d,o),d})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function o(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return $y(c,a,t)})}let s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=wS(l),d=r[u];if(d)s.push(d.promise);else{let h;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?h=o(l):h=$y(new Ve,l,t),r[u]={primitive:l,promise:h},s.push(h)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,r=this.extensions,o=n.meshes[e],s=o.primitives,a=[];for(let c=0,l=s.length;c<l;c++){let u=s[c].material===void 0?bS(this.cache):this.getDependency("material",s[c].material);a.push(u)}return a.push(t.loadGeometries(s)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],p=s[f],m,y=l[f];if(p.mode===ri.TRIANGLES||p.mode===ri.TRIANGLE_STRIP||p.mode===ri.TRIANGLE_FAN||p.mode===void 0)m=o.isSkinnedMesh===!0?new Ia(x,y):new Le(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ri.TRIANGLE_STRIP?m.geometry=Yh(m.geometry,Gc):p.mode===ri.TRIANGLE_FAN&&(m.geometry=Yh(m.geometry,ba));else if(p.mode===ri.LINES)m=new ur(x,y);else if(p.mode===ri.LINE_STRIP)m=new lr(x,y);else if(p.mode===ri.LINE_LOOP)m=new Fa(x,y);else if(p.mode===ri.POINTS)m=new Bi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&SS(m,o),m.name=t.createUniqueName(o.name||"mesh_"+e),Vr(m,o),p.extensions&&wo(r,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return o.extensions&&wo(r,d[0],o),d[0];let h=new St;o.extensions&&wo(r,h,o),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(N.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new ar(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,o=t.joints.length;r<o;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let o=r.pop(),s=r,a=[],c=[];for(let l=0,u=s.length;l<u;l++){let d=s[l];if(d){a.push(d);let h=new Ee;o!==null&&h.fromArray(o.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Da(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],o=r.name?r.name:"animation_"+e,s=[],a=[],c=[],l=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){let f=r.channels[d],g=r.samplers[f.sampler],x=f.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(s.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(x))}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],x=d[3],p=d[4],m=[];for(let y=0,_=h.length;y<_;y++){let v=h[y],C=f[y],w=g[y],A=x[y],L=p[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=n._createAnimationTracks(v,C,w,A,L);if(E)for(let T=0;T<E.length;T++)m.push(E[T])}return new Ga(o,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(o){let s=n._getNodeRef(n.meshCache,r.mesh,o);return r.weights!==void 0&&s.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),s})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],o=n._loadNodeShallow(e),s=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)s.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([o,Promise.all(s),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,RS)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],s=o.name?r.createUniqueName(o.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),o.camera!==void 0&&a.push(r.getDependency("camera",o.camera).then(function(l){return r._getNodeRef(r.cameraCache,o.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(o.isBone===!0?u=new bo:l.length>1?u=new St:l.length===1?u=l[0]:u=new ze,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(o.name&&(u.userData.name=o.name,u.name=s),Vr(u,o),o.extensions&&wo(n,u,o),o.matrix!==void 0){let d=new Ee;d.fromArray(o.matrix),u.applyMatrix4(d)}else o.translation!==void 0&&u.position.fromArray(o.translation),o.rotation!==void 0&&u.quaternion.fromArray(o.rotation),o.scale!==void 0&&u.scale.fromArray(o.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,o=new St;n.name&&(o.name=r.createUniqueName(n.name)),Vr(o,n),n.extensions&&wo(t,o,n);let s=n.nodes||[],a=[];for(let c=0,l=s.length;c<l;c++)a.push(r.getDependency("node",s[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)o.add(c[u]);let l=u=>{let d=new Map;for(let[h,f]of r.associations)(h instanceof Bt||h instanceof xt)&&d.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&d.set(h,f)}),d};return r.associations=l(o),o})}_createAnimationTracks(e,t,n,r,o){let s=[],a=e.name?e.name:e.uuid,c=[];Gr[o.path]===Gr.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Gr[o.path]){case Gr.weights:l=bi;break;case Gr.rotation:l=ni;break;case Gr.position:case Gr.scale:l=Ti;break;default:n.itemSize===1?l=bi:l=Ti;break}let u=r.interpolation!==void 0?MS[r.interpolation]:Ji,d=this._getArrayFromAccessor(n);for(let h=0,f=c.length;h<f;h++){let g=new l(c[h]+"."+Gr[o.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),s.push(g)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vf(t.constructor),r=new Float32Array(t.length);for(let o=0,s=t.length;o<s;o++)r[o]=t[o]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof ni?yf:$l;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function CS(i,e,t){let n=e.attributes,r=new ut;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new S(c[0],c[1],c[2]),new S(l[0],l[1],l[2])),a.normalized){let u=vf(Is[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new S,c=new S;for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=vf(Is[h.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let s=new Tt;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=s}function $y(i,e,t){let n=e.attributes,r=[];function o(s,a){return t.getDependency("accessor",s).then(function(c){i.setAttribute(a,c)})}for(let s in n){let a=Ef[s]||s.toLowerCase();a in i.attributes||r.push(o(n[s],a))}if(e.indices!==void 0&&!i.index){let s=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(s)}return Ke.workingColorSpace!==gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Vr(i,e),CS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?TS(i,e.targets,t):i})}var bf=new WeakMap,Us=class extends pn{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let o=new mr(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,s=>{this.parse(s,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,et).catch(n)}decodeDracoFile(e,t,n,r,o=gt,s=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:o};return this.decodeGeometry(e,a).then(t).catch(s)}decodeGeometry(e,t){let n=JSON.stringify(t);if(bf.has(e)){let c=bf.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,o=this.workerNextTaskID++,s=e.byteLength,a=this._getWorker(o,s).then(c=>(r=c,new Promise((l,u)=>{r._callbacks[o]={resolve:l,reject:u},r.postMessage({type:"decode",id:o,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{r&&o&&this._releaseTask(r,o)}),bf.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new Ve;e.index&&t.setIndex(new Ce(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let r=e.attributes[n],o=r.name,s=r.array,a=r.itemSize,c=new Ce(s,a);o==="color"&&(this._assignVertexColorSpace(c,r.vertexColorSpace),c.normalized=!(s instanceof Float32Array)),t.setAttribute(o,c)}return t}_assignVertexColorSpace(e,t){if(t!==et)return;let n=new $;for(let r=0,o=e.count;r<o;r++)n.fromBufferAttribute(e,r).convertSRGBToLinear(),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new mr(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,o)=>{n.load(e,r,void 0,o)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let r=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let o=LS.toString(),s=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([s]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(o){let s=o.data;switch(s.type){case"decode":r._callbacks[s.id].resolve(s);break;case"error":r._callbacks[s.id].reject(s);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+s.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,o){return r._taskLoad>o._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function LS(){let i,e;onmessage=function(s){let a=s.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(d){u({draco:d})},DracoDecoderModule(i)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(u=>{let d=u.draco,h=new d.Decoder;try{let f=t(d,h,new Int8Array(c),l),g=f.attributes.map(x=>x.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{d.destroy(h)}});break}};function t(s,a,c,l){let u=l.attributeIDs,d=l.attributeTypes,h,f,g=a.GetEncodedGeometryType(c);if(g===s.TRIANGULAR_MESH)h=new s.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,h);else if(g===s.POINT_CLOUD)h=new s.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let p in u){let m=self[d[p]],y,_;if(l.useUniqueIDs)_=u[p],y=a.GetAttributeByUniqueId(h,_);else{if(_=a.GetAttributeId(h,s[u[p]]),_===-1)continue;y=a.GetAttribute(h,_)}let v=r(s,a,h,p,m,y);p==="color"&&(v.vertexColorSpace=l.vertexColorSpace),x.attributes.push(v)}return g===s.TRIANGULAR_MESH&&(x.index=n(s,a,h)),s.destroy(h),x}function n(s,a,c){let u=c.num_faces()*3,d=u*4,h=s._malloc(d);a.GetTrianglesUInt32Array(c,d,h);let f=new Uint32Array(s.HEAPF32.buffer,h,u).slice();return s._free(h),{array:f,itemSize:1}}function r(s,a,c,l,u,d){let h=d.num_components(),g=c.num_points()*h,x=g*u.BYTES_PER_ELEMENT,p=o(s,u),m=s._malloc(x);a.GetAttributeDataArrayForAllPoints(c,d,p,x,m);let y=new u(s.HEAPF32.buffer,m,g).slice();return s._free(m),{name:l,array:y,itemSize:h}}function o(s,a){switch(a){case Float32Array:return s.DT_FLOAT32;case Int8Array:return s.DT_INT8;case Int16Array:return s.DT_INT16;case Int32Array:return s.DT_INT32;case Uint8Array:return s.DT_UINT8;case Uint16Array:return s.DT_UINT16;case Uint32Array:return s.DT_UINT32}}}var Zl=class extends Mo{constructor(e=null){super();let t=new ei;t.deleteAttribute("uv");let n=new sn({side:At}),r=new sn,o=5;e!==null&&e._useLegacyLights===!1&&(o=900);let s=new ii(16777215,o,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Le(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Le(t,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Le(t,r);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let u=new Le(t,r);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let d=new Le(t,r);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let h=new Le(t,r);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Le(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Le(t,Ns(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Le(t,Ns(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new Le(t,Ns(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Le(t,Ns(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let y=new Le(t,Ns(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new Le(t,Ns(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ns(i){let e=new Ot;return e.color.setScalar(i),e}var Wr=(i,e)=>{let t=parseFloat(new URLSearchParams(location.search).get(i));return Number.isFinite(t)?t:e},Hi={safeTopRatio:Wr("coinTop",.13),gapRatio:Wr("coinGap",.045),fillRatio:Wr("coinFill",.78),bandAnchor:Wr("coinAnchor",.47),coinWidthRatio:Wr("coinWide",.32),maxSizeRatio:Wr("coinSize",.335),minSizeRatio:Wr("coinMin",.165),centerYRatio:Wr("coinY",.31)},Jl=-2,Ql=Jl-4.3,j={camera:{fov:38,x:0,y:.6,z:5.8},lights:{ambient:{color:16774367,intensity:.25},key:{color:16771248,intensity:2.2,x:3.5,y:4.5,z:4.5},fill:{color:11059432,intensity:.5,x:-4,y:1.5,z:3},rim:{color:16766826,intensity:1.5,x:-2.5,y:3.5,z:-4},front:{color:16773576,intensity:1,x:0,y:.8,z:5.5}},exposure:1.08,coin:{scale:2.15,swaySpeedY:.45,tiltBase:-.05,tiltOscillation:.025,tiltSpeed:.5,floatAmount:.04,floatSpeed:.7,baseY:1.05,color:"#ffd76a",metalness:1,roughness:.22,envMapIntensity:1.05,emissive:"#3d2508",emissiveIntensity:.05},door:{widthVsCoin:2.75,groundY:.15,baseX:0,baseZ:0,heroBaseZ:-.85,doorDepthSquash:.55,maxDepthWorld:3,shadowWidthMul:1.3,shadowDepthMul:2.2,color:"#ffd76a",metalness:1,roughness:.22,envMapIntensity:1.3,emissive:"#3d2508",emissiveIntensity:.05,leaf:{hero:{metalness:.12,roughness:.92,envMapIntensity:.12},meet:{metalness:.88,roughness:.5,envMapIntensity:.54},cross:{metalness:.95,roughness:.38,envMapIntensity:.72},meetOrn:{metalness:.95,roughness:.28,envMapIntensity:.88},crossOrn:{metalness:1,roughness:.23,envMapIntensity:1.05},meetDark:{metalness:.55,roughness:.72,envMapIntensity:.18},crossDark:{metalness:.65,roughness:.64,envMapIntensity:.24}},frameAnim:{hero:{metalness:.06,roughness:.9,envMapIntensity:.24,bumpScale:.045},meet:{metalness:.04,roughness:.88,envMapIntensity:.22,bumpScale:.03}},spots:{key:{color:16769973,intensity:120,angle:.45,penumbra:.5,decay:1.2,distance:0,x:1.2,y:5.5,z:2.5,tx:0,ty:.2,tz:0},rim:{color:9484799,intensity:45,angle:.6,penumbra:.7,decay:1.2,distance:0,x:-4.5,y:4,z:-4.5,tx:0,ty:-.2,tz:0},under:{color:16759424,intensity:12,angle:.9,penumbra:.8,decay:1.6,distance:0,x:0,y:-2,z:2.2,tx:0,ty:-.3,tz:0}},fog:725021,fogDensity:.08,transition:"doorway",roomCamZ:Jl,roomCamY:.62,roomLook:{x:0,y:.55,z:Jl-1.5},roomLight:{color:16760435,intensity:11,x:0,y:.9,z:Jl+.05},veilFog:.06,exitFog:.16,exitFogSink:.14,fovKick:4,roomSwarm:{x:0,y:.55,leadOut:1.2,transitLead:2.8,lead:2,scale:.35},funnel:{z:-.89,cx:0,cy:1.3,halfW:.42,halfH:.85,depth:1.5,squeeze:.78,zSqueeze:.68},aimDoorT:[0,.45],aimRoomT:[.55,.95],leafFadeT:[.84,.94]},doorText:{bottomOffset:"9vh",horizontalOffset:"0px",maxWidth:"min(47rem, 90vw)",titleSize:"var(--fs-kicker)",textSize:"var(--fs-display)",gap:"1.4rem"},interaction:{hoverRadius:.075,hoverDelayMs:90,touchRadiusMul:2.2},room:{figure:{x:0,z:Ql},orbit:{count:12,trail:58,trailStep:.085,headSize:.15,tailSize:.08,minRadius:.46,maxRadius:.95,minY:.44,maxY:1.12,tilt:34,speed:.24,precession:.028,opacity:.82,neutralDim:.78},swarm:{ambientFloor:.62,stageFloor:.62,stageFalloff:.38,figureFloor:.6,chroma:1.16,nearFade:[.35,1.2]},accentIntensity:26,fillIntensity:10}};j.door.widthVsCoin=4.2,j.door.fogDensity=.026,j.door.doorDepthSquash=.72,j.door.maxDepthWorld=4.8,j.camera.fov=32,j.camera.y=1.55,j.camera.z=7.7,j.door.approachCamY=.62,j.door.approachCamZ=5.6,j.exposure=.94,j.door.spots.key={color:16769973,intensity:15,angle:.72,penumbra:.62,decay:1.35,distance:0,x:-3.8,y:3.5,z:4.4,tx:0,ty:.2,tz:0},j.door.spots.rim={color:10465995,intensity:6.5,angle:.8,penumbra:.75,decay:1.35,distance:0,x:3.5,y:1.6,z:2,tx:0,ty:.1,tz:-.35},j.door.spots.under={color:16761455,intensity:4.4,angle:.7,penumbra:.85,decay:1.6,distance:0,x:0,y:.5,z:2.9,tx:0,ty:.25,tz:0};Fs();var sE=[{id:"soporte",label:"Pedestal",subtitle:"Base de la pieza central",glb:"figures/soporte_v2.glb",available:!0,x:0,y:0,z:Ql,scale:.7,stretchY:1.6,color:10135229,finish:{byMaterial:{PiedraOscura:{metalness:.05,roughness:.7,color:4344931},Oro:{metalness:.9,roughness:.24,color:16766826}}}},{id:"balanza",label:"Balanza",subtitle:"Equilibrio hawkish / dovish",glb:"figures/balanza_v2.glb",available:!0,x:0,y:0,z:Ql,standsOn:"soporte",centerOn:"base",scale:1,color:16766826,finish:{byMaterial:{Piedra:{metalness:0,roughness:.82,color:13089188},Oro:{metalness:.9,roughness:.24,color:16766826}}}},{id:"inflacion",label:"Vela de precios",subtitle:"Presi\xF3n inflacionaria",glb:"figures/inflacion.glb",available:!1,x:-4.8,y:0,z:-3.2,scale:1,color:16747100},{id:"brote",label:"Brote",subtitle:"Crecimiento y holgura",glb:"figures/brote.glb",available:!1,x:4.8,y:0,z:-3.2,scale:1,color:9090296},{id:"acta",label:"Acta",subtitle:"Fuente trazable",glb:"figures/acta.glb",available:!1,x:0,y:0,z:-6.4,scale:.9,color:13620964},{id:"corpus",label:"Corpus",subtitle:"132 reuniones de referencia",glb:"figures/corpus.glb",available:!1,x:-4.6,y:0,z:-5.6,scale:.8,color:13620964},{id:"campana",label:"Campana",subtitle:"Inicio y cierre de sesi\xF3n",glb:"figures/campana.glb",available:!1,x:4.6,y:0,z:-5.6,scale:.8,color:16766826}];function aE(i,{onReady:e=null,debug:t=!1,dracoLoader:n=null}={}){let r=new Map,o=new St;o.name="dioramas",i.add(o);let s=n||(()=>{let p=new Us;return p.setDecoderPath("js/vendor/draco/"),p})(),a=new Ds;a.setDRACOLoader(s);let c=new sn({color:9081766,metalness:.55,roughness:.35,transparent:!0,opacity:.6}),l=new Ot({color:16766826,wireframe:!0,transparent:!0,opacity:.22}),u=new Ot({color:16766826,transparent:!0,opacity:.08,side:Ft});function d(p,m=.06){p.updateMatrixWorld(!0);let y=new ut().setFromObject(p),_=y.min.y+(y.max.y-y.min.y)*m,v=[],C=[],w=new S;if(p.traverse(L=>{let E=L.isMesh?L.geometry?.attributes?.position:null;if(E)for(let T=0;T<E.count;T++)w.fromBufferAttribute(E,T).applyMatrix4(L.matrixWorld),w.y<=_&&(v.push(w.x),C.push(w.z))}),v.length<8)return null;let A=L=>{L.sort((D,O)=>D-O);let E=L[Math.floor(L.length*.05)],T=L[Math.min(L.length-1,Math.floor(L.length*.95))];return(E+T)/2};return{x:A(v),z:A(C)}}function h(p){let m=new Le(new Oa(.2,0),c);m.material=c.clone(),m.userData={...p,pending:!0};let y=new Le(new Oa(.27,1),l),_=new Le(new zl(.31,.38,32),u.clone());return _.rotation.x=-Math.PI/2,m.add(y),m.add(_),m}function f(){return document.getElementById("figureCabinet")}sE.forEach(p=>{if(!t&&!p.available)return;let m=new St;m.name=`figure--${p.id}`,m.position.set(p.x,p.y,p.z),m.visible=!0,o.add(m);let y={def:p,root:m,model:null,status:"searching"};r.set(p.id,y);let _=C=>{let w=C.scene;w.updateMatrixWorld(!0);let A=new ut().setFromObject(w),L=A.getSize(new S),E=Math.max(L.x,L.y,L.z)||1,T=p.scale/E;w.scale.setScalar(T),p.stretchY&&(w.scale.y*=p.stretchY),A.setFromObject(w);let D=A.getCenter(new S),O=D.x,ne=D.z;if(p.centerOn==="base"){let P=d(w,p.footprintSlab??.06);P&&(O=P.x,ne=P.z)}w.position.x-=O,w.position.z-=ne,w.position.y-=A.min.y,A.setFromObject(w),y.height=A.max.y-A.min.y,w.traverse(P=>{if(!P.isMesh||!P.material)return;(Array.isArray(P.material)?P.material:[P.material]).filter(Boolean).forEach(z=>{let Q=p.finish,K=Q?.byMaterial?Q.byMaterial[z.name]:Q,Y=K?.metalness??.82,re=K?.roughness??.24;"metalness"in z&&(z.metalness=Y),"roughness"in z&&(z.roughness=re),z.color=z.color||new $,K?.color!=null?z.color.set(K.color):P.name.toLowerCase().includes("gold")||P.name.toLowerCase().includes("oro")||(z.name||"").toLowerCase().includes("gold")||(z.name||"").toLowerCase().includes("oro")?z.color.set(16766826):(P.name.toLowerCase().includes("blue")||P.name.toLowerCase().includes("azul"))&&z.color.set(9090296),z.needsUpdate=!0})}),m.clear(),m.add(w),y.model=w,y.status="loaded",g(),x(p,"ready"),e?.(y)},v=()=>{y.status="pending";let C=h(p);m.add(C),y.placeholder=C,x(p,"pending"),e?.(y)};p.available?(t&&x(p,"searching"),a.loadAsync(p.glb).then(_).catch(()=>{t&&v()})):t&&v()});function g(){r.forEach(p=>{let m=p.def.standsOn?r.get(p.def.standsOn):null;if(!m)return;let y=m.height??0;p.root.position.y=(p.def.y??0)+(m.def.y??0)+y})}function x(p,m){let y=f();if(!y)return;let _=y.querySelector(`[data-figure="${p.id}"]`);_||(_=document.createElement("div"),_.className="figure-row",_.dataset.figure=p.id,_.innerHTML=`<span class="figure-row-dot"></span><span class="figure-row-name">${X(p.label)}</span><span class="figure-row-status">\u2026</span>`,y.appendChild(_));let v=_.querySelector(".figure-row-status");v&&(m==="ready"?(_.classList.add("is-ready"),v.textContent=X("listo")):m==="pending"?(_.classList.add("is-pending"),v.textContent=X("por modelar")):(_.classList.add("is-searching"),v.textContent=X("buscando\u2026")))}return{group:o,figures:r,defs:sE,restack:g}}var Ht=3.5,$t=6.2,Ao=Ht/2,Rf=.12,eu=.2,iu=.16,cE=.36,ru=5,dE=3.35,tu=Ht/2+.06+.26+.14,nu=2.35,In=iu*ru;function Ri(i,e,t,n={}){return new sn({color:i,metalness:e,roughness:t,...n})}var wf={stone:Ri(6709594,.05,.9),stone_dark:Ri(4867650,.05,.92),granite:Ri(2762532,.1,.6),marble:Ri(9207920,.05,.3),medal:Ri(13211455,1,.35),bronze:Ri(9071164,1,.38),bronze_dark:Ri(4864032,1,.55),bronze_matte:Ri(6966828,.9,.6),glow:new sn({color:2363653,emissive:16749632,emissiveIntensity:.6,roughness:1,metalness:0})},lE={bronze:Ri(9071164,1,.38),bronze_dark:Ri(4864032,1,.55),bronze_matte:Ri(6966828,.9,.6)};function US(){let i=new Map,e=new Map,t={},n=(h,f)=>{if(!h)return f;let g=h==="Door_L"?-Ht/2:Ht/2;return new Ee().makeTranslation(-g,0,-In).multiply(f)},r=(h,f,g)=>`${h}|${f}|${g||""}`;function o(h,f,g,x,p){let m=x.clone();m.applyMatrix4(n(g,p||new Ee));let y=r(h,f,g);i.has(y)||i.set(y,[]),i.get(y).push(m)}let s=(h,f,g,x=0,p=0,m=0)=>{let y=new Ee,_=new rn().setFromEuler(new Ur(x,p,m));return y.compose(new S(h,f,g),_,new S(1,1,1)),y};function a(h,f,g,x,p,m,y,_,v,C){o(h,f,g,new ei(y,_,v),s(x,p,m,...C||[0,0,0]))}function c(h,f,g,x,p,m,y,_,v="Z",C=20,w=null){let A={Z:[0,0,0],Y:[Math.PI/2,0,0],X:[0,0,Math.PI/2]}[v];o(h,f,g,new Ba(y,y,_,C),s(x,p,m,...w||A))}function l(h,f,g,x,p,m,y,_,v="Z",C=20){let w=v==="Y"?[Math.PI/2,0,0]:v==="X"?[0,Math.PI/2,0]:[0,0,0];o(h,f,g,new kl(y,_,10,C),s(x,p,m,...w))}function u(h,f,g,x,p,m,y,_,v,C,w=10,A=7){let L=new Ha(.5,w,A),E=s(x,p,m,...C||[0,0,0]),T=new Ee().makeScale(y,_,v);E.multiply(T),o(h,f,g,L,E)}function d(h,f,g,x){e.has(h)||e.set(h,[]),e.get(h).push(n(h,s(f,g,x)))}return{buckets:i,beadSets:e,pivots:t,push:o,M:s,box:a,cyl:c,torus:l,sphere:u,bead:d}}function Af(i,e,t,n,r,o,s){let{box:a,cyl:c,sphere:l,torus:u,bead:d}=i,h=-Rf/2;a("bronze_matte","leaf",e,t,h-.01,n,r,.02,o);let f=.07,g=.05;a("bronze","leaf",e,t,h-g/2+.01,n+o/2-f/2,r,g,f),a("bronze","leaf",e,t,h-g/2+.01,n-o/2+f/2,r,g,f),a("bronze","leaf",e,t-r/2+f/2,h-g/2+.01,n,f,g,o-2*f),a("bronze","leaf",e,t+r/2-f/2,h-g/2+.01,n,f,g,o-2*f);let x=.016,p=x*4.2,m=t-r/2+f+x,y=t+r/2-f-x,_=n-o/2+f+x,v=n+o/2-f-x,C=Math.max(2,Math.round((y-m)/p)),w=Math.max(2,Math.round((v-_)/p));for(let L=0;L<=C;L++){let E=m+(y-m)*L/C;d(e,E,h-.008,_),d(e,E,h-.008,v)}for(let L=1;L<w;L++){let E=_+(v-_)*L/w;d(e,m,h-.008,E),d(e,y,h-.008,E)}let A=h;if(s==="rosette"){let L=Math.min(r,o)*.62;a("bronze","leaf",e,t,A-.02,n,L,.04,L),a("bronze_dark","leaf",e,t,A-.045,n,L*.78,.02,L*.78),c("bronze","leaf",e,t,A-.075,n,L*.16,.05,"Y",16),l("bronze","leaf",e,t,A-.1,n,L*.14,L*.14,L*.14);for(let E=0;E<8;E++){let T=E*2*Math.PI/8;l("bronze","leaf",e,t+Math.cos(T)*L*.24,A-.07,n+Math.sin(T)*L*.24,L*.18,.04,L*.32,[0,-T+Math.PI/2,0],8,6)}for(let[E,T]of[[-1,-1],[1,-1],[-1,1],[1,1]])l("bronze","leaf",e,t+E*L*.33,A-.06,n+T*L*.33,L*.2,.04,L*.12,[0,Math.atan2(T,E)+Math.PI/2,0],8,6)}else if(s==="knocker"){let L=A-.02,E=n+.1;l("bronze","leaf",e,t,L-.02,E+.12,.056,.04,.19,null,12,8);for(let T of[-1,1])l("bronze","leaf",e,t+T*.05,L-.02,E+.1,.044,.036,.14,[0,T*-.52,0],12,8),l("bronze","leaf",e,t+T*.078,L-.02,E+.06,.044,.032,.06,[0,T*-1.3,0],8,6),l("bronze","leaf",e,t+T*.035,L-.02,E-.02,.032,.03,.07,[0,T*.52,0],8,6);a("bronze","leaf",e,t,L-.025,E+.02,.11,.03,.03),l("bronze","leaf",e,t,L-.02,E-.03,.036,.03,.09,null,8,6),c("bronze_dark","leaf",e,t,L-.05,E-.06,.018,.06,"X",12),u("bronze","leaf",e,t,L-.05,E-.19,.13,.024,"Y",20),a("bronze","leaf",e,t,L-.05,E-.32,.05,.05,.05)}}function uE(i,e,t){let{box:n,cyl:r,pivots:o}=i,s=Math.sign(t)*Ht/2,a=new ze;a.name=`${e}_Pivot`,a.position.set(s,0,In),a.userData.openSign=t<0?1:-1;let c=e,l=In,u=l+$t/2;n("bronze","leaf",c,t,0,u,Ao,Rf,$t);let d=-Rf/2,h=Ao-2*eu;n("bronze","leaf",c,t,d-.015,l+.32,Ao-.04,.03,.62);let f=l+.65+eu+1.45/2,g=f+1.45/2+eu+2.05/2,x=g+2.05/2+eu+1.05/2;Af(i,c,t,f,h,1.45,"rosette"),Af(i,c,t,g,h,2.05,"knocker"),Af(i,c,t,x,h,1.05,"rosette");let p=t-Math.sign(t)*(Ao/2-.1);n("bronze_dark","leaf",c,p,d-.01,l+2.95,.06,.02,.3);let m=t+Math.sign(t)*(Ao/2+.02);for(let y of[.7,2.4,4.1,5.7])r("bronze_dark","leaf",c,m,d+.02,l+y,.035,.28,"Z",10);return o[e]=a,a}function NS(i,e,t,n,r){let{box:o,sphere:s,torus:a,push:c,M:l}=i,u="facade",d=.95,h=.28,f=1.1;o("stone",u,null,t,-h/2-.05,n+f/2,d+.16,h+.1,f),o("stone",u,null,t,-h/2-.08,n+f+.06,d+.26,h+.16,.12);let g=n+f+.12,x=1,p=r-x-g;o("stone",u,null,t,-h/2,g+p/2,d,h,p);for(let y of[-d*.28,0,d*.28])o("stone_dark",u,null,t+y,-h-.005,g+p/2,d*.12,.02,p-.5);let m=g+p;o("stone",u,null,t,-h/2-.02,m+.04,d+.06,h+.04,.08),c("stone",u,null,new Ba(d*.56,d*.38,.6,14),l(t,-h/2,m+.36,Math.PI/2));for(let[y,_,v]of[[.26,5,-.2],[.5,4,-.08]])for(let C=0;C<_;C++){let w=t-d/2+d*(C+.5)/_;s("stone",u,null,w,-h+.02,m+y,.17,.1,.44,[v,0,0],8,6)}for(let y of[-1,1])a("stone",u,null,t+y*(d/2-.06),-h-.1,m+.66,.12,.05,"Y",14);o("stone",u,null,t,-h/2-.06,m+x-.07,d+.36,h+.16,.14)}function FS(i){let{box:e}=i,t=8.6,r=In+$t+1.15+1.1,o=r+.5,s=In+$t+.75,a=(t-Ht)/2;for(let c of[-1,1])e("stone","facade",null,c*(Ht/2+a/2),.5,o/2,a,1,o);e("stone","facade",null,0,.5,(s+o)/2,Ht+.02,1,o-s),e("granite","facade",null,0,-.1,In/2,t,.2,In);for(let c of[-1,1])NS(i,`Pilaster_${c}`,c*dE,In,r);e("stone","facade",null,0,-.3,r+.25,t,.6,.5)}function BS(i){let{box:e,cyl:t,torus:n}=i,r=In,o=.55,s=.3,a=.75;for(let f of[-1,1]){let g=f*(Ht/2+o/2);e("stone","frame",null,g,-s/2,r+$t/2,o,s,$t),e("stone","frame",null,f*(Ht/2+.16),-s-.015,r+$t/2,.2,.03,$t)}e("stone","frame",null,0,-s/2,r+$t+a/2,Ht+2*o,s,a),e("stone","frame",null,0,-s-.015,r+$t+.08,Ht+.48,.03,.16),e("stone","frame",null,0,-s-.12,r+$t+a+.08,Ht+2*o+.4,.24+s,.16);let c=.06;e("bronze","frame",null,0,-s/2-.02,r+$t+c/2,Ht+2*c,s+.04,c);for(let f of[-1,1])e("bronze","frame",null,f*(Ht/2+c/2),-s/2-.02,r+$t/2,c,s+.04,$t);let l=Ht/2+o,d=dE-.95/2-.08-l+.02,h=$t+a+.16;for(let f of[-1,1])e("stone","frame",null,f*(l+d/2-.01),-s/2+.031,r+h/2,d,s-.06,h);t("medal","medal",null,-tu,-s-.02,r+nu+.35,.1,.03,"Z",24),n("medal","medal",null,-tu,-s-.045,r+nu+.35,.08,.01,"Y",24),t("medal","medal",null,tu,-s-.02,r+nu+.35,.1,.03,"Z",24),n("medal","medal",null,tu,-s-.045,r+nu+.35,.08,.01,"Y",24)}function OS(i){let{box:e}=i,t=Ht+2*.55+.9,n=cE*ru+.6;for(let o=0;o<ru;o++){let s=cE*(ru-o)+.6,a=iu*(o+.5);e("granite","frame",null,0,-s/2,a,t,s,iu),e("granite","frame",null,0,-s-.015,a+iu/2-.02,t,.03,.04)}let r=.45;for(let o of[-1,1]){let s=o*(t/2+r/2);e("stone","frame",null,s,-n/2,In/2+.06,r,n,In+.12),e("stone","frame",null,s,-n/2,In+.16,r+.08,n+.08,.08)}e("bronze_dark","frame",null,0,-.05,In+.01,Ht+.1,.3,.02)}function HS(i){let{box:e}=i,t=In,n=5,r=5,o=$t+1;e("stone_dark","interior",null,0,n/2+.1,t-.05,r,n,.1),e("stone_dark","interior",null,0,n/2,t+o+.05,r,n,.1);for(let s of[-1,1])e("stone_dark","interior",null,s*(r/2+.05),n/2,t+o/2,.1,n,o);e("stone_dark","interior",null,0,.3,t+$t+.5,r,.4,1);for(let s of[-1,1])e("stone_dark","interior",null,s*(Ht/2+(r-Ht)/4),.3,t+$t/2,(r-Ht)/2,.4,$t);e("glow","glow",null,0,n-.15,t+3.25,4.7,.05,6.7)}function zS(i,e,t){let{buckets:n,beadSets:r}=i,o=new St;o.name="CentralBankDoor";let s={Door_L:e,Door_R:t};for(let[c,l]of n){let[u,d,h]=c.split("|"),f=qy(l,!1);if(!f)continue;let g=(d==="leaf"?lE:wf)[u]||wf[u],x=new Le(f,g);x.name=`${d}_${u}${h?"_"+h:""}`,x.userData.role=d,x.userData.matName=u,x.matrixAutoUpdate=!1,x.matrix.identity(),(h?s[h]:o).add(x)}let a=new Ha(.012,6,4);for(let[c,l]of r){let u=new To(a,lE.bronze,l.length);l.forEach((d,h)=>u.setMatrixAt(h,d)),u.instanceMatrix.needsUpdate=!0,u.name=`leaf_beads_${c}`,u.userData.role="leaf",u.userData.matName="bronze",s[c].add(u)}return o.add(e,t),o.updateMatrixWorld(!0),{group:o,pivotL:e,pivotR:t,glowMat:wf.glow}}function hE(){let i=US();FS(i),BS(i),OS(i),HS(i);let e=uE(i,"Door_L",-Ao/2),t=uE(i,"Door_R",Ao/2);return zS(i,e,t)}Lf();Df();var Uf=[],Nf=[],Ff=[],cu=!1,$a=!1,gE=!1,kS=4e3,GS=350,VS=800;function xE(i=GS){return new Promise(e=>{if(gE){setTimeout(e,0);return}typeof requestIdleCallback=="function"?requestIdleCallback(()=>e(),{timeout:i}):setTimeout(e,Math.min(i,200))})}function mE(i){xE(VS).then(i)}function _E(){if(!cu)if(cu=!0,document.readyState==="complete")mE(lu);else{let i=()=>mE(lu);window.addEventListener("load",i,{once:!0}),setTimeout(i,kS)}}async function lu(){for(;Uf.length;){await xE();let i=Uf.shift();try{await i()}catch(e){console.warn("Tarea diferida del arranque incompleta:",e)}}for($a=!0;Nf.length;){let i=Nf.shift();try{i()}catch(e){console.warn("Aviso tras el arranque diferido:",e)}}for(;Ff.length;)Ff.shift()()}function yE(){gE=!0,cu||(cu=!0,lu())}function EE(){return $a?Promise.resolve():new Promise(i=>Ff.push(i))}function uu(i){Uf.push(i),$a?($a=!1,lu()):_E()}function Bf(i){$a?i():Nf.push(i)}_E();hu();var zf=(i,e,t,n)=>{let r=Math.max(0,Math.min(1,i)),o=1-r;return{x:o*o*e.x+2*o*r*t.x+r*r*n.x,y:o*o*e.y+2*o*r*t.y+r*r*n.y,z:o*o*e.z+2*o*r*t.z+r*r*n.z}},fu=i=>{let e=Math.max(0,Math.min(1,i)),t=(n,r)=>{let o=Math.max(0,Math.min(1,(e-n)/(r-n)));return o*o*(3-2*o)};return{header:t(.16,.52),evidence:t(.58,.74)*(1-t(.82,.94)),camera:t(.12,.52)*(1-t(.82,.98)),zoom:t(.22,.5)*(1-t(.84,.96)),zoomIn:t(.22,.5)}},kf=i=>{let e=Math.max(0,Math.min(1,i/.9));return e*e*(3-2*e)},TE=i=>Math.max(0,Math.min(1,i/.95)),zs=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Gf=i=>{let e=Math.max(0,Math.min(1,i)),t=zs(.04,.22,e),n=zs(.82,.98,e),r=zs(.28,.44,e),o=zs(.9,.995,e);return{gather:t,transit:r,release:n,escort:t*(1-n),leadMix:r*(1-o)}},SE=(i,e,t,n,r)=>{let o=t+(r-t)*Math.max(0,Math.min(1,e)),s=Gf(i).leadMix;return o+(n-o)*s},wE=(i,e)=>{let t=Math.max(0,Math.min(1,i)),n=zs(.12,.28,t)*(1-zs(.86,.98,t));return Math.max(0,Math.min(1,e))*n},Vf=(i,e={})=>{let t=Math.max(0,Math.min(1,i)),n=(c,l,u)=>{let d=Math.max(0,Math.min(1,(u-c)/(l-c)));return d*d*(3-2*d)},r=n(.25,.3,t),o=1-n(.46,.52,t),s=r*o;if(s<1e-6)return e.x=0,e.y=0,e.z=0,e;let a=(t-.25)/.25*Math.PI*2;return e.x=Math.sin(a)*.34*s,e.y=Math.sin(a*.5)*.1*s,e.z=(Math.cos(a)-1)*.22*s,e},AE=(i,e={})=>{let t=Math.max(0,Math.min(1,i)),n=(s,a,c)=>{let l=Math.max(0,Math.min(1,(c-s)/(a-s)));return l*l*(3-2*l)},r=n(.2,.42,t)*(1-n(.72,.94,t));if(r<1e-6)return e.x=0,e.y=0,e.weight=0,e;let o=(t-.2)/.74*Math.PI;return e.x=Math.sin(o)*.28*r,e.y=(1-Math.cos(o))*.12*r,e.weight=r,e},Wf=(i,e,t={})=>{let n=Math.max(0,Math.min(1,i)),r=e===1?1:0,o=r===0?-1:1,s=(d,h,f)=>{let g=Math.max(0,Math.min(1,(f-d)/(h-d)));return g*g*(3-2*g)},a=s(.34,.56,n),c=s(.52,.58,n)*(1-s(.78,.86,n)),l=(n-.52)/.34*Math.PI*2+r*Math.PI,u=1-s(.95,1,n);return t.x=o*(.7+-.49999999999999994*a)+Math.cos(l)*.16*c,t.y=-o*(.42+-.33999999999999997*a)+Math.sin(l)*.13*c,t.z=-.24+.18*a+Math.cos(l)*.06*c,t.opacity=a*u,t},Xf=(i,e,t)=>{let n=t<0?Math.abs(e):-Math.abs(e);return Math.max(0,Math.min(1,i+n))},qf=(i,e)=>!i||i.width<=0||i.height<=0?e:{x:(i.left+i.right)*.5,y:(i.top+i.bottom)*.5};pu();Fs();await iE();rE();oE();gsap.registerPlugin(ScrollTrigger,CustomEase,SplitText);CustomEase.create("cinematicIn","0.22,1,0.36,1");CustomEase.create("cinematicOut","0.61,1,0.88,1");CustomEase.create("cinematicInOut","0.65,0,0.35,1");CustomEase.create("cinematicSilk","0.45,0.05,0.55,0.95");CustomEase.create("cinematicSnap","0.16,1,0.3,1");"scrollRestoration"in history&&(history.scrollRestoration="manual");window.scrollTo(0,0);window.addEventListener("load",()=>{window.scrollY!==0&&window.scrollTo(0,0)});window.addEventListener("pageshow",i=>{i.persisted&&window.scrollTo(0,0)});var pa=/[?&]debug\b/.test(location.search);if(!pa)["debugPanel","timelineScrubber","figureCabinet"].forEach(i=>{let e=document.getElementById(i);e&&(e.style.display="none")});else{let i=document.getElementById("figureCabinet");i&&(i.style.display="block")}var wt=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Uw=wt?0:1;await Promise.race([new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),new Promise(i=>setTimeout(i,100))]);var lc=document.getElementById("canvas"),Yi=document.getElementById("load"),Kv=!1,$v=!1;function xc(i){if($v)return;let e=document.getElementById("loadPhase");e&&e.textContent!==i&&(e.textContent=i),e?.classList.toggle("is-sentence",i.length>42);try{window.dispatchEvent(new CustomEvent("experience:phase",{detail:i}))}catch{}}var nv=!1,Zv=[".top",".hero-title h1",".hero-title p",".scroll-hint"];function Nw(){if(nv||wt||typeof gsap>"u")return;nv=!0,gsap.timeline({defaults:{ease:"power2.out"}}).to(".top",{opacity:1,duration:.6},.1).to(".hero-title h1",{opacity:1,duration:.7},.25).to(".hero-title p",{opacity:1,duration:.7},.45).to(".scroll-hint",{opacity:1,duration:.6},.75).set(Zv,{clearProps:"opacity"})}function Kp(){Kv=!0,xc(X("Listo para explorar"));try{window.dispatchEvent(new Event("experience:ready"))}catch{}Yi&&Yi.classList.add("hidden"),setTimeout(Nw,250)}var _p=document.getElementById("haloWrap"),xu=document.getElementById("objectReflection"),iv=document.getElementById("scrollHint"),Jv=document.getElementById("hero"),rc=document.querySelector(".hero-title");!wt&&typeof gsap<"u"&&gsap.set(Zv,{opacity:0});function $p(){let i=rc?.querySelector("h1");if(!i)return;let e=Math.max(window.devicePixelRatio||1,1),t=window.innerWidth/e;if(t<=900){let n=N.clamp(t*.04,16,24);i.style.setProperty("font-size",`${n}px`,"important"),i.style.setProperty("line-height","1.16","important")}else i.style.removeProperty("font-size"),i.style.removeProperty("line-height")}$p();function Zp(){let i=document.getElementById("stageObjectiveTitle"),e=document.getElementById("stageObjectiveParagraph"),t=Math.max(window.devicePixelRatio||1,1),n=window.innerWidth/t;if(n<=900||window.innerHeight<=760){let o=N.clamp(n*.04,15,20),s=N.clamp(n*.032,14,17);i?.style.setProperty("font-size",`${o}px`,"important"),e?.style.setProperty("font-size",`${s}px`,"important"),e?.style.setProperty("line-height","1.32","important")}else i?.style.removeProperty("font-size"),e?.style.removeProperty("font-size"),e?.style.removeProperty("line-height")}Zp();window.addEventListener("resize",$p);window.addEventListener("resize",Zp);window.visualViewport&&window.visualViewport.addEventListener("resize",$p);var ca=1;function rv(i){i!==ca&&(ca=i,i===1?(_p.classList.remove("hidden-stage"),iv.classList.remove("hidden")):(_p.classList.add("hidden-stage"),iv.classList.add("hidden")),Zt.children.length>0&&(Zt.visible=i===1&&eo>.01))}var Qv=new IntersectionObserver(i=>{i.forEach(e=>{if(e.target===Jv){rv(e.isIntersecting?1:2);return}e.isIntersecting&&rv(2)})},{threshold:.45});Qv.observe(Jv);document.querySelectorAll(".stage-voices, .stage-pipeline, .stage-timeline, .stage-closing, .stage-results, #stageObjective, #stageRoomContainer").forEach(i=>Qv.observe(i));var st=new Mo,Ks=.7;st.fog=new Pa(j.door?.fog??658970,0);var Wu=mn(),Te=new _t(j.camera.fov,Wu.width/Wu.height,.1,100);Te.position.set(j.camera.x,j.camera.y,j.camera.z);Te.lookAt(0,.95,-.25);var Ye=null,_c=/HeadlessChrome|Headless/.test(navigator.userAgent),eM=typeof navigator.cpuPerformance=="number"?navigator.cpuPerformance:0,Xu=typeof navigator.deviceMemory=="number"&&navigator.deviceMemory<=4||eM===1,Pi=Math.min(window.devicePixelRatio||1,Xu?1:1.25),Nn=Pi,la=!1,tM=0;try{Ye=new La({canvas:lc,antialias:!Xu,alpha:!0,powerPreference:"high-performance"}),Ye.setPixelRatio(Nn),Ye.setSize(Wu.width,Wu.height),Ye.outputColorSpace=et,Ye.toneMapping=Ac,Ye.toneMappingExposure=j.exposure,Ye.shadowMap.enabled=!1,Ye.debug.checkShaderErrors=pa}catch{Ye=null}Ye||(document.getElementById("loadPhase")?xc(X("Tu dispositivo no soporta WebGL. Se muestra una versi\xF3n simplificada.")):Yi.innerHTML='<span style="opacity:.9">'+X("Tu dispositivo no soporta WebGL. Se muestra una versi\xF3n simplificada.")+"</span>",$v=!0);Ye&&(lc.addEventListener("webglcontextlost",i=>{i.preventDefault(),!la&&(document.getElementById("loadPhase")?xc(X("Conexi\xF3n WebGL perdida. Recargue la p\xE1gina.")):Yi.innerHTML='<span style="opacity:.9">'+X("Conexi\xF3n WebGL perdida. Recargue la p\xE1gina.")+"</span>",Yi.style.display="flex")},!1),lc.addEventListener("webglcontextrestored",()=>{la||window.location.reload()},!1));var yp="",Jp=!1,Fw=/intel.*(hd graphics|uhd graphics|iris.{0,6}(xe|plus|pro)|gen[5-9])|adreno.*\b(3\d\d|4\d\d|5[01]\d|6[01]\d|64\d)\b|powervr|mali-t\d{2}|swiftshader|llvmpipe/i;if(Ye)try{let i=Ye.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");e&&(yp=String(i.getParameter(e.UNMASKED_RENDERER_WEBGL)||"")),Jp=Fw.test(yp)}catch{}if(Jp&&!_c){Pi=Math.min(Pi,1),Nn=Pi;let i=mn();Ye.setPixelRatio(Nn),Ye.setSize(i.width,i.height,!1)}Ye&&typeof navigator.getBattery=="function"&&!_c&&navigator.getBattery().then(i=>{i&&!i.charging&&i.level<=.2&&Pi>1&&(Pi=Math.min(Pi,1),Yp(Math.min(Nn,Pi)))}).catch(()=>{});window.__D3_PERF={get gpu(){return yp},get tier(){return Ye?Jp||Xu?"lite":"high":"none"},lowMem:Xu,cpuTier:eM,headless:_c,get armed(){return gc},get frames(){return DM},get samples(){return Io.length},get dpr(){return Nn},get cap(){return Pi},get poster(){return la},get avgMs(){return tM}};if(Ye){let i=new Hr(Ye);st.environment=i.fromScene(new Zl,.04).texture,i.dispose()}var ov=["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","bumpMap","alphaMap","displacementMap","lightMap","envMap"],sv=new Set,Bw=0,_u=null,Vi=null,Ep=!1,Js=!1,Qs=new Set,qu=!1,vp=[],Ii=()=>new Promise(i=>setTimeout(i,0));function nM(i){if(!Ye)return Promise.resolve();let e=i?.root||null;return qu?(e?Qs.add(e):Js=!0,Vi||(Vi=iM(),Vi)):(e?Qs.add(e):Js=!0,new Promise(t=>{vp.push(t)}))}async function iM(){do{let i=Js;Js=!1;let e=i?[]:[...Qs];Qs.clear();try{await Ow(i?[null]:e)}catch(t){console.warn("Precalentado de la escena incompleto:",t)}}while(Js||Qs.size);Vi=null}async function Ow(i){for(let e of i)await kw(e),await Ii()}function Hw(){if(qu)return Vi||Promise.resolve();qu=!0,Js=!0,Qs.clear(),Vi||(Vi=iM());let i=vp;return vp=[],Vi.then(()=>i.forEach(e=>e())),Vi}async function zw(i,e){let t=Zt.children.filter(s=>s.isLight);_u=t.map(s=>[s,s.visible]);let n=ki?ki.visible:null,r=n===null?[{door:!0,coin:!0}]:[...n===!1?[{door:!1,coin:!0}]:[],{door:!0,coin:!0},{door:!0,coin:!1},{door:!1,coin:!1,figuresOnly:!0}],o=[];try{Ep=!0;for(let a of r){if(e&&a.figuresOnly&&e!==mt.group)continue;ki&&(ki.visible=a.door);for(let l=0;l<t.length;l++)t[l].visible=a.coin;let c=a.figuresOnly?mt.group:e||st;o.push(Ye.compileAsync(c,Te,st)),c.traverse(l=>{let u=Array.isArray(l.material)?l.material:l.material?[l.material]:[];for(let d=0;d<u.length;d++){let h=u[d];if(!h)continue;let f=Ye.properties.get(h)?.currentProgram;f&&i.add(f)}})}await Promise.allSettled(o);let s=Ye.info?.programs;if(Array.isArray(s)){let a=0;for(;a++<500&&!s.every(c=>typeof c.isReady!="function"||c.isReady());)await Ii()}}finally{Ep=!1,ki&&(ki.visible=n);for(let s=0;s<_u.length;s++)_u[s][0].visible=_u[s][1]}}async function kw(i){let e=`warmUpScene ${++Bw}`;try{performance.mark(`${e} start`)}catch{}let t=[],n=new Set;try{st.traverse(o=>{let s=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let a=0;a<s.length;a++){let c=s[a];c&&c.transparent&&c.side===Ft&&c.forceSinglePass===!1&&(t.push(c),c.forceSinglePass=!0)}}),await Ii(),await zw(n,i);for(let o of n){try{o.getUniforms()}catch{}await Ii()}let r=[];(i||st).traverse(o=>{let s=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let a=0;a<s.length;a++){let c=s[a];if(c)for(let l=0;l<ov.length;l++){let u=c[ov[l]];!u||!u.isTexture||sv.has(u.uuid)||(sv.add(u.uuid),r.push(u))}}});for(let o=0;o<r.length;o++)Ye.initTexture(r[o]),o%4===3&&await Ii()}catch(r){console.warn("Precalentado de la escena incompleto:",r)}finally{for(let r=0;r<t.length;r++)t[r].forceSinglePass=!1;try{performance.mark(`${e} end`),performance.measure("warmUpScene",`${e} start`,`${e} end`)}catch{}}}var Et=j.lights,rM=new Xa(Et.ambient.color,Et.ambient.intensity);st.add(rM);var Qp=new wi(Et.key.color,Et.key.intensity);Qp.position.set(Et.key.x,Et.key.y,Et.key.z);var em=new wi(Et.fill.color,Et.fill.intensity);em.position.set(Et.fill.x,Et.fill.y,Et.fill.z);var tm=new wi(Et.rim.color,Et.rim.intensity);tm.position.set(Et.rim.x,Et.rim.y,Et.rim.z);var nm=new wi(Et.front.color,Et.front.intensity);nm.position.set(Et.front.x,Et.front.y,Et.front.z);st.add(Qp,em,tm,nm);var oM=new ii(16773576,.4,8);st.add(oM);var $s=new Us,Gw="https://www.gstatic.com/draco/versioned/decoders/1.5.6/",Vw="https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/",Jf=i=>($s.dispose(),$s.decoderPending=null,$s.setDecoderPath(i),$s.preload().decoderPending);Jf("js/vendor/draco/").catch(()=>(console.warn("Draco local no disponible \u2014 usando CDN gstatic"),Jf(Gw))).catch(()=>(console.warn("Draco CDN primario no disponible \u2014 usando mirror jsDelivr"),Jf(Vw))).catch(i=>console.warn("Ning\xFAn decodificador Draco disponible:",i));var mt=aE(st,{dracoLoader:$s,debug:pa,onReady:()=>setTimeout(()=>nM({root:mt.group}),0)}),ea=new gr(16767400,0,9,.55,.62,1.4);ea.position.set(0,2.8,-3);var rd=new ze;rd.position.set(0,.6,-4.8);ea.target=rd;st.add(ea);st.add(rd);var ac=new ii(10466520,0,8,1.8);ac.position.set(-2.4,1.4,-2.4);st.add(ac);var Li=[];function Ww(){let i=j.door.spots,e=new St;e.name="doorLights";let t=o=>{let s=new gr(o.color,o.intensity,o.distance,o.angle,o.penumbra,o.decay);s.position.set(o.x,o.y,o.z);let a=new ze;return a.position.set(o.tx,o.ty,o.tz),s.target=a,e.add(s),e.add(a),Li.push(s),s};t(i.key),t(i.rim),t(i.under);let n=new gr(16769712,9,0,.62,.9,1.4);n.position.set(0,1.3,4.4);let r=new ze;return r.position.set(0,.6,-.4),n.target=r,e.add(n),e.add(r),Li.push(n),st.add(e),e.visible=!1,e}var ki=Ww(),od=document.createElement("canvas");od.width=256;od.height=256;var im=od.getContext("2d"),sd=im.createRadialGradient(128,128,0,128,128,128);sd.addColorStop(0,"rgba(0, 0, 0, 0.9)");sd.addColorStop(.4,"rgba(0, 0, 0, 0.5)");sd.addColorStop(1,"rgba(0, 0, 0, 0)");im.fillStyle=sd;im.fillRect(0,0,256,256);var Xw=new So(od),vr=new Le(new Or(1,1),new Ot({map:Xw,transparent:!0,opacity:.8,depthWrite:!1,blending:xa}));vr.rotation.x=-Math.PI/2;vr.position.set(0,0,0);st.add(vr);var Zt=new St;st.add(Zt);var Pu=[],Mp=null,bp=0,rm=0,ua={diameter:0,centerY:0,band:null};function qw(){return rc?Number.isFinite(rc.offsetTop)?rc.offsetTop:rc.getBoundingClientRect().top+(window.scrollY||0):NaN}function Yw(){let{width:i,height:e}=mn(),t=N.clamp(e*Hi.safeTopRatio,56,112),n=qw(),o=(Number.isFinite(n)&&n>0&&n<e*1.5?n:e*.78)-Math.max(18,e*Hi.gapRatio);return{w:i,h:e,top:t,bottom:o,height:Math.max(0,o-t)}}function om(){let i=Yw(),{w:e,h:t}=i;if(!!0){let l=N.clamp(.028*e,16,34);return{diameter:Math.min(Math.max(l*9,Math.min(e,t)*(fE()?.46:.4)),Math.min(e*.5,680),i.height>0?i.height*.82:1/0),centerY:t*.41,band:i}}let n=Math.max(Math.min(e,t)*Hi.minSizeRatio,Math.min(i.height*Hi.fillRatio,e*Hi.coinWidthRatio,t*Hi.maxSizeRatio)),r=n/2,o=i.top+r,s=i.bottom-r,a=i.top+i.height*Hi.bandAnchor,c=s>=o?N.clamp(a,o,s):(i.top+i.bottom)/2;return{diameter:n,centerY:c,band:i}}function jw(){return om().diameter}function sM(){let{height:i}=mn(),e=Math.tan(j.camera.fov*Math.PI/360),t=j.camera.z,n=i/(2*e*t);return N.clamp(jw()/(j.coin.scale*n),.25,3.4)}function aM(){let{height:i}=mn(),e=i*Hi.centerYRatio,t=Math.tan(j.camera.fov*Math.PI/360),n=i/(2*t*j.camera.z);return N.clamp(Ks+(i*.5-e)/n,.15,2.5)}function cM(){ua=om(),rm=ua.diameter,Mp&&bp&&Mp.scale.setScalar(bp*sM()),j.coin.baseY=aM()}function Kw(){return j.coin.scale*sM()}ua=om();rm=ua.diameter;j.coin.baseY=aM();var uc=new Ps;uc.onLoad=()=>{xc(X("Preparando la visualizaci\xF3n\u2026")),Pp.catch(()=>{}).then(()=>Hw()).finally(()=>{setTimeout(()=>{Kp(),NM()},Ye?300:1200)})};var Yu=()=>yE();window.addEventListener("scroll",Yu,{passive:!0});window.addEventListener("keydown",Yu);EE().then(()=>{window.removeEventListener("scroll",Yu),window.removeEventListener("keydown",Yu)});uc.onError=i=>console.warn("Error cargando recurso:",i);setTimeout(()=>{Ye&&Yi&&!Yi.classList.contains("hidden")&&xc(X("La carga est\xE1 tomando m\xE1s tiempo del esperado. Verifique su conexi\xF3n a internet."))},15e3);setTimeout(()=>{Yi&&!Yi.classList.contains("hidden")&&Kp(),NM()},3e4);var sm=new Ds(uc);sm.setDRACOLoader($s);sm.load("monedav7-draco.glb",i=>{let e=i.scene;e.rotation.y=-Math.PI/2;let t=new ut().setFromObject(e);if(!t.isEmpty()){let n=t.getCenter(new S);e.position.sub(n);let r=t.getSize(new S);bp=j.coin.scale/Math.max(r.x,r.y,r.z),Mp=e,cM()}if(e.traverse(n=>{!n.isMesh||!n.material||[n.material].flat().forEach(r=>{!r||!("metalness"in r)||(r.side=tn,r.color&&r.color.setRGB(1,1.06,1.18),r.roughness=Math.min(r.roughness??.22,1.35),r.envMapIntensity=1.1,r.needsUpdate=!0,Pu.push(r))})}),Zt.add(e),!0){let n=new ii(16767392,.55,12,1.8),r=new wi(16773852,.7);r.position.set(3.5,1.2,2),Zt.add(r),Zt.add(r.target),n.position.set(3.2,1.6,-2.6),Zt.add(n)}},void 0,i=>{Ye&&(console.error("Error cargando GLB:",i),Yi.innerHTML='<span style="opacity:.9">'+X("No se pudo cargar la moneda")+"</span>"),setTimeout(Kp,1200)});var it=new St;st.add(it);it.visible=!1;var ju=new ii(j.door?.roomLight?.color??16760435,0,16,1.8);ju.position.set(j.door?.roomLight?.x??0,j.door?.roomLight?.y??.9,j.door?.roomLight?.z??-.45);st.add(ju);var li=new St;it.add(li);var ui=null,oc=[],Mr=null,Wi=null,Do=null,qs=null,Ku=null,$u=null,Tp=[],$w=[],Sp=[],to=[],Ct={vis:-1,colorT:-1,crossT:-1,scatter:-1,exitT:-1,fade:-1};function ad(){if(!ui||!Mr)return;let i=j.door,e=mn(),t=e.width/Math.max(e.height,1),n=N.clamp(1.9/t,.78,1),r=Kw()*(i.widthVsCoin??1.4)*n,o=r/Math.max(Mr.width,.001),a=!!Wi&&ui===Wi?1:N.clamp(i.doorDepthSquash??1,.05,1),c=Mr.depth*o*a,l=Math.min(1,(i.maxDepthWorld??1/0)/Math.max(c,1e-6));li.scale.set(o,o,o*a*l),vr.scale.set(r*(i.shadowWidthMul??1.3),c*l*(i.shadowDepthMul??2.2),1)}function wp(i){return!!i&&!i.isEmpty()&&[i.min.x,i.min.y,i.min.z,i.max.x,i.max.y,i.max.z].every(e=>Number.isFinite(e))}function Zw(i){i.updateMatrixWorld(!0);let e=new ut().setFromObject(i);if(!wp(e))return null;let t=e.getCenter(new S);i.position.sub(t),i.updateMatrixWorld(!0);let n=new ut().setFromObject(i);if(!wp(n))return null;let r=n.getSize(new S);return Mr={width:Math.max(r.x,.001),depth:Math.max(r.z,.001)},ko=Math.max(r.y,.001),zo=n.min.y,da=n.max.y,ui=i,ad(),n}function lM(){let i=j.doorText;if(!i)return;let e=document.getElementById("stageObjectiveContainer"),t=document.getElementById("stageObjectiveTitle"),n=document.getElementById("stageObjectiveParagraph");e&&(i.bottomOffset&&(e.style.paddingBottom=i.bottomOffset),i.horizontalOffset&&(e.style.transform=`translateX(${i.horizontalOffset})`)),t&&(i.titleSize&&(t.style.fontSize=i.titleSize),i.gap&&(t.style.marginBottom=i.gap),t.style.color="var(--color-gold)",t.style.letterSpacing="0.34em"),n&&(i.textSize&&(n.style.fontSize=i.textSize),i.maxWidth&&(n.style.maxWidth=i.maxWidth),n.style.lineHeight="1.38",n.style.fontWeight="500"),Zp()}lM();function cd(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d");e(n,i);let r=new So(t);return r.wrapS=r.wrapT=mi,r.anisotropy=8,r.colorSpace=et,r.needsUpdate=!0,r}function Jw(){return cd(512,(i,e)=>{i.fillStyle="#243044",i.fillRect(0,0,e,e);for(let t=0;t<5200;t++){let n=.04+Math.random()*.16;i.fillStyle=Math.random()>.45?`rgba(210,224,240,${n})`:`rgba(4,8,14,${n*1.5})`,i.fillRect(Math.random()*e,Math.random()*e,1+Math.random()*4,1+Math.random()*3)}i.globalAlpha=.22;for(let t=0;t<e;t+=28)i.fillStyle=t%56===0?"#121820":"#3a4c62",i.fillRect(0,t,e,2);i.globalAlpha=1})}function Qw(){return cd(256,(i,e)=>{i.fillStyle="#1a222e",i.fillRect(0,0,e,e),i.strokeStyle="#c5b48a",i.lineWidth=9,i.lineJoin="miter",i.lineCap="square";let t=64;for(let n=0;n<e;n+=t)for(let r=0;r<e;r+=t)i.beginPath(),i.moveTo(r+8,n+18),i.lineTo(r+46,n+18),i.lineTo(r+46,n+50),i.lineTo(r+22,n+50),i.lineTo(r+22,n+34),i.lineTo(r+8,n+34),i.closePath(),i.stroke()})}function eA(){return cd(512,(i,e)=>{let t=i.createLinearGradient(0,0,e,e);t.addColorStop(0,"#f0c875"),t.addColorStop(.48,"#d8a653"),t.addColorStop(1,"#fff0b1"),i.fillStyle=t,i.fillRect(0,0,e,e);for(let n=0;n<4200;n++){let r=.025+Math.random()*.1;i.fillStyle=Math.random()>.52?`rgba(255,238,178,${r})`:`rgba(72,43,13,${r*1.2})`;let o=Math.random()*e,s=Math.random()*e;i.fillRect(o,s,1+Math.random()*2.5,3+Math.random()*16)}i.globalAlpha=.18,i.strokeStyle="#211307",i.lineWidth=1;for(let n=6;n<e;n+=18+Math.random()*8)i.beginPath(),i.moveTo(n,0),i.lineTo(n+Math.sin(n)*5,e),i.stroke();i.globalAlpha=1})}function tA(){return cd(512,(i,e)=>{let t=i.createRadialGradient(e*.5,e*.45,0,e*.5,e*.48,e*.52);t.addColorStop(0,"rgba(255, 192, 94, 0.75)"),t.addColorStop(.3,"rgba(255, 150, 46, 0.26)"),t.addColorStop(.58,"rgba(146, 76, 20, 0.08)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=t,i.fillRect(0,0,e,e)})}var Ap=Jw();Ap.repeat.set(2.4,3);var nA=eA();nA.repeat.set(1.4,4.6);var iA=Qw();iA.repeat.set(6,8);var Rp=tA();Rp.wrapS=Rp.wrapT=Wt;var Cp=new Ot({map:Rp,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Tr,toneMapped:!1}),Xi=new Le(new Or(1,1),Cp);Xi.name="doorEditorialAura";Xi.renderOrder=-5;Xi.visible=!1;it.add(Xi);var dc=[],Lp=[],Iu=[],rA=[],Du=[],av=[],Zs=[],uM=new $("#07090f"),oA=new $("#6b4f28"),sA=new $("#d9a94f"),aA=new $("#201307"),cA=new $("#2d1b08"),lA=new $("#c9973f"),uA=new $("#ffd76a"),Zu={stone:{hero:new $("#6e7d92"),meet:new $("#3a4048")},dark:{hero:new $("#4c5666"),meet:new $("#252b33")},granite:{hero:new $("#2a2724"),meet:new $("#22201e")},medal:{hero:new $("#c9973f"),meet:new $("#c9973f")}},dA=new $(13951218),hA=new $(15265526),fA=new $(7242140),pA=new $(9081763);function cv(i){return i==="stone_dark"?"dark":i==="granite"?"granite":"stone"}var Uu=null,Nu=null,Fu=null,zo=-1.15,da=1.15,ko=0;{let i=hE(),e=i.group;Do=e,e.rotation.x=-Math.PI/2,Uu=i.pivotL,Nu=i.pivotR,Fu=i.glowMat,e.updateMatrixWorld(!0);let t=new ut().setFromObject(e);if(!t.isEmpty()){let n=new ut;e.traverse(a=>{a.userData.role==="leaf"&&n.expandByObject(a)});let o=(n.isEmpty()?t:n).getCenter(new S);e.position.sub(o),e.updateMatrixWorld(!0);let s=t.getSize(new S);Mr={width:Math.max(s.x,.001),depth:Math.max(s.z,.001)},ko=Math.max(s.y,.001),zo=t.min.y-o.y,da=t.max.y-o.y,qs={footprint:Mr,localHeight:ko,bottomOffset:zo,topOffset:da},ui=e,ad(),ui=null}e.traverse(n=>{if(!n.isMesh||!n.material)return;let r=n.material;if(!("metalness"in r))return;let o=n.userData.role,s=o==="leaf",a=o==="glow",c=o==="facade",l=o==="medal",u=o==="frame",d=!!n.userData.glbMat;if(c&&rA.push(n),(n.userData.role==="interior"||n.userData.role==="glow")&&Du.push(n),s){av.includes(n)||av.push(n);let h=n.userData.matName||"";if(h!=="bronze_dark"&&!d&&(r.map=null,r.bumpMap=null,r.bumpScale=0),!n.isInstancedMesh&&h!=="bronze_dark"&&n.geometry&&!n.userData.edgeLinesAdded){let f=new Mi({color:1444611,transparent:!0,opacity:.42,depthTest:!0,depthWrite:!1}),g=new ur(new Ls(n.geometry,38),f);g.name=`${n.name}_edgeLines`,g.renderOrder=3,n.add(g),Lp.push(f),n.userData.edgeLinesAdded=!0}}if((c||u)&&n.geometry&&!n.userData.edgeLinesAdded){let h=cv(n.userData.matName||"stone"),f=h==="dark"?.22:h==="granite"?.28:.12,g=new Mi({color:h==="stone"?3945255:1117449,transparent:!0,opacity:f,depthTest:!0,depthWrite:!1}),x=new ur(new Ls(n.geometry,36),g);x.name=`${n.name}_stoneEdges`,x.renderOrder=2,n.add(x),Iu.push({m:g,baseOpacity:f}),n.userData.edgeLinesAdded=!0}if(a){r.transparent=!0,r.opacity=0,r.depthWrite=!1,r.depthTest=!0,r.side=Ft,r.blending=Tr,r.needsUpdate=!0;return}if(r.side=tn,d){r.color&&r.color.set("#ffffff"),r.vertexColors=!1;let h=(n.userData.matName||"").toLowerCase();if((h.includes("farol")||h.includes("globo"))&&(r.envMapIntensity=Math.max(r.envMapIntensity??1,1.15)),!Zs.some(g=>g.m===r)){let g=h.includes("granite")?"granite":h.includes("farol")||h.includes("placa")?"dark":"stone";Zs.push({m:r,tone:g})}oc.includes(r)||oc.push(r),to.includes(r)||to.push(r),r.needsUpdate=!0;return}if(s)if(!0){if(r.color.copy(uM),r.metalness=.12,r.roughness=.92,r.envMapIntensity=.12,r.emissive||(r.emissive=new $),r.emissive.set("#000000"),r.emissiveIntensity=0,!dc.some(h=>h.m===r)){let h=n.userData.matName||"",f=h==="bronze_dark"?"dark":h==="bronze_matte"?"base":"orn";dc.push({m:r,tone:f})}}else r.color.set("#ffd76a"),r.metalness=1,r.roughness=.22,r.envMapIntensity=1.3,r.emissive||(r.emissive=new $),r.emissive.set("#3d2508"),r.emissiveIntensity=.05;else if(l)r.color.set("#c9973f"),r.metalness=1,r.roughness=.35,r.envMapIntensity=.9,r.emissive||(r.emissive=new $),r.emissive.set("#000000"),r.emissiveIntensity=0;else if(!0){let h=cv(n.userData.matName||"stone"),f=Zu[h]||Zu.stone;r.color.copy(f.hero),r.metalness=h==="granite"?.1:.04,r.roughness=h==="granite"?.68:.86,r.map=Ap,r.bumpMap=Ap,r.bumpScale=h==="dark"?.02:.04,r.envMapIntensity=h==="granite"?.2:.26,r.emissive||(r.emissive=new $),r.emissive.set("#000000"),r.emissiveIntensity=0,Zs.some(g=>g.m===r)||Zs.push({m:r,tone:h})}else r.color.set("#0d0f16"),r.metalness=.15,r.roughness=.75,r.envMapIntensity=.3,r.emissive||(r.emissive=new $),r.emissive.set("#000000"),r.emissiveIntensity=0;r.needsUpdate=!0,oc.includes(r)||oc.push(r),to.includes(r)||to.push(r)}),it.visible=!0}var lv=new $("#2e3741"),mA=new $("#5c6874"),gA=new $("#232a32"),xA=new $("#9f6118"),_A=new $("#d9a23a"),yA=new $("#f2d16a"),EA=new $("#d6a030"),uv=new $("#090502"),dM=new $("#24251e"),vA=new $("#f1f0e7"),MA=new $("#211706"),bA=new $("#05070a"),TA=new $("#39434e");function cc(i,e,t){let n=N.clamp((t-i)/Math.max(e-i,1e-6),0,1);return n*n*(3-2*n)}function SA(i,e,t=!1,n=0){if(!t||e<-.86||e>.84||n<-.15||n>.24)return 0;let r=cc(-.86,-.72,e)*(1-cc(.74,.86,e));return N.clamp(.86+.14*r,0,1)}function wA(i,e=!1,t=new $){let n=i.x,r=i.y,o=i.z,s=Math.abs(n),a=r<-.62||r<-.48&&s>.42,c=r>.82,l=s>.47&&s<.86&&r>-.64&&r<.84,u=SA(n,r,e,o);if(e){let h=N.clamp(.42+.34*(r+.85)/1.7+(n>0?.03:0),0,.86);t.copy(xA).lerp(_A,h),t.lerp(EA,.16),t.lerp(yA,.16+.1*u);let f=(1-cc(0,.035,s))*cc(-.7,-.54,r)*(1-cc(.64,.82,r));return t.lerp(uv,f*.18),.94}let d=N.clamp(.24+.18*(r+.9)/1.8+.05*(1-Math.min(s,1)),0,.46);return t.copy(lv).lerp(mA,d),u>.01&&t.lerp(TA,.62),l&&t.lerp(lv,.38),c&&t.lerp(uv,.3),a&&t.lerp(gA,.78),u>.01?.16:.08}function AA(i="frame"){let e=new sn({color:dM.clone(),vertexColors:!0,metalness:.1,roughness:.82,envMapIntensity:.72,emissive:0,emissiveIntensity:0,transparent:!0,opacity:0,depthWrite:!0,side:Ft});return e.userData.bcchKind=i,e.customProgramCacheKey=()=>`bcch-door-openable-recolor-v16-${i}`,e}function yu(i,e=0,t=0){if(!i.length)return null;let n=new Map;for(let o of i){let s=o[0].mat;n.has(s)||n.set(s,[]),n.get(s).push(o)}let r=o=>{let s=!!o[0]?.mat?.map,a=new Float32Array(o.length*9),c=new Float32Array(o.length*9),l=new Float32Array(o.length*6),u=s?null:new Float32Array(o.length*9),d=new Float32Array(o.length*3),h=!1,f=0,g=0,x=0,p=0,m=0;for(let _ of o)for(let v of _)a[f++]=v.x-e,a[f++]=v.y,a[f++]=v.z-t,c[g++]=v.nx,c[g++]=v.ny,c[g++]=v.nz,v.uv?(l[x++]=v.uv.u,l[x++]=v.uv.v,h=!0):(l[x++]=0,l[x++]=0),u&&(u[p++]=v.r,u[p++]=v.g,u[p++]=v.b),d[m++]=v.mask;let y=new Ve;return y.setAttribute("position",new Ce(a,3)),y.setAttribute("normal",new Ce(c,3)),h&&y.setAttribute("uv",new Ce(l,2)),u&&y.setAttribute("color",new Ce(u,3)),y.setAttribute("bcchDoorMask",new Ce(d,1)),y.computeBoundingSphere(),y};if(n.size===1){let[o,s]=[...n.entries()][0];return{geometry:r(s),material:o}}return[...n.entries()].map(([o,s])=>({geometry:r(s),material:o}))}function RA(i,e){i.transparent=!0,(i.opacity===void 0||i.opacity===1)&&(i.opacity=0),i.depthWrite=!0,i.userData.bcchKind=e,i.userData.bcchIsGlb=!!i.userData.bcchIsGlb||i.userData.bcchFromGlb===!0,i.needsUpdate=!0}function CA(i,e){let t=i&&/globo/i.test(i.name||""),n=i&&(e==="leaf"||t)?i.clone():i||AA(e);if(n.userData.bcchFromGlb=!!i,RA(n,e),i){n.color&&n.color.set("#ffffff"),n.vertexColors=!1,n.envMapIntensity=Math.max(n.envMapIntensity??1,1.15);let r=(n.name||"").toLowerCase();if(r==="globo")n.emissive&&n.emissive.set("#ffe7bc"),n.emissiveIntensity=3.2,n.envMapIntensity=1.4;else if(n.metalness>=.9){let o={"material.002":.31,laton_farol:.4,perlas:.3}[r];n.roughness=o??.3,n.metalness=.35,n.envMapIntensity=2,n.emissive&&(n.emissive.set("#2a1a05"),n.emissiveIntensity=0)}n.needsUpdate=!0}return n}function LA(i,e,t){if(t&&e==="leaf"&&i.color&&(i.userData.litColor=new $("#e8b45a"),i.userData.litEnv=2,i.userData.litEmissive=new $("#3a2408"),i.userData.litEmissiveIntensity=.5,i.color.set("#2a1c0d"),i.envMapIntensity=.4,i.emissive&&(i.emissive.set("#1a0f04"),i.emissiveIntensity=.12)),t&&e==="frame"&&i.color){let n=(i.name||"").toLowerCase();n.includes("farol")||n.includes("globo")||n.includes("laton")||(i.userData.litColor=new $("#ffffff"),i.userData.litEnv=Math.max(i.envMapIntensity??1,1.15),i.color.setRGB(.3,.3,.3),i.envMapIntensity=.32)}}function PA(i,e,t,n){if(e.attributes.position?.count>0){let r=n==="leaf"||n==="medal",o=new Mi({color:r?1181699:328707,transparent:!0,opacity:0,depthTest:!0,depthWrite:!1}),s=new ur(new Ls(e,r?26:34),o);s.name=`${t}_edgeLines`,s.renderOrder=6,i.add(s),Sp.push({m:o,baseOpacity:r?.22:.15,kind:n})}}function IA(i,e,t="frame",n=null){if(!i)return null;let r=CA(n,t),o=new Le(i,r);return o.name=e,o.renderOrder=5,LA(r,t,n),o.userData.role=t==="frame"?"frame":t,o.userData.glbMat=n?n.name||"glb":null,o.userData.matName=n?n.name||"glb":o.userData.matName||"",PA(o,i,e,t),oc.push(r),Tp.push(r),t==="aperture"&&$w.push(r),o}var wn={axisX:-.0153,slabZ:[-.34,-.14],slabY:[-.9267,.8333],slabX:1,ballY:.0986,pilasterInnerX:.5053,gap:.02,splay:.06},pt=(i,e,t,n,r,o,s,a)=>({x:i,y:e,z:t,nx:n,ny:r,nz:o,uv:s||null,mat:a,r:0,g:0,b:0,mask:0}),Eu=new S,vu=new S,DA=i=>Math.abs(i-wn.slabZ[0])<.003||Math.abs(i-wn.slabZ[1])<.003;function UA(i,e){let t=[],n=[],r=[];return i.updateMatrixWorld(!0),i.traverse(o=>{if(!o.isMesh||!o.geometry)return;let s=o.geometry,a=s.attributes.position,c=s.attributes.normal;if(!a||!c)return;let l=s.attributes.uv||null,u=new Ie().getNormalMatrix(o.matrixWorld),d=/Puerta_Izquierda/i.test(o.name),h=/Puerta_Derecha/i.test(o.name),f=o.material||null,g=s.index,x=g?g.count/3:a.count/3;for(let p=0;p<x;p++){let y=(g?[g.getX(p*3),g.getX(p*3+1),g.getX(p*3+2)]:[p*3,p*3+1,p*3+2]).map(_=>(Eu.fromBufferAttribute(a,_).applyMatrix4(o.matrixWorld).sub(e),vu.fromBufferAttribute(c,_).applyMatrix3(u).normalize(),pt(Eu.x,Eu.y,Eu.z,vu.x,vu.y,vu.z,l?{u:l.getX(_),v:l.getY(_)}:null,f)));if(d){n.push(y);continue}if(h){r.push(y);continue}y.every(_=>DA(_.z))||t.push(y)}}),{staticTris:t,leftTris:n,rightTris:r}}function NA(i){let e=(r,o)=>{let s=r.map(a=>a[o]);return Math.max(...s)-Math.min(...s)},t=(r,o)=>{let s=1/0,a=-1/0,c=[];for(let u of r)if(o(u)){c.push(u);for(let d of u)s=Math.min(s,d.x),a=Math.max(a,d.x)}if(!c.length)return 0;let l=-(s+a)*.5;if(Math.abs(l)>1e-4)for(let u of c)for(let d of u)d.x+=l;return l};return{cornice:t(i,r=>r.every(o=>o.y>=wn.slabY[1]+.002)&&(e(r,"x")>.5||e(r,"z")>.5)),capitals:t(i,r=>r.every(o=>o.y>=.629&&o.y<=.845&&Math.abs(o.x)<.53)),steps:t(i,r=>r.every(o=>o.y<=-.7028&&o.z>=-.27))}}function dv(i,e){let t=e<0?1/0:-1/0;for(let n of i)for(let r of n)Math.abs(r.y-wn.ballY)<.07||(t=e<0?Math.min(t,r.x):Math.max(t,r.x));return t}function hv(i,e,t){let n=[],r=[];for(let o of i)(o.some(a=>t<0?a.x<e-1e-4:a.x>e+1e-4)?r:n).push(o);return{keep:n,medal:r}}function fv(i,e,t,n){let r=new ut;r.makeEmpty();for(let E of e)for(let T of E)r.expandByPoint(HA.set(T.x,T.y,T.z));if(r.isEmpty())return;let o=r.getSize(new S),s=Math.min(o.x,o.y)*.5,a=Math.max(o.z,.02),c=(r.min.y+r.max.y)*.5,l=t<0?n.edgeL+n.leaves-wn.gap:n.edgeR+n.leaves+wn.gap,u=t*wn.pilasterInnerX,d=(l+u)*.5,h=wn.slabZ[1],f=h+a,g=28,x=E=>Array.from({length:g},(T,D)=>{let O=D/g*Math.PI*2;return new S(d+Math.cos(O)*s,c+Math.sin(O)*s,E)}),p=x(f),m=x(h),y=new S(d,c,f),_=new S(d,c,h),v=new S(0,0,1),C=new S(0,0,-1);for(let E=0;E<g;E++){let T=(E+1)%g;i.push([pt(y.x,y.y,y.z,v.x,v.y,v.z),pt(p[E].x,p[E].y,p[E].z,v.x,v.y,v.z),pt(p[T].x,p[T].y,p[T].z,v.x,v.y,v.z)]),i.push([pt(_.x,_.y,_.z,C.x,C.y,C.z),pt(m[T].x,m[T].y,m[T].z,C.x,C.y,C.z),pt(m[E].x,m[E].y,m[E].z,C.x,C.y,C.z)]);let D=new S(p[E].x-d,p[E].y-c,0).normalize(),O=new S(p[T].x-d,p[T].y-c,0).normalize();i.push([pt(m[E].x,m[E].y,m[E].z,D.x,D.y,D.z),pt(p[T].x,p[T].y,p[T].z,O.x,O.y,O.z),pt(p[E].x,p[E].y,p[E].z,D.x,D.y,D.z)]),i.push([pt(m[E].x,m[E].y,m[E].z,D.x,D.y,D.z),pt(m[T].x,m[T].y,m[T].z,O.x,O.y,O.z),pt(p[T].x,p[T].y,p[T].z,O.x,O.y,O.z)])}let w=f+a*.35,A=x(w).map(E=>E.sub(new S(d,c,0)).multiplyScalar(.55).add(new S(d,c,0))),L=new S(d,c,w);for(let E=0;E<g;E++){let T=(E+1)%g;i.push([pt(L.x,L.y,L.z,v.x,v.y,v.z),pt(A[E].x,A[E].y,A[E].z,v.x,v.y,v.z),pt(A[T].x,A[T].y,A[T].z,v.x,v.y,v.z)]);let D=new S(A[E].x-d,A[E].y-c,0).normalize(),O=new S(A[T].x-d,A[T].y-c,0).normalize(),ne=new S(A[E].x,A[E].y,f),P=new S(A[T].x,A[T].y,f);i.push([pt(ne.x,ne.y,ne.z,D.x,D.y,D.z),pt(A[T].x,A[T].y,A[T].z,O.x,O.y,O.z),pt(A[E].x,A[E].y,A[E].z,D.x,D.y,D.z)]),i.push([pt(ne.x,ne.y,ne.z,D.x,D.y,D.z),pt(P.x,P.y,P.z,O.x,O.y,O.z),pt(A[T].x,A[T].y,A[T].z,O.x,O.y,O.z)])}}function FA(i,e,t){let n=dv(i,-1),r=dv(e,1),o=hv(i,n,-1),s=hv(e,r,1);i.length=0,i.push(...o.keep),e.length=0,e.push(...s.keep);let a=[];t.leaves=-(n+r)*.5;let c={edgeL:n,edgeR:r,leaves:t.leaves};fv(a,o.medal,-1,c),fv(a,s.medal,1,c);for(let f of[i,e])for(let g of f)for(let x of g)x.x+=t.leaves;n+=t.leaves,r+=t.leaves;let l=1/0,u=-1/0;for(let f of[i,e])for(let g of f)for(let x of g)l=Math.min(l,x.z),u=Math.max(u,x.y);let d=n-wn.gap,h=r+wn.gap;return{edgeL:n,edgeR:r,backZ:l,top:u,openL:d,openR:h,medalTris:a,shifts:t}}function BA(i,e,t){let n=i,r=e,o=new ze,s=new ze;return o.name="Puerta_bcch_LeftPivot",s.name="Puerta_bcch_RightPivot",o.position.set(n,0,t),s.position.set(r,0,t),o.userData.openSign=1,s.userData.openSign=-1,{pivotL:o,pivotR:s}}function OA(i,e){let t=wn.splay,n=e.openL,r=e.openR,[o,s]=wn.slabZ,[a,c]=wn.slabY,l=wn.slabX,u=(h,f,g,x)=>{let p=[h,f,g,x].map(y=>new S(...y)),m=new S().crossVectors(new S().subVectors(p[1],p[0]),new S().subVectors(p[2],p[0])).normalize();i.push([pt(p[0].x,p[0].y,p[0].z,m.x,m.y,m.z),pt(p[1].x,p[1].y,p[1].z,m.x,m.y,m.z),pt(p[2].x,p[2].y,p[2].z,m.x,m.y,m.z)],[pt(p[0].x,p[0].y,p[0].z,m.x,m.y,m.z),pt(p[2].x,p[2].y,p[2].z,m.x,m.y,m.z),pt(p[3].x,p[3].y,p[3].z,m.x,m.y,m.z)])},d=h=>{let f=h*l,g=h<0?n:r,x=g+h*t,p=[f,s],m=[g,s],y=[x,o],_=[f,o],v=(C,w)=>h<0?u([C[0],a,C[1]],[w[0],a,w[1]],[w[0],c,w[1]],[C[0],c,C[1]]):u([w[0],a,w[1]],[C[0],a,C[1]],[C[0],c,C[1]],[w[0],c,w[1]]);v(p,m),v(m,y),v(y,_),v(_,p),h<0?(u([p[0],c,p[1]],[m[0],c,m[1]],[y[0],c,y[1]],[_[0],c,_[1]]),u([_[0],a,_[1]],[y[0],a,y[1]],[m[0],a,m[1]],[p[0],a,p[1]])):(u([m[0],c,m[1]],[p[0],c,p[1]],[_[0],c,_[1]],[y[0],c,y[1]]),u([y[0],a,y[1]],[_[0],a,_[1]],[p[0],a,p[1]],[m[0],a,m[1]]))};d(-1),d(1),u([n-t,a,o],[r+t,a,o],[r,a,s],[n,a,s])}var pv=2e4,Mu=new $,HA=new S;async function zA(i,e,t,n){let r=async(o,s)=>{for(let a=0;a<o.length;a+=pv){let c=Math.min(a+pv,o.length);for(let l=a;l<c;l++){let u=o[l];for(let d=0;d<u.length;d++){let h=u[d];h.mask=wA(h,s,Mu),h.r=Mu.r,h.g=Mu.g,h.b=Mu.b}}c<o.length&&await Ii()}};await r(i,!1),await r(e,!0),await r(t,!0),await r(n,!0)}function bu(i,e,t){if(!i)return[];let n=Array.isArray(i)?i:[i];return n.map((r,o)=>IA(r.geometry,n.length>1?`${e}_${o}`:e,t,r.material)).filter(Boolean)}async function kA(i,e,t,n){let{staticTris:r,leftTris:o,rightTris:s,medalTris:a,leaves:c}=n,l=c.edgeL,u=c.edgeR,d=c.backZ,h=bu(yu(r),"Puerta_bcch_frame","frame");await Ii();let f=bu(yu(o,l,d),"Puerta_bcch_left_leaf","leaf");await Ii();let g=bu(yu(s,u,d),"Puerta_bcch_right_leaf","leaf");await Ii();let x=bu(yu(a),"Puerta_bcch_medals","medal");for(let p of h)i.add(p);for(let p of x)i.add(p);for(let p of f)e.add(p);for(let p of g)t.add(p);i.add(e,t)}async function GA(i,e,t){if(!wp(t))throw new Error("El GLB de la puerta no contiene geometr\xEDa utilizable");let n=new St;n.name="Puerta_bcch_Openable";let r=e.clone();r.x+=wn.axisX,i.updateMatrixWorld(!0);let{staticTris:o,leftTris:s,rightTris:a}=UA(i,r);if(!s.length||!a.length)throw new Error("El GLB de la puerta no contiene las dos hojas");await Ii();let c=NA(o),l=FA(s,a,c);OA(o,l),await Ii(),await zA(o,s,a,l.medalTris);let{pivotL:u,pivotR:d}=BA(l.edgeL,l.edgeR,l.backZ);return await kA(n,u,d,{staticTris:o,leftTris:s,rightTris:a,medalTris:l.medalTris,leaves:l}),n.add(u,d),Ku=u,$u=d,n.userData.bcchDoor={hingeL:l.edgeL,hingeR:l.edgeR,hingeZ:l.backZ,edgeL:l.edgeL,edgeR:l.edgeR,leafTop:l.top,openL:l.openL,openR:l.openR,shifts:c},n}var Bu="puerta-v7b-fix.glb";console.info("[puerta] cargando GLB \u2192",Bu,"\xB7 build","2026-12-29T17:00");var Pp=Promise.resolve();function mv(){return Do?(Wi&&(li.remove(Wi),Wi=null),Ku=null,$u=null,qs&&(Mr=qs.footprint,ko=qs.localHeight,zo=qs.bottomOffset,da=qs.topOffset),Do.parent||li.add(Do),ui=Do,ad(),Ct.vis=-1,Ct.colorT=-1,Ct.crossT=-1,Ct.scatter=-1,Ct.exitT=-1,Ct.fade=-1,qu?nM({root:li}):Promise.resolve()):Promise.resolve()}sm.load(Bu,i=>{let e=new ut().setFromObject(i.scene),t=e.getCenter(new S);Pp=GA(i.scene,t,e).then(n=>{n.visible=!1,Wi=n;let r=Zw(n);if(!r||r.isEmpty())throw new Error("El GLB de la puerta no contiene geometr\xEDa utilizable");li.add(n),Ct.vis=-1,Ct.colorT=-1,Ct.crossT=-1,Ct.scatter=-1,Ct.exitT=-1,Ct.fade=-1,it.visible=!0}).catch(n=>(console.warn("No se pudo construir "+Bu+"; se usa la puerta procedural:",n),mv()))},void 0,i=>{console.warn("No se pudo cargar "+Bu+"; se usa la puerta procedural:",i),Pp=mv()});var VA=new Ya,Lo=j.coin,Qf=-1,hM=0,fM=0,hc=0,ha=0,pM=0,mM=0,ld=!1,Ip=0,Dp=0,Ju=0,Qu=0;function am(i,e){let t=mn();hM=i/t.width*2-1,fM=e/t.height*2-1,ld&&(Ju+=(i-Ip)*.005,Qu+=(e-Dp)*.005,Ip=i,Dp=e)}function ud(i,e){ld=!0,Ip=i,Dp=e,ca===1&&(document.body.style.cursor="grabbing")}function dd(){ld=!1,document.body.style.cursor==="grabbing"&&(document.body.style.cursor="")}var cm=i=>!!(i.target&&i.target.closest&&i.target.closest("a, button, .signal-card, #quotePanel, #timelineContainer, .closing-cta, .jargon-term, .voice-explorer, .voice-card, .voice-detail, .voice-profile-panel"));window.addEventListener("pointermove",i=>{i.pointerType==="touch"||cm(i)||(pM=i.clientX,mM=i.clientY,am(i.clientX,i.clientY))});var Qr=null;window.addEventListener("pointerdown",i=>{if(!cm(i)){if(i.pointerType==="touch"){Qr={id:i.pointerId,x:i.clientX,y:i.clientY,at:performance.now()};return}ud(i.clientX,i.clientY,i)}});window.addEventListener("pointerup",i=>{if(Qr&&i.pointerType==="touch"&&i.pointerId===Qr.id){let e=i.clientX-Qr.x,t=i.clientY-Qr.y,n=e*e+t*t<100&&performance.now()-Qr.at<600;Qr=null,n&&!cm(i)&&ud(i.clientX,i.clientY,i)}dd()});window.addEventListener("pointercancel",()=>{Qr=null,dd()});window.addEventListener("blur",dd);document.addEventListener("visibilitychange",dd);var Tu=new S,_n=(window.QUOTES||[]).slice(),Xn=new St;st.add(Xn);var gM=Math.max(_n.length,0),An=gM||1,Ou=new Float32Array(An*3),ta=new Float32Array(An*3),na=new Float32Array(An*3),ia=new Float32Array(An*3),ra=new Float32Array(An*3),Gi=new Float32Array(An*3),gv=new Int16Array(An),xv=new Int16Array(An),no=j.room?.swarm??{},Tn=j.door?.funnel??null,ed=Tn?new Float32Array(An*2):null,Vn=Tn?new S:null,_v=Tn?new Ee:null,yv=new S,ep=new Float32Array(An).fill(1),lm=new $(16766826),um=new $(9090296),dm=new $(13620964);function hm(i,e){if(!e||e===1)return i;let t=.299*i.r+.587*i.g+.114*i.b;return new $(N.clamp(t+(i.r-t)*e,0,1),N.clamp(t+(i.g-t)*e,0,1),N.clamp(t+(i.b-t)*e,0,1))}var WA=hm(lm,no.chroma),XA=hm(um,no.chroma),qA=hm(dm,no.chroma);for(let i=0;i<An;i++){let e=_n[i],t=e?e.label:"neutral",n=qA;t==="hawkish"?n=WA:t==="dovish"&&(n=XA),Gi[i*3+0]=n.r,Gi[i*3+1]=n.g,Gi[i*3+2]=n.b;let r=i/An*Math.PI*2+(Pt(i,1)-.5)*.5,o=2.1+Pt(i,2)*1.5,s=(Pt(i,3)-.5)*1.6,a=Math.cos(r)*o,c=s,l=Math.sin(r)*o;ta[i*3+0]=a,ta[i*3+1]=c,ta[i*3+2]=l,Ou[i*3+0]=a,Ou[i*3+1]=c,Ou[i*3+2]=l;let u=Pt(i,4)*Math.PI*2,d=3.8+Pt(i,5)*5.5;na[i*3+0]=Math.cos(u)*d,na[i*3+1]=(Pt(i,6)-.5)*6.5,na[i*3+2]=(Pt(i,7)-.5)*4.5-1,Tn&&(ed[i*2]=(Tn.cx??0)+(Pt(i,8)-.5)*2*(Tn.halfW??.42),ed[i*2+1]=(Tn.cy??1.3)+(Pt(i,9)-.5)*2*(Tn.halfH??.85))}var _r=Za();if(_r){let i=du(),e=i?(_r.neutral/i*100).toFixed(1).replace(".",Ai):null,t={filas:at(_r.filas),filasValidas:i?at(i):null,relevantesAnalizables:_r.relevantesAnalizables==null?null:at(_r.relevantesAnalizables),irrelevantesAnalizables:_r.irrelevantesAnalizables==null?null:at(_r.irrelevantesAnalizables),reuniones:at(_r.reuniones),actores:at(_r.actores),anios:String(Yf.length),neutralPct:e?`${e}\u2009%`:null};document.querySelectorAll("[data-corpus-stat]").forEach(n=>{let r=t[n.dataset.corpusStat];r&&(n.textContent=r)})}function YA(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.85)"),t.addColorStop(.7,"rgba(255,255,255,0.2)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle="#fff",e.fillRect(0,0,64,64),e.globalCompositeOperation="destination-in",e.fillStyle=t,e.fillRect(0,0,64,64);let n=new So(i);return n.colorSpace=et,n}var tp=null;function hd(){return tp||(tp=YA()),tp}var br=new Ve;br.setAttribute("position",new Ce(Ou,3));br.setAttribute("color",new Ce(new Float32Array(Gi),3));br.boundingSphere=new Tt(new S,12);var xM=.14,fm=new dr({size:xM,sizeAttenuation:!0,vertexColors:!0,map:hd(),transparent:!0,alphaTest:.06,opacity:.82,blending:Tr,depthTest:!0,depthWrite:!1,fog:!1}),_M=new Bi(br,fm);Xn.add(_M);var Kr={roomWarm:-1,voiceFocusMix:-1,quoteStageMix:-1,focusName:null,activeQuoteIndex:-1},Sn=j.room?.orbit??{},Bo=Math.max(0,Sn.count??12),Oo=Math.max(2,Sn.trail??58),yc=Bo*Oo,Up=[];{let i={hawkish:[],dovish:[],neutral:[]};_n.forEach((t,n)=>{let r=["hawkish","dovish","neutral"].includes(t?.label)?t.label:"neutral";i[r].push(n)});let e=["hawkish","dovish","neutral"];for(let t=0;Up.length<Bo&&t<Bo*3;t++){let n=i[e[t%3]];if(!n.length)continue;let r=Math.floor(t/3),o=n[Math.round((r+.5)*(n.length/Math.max(1,Math.ceil(Bo/3))))%n.length];o!=null&&Up.push(o)}}var di=new St;di.name="roomOrbitals";di.position.set(j.room?.figure?.x??0,0,j.room?.figure?.z??-4.8);di.visible=!1;st.add(di);var Go=Up.map((i,e)=>{let t=Sn.minRadius??.46,n=t+Pt(e,11)*((Sn.maxRadius??.95)-t),r=N.degToRad((Pt(e,12)-.5)*2*(Sn.tilt??34));return{quoteIndex:i,radius:n,ecc:.86+Pt(e,13)*.26,y:(Sn.minY??.26)+Pt(e,14)*((Sn.maxY??1.14)-(Sn.minY??.26)),tilt:r,node:Pt(e,15)*Math.PI*2,phase:Pt(e,16)*Math.PI*2,speed:(Sn.speed??.24)/Math.pow(n/.6,1.15)*(Pt(e,17)>.5?1:-1),bob:.05+Pt(e,18)*.07}}),Hu=new Float32Array(yc*3),zu=new Float32Array(yc*3),Np=new Float32Array(yc),Fp=new Float32Array(yc),yM=new Float32Array(yc);Go.forEach((i,e)=>{let t=_n[i.quoteIndex],n=["hawkish","dovish","neutral"].includes(t?.label)?t.label:"neutral",r=n==="hawkish"?lm:n==="dovish"?um:dm,o=n==="neutral"?Sn.neutralDim??.78:1;for(let s=0;s<Oo;s++){let a=e*Oo+s;if(zu[a*3+0]=r.r*o,zu[a*3+1]=r.g*o,zu[a*3+2]=r.b*o,yM[a]=e,s===0)Np[a]=Sn.headSize??.175,Fp[a]=1;else{let c=1-(s-1)/Math.max(1,Oo-2);Np[a]=(Sn.tailSize??.095)*(.34+.66*c),Fp[a]=Math.pow(c,1.65)*.72}}});var ao=new Ve;ao.setAttribute("position",new Ce(Hu,3));ao.setAttribute("aColor",new Ce(zu,3));ao.setAttribute("aSize",new Ce(Np,1));ao.setAttribute("aFade",new Ce(Fp,1));ao.setAttribute("aOwner",new Ce(yM,1));ao.boundingSphere=new Tt(new S(0,.7,0),2.4);var Vo=new cn({uniforms:{uMap:{value:hd()},uOpacity:{value:0},uScale:{value:450},uFocus:{value:-1}},vertexShader:`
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
  `,transparent:!0,depthTest:!0,depthWrite:!1,blending:Tr}),pm=new Bi(ao,Vo);pm.frustumCulled=!1;di.add(pm);var oo=110,co=new Ve,Po=new Float32Array(oo*3),ku=new Float32Array(oo*3),Bp=new Float32Array(oo),Op=new Float32Array(oo);for(let i=0;i<oo;i++){let e=lm;if(ku[i*3]=e.r,ku[i*3+1]=e.g,ku[i*3+2]=e.b,i===0)Bp[i]=.17,Op[i]=1;else{let t=1-(i-1)/Math.max(1,oo-2);Bp[i]=.095*(.34+.66*t),Op[i]=Math.pow(t,1.7)*.7}}co.setAttribute("position",new Ce(Po,3));co.setAttribute("aColor",new Ce(ku,3));co.setAttribute("aSize",new Ce(Bp,1));co.setAttribute("aFade",new Ce(Op,1));co.setAttribute("aOwner",new Ce(new Float32Array(oo).fill(-99),1));co.boundingSphere=new Tt(new S(0,1,0),14);var io=Vo.clone();io.uniforms.uMap.value=hd();io.uniforms.uOpacity.value=0;io.uniforms.uFocus.value=-1;var tc=document.getElementById("heraldBloom"),jA=document.getElementById("heraldCompanionNeutral"),KA=document.getElementById("heraldCompanionDovish"),Uo=new S,np=document.querySelector("#stagePipeline .pipe-header h2 em"),ip=document.querySelector("#stagePipeline .demo-mark--hawk"),fc=new Bi(co,io);fc.frustumCulled=!1;fc.visible=!1;st.add(fc);var Zr=28;function Ev(i,e){let t=new Ve,n=new Float32Array(Zr*3),r=new Float32Array(Zr*3),o=new Float32Array(Zr),s=new Float32Array(Zr),a=new Float32Array(Zr).fill(-99);for(let u=0;u<Zr;u++){let d=1-u/Math.max(1,Zr-1),h=u*3;r[h]=i.r,r[h+1]=i.g,r[h+2]=i.b,o[u]=u===0?.23:.085*(.35+.65*d),s[u]=u===0?1.2:Math.pow(d,1.6)*.78}t.setAttribute("position",new Ce(n,3)),t.setAttribute("aColor",new Ce(r,3)),t.setAttribute("aSize",new Ce(o,1)),t.setAttribute("aFade",new Ce(s,1)),t.setAttribute("aOwner",new Ce(a,1)),t.boundingSphere=new Tt(new S,16);let c=Vo.clone();c.uniforms.uMap.value=hd(),c.uniforms.uOpacity.value=0,c.uniforms.uFocus.value=-1;let l=new Bi(t,c);return l.frustumCulled=!1,l.visible=!1,st.add(l),{geometry:t,material:c,points:l,positions:n,head:new S,trail:new S,bloomEl:e,offset:{x:0,y:0,z:0,opacity:0},trailOffset:{x:0,y:0,z:0,opacity:0}}}var $A=[Ev(dm,jA),Ev(um,KA)],oa=0,ro=0,Hp=new S,Su=new S,yr=new S,EM=new S,zp=new S,vM=new S,pc=new S,wu=new S,Ys=new S,vv=new S,Ho=new S,sa=new S,mc=new S,MM={x:0,y:0,z:0},rp={title:{x:0,y:0},evidence:{x:0,y:0}},Au=.25,td=!1;function kp(i,e){let t=N.clamp(i,0,1);if(t<=Au){let n=N.smoothstep(t/Au,0,1),r=zf(n,Hp,vM,pc);wu.set(r.x,r.y,r.z)}else{let n=N.smoothstep((t-Au)/(1-Au),0,1),r=zf(n,pc,zp,Ys);wu.set(r.x,r.y,r.z)}return wu.add(Vf(t,MM)),e.copy(wu)}function Mv(i,e){$A.forEach((t,n)=>{let r=Wf(i,n,t.offset);if(r.opacity<=.005||e<=.005){t.points.visible=!1,t.material.uniforms.uOpacity.value=0,t.bloomEl&&(t.bloomEl.style.opacity="0");return}t.head.copy(yr).addScaledVector(sa,r.x).addScaledVector(mc,r.y).addScaledVector(Ho,r.z);for(let o=1;o<Zr;o++){let s=Xf(i,o*.0015,js),a=kf(s*.95);kp(a,t.trail);let c=Wf(s,n,t.trailOffset);t.trail.addScaledVector(sa,c.x).addScaledVector(mc,c.y).addScaledVector(Ho,c.z);let l=o*3;t.positions[l]=t.trail.x,t.positions[l+1]=t.trail.y,t.positions[l+2]=t.trail.z}if(t.positions[0]=t.head.x,t.positions[1]=t.head.y,t.positions[2]=t.head.z,t.geometry.attributes.position.needsUpdate=!0,t.material.uniforms.uOpacity.value=e*r.opacity,t.material.uniforms.uScale.value=io.uniforms.uScale.value,t.points.visible=t.material.uniforms.uOpacity.value>.01,t.bloomEl){Uo.copy(t.head).project(Te);let o=(Uo.x*.5+.5)*innerWidth,s=(.5-Uo.y*.5)*innerHeight;t.bloomEl.style.transform=`translate3d(${o.toFixed(1)}px, ${s.toFixed(1)}px, 0) scale(${(.78+r.opacity*.22).toFixed(3)})`,t.bloomEl.style.opacity=(e*r.opacity*.72).toFixed(3)}})}var ci=0,ks=0,No=1,js=1,op=null,ZA=.3,sp=new ut,si=new S,Ru=new S,bv=new S(0,.1,1.9),Gs=new S,Tv=.36;function Sv(){return 4.8}var bM=0;function fd(){if(wt)return 1;let i=document.getElementById("methodDemo");if(!i)return 1;let e=i.getBoundingClientRect(),t=e.top+window.scrollY+(e.height-window.innerHeight);return N.smoothstep(window.scrollY-t,window.innerHeight*1.3,window.innerHeight*1.7)}function Gp(){return wt?0:N.smoothstep(ci,.84,.95)*(1-fd())}function TM(){if(wt)return 0;let i=fd(),e=N.smoothstep(oa,.84,.95)*(1-i),t=N.smoothstep(ci,.84,.95)*(1-i);return Math.max(e,t)}function Vp(i){let e=mt?.figures?.get("balanza");return e?.root&&(sp.setFromObject(e.root),!sp.isEmpty())?(sp.getCenter(i),i.y-=bM,i):i.set(j.room?.figure?.x??0,1.9,j.room?.figure?.z??-4.8)}var wv=new S(-.14,.89,.125),JA=new S(-.24,.666,.07),QA=new S(-.06,.666,.07),Av=.14,e1=.12,t1=.925,SM=0,Wn=null,n1={H:{a:[1,.98,.86],b:[1,.84,.42],c:[1,.56,.16],base:[0,0,0],glow:[1,.72,.32]},D:{a:[.85,.95,1],b:[.4,.7,1],c:[.08,.3,.95],base:[0,0,0],glow:[.2,.5,1]}},i1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,r1=`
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
  }`;function o1(i){let e=n1[i],t=new cn({vertexShader:i1,fragmentShader:r1,uniforms:{uTime:{value:0},uOpacity:{value:0},uA:{value:new S(...e.a)},uB:{value:new S(...e.b)},uC:{value:new S(...e.c)},uBase:{value:new S(...e.base)},uGlow:{value:new S(...e.glow)}},transparent:!0,depthWrite:!1,blending:Tc,blendEquation:fi,blendSrc:Wo,blendDst:Wo,blendSrcAlpha:Sc,blendDstAlpha:Wo});return new Le(new Or(.15,.24),t)}function s1(i,e,t=1/0){let n=i.index?i.toNonIndexed():i,r=["position","normal","color"].filter(c=>n.attributes[c]),o={scale:{},sword:{},top:{}};r.forEach(c=>{o.scale[c]=[],o.sword[c]=[],o.top[c]=[]});let s=n.attributes.position;for(let c=0;c<s.count;c+=3){let l=(s.getX(c)+s.getX(c+1)+s.getX(c+2))/3,u=(s.getY(c)+s.getY(c+1)+s.getY(c+2))/3,d=l>=e?o.sword:u>t?o.top:o.scale;for(let h=0;h<3;h++)r.forEach(f=>{let g=n.attributes[f];for(let x=0;x<g.itemSize;x++)d[f].push(g.array[(c+h)*g.itemSize+x])})}let a=c=>{let l=new Ve;return r.forEach(u=>{let d=n.attributes[u];l.setAttribute(u,new qe(c[u],d.itemSize))}),l};return{scale:a(o.scale),sword:a(o.sword),top:a(o.top)}}function a1(i){let e=i.getObjectByName("mesh_0_1");if(!e?.geometry?.attributes?.position)return null;let t=e.parent,{scale:n,sword:r,top:o}=s1(e.geometry,e1,t1),s=new Le(n,e.material),a=new Le(r,e.material),c=new Le(o,e.material);[s,a,c].forEach(d=>{d.position.copy(e.position),d.quaternion.copy(e.quaternion),d.scale.copy(e.scale)}),t.remove(e),t.add(a),t.add(c),t.add(s);let l=new St;l.position.copy(wv),t.add(l),l.attach(s);let u=(d,h,f=0)=>{let g=o1(h);return g.position.copy(d).sub(wv).add(new S(f,.12,.05)),l.add(g),{mesh:g,phase:Math.random()*10}};return{pivot:l,flames:[u(JA,"H"),u(QA,"D",-.025)],angle:0,vel:0,last:performance.now()/1e3}}function c1(){let i=mt?.figures?.get("balanza");if(!i?.root||!Wn&&(Wn=a1(i.root),!Wn))return;let e=performance.now()/1e3,t=Math.min(.05,Math.max(0,e-Wn.last));Wn.last=e;let n=SM,r=wt?0:n===1?Av:n===2?-Av:0,o=24,s=2*.7*Math.sqrt(o);Wn.vel+=(o*(r-Wn.angle)-s*Wn.vel)*t,Wn.angle+=Wn.vel*t,Wn.pivot.rotation.z=Wn.angle;let a=[n===1||n===3?1:0,n===2||n===3?1:0];Wn.flames.forEach((c,l)=>{let u=e+c.phase,d=.92+.06*Math.sin(u*11.7)+.03*Math.sin(u*23.1),h=c.mesh.material.uniforms;h.uTime.value=u;let f=l===1?.9:.8;h.uOpacity.value+=(a[l]*f*d-h.uOpacity.value)*.15,c.mesh.visible=h.uOpacity.value>.003})}function l1(){return wt?0:N.smoothstep(ci,.84,.95)*(1-N.smoothstep(ro,.9,1))}function u1(i){i>.001?Te.setViewOffset(innerWidth,innerHeight,-i*innerWidth,0,innerWidth,innerHeight):Te.view&&Te.view.enabled&&Te.clearViewOffset()}function d1(i){let e=wt?0:N.smoothstep(i,.08,.62),t=ZA*e;["soporte","balanza"].forEach(n=>{let r=mt?.figures?.get(n);r?.root&&(r.root.rotation.y=t)})}function h1(){Vp(si),Ys.copy(si),Ys.z+=.18,Ys.y+=.02,zp.copy(pc).lerp(Ys,.5);let i=Math.min(pc.distanceTo(Ys)*.16,.55);zp.addScaledVector(Te.up,i)}function f1({time:i}){if(wt||op===null)ci=oa,ks=0;else{let p=N.clamp(i-op,0,.05),m=7,y=m*m*(oa-ci)-2*m*ks;ks+=y*p,ci+=ks*p}ks<-.001?No=js=-1:ks>.001&&(No=js=1),op=i;let e=ci;d1(e),No<0?js=-1:js=1;let t=wt?{header:1,evidence:1,camera:0,zoom:0}:fu(e);if(np&&np.style.setProperty("--sig",t.header.toFixed(3)),ip&&ip.style.setProperty("--herald-lit",t.evidence.toFixed(3)),wt||e<=5e-4||e>=.9995&&ro>=.999){fc.visible=!1,io.uniforms.uOpacity.value=0,tc&&(tc.style.opacity="0"),td=!1,Mv(0,0);return}let n=N.clamp(e/.9,0,1),r=kf(e*(.9/.86)),o=mt?mt.group.position:null,s=(j.room?.figure?.x??0)+(o?o.x:0),a=.78+(o?o.y:0),c=j.room?.figure?.z??-4.8;Hp.set(s+.16,a,c-.42),vM.set(s+.28,a+.38,c-.24),pc.set(s+.82,a+.16,c+.34);let l={x:innerWidth/2,y:innerHeight*.62},u=np?.getBoundingClientRect(),d=ip?.getBoundingClientRect();Object.assign(rp.title,qf(u,l)),Object.assign(rp.evidence,qf(d,rp.title)),h1(),kp(r,yr),Uo.copy(yr).project(Te),Ho.copy(Te.getWorldDirection(Ho)).normalize(),sa.setFromMatrixColumn(Te.matrixWorld,0).normalize(),mc.setFromMatrixColumn(Te.matrixWorld,1).normalize(),EM.subVectors(yr,Hp),td=!0;for(let p=1;p<oo;p++){let m=Xf(r,p*.0017,js);kp(m,Su);let y=p*3;Po[y]=Su.x,Po[y+1]=Su.y,Po[y+2]=Su.z}Po[0]=yr.x,Po[1]=yr.y,Po[2]=yr.z,co.attributes.position.needsUpdate=!0;let h=N.smoothstep(n,0,.06),f=1-N.smoothstep(ro,.88,1);io.uniforms.uOpacity.value=h*f,fc.visible=h*f>.01,Mv(TE(e),h*f);let g=N.lerp(.6,1,N.smoothstep(n,0,.2)),x=1-.8*N.smoothstep(r,.55,1);if(io.uniforms.uScale.value=Vo.uniforms.uScale.value*g*x,tc){Uo.copy(yr).project(Te);let p=(Uo.x*.5+.5)*innerWidth,m=(.5-Uo.y*.5)*innerHeight,y=Vf(e,MM),_=(1-.88*N.smoothstep(e,.84,.92))*(1+Math.hypot(y.x,y.z)*.55);tc.style.transform=`translate3d(${p.toFixed(1)}px, ${m.toFixed(1)}px, 0) scale(${_.toFixed(3)})`;let v=Math.pow(N.smoothstep(n,.45,1),1.3)*(1-N.smoothstep(ro,.88,1))*(1-.85*N.smoothstep(e,.84,.92));tc.style.opacity=(v*.3).toFixed(3)}}function nd(){if(!Ye)return;let i=Ye.getSize(new _e);Vo.uniforms.uScale.value=i.y*Ye.getPixelRatio()*.5}nd();var Cu=new S;function p1(i,e,t){let n=i.phase+i.speed*e,r=i.node+(Sn.precession??.028)*e,o=Math.cos(n)*i.radius,s=Math.sin(n)*i.radius*i.ecc,a=Math.cos(i.tilt),c=Math.sin(i.tilt),l=-s*c,u=s*a,d=Math.cos(r),h=Math.sin(r);return t.set(o*d+u*h,i.y+l+Math.sin(e*.5+i.phase)*i.bob,-o*h+u*d),t}var wM=0;function m1(i,e){if(wM=e,Vo.uniforms.uOpacity.value=e*(Sn.opacity??.95),x1(e>.35&&Bo>0),e<.004||Bo===0){di.visible=!1;return}di.visible=!0;let t=Sn.trailStep??.07;for(let n=0;n<Bo;n++){let r=Go[n];for(let o=0;o<Oo;o++){p1(r,i-o*t,Cu);let s=(n*Oo+o)*3;Hu[s]=Cu.x,Hu[s+1]=Cu.y,Hu[s+2]=Cu.z}}ao.attributes.position.needsUpdate=!0}var aa=document.getElementById("roomVoiceNav"),Rv=document.getElementById("roomVoiceNavList"),Cv=null,id=!1;function g1(){if(!aa||!Rv||Go.length===0)return;let i=document.createDocumentFragment();Go.forEach((e,t)=>{let n=_n[e.quoteIndex];if(!n)return;let r=document.createElement("li");r.className="room-voice-nav-item";let o=document.createElement("button");o.type="button",o.className="room-voice-btn",o.dataset.quoteIndex=String(e.quoteIndex),o.dataset.tone=n.label||"neutral";let s=n.participant||X("Participante an\xF3nimo"),a=Xr(n)||(n.year?`${X("A\xF1o")} ${n.year}`:X("fecha no especificada")),c=n.label||"neutral";o.appendChild(document.createTextNode(s));let l=document.createElement("span");l.className="room-voice-meta",l.textContent=`${a} \xB7 ${c}`,o.appendChild(l),o.setAttribute("aria-label",`${s}, ${a}, ${X("tono")} ${c}. ${X("Abrir la cita.")}`),o.addEventListener("focus",()=>{id||(Pf(e.quoteIndex),fa())}),o.addEventListener("click",()=>{Bs(e.quoteIndex),Ro.card=o,Ec(e.quoteIndex,o.getBoundingClientRect());let u=document.getElementById("quotePanelClose");u&&u.focus({preventScroll:!0})}),r.appendChild(o),i.appendChild(r)}),Rv.appendChild(i),aa.addEventListener("focusout",e=>{id||aa.contains(e.relatedTarget)||su()||(If(),fa())})}function x1(i){!aa||i===Cv||(Cv=i,!i&&aa.contains(document.activeElement)&&document.activeElement.blur(),aa.hidden=!i)}g1();function _1(){if(typeof Yr.index!="number"||Yr.index<0)return-1;for(let i=0;i<Go.length;i++)if(Go[i].quoteIndex===Yr.index)return i;return-1}var Gu=new ja,ap=new _e,cp=new S;function y1(i=1){let e=j.interaction?.hoverRadius??.075,t=Xn.scale?.x||1;Gu.params.Points.threshold=e*t*i}function AM(i,e,t=1){if(!gM)return-1;let n=mn();y1(t),ap.x=i/n.width*2-1,ap.y=-(e/n.height)*2+1,Gu.setFromCamera(ap,Te);let r=Gu.intersectObject(_M,!1),o=wM>.35&&di.visible?Gu.intersectObject(pm,!1):[];if(r.length===0&&o.length===0)return-1;let s=-1,a=1/0,c=(l,u)=>{cp.copy(l.point).project(Te);let d=(cp.x*.5+.5)*n.width,h=(-cp.y*.5+.5)*n.height,f=d-i,g=h-e,x=f*f+g*g;x<a&&(a=x,s=u)};for(let l=0;l<r.length;l++)c(r[l],r[l].index);for(let l=0;l<o.length;l++){let u=Math.floor(o[l].index/Oo),d=Go[u]?.quoteIndex;d!=null&&c(o[l],d)}return s}function E1(){let i=document.getElementById("quotePanel");if(!i)return;let e=qr(),t=Math.max(180,e.height-24);i.style.maxHeight=`${t}px`,i.classList.remove("is-compact","is-ultra-compact"),i.scrollHeight>t&&i.classList.add("is-compact"),i.scrollHeight>t&&i.classList.add("is-ultra-compact")}function RM(i){let e=document.getElementById("quotePanel");if(!e)return;E1();let t=qr(),n=e.offsetWidth||t.width*.38,r=e.offsetHeight||t.height*.34,o=Math.max(12,Math.min(t.width,t.height)*.025),s=Math.max(10,Math.min(t.width,t.height)*.018),a=N.clamp(i&&typeof i.x=="number"?i.x:pM,0,t.width),c=N.clamp(i&&typeof i.y=="number"?i.y:mM,0,t.height),l=[{name:"right",left:a+s,top:c-r/2},{name:"left",left:a-n-s,top:c-r/2},{name:"below",left:a-n/2,top:c+s},{name:"above",left:a-n/2,top:c-r-s}],u=g=>g.left>=o&&g.top>=o&&g.left+n<=t.width-o&&g.top+r<=t.height-o,d=l.find(u)||l.map(g=>({...g,overflow:Math.max(0,o-g.left)+Math.max(0,o-g.top)+Math.max(0,g.left+n-t.width+o)+Math.max(0,g.top+r-t.height+o)})).sort((g,x)=>g.overflow-x.overflow)[0],h=N.clamp(d.left,o,Math.max(o,t.width-n-o)),f=N.clamp(d.top,o,Math.max(o,t.height-r-o));e.style.left=`${h}px`,e.style.top=`${f}px`,e.style.right="auto",e.style.bottom="auto",e.dataset.placement=d.name}function Ec(i,e){let t=_n[i];if(!t)return;Yr.index=i,document.getElementById("qpWho").textContent=t.participant||X("Participante an\xF3nimo");let n=document.getElementById("qpTag");n.textContent=(t.label||"neutral").charAt(0).toUpperCase()+(t.label||"neutral").slice(1),n.className="tag "+(t.label||"neutral"),document.getElementById("qpWhen").textContent=Xr(t)||X("Fecha no especificada"),document.getElementById("qpText").textContent=Os(t.text||X("Sin texto disponible")),document.getElementById("qpYear").textContent=t.year?`${X("A\xF1o")} ${t.year}`:X("A\xF1o no especificado");let r=document.getElementById("qpScore");if(r){let d=typeof t.score=="number"?t.score:null;if(d==null)r.style.display="none";else{r.style.display="flex";let h=document.getElementById("qpScoreBar"),f=N.clamp(Math.abs(d),0,1)*50;h.style.width=f.toFixed(0)+"%",h.parentElement.classList.toggle("negative",d<0),h.parentElement.classList.toggle("positive",d>0),h.parentElement.classList.toggle("neutral",d===0),document.getElementById("qpScoreVal").textContent=d.toFixed(2).replace(".",Ai)}}let o=document.getElementById("qpSource");o&&(t.source?(o.hidden=!1,o.href=t.source):(o.hidden=!0,o.removeAttribute("href")));let s=document.getElementById("quotePanel"),a=t.label||"neutral",c=typeof t.score=="number"?t.score:0,l=a==="hawkish"?"var(--color-gold)":a==="dovish"?"var(--color-dovish)":"rgba(223, 229, 240, 0.96)",u=1.9+Math.min(Math.abs(c),1)*1.4;s.dataset.tone=a,s.style.setProperty("--quote-border-color",l),s.style.setProperty("--quote-border-width",`${u.toFixed(2)}px`),s.hidden=!1,s.setAttribute("aria-hidden","false"),s.classList.add("visible"),RM(e),Ro.card&&document.activeElement===Ro.card&&document.getElementById("quotePanelClose").focus({preventScroll:!0})}var Lv=!1,Pv=0,lp=null;function fa(){let i=pE();i>=0?Ec(i):ma()}function v1(i,e){if(!Er.classList.contains("visible"))return!1;let t=Er.getBoundingClientRect();return i>=t.left&&i<=t.right&&e>=t.top&&e<=t.bottom}function M1(i,e){let t=performance.now();if(t-Pv<32)return;Pv=t;let n=AM(i,e),r=n>=0;if(r!==Lv&&(Lv=r),!su())if(r){if(v1(i,e)||n===Dn.hover&&Dn.hover>=0)return;lp&&clearTimeout(lp),lp=setTimeout(()=>{Pf(n),fa()},j.interaction?.hoverDelayMs??90)}else Dn.hover>=0?(If(),fa()):Er.classList.contains("visible")&&ma()}var b1=am;am=function(i,e){b1(i,e),M1(i,e)};var T1=ud;ud=function(i,e,t){let n=AM(i,e,t?.pointerType==="touch"?j.interaction?.touchRadiusMul??2.2:1);if(n>=0){Bs(n),Ec(n);return}su()&&ma(),T1(i,e)};var yn=0,CM=0,eo=1,xn=1,Jt=1,S1=["voices","timeline"],Wp={voices:0,timeline:0},so={voices:0,timeline:0},LM=!1,up=(i,e)=>{i in Wp&&(Wp[i]=N.clamp(Number(e)||0,0,1))},kt=j.door&&j.door.transition==="doorway"?"doorway":"classic";kt==="classic"&&document.body.classList.add("mode-classic");var zt=0,dp=1,Xp=0,Iv=0,qi=0,Fo=0,$r=new S(0,.7,0),PM=new S(j.door?.roomLook?.x??0,j.door?.roomLook?.y??.45,j.door?.roomLook?.z??-2),Dv=document.getElementById("roomTitle"),w1=new _t,Vu=new ut,Uv=new S,Lu=j.door?.roomLook?.y??.45,mm=!0;function Nv(i){let{width:e,height:t}=mn(),n=w1;return n.fov=j.camera.fov,n.aspect=e/t,n.near=.1,n.far=100,n.position.set(j.camera.x,j.door?.roomCamY??.62,j.door?.roomCamZ??-.5),n.up.set(0,1,0),n.lookAt(j.door?.roomLook?.x??0,i,j.door?.roomLook?.z??-2),n.updateMatrixWorld(!0),n.updateProjectionMatrix(),Uv.set(j.room?.figure?.x??0,Vu.min.y,j.room?.figure?.z??-4.8).project(n),(1-Uv.y)*.5*t}function A1(){if(mm=!1,!mt||!Dv)return;let i=mt.figures.get("soporte")?.root;if(!i)return;let e=mt.group,t=e.scale.x,n=e.position.y;if(e.scale.setScalar(1),e.position.y=0,e.updateMatrixWorld(!0),Vu.setFromObject(i),e.scale.setScalar(t),e.position.y=n,e.updateMatrixWorld(!0),Vu.isEmpty()||!Number.isFinite(Vu.min.y))return;let{height:r}=mn(),o=Dv.offsetTop;if(!Number.isFinite(o)||o<=0)return;let s=o-Math.max(24,r*(Hi.gapRatio??.045)),a=Lu,c=Lu+.15,l=Nv(a),d=(Nv(c)-l)/(c-a);!Number.isFinite(d)||Math.abs(d)<1||(PM.y=N.clamp(a+(s-l)/d,Lu-.7,Lu+.35))}var Fv=new S(0,Ks,0),Bv=new S,Vs=[{id:"hero",pos:[0,.72,7.15],look:[0,.95,-.25]},{id:"stageObjective",pos:[0,.7,4.45],look:[0,.78,-.55]},{id:"stagePipeline",pos:[1.5,.8,4.9],look:[0,.66,0]},{id:"stageResults",pos:[0,.66,5.55],look:[0,.7,0]},{id:"stageVoices",pos:[1.1,.74,5.2],look:[0,.68,0]},{id:"stageClosing",pos:[0,.6,5.8],look:[0,.7,0]}],zi=[];function IM(){if(!0){let n=j.coin.baseY;j.camera.y=n+.38,Vs[0].pos=[0,j.camera.y,j.camera.z],Vs[0].look=[0,n,0];let r=j.door.approachCamY??.62,o=j.door.approachCamZ??j.camera.z;Vs[1].pos=[0,r,o],Vs[1].look=[0,r,0]}let i=document.documentElement.scrollHeight-window.innerHeight,e=[],t=Vs.length;for(let n=0;n<t;n++){let r=Vs[n],o=document.getElementById(r.id),s;if(o&&i>0){let a=o.getBoundingClientRect(),c=a.top+window.scrollY+a.height/2;s=N.clamp((c-window.innerHeight*.5)/i,0,1)}else s=t>1?n/(t-1):0;if(r.id==="stageObjective"){let a=document.getElementById("hero"),c=a?a.offsetHeight:window.innerHeight;s=N.clamp(c/Math.max(i,1e-4),0,1)}e.push({id:r.id,p:s,pos:r.pos,look:r.look})}if(i>0){let n=e.find(o=>o.id==="stageObjective"),r=document.getElementById("stageRoom");if(n&&r){let o=r.getBoundingClientRect().top+window.scrollY-window.innerHeight*.85,s=N.clamp(o/i,0,1),a=e.indexOf(n);e.splice(a+1,0,{id:"doorwayHold",p:Math.max(s,n.p+.001),pos:n.pos,look:n.look})}}for(let n=1;n<e.length;n++)e[n].p<e[n-1].p&&(e[n].p=e[n-1].p+.001);zi=e}var Ws=new S,Xs=new S;function R1(i){if(wt)return Ws.set(j.camera.x,Ks,j.camera.z),Xs.set(0,Ks,0),{pos:Ws,look:Xs};let e=N.clamp(i,0,1);if(!zi.length)return Ws.set(j.camera.x,Ks,j.camera.z),Xs.set(0,Ks,0),{pos:Ws,look:Xs};let t=zi[0],n=zi[zi.length-1];for(let s=0;s<zi.length-1;s++)if(e>=zi[s].p&&e<=zi[s+1].p){t=zi[s],n=zi[s+1];break}let r=Math.max(n.p-t.p,1e-4),o=N.smoothstep((e-t.p)/r,0,1);return Ws.set(N.lerp(t.pos[0],n.pos[0],o),N.lerp(t.pos[1],n.pos[1],o),N.lerp(t.pos[2],n.pos[2],o)),Xs.set(N.lerp(t.look[0],n.look[0],o),N.lerp(t.look[1],n.look[1],o),N.lerp(t.look[2],n.look[2],o)),{pos:Ws,look:Xs}}var Ov=new S,Hv=new S;uu(async()=>{let{initVoiceExplorer:i}=await Promise.resolve().then(()=>(NE(),UE));i({quotes:_n,openQuote:Ec,closeQuotePanel:ma})});var Io=[],nc=0,DM=0,qp=!1;document.addEventListener("visibilitychange",()=>{document.hidden&&(qp=!0)});var gc=!1,UM=0,hp=0;function NM(){gc||(gc=!0,UM=performance.now())}function Yp(i){if(!Ye||Math.abs(i-Nn)<.05)return;Nn=i,Ye.setPixelRatio(Nn);let e=mn();Ye.setSize(e.width,e.height,!1),typeof nd=="function"&&nd()}function C1(){if(la||!Ye)return;la=!0;try{Ye.render(st,Te)}catch{}let i=null;try{i=lc.toDataURL("image/png")}catch{}let e=!1;if(i&&i.length>1e3)try{let t=document.createElement("img");t.id="canvasPoster",t.src=i,t.alt="",t.setAttribute("aria-hidden","true"),t.style.cssText="display:block; position:fixed; inset:0; width:100%; height:100%; z-index:2; object-fit:fill; pointer-events:none;",lc.replaceWith(t),e=!0}catch{}if(gsap.ticker.remove(FM),e)try{let n=Ye.getContext().getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}document.body.dataset.perfPoster="1",console.info("[perf] Modo p\xF3ster: la escena 3D queda como imagen fija (DPR 0,75 no fue suficiente). El relato sigue en el DOM.")}function FM(){let{now:i,frameDt:e,time:t}=L1(),{roomExitT:n,crossEff:r,roomPresence:o}=P1(zt);I1(e),D1(t);let s=V1(e),{roomSwarmT:a,roomSwarmLead:c,roomWarm:l}=W1({roomPresence:o,time:t}),{focusName:u,activeQuoteIndex:d,voiceStageMix:h}=X1(e);q1({roomWarm:l,voiceStageMix:h,focusName:u,activeQuoteIndex:d}),Y1({roomSwarmT:a,frameDt:e,time:t,voiceStageMix:h,focusName:u}),j1(s),K1({roomSwarmLead:c,roomSwarmT:a,crossEff:r,roomExitT:n}),$1(o),Z1(r);let f=J1({crossEff:r,roomExitT:n});Q1({roomSwarmT:a,veilShape:f}),eR({roomExitT:n,time:t}),f1({time:t}),tR(i)}function L1(){DM++;let i=performance.now(),e=nc>0?Math.min(i-nc,100):1e3/60;if(nc>0&&gc)if(qp)qp=!1;else{let n=i-nc;n<2e3&&Io.push(n)}nc=i;let t=VA.getElapsedTime();return{now:i,frameDt:e,time:t}}function P1(i){let e=N.smoothstep(qi,0,1),t=i,n=i*(1-e);if(Du.length){let r=i<.55;for(let o=0;o<Du.length;o++)Du[o].visible=r}if(Uu&&Nu){let r=N.smoothstep(i,.14,.72),o=N.degToRad(85)*r;Uu.rotation.z=o*(Uu.userData.openSign||1),Nu.rotation.z=o*(Nu.userData.openSign||-1)}if(Ku&&$u){let r=N.smoothstep(i,.04,.42),o=N.degToRad(78)*r;Ku.rotation.y=o,$u.rotation.y=-o}if(Fu){let r=N.smoothstep(i,.02,.22),o=1-N.smoothstep(i,.32,.52),s=r*o;Fu.opacity=.1*s,Fu.emissiveIntensity=.03+.42*s}return{roomExitT:e,crossEff:t,roomPresence:n}}function I1(i){S1.forEach(e=>{so[e]=jr(so[e],Wp[e],wt?1:.14,i)}),hc=jr(hc,hM,.06,i),ha=jr(ha,fM,.06,i),ld||(Ju=jr(Ju,0,.05,i),Qu=jr(Qu,0,.05,i))}function D1(i){if(Zt.children.length>0){Qf<0&&(Qf=i);let e=i-Qf,t=Math.min(e/(wt?1.2:1.8),1),n=1-Math.pow(1-t,3),r=wt?.12:1,o=typeof window.__coinHold=="number"?window.__coinHold:e;Zt.rotation.y=o*Lo.swaySpeedY*n*r+hc*.08*r+Ju,Zt.rotation.x=-.11+.018*Math.sin(e*Lo.tiltSpeed*r)+ha*-.12*r+Qu,Zt.position.y=Lo.baseY+Lo.floatAmount*Math.sin(e*Lo.floatSpeed*r)*r,oM.position.set(hc*2.5,j.coin.baseY+ha*-1.8,4),Zt.getWorldPosition(Tu),Tu.project(Te);let s=mn(),a=(Tu.x*.5+.5)*s.width,c=(-Tu.y*.5+.5)*s.height;if(_p.style.transform=`translate3d(${a}px, ${c}px, 0)`,eo=N.clamp(1-yn/.45,0,1),xu)if(!0)xu.style.opacity="0";else{let l=Math.max(20,rm*.48);xu.style.transform=`translate3d(${a}px, ${c+l}px, 0) scale(${.82+eo*.18})`,xu.style.opacity=(eo*.46).toFixed(3)}if(Zt.visible=ca===1&&eo>.01,Zt.position.z=.55,Zt.visible){let l=eo<.999;for(let u=0;u<Pu.length;u++)Pu[u].transparent=l,Pu[u].opacity=eo}}}function U1(i){let e=xn;yn<.02&&qi<.01&&(Jt=1,xn=Math.max(xn,.98)),xn=jr(xn,Jt,.12,i),Jt===0&&xn<.03&&(xn=0);let t=0,n=kt==="doorway"?N.smoothstep(qi,0,.18):0;e=xn*(1-t)*(1-n);let r=e>.001&&!!ui;return{doorVisOpacity:e,dissolve:t,visible:r}}function N1(){ki&&(ki.visible=!1),vr.visible=!1,Xi&&(Xi.visible=!1),st.fog&&(st.fog.density=0)}function F1(){let i=xn*xn*(3-2*xn),e=1-N.smoothstep(yn,.18,.88),t=1-e;it.rotation.y=hc*.05*i*t,it.position.x=j.door.baseX,it.position.z=j.door.heroBaseZ??j.door.baseZ??0;let n=N.lerp(1.25/Math.max(j.door.widthVsCoin,.001),1,1-N.smoothstep(yn,.18,.88)),r=N.lerp(1.55,1,e),o=(.94+.06*i)*n*r;zt<.001?dp=1:Iv<=.001&&zt>.001&&(dp=it.scale.x/Math.max(o,1e-6)),it.scale.setScalar(o*dp),Iv=zt;let s=mn();if(zt<.01&&ui&&ko>0){let d=ko*li.scale.y*it.scale.y,h=Math.max(Te.position.distanceTo(it.position),.1),f=d*s.height/(2*h*Math.tan(N.degToRad(Te.fov*.5)));Hv.copy(it.position).project(Te);let g=(-Hv.y*.5+.5)*s.height,x=2*Math.max(80,Math.min(g-s.height*.02,(ua?.band?.bottom??s.height*.72)-g)),m=s.width/Math.max(window.devicePixelRatio||1,1)<=900||s.height<=760,y=s.height*(m?.42:.52),_=N.lerp(y,x,e);f>_&&it.scale.multiplyScalar(_/f)}let a=ui?zo*li.scale.y*it.scale.x:0,c=s.height*.035*(j.door.approachCamZ??j.camera.z)*2*Math.tan(N.degToRad(Te.fov*.5))/s.height;zt<.001&&(Xp=c);let l=ui?Xp:0,u=(j.door.groundY??0)-a-l;return it.rotation.x=-.12*e+ha*-.03*i*t,it.position.y=N.lerp(u,j.coin.baseY,e)+ha*-.06*i*t,{doorEase:i,doorBottomWorld:a}}function B1(i){let e=Wi?1:0,t=Wi?0:1;return Wi&&(Wi.visible=i>.001),Do&&(Do.visible=i>.001&&t>.001),{bcchVisualT:e,proceduralVisualT:t}}function O1(i,e){let t=N.smoothstep(yn,.18,.88),[n,r]=j.door?.leafFadeT??[.84,.94],o=1,s=1-N.smoothstep(zt,.86,.96),a=Math.abs(i-Ct.vis)>1e-4||Math.abs(t-Ct.colorT)>1e-4||Math.abs(zt-Ct.crossT)>1e-4||Math.abs(yn-Ct.scatter)>1e-4||Math.abs(qi-Ct.exitT)>1e-4||Math.abs(xn-Ct.fade)>1e-4;Ct.vis=i,Ct.colorT=t,Ct.crossT=zt,Ct.scatter=yn,Ct.exitT=qi,Ct.fade=xn,a&&(H1(i,{bcchVisualT:e.bcchVisualT,bcchColorT:t,lf0:n,lf1:r,apertureHold:o,porticoHold:s}),z1(i,{bcchVisualT:e.bcchVisualT,proceduralVisualT:e.proceduralVisualT,bcchColorT:t,lf0:n,lf1:r,apertureHold:o,porticoHold:s})),a&&!0&&dc.length&&k1()}function H1(i,e){let{bcchVisualT:t,bcchColorT:n,lf0:r,lf1:o,apertureHold:s,porticoHold:a}=e;for(let c=0;c<Tp.length;c++){let l=Tp[c],u=l.userData?.bcchKind||"frame",d=u==="leaf",h=d||u==="medal",f=u==="aperture",g=N.smoothstep(n,.1,1),x=d?1-N.smoothstep(zt,r,o):1,p=d?x:(f?s:1)*a,m=i*t*p;if(l.transparent=m<.999,l.opacity=m,l.visible=m>.001,l.userData?.bcchIsGlb){let y=l.userData.litColor;if(y){let _=N.smoothstep(n,.05,.95),C=u==="leaf"?.55:.1,w=N.lerp(C,1,_);l.color.setRGB(y.r*w,y.g*w,y.b*w),l.envMapIntensity=N.lerp(.2,l.userData.litEnv??1,_),l.emissive&&l.userData.litEmissive&&(l.emissive.copy(l.userData.litEmissive),l.emissiveIntensity=(l.userData.litEmissiveIntensity??0)*_)}continue}l.color.copy(dM).lerp(vA,n),l.envMapIntensity=h?N.lerp(.22,.58,g):N.lerp(.1,.24,g),l.emissive&&(l.emissive.copy(h?MA:bA),l.emissiveIntensity=(h?.006:.0015)*g)}}function z1(i,e){let{bcchVisualT:t,proceduralVisualT:n,bcchColorT:r,lf0:o,lf1:s,apertureHold:a,porticoHold:c}=e;for(let l=0;l<Sp.length;l++){let u=Sp[l],d=u.kind==="leaf"?1-N.smoothstep(zt,o,s):(u.kind==="aperture"?a:1)*c;u.m.opacity=u.baseOpacity*i*t*d*(.55+.45*r)}for(let l=0;l<to.length;l++){let u=i*n;to[l].transparent=u<.999,to[l].opacity=u,to[l].visible=u>.001}for(let l=0;l<Lp.length;l++)Lp[l].opacity=.42*i*n;for(let l=0;l<Iu.length;l++)Iu[l].m.opacity=Iu[l].baseOpacity*i*n}function k1(){let i=N.smoothstep(yn,.28,.9),e=N.smoothstep(zt,.1,.6);for(let t=0;t<dc.length;t++){let n=dc[t],r=n.m,o=j.door.leaf,s=n.tone==="orn",a=n.tone==="dark",c=s?o.meetOrn:a&&o.meetDark||o.meet,l=s?o.crossOrn:a&&o.crossDark||o.cross,u=s?lA:a?aA:oA,d=s?uA:a?cA:sA;r.color.copy(uM).lerp(u,i).lerp(d,e),r.metalness=N.lerp(N.lerp(o.hero.metalness,c.metalness,i),l.metalness,e),r.roughness=N.lerp(N.lerp(o.hero.roughness,c.roughness,i),l.roughness,e),r.envMapIntensity=N.lerp(N.lerp(o.hero.envMapIntensity,c.envMapIntensity,i),l.envMapIntensity,e)}for(let t=0;t<Zs.length;t++){let n=Zs[t],r=n.m;if(r.userData?.bcchIsGlb)continue;let o=Zu[n.tone]||Zu.stone;r.color.copy(o.hero).lerp(o.meet,i);let s=j.door.frameAnim,a=n.tone==="dark"?.72:n.tone==="granite"?.82:1;if(r.metalness=N.lerp(s.hero.metalness,s.meet.metalness,i)*a,r.roughness=N.lerp(s.hero.roughness,s.meet.roughness,i),r.envMapIntensity=N.lerp(s.hero.envMapIntensity,s.meet.envMapIntensity,i)*a,r.bumpScale!=null){let c=n.tone==="dark"?.55:1;r.bumpScale=N.lerp(s.hero.bumpScale,s.meet.bumpScale,i)*c}r.emissive&&(r.emissive.setRGB(0,0,0),r.emissiveIntensity=0)}Li[0]&&(Li[0].color.copy(dA).lerp(hA,i),Li[0].intensity=N.lerp(8.5,13.5,i)),Li[1]&&(Li[1].color.copy(fA).lerp(pA,i),Li[1].intensity=N.lerp(4.8,7.5,i)),Li[2]&&(Li[2].intensity=N.lerp(2.4,4.2,i))}function G1(i,e,t){let n=i.doorEase,r=i.doorBottomWorld,o=e>.01&&!!ui;ki&&(ki.visible=o);let s=kt==="doorway"?(1-N.smoothstep(qi,0,.18))*(1-N.smoothstep(zt,.45,.62)):1;if(vr.visible=o&&s>.02&&!(yn<.55),vr.material.opacity=.8*n*(1-t)*s,st.fog&&(st.fog.density=o?j.door.fogDensity*n:0),vr.position.set(it.position.x,it.position.y+r,it.position.z),Xi&&ui&&Mr){let a=(zo+da)*.5*li.scale.y;Xi.position.set(0,a+.08,-.34),Xi.scale.set(Mr.width*li.scale.x*1.78,Math.max(ko*li.scale.y*1.08,1),1);let c=1-N.smoothstep(zt,.12,.36),l=N.smoothstep(yn,.48,.92)*c;Cp.opacity=o?.18*n*l:0,Xi.visible=Cp.opacity>.002}o&&(Ov.set(it.position.x,it.position.y,it.position.z),Li.forEach(a=>{a.target.position.copy(Ov),a.target.updateMatrixWorld()}))}function V1(i){let e=xn;if(it.children.length>0){let t=U1(i);if(e=t.doorVisOpacity,it.visible=t.visible,!t.visible)N1();else{let n=F1(),r=B1(e);O1(e,r),G1(n,e,t.dissolve)}}return e}function W1({roomPresence:i,time:e}){let t=j.door?.roomSwarm??{x:0,y:.55,lead:2,leadOut:1.2,transitLead:.8,scale:.35},n=kt==="doorway"&&i>0?N.smoothstep((i-.25)/.5,0,1):0,r=N.lerp(1,t.scale??.35,n),o=kt==="doorway"?SE(zt,n,t.leadOut??1.2,t.transitLead??2.8,t.lead??2):N.lerp(t.leadOut??1.2,t.lead??2,n);Xn.position.set(N.lerp(0,t.x??0,n),N.lerp(0,t.y??.55,n),Xn.position.z),Xn.scale.setScalar(r),fm.size=xM*r;let s=e*.12+yn*.8,a=n*Math.sin(e*.35)*.06,c=Math.max(so.timeline,so.voices*Fo);Xn.rotation.y=s*(1-n)*(1-c)+a;let l=kt==="doorway"?N.smoothstep((i-.3)/.5,0,1):0;return{roomSwarmT:n,roomSwarmLead:o,roomWarm:l}}function X1(i){let e=Un.participant||Un.rendered;Fo=jr(Fo,Un.participant?1:0,wt?1:.08,i),!Un.participant&&Fo<.005&&(Un.rendered=null);let t=Yr.index>=0?Yr.index:-1,n=so.voices*Fo;return{focusName:e,activeQuoteIndex:t,voiceStageMix:n}}function q1({roomWarm:i,voiceStageMix:e,focusName:t,activeQuoteIndex:n}){let r=Math.abs(i-Kr.roomWarm)>1e-4||Math.abs(Fo-Kr.voiceFocusMix)>.001||t!==Kr.focusName||n!==Kr.activeQuoteIndex;Kr.roomWarm=i,Kr.voiceFocusMix=Fo,Kr.focusName=t,Kr.activeQuoteIndex=n;let o=no.nearFade??null,s=!1;if(o){let a=br.attributes.position.array;for(let c=0;c<An;c++){yv.set(a[c*3],a[c*3+1],a[c*3+2]).applyMatrix4(Xn.matrixWorld);let l=N.smoothstep(yv.distanceTo(Te.position),o[0],o[1]);Math.abs(l-ep[c])>.01&&(ep[c]=l,s=!0)}}if(r||s){let a=br.attributes.color.array;for(let c=0;c<An;c++){let l=c*3,u=_n[c],d=!!(t&&u&&u.participant===t),h=c===n,f=t?N.lerp(1,d?1:.1,e):1,g=n>=0?N.lerp(1,h?1.15:.28,.55):1,x=f*g,p=i*.22,m=N.lerp(Gi[l],1,p),y=N.lerp(Gi[l+1],.8,p),_=N.lerp(Gi[l+2],.52,p),v=N.clamp(Math.max(x,.22),0,1),C=Math.max(1,x),w=Math.max(Gi[l]*.34,.14),A=Math.max(Gi[l+1]*.34,.16),L=Math.max(Gi[l+2]*.34,.2),E=ep[c];a[l]=N.lerp(w,m,v)*C*E,a[l+1]=N.lerp(A,y,v)*C*E,a[l+2]=N.lerp(L,_,v)*C*E}br.attributes.color.needsUpdate=!0}}function Y1({roomSwarmT:i,frameDt:e,time:t,voiceStageMix:n,focusName:r}){let o=br.attributes.position.array,s=N.lerp(yn,.06,i),a=LM?so.timeline:0,c=Of(wt?1:.16,e),l=Math.max(a,n),u=kt==="doorway"?Gf(zt):null,d=Tn&&u?wE(zt,u.escort):0;d>0&&(Xn.updateMatrixWorld(!0),_v.copy(Xn.matrixWorld).invert());for(let h=0;h<An;h++){let f=h*3,g=ta[f],x=ta[f+1],p=ta[f+2],m=na[f],y=na[f+1],_=na[f+2],v=N.lerp(g,m,s),C=N.lerp(x,y,s),w=N.lerp(p,_,s),A=Math.sin(t*.9+h*.5)*.08*Uw*(1-l),L=v+A,E=C+A,T=w,D=_n[h];if(a>0&&(L=N.lerp(L,ra[f],a),E=N.lerp(E,ra[f+1],a),T=N.lerp(T,ra[f+2],a)),n>0&&r&&D?.participant===r&&(L=N.lerp(L,ia[f],n),E=N.lerp(E,ia[f+1],n),T=N.lerp(T,ia[f+2],n)),d>0){Vn.set(L,E,T).applyMatrix4(Xn.matrixWorld);let O=1-N.smoothstep(Math.abs(Vn.z-Tn.z)/Tn.depth,0,1);if(O>.002){let ne=O*(Tn.squeeze??.75)*d;Vn.x+=(ed[h*2]-Vn.x)*ne,Vn.y+=(ed[h*2+1]-Vn.y)*ne,Vn.z>Tn.z&&(Vn.z+=(Tn.z-Vn.z)*O*(Tn.zSqueeze??.6)*d),Vn.applyMatrix4(_v),L=Vn.x,E=Vn.y,T=Vn.z}}o[f]+=(L-o[f])*c,o[f+1]+=(E-o[f+1])*c,o[f+2]+=(T-o[f+2])*c}br.attributes.position.needsUpdate=!0}function j1(i){let t=1-(it.children.length>0?i:0)*.85;Qp.intensity=Et.key.intensity*t,em.intensity=Et.fill.intensity*t,tm.intensity=Et.rim.intensity*t,nm.intensity=Et.front.intensity*t,rM.intensity=Et.ambient.intensity*t}function K1({roomSwarmLead:i,roomSwarmT:e,crossEff:t,roomExitT:n}){let r=R1(CM),o=1-N.smoothstep(yn,.18,.88);if(o>0){let s=j.door.approachCamY??.62,a=j.door.approachCamZ??j.camera.z;r.pos.set(0,N.lerp(s,j.camera.y,o),N.lerp(a,j.camera.z,o));let c=mn().height,l=Math.max(j.camera.z-.55,.001),u=c/(2*Math.tan(j.camera.fov*Math.PI/360)*l),d=j.coin.baseY+(ua.centerY-c/2)/Math.max(u,1e-6);r.look.set(0,N.lerp(s,d,o),0)}if(kt==="doorway"&&t>.001){let s=(j.door.approachCamY??.62)-Xp,a=j.door.approachCamZ??j.camera.z,c=N.smoothstep(t,0,1);Te.position.set(N.lerp(0,j.camera.x,c),N.lerp(s,j.door.roomCamY??.62,c),N.lerp(a,j.door.roomCamZ??-.5,c));let l=wt?0:Math.max(N.smoothstep(ci,.28,.6)*(1-N.smoothstep(ro,.9,1)),l1());if(n>.001){let C=N.smoothstep(n,.96,1)*(1-l),w=n*(1-l);Te.position.set(N.lerp(Te.position.x,r.pos.x,C),N.lerp(Te.position.y,r.pos.y,w),N.lerp(Te.position.z,r.pos.z,w))}Xn.position.z=N.lerp(0,Te.position.z-i,e);let[u,d]=j.door.aimDoorT??[0,.45],[h,f]=j.door.aimRoomT??[.55,.95],g=N.smoothstep((t-u)/Math.max(d-u,.001),0,1),x=N.smoothstep((t-h)/Math.max(f-h,.001),0,1);Fv.set(0,j.door.approachCamY??.62,0),Bv.set(it.position.x,it.position.y+(zo+da)*.5*li.scale.y*it.scale.x,it.position.z),$r.copy(Fv).lerp(Bv,g).lerp(PM,x),n>.001&&$r.lerp(r.look,n);let p=td?fu(ci).camera:0;if(p>.001){vv.copy(EM).multiplyScalar(p*.28),Te.position.add(vv),$r.lerp(yr,p*.78);let C=AE(ci);Ho.subVectors($r,Te.position).normalize(),sa.crossVectors(Ho,Te.up).normalize(),mc.crossVectors(sa,Ho).normalize(),Te.position.addScaledVector(sa,C.x),Te.position.addScaledVector(mc,C.y)}let m=wt?0:N.smoothstep(ci,.28,.6)*(1-fd()),y=Gp(),_=Math.max(m,y);_>.001&&(Vp(si),Ru.copy(si).add(bv.setZ(Sv())),Te.position.lerp(Ru,_*.9),Gs.copy(si),Gs.y+=-.14,$r.lerp(Gs,_));let v=_*Tv;v>.001?Te.setViewOffset(innerWidth,innerHeight,-v*innerWidth,0,innerWidth,innerHeight):Te.view&&Te.view.enabled&&Te.clearViewOffset(),Te.lookAt($r)}else{Te.position.copy(r.pos);let s=Gp();s>.001?(Vp(si),Ru.copy(si).add(bv.setZ(Sv())),Te.position.lerp(Ru,s*.9),Gs.copy(si),Gs.y+=-.14,$r.copy(r.look).lerp(Gs,s),Te.lookAt($r)):Te.lookAt(r.look),u1(s*Tv)}}function $1(i){if(ju){let e=kt==="doorway"?N.smoothstep(i,.1,.45):0;ju.intensity=e*(j.door?.roomLight?.intensity??10)}}function Z1(i){let e=kt==="doorway"?Math.sin(Math.PI*N.clamp(i,0,1))*(j.door?.fovKick??4):0,t=td?fu(ci).zoomIn*(1-fd()):0,n=Math.max(t,Gp()),r=j.camera.fov+e-j.camera.fov*.28*n;Math.abs(Te.fov-r)>.01&&(Te.fov=r,Te.updateProjectionMatrix())}var fp=0;function J1({crossEff:i,roomExitT:e}){let t=kt==="doorway"?Math.sin(Math.PI*N.clamp((i-.6)/.4,0,1)):0,n=1-N.smoothstep(e,.95,1);fp+=(TM()-fp)*.18;let r=1-fp,o=kt==="doorway"?N.smoothstep(e,0,.5)*n*r:0,s=kt==="doorway"?N.smoothstep(e,.55,.9)*n*r:0;if(st.fog){let a=t*(j.door?.veilFog??0),c=o*(j.door?.exitFog??.16)+s*(j.door?.exitFogSink??.14);st.fog.density=Math.max(st.fog.density,a,c)}return t}function Q1({roomSwarmT:i,veilShape:e}){let t=Math.max(so.voices*.72,so.timeline*.78),n=Math.max(no.stageFloor??.62,1-(no.stageFalloff??.38)*t),r=Math.max(no.ambientFloor??.62,.82-.3*yn),o=kt==="doorway"?1-(1-(no.figureFloor??.6))*N.smoothstep((i-.1)/.5,0,1):1;fm.opacity=r*(1-.5*e)*n*o}var ic=0,pp=null;function eR({roomExitT:i,time:e}){let t=kt==="doorway"?N.smoothstep((zt-.04)/.3,0,1):ca!==1?1:0,n=0,r=new S,o=(()=>{let a=document.getElementById("methodDemo"),c=mt?.figures?.get("balanza");if(!a||!c?.root||wt)return ic=0,pp=null,0;let l=a.getBoundingClientRect(),u=l.height-window.innerHeight,d=l.top+window.scrollY+u,h=Math.max(0,window.scrollY-d);c.root.getWorldPosition(si);let f=si.y-ic;Te.updateMatrixWorld();let g=C=>(r.set(si.x,f+C,si.z).project(Te),(1-r.y)/2*window.innerHeight),x=g(0);if(h<=0)return ic=0,pp=x,0;let p=(pp??x)-h,m=ic,y=g(m)-p,_=m+h*.001,v=g(_)-p;for(let C=0;C<5&&Math.abs(v)>.05&&v!==y;C++){let w=_-v*(_-m)/(v-y);m=_,y=v,_=w,v=g(_)-p}return ic=_,_})();bM=o;let s=Math.max(1-N.smoothstep(i,.25,.85),TM());if(mt)if(mm&&A1(),mt.group.visible=t>.01&&n<.99,!mt.group.visible)ea.intensity=0,ac.intensity=0,di.visible=!1,mt.group.scale.setScalar(.86+.14*t),mt.group.position.y=(1-t)*.5+o;else{mt.group.scale.setScalar(.86+.14*t),mt.group.position.y=(1-t)*.5+o;let a=!1,c=zt>.6&&i<.001;mt.figures.forEach(p=>{p.placeholder&&(p.placeholder.visible=c,p.placeholder.rotation.y=e*.18*t,p.placeholder.position.y=Math.sin(e*.6+p.def.x)*.04*t),p.model&&(a=!0)});let l=a?t*s*(1-n):0,u=mt.figures.get("balanza"),d=u?.def,h=(d?.x??0)+mt.group.position.x,f=d?.z??j.room?.figure?.z??-4.8,g=mt.group.position.y+.55*(d?.scale??1.15)+(u?.root?.position.y??0);ea.intensity=l*(j.room?.accentIntensity??14),ea.position.set(h+.9,3.1,f+2.2),rd.position.set(h,g,f),ac.position.set(h-2.2,1.5,f+2.1),ac.intensity=l*(j.room?.fillIntensity??4);let x=mt.figures.get("soporte");di.position.set(h,mt.group.position.y+(x?.height??0)*.25,f),di.scale.setScalar(mt.group.scale.x),Vo.uniforms.uFocus.value=_1(),m1(wt?0:e,t*(1-n))}}function tR(i){if(Ye&&Kv&&!Ep&&(Ye.render(st,Te),c1(),gc&&!wt&&!_c&&Io.length>=90)){let e=0;for(let n=0;n<Io.length;n++)e+=Io[n];let t=e/Io.length;Io.length=0,tM=t,t>26&&Nn>.75?Yp(Math.max(.75,Nn-.25)):t<12&&Nn<Pi&&Yp(Math.min(Pi,Nn+.25)),Nn<=.76&&t>42&&i-UM>15e3?(hp++,hp>=3&&C1()):hp=0}}gsap.ticker.add(FM);var Er=document.getElementById("quotePanel"),zv=null;function ma(){Er.classList.remove("visible"),Er.setAttribute("aria-hidden","true"),clearTimeout(zv),zv=setTimeout(()=>{Er.classList.contains("visible")||(Er.hidden=!0)},360),au(),Yr.index=-1;let i=Ro.card;if(Ro.card=null,i){id=!0;try{i.focus({preventScroll:!0})}finally{id=!1}}}document.getElementById("quotePanelClose").addEventListener("click",ma);window.addEventListener("resize",()=>{Er.classList.contains("visible")&&RM()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Er.classList.contains("visible")&&ma()});function gm(){let{width:i,height:e}=qr();Te.aspect=i/e,Te.updateProjectionMatrix(),Ye&&!la&&(Ye.setPixelRatio(Nn),Ye.setSize(i,e)),nd(),cM(),mm=!0,ad(),lM()}window.addEventListener("resize",gm);window.visualViewport&&window.visualViewport.addEventListener("resize",gm);function BM(){if(!_n.length)return;let i=new Map;_n.forEach((e,t)=>{let n=e?.participant||X("Participante an\xF3nimo");i.has(n)||i.set(n,[]),i.get(n).push(t)}),i.forEach(e=>{e.forEach((t,n)=>{gv[t]=n,xv[t]=e.length})}),_n.forEach((e,t)=>{let n=t*3,r=vE(e),o=e?.label==="hawkish"?.22:e?.label==="dovish"?-.22:0,s=Math.max(xv[t],1),a=gv[t];ia[n]=(a-(s-1)/2)*.18,ia[n+1]=.66+o+(Pt(t,13)-.5)*.12,ia[n+2]=-1.35+(Pt(t,14)-.5)*.28;let c=String(e?.date||"").match(/^(\d{4})/),u=(N.clamp(Number(c?c[1]:e?.year)||2005,2005,2015)-2005)/RE;ra[n]=-2.65+u*5.3+(Pt(t,17)-.5)*.11,ra[n+1]=.66+r*1.05+(Pt(t,18)-.5)*.12,ra[n+2]=-.32+(Pt(t,19)-.5)*.18}),LM=!0}BM();var kv;function OM(){clearTimeout(kv),kv=setTimeout(()=>{BM(),IM()},150)}window.addEventListener("resize",OM);window.visualViewport&&window.visualViewport.addEventListener("resize",OM);function nR(){let i=(e,t)=>{document.querySelector(e)&&ScrollTrigger.create({trigger:e,start:"top 82%",end:"bottom 18%",scrub:!0,onUpdate:n=>{let r=n.progress,o=N.smoothstep(r/.18,0,1),s=N.smoothstep((r-.82)/.18,0,1);up(t,Math.min(o,1-s))},onLeave:()=>up(t,0),onLeaveBack:()=>up(t,0)})};i(".voice-profile-phase","voices"),i("#stageTimeline","timeline")}var iR=document.getElementById("tsProgress"),rR=document.getElementById("tsBar"),oR=document.getElementById("tsMarker"),sR=document.getElementById("tsSection"),mp=[{label:"hero",start:0},{label:"door",start:.04},...kt==="doorway"?[{label:"sala",start:.12}]:[],{label:"pipeline",start:.41},{label:"results",start:.69},{label:"timeline",start:.72},{label:"voices",start:.84},{label:"closing",start:.93}],Gv=document.getElementById("progressBar"),gp=document.getElementById("sectionIndicator"),Vv,sc=-1;function HM(){sc=-1}window.addEventListener("resize",HM);ScrollTrigger.addEventListener("refresh",HM);var Wv=-1;function zM(){let i=window.scrollY||document.documentElement.scrollTop;sc<0&&(sc=document.documentElement.scrollHeight-mn().height);let e=sc>0?i/sc:0;CM=e;let t=Math.round(e*100);if(t!==Wv&&(Wv=t,Gv.style.transform="scaleX("+t/100+")",Gv.setAttribute("aria-valuenow",String(t))),!pa)return;iR.textContent=t+"%",rR.style.height=t+"%",oR.style.top=t+"%";let n="hero";for(let r=mp.length-1;r>=0;r--)if(e>=mp[r].start){n=mp[r].label;break}sR.textContent=n,gp.textContent=n,gp.style.opacity="0.6",clearTimeout(Vv),Vv=setTimeout(()=>{gp.style.opacity="0"},1500)}window.addEventListener("scroll",zM,{passive:!0});zM();nR();pa&&(window.__diag={get state(){return{stage:ca,scatter:Number(yn.toFixed(3)),coinVisible:Zt.visible,coinChildren:Zt.children.length,coinFade:Number(eo.toFixed(3)),crossT:Number(zt.toFixed(3)),exitT:Number(qi.toFixed(3)),y:Math.round(window.scrollY)}}},window.__objs={doorGroup:it,doorFloor:vr,swarm:Xn,orbitGroup:di,figureGroup:mt?mt.group:null,scene:st,camera:Te,coin:Zt});var ai=new Lenis({duration:wt?0:1.2,easing:i=>Math.min(1,1.001-Math.pow(2,-10*i)),smoothWheel:!wt});ai.on("scroll",ScrollTrigger.update);var kM=()=>{if(typeof ai.resize=="function"&&ai.resize(),typeof ai.scroll=="number"){let i=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);ai.scroll>i&&(ai.scroll=i)}};if(typeof ResizeObserver=="function"){let i=0;new ResizeObserver(()=>{i||(i=requestAnimationFrame(()=>{i=0,kM()}))}).observe(document.documentElement)}document.getElementById("stageTimeline")?.setAttribute("data-pin","");document.getElementById("stageVoices")?.setAttribute("data-pin","");document.getElementById("stageClosing")?.setAttribute("data-pin","");gsap.ticker.add(i=>{ai.raf(i*1e3)});gsap.ticker.lagSmoothing(0);(pa||_c)&&(window.lenis=ai);document.querySelector(".closing-cta")?.addEventListener("click",i=>{i.preventDefault(),ai.scrollTo(0,{duration:1.8,easing:e=>1-Math.pow(1-e,3)})});var xm=gsap.timeline({scrollTrigger:{trigger:".hero",start:"top top",end:"55% top",scrub:!0}});xm.to(".hero-title",{opacity:0,y:-34,ease:"cinematicSilk",duration:.32},0);xm.to(".scroll-hint",{opacity:0,ease:"cinematicSilk",duration:.22},0);xm.to("#haloWrap",{opacity:0,ease:"cinematicSilk",duration:.62},.38);ScrollTrigger.create({trigger:".hero",start:"top top",end:"bottom top",scrub:!0,onUpdate:i=>{yn=i.progress,!!0&&i.progress<.25&&(Jt=0,xn=0,it&&(it.visible=!1))},onLeaveBack:()=>{if(!0){Jt=1;return}Jt=0,xn=0,it&&(it.visible=!1)}});kt==="doorway"&&ScrollTrigger.create({trigger:"#stageObjective",start:"top 70%",end:"top 15%",scrub:!0,onUpdate:i=>{if(!0){Jt=1;return}Jt=N.clamp(i.progress,0,1)}});ScrollTrigger.create({trigger:"#stageObjective",start:"top top",end:"bottom top",scrub:!0,onUpdate:i=>{let e=i.progress;if(kt==="doorway"){Jt=1;return}e<=0?Jt=0:e<.15?Jt=e/.15:e<=.35?Jt=1:e<.55?Jt=Math.max(0,1-(e-.35)/.2):Jt=0},onLeave:()=>{kt!=="doorway"&&(Jt=0)},onLeaveBack:()=>{kt!=="doorway"&&(Jt=0)}});if(kt==="doorway"){ScrollTrigger.create({trigger:"#stageRoom",start:"top 85%",end:"+=250%",scrub:!0,onUpdate:r=>{zt=r.progress}}),ScrollTrigger.create({trigger:"#stagePipeline",start:"top 80%",end:"top 30%",scrub:!0,onUpdate:r=>{qi=r.progress},onLeave:()=>{qi=1},onLeaveBack:()=>{qi=0}}),ScrollTrigger.create({trigger:"#stagePipeline",start:"top 85%",end:"top 20%",scrub:!0,onUpdate:r=>{Jt=1-N.clamp(r.progress,0,1)},onLeave:()=>{Jt=0},onEnterBack:()=>{Jt=1}}),ScrollTrigger.create({trigger:"#stageRoom",start:"top 100%",end:"bottom 0%",onLeave:()=>{au(),fa()},onLeaveBack:()=>{au(),fa()}});let i=document.getElementById("roomTitle"),e=document.getElementById("roomLead"),t=document.getElementById("roomSub");if(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches){let r=document.querySelector(".axes-reading-trace");r&&(r.textContent=X("toca un punto \u2192 fecha \xB7 voz \xB7 fragmento"))}let n=document.getElementById("stageRoomContainer");if(i&&e&&t){let r={v:0},o=()=>{n&&n.style.setProperty("--room-scrim",r.v.toFixed(3))},s=1/285;gsap.timeline({scrollTrigger:{trigger:"#stageRoom",start:"top top",end:"bottom bottom",scrub:!0}}).fromTo(r,{v:0},{v:1,duration:16*s,ease:"none",onUpdate:o},112*s).fromTo(i,{opacity:0,y:18},{opacity:1,y:0,duration:14*s,ease:"none"},118*s).fromTo(e,{opacity:0,y:18},{opacity:1,y:0,duration:14*s,ease:"none"},130*s).fromTo(t,{opacity:0,y:14},{opacity:1,y:0,duration:14*s,ease:"none"},144*s).to(i,{opacity:0,y:-14,duration:10*s,ease:"none"},255*s).to(e,{opacity:0,y:-14,duration:10*s,ease:"none"},259*s).to(t,{opacity:0,y:-12,duration:10*s,ease:"none"},263*s).to(r,{v:.5,duration:10*s,ease:"none",onUpdate:o},263*s).to(r,{v:0,duration:6*s,ease:"none",onUpdate:o},279*s)}}var xp=document.querySelector(".voices-intro"),Xv=document.getElementById("voiceExplorer");xp&&Xv&&gsap.timeline({scrollTrigger:{trigger:".voice-profile-phase",start:"top 85%",end:"bottom bottom",scrub:!0}}).fromTo(xp,{opacity:0,y:18},{opacity:1,y:0,duration:.12,ease:"none"},.04).fromTo(Xv,{opacity:0,y:24},{opacity:1,y:0,duration:.14,ease:"none"},.16).to(xp,{opacity:0,y:-14,duration:.08,ease:"none"},.9);var aR=gsap.timeline({scrollTrigger:{trigger:"#stageObjective",start:"top top",end:"bottom bottom",scrub:!0}});aR.fromTo("[data-objective]",{opacity:0,y:30},{opacity:1,y:0,duration:.22,ease:"cinematicOut",stagger:.05},.06).to("[data-objective]",{opacity:0,y:-25,duration:.2,ease:"cinematicIn"},.8);(function(){let e=document.getElementById("stageBridge");if(!e)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches){e.classList.add("is-static");return}ScrollTrigger.create({trigger:e,start:"top 80%",end:"bottom 30%",onUpdate:o=>{oa=o.progress,o.getVelocity()<-1?No=-1:o.getVelocity()>1&&(No=1)},onLeave:()=>{oa=1,No=1},onLeaveBack:()=>{oa=0,No=1}});let n=document.querySelector("#stagePipeline .pipe-header"),r=document.getElementById("demoFrame");n&&r&&gsap.timeline({scrollTrigger:{trigger:n,start:"top 125%",end:"top 85%",scrub:.55}}).fromTo(n,{autoAlpha:0,y:14},{autoAlpha:1,y:0,ease:"none"},0).fromTo(r,{autoAlpha:0,y:18,scale:.985},{autoAlpha:1,y:0,scale:1,ease:"none"},0)})();(function(){let e=document.getElementById("methodDemo");!e||typeof ScrollTrigger>"u"||ScrollTrigger.create({trigger:e,start:"top top",end:"bottom bottom",onUpdate:t=>{ro=t.progress},onLeave:()=>{ro=1},onLeaveBack:()=>{ro=0}})})();(function(){let e=document.getElementById("methodDemo");if(!e)return;let t=e.querySelector(".demo-stage"),n=document.getElementById("demoFrame"),r=document.getElementById("demoCaption"),o=[...document.querySelectorAll("#demoSteps button")],s=[X("El mismo fragmento puede contener se\xF1ales que empujan la decisi\xF3n en direcciones distintas."),X("\xABLas holguras se han estrechado\xBB: menos capacidad ociosa empuja al lado restrictivo. Una se\xF1al hawkish."),X("El riesgo inflacionario queda contenido: la lectura se inclina al lado expansivo. Una se\xF1al dovish."),X("Las dos se\xF1ales conviven en una misma intervenci\xF3n. Aqu\xED se compensan: el modelo devuelve neutral, con un score de {score}.",{score:`\u22120${Ai}002`})],a=-1;function c(h){h!==a&&(a=h,n.classList.remove("s0","s1","s2","s3"),n.classList.add(`s${h}`),SM=h,e&&(e.dataset.state=String(h)),r.textContent=s[h],o.forEach((f,g)=>{g===h?f.setAttribute("aria-current","step"):f.removeAttribute("aria-current")}))}let l=o.map(h=>h.querySelector(".demo-step-fill"));function u(h){let f=Math.min(3.9999,Math.max(0,h*4)),g=Math.floor(f),x=f-g,p=g===0?1/0:x/.1,m=g<3?(1-x)/.1:1/0;r.style.opacity=Math.min(1,p,m).toFixed(3),l.forEach((y,_)=>{y&&(y.style.width=`${Math.round(Math.min(1,Math.max(0,f-_))*100)}%`)})}let d=matchMedia("(prefers-reduced-motion: reduce)");if(o.forEach((h,f)=>{h.addEventListener("click",()=>{let g=e.getBoundingClientRect().top+window.scrollY,x=Math.max(1,e.offsetHeight-t.offsetHeight),p=g+x*((f+.5)/4);d.matches?ai.scrollTo(p,{immediate:!0}):ai.scrollTo(p,{duration:.9,easing:m=>1-Math.pow(1-m,3)})})}),c(0),d.matches){c(3),u(1);return}ScrollTrigger.create({trigger:e,start:"top top",end:"bottom bottom",scrub:!0,onUpdate:h=>{let f=Math.min(3,Math.max(0,Math.floor(h.progress*4)));c(f),u(h.progress)},onLeaveBack:()=>{c(0),u(0)},onLeave:()=>{c(3),u(1)}})})();uu(async()=>{let{initTimeline:i}=await Promise.resolve().then(()=>(kE(),zE));i()});uu(async()=>{let{initValidation:i}=await Promise.resolve().then(()=>(tv(),ev));i()});var GM=document.querySelectorAll("[data-quote]");GM.forEach(i=>{let e=i.dataset.quoteId,t=e?_n.find(a=>a.id===e):null;if(!t)return;let n=i.querySelector(".quote-text"),r=i.querySelector(".quote-author"),o=i.querySelector(".quote-tag"),s=ME(t);n&&(n.textContent=s?t.text:Os(t.text)),r&&(r.textContent=`\u2014 ${t.participant}, ${Xr(t)}${s?X(" (comunicado oficial)"):""}`),o&&(o.textContent=(t.label||"neutral").charAt(0).toUpperCase()+(t.label||"neutral").slice(1)),i.setAttribute("aria-label",X("Abrir cita {label} de {who}, {when}",{label:t.label,who:t.participant,when:Xr(t)}))});GM.forEach(i=>{gsap.fromTo(i,{opacity:0,y:24},{opacity:1,y:0,duration:.8,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 88%",toggleActions:"play none none reverse"}}),i.addEventListener("click",()=>{let e=i.dataset.quoteId,t=i.dataset.quoteParticipant,n=parseInt(i.dataset.quoteYear,10),r=e?_n.findIndex(o=>o.id===e):-1;if(r<0&&t&&(r=_n.findIndex(o=>o.participant===t&&o.year===n)),r<0&&t&&(r=_n.findIndex(o=>o.participant===t)),r>=0){Ro.card=i,Bs(r);let o=i.getBoundingClientRect();Ec(r,{x:o.left+o.width/2,y:o.top+o.height/2})}}),i.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),i.click())})});document.querySelectorAll("[data-closing]").forEach(i=>{if(i.matches("a, button")){gsap.fromTo(i,{opacity:0,y:16},{opacity:1,y:0,duration:.9,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 92%",toggleActions:"play none none reverse"}});return}let e=i.textContent.replace(/\s+/g," ").trim(),t=new SplitText(i,{type:"words",wordsClass:"word-reveal",aria:"none"});t.words.forEach(r=>r.setAttribute("aria-hidden","true"));let n=document.createElement("span");n.className="sr-only",n.textContent=e,i.appendChild(n),gsap.fromTo(t.words,{opacity:0,y:12},{opacity:1,y:0,duration:.7,stagger:.028,ease:"cinematicOut",scrollTrigger:{trigger:i,start:"top 85%",toggleActions:"play none none reverse"}})});var cR=[{trigger:"#stageObjective",color:"#0c1020"},{trigger:"#stageRoom",color:"#0b0f1c"},{trigger:"#stagePipeline",color:"#0c1020"},{trigger:"#stageResults",color:"#0b0f1c"},{trigger:"#stageVoices",color:"#0b101c"},{trigger:"#stageClosing",color:"#0a0e1a"}];cR.forEach(({trigger:i,color:e})=>{ScrollTrigger.create({id:`bg${i}`,trigger:i,start:"top center",end:"bottom center",onToggle:t=>{t.isActive&&(gsap.to("html",{backgroundColor:e,duration:1.2,ease:"power2.inOut"}),gsap.to("body",{backgroundColor:e,duration:1.2,ease:"power2.inOut"}))}})});var Jr=document.getElementById("ambientGlow"),qv=Jr||document.documentElement,lR=[{trigger:"#hero",alpha:.16},{trigger:"#stageObjective",alpha:.14},{trigger:"#stageRoom",alpha:.07},{trigger:"#stagePipeline",alpha:.018},{trigger:"#stageResults",alpha:.035},{trigger:"#stageVoices",alpha:.035},{trigger:"#stageClosing",alpha:.08}];function jp(i,e=!1){if(e){Jr?Jr.style.opacity=String(i):qv.style.setProperty("--ambient-alpha",String(i));return}let t=()=>Jr&&Jr.classList.remove("is-fading");Jr&&Jr.classList.add("is-fading"),gsap.to(qv,{...Jr?{opacity:i}:{"--ambient-alpha":i},duration:1.25,ease:"power2.inOut",overwrite:"auto",onComplete:t,onInterrupt:t})}jp(.16,!0);lR.forEach(({trigger:i,alpha:e})=>{ScrollTrigger.create({id:`ambient${i}`,trigger:i,start:"top center",end:"bottom center",onEnter:()=>jp(e),onEnterBack:()=>jp(e)})});var Yv=0,uR=()=>{ScrollTrigger.sort(),ScrollTrigger.refresh(),clearTimeout(Yv),Yv=setTimeout(()=>{ScrollTrigger.sort(),ScrollTrigger.refresh()},120)},dR=()=>{kM(),gm(),IM(),uR()},jv=0,hR=150;function pd(){clearTimeout(jv),jv=setTimeout(dR,hR)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(pd);window.addEventListener("load",pd);uc.onLoad=(()=>{let i=uc.onLoad;return()=>{i(),pd()}})();Bf(pd);(function(){if(!new URLSearchParams(location.search).has("probe"))return;let e=document.createElement("pre");e.style.cssText="position:fixed;left:8px;bottom:8px;z-index:99999;background:rgba(0,0,0,.85);color:#7CFC7C;font:12px/1.35 monospace;padding:8px;margin:0;pointer-events:none;border-radius:6px;max-width:92vw;white-space:pre-wrap",document.body.appendChild(e),window.__probe=[];let t=()=>{let n=document.querySelector("#methodDemo .demo-frame"),r=document.querySelector("#methodDemo .demo-stage");if(n&&r){let o=n.getBoundingClientRect(),s=r.getBoundingClientRect(),a={scrollY:Math.round(window.scrollY),stageTop:Math.round(s.top*10)/10,frameTop:Math.round(o.top*10)/10,offset:Math.round((o.top-s.top)*10)/10};window.__probe.push(a),window.__probe.length>3e3&&window.__probe.shift(),e.textContent=`scrollY ${a.scrollY}
stageTop ${a.stageTop}
frameTop ${a.frameTop}
offset ${a.offset}  (debe ser constante)`}requestAnimationFrame(t)};t()})();(function(){try{let l="color:#ffd76a;background:#0a0e1a;padding:2px 8px;border-radius:3px;",u="color:#8a93a6;background:#0a0e1a;padding:2px 0;";console.log("%cRPM \xB7 La sala donde ocurre la pol\xEDtica monetaria",l+"font-weight:bold;font-size:13px;"),console.log("%cThree.js + scroll cuadro a cuadro. Once a\xF1os de actas del Consejo del Banco Central de Chile, 2005\u20132015.",u),console.log("%cSi est\xE1s leyendo esto, eres de los nuestros: view-source bienvenido.",u)}catch{}let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?X("Vuelve a la sala \xB7 RPM 2005\u20132015"):t});let n=document.createElement("div");n.className="wow-grain",n.setAttribute("aria-hidden","true");let r=document.createElement("div");r.className="wow-vignette",r.setAttribute("aria-hidden","true"),document.body.appendChild(r),document.body.appendChild(n),document.addEventListener("click",l=>{let u=l.target?.closest?.('a[href^="#"]:not(.skip-link)');if(!u)return;let d=u.getAttribute("href");if(!d||d.length<2)return;let h=document.querySelector(d);h&&(l.preventDefault(),ai.scrollTo(h,{duration:e?0:1.7,easing:f=>1-Math.pow(1-f,4)}),h.setAttribute("tabindex","-1"),h.focus({preventScroll:!0}))});let o=[...document.querySelectorAll(".closing-cta, .voice-detail-actions button, .voice-detail-actions a")],s=9,a=(l,u)=>{for(let d=0;d<o.length;d++){let h=o[d],f=h.getBoundingClientRect();if(f.width===0){h.style.transform&&(h.style.transform="");continue}let g=l-(f.left+f.width/2),x=u-(f.top+f.height/2),p=Math.max(f.width,f.height)*.75+46,m=Math.hypot(g,x);if(m<p){let y=(1-m/p)*.32,_=N.clamp(g*y,-s,s),v=N.clamp(x*y,-s,s);h.style.transition="transform .18s ease-out",h.style.transform=`translate(${_.toFixed(1)}px, ${v.toFixed(1)}px)`}else h.style.transform&&(h.style.transition="transform .55s cubic-bezier(0.22, 1.4, 0.36, 1)",h.style.transform="")}};window.addEventListener("pointermove",l=>{l.pointerType!=="touch"&&a(l.clientX,l.clientY)},{passive:!0});let c="border-color .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s cubic-bezier(0.16,1,0.3,1)";document.querySelectorAll(".quote-card").forEach(l=>{l.addEventListener("pointermove",u=>{if(u.pointerType==="touch")return;let d=l.getBoundingClientRect(),h=(u.clientX-d.left)/d.width-.5,f=(u.clientY-d.top)/d.height-.5;l.style.transition=`transform .12s ease-out, ${c}`,l.style.transform=`perspective(800px) rotateX(${(-f*5).toFixed(2)}deg) rotateY(${(h*6).toFixed(2)}deg) translateY(-3px)`}),l.addEventListener("pointerleave",()=>{l.style.transition=`transform .6s cubic-bezier(0.22, 1.2, 0.36, 1), ${c}`,l.style.transform=""})})})();(function(){let e=[...document.querySelectorAll("#methodEvaluation strong[data-count]")];if(!e.length||wt||!("IntersectionObserver"in window))return;let t=(r,o,s)=>r.toFixed(o).replace(".",Ai)+s.replace(/&nbsp;/g,"\xA0"),n=(r,o)=>{let s=parseFloat(r.dataset.count),a=parseInt(r.dataset.decimals||"0",10),c=r.dataset.suffix||"",l=1500,u=performance.now()+o,d=h=>{let f=Math.min(Math.max((h-u)/l,0),1),g=1-Math.pow(1-f,4);r.textContent=t(s*g,a,c),f<1&&requestAnimationFrame(d)};requestAnimationFrame(d)};Bf(()=>{let r=new IntersectionObserver(o=>{o.some(s=>s.isIntersecting)&&(r.disconnect(),e.forEach((s,a)=>n(s,a*120)))},{threshold:.4});r.observe(e[0].closest(".method-eval-grid")||e[0])})})();
