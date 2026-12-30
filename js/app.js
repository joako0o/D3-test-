/* app.js — GENERADO por scripts/build-js.mjs. No editar: se pisa al correr
   `npm run build:js` (que `npm start` ejecuta solo).
   Fuentes: js/*.js (ver js/README.md) + three@0.160.0 (tree-shaken).
   Edítalas y corre `npm run build:js`. */
var tM=Object.defineProperty;var fr=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var em=(n,e)=>{for(var t in e)tM(n,t,{get:e[t],enumerable:!0})};function Nr(){let n=document.documentElement,e=window.visualViewport;return{width:Math.max(n?.clientWidth||e?.width||window.innerWidth,1),height:Math.max(n?.clientHeight||e?.height||window.innerHeight,1)}}function Fy(){return Nr().width<=767}function di(){return Wl===null&&(Wl=Object.freeze(Nr())),Wl}function nf(){Wl=null}var Wl,rf=fr(()=>{Wl=null;typeof window<"u"&&(window.addEventListener("resize",nf),window.addEventListener("orientationchange",nf),window.visualViewport&&window.visualViewport.addEventListener("resize",nf))});function Oy(){return Ai.pinned>=0?Ai.pinned:Ai.hover}function Xl(){return Ai.pinned>=0}function of(n){Ai.hover=n}function sf(){Ai.hover=-1}function Ts(n){Ai.pinned=n,Ai.hover=-1}function ql(){Ai.pinned=-1,Ai.hover=-1}var Ai,Ri,xo,Fr,af=fr(()=>{Ai={hover:-1,pinned:-1};Ri={participant:null,rendered:null,quoteIndex:-1},xo={card:null},Fr={index:-1}});var At,jT,KT,Wy,ff,Or,Ss,Xy,pf,qy,ws,Ia,Kl,Zl=fr(()=>{At=(n,e=0)=>{let t=Math.sin((n+1)*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},jT=(n,e,t)=>Math.min(Math.max(n,e),t),KT=n=>{let e=n?.score;return e==null||e===""||!Number.isFinite(Number(e))?.7:jT(Math.abs(Number(e)),0,1)},Wy=n=>{let e=n?.label||"neutral",t=KT(n),i=String(n?.date||"").length+String(n?.text||"").length,r=Math.sin(i*9301+49297)*233280,o=r-Math.floor(r);return e==="hawkish"?.3+t*.4:e==="dovish"?-(.3+t*.4):(o-.5)*.18},ff=(n,e)=>{if(n>=1)return 1;if(n<=0)return 0;let t=Math.min(e,100)/(1e3/60);return 1-Math.pow(1-n,t)},Or=(n,e,t,i)=>n+(e-n)*ff(t,i),Ss=n=>{let e=String(n??"");return e?/[“”«»"]/.test(e)?`\xAB${e}\xBB`:`\u201C${e}\u201D`:""},Xy=n=>/^Comunicado\b/i.test(String(n?.text||"")),pf=()=>typeof window<"u"&&window.CORPUS?window.CORPUS:null,qy=()=>pf()?.anios||[],ws=n=>{let e=pf()?.actores||[];if(!n)return null;let t=r=>String(r||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),i=t(n);return e.find(r=>t(r.actor)===i)||null},Ia=()=>pf()?.resumen||null,Kl=(n=Ia())=>{let e=Number(n?.filasValidas??n?.filas);return Number.isFinite(e)&&e>0?e:null}});var Mf,Xz,$y,Jy,Qy,Jl=fr(()=>{Mf=Object.freeze(Array.from({length:11},(n,e)=>2005+e)),Xz=Mf.length,$y=10,Jy=new Date(2005,0,1),Qy=new Date(2015,11,31)});var Ql,ZT,eE,$T,tE,iE=fr(()=>{Ql=n=>String(n||"").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g,""),ZT=["s","es","a","o","as","os","se","aria","arias","ario","arios"],eE=new Map,$T=n=>{let e=eE.get(n);if(!e){let t=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),i=ZT.join("|");e=new RegExp(`(^|[^a-z0-9])${t}(${i})?(?=$|[^a-z0-9])`),eE.set(n,e)}return e},tE=(n,e)=>{let t=Ql(e);return t?$T(t).test(String(n||"")):!1}});var nE={};em(nE,{initVoiceExplorer:()=>JT});function JT({quotes:n,openQuote:e,closeQuotePanel:t}){let i=document.getElementById("voiceRail"),r=document.getElementById("voiceDirectoryMeta"),o=document.getElementById("voiceDetailEmpty"),s=document.getElementById("voiceDetailContent"),a=document.getElementById("voiceDetailName"),c=document.getElementById("voiceDetailMeta"),l=document.getElementById("voiceDetailSummary"),u=document.getElementById("voiceDetailQuote"),d=document.getElementById("voiceDetailCitation"),h=document.getElementById("voiceDetailOpen"),f=document.getElementById("voiceProfileOpen"),g=document.getElementById("voiceProfilePanel"),x=document.getElementById("voiceProfileClose"),p=document.getElementById("voiceProfileTitle"),m=document.getElementById("voiceProfileSubtitle"),y=document.getElementById("voiceTopicList"),_=document.getElementById("voiceTopicOther"),v=document.getElementById("voiceProfileEvidenceQuote"),C=document.getElementById("voiceProfileEvidenceCitation"),w=document.getElementById("voiceProfileSource"),A=document.getElementById("voiceDetailCorpus"),L=document.getElementById("voiceDetailSource"),E=g?.querySelector(".voice-profile-dialog");if(!i||!r||!o||!s||!h||!f||!g||!E||!x||!y||!_||!v||!C||!w||!n.length)return;let M=O=>{let $=String(O.date||"").match(/^(\d{4})/);return Number($?$[1]:O.year)},I=new Map;n.forEach((O,$)=>{let pe=M(O);if(!Number.isFinite(pe)||pe<2005||pe>2015)return;let K=O.participant||"Participante an\xF3nimo";I.has(K)||I.set(K,[]),I.get(K).push({q:O,index:$,normalizedText:Ql(O.text)})});let F=Array.from(I,([O,$])=>{let pe=ws(O);if(pe?.tipo!=="miembro_consejo"||!pe.n)return null;let K={hawkish:0,dovish:0,neutral:0},S=$.map(({q:b})=>M(b)).filter(Number.isFinite);return $.forEach(({q:b})=>{let B=b.label in K?b.label:"neutral";K[B]+=1}),{name:O,rows:$,count:$.length,toneCounts:K,minYear:S.length?Math.min(...S):"\u2014",maxYear:S.length?Math.max(...S):"\u2014"}}).filter(Boolean).sort((O,$)=>$.count-O.count||O.name.localeCompare($.name,"es")),te=F.filter(O=>ws(O.name)?.apta).length,P=F.reduce((O,$)=>O+$.count,0);r.textContent=`${F.length} consejeros con citas \xB7 ${te} con muestra apta para comparaci\xF3n \xB7 ${P} citas curadas`,i.innerHTML="";let H=[],z=null,Q={hawkish:"hawkish (restrictiva)",dovish:"dovish (expansiva)",neutral:"neutral"},q=O=>Number(O).toLocaleString("es-CL"),j=(O,$=2)=>{let pe=Number(O);return Number.isFinite(pe)?`${pe>=0?"+":"\u2212"}${Math.abs(pe).toFixed($).replace(".",",")}`:"\u2014"},ie=O=>{if(!O||!O.length)return null;let $=O.slice().sort((pe,K)=>{let S=String(pe.q.date||pe.q.year||""),b=String(K.q.date||K.q.year||"");return S.localeCompare(b)||pe.index-K.index});return $[Math.floor(($.length-1)/2)]},se=O=>{let $=ws(O.name),pe=new Map((window.CORPUS?.topicos||[]).map(K=>[K.id,K]));return($?.perfilTematico?.ejes||[]).map(K=>{let S=(K.componentes||[]).map(J=>pe.get(J)).filter(Boolean),b=[...new Set(S.flatMap(J=>J.terminos||[]))].slice(0,5),B=O.rows.filter(J=>b.some(ee=>tE(J.normalizedText,Ql(ee))));return{definition:{id:K.id,short:K.corto,label:K.nombre},rows:B,value:Number(K.prop||0)*100,corpusShare:Number(K.proporcionCorpus||0)*100,index:K.indiceBase100,components:S,terms:b,sampleSize:Number($?.perfilTematico?.muestra||0),comparisonEligible:!!$?.perfilTematico?.aptaRadarComparativo}})},fe=(O,$,pe)=>{y.innerHTML="",O.forEach(K=>{let S=document.createElement("button");S.type="button",S.className="voice-topic-row",S.setAttribute("aria-pressed","false"),S.setAttribute("aria-label",`${K.definition.label}: ${K.value.toFixed(1).replace(".",",")} por ciento de la mezcla en los seis ejes seleccionados; referencia del corpus ${K.corpusShare.toFixed(1).replace(".",",")} por ciento.`);let b=document.createElement("span");b.className="voice-topic-row-top";let B=document.createElement("span");B.textContent=K.definition.label;let J=document.createElement("strong");J.textContent=`${K.value.toFixed(1).replace(".",",")} %`,b.append(B,J);let ee=document.createElement("span");ee.className="voice-topic-track",ee.setAttribute("aria-hidden","true");let re=document.createElement("i");re.className="voice-topic-bar",re.style.width=`${Math.max(0,Math.min(100,K.value))}%`;let xe=document.createElement("i");xe.className="voice-topic-reference",xe.style.left=`${Math.max(0,Math.min(100,K.corpusShare))}%`,ee.append(re,xe);let le=document.createElement("span");le.className="voice-topic-terms";let ge=K.comparisonEligible?`\xCDndice base 100 ${Number(K.index??0).toFixed(0)}`:`Muestra NMF descriptiva ${q(K.sampleSize)}; \xEDndice comparativo omitido`;le.textContent=`${ge} \xB7 referencia corpus ${K.corpusShare.toFixed(1).replace(".",",")} %`,S.append(b,ee,le),S.addEventListener("click",()=>{y.querySelectorAll(".voice-topic-row").forEach(be=>{let Fe=be===S;be.classList.toggle("is-active",Fe),be.setAttribute("aria-pressed",String(Fe))}),ve($,K.rows,K.definition.label,!1)}),y.appendChild(S)})},X=O=>{_.innerHTML="";let $=O?.perfilTematico?.otrosComponentes||[],pe=document.createElement("details");pe.className="voice-topic-other-details";let K=document.createElement("summary"),S=Number(O?.perfilTematico?.otrosProp||0)*100;K.textContent=`Otros componentes \xB7 ${$.length} \xB7 ${S.toFixed(1).replace(".",",")} % de los 14 t\xF3picos`,pe.appendChild(K);let b=document.createElement("p");b.className="voice-topic-other-note",b.textContent="FASE_2 excluye estos componentes de la comparaci\xF3n de especializaci\xF3n: re\xFAnen estructura documental, decisiones comunes y un tema financiero mixto. Se muestran para transparencia y no se suman como un solo eje.",pe.appendChild(b);let B=document.createElement("ul");return B.className="voice-topic-other-list",$.forEach(J=>{let ee=document.createElement("li");ee.dataset.topicComponent=J.id;let re=document.createElement("span");re.className="voice-topic-other-row";let xe=document.createElement("span");xe.className="voice-topic-other-heading",xe.textContent=J.nombre;let le=document.createElement("strong"),ge=Number(J.proporcionSobre14||0)*100;le.textContent=`${ge.toFixed(1).replace(".",",")} %`,xe.appendChild(le);let be=document.createElement("span");be.className="voice-topic-other-track",be.setAttribute("aria-hidden","true");let Fe=document.createElement("i");Fe.style.width=`${Math.min(100,Math.max(0,ge))}%`,be.appendChild(Fe),re.append(xe,be),ee.appendChild(re),B.appendChild(ee)}),pe.appendChild(B),_.appendChild(pe),pe},ne=null,ue=null;function ve(O,$,pe=null,K=!0){let S=ie($)||(K?ie(O.rows):null);if(!S){v.textContent=pe?`La muestra curada no contiene una coincidencia l\xE9xica para \xAB${pe}\xBB; no se presenta una cita general como si representara ese tema.`:"No hay una cita atribuida en la muestra curada para esta voz.",C.textContent="",w.hidden=!0,w.removeAttribute("href");return}v.textContent=Ss(S.q.text||"Sin texto disponible"),C.textContent=`\u2014 ${S.q.participant||O.name}, ${S.q.formatted_date||S.q.date||S.q.year||"fecha no especificada"}`,S.q.source?(w.href=S.q.source,w.hidden=!1):(w.hidden=!0,w.removeAttribute("href"))}function Me(O,$=null){if(!O)return;let pe=se(O),K=ws(O.name);p.textContent=O.name;let S=K?.apta?" \xB7 muestra NMF apta para comparar":" \xB7 muestra NMF descriptiva: bajo el m\xEDnimo de 100 intervenciones NMF para comparar perfiles";m.textContent=`${Number(K?.n||0).toLocaleString("es-CL")} filas H/D/N en ${Number(K?.reuniones||0).toLocaleString("es-CL")} reuniones del corpus analizable \xB7 muestra curada visible: ${O.count} fragmentos${S}`,fe(pe,O,O.count);let b=X(K),B=pe.find(J=>J.definition.id===$);if(B){let J=y.querySelectorAll(".voice-topic-row")[pe.indexOf(B)];J?.classList.add("is-active"),J?.setAttribute("aria-pressed","true")}else y.querySelector(".voice-topic-row")?.setAttribute("tabindex","0");b?.querySelector("summary")?.setAttribute("tabindex","0"),ve(O,B?.rows||O.rows,B?.definition.label||null,!B)}function Be(O){O&&(Me(O),ue=document.activeElement,g.hidden=!1,g.setAttribute("aria-hidden","false"),g.removeAttribute("inert"),document.body.classList.add("voice-profile-modal-open"),requestAnimationFrame(()=>g.classList.add("is-open")),x.focus({preventScroll:!0}))}function Ne(){g.hidden||(g.classList.remove("is-open"),g.setAttribute("aria-hidden","true"),g.setAttribute("inert",""),document.body.classList.remove("voice-profile-modal-open"),clearTimeout(ne),ne=setTimeout(()=>{g.hidden=!0,ue&&typeof ue.focus=="function"&&ue.focus({preventScroll:!0}),ue=null},340))}let De=()=>[...g.querySelectorAll('a[href], button:not([disabled]):not([hidden]), [tabindex]:not([tabindex="-1"])')].map(O=>O).filter(O=>!O.hidden&&!O.closest("[hidden]")&&!O.closest("[inert]")&&(O.getClientRects().length>0||window.getComputedStyle(O).display!=="none"&&window.getComputedStyle(O).visibility!=="hidden"));g.setAttribute("inert",""),g.addEventListener("click",O=>{O.target===g&&Ne()}),x.addEventListener("click",Ne),g.querySelectorAll("[data-voice-profile-close]").forEach(O=>O.addEventListener("click",Ne)),g.querySelector(".voice-profile-dialog")?.addEventListener("keydown",O=>{O.key!=="Enter"&&O.key!==" "||!(O.target instanceof HTMLElement)||!O.target.matches(".voice-topic-row")||(O.preventDefault(),O.target.click())}),window.addEventListener("keydown",O=>{if(O.key==="Escape"&&!g.hidden){O.preventDefault(),Ne();return}if(O.key!=="Tab"||g.hidden)return;let $=De();if(!$.length){O.preventDefault(),x.focus({preventScroll:!0});return}let pe=$[0],K=$[$.length-1];O.shiftKey&&(document.activeElement===pe||!g.contains(document.activeElement))?(O.preventDefault(),K.focus()):!O.shiftKey&&(document.activeElement===K||!g.contains(document.activeElement))&&(O.preventDefault(),pe.focus())});function k(O){if(!O){o.hidden=!1,s.hidden=!0,Ri.quoteIndex=-1;return}let $=ie(O.rows),pe=[`${O.toneCounts.hawkish} ${Q.hawkish}`,`${O.toneCounts.dovish} ${Q.dovish}`,`${O.toneCounts.neutral} neutral${O.toneCounts.neutral===1?"":"es"}`].join(" \xB7 ");if(o.hidden=!0,s.hidden=!1,a.textContent=O.name,c.textContent=`${O.count} ${O.count===1?"fragmento citado":"fragmentos citados"} \xB7 ${O.minYear}\u2013${O.maxYear}`,l.textContent=`Se\xF1ales detectadas en sus fragmentos citados: ${pe}.`,u.textContent=Ss($.q.text||"Sin texto disponible"),d.textContent=`\u2014 ${$.q.participant||O.name}, ${$.q.formatted_date||$.q.date||$.q.year||"fecha no especificada"}`,Ri.quoteIndex=$.index,L&&($.q.source?(L.hidden=!1,L.href=$.q.source):(L.hidden=!0,L.removeAttribute("href"))),A){let K=ws(O.name);if(K){A.hidden=!1,A.innerHTML="";let S=document.createElement("strong");S.textContent=`${q(K.n)} filas H/D/N en el corpus analizable`,A.append(S,document.createTextNode(` (${q(K.reuniones)} ${K.reuniones===1?"reuni\xF3n":"reuniones"} de 132) \xB7 H ${q(K.h)} / D ${q(K.d)} / N ${q(K.n_)} \xB7 score medio ${j(K.score)} (no calibrado)`))}else A.hidden=!0,A.textContent=""}}function Kt(O){z=z===O?null:O,Ri.participant=z,z&&(Ri.rendered=z),H.forEach(({card:$,voice:pe})=>{let K=pe.name===z;$.setAttribute("aria-pressed",String(K))}),k(z?F.find($=>$.name===z):null),typeof t=="function"&&t()}f.addEventListener("click",()=>{let O=z?F.find($=>$.name===z):null;Be(O)}),F.forEach((O,$)=>{let pe=document.createElement("div");pe.setAttribute("role","listitem"),pe.className="voice-card-item";let K=document.createElement("button");K.type="button",K.className="voice-card",K.setAttribute("aria-pressed","false"),K.setAttribute("aria-label",`Seleccionar ${O.name}: ${O.count} ${O.count===1?"fragmento citado":"fragmentos citados"} entre ${O.minYear} y ${O.maxYear}.`),K.innerHTML=`
      <span class="voice-card-index"></span>
      <span class="voice-card-name"></span>
      <span class="voice-card-meta"></span>
      <span class="voice-card-years"></span>
      <span class="voice-signal-bar" aria-hidden="true">
        <i class="hawkish"></i><i class="dovish"></i><i class="neutral"></i>
      </span>`,K.querySelector(".voice-card-index").textContent=String($+1).padStart(2,"0"),K.querySelector(".voice-card-name").textContent=O.name,K.querySelector(".voice-card-meta").textContent=`${O.count} ${O.count===1?"fragmento citado":"fragmentos citados"}`,K.querySelector(".voice-card-years").textContent=`${O.minYear}\u2013${O.maxYear}`,["hawkish","dovish","neutral"].forEach(S=>{K.querySelector(`.voice-signal-bar .${S}`).style.width=`${O.toneCounts[S]/O.count*100}%`}),K.addEventListener("click",()=>Kt(O.name)),pe.appendChild(K),i.appendChild(pe),H.push({card:K,voice:O})});let we="Enrique Marshall Rivera";F.some(O=>O.name===we)&&Kt(we),h.addEventListener("click",()=>{Ri.quoteIndex<0||(Ts(Ri.quoteIndex),e(Ri.quoteIndex,{x:window.innerWidth*.54,y:window.innerHeight*.62}))})}var rE=fr(()=>{af();iE();Jl();Zl()});function bf(){return _o||(window.d3?(_o=Promise.resolve(window.d3),_o):(_o=new Promise((n,e)=>{let t=document.createElement("script");t.src="js/vendor/d3.min.js",t.async=!0,t.onload=()=>n(window.d3),t.onerror=()=>{_o=null,e(new Error("No se pudo cargar js/vendor/d3.min.js"))},document.head.appendChild(t)}),_o))}var _o,oE=fr(()=>{_o=null});var uE={};em(uE,{annualPointLabel:()=>Tf,bindAnnualPointInteractions:()=>aE,getAnnualComposition:()=>QT,getTimelineNote:()=>cE,initTimeline:()=>MS,renderAnnualDetail:()=>Sf});function tS(n){let e=n.height<620,t=Math.min(1060,n.width-40),i=e?Math.max(230,Math.min(300,n.height-132)):320,r=e?{top:24,right:18,bottom:44,left:46}:{top:40,right:30,bottom:60,left:56};return{shortViewport:e,width:t,height:i,margin:r,innerW:t-r.left-r.right,innerH:i-r.top-r.bottom}}function iS(n,e,t){let i=d3.scaleTime().domain([Jy,Qy]).range([0,e]),r=d3.max(n,s=>Math.abs(s.value))||.1,o=d3.scaleLinear().domain([-r,r]).nice(5).range([t,0]);return{x:i,y:o}}function nS(n,e,t,i,r,o){n.append("g").attr("transform",`translate(0,${r})`).call(d3.axisBottom(e).ticks(d3.timeYear.every(i<520?4:2)).tickFormat(d3.timeFormat("%Y"))).selectAll("text").style("fill","#e8ecf5").style("font-size","clamp(14px, 1.25vw, 16px)"),n.selectAll(".domain, .tick line").style("stroke","rgba(255,255,255,0.12)"),n.append("g").call(d3.axisLeft(t).ticks(4).tickFormat(s=>{if(Math.abs(s)<1e-9)return"0";let a=o===2?d3.format(".2f")(Math.abs(s)):d3.format(".1f")(Math.abs(s));return`${s>0?"+":"\u2212"}${a}`})).selectAll("text").style("fill","#e8ecf5").style("font-size","clamp(13px, 1.15vw, 15px)"),n.selectAll(".domain").style("stroke","none"),n.selectAll(".tick line").style("stroke","rgba(255,255,255,0.06)")}function rS(n,e,t){n.append("line").attr("x1",0).attr("x2",t).attr("y1",e(0)).attr("y2",e(0)).style("stroke","rgba(255,255,255,0.15)").style("stroke-dasharray","4,4")}function oS(n){let e="lineGrad",t=n.append("defs").append("linearGradient").attr("id",e).attr("x1","0%").attr("x2","100%");return t.append("stop").attr("offset","0%").attr("stop-color","#8ab4f8"),t.append("stop").attr("offset","50%").attr("stop-color","#ffd76a"),t.append("stop").attr("offset","100%").attr("stop-color","#8ab4f8"),e}function sS(n,e,t,i,r){let o=d3.line().defined(c=>c.value!==null).x(c=>t(c.date)).y(c=>i(c.value)).curve(d3.curveLinear),s=n.append("path").datum(e).attr("fill","none").attr("stroke",`url(#${r})`).attr("stroke-width",2.5).attr("d",o),a=s.node().getTotalLength();return s.attr("stroke-dasharray",a).attr("stroke-dashoffset",a),{path:s,totalLen:a}}function aS(n){let e=n.append("g").attr("class","timeline-spark").attr("opacity",0).attr("aria-hidden","true");e.append("circle").attr("class","timeline-spark-halo").attr("r",9),e.append("circle").attr("class","timeline-spark-core").attr("r",3.2);let t=n.append("text").attr("class","timeline-spark-year").attr("text-anchor","middle").attr("aria-hidden","true");return{spark:e,sparkYear:t}}function cS(n,e,t){let i=[];return n.forEach(r=>{let o=e(r.date),s=t/(2*Math.max(1,n.length-1)),a=Math.max(0,Number(r.reuniones)||0);for(let c=0;c<a;c+=1)i.push({cx:o-s+(c+.5)/a*2*s})}),i}function lS(n,e,t){return n.append("g").attr("class","timeline-meetings").attr("aria-hidden","true").selectAll("line").data(e).enter().append("line").attr("x1",i=>i.cx).attr("x2",i=>i.cx).attr("y1",t-8).attr("y2",t-2).style("stroke","rgba(255,255,255,0.13)").style("stroke-width",1.5)}function dS(n,e,t,i){return n.append("g").attr("class","timeline-points").selectAll("circle").data(e).enter().append("circle").attr("class","timeline-point").attr("cx",r=>t(r.date)).attr("cy",r=>i(r.value)).attr("r",4).style("fill",uS).style("stroke","#0a0e1a").style("stroke-width",2).style("opacity",.16)}function hS(n,e,t){let i=n.nodes();i.forEach((r,o)=>{r.setAttribute("role","button"),r.setAttribute("tabindex",o===0?"0":"-1"),r.setAttribute("aria-pressed",o===0?"true":"false"),r.setAttribute("aria-label",Tf(r.__data__))}),aE(i,e,r=>Sf(document,r),t),n.append("title").text(Tf)}function fS(n,e,t,i,r,o){let s=o<520?2:1;return n.append("g").attr("class","timeline-values").selectAll("text").data(e.filter((a,c)=>c%s===0)).enter().append("text").attr("x",a=>t(a.date)).attr("y",a=>i(a.value)+(a.value>=0?-10:16)).attr("text-anchor","middle").style("fill","rgba(232,236,245,0.62)").style("font","600 10px var(--font-body)").style("font-variant-numeric","tabular-nums").style("opacity",.08).text(a=>`${a.value>=0?"+":"\u2212"}${Math.abs(a.value).toFixed(r).replace(".",",")}`)}function pS(n,e,t){n.append("text").attr("class","timeline-direction timeline-direction--high").attr("x",e).attr("y",12).attr("text-anchor","end").text("Hawkish \xB7 se\xF1al restrictiva +"),n.append("text").attr("class","timeline-direction timeline-direction--low").attr("x",e).attr("y",t+26).attr("text-anchor","end").text("Dovish \xB7 se\xF1al expansiva \u2212")}function mS(n,e,t,i){let r=i,o=0;for(let s=0;s<e.length&&n>=t(e[s].date)-.5;s+=1)r=e[s].year,o=e[s].value;return{year:r,value:o}}function gS(n){return e=>{if(!n.path)return;let t=Math.max(0,Math.min(1,e)),i=t*n.totalLen;n.path.attr("stroke-dashoffset",n.totalLen-i);let r=n.path.node().getPointAtLength(i),o=r.x;n.spark.attr("transform",`translate(${r.x},${r.y})`).attr("opacity",t>.004?1:0);let{year:s,value:a}=mS(o,n.series,n.x,2005);n.sparkYear.attr("x",Math.max(16,Math.min(n.innerW-16,o))).attr("y",a>=0?Math.min(n.innerH-14,r.y+24):Math.max(14,r.y-22)).text(String(s));let c=l=>l<=o+.5;n.points.style("opacity",l=>c(n.x(l.date))?.95:.16),n.valueLabels.style("opacity",l=>c(n.x(l.date))?1:.08),n.meetingTicks.style("stroke",l=>c(l.cx)?"rgba(255,215,106,0.75)":"rgba(255,255,255,0.13)")}}function lE(n){let{state:e}=n,t=document.getElementById("timelineContainer");if(!t)return;let i=n.yearSelect?.value||String(2005);e.built&&d3.select(t).selectAll("*").remove(),e.built=!0;let r=tS(Nr()),{width:o,height:s,margin:a,innerW:c,innerH:l}=r,u=n.corpusSeries,d=new Map(u.map(I=>[I.year,I])),h=eS;n.noteEl&&(n.noteEl.innerHTML=h.note(Ia())),n.timelineDetail&&n.timelineDetail.setAttribute("aria-describedby","timelineSelectedSummary timelineCompositionText");let f=d3.select(t).append("svg").attr("width",o).attr("height",s).attr("viewBox",`0 0 ${o} ${s}`).attr("role","group").attr("aria-label",h.aria).attr("aria-describedby","timelineNote").style("max-width","100%").style("height","auto"),g=f.append("g").attr("transform",`translate(${a.left},${a.top})`),{x,y:p}=iS(u,c,l),m=2;nS(g,x,p,o,l,m),rS(g,p,c);let y=oS(f),_=n.years.map(I=>d.get(I)||{year:I,date:new Date(I,6,1),value:null,hasSample:!1}),{path:v,totalLen:C}=sS(g,_,x,p,y);e.path=v,e.totalLen=C;let{spark:w,sparkYear:A}=aS(g),L=lS(g,cS(u,x,c),l),E=dS(g,u,x,p);hS(E,u,i);let M=fS(g,u,x,p,m,o);pS(g,c,l),gsap.to(t,{opacity:1,duration:.3}),e.render=gS({path:v,totalLen:C,series:u,x,innerW:c,innerH:l,spark:w,sparkYear:A,points:E,valueLabels:M,meetingTicks:L}),n.syncPinHeight(),e.pinRefreshScheduled||(e.pinRefreshScheduled=!0,requestAnimationFrame(()=>{e.pinRefreshScheduled=!1,ScrollTrigger.refresh()}))}function xS(n){return()=>{n.state.pending||(n.state.pending=!0,bf().then(()=>{n.state.pending=!1,lE(n)}).catch(t=>{n.state.pending=!1,console.warn("L\xEDnea de tiempo sin d3:",t)}))}}function _S(){let n=Array.from({length:11},(o,s)=>2005+s),e=document.getElementById("timelineNote"),t=qy().filter(o=>n.includes(o.anio)).map(o=>({year:o.anio,date:new Date(o.anio,6,1),value:Number(o.tono),h:o.h,d:o.d,n_:o.n_,total:o.n,reuniones:o.reuniones})),i=document.getElementById("timelineDetail"),r=document.getElementById("timelineYearSelect");return r&&(r.innerHTML="",t.forEach(o=>{let s=document.createElement("option");s.value=String(o.year),s.textContent=String(o.year),r.appendChild(s)})),Sf(document,t.find(o=>o.year===2005)),{years:n,corpusSeries:t,noteEl:e,timelineDetail:i,yearSelect:r}}function yS(n,e){return()=>{let i=[n,document.getElementById("timelineNote"),document.getElementById("timelineContainer"),document.querySelector(".timeline-next"),document.getElementById("timelineDetail")].filter(r=>r!==null).reduce((r,o)=>r+o.getBoundingClientRect().height,0);e.style.minHeight=`${Math.max(window.innerHeight,i+window.innerHeight*.16)}px`}}function ES(){let n=document.getElementById("stageResults");if(!n)return!1;let e=n.getBoundingClientRect();return e.top<window.innerHeight*2.5&&e.bottom>-window.innerHeight*1.5}function vS(){let n=document.getElementById("stageResults");if(!n||typeof IntersectionObserver>"u")return;let e=new IntersectionObserver(t=>{t.some(i=>i.isIntersecting)&&(e.disconnect(),bf().catch(()=>{}))},{rootMargin:"150% 0px 150% 0px"});e.observe(n)}function MS(){let n=document.querySelector("[data-timeline-title]"),e=document.getElementById("stageTimeline"),t=document.querySelector(".timeline-pin-wrapper");if(!e||!t||!n)return;let i=yS(n,t);i(),window.addEventListener("resize",i),ScrollTrigger.addEventListener("refresh",i),window.__timelineResizeCleanup=()=>ScrollTrigger.removeEventListener("refresh",i),gsap.fromTo(n,{opacity:0,y:20},{opacity:1,y:0,duration:.8,ease:"cinematicOut",scrollTrigger:{trigger:n,start:"top 88%",toggleActions:"play none none reverse"}});let r={built:!1,pending:!1,path:null,totalLen:0,render:()=>{},pinRefreshScheduled:!1},o={..._S(),state:r,syncPinHeight:i},s=xS(o);vS(),bS(o,s)}function bS(n,e){ScrollTrigger.create({trigger:"#stageResults",start:"top 85%",once:!0,onEnter:()=>e()});let t;window.addEventListener("resize",()=>{clearTimeout(t),t=setTimeout(()=>{n.state.built&&lE(n)},200)}),ScrollTrigger.create({trigger:"#stageTimeline",start:"top top",end:"bottom bottom",pin:".timeline-pin-wrapper",scrub:.5,onUpdate:i=>n.state.render(i.progress),onRefresh:()=>{!n.state.built&&ES()&&e()}})}var Sf,Tf,sE,aE,cE,QT,eS,uS,dE=fr(()=>{oE();rf();Jl();Zl();Sf=(n,e)=>{let t=n.getElementById("timelineSelectedYear"),i=n.getElementById("timelineYearSelect"),r=n.getElementById("timelineSelectedSummary"),o=n.getElementById("timelineCompositionText"),s=n.getElementById("timelineHawkish"),a=n.getElementById("timelineDovish"),c=n.getElementById("timelineNeutral"),l=n.getElementById("timelineShareSummary");if(!e||!t||!r||!o||!s||!a||!c)return;let u=e.year??e.anio,d=Number(e.total??e.n)||0,h=Number(e.h)||0,f=Number(e.d)||0,g=Number(e.n_)||0;t.textContent=String(u),i&&(i.value=String(u));let x=Number(e.value??e.tono??0);if(r.textContent=`${d.toLocaleString("es-CL")} intervenciones H/D/N \xB7 ${Number(e.reuniones||0).toLocaleString("es-CL")} reuniones \xB7 se\xF1al textual ${x>=0?"+":"\u2212"}${Math.abs(x).toFixed(3).replace(".",",")}`,o.textContent=`Hawkish ${h.toLocaleString("es-CL")} \xB7 Dovish ${f.toLocaleString("es-CL")} \xB7 Neutral ${g.toLocaleString("es-CL")}`,l){let p=m=>`${d?(m/d*100).toFixed(1).replace(".",","):"0,0"} %`;l.textContent=`Participaci\xF3n del a\xF1o \xB7 Hawkish ${p(h)} \xB7 Dovish ${p(f)} \xB7 Neutral ${p(g)}`}s.style.width=`${d?h/d*100:0}%`,a.style.width=`${d?f/d*100:0}%`,c.style.width=`${d?g/d*100:0}%`},Tf=(n={})=>{let e=n.year??n.anio,t=Number(n.value??n.tono??0),i=Number(n.total??n.n)||0,r=Number(n.h)||0,o=Number(n.d)||0,s=Number(n.n_)||0,a=`${t>=0?"+":"\u2212"}${Math.abs(t).toFixed(3).replace(".",",")}`;return`${e}: se\xF1al textual ${a} \xB7 ${i.toLocaleString("es-CL")} intervenciones (H ${r.toLocaleString("es-CL")} / D ${o.toLocaleString("es-CL")} / N ${s.toLocaleString("es-CL")}) \xB7 ${Number(n.reuniones||0).toLocaleString("es-CL")} reuniones`},sE=new WeakMap,aE=(n,e,t,i=null)=>{let r=Array.isArray(n[0])?n:[n],o=e.map((d,h)=>r.map(f=>f[h]).filter(Boolean)),a=o.flat()[0]?.ownerDocument?.getElementById("timelineYearSelect"),c=-1,l=(d,h=!1,f=0)=>{d<0||d>=e.length||!o[d]?.length||(c=d,o.forEach((g,x)=>{let p=x===c;g.forEach(m=>{m.setAttribute("aria-pressed",String(p)),m.setAttribute("tabindex",p?"0":"-1"),m.classList.toggle("is-selected",p),m.tagName.toLowerCase()==="circle"&&m.setAttribute("r",p?"6":"4")})}),h&&o[d][f]?.focus(),a&&(a.value=String(e[d].year??e[d].anio)),t(e[d]))};if(a){let d=sE.get(a);d||(d={selectYear:null},a.addEventListener("change",()=>d.selectYear?.(a.value)),sE.set(a,d)),d.selectYear=h=>{let f=e.findIndex(g=>String(g.year??g.anio)===String(h));f>=0&&l(f)}}r.forEach((d,h)=>{d.forEach((f,g)=>{f.addEventListener("click",()=>l(g)),f.addEventListener("keydown",x=>{let p=null;x.key==="Enter"||x.key===" "?p=g:x.key==="ArrowRight"||x.key==="ArrowDown"?p=Math.min(e.length-1,g+1):x.key==="ArrowLeft"||x.key==="ArrowUp"?p=Math.max(0,g-1):x.key==="Home"?p=0:x.key==="End"&&(p=e.length-1),p!==null&&(x.preventDefault(),l(p,p!==g,h))})})});let u=e.findIndex(d=>String(d.year??d.anio)===String(i));e.length&&l(u>=0?u:0)},cE=n=>{let e=Kl(n)||0,t=n?.noDecidibles??0,i=e?(n.neutral/e*100).toFixed(1).replace(".",","):"\u2014";return`Cada punto calcula <strong>(hawkish \u2212 dovish) / total H/D/N del a\xF1o</strong>; incluye las intervenciones neutrales. La serie suma ${e.toLocaleString("es-CL")} intervenciones clasificables; el archivo bruto contiene ${n?.filas?.toLocaleString("es-CL")??"9.725"} filas y ${t} no decidible queda fuera. Neutrales en el universo clasificable: ${i} %. H/D/N es se\xF1al textual, no una medici\xF3n de la decisi\xF3n efectiva; el score del modelo no est\xE1 calibrado.`},QT=n=>n.map(e=>{let t=Number(e.n)||0,i=Number(e.h)||0,r=Number(e.d)||0,o=Number(e.n_)||0;return{year:Number(e.year??e.anio),total:t,hawkish:i,dovish:r,neutral:o,shares:t>0?{hawkish:i/t,dovish:r/t,neutral:o/t}:{hawkish:0,dovish:0,neutral:0}}}),eS={aria:"Se\xF1al textual anual del corpus: (hawkish \u2212 dovish) sobre el total de intervenciones H/D/N clasificables de cada a\xF1o",note:cE};uS=n=>n.value>0?"#ffd76a":n.value<0?"#8ab4f8":"#cfd6e4"});var tm=0,Zu=1,im=2;var cc=1,nm=2,nn=3,Jt=0,Mt=1,Dt=2;var ki=0,Hn=1,pr=2,$u=3,Qs=4,lc=5,rn=100,rm=101,om=102,Ju=103,Qu=104,uc=200,Do=201,sm=202,am=203,ea=204,ta=205,cm=206,lm=207,um=208,dm=209,hm=210,fm=211,pm=212,mm=213,gm=214,xm=0,_m=1,ym=2,Io=3,Em=4,vm=5,Mm=6,bm=7,dc=0,Tm=1,Sm=2,Gi=0,wm=1,Am=2,Rm=3,hc=4,Cm=5,Lm=6,ed="attached",Pm="detached",td=300,on=301,Tn=302,ia=303,na=304,mr=306,sn=1e3,zt=1001,eo=1002,bt=1003,ra=1004;var Uo=1005;var Bt=1006,fc=1007;var Vi=1008;var Pi=1009,Dm=1010,Im=1011,No=1012,pc=1013,Di=1014,xi=1015,zn=1016,mc=1017,gc=1018,Wi=1020,Um=1021,kt=1023,Nm=1024,Fm=1025,an=1026,Sn=1027,Om=1028,xc=1029,Bm=1030,_c=1031,yc=1033,Ec=33776,vc=33777,Mc=33778,bc=33779,id=35840,nd=35841,rd=35842,od=35843,Tc=36196,sd=37492,ad=37496,cd=37808,ld=37809,ud=37810,dd=37811,hd=37812,fd=37813,pd=37814,md=37815,gd=37816,xd=37817,_d=37818,yd=37819,Ed=37820,vd=37821,Sc=36492,Md=36494,bd=36495,Hm=36283,Td=36284,Sd=36285,wd=36286;var kn=2300,Gn=2301,wc=2302,Ad=2400,Rd=2401,Cd=2402,zm=2500;var km=0,Ac=1,oa=2,Rc=3e3,cn=3001,Gm=3200,Vm=3201,Cc=0,Wm=1,Qt="",Qe="srgb",ht="srgb-linear",Fo="display-p3",to="display-p3-linear",Oo="linear",st="srgb",Bo="rec709",Ho="p3";var io=7680;var Ld=519,Xm=512,qm=513,Ym=514,Lc=515,jm=516,Km=517,Zm=518,$m=519,sa=35044;var Pd="300 es",aa=1035,bi=2e3,no=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jm=1234567,gr=Math.PI/180,Vn=180/Math.PI;function Gt(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function Pc(n,e){return(n%e+e)%e}function iM(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function nM(n,e,t){return n!==e?(t-n)/(e-n):0}function zo(n,e,t){return(1-t)*n+t*e}function rM(n,e,t,i){return zo(n,e,1-Math.exp(-t*i))}function oM(n,e=1){return e-Math.abs(Pc(n,e*2)-e)}function sM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function aM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function lM(n,e){return n+Math.random()*(e-n)}function uM(n){return n*(.5-Math.random())}function dM(n){n!==void 0&&(Jm=n);let e=Jm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hM(n){return n*gr}function fM(n){return n*Vn}function Dc(n){return(n&n-1)===0&&n!==0}function pM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ko(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mM(n,e,t,i,r){let o=Math.cos,s=Math.sin,a=o(t/2),c=s(t/2),l=o((e+i)/2),u=s((e+i)/2),d=o((e-i)/2),h=s((e-i)/2),f=o((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function at(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var U={DEG2RAD:gr,RAD2DEG:Vn,generateUUID:Gt,clamp:Lt,euclideanModulo:Pc,mapLinear:iM,inverseLerp:nM,lerp:zo,damp:rM,pingpong:oM,smoothstep:sM,smootherstep:aM,randInt:cM,randFloat:lM,randFloatSpread:uM,seededRandom:dM,degToRad:hM,radToDeg:fM,isPowerOfTwo:Dc,ceilPowerOfTwo:pM,floorPowerOfTwo:ko,setQuaternionFromProperEuler:mM,normalize:at,denormalize:Xi};var _e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var Pe=class n{constructor(e,t,i,r,o,s,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l)}set(e,t,i,r,o,s,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=r[0],p=r[3],m=r[6],y=r[1],_=r[4],v=r[7],C=r[2],w=r[5],A=r[8];return o[0]=s*x+a*y+c*C,o[3]=s*p+a*_+c*w,o[6]=s*m+a*v+c*A,o[1]=l*x+u*y+d*C,o[4]=l*p+u*_+d*w,o[7]=l*m+u*v+d*A,o[2]=h*x+f*y+g*C,o[5]=h*p+f*_+g*w,o[8]=h*m+f*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*a*l-i*o*u+i*a*c+r*o*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*s-a*l,h=a*c-u*o,f=l*o-s*c,g=t*d+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*s)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*o-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(s*t-i*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-r*l,r*c,-r*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dd.makeScale(e,t)),this}rotate(e){return this.premultiply(Dd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dd=new Pe;function Ic(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function eg(){let n=xr("canvas");return n.style.display="block",n}var Qm={};function _r(n){n in Qm||(Qm[n]=!0,console.warn(n))}var tg=new Pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ig=new Pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Uc={[ht]:{transfer:Oo,primaries:Bo,toReference:n=>n,fromReference:n=>n},[Qe]:{transfer:st,primaries:Bo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[to]:{transfer:Oo,primaries:Ho,toReference:n=>n.applyMatrix3(ig),fromReference:n=>n.applyMatrix3(tg)},[Fo]:{transfer:st,primaries:Ho,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ig),fromReference:n=>n.applyMatrix3(tg).convertLinearToSRGB()}},gM=new Set([ht,to]),Ye={enabled:!0,_workingColorSpace:ht,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!gM.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Uc[e].toReference,r=Uc[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Uc[n].primaries},getTransfer:function(n){return n===Qt?Oo:Uc[n].transfer}};function yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Go,Vo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Go===void 0&&(Go=xr("canvas")),Go.width=e.width,Go.height=e.height;let i=Go.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Go}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=yr(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yr(t[i]/255)*255):t[i]=yr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var xM=0,Wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=Gt(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(Id(r[s].image)):o.push(Id(r[s]))}else o=Id(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function Id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _M=0,ft=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zt,r=zt,o=Bt,s=Vi,a=kt,c=Pi,l=n.DEFAULT_ANISOTROPY,u=Qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=Gt(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(_r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===cn?Qe:Qt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sn:e.x=e.x-Math.floor(e.x);break;case zt:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sn:e.y=e.y-Math.floor(e.y);break;case zt:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return _r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qe?cn:Rc}set encoding(e){_r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===cn?Qe:Qt}};ft.DEFAULT_IMAGE=null;ft.DEFAULT_MAPPING=td;ft.DEFAULT_ANISOTROPY=1;var et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(f+1)/2,C=(m+1)/2,w=(u+h)/4,A=(d+x)/4,L=(g+p)/4;return _>v&&_>C?_<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(_),r=w/i,o=A/i):v>C?v<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(v),i=w/r,o=L/r):C<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(C),i=A/o,r=L/o),this.set(i,r,o,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Fc=class extends Ti{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(_r("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===cn?Qe:Qt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new ft(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Si=class extends Fc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Xo=class extends ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oc=class extends ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=o[s+0],f=o[s+1],g=o[s+2],x=o[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==h||l!==f||u!==g){let p=1-a,m=c*h+l*f+u*g+d*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),w=Math.atan2(C,m*y);p=Math.sin(p*w)/C,a=Math.sin(a*w)/C}let v=a*y;if(c=c*p+h*v,l=l*p+f*v,u=u*p+g*v,d=d*p+x*v,p===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=C,l*=C,u*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=o[s],h=o[s+1],f=o[s+2],g=o[s+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),d=a(o/2),h=c(i/2),f=c(r/2),g=c(o/2);switch(s){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(s-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(o+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(o-l)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(s-r)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*a+r*l-o*c,this._y=r*u+s*c+o*a-i*l,this._z=o*u+s*l+i*c-r*a,this._w=s*u-i*a-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,o=this._z,s=this._w,a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=s*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=o*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),o=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(o),i*Math.cos(o),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ng.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ng.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*r-a*i),u=2*(a*t-o*r),d=2*(o*i-s*t);return this.x=t+c*l+s*d-a*u,this.y=i+c*u+a*l-o*d,this.z=r+c*d+o*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=r*c-o*a,this.y=o*s-i*c,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ud.copy(this).projectOnVector(e),this.sub(Ud)}reflect(e){return this.sub(Ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ud=new T,ng=new ei;var ct=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,ln):ln.fromBufferAttribute(o,s),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bc.copy(i.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),Hc.subVectors(this.max,ca),qo.subVectors(e.a,ca),Yo.subVectors(e.b,ca),jo.subVectors(e.c,ca),Er.subVectors(Yo,qo),vr.subVectors(jo,Yo),ro.subVectors(qo,jo);let t=[0,-Er.z,Er.y,0,-vr.z,vr.y,0,-ro.z,ro.y,Er.z,0,-Er.x,vr.z,0,-vr.x,ro.z,0,-ro.x,-Er.y,Er.x,0,-vr.y,vr.x,0,-ro.y,ro.x,0];return!Nd(t,qo,Yo,jo,Hc)||(t=[1,0,0,0,1,0,0,0,1],!Nd(t,qo,Yo,jo,Hc))?!1:(zc.crossVectors(Er,vr),t=[zc.x,zc.y,zc.z],Nd(t,qo,Yo,jo,Hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new T,new T,new T,new T,new T,new T,new T,new T],ln=new T,Bc=new ct,qo=new T,Yo=new T,jo=new T,Er=new T,vr=new T,ro=new T,ca=new T,Hc=new T,zc=new T,oo=new T;function Nd(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){oo.fromArray(n,o);let a=r.x*Math.abs(oo.x)+r.y*Math.abs(oo.y)+r.z*Math.abs(oo.z),c=e.dot(oo),l=t.dot(oo),u=i.dot(oo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var yM=new ct,la=new T,Fd=new T,Et=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yM.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(la,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Fd)),this.expandByPoint(la.copy(e.center).sub(Fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var Xn=new T,Od=new T,kc=new T,Mr=new T,Bd=new T,Gc=new T,Hd=new T,qi=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Od.copy(e).add(t).multiplyScalar(.5),kc.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Od);let o=e.distanceTo(t)*.5,s=-this.direction.dot(kc),a=Mr.dot(this.direction),c=-Mr.dot(kc),l=Mr.lengthSq(),u=Math.abs(1-s*s),d,h,f,g;if(u>0)if(d=s*c-a,h=s*a-c,g=o*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+s*h+2*a)+h*(s*d+h+2*c)+l}else h=o,d=Math.max(0,-(s*h+a)),f=-d*d+h*(h+2*c)+l;else h=-o,d=Math.max(0,-(s*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-s*o+a)),h=d>0?-o:Math.min(Math.max(-o,-c),o),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-o,-c),o),f=h*(h+2*c)+l):(d=Math.max(0,-(s*o+a)),h=d>0?o:Math.min(Math.max(-o,-c),o),f=-d*d+h*(h+2*c)+l);else h=s>0?-o:o,d=Math.max(0,-(s*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Od).addScaledVector(kc,h),f}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let i=Xn.dot(this.direction),r=Xn.dot(Xn)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(o=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(o=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,r,o){Bd.subVectors(t,e),Gc.subVectors(i,e),Hd.crossVectors(Bd,Gc);let s=this.direction.dot(Hd),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Mr.subVectors(this.origin,e);let c=a*this.direction.dot(Gc.crossVectors(Mr,Gc));if(c<0)return null;let l=a*this.direction.dot(Bd.cross(Mr));if(l<0||c+l>s)return null;let u=-a*Mr.dot(Hd);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ee=class n{constructor(e,t,i,r,o,s,a,c,l,u,d,h,f,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l,u,d,h,f,g,x,p)}set(e,t,i,r,o,s,a,c,l,u,d,h,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=o,m[5]=s,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ko.setFromMatrixColumn(e,0).length(),o=1/Ko.setFromMatrixColumn(e,1).length(),s=1/Ko.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){let h=s*u,f=s*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=s*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=s*l,t[1]=s*d,t[5]=s*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=s*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*a,t[4]=-s*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=s*u,t[9]=x-h*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){let h=s*u,f=s*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){let h=s*c,f=s*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=s*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=s*c,f=s*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=s*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(EM,e,vM)}lookAt(e,t,i){let r=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),br.crossVectors(i,Ii),br.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),br.crossVectors(i,Ii)),br.normalize(),Vc.crossVectors(Ii,br),r[0]=br.x,r[4]=Vc.x,r[8]=Ii.x,r[1]=br.y,r[5]=Vc.y,r[9]=Ii.y,r[2]=br.z,r[6]=Vc.z,r[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],y=i[3],_=i[7],v=i[11],C=i[15],w=r[0],A=r[4],L=r[8],E=r[12],M=r[1],I=r[5],F=r[9],te=r[13],P=r[2],H=r[6],z=r[10],Q=r[14],q=r[3],j=r[7],ie=r[11],se=r[15];return o[0]=s*w+a*M+c*P+l*q,o[4]=s*A+a*I+c*H+l*j,o[8]=s*L+a*F+c*z+l*ie,o[12]=s*E+a*te+c*Q+l*se,o[1]=u*w+d*M+h*P+f*q,o[5]=u*A+d*I+h*H+f*j,o[9]=u*L+d*F+h*z+f*ie,o[13]=u*E+d*te+h*Q+f*se,o[2]=g*w+x*M+p*P+m*q,o[6]=g*A+x*I+p*H+m*j,o[10]=g*L+x*F+p*z+m*ie,o[14]=g*E+x*te+p*Q+m*se,o[3]=y*w+_*M+v*P+C*q,o[7]=y*A+_*I+v*H+C*j,o[11]=y*L+_*F+v*z+C*ie,o[15]=y*E+_*te+v*Q+C*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+o*c*d-r*l*d-o*a*h+i*l*h+r*a*f-i*c*f)+x*(+t*c*f-t*l*h+o*s*h-r*s*f+r*l*u-o*c*u)+p*(+t*l*d-t*a*f-o*s*d+i*s*f+o*a*u-i*l*u)+m*(-r*a*u-t*c*d+t*a*h+r*s*d-i*s*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=d*p*l-x*h*l+x*c*f-a*p*f-d*c*m+a*h*m,_=g*h*l-u*p*l-g*c*f+s*p*f+u*c*m-s*h*m,v=u*x*l-g*d*l+g*a*f-s*x*f-u*a*m+s*d*m,C=g*d*c-u*x*c-g*a*h+s*x*h+u*a*p-s*d*p,w=t*y+i*_+r*v+o*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(x*h*o-d*p*o-x*r*f+i*p*f+d*r*m-i*h*m)*A,e[2]=(a*p*o-x*c*o+x*r*l-i*p*l-a*r*m+i*c*m)*A,e[3]=(d*c*o-a*h*o-d*r*l+i*h*l+a*r*f-i*c*f)*A,e[4]=_*A,e[5]=(u*p*o-g*h*o+g*r*f-t*p*f-u*r*m+t*h*m)*A,e[6]=(g*c*o-s*p*o-g*r*l+t*p*l+s*r*m-t*c*m)*A,e[7]=(s*h*o-u*c*o+u*r*l-t*h*l-s*r*f+t*c*f)*A,e[8]=v*A,e[9]=(g*d*o-u*x*o-g*i*f+t*x*f+u*i*m-t*d*m)*A,e[10]=(s*x*o-g*a*o+g*i*l-t*x*l-s*i*m+t*a*m)*A,e[11]=(u*a*o-s*d*o-u*i*l+t*d*l+s*i*f-t*a*f)*A,e[12]=C*A,e[13]=(u*x*r-g*d*r+g*i*h-t*x*h-u*i*p+t*d*p)*A,e[14]=(g*a*r-s*x*r-g*i*c+t*x*c+s*i*p-t*a*p)*A,e[15]=(s*d*r-u*a*r+u*i*c-t*d*c-s*i*h+t*a*h)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,c=e.z,l=o*s,u=o*a;return this.set(l*s+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*s,0,l*c-r*a,u*c+r*s,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,u=s+s,d=a+a,h=o*l,f=o*u,g=o*d,x=s*u,p=s*d,m=a*d,y=c*l,_=c*u,v=c*d,C=i.x,w=i.y,A=i.z;return r[0]=(1-(x+m))*C,r[1]=(f+v)*C,r[2]=(g-_)*C,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(h+m))*w,r[6]=(p+y)*w,r[7]=0,r[8]=(g+_)*A,r[9]=(p-y)*A,r[10]=(1-(h+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,o=Ko.set(r[0],r[1],r[2]).length(),s=Ko.set(r[4],r[5],r[6]).length(),a=Ko.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],un.copy(this);let l=1/o,u=1/s,d=1/a;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,r,o,s,a=bi){let c=this.elements,l=2*o/(t-e),u=2*o/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),f,g;if(a===bi)f=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(a===no)f=-s/(s-o),g=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=bi){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(s-o),h=(t+e)*l,f=(i+r)*u,g,x;if(a===bi)g=(s+o)*d,x=-2*d;else if(a===no)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ko=new T,un=new Ee,EM=new T(0,0,0),vM=new T(1,1,1),br=new T,Vc=new T,Ii=new T;var rg=new Ee,og=new ei,Tr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return og.setFromEuler(this),this.setFromQuaternion(og,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var MM=0,sg=new T,Zo=new ei,qn=new Ee,Wc=new T,ua=new T,bM=new T,TM=new ei,ag=new T(1,0,0),cg=new T(0,1,0),lg=new T(0,0,1),SM={type:"added"},wM={type:"removed"},ze=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=Gt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new Tr,i=new ei,r=new T(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Pe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zo.setFromAxisAngle(e,t),this.quaternion.multiply(Zo),this}rotateOnWorldAxis(e,t){return Zo.setFromAxisAngle(e,t),this.quaternion.premultiply(Zo),this}rotateX(e){return this.rotateOnAxis(ag,e)}rotateY(e){return this.rotateOnAxis(cg,e)}rotateZ(e){return this.rotateOnAxis(lg,e)}translateOnAxis(e,t){return sg.copy(e).applyQuaternion(this.quaternion),this.position.add(sg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ag,e)}translateY(e){return this.translateOnAxis(cg,e)}translateZ(e){return this.translateOnAxis(lg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wc.copy(e):Wc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(ua,Wc,this.up):qn.lookAt(Wc,ua,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),Zo.setFromRotationMatrix(qn),this.quaternion.premultiply(Zo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(SM)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wM)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,bM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,TM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let o=t[i];(o.matrixWorldAutoUpdate===!0||e===!0)&&o.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++){let a=r[o];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(o(e.animations,c))}}if(t){let a=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),d=s(e.shapes),h=s(e.skeletons),f=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ze.DEFAULT_UP=new T(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new T,Yn=new T,zd=new T,jn=new T,$o=new T,Jo=new T,ug=new T,kd=new T,Gd=new T,Vd=new T,Xc=!1,Kn=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),dn.subVectors(e,t),r.cross(dn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){dn.subVectors(r,t),Yn.subVectors(i,t),zd.subVectors(e,t);let s=dn.dot(dn),a=dn.dot(Yn),c=dn.dot(zd),l=Yn.dot(Yn),u=Yn.dot(zd),d=s*l-a*a;if(d===0)return o.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(s*u-a*c)*h;return o.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(e,t,i,r,o,s,a,c){return Xc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xc=!0),this.getInterpolation(e,t,i,r,o,s,a,c)}static getInterpolation(e,t,i,r,o,s,a,c){return this.getBarycoord(e,t,i,r,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,jn.x),c.addScaledVector(s,jn.y),c.addScaledVector(a,jn.z),c)}static isFrontFacing(e,t,i,r){return dn.subVectors(i,t),Yn.subVectors(e,t),dn.cross(Yn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),dn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,o){return Xc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xc=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;$o.subVectors(r,i),Jo.subVectors(o,i),kd.subVectors(e,i);let c=$o.dot(kd),l=Jo.dot(kd);if(c<=0&&l<=0)return t.copy(i);Gd.subVectors(e,r);let u=$o.dot(Gd),d=Jo.dot(Gd);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(i).addScaledVector($o,s);Vd.subVectors(e,o);let f=$o.dot(Vd),g=Jo.dot(Vd);if(g>=0&&f<=g)return t.copy(o);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Jo,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return ug.subVectors(o,r),a=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(ug,a);let m=1/(p+x+h);return s=x*m,a=h*m,t.copy(i).addScaledVector($o,s).addScaledVector(Jo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},qc={h:0,s:0,l:0};function Wd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Z=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=Pc(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Wd(s,o,e+1/3),this.g=Wd(s,o,e),this.b=Wd(s,o,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=Qe){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let i=dg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=Nc(e.r),this.g=Nc(e.g),this.b=Nc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return Ye.fromWorkingColorSpace(ci.copy(this),e),Math.round(Lt(ci.r*255,0,255))*65536+Math.round(Lt(ci.g*255,0,255))*256+Math.round(Lt(ci.b*255,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(ci.copy(this),t);let i=ci.r,r=ci.g,o=ci.b,s=Math.max(i,r,o),a=Math.min(i,r,o),c,l,u=(a+s)/2;if(a===s)c=0,l=0;else{let d=s-a;switch(l=u<=.5?d/(s+a):d/(2-s-a),s){case i:c=(r-o)/d+(r<o?6:0);break;case r:c=(o-i)/d+2;break;case o:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=Qe){Ye.fromWorkingColorSpace(ci.copy(this),e);let t=ci.r,i=ci.g,r=ci.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(qc);let i=zo(wr.h,qc.h,t),r=zo(wr.s,qc.s,t),o=zo(wr.l,qc.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new Z;Z.NAMES=dg;var AM=0,It=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=Gt(),this.name="",this.type="Material",this.blending=Hn,this.side=Jt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hn&&(i.blending=this.blending),this.side!==Jt&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ea&&(i.blendSrc=this.blendSrc),this.blendDst!==ta&&(i.blendDst=this.blendDst),this.blendEquation!==rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ld&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==io&&(i.stencilFail=this.stencilFail),this.stencilZFail!==io&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==io&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let c=o[a];delete c.metadata,s.push(c)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ut=class extends It{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new T,Yc=new _e,Re=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yc.fromBufferAttribute(this,t),Yc.applyMatrix3(e),this.setXY(t,Yc.x,Yc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=at(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),o=at(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sa&&(e.usage=this.usage),e}};var Qo=class extends Re{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var es=class extends Re{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends Re{constructor(e,t,i){super(new Float32Array(e),t,i)}};var RM=0,Yi=new Ee,Xd=new ze,ts=new T,Ui=new ct,da=new ct,ti=new T,Ge=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=Gt(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ic(e)?es:Qo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Pe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yi.makeRotationFromQuaternion(e),this.applyMatrix4(Yi),this}rotateX(e){return Yi.makeRotationX(e),this.applyMatrix4(Yi),this}rotateY(e){return Yi.makeRotationY(e),this.applyMatrix4(Yi),this}rotateZ(e){return Yi.makeRotationZ(e),this.applyMatrix4(Yi),this}translate(e,t,i){return Yi.makeTranslation(e,t,i),this.applyMatrix4(Yi),this}scale(e,t,i){return Yi.makeScale(e,t,i),this.applyMatrix4(Yi),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Xe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];Ui.setFromBufferAttribute(o),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new T,1/0);return}if(e){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];da.setFromBufferAttribute(a),this.morphTargetsRelative?(ti.addVectors(Ui.min,da.min),Ui.expandByPoint(ti),ti.addVectors(Ui.max,da.max),Ui.expandByPoint(ti)):(Ui.expandByPoint(da.min),Ui.expandByPoint(da.max))}Ui.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)ti.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(ti));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ti.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(e,l),ti.add(ts)),r=Math.max(r,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=t.position.array,o=t.normal.array,s=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let M=0;M<a;M++)l[M]=new T,u[M]=new T;let d=new T,h=new T,f=new T,g=new _e,x=new _e,p=new _e,m=new T,y=new T;function _(M,I,F){d.fromArray(r,M*3),h.fromArray(r,I*3),f.fromArray(r,F*3),g.fromArray(s,M*2),x.fromArray(s,I*2),p.fromArray(s,F*2),h.sub(d),f.sub(d),x.sub(g),p.sub(g);let te=1/(x.x*p.y-p.x*x.y);isFinite(te)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(f,-x.y).multiplyScalar(te),y.copy(f).multiplyScalar(x.x).addScaledVector(h,-p.x).multiplyScalar(te),l[M].add(m),l[I].add(m),l[F].add(m),u[M].add(y),u[I].add(y),u[F].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let M=0,I=v.length;M<I;++M){let F=v[M],te=F.start,P=F.count;for(let H=te,z=te+P;H<z;H+=3)_(i[H+0],i[H+1],i[H+2])}let C=new T,w=new T,A=new T,L=new T;function E(M){A.fromArray(o,M*3),L.copy(A);let I=l[M];C.copy(I),C.sub(A.multiplyScalar(A.dot(I))).normalize(),w.crossVectors(L,I);let te=w.dot(u[M])<0?-1:1;c[M*4]=C.x,c[M*4+1]=C.y,c[M*4+2]=C.z,c[M*4+3]=te}for(let M=0,I=v.length;M<I;++M){let F=v[M],te=F.start,P=F.count;for(let H=te,z=te+P;H<z;H+=3)E(i[H+0]),E(i[H+1]),E(i[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new T,o=new T,s=new T,a=new T,c=new T,l=new T,u=new T,d=new T;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),s.fromBufferAttribute(t,p),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,o),d.subVectors(r,o),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new Re(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let o=e.morphAttributes;for(let l in o){let u=[],d=o[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hg=new Ee,so=new qi,jc=new Et,fg=new T,is=new T,ns=new T,rs=new T,qd=new T,Kc=new T,Zc=new _e,$c=new _e,Jc=new _e,pg=new T,mg=new T,gg=new T,Qc=new T,el=new T,Ce=class extends ze{constructor(e=new Ge,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Kc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=a[c],d=o[c];u!==0&&(qd.fromBufferAttribute(d,e),s?Kc.addScaledVector(qd,u):Kc.addScaledVector(qd.sub(t),u))}t.add(Kc)}return t}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jc.copy(i.boundingSphere),jc.applyMatrix4(o),so.copy(e.ray).recast(e.near),!(jc.containsPoint(so.origin)===!1&&(so.intersectSphere(jc,fg)===null||so.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(hg.copy(o).invert(),so.copy(e.ray).applyMatrix4(hg),!(i.boundingBox!==null&&so.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,so)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,h=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=s[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=_;v<C;v+=3){let w=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);r=tl(this,m,e,i,l,u,d,w,A,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),v=a.getX(p+2);r=tl(this,s,e,i,l,u,d,y,_,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=s[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=_;v<C;v+=3){let w=v,A=v+1,L=v+2;r=tl(this,m,e,i,l,u,d,w,A,L),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,v=p+2;r=tl(this,s,e,i,l,u,d,y,_,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function CM(n,e,t,i,r,o,s,a){let c;if(e.side===Mt?c=i.intersectTriangle(s,o,r,!0,a):c=i.intersectTriangle(r,o,s,e.side===Jt,a),c===null)return null;el.copy(a),el.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(el);return l<t.near||l>t.far?null:{distance:l,point:el.clone(),object:n}}function tl(n,e,t,i,r,o,s,a,c,l){n.getVertexPosition(a,is),n.getVertexPosition(c,ns),n.getVertexPosition(l,rs);let u=CM(n,e,t,i,is,ns,rs,Qc);if(u){r&&(Zc.fromBufferAttribute(r,a),$c.fromBufferAttribute(r,c),Jc.fromBufferAttribute(r,l),u.uv=Kn.getInterpolation(Qc,is,ns,rs,Zc,$c,Jc,new _e)),o&&(Zc.fromBufferAttribute(o,a),$c.fromBufferAttribute(o,c),Jc.fromBufferAttribute(o,l),u.uv1=Kn.getInterpolation(Qc,is,ns,rs,Zc,$c,Jc,new _e),u.uv2=u.uv1),s&&(pg.fromBufferAttribute(s,a),mg.fromBufferAttribute(s,c),gg.fromBufferAttribute(s,l),u.normal=Kn.getInterpolation(Qc,is,ns,rs,pg,mg,gg,new T),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new T,materialIndex:0};Kn.getNormal(is,ns,rs,d.normal),u.face=d}return u}var ji=class n extends Ge{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,o,4),g("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function g(x,p,m,y,_,v,C,w,A,L,E){let M=v/A,I=C/L,F=v/2,te=C/2,P=w/2,H=A+1,z=L+1,Q=0,q=0,j=new T;for(let ie=0;ie<z;ie++){let se=ie*I-te;for(let fe=0;fe<H;fe++){let X=fe*M-F;j[x]=X*y,j[p]=se*_,j[m]=P,l.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[m]=w>0?1:-1,u.push(j.x,j.y,j.z),d.push(fe/A),d.push(1-ie/L),Q+=1}}for(let ie=0;ie<L;ie++)for(let se=0;se<A;se++){let fe=h+se+H*ie,X=h+se+H*(ie+1),ne=h+(se+1)+H*(ie+1),ue=h+(se+1)+H*ie;c.push(fe,X,ue),c.push(X,ne,ue),q+=6}a.addGroup(f,q,E),f+=q,h+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function li(n){let e={};for(let t=0;t<n.length;t++){let i=Zn(n[t]);for(let r in i)e[r]=i[r]}return e}function xg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function il(n){return n.getRenderTarget()===null?n.outputColorSpace:Ye.workingColorSpace}var _g={clone:Zn,merge:li};var yg=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Eg=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var ri=class extends It{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zn(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}};var os=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var pt=class extends os{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vn*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ss=-90,as=1,nl=class extends ze{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pt(ss,as,e,t);r.layers=this.layers,this.add(r);let o=new pt(ss,as,e,t);o.layers=this.layers,this.add(o);let s=new pt(ss,as,e,t);s.layers=this.layers,this.add(s);let a=new pt(ss,as,e,t);a.layers=this.layers,this.add(a);let c=new pt(ss,as,e,t);c.layers=this.layers,this.add(c);let l=new pt(ss,as,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,c]=t;for(let l of t)this.remove(l);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}};var cs=class extends ft{constructor(e,t,i,r,o,s,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:on,super(e,t,i,r,o,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var rl=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(_r("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===cn?Qe:Qt),this.texture=new cs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ji(5,5,5),o=new ri({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mt,blending:ki});o.uniforms.tEquirect.value=t;let s=new Ce(r,o),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Bt),new nl(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var Yd=new T,LM=new T,PM=new Pe,hn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Yd.subVectors(i,t).cross(LM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||PM.getNormalMatrix(e),r=this.coplanarPoint(Yd).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var ao=new Et,ol=new T,Ar=class{constructor(e=new hn,t=new hn,i=new hn,r=new hn,o=new hn,s=new hn){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi){let i=this.planes,r=e.elements,o=r[0],s=r[1],a=r[2],c=r[3],l=r[4],u=r[5],d=r[6],h=r[7],f=r[8],g=r[9],x=r[10],p=r[11],m=r[12],y=r[13],_=r[14],v=r[15];if(i[0].setComponents(c-o,h-l,p-f,v-m).normalize(),i[1].setComponents(c+o,h+l,p+f,v+m).normalize(),i[2].setComponents(c+s,h+u,p+g,v+y).normalize(),i[3].setComponents(c-s,h-u,p-g,v-y).normalize(),i[4].setComponents(c-a,h-d,p-x,v-_).normalize(),t===bi)i[5].setComponents(c+a,h+d,p+x,v+_).normalize();else if(t===no)i[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){return ao.center.set(0,0,0),ao.radius=.7071067811865476,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ol.x=r.normal.x>0?e.max.x:e.min.x,ol.y=r.normal.y>0?e.max.y:e.min.y,ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sl(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function vg(n,e){let t=e.isWebGL2,i=new WeakMap;function r(l,u){let d=l.array,h=l.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,d,h),l.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function o(l,u,d){let h=u.array,f=u._updateRange,g=u.updateRanges;if(n.bindBuffer(d,l),f.count===-1&&g.length===0&&n.bufferSubData(d,0,h),g.length!==0){for(let x=0,p=g.length;x<p;x++){let m=g[x];t?n.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count):n.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(d,f.offset*h.BYTES_PER_ELEMENT,h,f.offset,f.count):n.bufferSubData(d,f.offset*h.BYTES_PER_ELEMENT,h.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);u&&(n.deleteBuffer(u.buffer),i.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let h=i.get(l);(!h||h.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,r(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(d.buffer,l,u),d.version=l.version}}return{get:s,remove:a,update:c}}var Rr=class n extends Ge{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*h-s;for(let _=0;_<l;_++){let v=_*d-o;g.push(v,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,v=y+l*(m+1),C=y+1+l*(m+1),w=y+1+l*m;f.push(_,v,w),f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mg=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var bg=`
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
`;var Tg=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Sg=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var wg=`
#ifdef USE_ALPHATEST

	if ( diffuseColor.a < alphaTest ) discard;

#endif
`;var Ag=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Rg=`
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
`;var Cg=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Lg=`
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
`;var Pg=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif
`;var Dg=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Ig=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Ug=`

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

`;var Ng=`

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

`;var Fg=`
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
`;var Og=`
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
`;var Bg=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Hg=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var zg=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var kg=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var Gg=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var Vg=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )

	varying vec3 vColor;

#endif
`;var Wg=`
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
`;var Xg=`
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
`;var qg=`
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
`;var Yg=`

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
`;var jg=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Kg=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var Zg=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var $g=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Jg=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Qg=`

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
`;var e0=`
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
`;var t0=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var i0=`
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
`;var n0=`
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
`;var r0=`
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
`;var o0=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var s0=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var a0=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var c0=`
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
`;var l0=`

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
`;var u0=`
#ifdef USE_LIGHTMAP

	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

	reflectedLight.indirectDiffuse += lightMapIrradiance;

#endif
`;var d0=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var h0=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var f0=`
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
`;var p0=`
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
`;var m0=`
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
`;var g0=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var x0=`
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
`;var _0=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var y0=`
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
`;var E0=`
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
`;var v0=`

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
`;var M0=`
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
`;var b0=`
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
`;var T0=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var S0=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var w0=`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var A0=`
#ifdef USE_LOGDEPTHBUF

	#ifdef USE_LOGDEPTHBUF_EXT

		varying float vFragDepth;
		varying float vIsPerspective;

	#else

		uniform float logDepthBufFC;

	#endif

#endif
`;var R0=`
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
`;var C0=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_APLHA8 with video textures

		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var L0=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var P0=`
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
`;var D0=`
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
`;var I0=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var U0=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var N0=`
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
`;var F0=`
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
`;var O0=`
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
`;var B0=`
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
`;var H0=`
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

`;var z0=`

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
`;var k0=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var G0=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var V0=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var W0=`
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
`;var X0=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var q0=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Y0=`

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
`;var j0=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var K0=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Z0=`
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
`;var $0=`
#ifdef PREMULTIPLIED_ALPHA

	// Get get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var J0=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Q0=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var ex=`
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
`;var tx=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var ix=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var nx=`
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
`;var rx=`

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
`;var ox=`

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


`;var sx=`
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
`;var ax=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var cx=`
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
`;var lx=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var ux=`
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
`;var dx=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var hx=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var fx=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var px=`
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
`;var mx=`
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
`;var gx=`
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
`;var xx=`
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
`;var _x=`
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
`;var yx=`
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
`;var Ex=`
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
`;var vx=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Mx=`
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
`;var bx=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Tx=`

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
`;var Sx=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,wx=`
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
`;var Ax=`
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
`,Rx=`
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
`;var Cx=`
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
`,Lx=`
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
`;var Px=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Dx=`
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
`;var Ix=`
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
`,Ux=`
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
`;var Nx=`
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
`,Fx=`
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
`;var Ox=`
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
`,Bx=`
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
`;var Hx=`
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
`,zx=`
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
`;var kx=`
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
`,Gx=`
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
`;var Vx=`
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
`,Wx=`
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
`;var Xx=`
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
`,qx=`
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
`;var Yx=`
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
`,jx=`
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
`;var Kx=`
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
`,Zx=`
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
`;var $x=`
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
`,Jx=`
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
`;var Qx=`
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
`,e_=`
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
`;var Ve={alphahash_fragment:Mg,alphahash_pars_fragment:bg,alphamap_fragment:Tg,alphamap_pars_fragment:Sg,alphatest_fragment:wg,alphatest_pars_fragment:Ag,aomap_fragment:Rg,aomap_pars_fragment:Cg,batching_pars_vertex:Lg,batching_vertex:Pg,begin_vertex:Dg,beginnormal_vertex:Ig,bsdfs:Ug,iridescence_fragment:Ng,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Wg,common:Xg,cube_uv_reflection_fragment:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:jg,displacementmap_vertex:Kg,emissivemap_fragment:Zg,emissivemap_pars_fragment:$g,colorspace_fragment:Jg,colorspace_pars_fragment:Qg,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:i0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:s0,fog_fragment:a0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_fragment:u0,lightmap_pars_fragment:d0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:f0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:y0,lights_physical_fragment:E0,lights_physical_pars_fragment:v0,lights_fragment_begin:M0,lights_fragment_maps:b0,lights_fragment_end:T0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:L0,map_particle_fragment:P0,map_particle_pars_fragment:D0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:U0,morphcolor_vertex:N0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:H0,normal_fragment_maps:z0,normal_pars_fragment:k0,normal_pars_vertex:G0,normal_vertex:V0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:j0,opaque_fragment:K0,packing:Z0,premultiplied_alpha_fragment:$0,project_vertex:J0,dithering_fragment:Q0,dithering_pars_fragment:ex,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:rx,shadowmap_vertex:ox,shadowmask_pars_fragment:sx,skinbase_vertex:ax,skinning_pars_vertex:cx,skinning_vertex:lx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:hx,tonemapping_fragment:fx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:_x,uv_vertex:yx,worldpos_vertex:Ex,background_vert:vx,background_frag:Mx,backgroundCube_vert:bx,backgroundCube_frag:Tx,cube_vert:Sx,cube_frag:wx,depth_vert:Ax,depth_frag:Rx,distanceRGBA_vert:Cx,distanceRGBA_frag:Lx,equirect_vert:Px,equirect_frag:Dx,linedashed_vert:Ix,linedashed_frag:Ux,meshbasic_vert:Nx,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:Hx,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:jx,points_vert:Kx,points_frag:Zx,shadow_vert:$x,shadow_frag:Jx,sprite_vert:Qx,sprite_frag:e_};var ae={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}};var Ki={basic:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Z(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:li([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:li([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:li([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Z(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:li([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:li([ae.points,ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:li([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:li([ae.common,ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:li([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:li([ae.sprite,ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:li([ae.common,ae.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:li([ae.lights,ae.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Ki.physical={uniforms:li([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var al={r:0,b:0,g:0};function t_(n,e,t,i,r,o,s){let a=new Z(0),c=o===!0?0:1,l,u,d=null,h=0,f=null;function g(p,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===mr)?(u===void 0&&(u=new Ce(new ji(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Zn(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Mt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=Ye.getTransfer(_.colorSpace)!==st,(d!==_||h!==_.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,f=n.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ce(new Rr(2,2),new ri({name:"BackgroundMaterial",uniforms:Zn(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(_.colorSpace)!==st,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,m){p.getRGB(al,il(n)),i.buffers.color.setClear(al.r,al.g,al.b,m,s)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function i_(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),o=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||o!==null,a={},c=p(null),l=c,u=!1;function d(P,H,z,Q,q){let j=!1;if(s){let ie=x(Q,z,H);l!==ie&&(l=ie,f(l.object)),j=m(P,Q,z,q),j&&y(P,Q,z,q)}else{let ie=H.wireframe===!0;(l.geometry!==Q.id||l.program!==z.id||l.wireframe!==ie)&&(l.geometry=Q.id,l.program=z.id,l.wireframe=ie,j=!0)}q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(j||u)&&(u=!1,L(P,H,z,Q),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function h(){return i.isWebGL2?n.createVertexArray():o.createVertexArrayOES()}function f(P){return i.isWebGL2?n.bindVertexArray(P):o.bindVertexArrayOES(P)}function g(P){return i.isWebGL2?n.deleteVertexArray(P):o.deleteVertexArrayOES(P)}function x(P,H,z){let Q=z.wireframe===!0,q=a[P.id];q===void 0&&(q={},a[P.id]=q);let j=q[H.id];j===void 0&&(j={},q[H.id]=j);let ie=j[Q];return ie===void 0&&(ie=p(h()),j[Q]=ie),ie}function p(P){let H=[],z=[],Q=[];for(let q=0;q<r;q++)H[q]=0,z[q]=0,Q[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:Q,object:P,attributes:{},index:null}}function m(P,H,z,Q){let q=l.attributes,j=H.attributes,ie=0,se=z.getAttributes();for(let fe in se)if(se[fe].location>=0){let ne=q[fe],ue=j[fe];if(ue===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor)),ne===void 0||ne.attribute!==ue||ue&&ne.data!==ue.data)return!0;ie++}return l.attributesNum!==ie||l.index!==Q}function y(P,H,z,Q){let q={},j=H.attributes,ie=0,se=z.getAttributes();for(let fe in se)if(se[fe].location>=0){let ne=j[fe];ne===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));let ue={};ue.attribute=ne,ne&&ne.data&&(ue.data=ne.data),q[fe]=ue,ie++}l.attributes=q,l.attributesNum=ie,l.index=Q}function _(){let P=l.newAttributes;for(let H=0,z=P.length;H<z;H++)P[H]=0}function v(P){C(P,0)}function C(P,H){let z=l.newAttributes,Q=l.enabledAttributes,q=l.attributeDivisors;z[P]=1,Q[P]===0&&(n.enableVertexAttribArray(P),Q[P]=1),q[P]!==H&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,H),q[P]=H)}function w(){let P=l.newAttributes,H=l.enabledAttributes;for(let z=0,Q=H.length;z<Q;z++)H[z]!==P[z]&&(n.disableVertexAttribArray(z),H[z]=0)}function A(P,H,z,Q,q,j,ie){ie===!0?n.vertexAttribIPointer(P,H,z,q,j):n.vertexAttribPointer(P,H,z,Q,q,j)}function L(P,H,z,Q){if(i.isWebGL2===!1&&(P.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let q=Q.attributes,j=z.getAttributes(),ie=H.defaultAttributeValues;for(let se in j){let fe=j[se];if(fe.location>=0){let X=q[se];if(X===void 0&&(se==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),se==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let ne=X.normalized,ue=X.itemSize,ve=t.get(X);if(ve===void 0)continue;let Me=ve.buffer,Be=ve.type,Ne=ve.bytesPerElement,De=i.isWebGL2===!0&&(Be===n.INT||Be===n.UNSIGNED_INT||X.gpuType===pc);if(X.isInterleavedBufferAttribute){let rt=X.data,k=rt.stride,Kt=X.offset;if(rt.isInstancedInterleavedBuffer){for(let we=0;we<fe.locationSize;we++)C(fe.location+we,rt.meshPerAttribute);P.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let we=0;we<fe.locationSize;we++)v(fe.location+we);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let we=0;we<fe.locationSize;we++)A(fe.location+we,ue/fe.locationSize,Be,ne,k*Ne,(Kt+ue/fe.locationSize*we)*Ne,De)}else{if(X.isInstancedBufferAttribute){for(let rt=0;rt<fe.locationSize;rt++)C(fe.location+rt,X.meshPerAttribute);P.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let rt=0;rt<fe.locationSize;rt++)v(fe.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let rt=0;rt<fe.locationSize;rt++)A(fe.location+rt,ue/fe.locationSize,Be,ne,ue*Ne,ue/fe.locationSize*rt*Ne,De)}}else if(ie!==void 0){let ne=ie[se];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(fe.location,ne);break;case 3:n.vertexAttrib3fv(fe.location,ne);break;case 4:n.vertexAttrib4fv(fe.location,ne);break;default:n.vertexAttrib1fv(fe.location,ne)}}}}w()}function E(){F();for(let P in a){let H=a[P];for(let z in H){let Q=H[z];for(let q in Q)g(Q[q].object),delete Q[q];delete H[z]}delete a[P]}}function M(P){if(a[P.id]===void 0)return;let H=a[P.id];for(let z in H){let Q=H[z];for(let q in Q)g(Q[q].object),delete Q[q];delete H[z]}delete a[P.id]}function I(P){for(let H in a){let z=a[H];if(z[P.id]===void 0)continue;let Q=z[P.id];for(let q in Q)g(Q[q].object),delete Q[q];delete z[P.id]}}function F(){te(),u=!0,l!==c&&(l=c,f(l.object))}function te(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:F,resetDefaultState:te,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:v,disableUnusedAttributes:w}}function n_(n,e,t,i){let r=i.isWebGL2,o;function s(u){o=u}function a(u,d){n.drawArrays(o,u,d),t.update(d,o,1)}function c(u,d,h){if(h===0)return;let f,g;if(r)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](o,u,d,h),t.update(d,o,h)}function l(u,d,h){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h;g++)this.render(u[g],d[g]);else{f.multiDrawArraysWEBGL(o,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x];t.update(g,o,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function r_(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=o(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=s||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=h>0,v=s||e.has("OES_texture_float"),C=_&&v,w=s?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:r,getMaxPrecision:o,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:h,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:C,maxSamples:w}}function o_(n){let e=this,t=null,i=0,r=!1,o=!1,s=new hn,a=new Pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||o&&!p)o?u(null):l();else{let y=o?0:i,_=y*4,v=m.clippingState||null;c.value=v,v=u(g,h,_,f);for(let C=0;C!==_;++C)v[C]=t[C];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)s.copy(d[_]).applyMatrix4(y,a),s.normal.toArray(p,v),p[v+3]=s.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function s_(n){let e=new WeakMap;function t(s,a){return a===ia?s.mapping=on:a===na&&(s.mapping=Tn),s}function i(s){if(s&&s.isTexture){let a=s.mapping;if(a===ia||a===na)if(e.has(s)){let c=e.get(s).texture;return t(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let l=new rl(c.height/2);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){let a=s.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}var $n=class extends os{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var us=4,a_=[.125,.215,.35,.446,.526,.582],lo=20,jd=new $n,c_=new Z,Kd=null,Zd=0,$d=0,co=(1+Math.sqrt(5))/2,ls=1/co,l_=[new T(1,1,1),new T(-1,1,1),new T(1,1,-1),new T(-1,1,-1),new T(0,co,ls),new T(0,co,-ls),new T(ls,0,co),new T(-ls,0,co),new T(co,ls,0),new T(-co,ls,0)],Cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Kd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),$d=this._renderer.getActiveMipmapLevel(),this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kd,Zd,$d),e.scissorTest=!1,cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===on||e.mapping===Tn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),$d=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:zn,format:kt,colorSpace:ht,depthBuffer:!1},r=u_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u_(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KM(o)),this._blurMaterial=ZM(o,e,t)}return r}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,jd)}_sceneToCubeUV(e,t,i,r){let a=new pt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(c_),u.toneMapping=Gi,u.autoClear=!1;let f=new Ut({name:"PMREM.Background",side:Mt,depthWrite:!1,depthTest:!1}),g=new Ce(new ji,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(c_),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;cl(r,y*_,m>2?_:0,_,_),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===on||e.mapping===Tn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=h_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=d_());let o=r?this._cubemapMaterial:this._equirectMaterial,s=new Ce(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;cl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,jd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=l_[(r-1)%l_.length];this._blur(e,r-1,r,o,s)}t.autoClear=i}_blur(e,t,i,r,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){let c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ce(this._lodPlanes[r],l),h=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*lo-1),x=o/g,p=isFinite(o)?1+Math.floor(u*x):lo;p>lo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${lo}`);let m=[],y=0;for(let A=0;A<lo;++A){let L=A/x,E=Math.exp(-L*L/2);m.push(E),A===0?y+=E:A<p&&(y+=2*E)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-i;let v=this._sizeLods[r],C=3*v*(r>_-us?r-_+us:0),w=4*(this._cubeSize-v);cl(t,C,w,3*v,2*v),c.setRenderTarget(t),c.render(d,jd)}};function KM(n){let e=[],t=[],i=[],r=n,o=n-us+1+a_.length;for(let s=0;s<o;s++){let a=Math.pow(2,r);t.push(a);let c=1/a;s>n-us?c=a_[s-n+us-1]:s===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*f),_=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let w=0;w<f;w++){let A=w%3*2/3-1,L=w>2?0:-1,E=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];y.set(E,x*g*w),_.set(h,p*g*w);let M=[w,w,w,w,w,w];v.set(M,m*g*w)}let C=new Ge;C.setAttribute("position",new Re(y,x)),C.setAttribute("uv",new Re(_,p)),C.setAttribute("faceIndex",new Re(v,m)),e.push(C),r>us&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function u_(n,e,t){let i=new Si(n,e,t);return i.texture.mapping=mr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ZM(n,e,t){let i=new Float32Array(lo),r=new T(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:lo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Jd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function d_(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function h_(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Jd(){return`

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
	`}function f_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ia||c===na,u=c===on||c===Tn;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Cr(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||u&&d&&r(d)){t===null&&(t=new Cr(n));let h=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,h),a.addEventListener("dispose",o),h.texture}else return null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function p_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function m_(n,e,t,i){let r={},o=new WeakMap;function s(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let x=h.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}h.removeEventListener("dispose",s),delete r[h.id];let f=o.get(h);f&&(e.remove(f),o.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],n.ARRAY_BUFFER)}}function l(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let C=y[_+0],w=y[_+1],A=y[_+2];h.push(C,w,w,A,A,C)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let C=_+0,w=_+1,A=_+2;h.push(C,w,w,A,A,C)}}else return;let p=new(Ic(h)?es:Qo)(h,1);p.version=x;let m=o.get(d);m&&e.remove(m),o.set(d,p)}function u(d){let h=o.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function g_(n,e,t,i){let r=i.isWebGL2,o;function s(f){o=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function u(f,g){n.drawElements(o,g,a,f*c),t.update(g,o,1)}function d(f,g,x){if(x===0)return;let p,m;if(r)p=n,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](o,g,a,f*c,x),t.update(g,o,x)}function h(f,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<x;m++)this.render(f[m]/c,g[m]);else{p.multiDrawElementsWEBGL(o,g,0,a,f,0,x);let m=0;for(let y=0;y<x;y++)m+=g[y];t.update(m,o,1)}}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function x_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $M(n,e){return n[0]-e[0]}function JM(n,e){return Math.abs(e[1])-Math.abs(n[1])}function __(n,e,t){let i={},r=new Float32Array(8),o=new WeakMap,s=new et,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,d){let h=l.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,x=o.get(u);if(x===void 0||x.count!==g){let P=function(){F.dispose(),o.delete(u),u.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,v=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],A=u.morphAttributes.color||[],L=0;y===!0&&(L=1),_===!0&&(L=2),v===!0&&(L=3);let E=u.attributes.position.count*L,M=1;E>e.maxTextureSize&&(M=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let I=new Float32Array(E*M*4*g),F=new Xo(I,E,M,g);F.type=xi,F.needsUpdate=!0;let te=L*4;for(let H=0;H<g;H++){let z=C[H],Q=w[H],q=A[H],j=E*M*4*H;for(let ie=0;ie<z.count;ie++){let se=ie*te;y===!0&&(s.fromBufferAttribute(z,ie),I[j+se+0]=s.x,I[j+se+1]=s.y,I[j+se+2]=s.z,I[j+se+3]=0),_===!0&&(s.fromBufferAttribute(Q,ie),I[j+se+4]=s.x,I[j+se+5]=s.y,I[j+se+6]=s.z,I[j+se+7]=0),v===!0&&(s.fromBufferAttribute(q,ie),I[j+se+8]=s.x,I[j+se+9]=s.y,I[j+se+10]=s.z,I[j+se+11]=q.itemSize===4?s.w:1)}}x={count:g,texture:F,size:new _e(E,M)},o.set(u,x),u.addEventListener("dispose",P)}let p=0;for(let y=0;y<h.length;y++)p+=h[y];let m=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",h),d.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=h===void 0?0:h.length,g=i[u.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];i[u.id]=g}for(let _=0;_<f;_++){let v=g[_];v[0]=_,v[1]=h[_]}g.sort(JM);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort($M);let x=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let v=a[_],C=v[0],w=v[1];C!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+_)!==x[C]&&u.setAttribute("morphTarget"+_,x[C]),p&&u.getAttribute("morphNormal"+_)!==p[C]&&u.setAttribute("morphNormal"+_,p[C]),r[_]=w,m+=w):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),p&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),r[_]=0)}let y=u.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:c}}function y_(n,e,t,i){let r=new WeakMap;function o(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function s(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:s}}var ds=class extends ft{constructor(e,t,i,r,o,s,a,c,l,u){if(u=u!==void 0?u:an,u!==an&&u!==Sn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===an&&(i=Di),i===void 0&&u===Sn&&(i=Wi),super(null,r,o,s,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=c!==void 0?c:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var w_=new ft,A_=new ds(1,1);A_.compareFunction=Lc;var R_=new Xo,C_=new Oc,L_=new cs,E_=[],v_=[],M_=new Float32Array(16),b_=new Float32Array(9),T_=new Float32Array(4);function hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=E_[r];if(o===void 0&&(o=new Float32Array(r),E_[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ll(n,e){let t=v_[e];t===void 0&&(t=new Int32Array(e),v_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function QM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function nb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;T_.set(i),n.uniformMatrix2fv(this.addr,!1,T_),Wt(t,i)}}function rb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;b_.set(i),n.uniformMatrix3fv(this.addr,!1,b_),Wt(t,i)}}function ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;M_.set(i),n.uniformMatrix4fv(this.addr,!1,M_),Wt(t,i)}}function sb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function pb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o=this.type===n.SAMPLER_2D_SHADOW?A_:w_;t.setTexture2D(e||o,r)}function mb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||C_,r)}function gb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||L_,r)}function xb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||R_,r)}function _b(n){switch(n){case 5126:return QM;case 35664:return eb;case 35665:return tb;case 35666:return ib;case 35674:return nb;case 35675:return rb;case 35676:return ob;case 5124:case 35670:return sb;case 35667:case 35671:return ab;case 35668:case 35672:return cb;case 35669:case 35673:return lb;case 5125:return ub;case 36294:return db;case 36295:return hb;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return xb}}function yb(n,e){n.uniform1fv(this.addr,e)}function Eb(n,e){let t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function vb(n,e){let t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function Mb(n,e){let t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function bb(n,e){let t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tb(n,e){let t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sb(n,e){let t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wb(n,e){n.uniform1iv(this.addr,e)}function Ab(n,e){n.uniform2iv(this.addr,e)}function Rb(n,e){n.uniform3iv(this.addr,e)}function Cb(n,e){n.uniform4iv(this.addr,e)}function Lb(n,e){n.uniform1uiv(this.addr,e)}function Pb(n,e){n.uniform2uiv(this.addr,e)}function Db(n,e){n.uniform3uiv(this.addr,e)}function Ib(n,e){n.uniform4uiv(this.addr,e)}function Ub(n,e,t){let i=this.cache,r=e.length,o=ll(t,r);Vt(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||w_,o[s])}function Nb(n,e,t){let i=this.cache,r=e.length,o=ll(t,r);Vt(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||C_,o[s])}function Fb(n,e,t){let i=this.cache,r=e.length,o=ll(t,r);Vt(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||L_,o[s])}function Ob(n,e,t){let i=this.cache,r=e.length,o=ll(t,r);Vt(i,o)||(n.uniform1iv(this.addr,o),Wt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||R_,o[s])}function Bb(n){switch(n){case 5126:return yb;case 35664:return Eb;case 35665:return vb;case 35666:return Mb;case 35674:return bb;case 35675:return Tb;case 35676:return Sb;case 5124:case 35670:return wb;case 35667:case 35671:return Ab;case 35668:case 35672:return Rb;case 35669:case 35673:return Cb;case 5125:return Lb;case 36294:return Pb;case 36295:return Db;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Nb;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Ob}}var eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_b(t.type)}},th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bb(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},Qd=/(\w+)(\])?(\[|\.)?/g;function S_(n,e){n.seq.push(e),n.map[e.id]=e}function Hb(n,e,t){let i=n.name,r=i.length;for(Qd.lastIndex=0;;){let o=Qd.exec(i),s=Qd.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){S_(t,l===void 0?new eh(a,n,e):new th(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new ih(a),S_(t,d)),t=d}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);Hb(o,s,this)}}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function nh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var zb=37297,kb=0;function Gb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}function Vb(n){let e=Ye.getPrimaries(Ye.workingColorSpace),t=Ye.getPrimaries(n),i;switch(e===t?i="":e===Ho&&t===Bo?i="LinearDisplayP3ToLinearSRGB":e===Bo&&t===Ho&&(i="LinearSRGBToLinearDisplayP3"),n){case ht:case to:return[i,"LinearTransferOETF"];case Qe:case Fo:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function P_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Gb(n.getShaderSource(e),s)}else return r}function Wb(n,e){let t=Vb(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Xb(n,e){let t;switch(e){case wm:t="Linear";break;case Am:t="Reinhard";break;case Rm:t="OptimizedCineon";break;case hc:t="ACESFilmic";break;case Lm:t="AgX";break;case Cm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qb(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fs).join(`
`)}function Yb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(fs).join(`
`)}function jb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function fs(n){return n!==""}function D_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function I_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(Zb,Jb)}var $b=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Jb(n,e){let t=Ve[e];if(t===void 0){let i=$b.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}var Qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U_(n){return n.replace(Qb,eT)}function eT(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function N_(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===nn&&(e="SHADOWMAP_TYPE_VSM"),e}function iT(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case on:case Tn:e="ENVMAP_TYPE_CUBE";break;case mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nT(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Tn&&(e="ENVMAP_MODE_REFRACTION"),e}function rT(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Tm:e="ENVMAP_BLENDING_MIX";break;case Sm:e="ENVMAP_BLENDING_ADD";break}return e}function oT(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function F_(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,c=tT(t),l=iT(t),u=nT(t),d=rT(t),h=oT(t),f=t.isWebGL2?"":qb(t),g=Yb(t),x=jb(o),p=r.createProgram(),m,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fs).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(fs).join(`
`),y.length>0&&(y+=`
`)):(m=[N_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),y=[f,N_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Wb("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),s=rh(s),s=D_(s,t),s=I_(s,t),a=rh(a),a=D_(a,t),a=I_(a,t),s=U_(s),a=U_(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+m+s,C=_+y+a,w=nh(r,r.VERTEX_SHADER,v),A=nh(r,r.FRAGMENT_SHADER,C);r.attachShader(p,w),r.attachShader(p,A),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function L(F){if(n.debug.checkShaderErrors){let te=r.getProgramInfoLog(p).trim(),P=r.getShaderInfoLog(w).trim(),H=r.getShaderInfoLog(A).trim(),z=!0,Q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,w,A);else{let q=P_(r,w,"vertex"),j=P_(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+te+`
`+q+`
`+j)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(P===""||H==="")&&(Q=!1);Q&&(F.diagnostics={runnable:z,programLog:te,vertexShader:{log:P,prefix:m},fragmentShader:{log:H,prefix:y}})}r.deleteShader(w),r.deleteShader(A),E=new Lr(r,p),M=Kb(r,p)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(p,zb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=A,this}var sT=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new oh(e),t.set(e,i)),i}},oh=class{constructor(e){this.id=sT++,this.code=e,this.usedTimes=0}};function O_(n,e,t,i,r,o,s){let a=new Sr,c=new ul,l=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return E===0?"uv":`uv${E}`}function p(E,M,I,F,te){let P=F.fog,H=te.geometry,z=E.isMeshStandardMaterial?F.environment:null,Q=(E.isMeshStandardMaterial?t:e).get(E.envMap||z),q=Q&&Q.mapping===mr?Q.image.height:null,j=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,se=ie!==void 0?ie.length:0,fe=0;H.morphAttributes.position!==void 0&&(fe=1),H.morphAttributes.normal!==void 0&&(fe=2),H.morphAttributes.color!==void 0&&(fe=3);let X,ne,ue,ve;if(j){let mi=Ki[j];X=mi.vertexShader,ne=mi.fragmentShader}else X=E.vertexShader,ne=E.fragmentShader,c.update(E),ue=c.getVertexShaderID(E),ve=c.getFragmentShaderID(E);let Me=n.getRenderTarget(),Be=te.isInstancedMesh===!0,Ne=te.isBatchedMesh===!0,De=!!E.map,rt=!!E.matcap,k=!!Q,Kt=!!E.aoMap,we=!!E.lightMap,O=!!E.bumpMap,$=!!E.normalMap,pe=!!E.displacementMap,K=!!E.emissiveMap,S=!!E.metalnessMap,b=!!E.roughnessMap,B=E.anisotropy>0,J=E.clearcoat>0,ee=E.iridescence>0,re=E.sheen>0,xe=E.transmission>0,le=B&&!!E.anisotropyMap,ge=J&&!!E.clearcoatMap,be=J&&!!E.clearcoatNormalMap,Fe=J&&!!E.clearcoatRoughnessMap,oe=ee&&!!E.iridescenceMap,ut=ee&&!!E.iridescenceThicknessMap,Je=re&&!!E.sheenColorMap,He=re&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,ye=!!E.specularColorMap,qe=!!E.specularIntensityMap,lt=xe&&!!E.transmissionMap,Rt=xe&&!!E.thicknessMap,Ze=!!E.gradientMap,ce=!!E.alphaMap,D=E.alphaTest>0,de=!!E.alphaHash,he=!!E.extensions,Ue=!!H.attributes.uv1,Le=!!H.attributes.uv2,xt=!!H.attributes.uv3,_t=Gi;return E.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(_t=n.toneMapping),{isWebGL2:u,shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:X,fragmentShader:ne,defines:E.defines,customVertexShaderID:ue,customFragmentShaderID:ve,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ne,instancing:Be,instancingColor:Be&&te.instanceColor!==null,supportsVertexTextures:h,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ht,map:De,matcap:rt,envMap:k,envMapMode:k&&Q.mapping,envMapCubeUVHeight:q,aoMap:Kt,lightMap:we,bumpMap:O,normalMap:$,displacementMap:h&&pe,emissiveMap:K,normalMapObjectSpace:$&&E.normalMapType===Wm,normalMapTangentSpace:$&&E.normalMapType===Cc,metalnessMap:S,roughnessMap:b,anisotropy:B,anisotropyMap:le,clearcoat:J,clearcoatMap:ge,clearcoatNormalMap:be,clearcoatRoughnessMap:Fe,iridescence:ee,iridescenceMap:oe,iridescenceThicknessMap:ut,sheen:re,sheenColorMap:Je,sheenRoughnessMap:He,specularMap:Ae,specularColorMap:ye,specularIntensityMap:qe,transmission:xe,transmissionMap:lt,thicknessMap:Rt,gradientMap:Ze,opaque:E.transparent===!1&&E.blending===Hn,alphaMap:ce,alphaTest:D,alphaHash:de,combine:E.combine,mapUv:De&&x(E.map.channel),aoMapUv:Kt&&x(E.aoMap.channel),lightMapUv:we&&x(E.lightMap.channel),bumpMapUv:O&&x(E.bumpMap.channel),normalMapUv:$&&x(E.normalMap.channel),displacementMapUv:pe&&x(E.displacementMap.channel),emissiveMapUv:K&&x(E.emissiveMap.channel),metalnessMapUv:S&&x(E.metalnessMap.channel),roughnessMapUv:b&&x(E.roughnessMap.channel),anisotropyMapUv:le&&x(E.anisotropyMap.channel),clearcoatMapUv:ge&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(E.sheenRoughnessMap.channel),specularMapUv:Ae&&x(E.specularMap.channel),specularColorMapUv:ye&&x(E.specularColorMap.channel),specularIntensityMapUv:qe&&x(E.specularIntensityMap.channel),transmissionMapUv:lt&&x(E.transmissionMap.channel),thicknessMapUv:Rt&&x(E.thicknessMap.channel),alphaMapUv:ce&&x(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&($||B),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Ue,vertexUv2s:Le,vertexUv3s:xt,pointsUvs:te.isPoints===!0&&!!H.attributes.uv&&(De||ce),fog:!!P,useFog:E.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:te.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,useLegacyLights:n._useLegacyLights,decodeVideoTexture:De&&E.map.isVideoTexture===!0&&Ye.getTransfer(E.map.colorSpace)===st,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Dt,flipSided:E.side===Mt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:he&&E.extensions.derivatives===!0,extensionFragDepth:he&&E.extensions.fragDepth===!0,extensionDrawBuffers:he&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function m(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)M.push(I),M.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(y(M,E),_(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function v(E){let M=g[E.type],I;if(M){let F=Ki[M];I=_g.clone(F.uniforms)}else I=E.uniforms;return I}function C(E,M){let I;for(let F=0,te=l.length;F<te;F++){let P=l[F];if(P.cacheKey===M){I=P,++I.usedTimes;break}}return I===void 0&&(I=new F_(n,M,E,o),l.push(I)),I}function w(E){if(--E.usedTimes===0){let M=l.indexOf(E);l[M]=l[l.length-1],l.pop(),E.destroy()}}function A(E){c.remove(E)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:L}}function B_(){let n=new WeakMap;function e(o){let s=n.get(o);return s===void 0&&(s={},n.set(o,s)),s}function t(o){n.delete(o)}function i(o,s,a){n.get(o)[s]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function aT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function H_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function z_(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(d,h,f,g,x,p){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},n[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=x,m.group=p),e++,m}function a(d,h,f,g,x,p){let m=s(d,h,f,g,x,p);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):t.push(m)}function c(d,h,f,g,x,p){let m=s(d,h,f,g,x,p);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function l(d,h){t.length>1&&t.sort(d||aT),i.length>1&&i.sort(h||H_),r.length>1&&r.sort(h||H_)}function u(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:a,unshift:c,finish:u,sort:l}}function k_(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new z_,n.set(i,[s])):r>=o.length?(s=new z_,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function cT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Z};break;case"SpotLight":t={position:new T,direction:new T,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Z,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":t={color:new Z,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function lT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var uT=0;function dT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G_(n,e){let t=new cT,i=lT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new T);let o=new T,s=new Ee,a=new Ee;function c(u,d){let h=0,f=0,g=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let x=0,p=0,m=0,y=0,_=0,v=0,C=0,w=0,A=0,L=0,E=0;u.sort(dT);let M=d===!0?Math.PI:1;for(let F=0,te=u.length;F<te;F++){let P=u[F],H=P.color,z=P.intensity,Q=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*z*M,f+=H.g*z*M,g+=H.b*z*M;else if(P.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(P.sh.coefficients[j],z);E++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*M),P.castShadow){let ie=P.shadow,se=i.get(P);se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,r.directionalShadow[x]=se,r.directionalShadowMap[x]=q,r.directionalShadowMatrix[x]=P.shadow.matrix,v++}r.directional[x]=j,x++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(H).multiplyScalar(z*M),j.distance=Q,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,r.spot[m]=j;let ie=P.shadow;if(P.map&&(r.spotLightMap[A]=P.map,A++,ie.updateMatrices(P),P.castShadow&&L++),r.spotLightMatrix[m]=ie.matrix,P.castShadow){let se=i.get(P);se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,r.spotShadow[m]=se,r.spotShadowMap[m]=q,w++}m++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(H).multiplyScalar(z),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),r.rectArea[y]=j,y++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity*M),j.distance=P.distance,j.decay=P.decay,P.castShadow){let ie=P.shadow,se=i.get(P);se.shadowBias=ie.bias,se.shadowNormalBias=ie.normalBias,se.shadowRadius=ie.radius,se.shadowMapSize=ie.mapSize,se.shadowCameraNear=ie.camera.near,se.shadowCameraFar=ie.camera.far,r.pointShadow[p]=se,r.pointShadowMap[p]=q,r.pointShadowMatrix[p]=P.shadow.matrix,C++}r.point[p]=j,p++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(z*M),j.groundColor.copy(P.groundColor).multiplyScalar(z*M),r.hemi[_]=j,_++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=f,r.ambient[2]=g;let I=r.hash;(I.directionalLength!==x||I.pointLength!==p||I.spotLength!==m||I.rectAreaLength!==y||I.hemiLength!==_||I.numDirectionalShadows!==v||I.numPointShadows!==C||I.numSpotShadows!==w||I.numSpotMaps!==A||I.numLightProbes!==E)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=y,r.point.length=p,r.hemi.length=_,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=w+A-L,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=E,I.directionalLength=x,I.pointLength=p,I.spotLength=m,I.rectAreaLength=y,I.hemiLength=_,I.numDirectionalShadows=v,I.numPointShadows=C,I.numSpotShadows=w,I.numSpotMaps=A,I.numLightProbes=E,r.version=uT++)}function l(u,d){let h=0,f=0,g=0,x=0,p=0,m=d.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let v=u[y];if(v.isDirectionalLight){let C=r.directional[h];C.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(m),h++}else if(v.isSpotLight){let C=r.spot[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(o),C.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let C=r.rectArea[x];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let C=r.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let C=r.hemi[p];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:c,setupView:l,state:r}}function V_(n,e){let t=new G_(n,e),i=[],r=[];function o(){i.length=0,r.length=0}function s(d){i.push(d)}function a(d){r.push(d)}function c(d){t.setup(i,d)}function l(d){t.setupView(i,d)}return{init:o,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:c,setupLightsView:l,pushLight:s,pushShadow:a}}function W_(n,e){let t=new WeakMap;function i(o,s=0){let a=t.get(o),c;return a===void 0?(c=new V_(n,e),t.set(o,[c])):s>=a.length?(c=new V_(n,e),a.push(c)):c=a[s],c}function r(){t=new WeakMap}return{get:i,dispose:r}}var dl=class extends It{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var hl=class extends It{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,q_=`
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
`;function Y_(n,e,t){let i=new Ar,r=new _e,o=new _e,s=new et,a=new dl({depthPacking:Vm}),c=new hl,l={},u=t.maxTextureSize,d={[Jt]:Mt,[Mt]:Jt,[Dt]:Dt},h=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let m=this.type;this.render=function(w,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ki),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let te=m!==nn&&this.type===nn,P=m===nn&&this.type!==nn;for(let H=0,z=w.length;H<z;H++){let Q=w[H],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let j=q.getFrameExtents();if(r.multiply(j),o.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(o.x=Math.floor(u/j.x),r.x=o.x*j.x,q.mapSize.x=o.x),r.y>u&&(o.y=Math.floor(u/j.y),r.y=o.y*j.y,q.mapSize.y=o.y)),q.map===null||te===!0||P===!0){let se=this.type!==nn?{minFilter:bt,magFilter:bt}:{};q.map!==null&&q.map.dispose(),q.map=new Si(r.x,r.y,se),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ie=q.getViewportCount();for(let se=0;se<ie;se++){let fe=q.getViewport(se);s.set(o.x*fe.x,o.y*fe.y,o.x*fe.z,o.y*fe.w),F.viewport(s),q.updateMatrices(Q,se),i=q.getFrustum(),v(A,L,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===nn&&y(q,L),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(E,M,I)};function y(w,A){let L=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Si(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,L,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,L,f,x,null)}function _(w,A,L,E){let M=null,I=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=M.uuid,te=A.uuid,P=l[F];P===void 0&&(P={},l[F]=P);let H=P[te];H===void 0&&(H=M.clone(),P[te]=H,A.addEventListener("dispose",C)),M=H}if(M.visible=A.visible,M.wireframe=A.wireframe,E===nn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=L}return M}function v(w,A,L,E,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===nn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let te=e.update(w),P=w.material;if(Array.isArray(P)){let H=te.groups;for(let z=0,Q=H.length;z<Q;z++){let q=H[z],j=P[q.materialIndex];if(j&&j.visible){let ie=_(w,j,E,M);w.onBeforeShadow(n,w,A,L,te,ie,q),n.renderBufferDirect(L,null,te,ie,w,q),w.onAfterShadow(n,w,A,L,te,ie,q)}}}else if(P.visible){let H=_(w,P,E,M);w.onBeforeShadow(n,w,A,L,te,H,null),n.renderBufferDirect(L,null,te,H,w,null),w.onAfterShadow(n,w,A,L,te,H,null)}}let F=w.children;for(let te=0,P=F.length;te<P;te++)v(F[te],A,L,E,M)}function C(w){w.target.removeEventListener("dispose",C);for(let L in l){let E=l[L],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}function j_(n,e,t){let i=t.isWebGL2;function r(){let D=!1,de=new et,he=null,Ue=new et(0,0,0,0);return{setMask:function(Le){he!==Le&&!D&&(n.colorMask(Le,Le,Le,Le),he=Le)},setLocked:function(Le){D=Le},setClear:function(Le,xt,_t,Zt,mi){mi===!0&&(Le*=Zt,xt*=Zt,_t*=Zt),de.set(Le,xt,_t,Zt),Ue.equals(de)===!1&&(n.clearColor(Le,xt,_t,Zt),Ue.copy(de))},reset:function(){D=!1,he=null,Ue.set(-1,0,0,0)}}}function o(){let D=!1,de=null,he=null,Ue=null;return{setTest:function(Le){Le?Ne(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(Le){de!==Le&&!D&&(n.depthMask(Le),de=Le)},setFunc:function(Le){if(he!==Le){switch(Le){case xm:n.depthFunc(n.NEVER);break;case _m:n.depthFunc(n.ALWAYS);break;case ym:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case Em:n.depthFunc(n.EQUAL);break;case vm:n.depthFunc(n.GEQUAL);break;case Mm:n.depthFunc(n.GREATER);break;case bm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Le}},setLocked:function(Le){D=Le},setClear:function(Le){Ue!==Le&&(n.clearDepth(Le),Ue=Le)},reset:function(){D=!1,de=null,he=null,Ue=null}}}function s(){let D=!1,de=null,he=null,Ue=null,Le=null,xt=null,_t=null,Zt=null,mi=null;return{setTest:function(yt){D||(yt?Ne(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(yt){de!==yt&&!D&&(n.stencilMask(yt),de=yt)},setFunc:function(yt,gi,bn){(he!==yt||Ue!==gi||Le!==bn)&&(n.stencilFunc(yt,gi,bn),he=yt,Ue=gi,Le=bn)},setOp:function(yt,gi,bn){(xt!==yt||_t!==gi||Zt!==bn)&&(n.stencilOp(yt,gi,bn),xt=yt,_t=gi,Zt=bn)},setLocked:function(yt){D=yt},setClear:function(yt){mi!==yt&&(n.clearStencil(yt),mi=yt)},reset:function(){D=!1,de=null,he=null,Ue=null,Le=null,xt=null,_t=null,Zt=null,mi=null}}}let a=new r,c=new o,l=new s,u=new WeakMap,d=new WeakMap,h={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,v=null,C=null,w=null,A=null,L=null,E=new Z(0,0,0),M=0,I=!1,F=null,te=null,P=null,H=null,z=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,ie=n.getParameter(n.VERSION);ie.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ie)[1]),q=j>=1):ie.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),q=j>=2);let se=null,fe={},X=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),ue=new et().fromArray(X),ve=new et().fromArray(ne);function Me(D,de,he,Ue){let Le=new Uint8Array(4),xt=n.createTexture();n.bindTexture(D,xt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<he;_t++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(de,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(de+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return xt}let Be={};Be[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Be[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Be[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Be[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ne(n.DEPTH_TEST),c.setFunc(Io),K(!1),S(Zu),Ne(n.CULL_FACE),$(ki);function Ne(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function rt(D,de){return f[D]!==de?(n.bindFramebuffer(D,de),f[D]=de,i&&(D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=de),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=de)),!0):!1}function k(D,de){let he=x,Ue=!1;if(D)if(he=g.get(de),he===void 0&&(he=[],g.set(de,he)),D.isWebGLMultipleRenderTargets){let Le=D.texture;if(he.length!==Le.length||he[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,_t=Le.length;xt<_t;xt++)he[xt]=n.COLOR_ATTACHMENT0+xt;he.length=Le.length,Ue=!0}}else he[0]!==n.COLOR_ATTACHMENT0&&(he[0]=n.COLOR_ATTACHMENT0,Ue=!0);else he[0]!==n.BACK&&(he[0]=n.BACK,Ue=!0);Ue&&(t.isWebGL2?n.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function Kt(D){return p!==D?(n.useProgram(D),p=D,!0):!1}let we={[rn]:n.FUNC_ADD,[rm]:n.FUNC_SUBTRACT,[om]:n.FUNC_REVERSE_SUBTRACT};if(i)we[Ju]=n.MIN,we[Qu]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(we[Ju]=D.MIN_EXT,we[Qu]=D.MAX_EXT)}let O={[uc]:n.ZERO,[Do]:n.ONE,[sm]:n.SRC_COLOR,[ea]:n.SRC_ALPHA,[hm]:n.SRC_ALPHA_SATURATE,[um]:n.DST_COLOR,[cm]:n.DST_ALPHA,[am]:n.ONE_MINUS_SRC_COLOR,[ta]:n.ONE_MINUS_SRC_ALPHA,[dm]:n.ONE_MINUS_DST_COLOR,[lm]:n.ONE_MINUS_DST_ALPHA,[fm]:n.CONSTANT_COLOR,[pm]:n.ONE_MINUS_CONSTANT_COLOR,[mm]:n.CONSTANT_ALPHA,[gm]:n.ONE_MINUS_CONSTANT_ALPHA};function $(D,de,he,Ue,Le,xt,_t,Zt,mi,yt){if(D===ki){m===!0&&(De(n.BLEND),m=!1);return}if(m===!1&&(Ne(n.BLEND),m=!0),D!==lc){if(D!==y||yt!==I){if((_!==rn||w!==rn)&&(n.blendEquation(n.FUNC_ADD),_=rn,w=rn),yt)switch(D){case Hn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pr:n.blendFunc(n.ONE,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qs:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qs:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,C=null,A=null,L=null,E.set(0,0,0),M=0,y=D,I=yt}return}Le=Le||de,xt=xt||he,_t=_t||Ue,(de!==_||Le!==w)&&(n.blendEquationSeparate(we[de],we[Le]),_=de,w=Le),(he!==v||Ue!==C||xt!==A||_t!==L)&&(n.blendFuncSeparate(O[he],O[Ue],O[xt],O[_t]),v=he,C=Ue,A=xt,L=_t),(Zt.equals(E)===!1||mi!==M)&&(n.blendColor(Zt.r,Zt.g,Zt.b,mi),E.copy(Zt),M=mi),y=D,I=!1}function pe(D,de){D.side===Dt?De(n.CULL_FACE):Ne(n.CULL_FACE);let he=D.side===Mt;de&&(he=!he),K(he),D.blending===Hn&&D.transparent===!1?$(ki):$(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),a.setMask(D.colorWrite);let Ue=D.stencilWrite;l.setTest(Ue),Ue&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),B(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ne(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(D){F!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),F=D)}function S(D){D!==tm?(Ne(n.CULL_FACE),D!==te&&(D===Zu?n.cullFace(n.BACK):D===im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),te=D}function b(D){D!==P&&(q&&n.lineWidth(D),P=D)}function B(D,de,he){D?(Ne(n.POLYGON_OFFSET_FILL),(H!==de||z!==he)&&(n.polygonOffset(de,he),H=de,z=he)):De(n.POLYGON_OFFSET_FILL)}function J(D){D?Ne(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function ee(D){D===void 0&&(D=n.TEXTURE0+Q-1),se!==D&&(n.activeTexture(D),se=D)}function re(D,de,he){he===void 0&&(se===null?he=n.TEXTURE0+Q-1:he=se);let Ue=fe[he];Ue===void 0&&(Ue={type:void 0,texture:void 0},fe[he]=Ue),(Ue.type!==D||Ue.texture!==de)&&(se!==he&&(n.activeTexture(he),se=he),n.bindTexture(D,de||Be[D]),Ue.type=D,Ue.texture=de)}function xe(){let D=fe[se];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(D){ue.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ue.copy(D))}function lt(D){ve.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function Rt(D,de){let he=d.get(de);he===void 0&&(he=new WeakMap,d.set(de,he));let Ue=he.get(D);Ue===void 0&&(Ue=n.getUniformBlockIndex(de,D.name),he.set(D,Ue))}function Ze(D,de){let Ue=d.get(de).get(D);u.get(de)!==Ue&&(n.uniformBlockBinding(de,Ue,D.__bindingPointIndex),u.set(de,Ue))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},se=null,fe={},f={},g=new WeakMap,x=[],p=null,m=!1,y=null,_=null,v=null,C=null,w=null,A=null,L=null,E=new Z(0,0,0),M=0,I=!1,F=null,te=null,P=null,H=null,z=null,ue.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ne,disable:De,bindFramebuffer:rt,drawBuffers:k,useProgram:Kt,setBlending:$,setMaterial:pe,setFlipSided:K,setCullFace:S,setLineWidth:b,setPolygonOffset:B,setScissorTest:J,activeTexture:ee,bindTexture:re,unbindTexture:xe,compressedTexImage2D:le,compressedTexImage3D:ge,texImage2D:Ae,texImage3D:ye,updateUBOMapping:Rt,uniformBlockBinding:Ze,texStorage2D:Je,texStorage3D:He,texSubImage2D:be,texSubImage3D:Fe,compressedTexSubImage2D:oe,compressedTexSubImage3D:ut,scissor:qe,viewport:lt,reset:ce}}function K_(n,e,t,i,r,o,s){let a=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,b){return f?new OffscreenCanvas(S,b):xr("canvas")}function x(S,b,B,J){let ee=1;if((S.width>J||S.height>J)&&(ee=J/Math.max(S.width,S.height)),ee<1||b===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let re=b?ko:Math.floor,xe=re(ee*S.width),le=re(ee*S.height);d===void 0&&(d=g(xe,le));let ge=B?g(xe,le):d;return ge.width=xe,ge.height=le,ge.getContext("2d").drawImage(S,0,0,xe,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+xe+"x"+le+")."),ge}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function p(S){return Dc(S.width)&&Dc(S.height)}function m(S){return a?!1:S.wrapS!==zt||S.wrapT!==zt||S.minFilter!==bt&&S.minFilter!==Bt}function y(S,b){return S.generateMipmaps&&b&&S.minFilter!==bt&&S.minFilter!==Bt}function _(S){n.generateMipmap(S)}function v(S,b,B,J,ee=!1){if(a===!1)return b;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let re=b;if(b===n.RED&&(B===n.FLOAT&&(re=n.R32F),B===n.HALF_FLOAT&&(re=n.R16F),B===n.UNSIGNED_BYTE&&(re=n.R8)),b===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(re=n.R8UI),B===n.UNSIGNED_SHORT&&(re=n.R16UI),B===n.UNSIGNED_INT&&(re=n.R32UI),B===n.BYTE&&(re=n.R8I),B===n.SHORT&&(re=n.R16I),B===n.INT&&(re=n.R32I)),b===n.RG&&(B===n.FLOAT&&(re=n.RG32F),B===n.HALF_FLOAT&&(re=n.RG16F),B===n.UNSIGNED_BYTE&&(re=n.RG8)),b===n.RGBA){let xe=ee?Oo:Ye.getTransfer(J);B===n.FLOAT&&(re=n.RGBA32F),B===n.HALF_FLOAT&&(re=n.RGBA16F),B===n.UNSIGNED_BYTE&&(re=xe===st?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function C(S,b,B){return y(S,B)===!0||S.isFramebufferTexture&&S.minFilter!==bt&&S.minFilter!==Bt?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function w(S){return S===bt||S===ra||S===Uo?n.NEAREST:n.LINEAR}function A(S){let b=S.target;b.removeEventListener("dispose",A),E(b),b.isVideoTexture&&u.delete(b)}function L(S){let b=S.target;b.removeEventListener("dispose",L),I(b)}function E(S){let b=i.get(S);if(b.__webglInit===void 0)return;let B=S.source,J=h.get(B);if(J){let ee=J[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(S),Object.keys(J).length===0&&h.delete(B)}i.remove(S)}function M(S){let b=i.get(S);n.deleteTexture(b.__webglTexture);let B=S.source,J=h.get(B);delete J[b.__cacheKey],s.memory.textures--}function I(S){let b=S.texture,B=i.get(S),J=i.get(b);if(J.__webglTexture!==void 0&&(n.deleteTexture(J.__webglTexture),s.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(B.__webglFramebuffer[ee]))for(let re=0;re<B.__webglFramebuffer[ee].length;re++)n.deleteFramebuffer(B.__webglFramebuffer[ee][re]);else n.deleteFramebuffer(B.__webglFramebuffer[ee]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[ee])}else{if(Array.isArray(B.__webglFramebuffer))for(let ee=0;ee<B.__webglFramebuffer.length;ee++)n.deleteFramebuffer(B.__webglFramebuffer[ee]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let ee=0;ee<B.__webglColorRenderbuffer.length;ee++)B.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[ee]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let ee=0,re=b.length;ee<re;ee++){let xe=i.get(b[ee]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),s.memory.textures--),i.remove(b[ee])}i.remove(b),i.remove(S)}let F=0;function te(){F=0}function P(){let S=F;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),F+=1,S}function H(S){let b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function z(S,b){let B=i.get(S);if(S.isVideoTexture&&pe(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){let J=S.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(B,S,b);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+b)}function Q(S,b){let B=i.get(S);if(S.version>0&&B.__version!==S.version){ue(B,S,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+b)}function q(S,b){let B=i.get(S);if(S.version>0&&B.__version!==S.version){ue(B,S,b);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+b)}function j(S,b){let B=i.get(S);if(S.version>0&&B.__version!==S.version){ve(B,S,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+b)}let ie={[sn]:n.REPEAT,[zt]:n.CLAMP_TO_EDGE,[eo]:n.MIRRORED_REPEAT},se={[bt]:n.NEAREST,[ra]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[Bt]:n.LINEAR,[fc]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},fe={[Xm]:n.NEVER,[$m]:n.ALWAYS,[qm]:n.LESS,[Lc]:n.LEQUAL,[Ym]:n.EQUAL,[Zm]:n.GEQUAL,[jm]:n.GREATER,[Km]:n.NOTEQUAL};function X(S,b,B){if(B?(n.texParameteri(S,n.TEXTURE_WRAP_S,ie[b.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,ie[b.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,ie[b.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,se[b.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,se[b.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==zt||b.wrapT!==zt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,w(b.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,w(b.minFilter)),b.minFilter!==bt&&b.minFilter!==Bt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===bt||b.minFilter!==Uo&&b.minFilter!==Vi||b.type===xi&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===zn&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(S,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function ne(S,b){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",A));let J=b.source,ee=h.get(J);ee===void 0&&(ee={},h.set(J,ee));let re=H(b);if(re!==S.__cacheKey){ee[re]===void 0&&(ee[re]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ee[re].usedTimes++;let xe=ee[S.__cacheKey];xe!==void 0&&(ee[S.__cacheKey].usedTimes--,xe.usedTimes===0&&M(b)),S.__cacheKey=re,S.__webglTexture=ee[re].texture}return B}function ue(S,b,B){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);let ee=ne(S,b),re=b.source;t.bindTexture(J,S.__webglTexture,n.TEXTURE0+B);let xe=i.get(re);if(re.version!==xe.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);let le=Ye.getPrimaries(Ye.workingColorSpace),ge=b.colorSpace===Qt?null:Ye.getPrimaries(b.colorSpace),be=b.colorSpace===Qt||le===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Fe=m(b)&&p(b.image)===!1,oe=x(b.image,Fe,!1,r.maxTextureSize);oe=K(b,oe);let ut=p(oe)||a,Je=o.convert(b.format,b.colorSpace),He=o.convert(b.type),Ae=v(b.internalFormat,Je,He,b.colorSpace,b.isVideoTexture);X(J,b,ut);let ye,qe=b.mipmaps,lt=a&&b.isVideoTexture!==!0&&Ae!==Tc,Rt=xe.__version===void 0||ee===!0,Ze=C(b,oe,ut);if(b.isDepthTexture)Ae=n.DEPTH_COMPONENT,a?b.type===xi?Ae=n.DEPTH_COMPONENT32F:b.type===Di?Ae=n.DEPTH_COMPONENT24:b.type===Wi?Ae=n.DEPTH24_STENCIL8:Ae=n.DEPTH_COMPONENT16:b.type===xi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===an&&Ae===n.DEPTH_COMPONENT&&b.type!==No&&b.type!==Di&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Di,He=o.convert(b.type)),b.format===Sn&&Ae===n.DEPTH_COMPONENT&&(Ae=n.DEPTH_STENCIL,b.type!==Wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Wi,He=o.convert(b.type))),Rt&&(lt?t.texStorage2D(n.TEXTURE_2D,1,Ae,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Ae,oe.width,oe.height,0,Je,He,null));else if(b.isDataTexture)if(qe.length>0&&ut){lt&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ze,Ae,qe[0].width,qe[0].height);for(let ce=0,D=qe.length;ce<D;ce++)ye=qe[ce],lt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ye.width,ye.height,Je,He,ye.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,ye.width,ye.height,0,Je,He,ye.data);b.generateMipmaps=!1}else lt?(Rt&&t.texStorage2D(n.TEXTURE_2D,Ze,Ae,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Je,He,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,oe.width,oe.height,0,Je,He,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,Ae,qe[0].width,qe[0].height,oe.depth);for(let ce=0,D=qe.length;ce<D;ce++)ye=qe[ce],b.format!==kt?Je!==null?lt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,oe.depth,Je,ye.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,ye.width,ye.height,oe.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ye.width,ye.height,oe.depth,Je,He,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ae,ye.width,ye.height,oe.depth,0,Je,He,ye.data)}else{lt&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ze,Ae,qe[0].width,qe[0].height);for(let ce=0,D=qe.length;ce<D;ce++)ye=qe[ce],b.format!==kt?Je!==null?lt?t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ye.width,ye.height,Je,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ae,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ye.width,ye.height,Je,He,ye.data):t.texImage2D(n.TEXTURE_2D,ce,Ae,ye.width,ye.height,0,Je,He,ye.data)}else if(b.isDataArrayTexture)lt?(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,Ae,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Je,He,oe.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,oe.width,oe.height,oe.depth,0,Je,He,oe.data);else if(b.isData3DTexture)lt?(Rt&&t.texStorage3D(n.TEXTURE_3D,Ze,Ae,oe.width,oe.height,oe.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Je,He,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,oe.width,oe.height,oe.depth,0,Je,He,oe.data);else if(b.isFramebufferTexture){if(Rt)if(lt)t.texStorage2D(n.TEXTURE_2D,Ze,Ae,oe.width,oe.height);else{let ce=oe.width,D=oe.height;for(let de=0;de<Ze;de++)t.texImage2D(n.TEXTURE_2D,de,Ae,ce,D,0,Je,He,null),ce>>=1,D>>=1}}else if(qe.length>0&&ut){lt&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ze,Ae,qe[0].width,qe[0].height);for(let ce=0,D=qe.length;ce<D;ce++)ye=qe[ce],lt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Je,He,ye):t.texImage2D(n.TEXTURE_2D,ce,Ae,Je,He,ye);b.generateMipmaps=!1}else lt?(Rt&&t.texStorage2D(n.TEXTURE_2D,Ze,Ae,oe.width,oe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Je,He,oe)):t.texImage2D(n.TEXTURE_2D,0,Ae,Je,He,oe);y(b,ut)&&_(J),xe.__version=re.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function ve(S,b,B){if(b.image.length!==6)return;let J=ne(S,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+B);let re=i.get(ee);if(ee.version!==re.__version||J===!0){t.activeTexture(n.TEXTURE0+B);let xe=Ye.getPrimaries(Ye.workingColorSpace),le=b.colorSpace===Qt?null:Ye.getPrimaries(b.colorSpace),ge=b.colorSpace===Qt||xe===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let be=b.isCompressedTexture||b.image[0].isCompressedTexture,Fe=b.image[0]&&b.image[0].isDataTexture,oe=[];for(let ce=0;ce<6;ce++)!be&&!Fe?oe[ce]=x(b.image[ce],!1,!0,r.maxCubemapSize):oe[ce]=Fe?b.image[ce].image:b.image[ce],oe[ce]=K(b,oe[ce]);let ut=oe[0],Je=p(ut)||a,He=o.convert(b.format,b.colorSpace),Ae=o.convert(b.type),ye=v(b.internalFormat,He,Ae,b.colorSpace),qe=a&&b.isVideoTexture!==!0,lt=re.__version===void 0||J===!0,Rt=C(b,ut,Je);X(n.TEXTURE_CUBE_MAP,b,Je);let Ze;if(be){qe&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ye,ut.width,ut.height);for(let ce=0;ce<6;ce++){Ze=oe[ce].mipmaps;for(let D=0;D<Ze.length;D++){let de=Ze[D];b.format!==kt?He!==null?qe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,0,0,de.width,de.height,He,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,ye,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,0,0,de.width,de.height,He,Ae,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D,ye,de.width,de.height,0,He,Ae,de.data)}}}else{Ze=b.mipmaps,qe&&lt&&(Ze.length>0&&Rt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ye,oe[0].width,oe[0].height));for(let ce=0;ce<6;ce++)if(Fe){qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,oe[ce].width,oe[ce].height,He,Ae,oe[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ye,oe[ce].width,oe[ce].height,0,He,Ae,oe[ce].data);for(let D=0;D<Ze.length;D++){let he=Ze[D].image[ce].image;qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,0,0,he.width,he.height,He,Ae,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,ye,he.width,he.height,0,He,Ae,he.data)}}else{qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,He,Ae,oe[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ye,He,Ae,oe[ce]);for(let D=0;D<Ze.length;D++){let de=Ze[D];qe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,0,0,He,Ae,de.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,D+1,ye,He,Ae,de.image[ce])}}}y(b,Je)&&_(n.TEXTURE_CUBE_MAP),re.__version=ee.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function Me(S,b,B,J,ee,re){let xe=o.convert(B.format,B.colorSpace),le=o.convert(B.type),ge=v(B.internalFormat,xe,le,B.colorSpace);if(!i.get(b).__hasExternalTextures){let Fe=Math.max(1,b.width>>re),oe=Math.max(1,b.height>>re);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,re,ge,Fe,oe,b.depth,0,xe,le,null):t.texImage2D(ee,re,ge,Fe,oe,0,xe,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),$(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,i.get(B).__webglTexture,0,O(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,i.get(B).__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(S,b,B){if(n.bindRenderbuffer(n.RENDERBUFFER,S),b.depthBuffer&&!b.stencilBuffer){let J=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(B||$(b)){let ee=b.depthTexture;ee&&ee.isDepthTexture&&(ee.type===xi?J=n.DEPTH_COMPONENT32F:ee.type===Di&&(J=n.DEPTH_COMPONENT24));let re=O(b);$(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,J,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,re,J,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,J,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(b.depthBuffer&&b.stencilBuffer){let J=O(b);B&&$(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,b.width,b.height):$(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let J=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ee=0;ee<J.length;ee++){let re=J[ee],xe=o.convert(re.format,re.colorSpace),le=o.convert(re.type),ge=v(re.internalFormat,xe,le,re.colorSpace),be=O(b);B&&$(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ge,b.width,b.height):$(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ge,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ge,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let J=i.get(b.depthTexture).__webglTexture,ee=O(b);if(b.depthTexture.format===an)$(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(b.depthTexture.format===Sn)$(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(S){let b=i.get(S),B=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ne(b.__webglFramebuffer,S)}else if(B){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]=n.createRenderbuffer(),Be(b.__webglDepthbuffer[J],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Be(b.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(S,b,B){let J=i.get(S);b!==void 0&&Me(J.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&De(S)}function k(S){let b=S.texture,B=i.get(S),J=i.get(b);S.addEventListener("dispose",L),S.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,s.memory.textures++);let ee=S.isWebGLCubeRenderTarget===!0,re=S.isWebGLMultipleRenderTargets===!0,xe=p(S)||a;if(ee){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(a&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let ge=0;ge<b.mipmaps.length;ge++)B.__webglFramebuffer[le][ge]=n.createFramebuffer()}else B.__webglFramebuffer[le]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)B.__webglFramebuffer[le]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(re)if(r.drawBuffers){let le=S.texture;for(let ge=0,be=le.length;ge<be;ge++){let Fe=i.get(le[ge]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&$(S)===!1){let le=re?b:[b];B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<le.length;ge++){let be=le[ge];B.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);let Fe=o.convert(be.format,be.colorSpace),oe=o.convert(be.type),ut=v(be.internalFormat,Fe,oe,be.colorSpace,S.isXRRenderTarget===!0),Je=O(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,ut,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(B.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),X(n.TEXTURE_CUBE_MAP,b,xe);for(let le=0;le<6;le++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)Me(B.__webglFramebuffer[le][ge],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ge);else Me(B.__webglFramebuffer[le],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(b,xe)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let le=S.texture;for(let ge=0,be=le.length;ge<be;ge++){let Fe=le[ge],oe=i.get(Fe);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),X(n.TEXTURE_2D,Fe,xe),Me(B.__webglFramebuffer,S,Fe,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),y(Fe,xe)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?le=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(le,J.__webglTexture),X(le,b,xe),a&&b.mipmaps&&b.mipmaps.length>0)for(let ge=0;ge<b.mipmaps.length;ge++)Me(B.__webglFramebuffer[ge],S,b,n.COLOR_ATTACHMENT0,le,ge);else Me(B.__webglFramebuffer,S,b,n.COLOR_ATTACHMENT0,le,0);y(b,xe)&&_(le),t.unbindTexture()}S.depthBuffer&&De(S)}function Kt(S){let b=p(S)||a,B=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let J=0,ee=B.length;J<ee;J++){let re=B[J];if(y(re,b)){let xe=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,le=i.get(re).__webglTexture;t.bindTexture(xe,le),_(xe),t.unbindTexture()}}}function we(S){if(a&&S.samples>0&&$(S)===!1){let b=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],B=S.width,J=S.height,ee=n.COLOR_BUFFER_BIT,re=[],xe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(S),ge=S.isWebGLMultipleRenderTargets===!0;if(ge)for(let be=0;be<b.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let be=0;be<b.length;be++){re.push(n.COLOR_ATTACHMENT0+be),S.depthBuffer&&re.push(xe);let Fe=le.__ignoreDepthValues!==void 0?le.__ignoreDepthValues:!1;if(Fe===!1&&(S.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ge&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[be]),Fe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[xe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[xe])),ge){let oe=i.get(b[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,B,J,0,0,B,J,ee,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let be=0;be<b.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,le.__webglColorRenderbuffer[be]);let Fe=i.get(b[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}}function O(S){return Math.min(r.maxSamples,S.samples)}function $(S){let b=i.get(S);return a&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function pe(S){let b=s.render.frame;u.get(S)!==b&&(u.set(S,b),S.update())}function K(S,b){let B=S.colorSpace,J=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===aa||B!==ht&&B!==Qt&&(Ye.getTransfer(B)===st?a===!1?e.has("EXT_sRGB")===!0&&J===kt?(S.format=aa,S.minFilter=Bt,S.generateMipmaps=!1):b=Vo.sRGBToLinear(b):(J!==kt||ee!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}this.allocateTextureUnit=P,this.resetTextureUnits=te,this.setTexture2D=z,this.setTexture2DArray=Q,this.setTexture3D=q,this.setTextureCube=j,this.rebindTextures=rt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=$}function Z_(n,e,t){let i=t.isWebGL2;function r(o,s=Qt){let a,c=Ye.getTransfer(s);if(o===Pi)return n.UNSIGNED_BYTE;if(o===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(o===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(o===Dm)return n.BYTE;if(o===Im)return n.SHORT;if(o===No)return n.UNSIGNED_SHORT;if(o===pc)return n.INT;if(o===Di)return n.UNSIGNED_INT;if(o===xi)return n.FLOAT;if(o===zn)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(o===Um)return n.ALPHA;if(o===kt)return n.RGBA;if(o===Nm)return n.LUMINANCE;if(o===Fm)return n.LUMINANCE_ALPHA;if(o===an)return n.DEPTH_COMPONENT;if(o===Sn)return n.DEPTH_STENCIL;if(o===aa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(o===Om)return n.RED;if(o===xc)return n.RED_INTEGER;if(o===Bm)return n.RG;if(o===_c)return n.RG_INTEGER;if(o===yc)return n.RGBA_INTEGER;if(o===Ec||o===vc||o===Mc||o===bc)if(c===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(o===Ec)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===bc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(o===Ec)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===vc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Mc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===bc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===id||o===nd||o===rd||o===od)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(o===id)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===nd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===rd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===od)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Tc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(o===sd||o===ad)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(o===sd)return c===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(o===ad)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(o===cd||o===ld||o===ud||o===dd||o===hd||o===fd||o===pd||o===md||o===gd||o===xd||o===_d||o===yd||o===Ed||o===vd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(o===cd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===ld)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===ud)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===dd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===hd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===fd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===pd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===md)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===gd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===xd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===_d)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===yd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===Ed)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===vd)return c===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===Sc||o===Md||o===bd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(o===Sc)return c===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Md)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===bd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===Hm||o===Td||o===Sd||o===wd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(o===Sc)return a.COMPRESSED_RED_RGTC1_EXT;if(o===Td)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Sd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===wd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Wi?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[o]!==void 0?n[o]:null}return{convert:r}}var fl=class extends pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var vt=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}};var fT={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var pl=class extends Ti{constructor(e,t){super();let i=this,r=null,o=1,s=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,x=t.getContextAttributes(),p=null,m=null,y=[],_=[],v=new _e,C=null,w=new pt;w.layers.enable(1),w.viewport=new et;let A=new pt;A.layers.enable(2),A.viewport=new et;let L=[w,A],E=new fl;E.layers.enable(1),E.layers.enable(2);let M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=y[X];return ne===void 0&&(ne=new ps,y[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=y[X];return ne===void 0&&(ne=new ps,y[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=y[X];return ne===void 0&&(ne=new ps,y[X]=ne),ne.getHandSpace()};function F(X){let ne=_.indexOf(X.inputSource);if(ne===-1)return;let ue=y[ne];ue!==void 0&&(ue.update(X.inputSource,X.frame,l||s),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function te(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",te),r.removeEventListener("inputsourceschange",P);for(let X=0;X<y.length;X++){let ne=_[X];ne!==null&&(_[X]=null,y[X].disconnect(ne))}M=null,I=null,e.setRenderTarget(p),f=null,h=null,d=null,r=null,m=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",te),r.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Si(f.framebufferWidth,f.framebufferHeight,{format:kt,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ne=null,ue=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=x.stencil?Sn:an,ue=x.stencil?Wi:Di);let Me={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:o};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(Me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),m=new Si(h.textureWidth,h.textureHeight,{format:kt,type:Pi,depthTexture:new ds(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Be=e.properties.get(m);Be.__ignoreDepthValues=h.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function P(X){for(let ne=0;ne<X.removed.length;ne++){let ue=X.removed[ne],ve=_.indexOf(ue);ve>=0&&(_[ve]=null,y[ve].disconnect(ue))}for(let ne=0;ne<X.added.length;ne++){let ue=X.added[ne],ve=_.indexOf(ue);if(ve===-1){for(let Be=0;Be<y.length;Be++)if(Be>=_.length){_.push(ue),ve=Be;break}else if(_[Be]===null){_[Be]=ue,ve=Be;break}if(ve===-1)break}let Me=y[ve];Me&&Me.connect(ue)}}let H=new T,z=new T;function Q(X,ne,ue){H.setFromMatrixPosition(ne.matrixWorld),z.setFromMatrixPosition(ue.matrixWorld);let ve=H.distanceTo(z),Me=ne.projectionMatrix.elements,Be=ue.projectionMatrix.elements,Ne=Me[14]/(Me[10]-1),De=Me[14]/(Me[10]+1),rt=(Me[9]+1)/Me[5],k=(Me[9]-1)/Me[5],Kt=(Me[8]-1)/Me[0],we=(Be[8]+1)/Be[0],O=Ne*Kt,$=Ne*we,pe=ve/(-Kt+we),K=pe*-Kt;ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(K),X.translateZ(pe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let S=Ne+pe,b=De+pe,B=O-K,J=$+(ve-K),ee=rt*De/b*S,re=k*De/b*S;X.projectionMatrix.makePerspective(B,J,ee,re,S,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function q(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;E.near=A.near=w.near=X.near,E.far=A.far=w.far=X.far,(M!==E.near||I!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),M=E.near,I=E.far);let ne=X.parent,ue=E.cameras;q(E,ne);for(let ve=0;ve<ue.length;ve++)q(ue[ve],ne);ue.length===2?Q(E,w,A):E.projectionMatrix.copy(w.projectionMatrix),j(X,E,ne)};function j(X,ne,ue){ue===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vn*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)};let ie=null;function se(X,ne){if(u=ne.getViewerPose(l||s),g=ne,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let ve=!1;ue.length!==E.cameras.length&&(E.cameras.length=0,ve=!0);for(let Me=0;Me<ue.length;Me++){let Be=ue[Me],Ne=null;if(f!==null)Ne=f.getViewport(Be);else{let rt=d.getViewSubImage(h,Be);Ne=rt.viewport,Me===0&&(e.setRenderTargetTextures(m,rt.colorTexture,h.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(m))}let De=L[Me];De===void 0&&(De=new pt,De.layers.enable(Me),De.viewport=new et,L[Me]=De),De.matrix.fromArray(Be.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Be.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Me===0&&(E.matrix.copy(De.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ve===!0&&E.cameras.push(De)}}for(let ue=0;ue<y.length;ue++){let ve=_[ue],Me=y[ue];ve!==null&&Me!==void 0&&Me.update(ve,ne,l||s)}ie&&ie(X,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let fe=new sl;fe.setAnimationLoop(se),this.setAnimationLoop=function(X){ie=X},this.dispose=function(){}}};function $_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,il(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),d(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,_):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Mt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Mt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mt&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function J_(n,e,t,i){let r={},o={},s=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function l(y,_){let v=r[y.id];v===void 0&&(g(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",p));let C=_.program;i.updateUBOMapping(y,C);let w=e.render.frame;o[y.id]!==w&&(h(y),o[y.id]=w)}function u(y){let _=d();y.__bindingPointIndex=_;let v=n.createBuffer(),C=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function d(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=r[y.id],v=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,A=v.length;w<A;w++){let L=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,M=L.length;E<M;E++){let I=L[E];if(f(I,w,E,C)===!0){let F=I.__offset,te=Array.isArray(I.value)?I.value:[I.value],P=0;for(let H=0;H<te.length;H++){let z=te[H],Q=x(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,F+P,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,P),P+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,_,v,C){let w=y.value,A=_+"_"+v;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{let L=C[A];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[A]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){let _=y.uniforms,v=0,C=16;for(let A=0,L=_.length;A<L;A++){let E=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,I=E.length;M<I;M++){let F=E[M],te=Array.isArray(F.value)?F.value:[F.value];for(let P=0,H=te.length;P<H;P++){let z=te[P],Q=x(z),q=v%C;q!==0&&C-q<Q.boundary&&(v+=C-q),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=Q.storage}}}let w=v%C;return w>0&&(v+=C-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let v=s.indexOf(_.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete o[_.id]}function m(){for(let y in r)n.deleteBuffer(r[y]);s=[],r={},o={}}return{bind:c,update:l,dispose:m}}var ha=class{constructor(e={}){let{canvas:t=eg(),context:i=null,depth:r=!0,stencil:o=!0,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;i!==null?h=i.getContextAttributes().alpha:h=s;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this._useLegacyLights=!1,this.toneMapping=Gi,this.toneMappingExposure=1;let _=this,v=!1,C=0,w=0,A=null,L=-1,E=null,M=new et,I=new et,F=null,te=new Z(0),P=0,H=t.width,z=t.height,Q=1,q=null,j=null,ie=new et(0,0,H,z),se=new et(0,0,H,z),fe=!1,X=new Ar,ne=!1,ue=!1,ve=null,Me=new Ee,Be=new _e,Ne=new T,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function rt(){return A===null?Q:1}let k=i;function Kt(R,N){for(let V=0;V<R.length;V++){let W=R[V],G=t.getContext(W,N);if(G!==null)return G}return null}try{let R={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"160"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",de,!1),k===null){let N=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&N.shift(),k=Kt(N,R),k===null)throw Kt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let we,O,$,pe,K,S,b,B,J,ee,re,xe,le,ge,be,Fe,oe,ut,Je,He,Ae,ye,qe,lt;function Rt(){we=new p_(k),O=new r_(k,we,e),we.init(O),ye=new Z_(k,we,O),$=new j_(k,we,O),pe=new x_(k),K=new B_,S=new K_(k,we,$,K,O,ye,pe),b=new s_(_),B=new f_(_),J=new vg(k,O),qe=new i_(k,we,J,O),ee=new m_(k,J,pe,qe),re=new y_(k,ee,J,pe),Je=new __(k,O,S),Fe=new o_(K),xe=new O_(_,b,B,we,O,qe,Fe),le=new $_(_,K),ge=new k_,be=new W_(we,O),ut=new t_(_,b,B,$,re,h,c),oe=new Y_(_,re,O),lt=new J_(k,pe,O,$),He=new n_(k,we,pe,O),Ae=new g_(k,we,pe,O),pe.programs=xe.programs,_.capabilities=O,_.extensions=we,_.properties=K,_.renderLists=ge,_.shadowMap=oe,_.state=$,_.info=pe}Rt();let Ze=new pl(_,k);this.xr=Ze,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(H,z,!1))},this.getSize=function(R){return R.set(H,z)},this.setSize=function(R,N,V=!0){if(Ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,z=N,t.width=Math.floor(R*Q),t.height=Math.floor(N*Q),V===!0&&(t.style.width=R+"px",t.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(H*Q,z*Q).floor()},this.setDrawingBufferSize=function(R,N,V){H=R,z=N,Q=V,t.width=Math.floor(R*V),t.height=Math.floor(N*V),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(M)},this.getViewport=function(R){return R.copy(ie)},this.setViewport=function(R,N,V,W){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,N,V,W),$.viewport(M.copy(ie).multiplyScalar(Q).floor())},this.getScissor=function(R){return R.copy(se)},this.setScissor=function(R,N,V,W){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,N,V,W),$.scissor(I.copy(se).multiplyScalar(Q).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){$.setScissorTest(fe=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(R=!0,N=!0,V=!0){let W=0;if(R){let G=!1;if(A!==null){let me=A.texture.format;G=me===yc||me===_c||me===xc}if(G){let me=A.texture.type,Te=me===Pi||me===Di||me===No||me===Wi||me===mc||me===gc,Ie=ut.getClearColor(),Oe=ut.getClearAlpha(),Ke=Ie.r,ke=Ie.g,We=Ie.b;Te?(f[0]=Ke,f[1]=ke,f[2]=We,f[3]=Oe,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=Ke,g[1]=ke,g[2]=We,g[3]=Oe,k.clearBufferiv(k.COLOR,0,g))}else W|=k.COLOR_BUFFER_BIT}N&&(W|=k.DEPTH_BUFFER_BIT),V&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ge.dispose(),be.dispose(),K.dispose(),b.dispose(),B.dispose(),re.dispose(),qe.dispose(),lt.dispose(),xe.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",mi),Ze.removeEventListener("sessionend",yt),ve&&(ve.dispose(),ve=null),gi.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=pe.autoReset,N=oe.enabled,V=oe.autoUpdate,W=oe.needsUpdate,G=oe.type;Rt(),pe.autoReset=R,oe.enabled=N,oe.autoUpdate=V,oe.needsUpdate=W,oe.type=G}function de(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let N=R.target;N.removeEventListener("dispose",he),Ue(N)}function Ue(R){Le(R),K.remove(R)}function Le(R){let N=K.get(R).programs;N!==void 0&&(N.forEach(function(V){xe.releaseProgram(V)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,V,W,G,me){N===null&&(N=De);let Te=G.isMesh&&G.matrixWorld.determinant()<0,Ie=$v(R,N,V,W,G);$.setMaterial(W,Te);let Oe=V.index,Ke=1;if(W.wireframe===!0){if(Oe=ee.getWireframeAttribute(V),Oe===void 0)return;Ke=2}let ke=V.drawRange,We=V.attributes.position,Pt=ke.start*Ke,Li=(ke.start+ke.count)*Ke;me!==null&&(Pt=Math.max(Pt,me.start*Ke),Li=Math.min(Li,(me.start+me.count)*Ke)),Oe!==null?(Pt=Math.max(Pt,0),Li=Math.min(Li,Oe.count)):We!=null&&(Pt=Math.max(Pt,0),Li=Math.min(Li,We.count));let $t=Li-Pt;if($t<0||$t===1/0)return;qe.setup(G,W,Ie,V,Oe);let Bn,wt=He;if(Oe!==null&&(Bn=J.get(Oe),wt=Ae,wt.setIndex(Bn)),G.isMesh)W.wireframe===!0?($.setLineWidth(W.wireframeLinewidth*rt()),wt.setMode(k.LINES)):wt.setMode(k.TRIANGLES);else if(G.isLine){let $e=W.linewidth;$e===void 0&&($e=1),$.setLineWidth($e*rt()),G.isLineSegments?wt.setMode(k.LINES):G.isLineLoop?wt.setMode(k.LINE_LOOP):wt.setMode(k.LINE_STRIP)}else G.isPoints?wt.setMode(k.POINTS):G.isSprite&&wt.setMode(k.TRIANGLES);if(G.isBatchedMesh)wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)wt.renderInstances(Pt,$t,G.count);else if(V.isInstancedBufferGeometry){let $e=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,qu=Math.min(V.instanceCount,$e);wt.renderInstances(Pt,$t,qu)}else wt.render(Pt,$t)};function xt(R,N,V){R.transparent===!0&&R.side===Dt&&R.forceSinglePass===!1?(R.side=Mt,R.needsUpdate=!0,ac(R,N,V),R.side=Jt,R.needsUpdate=!0,ac(R,N,V),R.side=Dt):ac(R,N,V)}this.compile=function(R,N,V=null){V===null&&(V=R),p=be.get(V),p.init(),y.push(p),V.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==V&&R.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights(_._useLegacyLights);let W=new Set;return R.traverse(function(G){let me=G.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let Ie=me[Te];xt(Ie,V,G),W.add(Ie)}else xt(me,V,G),W.add(me)}),y.pop(),p=null,W},this.compileAsync=function(R,N,V=null){let W=this.compile(R,N,V);return new Promise(G=>{function me(){if(W.forEach(function(Te){K.get(Te).currentProgram.isReady()&&W.delete(Te)}),W.size===0){G(R);return}setTimeout(me,10)}we.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let _t=null;function Zt(R){_t&&_t(R)}function mi(){gi.stop()}function yt(){gi.start()}let gi=new sl;gi.setAnimationLoop(Zt),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(R){_t=R,Ze.setAnimationLoop(R),R===null?gi.stop():gi.start()},Ze.addEventListener("sessionstart",mi),Ze.addEventListener("sessionend",yt),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera(N),N=Ze.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,N,A),p=be.get(R,y.length),p.init(),y.push(p),Me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Me),ue=this.localClippingEnabled,ne=Fe.init(this.clippingPlanes,ue),x=ge.get(R,m.length),x.init(),m.push(x),bn(R,N,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(q,j),this.info.render.frame++,ne===!0&&Fe.beginShadows();let V=p.state.shadowsArray;if(oe.render(V,R,N),ne===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),ut.render(x,R),p.setupLights(_._useLegacyLights),N.isArrayCamera){let W=N.cameras;for(let G=0,me=W.length;G<me;G++){let Te=W[G];jp(x,R,Te,Te.viewport)}}else jp(x,R,N);A!==null&&(S.updateMultisampleRenderTarget(A),S.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,N),qe.resetDefaultState(),L=-1,E=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function bn(R,N,V,W){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){W&&Ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);let Te=re.update(R),Ie=R.material;Ie.visible&&x.push(R,Te,Ie,V,Ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let Te=re.update(R),Ie=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ne.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ne.copy(Te.boundingSphere.center)),Ne.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray(Ie)){let Oe=Te.groups;for(let Ke=0,ke=Oe.length;Ke<ke;Ke++){let We=Oe[Ke],Pt=Ie[We.materialIndex];Pt&&Pt.visible&&x.push(R,Te,Pt,V,Ne.z,We)}}else Ie.visible&&x.push(R,Te,Ie,V,Ne.z,null)}}let me=R.children;for(let Te=0,Ie=me.length;Te<Ie;Te++)bn(me[Te],N,V,W)}function jp(R,N,V,W){let G=R.opaque,me=R.transmissive,Te=R.transparent;p.setupLightsView(V),ne===!0&&Fe.setGlobalState(_.clippingPlanes,V),me.length>0&&Zv(G,me,N,V),W&&$.viewport(M.copy(W)),G.length>0&&sc(G,N,V),me.length>0&&sc(me,N,V),Te.length>0&&sc(Te,N,V),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Zv(R,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let me=O.isWebGL2;ve===null&&(ve=new Si(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")?zn:Pi,minFilter:Vi,samples:me?4:0})),_.getDrawingBufferSize(Be),me?ve.setSize(Be.x,Be.y):ve.setSize(ko(Be.x),ko(Be.y));let Te=_.getRenderTarget();_.setRenderTarget(ve),_.getClearColor(te),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let Ie=_.toneMapping;_.toneMapping=Gi,sc(R,V,W),S.updateMultisampleRenderTarget(ve),S.updateRenderTargetMipmap(ve);let Oe=!1;for(let Ke=0,ke=N.length;Ke<ke;Ke++){let We=N[Ke],Pt=We.object,Li=We.geometry,$t=We.material,Bn=We.group;if($t.side===Dt&&Pt.layers.test(W.layers)){let wt=$t.side;$t.side=Mt,$t.needsUpdate=!0,Kp(Pt,V,W,Li,$t,Bn),$t.side=wt,$t.needsUpdate=!0,Oe=!0}}Oe===!0&&(S.updateMultisampleRenderTarget(ve),S.updateRenderTargetMipmap(ve)),_.setRenderTarget(Te),_.setClearColor(te,P),_.toneMapping=Ie}function sc(R,N,V){let W=N.isScene===!0?N.overrideMaterial:null;for(let G=0,me=R.length;G<me;G++){let Te=R[G],Ie=Te.object,Oe=Te.geometry,Ke=W===null?Te.material:W,ke=Te.group;Ie.layers.test(V.layers)&&Kp(Ie,N,V,Oe,Ke,ke)}}function Kp(R,N,V,W,G,me){R.onBeforeRender(_,N,V,W,G,me),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,N,V,W,R,me),G.transparent===!0&&G.side===Dt&&G.forceSinglePass===!1?(G.side=Mt,G.needsUpdate=!0,_.renderBufferDirect(V,N,W,G,R,me),G.side=Jt,G.needsUpdate=!0,_.renderBufferDirect(V,N,W,G,R,me),G.side=Dt):_.renderBufferDirect(V,N,W,G,R,me),R.onAfterRender(_,N,V,W,G,me)}function ac(R,N,V){N.isScene!==!0&&(N=De);let W=K.get(R),G=p.state.lights,me=p.state.shadowsArray,Te=G.state.version,Ie=xe.getParameters(R,G.state,me,N,V),Oe=xe.getProgramCacheKey(Ie),Ke=W.programs;W.environment=R.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(R.isMeshStandardMaterial?B:b).get(R.envMap||W.environment),Ke===void 0&&(R.addEventListener("dispose",he),Ke=new Map,W.programs=Ke);let ke=Ke.get(Oe);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===Te)return $p(R,Ie),ke}else Ie.uniforms=xe.getUniforms(R),R.onBuild(V,Ie,_),R.onBeforeCompile(Ie,_),ke=xe.acquireProgram(Ie,Oe),Ke.set(Oe,ke),W.uniforms=Ie.uniforms;let We=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=Fe.uniform),$p(R,Ie),W.needsLights=Qv(R),W.lightsStateVersion=Te,W.needsLights&&(We.ambientLightColor.value=G.state.ambient,We.lightProbe.value=G.state.probe,We.directionalLights.value=G.state.directional,We.directionalLightShadows.value=G.state.directionalShadow,We.spotLights.value=G.state.spot,We.spotLightShadows.value=G.state.spotShadow,We.rectAreaLights.value=G.state.rectArea,We.ltc_1.value=G.state.rectAreaLTC1,We.ltc_2.value=G.state.rectAreaLTC2,We.pointLights.value=G.state.point,We.pointLightShadows.value=G.state.pointShadow,We.hemisphereLights.value=G.state.hemi,We.directionalShadowMap.value=G.state.directionalShadowMap,We.directionalShadowMatrix.value=G.state.directionalShadowMatrix,We.spotShadowMap.value=G.state.spotShadowMap,We.spotLightMatrix.value=G.state.spotLightMatrix,We.spotLightMap.value=G.state.spotLightMap,We.pointShadowMap.value=G.state.pointShadowMap,We.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function Zp(R){if(R.uniformsList===null){let N=R.currentProgram.getUniforms();R.uniformsList=Lr.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function $p(R,N){let V=K.get(R);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function $v(R,N,V,W,G){N.isScene!==!0&&(N=De),S.resetTextureUnits();let me=N.fog,Te=W.isMeshStandardMaterial?N.environment:null,Ie=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ht,Oe=(W.isMeshStandardMaterial?B:b).get(W.envMap||Te),Ke=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ke=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),We=!!V.morphAttributes.position,Pt=!!V.morphAttributes.normal,Li=!!V.morphAttributes.color,$t=Gi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&($t=_.toneMapping);let Bn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,wt=Bn!==void 0?Bn.length:0,$e=K.get(W),qu=p.state.lights;if(ne===!0&&(ue===!0||R!==E)){let zi=R===E&&W.id===L;Fe.setState(W,R,zi)}let Ct=!1;W.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==qu.state.version||$e.outputColorSpace!==Ie||G.isBatchedMesh&&$e.batching===!1||!G.isBatchedMesh&&$e.batching===!0||G.isInstancedMesh&&$e.instancing===!1||!G.isInstancedMesh&&$e.instancing===!0||G.isSkinnedMesh&&$e.skinning===!1||!G.isSkinnedMesh&&$e.skinning===!0||G.isInstancedMesh&&$e.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&$e.instancingColor===!1&&G.instanceColor!==null||$e.envMap!==Oe||W.fog===!0&&$e.fog!==me||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Fe.numPlanes||$e.numIntersection!==Fe.numIntersection)||$e.vertexAlphas!==Ke||$e.vertexTangents!==ke||$e.morphTargets!==We||$e.morphNormals!==Pt||$e.morphColors!==Li||$e.toneMapping!==$t||O.isWebGL2===!0&&$e.morphTargetsCount!==wt)&&(Ct=!0):(Ct=!0,$e.__version=W.version);let Jr=$e.currentProgram;Ct===!0&&(Jr=ac(W,N,G));let Jp=!1,Js=!1,Yu=!1,oi=Jr.getUniforms(),Qr=$e.uniforms;if($.useProgram(Jr.program)&&(Jp=!0,Js=!0,Yu=!0),W.id!==L&&(L=W.id,Js=!0),Jp||E!==R){oi.setValue(k,"projectionMatrix",R.projectionMatrix),oi.setValue(k,"viewMatrix",R.matrixWorldInverse);let zi=oi.map.cameraPosition;zi!==void 0&&zi.setValue(k,Ne.setFromMatrixPosition(R.matrixWorld)),O.logarithmicDepthBuffer&&oi.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&oi.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,Js=!0,Yu=!0)}if(G.isSkinnedMesh){oi.setOptional(k,G,"bindMatrix"),oi.setOptional(k,G,"bindMatrixInverse");let zi=G.skeleton;zi&&(O.floatVertexTextures?(zi.boneTexture===null&&zi.computeBoneTexture(),oi.setValue(k,"boneTexture",zi.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(oi.setOptional(k,G,"batchingTexture"),oi.setValue(k,"batchingTexture",G._matricesTexture,S));let ju=V.morphAttributes;if((ju.position!==void 0||ju.normal!==void 0||ju.color!==void 0&&O.isWebGL2===!0)&&Je.update(G,V,Jr),(Js||$e.receiveShadow!==G.receiveShadow)&&($e.receiveShadow=G.receiveShadow,oi.setValue(k,"receiveShadow",G.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Qr.envMap.value=Oe,Qr.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Js&&(oi.setValue(k,"toneMappingExposure",_.toneMappingExposure),$e.needsLights&&Jv(Qr,Yu),me&&W.fog===!0&&le.refreshFogUniforms(Qr,me),le.refreshMaterialUniforms(Qr,W,Q,z,ve),Lr.upload(k,Zp($e),Qr,S)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Lr.upload(k,Zp($e),Qr,S),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&oi.setValue(k,"center",G.center),oi.setValue(k,"modelViewMatrix",G.modelViewMatrix),oi.setValue(k,"normalMatrix",G.normalMatrix),oi.setValue(k,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let zi=W.uniformsGroups;for(let Ku=0,eM=zi.length;Ku<eM;Ku++)if(O.isWebGL2){let Qp=zi[Ku];lt.update(Qp,Jr),lt.bind(Qp,Jr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Jr}function Jv(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function Qv(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,N,V){K.get(R.texture).__webglTexture=N,K.get(R.depthTexture).__webglTexture=V;let W=K.get(R);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,N){let V=K.get(R);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(R,N=0,V=0){A=R,C=N,w=V;let W=!0,G=null,me=!1,Te=!1;if(R){let Oe=K.get(R);Oe.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(k.FRAMEBUFFER,null),W=!1):Oe.__webglFramebuffer===void 0?S.setupRenderTarget(R):Oe.__hasExternalTextures&&S.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);let Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Te=!0);let ke=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?G=ke[N][V]:G=ke[N],me=!0):O.isWebGL2&&R.samples>0&&S.useMultisampledRTT(R)===!1?G=K.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?G=ke[V]:G=ke,M.copy(R.viewport),I.copy(R.scissor),F=R.scissorTest}else M.copy(ie).multiplyScalar(Q).floor(),I.copy(se).multiplyScalar(Q).floor(),F=fe;if($.bindFramebuffer(k.FRAMEBUFFER,G)&&O.drawBuffers&&W&&$.drawBuffers(R,G),$.viewport(M),$.scissor(I),$.setScissorTest(F),me){let Oe=K.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,Oe.__webglTexture,V)}else if(Te){let Oe=K.get(R.texture),Ke=N||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.__webglTexture,V||0,Ke)}L=-1},this.readRenderTargetPixels=function(R,N,V,W,G,me,Te){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie){$.bindFramebuffer(k.FRAMEBUFFER,Ie);try{let Oe=R.texture,Ke=Oe.format,ke=Oe.type;if(Ke!==kt&&ye.convert(Ke)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let We=ke===zn&&(we.has("EXT_color_buffer_half_float")||O.isWebGL2&&we.has("EXT_color_buffer_float"));if(ke!==Pi&&ye.convert(ke)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===xi&&(O.isWebGL2||we.has("OES_texture_float")||we.has("WEBGL_color_buffer_float")))&&!We){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-W&&V>=0&&V<=R.height-G&&k.readPixels(N,V,W,G,ye.convert(Ke),ye.convert(ke),me)}finally{let Oe=A!==null?K.get(A).__webglFramebuffer:null;$.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(R,N,V=0){let W=Math.pow(2,-V),G=Math.floor(N.image.width*W),me=Math.floor(N.image.height*W);S.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,R.x,R.y,G,me),$.unbindTexture()},this.copyTextureToTexture=function(R,N,V,W=0){let G=N.image.width,me=N.image.height,Te=ye.convert(V.format),Ie=ye.convert(V.type);S.setTexture2D(V,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment),N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,W,R.x,R.y,G,me,Te,Ie,N.image.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,W,R.x,R.y,N.mipmaps[0].width,N.mipmaps[0].height,Te,N.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,W,R.x,R.y,Te,Ie,N.image),W===0&&V.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(R,N,V,W,G=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let me=R.max.x-R.min.x+1,Te=R.max.y-R.min.y+1,Ie=R.max.z-R.min.z+1,Oe=ye.convert(W.format),Ke=ye.convert(W.type),ke;if(W.isData3DTexture)S.setTexture3D(W,0),ke=k.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)S.setTexture2DArray(W,0),ke=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let We=k.getParameter(k.UNPACK_ROW_LENGTH),Pt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Li=k.getParameter(k.UNPACK_SKIP_PIXELS),$t=k.getParameter(k.UNPACK_SKIP_ROWS),Bn=k.getParameter(k.UNPACK_SKIP_IMAGES),wt=V.isCompressedTexture?V.mipmaps[G]:V.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,wt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,R.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,R.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,R.min.z),V.isDataTexture||V.isData3DTexture?k.texSubImage3D(ke,G,N.x,N.y,N.z,me,Te,Ie,Oe,Ke,wt.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(ke,G,N.x,N.y,N.z,me,Te,Ie,Oe,wt.data)):k.texSubImage3D(ke,G,N.x,N.y,N.z,me,Te,Ie,Oe,Ke,wt),k.pixelStorei(k.UNPACK_ROW_LENGTH,We),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Li),k.pixelStorei(k.UNPACK_SKIP_ROWS,$t),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Bn),G===0&&W.generateMipmaps&&k.generateMipmap(ke),$.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?S.setTextureCube(R,0):R.isData3DTexture?S.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?S.setTexture2DArray(R,0):S.setTexture2D(R,0),$.unbindTexture()},this.resetState=function(){C=0,w=0,A=null,$.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Fo?"display-p3":"srgb",t.unpackColorSpace=Ye.workingColorSpace===to?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qe?cn:Rc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===cn?Qe:ht}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}};var fa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Z(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var uo=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};var _i=new T,gs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix4(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_i.fromBufferAttribute(this,t),_i.applyNormalMatrix(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_i.fromBufferAttribute(this,t),_i.transformDirection(e),this.setXYZ(t,_i.x,_i.y,_i.z);return this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),i=at(i,this.array),r=at(r,this.array),o=at(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new Re(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Q_=new T,ey=new et,ty=new et,pT=new T,iy=new Ee,ml=new T,ah=new Et,ny=new Ee,ch=new qi,pa=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ed,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ct),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ml),this.boundingBox.expandByPoint(ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Et),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ml),this.boundingSphere.expandByPoint(ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ah.copy(this.boundingSphere),ah.applyMatrix4(r),e.ray.intersectsSphere(ah)!==!1&&(ny.copy(r).invert(),ch.copy(e.ray).applyMatrix4(ny),!(this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;ey.fromBufferAttribute(r.attributes.skinIndex,e),ty.fromBufferAttribute(r.attributes.skinWeight,e),Q_.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){let s=ty.getComponent(o);if(s!==0){let a=ey.getComponent(o);iy.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(pT.copy(Q_).applyMatrix4(iy),s)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}};var ho=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}};var gl=class extends ft{constructor(e=null,t=1,i=1,r,o,s,a,c,l=bt,u=bt,d,h){super(null,s,a,c,l,u,r,o,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ry=new Ee,mT=new Ee,ma=class n{constructor(e=[],t=[]){this.uuid=Gt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ee;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let o=0,s=e.length;o<s;o++){let a=e[o]?e[o].matrixWorld:mT;ry.multiplyMatrices(a,t[o]),ry.toArray(i,o*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new gl(t,e,e,kt,xi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let o=e.bones[i],s=t[o];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),s=new ho),this.bones.push(s),this.boneInverses.push(new Ee().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,o=t.length;r<o;r++){let s=t[r];e.bones.push(s.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}};var Jn=class extends Re{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var xs=new Ee,oy=new Ee,xl=[],sy=new ct,gT=new Ee,ga=new Ce,xa=new Et,fo=class extends Ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gT)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),sy.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(sy)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Et),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),xa.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),e.ray.intersectsSphere(xa)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,xs),oy.multiplyMatrices(i,xs),ga.matrixWorld=oy,ga.raycast(e,xl);for(let s=0,a=xl.length;s<a;s++){let c=xl[s];c.instanceId=o,c.object=this,t.push(c)}xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var fn=class extends It{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Z(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var ay=new T,cy=new T,ly=new Ee,lh=new qi,_l=new Et,Qn=class extends ze{constructor(e=new Ge,t=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,o=t.count;r<o;r++)ay.fromBufferAttribute(t,r-1),cy.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ay.distanceTo(cy);e.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),_l.radius+=o,e.ray.intersectsSphere(_l)===!1)return;ly.copy(r).invert(),lh.copy(e.ray).applyMatrix4(ly);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new T,u=new T,d=new T,h=new T,f=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,s.start),y=Math.min(g.count,s.start+s.count);for(let _=m,v=y-1;_<v;_+=f){let C=g.getX(_),w=g.getX(_+1);if(l.fromBufferAttribute(p,C),u.fromBufferAttribute(p,w),lh.distanceSqToSegment(l,u,h,d)>c)continue;h.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(h);L<e.near||L>e.far||t.push({distance:L,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,s.start),y=Math.min(p.count,s.start+s.count);for(let _=m,v=y-1;_<v;_+=f){if(l.fromBufferAttribute(p,_),u.fromBufferAttribute(p,_+1),lh.distanceSqToSegment(l,u,h,d)>c)continue;h.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(h);w<e.near||w>e.far||t.push({distance:w,point:d.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};var uy=new T,dy=new T,er=class extends Qn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,o=t.count;r<o;r+=2)uy.fromBufferAttribute(t,r),dy.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+uy.distanceTo(dy);e.setAttribute("lineDistance",new Xe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _a=class extends Qn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var tr=class extends It{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var hy=new Ee,uh=new qi,yl=new Et,El=new T,wn=class extends ze{constructor(e=new Ge,t=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),yl.radius+=o,e.ray.intersectsSphere(yl)===!1)return;hy.copy(r).invert(),uh.copy(e.ray).applyMatrix4(hy);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,s.start),f=Math.min(l.count,s.start+s.count);for(let g=h,x=f;g<x;g++){let p=l.getX(g);El.fromBufferAttribute(d,p),fy(El,p,c,r,e,t,this)}}else{let h=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let g=h,x=f;g<x;g++)El.fromBufferAttribute(d,g),fy(El,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function fy(n,e,t,i,r,o,s){let a=uh.distanceSqToPoint(n);if(a<t){let c=new T;uh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:s})}}var po=class extends ft{constructor(e,t,i,r,o,s,a,c,l){super(e,t,i,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ya=class n extends Ge{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),o=Math.floor(o);let u=[],d=[],h=[],f=[],g=0,x=[],p=i/2,m=0;y(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function y(){let v=new T,C=new T,w=0,A=(t-e)/i;for(let L=0;L<=o;L++){let E=[],M=L/o,I=M*(t-e)+e;for(let F=0;F<=r;F++){let te=F/r,P=te*c+a,H=Math.sin(P),z=Math.cos(P);C.x=I*H,C.y=-M*i+p,C.z=I*z,d.push(C.x,C.y,C.z),v.set(H,A,z).normalize(),h.push(v.x,v.y,v.z),f.push(te,1-M),E.push(g++)}x.push(E)}for(let L=0;L<r;L++)for(let E=0;E<o;E++){let M=x[E][L],I=x[E+1][L],F=x[E+1][L+1],te=x[E][L+1];u.push(M,I,te),u.push(I,F,te),w+=6}l.addGroup(m,w,0),m+=w}function _(v){let C=g,w=new _e,A=new T,L=0,E=v===!0?e:t,M=v===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,p*M,0),h.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let F=0;F<=r;F++){let P=F/r*c+a,H=Math.cos(P),z=Math.sin(P);A.x=E*z,A.y=p*M,A.z=E*H,d.push(A.x,A.y,A.z),h.push(0,M,0),w.x=H*.5+.5,w.y=z*.5*M+.5,f.push(w.x,w.y),g++}for(let F=0;F<r;F++){let te=C+F,P=I+F;v===!0?u.push(P,P+1,te):u.push(P+1,P,te),L+=3}l.addGroup(m,L,v===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vl=class n extends Ge{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let o=[],s=[];a(r),l(i),u(),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(o.slice(),3)),this.setAttribute("uv",new Xe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new T,v=new T,C=new T;for(let w=0;w<t.length;w+=3)f(t[w+0],_),f(t[w+1],v),f(t[w+2],C),c(_,v,C,y)}function c(y,_,v,C){let w=C+1,A=[];for(let L=0;L<=w;L++){A[L]=[];let E=y.clone().lerp(v,L/w),M=_.clone().lerp(v,L/w),I=w-L;for(let F=0;F<=I;F++)F===0&&L===w?A[L][F]=E:A[L][F]=E.clone().lerp(M,F/I)}for(let L=0;L<w;L++)for(let E=0;E<2*(w-L)-1;E++){let M=Math.floor(E/2);E%2===0?(h(A[L][M+1]),h(A[L+1][M]),h(A[L][M])):(h(A[L][M+1]),h(A[L+1][M+1]),h(A[L+1][M]))}}function l(y){let _=new T;for(let v=0;v<o.length;v+=3)_.x=o[v+0],_.y=o[v+1],_.z=o[v+2],_.normalize().multiplyScalar(y),o[v+0]=_.x,o[v+1]=_.y,o[v+2]=_.z}function u(){let y=new T;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];let v=p(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;s.push(v,1-C)}g(),d()}function d(){for(let y=0;y<s.length;y+=6){let _=s[y+0],v=s[y+2],C=s[y+4],w=Math.max(_,v,C),A=Math.min(_,v,C);w>.9&&A<.1&&(_<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),C<.2&&(s[y+4]+=1))}}function h(y){o.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new T,_=new T,v=new T,C=new T,w=new _e,A=new _e,L=new _e;for(let E=0,M=0;E<o.length;E+=9,M+=6){y.set(o[E+0],o[E+1],o[E+2]),_.set(o[E+3],o[E+4],o[E+5]),v.set(o[E+6],o[E+7],o[E+8]),w.set(s[M+0],s[M+1]),A.set(s[M+2],s[M+3]),L.set(s[M+4],s[M+5]),C.copy(y).add(_).add(v).divideScalar(3);let I=p(C);x(w,M+0,y,I),x(A,M+2,_,I),x(L,M+4,v,I)}}function x(y,_,v,C){C<0&&y.x===1&&(s[_]=y.x-1),v.x===0&&v.z===0&&(s[_]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ml=new T,bl=new T,dh=new T,Tl=new Kn,_s=class extends Ge{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),o=Math.cos(gr*t),s=e.getIndex(),a=e.getAttribute("position"),c=s?s.count:a.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let g=0;g<c;g+=3){s?(l[0]=s.getX(g),l[1]=s.getX(g+1),l[2]=s.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:p,c:m}=Tl;if(x.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Tl.getNormal(dh),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=d[y],C=d[_],w=Tl[u[y]],A=Tl[u[_]],L=`${v}_${C}`,E=`${C}_${v}`;E in h&&h[E]?(dh.dot(h[E].normal)<=o&&(f.push(w.x,w.y,w.z),f.push(A.x,A.y,A.z)),h[E]=null):L in h||(h[L]={index0:l[y],index1:l[_],normal:dh.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:p}=h[g];Ml.fromBufferAttribute(a,x),bl.fromBufferAttribute(a,p),f.push(Ml.x,Ml.y,Ml.z),f.push(bl.x,bl.y,bl.z)}this.setAttribute("position",new Xe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Ea=class n extends vl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Sl=class n extends Ge{constructor(e=.5,t=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/r,f=new T,g=new _e;for(let x=0;x<=r;x++){for(let p=0;p<=i;p++){let m=o+p/i*s;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<r;x++){let p=x*(i+1);for(let m=0;m<i;m++){let y=m+p,_=y,v=y+i+1,C=y+i+2,w=y+1;a.push(_,v,w),a.push(v,C,w)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var va=class n extends Ge{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+a,Math.PI),l=0,u=[],d=new T,h=new T,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let y=[],_=m/i,v=0;m===0&&s===0?v=.5/t:m===i&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let w=C/t;d.x=-e*Math.cos(r+w*o)*Math.sin(s+_*a),d.y=e*Math.cos(s+_*a),d.z=e*Math.sin(r+w*o)*Math.sin(s+_*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(w+v,1-_),y.push(l++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let _=u[m][y+1],v=u[m][y],C=u[m+1][y],w=u[m+1][y+1];(m!==0||s>0)&&f.push(_,v,w),(m!==i-1||c<Math.PI)&&f.push(v,C,w)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wl=class n extends Ge{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);let s=[],a=[],c=[],l=[],u=new T,d=new T,h=new T;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let x=g/r*o,p=f/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,p=(r+1)*(f-1)+g-1,m=(r+1)*(f-1)+g,y=(r+1)*f+g;s.push(x,p,y),s.push(p,m,y)}this.setIndex(s),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ii=class extends It{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ni=class extends ii{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ma(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function py(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function my(n){function e(r,o){return n[r]-n[o]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function hh(n,e,t){let i=n.length,r=new n.constructor(i);for(let o=0,s=0;s!==i;++o){let a=t[o]*e;for(let c=0;c!==e;++c)r[s++]=n[a+c]}return r}function fh(n,e,t,i){let r=1,o=n[0];for(;o!==void 0&&o[i]===void 0;)o=n[r++];if(o===void 0)return;let s=o[i];if(s!==void 0)if(Array.isArray(s))do s=o[i],s!==void 0&&(e.push(o.time),t.push.apply(t,s)),o=n[r++];while(o!==void 0);else if(s.toArray!==void 0)do s=o[i],s!==void 0&&(e.push(o.time),s.toArray(t,t.length)),o=n[r++];while(o!==void 0);else do s=o[i],s!==void 0&&(e.push(o.time),t.push(s)),o=n[r++];while(o!==void 0)}var Fi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],o=t[i-1];i:{e:{let s;t:{n:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<o)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=o,o=t[--i-1],e>=o)break e}s=i,i=0;break t}break i}for(;i<s;){let a=i+s>>>1;e<t[a]?s=a:i=a+1}if(r=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=e*r;for(let s=0;s!==r;++s)t[s]=i[o+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}};var Al=class extends Fi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(e,t,i){let r=this.parameterPositions,o=e-2,s=e+1,a=r[o],c=r[s];if(a===void 0)switch(this.getSettings_().endingStart){case Rd:o=e,a=2*t-i;break;case Cd:o=r.length-2,a=t+r[o]-r[o+1];break;default:o=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rd:s=e,c=2*i-t;break;case Cd:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=o*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,y=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-f)*p+(1.5+f)*x+.5*g,v=f*p-f*x;for(let C=0;C!==a;++C)o[C]=m*s[u+C]+y*s[l+C]+_*s[c+C]+v*s[d+C];return o}};var Rl=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)o[h]=s[l+h]*d+s[c+h]*u;return o}};var Cl=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}};var Xt=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kn:t=this.InterpolantFactoryMethodDiscrete;break;case Gn:t=this.InterpolantFactoryMethodLinear;break;case wc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kn;case this.InterpolantFactoryMethodLinear:return Gn;case this.InterpolantFactoryMethodSmooth:return wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,o=0,s=r-1;for(;o!==r&&i[o]<e;)++o;for(;s!==-1&&i[s]>t;)--s;if(++s,o!==0||s!==r){o>=s&&(s=Math.max(s,1),o=s-1);let a=this.getValueSize();this.times=i.slice(o,s),this.values=this.values.slice(o*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==o;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,s),e=!1;break}s=c}if(r!==void 0&&py(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===wc,o=e.length-1,s=1;for(let a=1;a<o;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==s){e[s]=e[a];let d=a*i,h=s*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++s}}if(o>0){e[s]=e[o];for(let a=o*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[a+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xt.prototype.TimeBufferType=Float32Array;Xt.prototype.ValueBufferType=Float32Array;Xt.prototype.DefaultInterpolation=Gn;var ir=class extends Xt{};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=kn;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Xt{};ba.prototype.ValueTypeName="color";var pn=class extends Xt{};pn.prototype.ValueTypeName="number";var Ll=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)ei.slerpFlat(o,0,s,l-a,s,l,c);return o}};var Zi=class extends Xt{InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.DefaultInterpolation=Gn;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Xt{};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=kn;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var mn=class extends Xt{};mn.prototype.ValueTypeName="vector";var Ta=class{constructor(e,t=-1,i,r=zm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Gt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let s=0,a=i.length;s!==a;++s)t.push(_T(i[s]).scale(r));let o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,s=i.length;o!==s;++o)t.push(Xt.toJSON(i[o]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let o=t.length,s=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);let u=my(c);c=hh(c,1,u),l=hh(l,1,u),!r&&c[0]===0&&(c.push(o),l.push(l[0])),s.push(new pn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,s)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(o);if(u&&u.length>1){let d=u[1],h=r[d];h||(r[d]=h=[]),h.push(l)}}let s=[];for(let a in r)s.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return s}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(d,h,f,g,x){if(f.length!==0){let p=[],m=[];fh(f,p,m,g),p.length!==0&&x.push(new d(h,p,m))}},r=[],o=e.name||"default",s=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let p=[],m=[];for(let y=0;y!==h[g].morphTargets.length;++y){let _=h[g];p.push(_.time),m.push(_.morphTarget===x?1:0)}r.push(new pn(".morphTargetInfluence["+x+"]",p,m))}c=f.length*s}else{let f=".bones["+t[d].name+"]";i(mn,f+".position",h,"pos",r),i(Zi,f+".quaternion",h,"rot",r),i(mn,f+".scale",h,"scl",r)}}return r.length===0?null:new this(o,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let o=this.tracks[i];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function xT(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pn;case"vector":case"vector2":case"vector3":case"vector4":return mn;case"color":return ba;case"quaternion":return Zi;case"bool":case"boolean":return ir;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function _T(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xT(n.type);if(n.times===void 0){let t=[],i=[];fh(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var gn={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};var ys=class{constructor(e,t,i){let r=this,o=!1,s=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,o===!1&&r.onStart!==void 0&&r.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,a),s===a&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},ph=new ys;var ui=class{constructor(e){this.manager=e!==void 0?e:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,o){i.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr={},mh=class extends Error{constructor(e,t){super(e),this.response=t}},or=class extends ui{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=gn.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(rr[e]!==void 0){rr[e].push({onLoad:t,onProgress:i,onError:r});return}rr[e]=[],rr[e].push({onLoad:t,onProgress:i,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=rr[e],d=l.body.getReader(),h=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=h?parseInt(h):0,g=f!==0,x=0,p=new ReadableStream({start(m){y();function y(){d.read().then(({done:_,value:v})=>{if(_)m.close();else{x+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,A=u.length;w<A;w++){let L=u[w];L.onProgress&&L.onProgress(C)}m.enqueue(v),y()}})}}});return new Response(p)}else throw new mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{gn.add(e,l);let u=rr[e];delete rr[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=rr[e];if(u===void 0)throw this.manager.itemError(e),l;delete rr[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Pl=class extends ui{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=gn.get(e);if(s!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0),s;let a=xr("img");function c(){u(),gn.add(e,this),t&&t(this),o.manager.itemEnd(e)}function l(d){u(),r&&r(d),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}};var Sa=class extends ui{constructor(e){super(e)}load(e,t,i,r){let o=new ft,s=new Pl(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,r),o}};var An=class extends ze{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var gh=new Ee,xy=new T,_y=new T,Pr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;xy.setFromMatrixPosition(e.matrixWorld),t.position.copy(xy),_y.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_y),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Dl=class extends Pr{constructor(){super(new pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Vn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(i!==t.fov||r!==t.aspect||o!==t.far)&&(t.fov=i,t.aspect=r,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}};var sr=class extends An{constructor(e,t,i=0,r=Math.PI/3,o=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=i,this.angle=r,this.penumbra=o,this.decay=s,this.map=null,this.shadow=new Dl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yy=new Ee,wa=new T,xh=new T,Il=class extends Pr{constructor(){super(new pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),i.position.copy(wa),xh.copy(i.position),xh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(xh),i.updateMatrixWorld(),r.makeTranslation(-wa.x,-wa.y,-wa.z),yy.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yy)}};var $i=class extends An{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var Ul=class extends Pr{constructor(){super(new $n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var xn=class extends An{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Aa=class extends An{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ar=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ra=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=gn.get(e);if(s!==void 0){if(o.manager.itemStart(e),s.then){s.then(l=>{t&&t(l),o.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0),s}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(l){return gn.add(e,l),t&&t(l),o.manager.itemEnd(e),l}).catch(function(l){r&&r(l),gn.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});gn.add(e,c),o.manager.itemStart(e)}};var Ca=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ey(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ey();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ey(){return(typeof performance>"u"?Date:performance).now()}var yh="\\[\\]\\.:\\/",yT=new RegExp("["+yh+"]","g"),Eh="[^"+yh+"]",ET="[^"+yh.replace("\\.","")+"]",vT=/((?:WC+[\/:])*)/.source.replace("WC",Eh),MT=/(WCOD+)?/.source.replace("WCOD",ET),bT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),TT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),ST=new RegExp("^"+vT+MT+bT+TT+"$"),wT=["material","materials","bones","map"],_h=class{constructor(e,t,i){let r=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yT,"")}static parseTrackName(e){let t=ST.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);wT.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let s=0;s<o.length;s++){let a=o[s];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=_h;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var La=class{constructor(e,t,i=0,r=1/0){this.ray=new qi(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return vh(e,this,i,t),i.sort(vy),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)vh(e[r],this,i,t);return i.sort(vy),i}};function vy(n,e){return n.distance-e.distance}function vh(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let r=n.children;for(let o=0,s=r.length;o<s;o++)vh(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function by(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),o={},s={},a=n[0].morphTargetsRelative,c=new Ge,l=0;for(let u=0;u<n.length;++u){let d=n[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(let u in o){let d=My(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in s){let d=s[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<s[u].length;++x)f.push(s[u][x][h]);let g=My(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function My(n){let e,t,i,r=-1,o=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.array.length}let s=new e(o),a=0;for(let l=0;l<n.length;++l)s.set(n[l].array,a),a+=n[l].array.length;let c=new Re(s,t,i);return r!==void 0&&(c.gpuType=r),c}function bh(n,e){if(e===km)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===oa||e===Ac){let t=n.getIndex();if(t===null){let s=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)s.push(c);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===oa)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let o=n.clone();return o.setIndex(r),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var vs=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Vh(t)})}load(e,t,i,r){let o=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=ar.extractUrlBase(e);s=ar.resolveURL(l,this.path)}else s=ar.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),o.manager.itemError(e),o.manager.itemEnd(e)},c=new or(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{o.parse(l,s,function(u){t(u),o.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let o,s={},a={},c=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ry){try{s[tt.KHR_BINARY_GLTF]=new Wh(e)}catch(d){r&&r(d);return}o=JSON.parse(s[tt.KHR_BINARY_GLTF].content)}else o=JSON.parse(c.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $h(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,s[d.name]=!0}if(o.extensionsUsed)for(let u=0;u<o.extensionsUsed.length;++u){let d=o.extensionsUsed[u],h=o.extensionsRequired||[];switch(d){case tt.KHR_MATERIALS_UNLIT:s[d]=new Rh;break;case tt.KHR_DRACO_MESH_COMPRESSION:s[d]=new Xh(o,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:s[d]=new qh;break;case tt.KHR_MESH_QUANTIZATION:s[d]=new Yh;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(s),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,o){i.parse(e,t,r,o)})}};function AT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ah=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let o=t.json,c=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e],l,u=new Z(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],ht);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new xn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $i(u),l.distance=d;break;case"spot":l=new sr(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ir(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,o=i.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Rh=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,i){let r=[];e.color=new Z(1,1,1),e.opacity=1;let o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){let s=o.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],ht),e.opacity=s[3]}o.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",o.baseColorTexture,Qe))}return Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];if(s.clearcoatFactor!==void 0&&(t.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(o.push(i.assignTexture(t,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let a=s.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(a,a)}return Promise.all(o)}},Ph=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.iridescenceFactor!==void 0&&(t.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(t.iridescenceIOR=s.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&o.push(i.assignTexture(t,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(o)}},Dh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[];t.sheenColor=new Z(0,0,0),t.sheenRoughness=0,t.sheen=1;let s=r.extensions[this.name];if(s.sheenColorFactor!==void 0){let a=s.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ht)}return s.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&o.push(i.assignTexture(t,"sheenColorMap",s.sheenColorTexture,Qe)),s.sheenRoughnessTexture!==void 0&&o.push(i.assignTexture(t,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(o)}},Ih=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.transmissionFactor!==void 0&&(t.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&o.push(i.assignTexture(t,"transmissionMap",s.transmissionTexture)),Promise.all(o)}},Uh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];t.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&o.push(i.assignTexture(t,"thicknessMap",s.thicknessTexture)),t.attenuationDistance=s.attenuationDistance||1/0;let a=s.attenuationColor||[1,1,1];return t.attenuationColor=new Z().setRGB(a[0],a[1],a[2],ht),Promise.all(o)}},Nh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=r.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];t.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&o.push(i.assignTexture(t,"specularIntensityMap",s.specularTexture));let a=s.specularColorFactor||[1,1,1];return t.specularColor=new Z().setRGB(a[0],a[1],a[2],ht),s.specularColorTexture!==void 0&&o.push(i.assignTexture(t,"specularColorMap",s.specularColorTexture,Qe)),Promise.all(o)}},Oh=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return t.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&o.push(i.assignTexture(t,"bumpMap",s.bumpTexture)),Promise.all(o)}},Bh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Ni}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let o=[],s=r.extensions[this.name];return s.anisotropyStrength!==void 0&&(t.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(t.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&o.push(i.assignTexture(t,"anisotropyMap",s.anisotropyTexture)),Promise.all(o)}},Hh=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let o=r.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,s)}},zh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,o=r.textures[e];if(!o.extensions||!o.extensions[t])return null;let s=o.extensions[t],a=r.images[s.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,s.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,o=r.textures[e];if(!o.extensions||!o.extensions[t])return null;let s=o.extensions[t],a=r.images[s.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,s.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gh=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],o=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,d=r.byteStride,h=new Uint8Array(a,c,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(u,d,h,r.mode,r.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(u*d);return s.decodeGltfBuffer(new Uint8Array(f),u,d,h,r.mode,r.filter),f})})}else return null}},Vh=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==Ji.TRIANGLES&&l.mode!==Ji.TRIANGLE_STRIP&&l.mode!==Ji.TRIANGLE_FAN&&l.mode!==void 0)return null;let s=i.extensions[this.name].attributes,a=[],c={};for(let l in s)a.push(this.parser.getDependency("accessor",s[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let x=new Ee,p=new T,m=new ei,y=new T(1,1,1),_=new fo(g.geometry,g.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),_.setMatrixAt(v,x.compose(p,m,y));for(let v in c)if(v==="_COLOR_0"){let C=c[v];_.instanceColor=new Jn(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,c[v]);ze.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ry="glTF",Pa=12,Ty={JSON:1313821514,BIN:5130562},Wh=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ry)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Pa,o=new DataView(e,Pa),s=0;for(;s<r;){let a=o.getUint32(s,!0);s+=4;let c=o.getUint32(s,!0);if(s+=4,c===Ty.JSON){let l=new Uint8Array(e,Pa+s,a);this.content=i.decode(l)}else if(c===Ty.BIN){let l=Pa+s;this.body=e.slice(l,l+a)}s+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,o=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,a={},c={},l={};for(let u in s){let d=Kh[u]||u.toLowerCase();a[d]=s[u]}for(let u in e.attributes){let d=Kh[u]||u.toLowerCase();if(s[u]!==void 0){let h=i.accessors[e.attributes[u]],f=Es[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",o).then(function(u){return new Promise(function(d,h){r.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}d(f)},a,l,ht,h)})})}},qh=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yh=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Nl=class extends Fi{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=e*r*3+r;for(let s=0;s!==r;s++)t[s]=i[o+s];return t}interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,d=(i-t)/u,h=d*d,f=h*d,g=e*l,x=g-l,p=-2*f+3*h,m=f-h,y=1-p,_=m-h+d;for(let v=0;v!==a;v++){let C=s[x+v+a],w=s[x+v+c]*u,A=s[g+v+a],L=s[g+v]*u;o[v]=y*C+_*w+p*A+m*L}return o}},RT=new ei,jh=class extends Nl{interpolate_(e,t,i,r){let o=super.interpolate_(e,t,i,r);return RT.fromArray(o).normalize().toArray(o),o}},Ji={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sy={9728:bt,9729:Bt,9984:ra,9985:fc,9986:Uo,9987:Vi},wy={33071:zt,33648:eo,10497:sn},Th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},CT={CUBICSPLINE:void 0,LINEAR:Gn,STEP:kn},Sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function LT(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ii({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jt})),n.DefaultMaterial}function mo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ir(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function PT(n,e,t){let i=!1,r=!1,o=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(o=!0),i&&r&&o)break}if(!i&&!r&&!o)return Promise.resolve(n);let s=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(i){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;s.push(h)}if(r){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(o){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=d),o&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function DT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function IT(n){let e,t=n.extensions&&n.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wh(t.attributes):e=n.indices+":"+wh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+wh(n.targets[i]);return e}function wh(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Zh(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var NT=new Ee,$h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new AT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=!1,o=-1;typeof navigator<"u"&&(i=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,o=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||i||r&&o<98?this.textureLoader=new Sa(this.options.manager):this.textureLoader=new Ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){let a={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return mo(o,a,r),Ir(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,o=t.length;r<o;r++){let s=t[r].joints;for(let a=0,c=s.length;a<c;a++)e[s[a]].isBone=!0}for(let r=0,o=e.length;r<o;r++){let s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),o=(s,a)=>{let c=this.associations.get(s);c!=null&&this.associations.set(a,c);for(let[l,u]of s.children.entries())o(u,a.children[l])};return o(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let o=e(t[r]);o&&i.push(o)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":r=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(o,s){return i.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(o,s){i.load(ar.resolveURL(t.uri,r.path),o,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,o=t.byteOffset||0;return i.slice(o,o+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let s=Th[r.type],a=Es[r.componentType],c=r.normalized===!0,l=new a(r.count*s);return Promise.resolve(new Re(l,s,c))}let o=[];return r.bufferView!==void 0?o.push(this.getDependency("bufferView",r.bufferView)):o.push(null),r.sparse!==void 0&&(o.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(o).then(function(s){let a=s[0],c=Th[r.type],l=Es[r.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,p;if(f&&f!==d){let m=Math.floor(h/f),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(y);_||(x=new l(a,m*f,r.count*f/u),_=new ms(x,f/u),t.cache.add(y,_)),p=new gs(_,c,h%f/u,g)}else a===null?x=new l(r.count*c):x=new l(a,h,r.count*c),p=new Re(x,c,g);if(r.sparse!==void 0){let m=Th.SCALAR,y=Es[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,C=new y(s[1],_,r.sparse.count*m),w=new l(s[2],v,r.sparse.count*c);a!==null&&(p=new Re(p.array.slice(),p.itemSize,p.normalized));for(let A=0,L=C.length;A<L;A++){let E=C[A];if(p.setX(E,w[A*c]),c>=2&&p.setY(E,w[A*c+1]),c>=3&&p.setZ(E,w[A*c+2]),c>=4&&p.setW(E,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,i=this.options,o=t.textures[e].source,s=t.images[o],a=this.textureLoader;if(s.uri){let c=i.manager.getHandler(s.uri);c!==null&&(a=c)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,i){let r=this,o=this.json,s=o.textures[e],a=o.images[t],c=(a.uri||a.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=s.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(o.samplers||{})[s.sampler]||{};return u.magFilter=Sy[h.magFilter]||Bt,u.minFilter=Sy[h.minFilter]||Vi,u.wrapS=wy[h.wrapS]||sn,u.wrapT=wy[h.wrapT]||sn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let s=r.images[e],a=self.URL||self.webkitURL,c=s.uri||"",l=!1;if(s.bufferView!==void 0)c=i.getDependency("bufferView",s.bufferView).then(function(d){l=!0;let h=new Blob([d],{type:s.mimeType});return c=a.createObjectURL(h),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let p=new ft(x);p.needsUpdate=!0,h(p)}),t.load(ar.resolveURL(d,o.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),d.userData.mimeType=s.mimeType||UT(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){let o=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),o.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=o.associations.get(s);s=o.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(s,a),o.associations.set(s,c)}}return r!==void 0&&(s.colorSpace=r),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new tr,It.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new fn,It.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||o||s){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),s&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),o&&(c.vertexColors=!0),s&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ii}loadMaterial(e){let t=this,i=this.json,r=this.extensions,o=i.materials[e],s,a={},c=o.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){let d=r[tt.KHR_MATERIALS_UNLIT];s=d.getMaterialType(),l.push(d.extendParams(a,o,t))}else{let d=o.pbrMetallicRoughness||{};if(a.color=new Z(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],ht),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Qe)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),s=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=Dt);let u=o.alphaMode||Sh.OPAQUE;if(u===Sh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Sh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&s!==Ut&&(l.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new _e(1,1),o.normalTexture.scale!==void 0)){let d=o.normalTexture.scale;a.normalScale.set(d,d)}if(o.occlusionTexture!==void 0&&s!==Ut&&(l.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&s!==Ut){let d=o.emissiveFactor;a.emissive=new Z().setRGB(d[0],d[1],d[2],ht)}return o.emissiveTexture!==void 0&&s!==Ut&&l.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,Qe)),Promise.all(l).then(function(){let d=new s(a);return o.name&&(d.name=o.name),Ir(d,o),t.associations.set(d,{materials:e}),o.extensions&&mo(r,d,o),d})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function o(a){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ay(c,a,t)})}let s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=IT(l),d=r[u];if(d)s.push(d.promise);else{let h;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?h=o(l):h=Ay(new Ge,l,t),r[u]={primitive:l,promise:h},s.push(h)}}return Promise.all(s)}loadMesh(e){let t=this,i=this.json,r=this.extensions,o=i.meshes[e],s=o.primitives,a=[];for(let c=0,l=s.length;c<l;c++){let u=s[c].material===void 0?LT(this.cache):this.getDependency("material",s[c].material);a.push(u)}return a.push(t.loadGeometries(s)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],p=s[f],m,y=l[f];if(p.mode===Ji.TRIANGLES||p.mode===Ji.TRIANGLE_STRIP||p.mode===Ji.TRIANGLE_FAN||p.mode===void 0)m=o.isSkinnedMesh===!0?new pa(x,y):new Ce(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Ji.TRIANGLE_STRIP?m.geometry=bh(m.geometry,Ac):p.mode===Ji.TRIANGLE_FAN&&(m.geometry=bh(m.geometry,oa));else if(p.mode===Ji.LINES)m=new er(x,y);else if(p.mode===Ji.LINE_STRIP)m=new Qn(x,y);else if(p.mode===Ji.LINE_LOOP)m=new _a(x,y);else if(p.mode===Ji.POINTS)m=new wn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&DT(m,o),m.name=t.createUniqueName(o.name||"mesh_"+e),Ir(m,o),p.extensions&&mo(r,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return o.extensions&&mo(r,d[0],o),d[0];let h=new vt;o.extensions&&mo(r,h,o),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new pt(U.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new $n(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ir(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,o=t.joints.length;r<o;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let o=r.pop(),s=r,a=[],c=[];for(let l=0,u=s.length;l<u;l++){let d=s[l];if(d){a.push(d);let h=new Ee;o!==null&&h.fromArray(o.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ma(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],o=r.name?r.name:"animation_"+e,s=[],a=[],c=[],l=[],u=[];for(let d=0,h=r.channels.length;d<h;d++){let f=r.channels[d],g=r.samplers[f.sampler],x=f.target,p=x.node,m=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(s.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(x))}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],x=d[3],p=d[4],m=[];for(let y=0,_=h.length;y<_;y++){let v=h[y],C=f[y],w=g[y],A=x[y],L=p[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=i._createAnimationTracks(v,C,w,A,L);if(E)for(let M=0;M<E.length;M++)m.push(E[M])}return new Ta(o,void 0,m)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(o){let s=i._getNodeRef(i.meshCache,r.mesh,o);return r.weights!==void 0&&s.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),s})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],o=i._loadNodeShallow(e),s=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)s.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([o,Promise.all(s),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,NT)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let o=t.nodes[e],s=o.name?r.createUniqueName(o.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),o.camera!==void 0&&a.push(r.getDependency("camera",o.camera).then(function(l){return r._getNodeRef(r.cameraCache,o.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(o.isBone===!0?u=new ho:l.length>1?u=new vt:l.length===1?u=l[0]:u=new ze,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(o.name&&(u.userData.name=o.name,u.name=s),Ir(u,o),o.extensions&&mo(i,u,o),o.matrix!==void 0){let d=new Ee;d.fromArray(o.matrix),u.applyMatrix4(d)}else o.translation!==void 0&&u.position.fromArray(o.translation),o.rotation!==void 0&&u.quaternion.fromArray(o.rotation),o.scale!==void 0&&u.scale.fromArray(o.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,o=new vt;i.name&&(o.name=r.createUniqueName(i.name)),Ir(o,i),i.extensions&&mo(t,o,i);let s=i.nodes||[],a=[];for(let c=0,l=s.length;c<l;c++)a.push(r.getDependency("node",s[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)o.add(c[u]);let l=u=>{let d=new Map;for(let[h,f]of r.associations)(h instanceof It||h instanceof ft)&&d.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&d.set(h,f)}),d};return r.associations=l(o),o})}_createAnimationTracks(e,t,i,r,o){let s=[],a=e.name?e.name:e.uuid,c=[];Dr[o.path]===Dr.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(Dr[o.path]){case Dr.weights:l=pn;break;case Dr.rotation:l=Zi;break;case Dr.position:case Dr.scale:l=mn;break;default:i.itemSize===1?l=pn:l=mn;break}let u=r.interpolation!==void 0?CT[r.interpolation]:Gn,d=this._getArrayFromAccessor(i);for(let h=0,f=c.length;h<f;h++){let g=new l(c[h]+"."+Dr[o.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),s.push(g)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Zh(t.constructor),r=new Float32Array(t.length);for(let o=0,s=t.length;o<s;o++)r[o]=t[o]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Zi?jh:Nl;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function FT(n,e,t){let i=e.attributes,r=new ct;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new T(c[0],c[1],c[2]),new T(l[0],l[1],l[2])),a.normalized){let u=Zh(Es[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let o=e.targets;if(o!==void 0){let a=new T,c=new T;for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=Zh(Es[h.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let s=new Et;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=s}function Ay(n,e,t){let i=e.attributes,r=[];function o(s,a){return t.getDependency("accessor",s).then(function(c){n.setAttribute(a,c)})}for(let s in i){let a=Kh[s]||s.toLowerCase();a in n.attributes||r.push(o(i[s],a))}if(e.indices!==void 0&&!n.index){let s=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(s)}return Ye.workingColorSpace!==ht&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),Ir(n,e),FT(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?PT(n,e.targets,t):n})}var Jh=new WeakMap,Ms=class extends ui{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,i,r){let o=new or(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,s=>{this.parse(s,t,r)},i,r)}parse(e,t,i=()=>{}){this.decodeDracoFile(e,t,null,null,Qe).catch(i)}decodeDracoFile(e,t,i,r,o=ht,s=()=>{}){let a={attributeIDs:i||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!i,vertexColorSpace:o};return this.decodeGeometry(e,a).then(t).catch(s)}decodeGeometry(e,t){let i=JSON.stringify(t);if(Jh.has(e)){let c=Jh.get(e);if(c.key===i)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,o=this.workerNextTaskID++,s=e.byteLength,a=this._getWorker(o,s).then(c=>(r=c,new Promise((l,u)=>{r._callbacks[o]={resolve:l,reject:u},r.postMessage({type:"decode",id:o,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{r&&o&&this._releaseTask(r,o)}),Jh.set(e,{key:i,promise:a}),a}_createGeometry(e){let t=new Ge;e.index&&t.setIndex(new Re(e.index.array,1));for(let i=0;i<e.attributes.length;i++){let r=e.attributes[i],o=r.name,s=r.array,a=r.itemSize,c=new Re(s,a);o==="color"&&(this._assignVertexColorSpace(c,r.vertexColorSpace),c.normalized=!(s instanceof Float32Array)),t.setAttribute(o,c)}return t}_assignVertexColorSpace(e,t){if(t!==Qe)return;let i=new Z;for(let r=0,o=e.count;r<o;r++)i.fromBufferAttribute(e,r).convertSRGBToLinear(),e.setXYZ(r,i.r,i.g,i.b)}_loadLibrary(e,t){let i=new or(this.manager);return i.setPath(this.decoderPath),i.setResponseType(t),i.setWithCredentials(this.withCredentials),new Promise((r,o)=>{i.load(e,r,void 0,o)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let o=OT.toString(),s=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([s]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(o){let s=o.data;switch(s.type){case"decode":r._callbacks[s.id].resolve(s);break;case"error":r._callbacks[s.id].reject(s);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+s.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,o){return r._taskLoad>o._taskLoad?-1:1});let i=this.workerPool[this.workerPool.length-1];return i._taskCosts[e]=t,i._taskLoad+=t,i})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function OT(){let n,e;onmessage=function(s){let a=s.data;switch(a.type){case"init":n=a.decoderConfig,e=new Promise(function(u){n.onModuleLoaded=function(d){u({draco:d})},DracoDecoderModule(n)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(u=>{let d=u.draco,h=new d.Decoder;try{let f=t(d,h,new Int8Array(c),l),g=f.attributes.map(x=>x.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{d.destroy(h)}});break}};function t(s,a,c,l){let u=l.attributeIDs,d=l.attributeTypes,h,f,g=a.GetEncodedGeometryType(c);if(g===s.TRIANGULAR_MESH)h=new s.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,h);else if(g===s.POINT_CLOUD)h=new s.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let p in u){let m=self[d[p]],y,_;if(l.useUniqueIDs)_=u[p],y=a.GetAttributeByUniqueId(h,_);else{if(_=a.GetAttributeId(h,s[u[p]]),_===-1)continue;y=a.GetAttribute(h,_)}let v=r(s,a,h,p,m,y);p==="color"&&(v.vertexColorSpace=l.vertexColorSpace),x.attributes.push(v)}return g===s.TRIANGULAR_MESH&&(x.index=i(s,a,h)),s.destroy(h),x}function i(s,a,c){let u=c.num_faces()*3,d=u*4,h=s._malloc(d);a.GetTrianglesUInt32Array(c,d,h);let f=new Uint32Array(s.HEAPF32.buffer,h,u).slice();return s._free(h),{array:f,itemSize:1}}function r(s,a,c,l,u,d){let h=d.num_components(),g=c.num_points()*h,x=g*u.BYTES_PER_ELEMENT,p=o(s,u),m=s._malloc(x);a.GetAttributeDataArrayForAllPoints(c,d,p,x,m);let y=new u(s.HEAPF32.buffer,m,g).slice();return s._free(m),{name:l,array:y,itemSize:h}}function o(s,a){switch(a){case Float32Array:return s.DT_FLOAT32;case Int8Array:return s.DT_INT8;case Int16Array:return s.DT_INT16;case Int32Array:return s.DT_INT32;case Uint8Array:return s.DT_UINT8;case Uint16Array:return s.DT_UINT16;case Uint32Array:return s.DT_UINT32}}}var Fl=class extends uo{constructor(e=null){super();let t=new ji;t.deleteAttribute("uv");let i=new ii({side:Mt}),r=new ii,o=5;e!==null&&e._useLegacyLights===!1&&(o=900);let s=new $i(16777215,o,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new Ce(t,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Ce(t,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Ce(t,r);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let u=new Ce(t,r);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let d=new Ce(t,r);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let h=new Ce(t,r);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Ce(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Ce(t,bs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Ce(t,bs(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new Ce(t,bs(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Ce(t,bs(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let y=new Ce(t,bs(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new Ce(t,bs(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function bs(n){let e=new Ut;return e.color.setScalar(n),e}var Ur=(n,e)=>{let t=parseFloat(new URLSearchParams(location.search).get(n));return Number.isFinite(t)?t:e},Rn={safeTopRatio:Ur("coinTop",.13),gapRatio:Ur("coinGap",.045),fillRatio:Ur("coinFill",.78),bandAnchor:Ur("coinAnchor",.47),coinWidthRatio:Ur("coinWide",.32),maxSizeRatio:Ur("coinSize",.335),minSizeRatio:Ur("coinMin",.165),centerYRatio:Ur("coinY",.31)},Ol=-2,Bl=Ol-4.3,Y={camera:{fov:38,x:0,y:.6,z:5.8},lights:{ambient:{color:16774367,intensity:.25},key:{color:16771248,intensity:2.2,x:3.5,y:4.5,z:4.5},fill:{color:11059432,intensity:.5,x:-4,y:1.5,z:3},rim:{color:16766826,intensity:1.5,x:-2.5,y:3.5,z:-4},front:{color:16773576,intensity:1,x:0,y:.8,z:5.5}},exposure:1.08,coin:{scale:2.15,swaySpeedY:.45,tiltBase:-.05,tiltOscillation:.025,tiltSpeed:.5,floatAmount:.04,floatSpeed:.7,baseY:1.05,color:"#ffd76a",metalness:1,roughness:.22,envMapIntensity:1.05,emissive:"#3d2508",emissiveIntensity:.05},door:{widthVsCoin:2.75,groundY:.15,baseX:0,baseZ:0,heroBaseZ:-.85,doorDepthSquash:.55,maxDepthWorld:3,shadowWidthMul:1.3,shadowDepthMul:2.2,color:"#ffd76a",metalness:1,roughness:.22,envMapIntensity:1.3,emissive:"#3d2508",emissiveIntensity:.05,leaf:{hero:{metalness:.12,roughness:.92,envMapIntensity:.12},meet:{metalness:.88,roughness:.5,envMapIntensity:.54},cross:{metalness:.95,roughness:.38,envMapIntensity:.72},meetOrn:{metalness:.95,roughness:.28,envMapIntensity:.88},crossOrn:{metalness:1,roughness:.23,envMapIntensity:1.05},meetDark:{metalness:.55,roughness:.72,envMapIntensity:.18},crossDark:{metalness:.65,roughness:.64,envMapIntensity:.24}},frameAnim:{hero:{metalness:.06,roughness:.9,envMapIntensity:.24,bumpScale:.045},meet:{metalness:.04,roughness:.88,envMapIntensity:.22,bumpScale:.03}},spots:{key:{color:16769973,intensity:120,angle:.45,penumbra:.5,decay:1.2,distance:0,x:1.2,y:5.5,z:2.5,tx:0,ty:.2,tz:0},rim:{color:9484799,intensity:45,angle:.6,penumbra:.7,decay:1.2,distance:0,x:-4.5,y:4,z:-4.5,tx:0,ty:-.2,tz:0},under:{color:16759424,intensity:12,angle:.9,penumbra:.8,decay:1.6,distance:0,x:0,y:-2,z:2.2,tx:0,ty:-.3,tz:0}},fog:725021,fogDensity:.08,transition:"doorway",roomCamZ:Ol,roomCamY:.62,roomLook:{x:0,y:.55,z:Ol-1.5},roomLight:{color:16760435,intensity:11,x:0,y:.9,z:Ol+.05},veilFog:.06,exitFog:.16,exitFogSink:.14,fovKick:4,roomSwarm:{x:0,y:.55,leadOut:1.2,transitLead:2.8,lead:2,scale:.35},funnel:{z:-.89,cx:0,cy:1.3,halfW:.42,halfH:.85,depth:1.5,squeeze:.78,zSqueeze:.68},aimDoorT:[0,.45],aimRoomT:[.55,.95],leafFadeT:[.84,.94]},doorText:{bottomOffset:"9vh",horizontalOffset:"0px",maxWidth:"min(47rem, 90vw)",titleSize:"var(--fs-kicker)",textSize:"var(--fs-display)",gap:"1.4rem"},interaction:{hoverRadius:.075,hoverDelayMs:90,touchRadiusMul:2.2},room:{figure:{x:0,z:Bl},orbit:{count:12,trail:58,trailStep:.085,headSize:.15,tailSize:.08,minRadius:.46,maxRadius:.95,minY:.44,maxY:1.12,tilt:34,speed:.24,precession:.028,opacity:.82,neutralDim:.78},swarm:{ambientFloor:.62,stageFloor:.62,stageFalloff:.38,figureFloor:.6,chroma:1.16,nearFade:[.35,1.2]},accentIntensity:26,fillIntensity:10}};Y.door.widthVsCoin=4.2,Y.door.fogDensity=.026,Y.door.doorDepthSquash=.72,Y.door.maxDepthWorld=4.8,Y.camera.fov=32,Y.camera.y=1.55,Y.camera.z=7.7,Y.door.approachCamY=.62,Y.door.approachCamZ=5.6,Y.exposure=.94,Y.door.spots.key={color:16769973,intensity:15,angle:.72,penumbra:.62,decay:1.35,distance:0,x:-3.8,y:3.5,z:4.4,tx:0,ty:.2,tz:0},Y.door.spots.rim={color:10465995,intensity:6.5,angle:.8,penumbra:.75,decay:1.35,distance:0,x:3.5,y:1.6,z:2,tx:0,ty:.1,tz:-.35},Y.door.spots.under={color:16761455,intensity:4.4,angle:.7,penumbra:.85,decay:1.6,distance:0,x:0,y:.5,z:2.9,tx:0,ty:.25,tz:0};var Cy=[{id:"soporte",label:"Pedestal",subtitle:"Base de la pieza central",glb:"figures/soporte_v2.glb",available:!0,x:0,y:0,z:Bl,scale:.7,stretchY:1.6,color:10135229,finish:{byMaterial:{PiedraOscura:{metalness:.05,roughness:.7,color:4344931},Oro:{metalness:.9,roughness:.24,color:16766826}}}},{id:"balanza",label:"Balanza",subtitle:"Equilibrio hawkish / dovish",glb:"figures/balanza_v2.glb",available:!0,x:0,y:0,z:Bl,standsOn:"soporte",centerOn:"base",scale:1,color:16766826,finish:{byMaterial:{Piedra:{metalness:0,roughness:.82,color:13089188},Oro:{metalness:.9,roughness:.24,color:16766826}}}},{id:"inflacion",label:"Vela de precios",subtitle:"Presi\xF3n inflacionaria",glb:"figures/inflacion.glb",available:!1,x:-4.8,y:0,z:-3.2,scale:1,color:16747100},{id:"brote",label:"Brote",subtitle:"Crecimiento y holgura",glb:"figures/brote.glb",available:!1,x:4.8,y:0,z:-3.2,scale:1,color:9090296},{id:"acta",label:"Acta",subtitle:"Fuente trazable",glb:"figures/acta.glb",available:!1,x:0,y:0,z:-6.4,scale:.9,color:13620964},{id:"corpus",label:"Corpus",subtitle:"132 reuniones de referencia",glb:"figures/corpus.glb",available:!1,x:-4.6,y:0,z:-5.6,scale:.8,color:13620964},{id:"campana",label:"Campana",subtitle:"Inicio y cierre de sesi\xF3n",glb:"figures/campana.glb",available:!1,x:4.6,y:0,z:-5.6,scale:.8,color:16766826}];function Ly(n,{onReady:e=null,debug:t=!1,dracoLoader:i=null}={}){let r=new Map,o=new vt;o.name="dioramas",n.add(o);let s=i||(()=>{let p=new Ms;return p.setDecoderPath("js/vendor/draco/"),p})(),a=new vs;a.setDRACOLoader(s);let c=new ii({color:9081766,metalness:.55,roughness:.35,transparent:!0,opacity:.6}),l=new Ut({color:16766826,wireframe:!0,transparent:!0,opacity:.22}),u=new Ut({color:16766826,transparent:!0,opacity:.08,side:Dt});function d(p,m=.06){p.updateMatrixWorld(!0);let y=new ct().setFromObject(p),_=y.min.y+(y.max.y-y.min.y)*m,v=[],C=[],w=new T;if(p.traverse(L=>{let E=L.isMesh?L.geometry?.attributes?.position:null;if(E)for(let M=0;M<E.count;M++)w.fromBufferAttribute(E,M).applyMatrix4(L.matrixWorld),w.y<=_&&(v.push(w.x),C.push(w.z))}),v.length<8)return null;let A=L=>{L.sort((I,F)=>I-F);let E=L[Math.floor(L.length*.05)],M=L[Math.min(L.length-1,Math.floor(L.length*.95))];return(E+M)/2};return{x:A(v),z:A(C)}}function h(p){let m=new Ce(new Ea(.2,0),c);m.material=c.clone(),m.userData={...p,pending:!0};let y=new Ce(new Ea(.27,1),l),_=new Ce(new Sl(.31,.38,32),u.clone());return _.rotation.x=-Math.PI/2,m.add(y),m.add(_),m}function f(){return document.getElementById("figureCabinet")}Cy.forEach(p=>{if(!t&&!p.available)return;let m=new vt;m.name=`figure--${p.id}`,m.position.set(p.x,p.y,p.z),m.visible=!0,o.add(m);let y={def:p,root:m,model:null,status:"searching"};r.set(p.id,y);let _=C=>{let w=C.scene;w.updateMatrixWorld(!0);let A=new ct().setFromObject(w),L=A.getSize(new T),E=Math.max(L.x,L.y,L.z)||1,M=p.scale/E;w.scale.setScalar(M),p.stretchY&&(w.scale.y*=p.stretchY),A.setFromObject(w);let I=A.getCenter(new T),F=I.x,te=I.z;if(p.centerOn==="base"){let P=d(w,p.footprintSlab??.06);P&&(F=P.x,te=P.z)}w.position.x-=F,w.position.z-=te,w.position.y-=A.min.y,A.setFromObject(w),y.height=A.max.y-A.min.y,w.traverse(P=>{if(!P.isMesh||!P.material)return;(Array.isArray(P.material)?P.material:[P.material]).filter(Boolean).forEach(z=>{let Q=p.finish,q=Q?.byMaterial?Q.byMaterial[z.name]:Q,j=q?.metalness??.82,ie=q?.roughness??.24;"metalness"in z&&(z.metalness=j),"roughness"in z&&(z.roughness=ie),z.color=z.color||new Z,q?.color!=null?z.color.set(q.color):P.name.toLowerCase().includes("gold")||P.name.toLowerCase().includes("oro")||(z.name||"").toLowerCase().includes("gold")||(z.name||"").toLowerCase().includes("oro")?z.color.set(16766826):(P.name.toLowerCase().includes("blue")||P.name.toLowerCase().includes("azul"))&&z.color.set(9090296),z.needsUpdate=!0})}),m.clear(),m.add(w),y.model=w,y.status="loaded",g(),x(p,"ready"),e?.(y)},v=()=>{y.status="pending";let C=h(p);m.add(C),y.placeholder=C,x(p,"pending"),e?.(y)};p.available?(t&&x(p,"searching"),a.loadAsync(p.glb).then(_).catch(()=>{t&&v()})):t&&v()});function g(){r.forEach(p=>{let m=p.def.standsOn?r.get(p.def.standsOn):null;if(!m)return;let y=m.height??0;p.root.position.y=(p.def.y??0)+(m.def.y??0)+y})}function x(p,m){let y=f();if(!y)return;let _=y.querySelector(`[data-figure="${p.id}"]`);_||(_=document.createElement("div"),_.className="figure-row",_.dataset.figure=p.id,_.innerHTML=`<span class="figure-row-dot"></span><span class="figure-row-name">${p.label}</span><span class="figure-row-status">\u2026</span>`,y.appendChild(_));let v=_.querySelector(".figure-row-status");v&&(m==="ready"?(_.classList.add("is-ready"),v.textContent="listo"):m==="pending"?(_.classList.add("is-pending"),v.textContent="por modelar"):(_.classList.add("is-searching"),v.textContent="buscando\u2026"))}return{group:o,figures:r,defs:Cy,restack:g}}var Nt=3.5,qt=6.2,go=Nt/2,tf=.12,Hl=.2,Gl=.16,Py=.36,Vl=5,Uy=3.35,zl=Nt/2+.06+.26+.14,kl=2.35,wi=Gl*Vl;function _n(n,e,t,i={}){return new ii({color:n,metalness:e,roughness:t,...i})}var Qh={stone:_n(6709594,.05,.9),stone_dark:_n(4867650,.05,.92),granite:_n(2762532,.1,.6),marble:_n(9207920,.05,.3),medal:_n(13211455,1,.35),bronze:_n(9071164,1,.38),bronze_dark:_n(4864032,1,.55),bronze_matte:_n(6966828,.9,.6),glow:new ii({color:2363653,emissive:16749632,emissiveIntensity:.6,roughness:1,metalness:0})},Dy={bronze:_n(9071164,1,.38),bronze_dark:_n(4864032,1,.55),bronze_matte:_n(6966828,.9,.6)};function BT(){let n=new Map,e=new Map,t={},i=(h,f)=>{if(!h)return f;let g=h==="Door_L"?-Nt/2:Nt/2;return new Ee().makeTranslation(-g,0,-wi).multiply(f)},r=(h,f,g)=>`${h}|${f}|${g||""}`;function o(h,f,g,x,p){let m=x.clone();m.applyMatrix4(i(g,p||new Ee));let y=r(h,f,g);n.has(y)||n.set(y,[]),n.get(y).push(m)}let s=(h,f,g,x=0,p=0,m=0)=>{let y=new Ee,_=new ei().setFromEuler(new Tr(x,p,m));return y.compose(new T(h,f,g),_,new T(1,1,1)),y};function a(h,f,g,x,p,m,y,_,v,C){o(h,f,g,new ji(y,_,v),s(x,p,m,...C||[0,0,0]))}function c(h,f,g,x,p,m,y,_,v="Z",C=20,w=null){let A={Z:[0,0,0],Y:[Math.PI/2,0,0],X:[0,0,Math.PI/2]}[v];o(h,f,g,new ya(y,y,_,C),s(x,p,m,...w||A))}function l(h,f,g,x,p,m,y,_,v="Z",C=20){let w=v==="Y"?[Math.PI/2,0,0]:v==="X"?[0,Math.PI/2,0]:[0,0,0];o(h,f,g,new wl(y,_,10,C),s(x,p,m,...w))}function u(h,f,g,x,p,m,y,_,v,C,w=10,A=7){let L=new va(.5,w,A),E=s(x,p,m,...C||[0,0,0]),M=new Ee().makeScale(y,_,v);E.multiply(M),o(h,f,g,L,E)}function d(h,f,g,x){e.has(h)||e.set(h,[]),e.get(h).push(i(h,s(f,g,x)))}return{buckets:n,beadSets:e,pivots:t,push:o,M:s,box:a,cyl:c,torus:l,sphere:u,bead:d}}function ef(n,e,t,i,r,o,s){let{box:a,cyl:c,sphere:l,torus:u,bead:d}=n,h=-tf/2;a("bronze_matte","leaf",e,t,h-.01,i,r,.02,o);let f=.07,g=.05;a("bronze","leaf",e,t,h-g/2+.01,i+o/2-f/2,r,g,f),a("bronze","leaf",e,t,h-g/2+.01,i-o/2+f/2,r,g,f),a("bronze","leaf",e,t-r/2+f/2,h-g/2+.01,i,f,g,o-2*f),a("bronze","leaf",e,t+r/2-f/2,h-g/2+.01,i,f,g,o-2*f);let x=.016,p=x*4.2,m=t-r/2+f+x,y=t+r/2-f-x,_=i-o/2+f+x,v=i+o/2-f-x,C=Math.max(2,Math.round((y-m)/p)),w=Math.max(2,Math.round((v-_)/p));for(let L=0;L<=C;L++){let E=m+(y-m)*L/C;d(e,E,h-.008,_),d(e,E,h-.008,v)}for(let L=1;L<w;L++){let E=_+(v-_)*L/w;d(e,m,h-.008,E),d(e,y,h-.008,E)}let A=h;if(s==="rosette"){let L=Math.min(r,o)*.62;a("bronze","leaf",e,t,A-.02,i,L,.04,L),a("bronze_dark","leaf",e,t,A-.045,i,L*.78,.02,L*.78),c("bronze","leaf",e,t,A-.075,i,L*.16,.05,"Y",16),l("bronze","leaf",e,t,A-.1,i,L*.14,L*.14,L*.14);for(let E=0;E<8;E++){let M=E*2*Math.PI/8;l("bronze","leaf",e,t+Math.cos(M)*L*.24,A-.07,i+Math.sin(M)*L*.24,L*.18,.04,L*.32,[0,-M+Math.PI/2,0],8,6)}for(let[E,M]of[[-1,-1],[1,-1],[-1,1],[1,1]])l("bronze","leaf",e,t+E*L*.33,A-.06,i+M*L*.33,L*.2,.04,L*.12,[0,Math.atan2(M,E)+Math.PI/2,0],8,6)}else if(s==="knocker"){let L=A-.02,E=i+.1;l("bronze","leaf",e,t,L-.02,E+.12,.056,.04,.19,null,12,8);for(let M of[-1,1])l("bronze","leaf",e,t+M*.05,L-.02,E+.1,.044,.036,.14,[0,M*-.52,0],12,8),l("bronze","leaf",e,t+M*.078,L-.02,E+.06,.044,.032,.06,[0,M*-1.3,0],8,6),l("bronze","leaf",e,t+M*.035,L-.02,E-.02,.032,.03,.07,[0,M*.52,0],8,6);a("bronze","leaf",e,t,L-.025,E+.02,.11,.03,.03),l("bronze","leaf",e,t,L-.02,E-.03,.036,.03,.09,null,8,6),c("bronze_dark","leaf",e,t,L-.05,E-.06,.018,.06,"X",12),u("bronze","leaf",e,t,L-.05,E-.19,.13,.024,"Y",20),a("bronze","leaf",e,t,L-.05,E-.32,.05,.05,.05)}}function Iy(n,e,t){let{box:i,cyl:r,pivots:o}=n,s=Math.sign(t)*Nt/2,a=new ze;a.name=`${e}_Pivot`,a.position.set(s,0,wi),a.userData.openSign=t<0?1:-1;let c=e,l=wi,u=l+qt/2;i("bronze","leaf",c,t,0,u,go,tf,qt);let d=-tf/2,h=go-2*Hl;i("bronze","leaf",c,t,d-.015,l+.32,go-.04,.03,.62);let f=l+.65+Hl+1.45/2,g=f+1.45/2+Hl+2.05/2,x=g+2.05/2+Hl+1.05/2;ef(n,c,t,f,h,1.45,"rosette"),ef(n,c,t,g,h,2.05,"knocker"),ef(n,c,t,x,h,1.05,"rosette");let p=t-Math.sign(t)*(go/2-.1);i("bronze_dark","leaf",c,p,d-.01,l+2.95,.06,.02,.3);let m=t+Math.sign(t)*(go/2+.02);for(let y of[.7,2.4,4.1,5.7])r("bronze_dark","leaf",c,m,d+.02,l+y,.035,.28,"Z",10);return o[e]=a,a}function HT(n,e,t,i,r){let{box:o,sphere:s,torus:a,push:c,M:l}=n,u="facade",d=.95,h=.28,f=1.1;o("stone",u,null,t,-h/2-.05,i+f/2,d+.16,h+.1,f),o("stone",u,null,t,-h/2-.08,i+f+.06,d+.26,h+.16,.12);let g=i+f+.12,x=1,p=r-x-g;o("stone",u,null,t,-h/2,g+p/2,d,h,p);for(let y of[-d*.28,0,d*.28])o("stone_dark",u,null,t+y,-h-.005,g+p/2,d*.12,.02,p-.5);let m=g+p;o("stone",u,null,t,-h/2-.02,m+.04,d+.06,h+.04,.08),c("stone",u,null,new ya(d*.56,d*.38,.6,14),l(t,-h/2,m+.36,Math.PI/2));for(let[y,_,v]of[[.26,5,-.2],[.5,4,-.08]])for(let C=0;C<_;C++){let w=t-d/2+d*(C+.5)/_;s("stone",u,null,w,-h+.02,m+y,.17,.1,.44,[v,0,0],8,6)}for(let y of[-1,1])a("stone",u,null,t+y*(d/2-.06),-h-.1,m+.66,.12,.05,"Y",14);o("stone",u,null,t,-h/2-.06,m+x-.07,d+.36,h+.16,.14)}function zT(n){let{box:e}=n,t=8.6,r=wi+qt+1.15+1.1,o=r+.5,s=wi+qt+.75,a=(t-Nt)/2;for(let c of[-1,1])e("stone","facade",null,c*(Nt/2+a/2),.5,o/2,a,1,o);e("stone","facade",null,0,.5,(s+o)/2,Nt+.02,1,o-s),e("granite","facade",null,0,-.1,wi/2,t,.2,wi);for(let c of[-1,1])HT(n,`Pilaster_${c}`,c*Uy,wi,r);e("stone","facade",null,0,-.3,r+.25,t,.6,.5)}function kT(n){let{box:e,cyl:t,torus:i}=n,r=wi,o=.55,s=.3,a=.75;for(let f of[-1,1]){let g=f*(Nt/2+o/2);e("stone","frame",null,g,-s/2,r+qt/2,o,s,qt),e("stone","frame",null,f*(Nt/2+.16),-s-.015,r+qt/2,.2,.03,qt)}e("stone","frame",null,0,-s/2,r+qt+a/2,Nt+2*o,s,a),e("stone","frame",null,0,-s-.015,r+qt+.08,Nt+.48,.03,.16),e("stone","frame",null,0,-s-.12,r+qt+a+.08,Nt+2*o+.4,.24+s,.16);let c=.06;e("bronze","frame",null,0,-s/2-.02,r+qt+c/2,Nt+2*c,s+.04,c);for(let f of[-1,1])e("bronze","frame",null,f*(Nt/2+c/2),-s/2-.02,r+qt/2,c,s+.04,qt);let l=Nt/2+o,d=Uy-.95/2-.08-l+.02,h=qt+a+.16;for(let f of[-1,1])e("stone","frame",null,f*(l+d/2-.01),-s/2+.031,r+h/2,d,s-.06,h);t("medal","medal",null,-zl,-s-.02,r+kl+.35,.1,.03,"Z",24),i("medal","medal",null,-zl,-s-.045,r+kl+.35,.08,.01,"Y",24),t("medal","medal",null,zl,-s-.02,r+kl+.35,.1,.03,"Z",24),i("medal","medal",null,zl,-s-.045,r+kl+.35,.08,.01,"Y",24)}function GT(n){let{box:e}=n,t=Nt+2*.55+.9,i=Py*Vl+.6;for(let o=0;o<Vl;o++){let s=Py*(Vl-o)+.6,a=Gl*(o+.5);e("granite","frame",null,0,-s/2,a,t,s,Gl),e("granite","frame",null,0,-s-.015,a+Gl/2-.02,t,.03,.04)}let r=.45;for(let o of[-1,1]){let s=o*(t/2+r/2);e("stone","frame",null,s,-i/2,wi/2+.06,r,i,wi+.12),e("stone","frame",null,s,-i/2,wi+.16,r+.08,i+.08,.08)}e("bronze_dark","frame",null,0,-.05,wi+.01,Nt+.1,.3,.02)}function VT(n){let{box:e}=n,t=wi,i=5,r=5,o=qt+1;e("stone_dark","interior",null,0,i/2+.1,t-.05,r,i,.1),e("stone_dark","interior",null,0,i/2,t+o+.05,r,i,.1);for(let s of[-1,1])e("stone_dark","interior",null,s*(r/2+.05),i/2,t+o/2,.1,i,o);e("stone_dark","interior",null,0,.3,t+qt+.5,r,.4,1);for(let s of[-1,1])e("stone_dark","interior",null,s*(Nt/2+(r-Nt)/4),.3,t+qt/2,(r-Nt)/2,.4,qt);e("glow","glow",null,0,i-.15,t+3.25,4.7,.05,6.7)}function WT(n,e,t){let{buckets:i,beadSets:r}=n,o=new vt;o.name="CentralBankDoor";let s={Door_L:e,Door_R:t};for(let[c,l]of i){let[u,d,h]=c.split("|"),f=by(l,!1);if(!f)continue;let g=(d==="leaf"?Dy:Qh)[u]||Qh[u],x=new Ce(f,g);x.name=`${d}_${u}${h?"_"+h:""}`,x.userData.role=d,x.userData.matName=u,x.matrixAutoUpdate=!1,x.matrix.identity(),(h?s[h]:o).add(x)}let a=new va(.012,6,4);for(let[c,l]of r){let u=new fo(a,Dy.bronze,l.length);l.forEach((d,h)=>u.setMatrixAt(h,d)),u.instanceMatrix.needsUpdate=!0,u.name=`leaf_beads_${c}`,u.userData.role="leaf",u.userData.matName="bronze",s[c].add(u)}return o.add(e,t),o.updateMatrixWorld(!0),{group:o,pivotL:e,pivotR:t,glowMat:Qh.glow}}function Ny(){let n=BT();zT(n),kT(n),GT(n),VT(n);let e=Iy(n,"Door_L",-go/2),t=Iy(n,"Door_R",go/2);return WT(n,e,t)}rf();af();var cf=[],lf=[],uf=[],Yl=!1,Da=!1,Hy=!1,XT=4e3,qT=350,YT=800;function zy(n=qT){return new Promise(e=>{if(Hy){setTimeout(e,0);return}typeof requestIdleCallback=="function"?requestIdleCallback(()=>e(),{timeout:n}):setTimeout(e,Math.min(n,200))})}function By(n){zy(YT).then(n)}function ky(){if(!Yl)if(Yl=!0,document.readyState==="complete")By(jl);else{let n=()=>By(jl);window.addEventListener("load",n,{once:!0}),setTimeout(n,XT)}}async function jl(){for(;cf.length;){await zy();let n=cf.shift();try{await n()}catch(e){console.warn("Tarea diferida del arranque incompleta:",e)}}for(Da=!0;lf.length;){let n=lf.shift();try{n()}catch(e){console.warn("Aviso tras el arranque diferido:",e)}}for(;uf.length;)uf.shift()()}function Gy(){Hy=!0,Yl||(Yl=!0,jl())}function Vy(){return Da?Promise.resolve():new Promise(n=>uf.push(n))}function df(n){cf.push(n),Da?(Da=!1,jl()):ky()}function hf(n){Da?n():lf.push(n)}ky();Zl();var mf=(n,e,t,i)=>{let r=Math.max(0,Math.min(1,n)),o=1-r;return{x:o*o*e.x+2*o*r*t.x+r*r*i.x,y:o*o*e.y+2*o*r*t.y+r*r*i.y,z:o*o*e.z+2*o*r*t.z+r*r*i.z}},$l=n=>{let e=Math.max(0,Math.min(1,n)),t=(i,r)=>{let o=Math.max(0,Math.min(1,(e-i)/(r-i)));return o*o*(3-2*o)};return{header:t(.16,.52),evidence:t(.58,.74)*(1-t(.82,.94)),camera:t(.12,.52)*(1-t(.82,.98)),zoom:t(.22,.5)*(1-t(.84,.96)),zoomIn:t(.22,.5)}},gf=n=>{let e=Math.max(0,Math.min(1,n/.9));return e*e*(3-2*e)},Yy=n=>Math.max(0,Math.min(1,n/.95)),As=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},xf=n=>{let e=Math.max(0,Math.min(1,n)),t=As(.04,.22,e),i=As(.82,.98,e),r=As(.28,.44,e),o=As(.9,.995,e);return{gather:t,transit:r,release:i,escort:t*(1-i),leadMix:r*(1-o)}},jy=(n,e,t,i,r)=>{let o=t+(r-t)*Math.max(0,Math.min(1,e)),s=xf(n).leadMix;return o+(i-o)*s},Ky=(n,e)=>{let t=Math.max(0,Math.min(1,n)),i=As(.12,.28,t)*(1-As(.86,.98,t));return Math.max(0,Math.min(1,e))*i},_f=(n,e={})=>{let t=Math.max(0,Math.min(1,n)),i=(c,l,u)=>{let d=Math.max(0,Math.min(1,(u-c)/(l-c)));return d*d*(3-2*d)},r=i(.25,.3,t),o=1-i(.46,.52,t),s=r*o;if(s<1e-6)return e.x=0,e.y=0,e.z=0,e;let a=(t-.25)/.25*Math.PI*2;return e.x=Math.sin(a)*.34*s,e.y=Math.sin(a*.5)*.1*s,e.z=(Math.cos(a)-1)*.22*s,e},Zy=(n,e={})=>{let t=Math.max(0,Math.min(1,n)),i=(s,a,c)=>{let l=Math.max(0,Math.min(1,(c-s)/(a-s)));return l*l*(3-2*l)},r=i(.2,.42,t)*(1-i(.72,.94,t));if(r<1e-6)return e.x=0,e.y=0,e.weight=0,e;let o=(t-.2)/.74*Math.PI;return e.x=Math.sin(o)*.28*r,e.y=(1-Math.cos(o))*.12*r,e.weight=r,e},yf=(n,e,t={})=>{let i=Math.max(0,Math.min(1,n)),r=e===1?1:0,o=r===0?-1:1,s=(d,h,f)=>{let g=Math.max(0,Math.min(1,(f-d)/(h-d)));return g*g*(3-2*g)},a=s(.34,.56,i),c=s(.52,.58,i)*(1-s(.78,.86,i)),l=(i-.52)/.34*Math.PI*2+r*Math.PI,u=1-s(.95,1,i);return t.x=o*(.7+-.49999999999999994*a)+Math.cos(l)*.16*c,t.y=-o*(.42+-.33999999999999997*a)+Math.sin(l)*.13*c,t.z=-.24+.18*a+Math.cos(l)*.06*c,t.opacity=a*u,t},Ef=(n,e,t)=>{let i=t<0?Math.abs(e):-Math.abs(e);return Math.max(0,Math.min(1,n+i))},vf=(n,e)=>!n||n.width<=0||n.height<=0?e:{x:(n.left+n.right)*.5,y:(n.top+n.bottom)*.5};Jl();gsap.registerPlugin(ScrollTrigger,CustomEase,SplitText);CustomEase.create("cinematicIn","0.22,1,0.36,1");CustomEase.create("cinematicOut","0.61,1,0.88,1");CustomEase.create("cinematicInOut","0.65,0,0.35,1");CustomEase.create("cinematicSilk","0.45,0.05,0.55,0.95");CustomEase.create("cinematicSnap","0.16,1,0.3,1");"scrollRestoration"in history&&(history.scrollRestoration="manual");window.scrollTo(0,0);window.addEventListener("load",()=>{window.scrollY!==0&&window.scrollTo(0,0)});window.addEventListener("pageshow",n=>{n.persisted&&window.scrollTo(0,0)});var Zs=/[?&]debug\b/.test(location.search);if(!Zs)["debugPanel","timelineScrubber","figureCabinet"].forEach(n=>{let e=document.getElementById(n);e&&(e.style.display="none")});else{let n=document.getElementById("figureCabinet");n&&(n.style.display="block")}var St=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,TS=St?0:1;await Promise.race([new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),new Promise(n=>setTimeout(n,100))]);var Xa=document.getElementById("canvas"),On=document.getElementById("load"),rv=!1;function tc(n){let e=document.getElementById("loadPhase");e&&e.textContent!==n&&(e.textContent=n);try{window.dispatchEvent(new CustomEvent("experience:phase",{detail:n}))}catch{}}var hE=!1,ov=[".top",".hero-title h1",".hero-title p",".scroll-hint"];function SS(){if(hE||St||typeof gsap>"u")return;hE=!0,gsap.timeline({defaults:{ease:"power2.out"}}).to(".top",{opacity:1,duration:.6},.1).to(".hero-title h1",{opacity:1,duration:.7},.25).to(".hero-title p",{opacity:1,duration:.7},.45).to(".scroll-hint",{opacity:1,duration:.6},.75).set(ov,{clearProps:"opacity"})}function bp(){rv=!0,tc("Listo para explorar");try{window.dispatchEvent(new Event("experience:ready"))}catch{}On&&On.classList.add("hidden"),setTimeout(SS,250)}var qf=document.getElementById("haloWrap"),eu=document.getElementById("objectReflection"),fE=document.getElementById("scrollHint"),sv=document.getElementById("hero"),Ba=document.querySelector(".hero-title");!St&&typeof gsap<"u"&&gsap.set(ov,{opacity:0});function Tp(){let n=Ba?.querySelector("h1");if(!n)return;let e=Math.max(window.devicePixelRatio||1,1),t=window.innerWidth/e;if(t<=900){let i=U.clamp(t*.04,16,24);n.style.setProperty("font-size",`${i}px`,"important"),n.style.setProperty("line-height","1.16","important")}else n.style.removeProperty("font-size"),n.style.removeProperty("line-height")}Tp();function Sp(){let n=document.getElementById("stageObjectiveTitle"),e=document.getElementById("stageObjectiveParagraph"),t=Math.max(window.devicePixelRatio||1,1),i=window.innerWidth/t;if(i<=900||window.innerHeight<=760){let o=U.clamp(i*.04,15,20),s=U.clamp(i*.032,14,17);n?.style.setProperty("font-size",`${o}px`,"important"),e?.style.setProperty("font-size",`${s}px`,"important"),e?.style.setProperty("line-height","1.32","important")}else n?.style.removeProperty("font-size"),e?.style.removeProperty("font-size"),e?.style.removeProperty("line-height")}Sp();window.addEventListener("resize",Tp);window.addEventListener("resize",Sp);window.visualViewport&&window.visualViewport.addEventListener("resize",Tp);var Xs=1;function pE(n){n!==Xs&&(Xs=n,n===1?(qf.classList.remove("hidden-stage"),fE.classList.remove("hidden")):(qf.classList.add("hidden-stage"),fE.classList.add("hidden")),Yt.children.length>0&&(Yt.visible=n===1&&Vr>.01))}var av=new IntersectionObserver(n=>{n.forEach(e=>{if(e.target===sv){pE(e.isIntersecting?1:2);return}e.isIntersecting&&pE(2)})},{threshold:.45});av.observe(sv);document.querySelectorAll(".stage-voices, .stage-pipeline, .stage-timeline, .stage-closing, .stage-results, #stageObjective, #stageRoomContainer").forEach(n=>av.observe(n));var ot=new uo,Ns=.7;ot.fog=new fa(Y.door?.fog??658970,0);var wu=di(),Se=new pt(Y.camera.fov,wu.width/wu.height,.1,100);Se.position.set(Y.camera.x,Y.camera.y,Y.camera.z);Se.lookAt(0,.95,-.25);var je=null,ic=/HeadlessChrome|Headless/.test(navigator.userAgent),cv=typeof navigator.cpuPerformance=="number"?navigator.cpuPerformance:0,Au=typeof navigator.deviceMemory=="number"&&navigator.deviceMemory<=4||cv===1,vn=Math.min(window.devicePixelRatio||1,Au?1:1.25),Ci=vn,qs=!1,lv=0;try{je=new ha({canvas:Xa,antialias:!Au,alpha:!0,powerPreference:"high-performance"}),je.setPixelRatio(Ci),je.setSize(wu.width,wu.height),je.outputColorSpace=Qe,je.toneMapping=hc,je.toneMappingExposure=Y.exposure,je.shadowMap.enabled=!1,je.debug.checkShaderErrors=Zs}catch{je=null}je||(document.getElementById("loadPhase")?tc("Tu dispositivo no soporta WebGL. Se muestra una versi\xF3n simplificada."):On.innerHTML='<span style="opacity:.9">Tu dispositivo no soporta WebGL. Se muestra una versi&oacute;n simplificada.</span>');je&&(Xa.addEventListener("webglcontextlost",n=>{n.preventDefault(),!qs&&(document.getElementById("loadPhase")?tc("Conexi\xF3n WebGL perdida. Recargue la p\xE1gina."):On.innerHTML='<span style="opacity:.9">Conexi&oacute;n WebGL perdida. Recargue la p&aacute;gina.</span>',On.style.display="flex")},!1),Xa.addEventListener("webglcontextrestored",()=>{qs||window.location.reload()},!1));var Yf="",wp=!1,wS=/intel.*(hd graphics|uhd graphics|iris.{0,6}(xe|plus|pro)|gen[5-9])|adreno.*\b(3\d\d|4\d\d|5[01]\d|6[01]\d|64\d)\b|powervr|mali-t\d{2}|swiftshader|llvmpipe/i;if(je)try{let n=je.getContext(),e=n.getExtension("WEBGL_debug_renderer_info");e&&(Yf=String(n.getParameter(e.UNMASKED_RENDERER_WEBGL)||"")),wp=wS.test(Yf)}catch{}if(wp&&!ic){vn=Math.min(vn,1),Ci=vn;let n=di();je.setPixelRatio(Ci),je.setSize(n.width,n.height,!1)}je&&typeof navigator.getBattery=="function"&&!ic&&navigator.getBattery().then(n=>{n&&!n.charging&&n.level<=.2&&vn>1&&(vn=Math.min(vn,1),vp(Math.min(Ci,vn)))}).catch(()=>{});window.__D3_PERF={get gpu(){return Yf},get tier(){return je?wp||Au?"lite":"high":"none"},lowMem:Au,cpuTier:cv,headless:ic,get armed(){return ec},get frames(){return zv},get samples(){return vo.length},get dpr(){return Ci},get cap(){return vn},get poster(){return qs},get avgMs(){return lv}};if(je){let n=new Cr(je);ot.environment=n.fromScene(new Fl,.04).texture,n.dispose()}var mE=["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","bumpMap","alphaMap","displacementMap","lightMap","envMap"],gE=new Set,AS=0,tu=null,Ha=null,jf=!1,In=()=>new Promise(n=>setTimeout(n,0));function uv(){return je?Ha?(jf=!0,Ha):(Ha=RS(),Ha):Promise.resolve()}async function RS(){do{jf=!1;try{await LS()}catch(n){console.warn("Precalentado de la escena incompleto:",n)}}while(jf);Ha=null}async function CS(n){let e=Yt.children.filter(r=>r.isLight);tu=e.map(r=>[r,r.visible]);let t=Ln?Ln.visible:null,i=t===null?[{door:!0,coin:!0}]:[...t===!1?[{door:!1,coin:!0}]:[],{door:!0,coin:!0},{door:!0,coin:!1}];try{for(let r of i){Ln&&(Ln.visible=r.door);for(let o=0;o<e.length;o++)e[o].visible=r.coin;je.compile(ot,Se),ot.traverse(o=>{let s=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let a=0;a<s.length;a++){let c=s[a];if(!c)continue;let l=je.properties.get(c)?.currentProgram;l&&n.add(l)}}),await In()}}finally{Ln&&(Ln.visible=t);for(let r=0;r<tu.length;r++)tu[r][0].visible=tu[r][1]}}async function LS(){let n=`warmUpScene ${++AS}`;try{performance.mark(`${n} start`)}catch{}let e=[],t=new Set;try{ot.traverse(r=>{let o=Array.isArray(r.material)?r.material:r.material?[r.material]:[];for(let s=0;s<o.length;s++){let a=o[s];a&&a.transparent&&a.side===Dt&&a.forceSinglePass===!1&&(e.push(a),a.forceSinglePass=!0)}}),await In(),await CS(t);for(let r of t){try{r.getUniforms()}catch{}await In()}let i=[];ot.traverse(r=>{let o=Array.isArray(r.material)?r.material:r.material?[r.material]:[];for(let s=0;s<o.length;s++){let a=o[s];if(a)for(let c=0;c<mE.length;c++){let l=a[mE[c]];!l||!l.isTexture||gE.has(l.uuid)||(gE.add(l.uuid),i.push(l))}}});for(let r=0;r<i.length;r++)je.initTexture(i[r]),r%4===3&&await In()}catch(i){console.warn("Precalentado de la escena incompleto:",i)}finally{for(let i=0;i<e.length;i++)e[i].forceSinglePass=!1;try{performance.mark(`${n} end`),performance.measure("warmUpScene",`${n} start`,`${n} end`)}catch{}}}var gt=Y.lights,dv=new Aa(gt.ambient.color,gt.ambient.intensity);ot.add(dv);var Ap=new xn(gt.key.color,gt.key.intensity);Ap.position.set(gt.key.x,gt.key.y,gt.key.z);var Rp=new xn(gt.fill.color,gt.fill.intensity);Rp.position.set(gt.fill.x,gt.fill.y,gt.fill.z);var Cp=new xn(gt.rim.color,gt.rim.intensity);Cp.position.set(gt.rim.x,gt.rim.y,gt.rim.z);var Lp=new xn(gt.front.color,gt.front.intensity);Lp.position.set(gt.front.x,gt.front.y,gt.front.z);ot.add(Ap,Rp,Cp,Lp);var hv=new $i(16773576,.4,8);ot.add(hv);var Fs=new Ms,PS="https://www.gstatic.com/draco/versioned/decoders/1.5.6/",DS="https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/",wf=n=>(Fs.dispose(),Fs.decoderPending=null,Fs.setDecoderPath(n),Fs.preload().decoderPending);wf("js/vendor/draco/").catch(()=>(console.warn("Draco local no disponible \u2014 usando CDN gstatic"),wf(PS))).catch(()=>(console.warn("Draco CDN primario no disponible \u2014 usando mirror jsDelivr"),wf(DS))).catch(n=>console.warn("Ning\xFAn decodificador Draco disponible:",n));var Tt=Ly(ot,{dracoLoader:Fs,debug:Zs,onReady:()=>setTimeout(uv,0)}),Bs=new sr(16767400,0,9,.55,.62,1.4);Bs.position.set(0,2.8,-3);var Fu=new ze;Fu.position.set(0,.6,-4.8);Bs.target=Fu;ot.add(Bs);ot.add(Fu);var Ga=new $i(10466520,0,8,1.8);Ga.position.set(-2.4,1.4,-2.4);ot.add(Ga);var En=[];function IS(){let n=Y.door.spots,e=new vt;e.name="doorLights";let t=o=>{let s=new sr(o.color,o.intensity,o.distance,o.angle,o.penumbra,o.decay);s.position.set(o.x,o.y,o.z);let a=new ze;return a.position.set(o.tx,o.ty,o.tz),s.target=a,e.add(s),e.add(a),En.push(s),s};t(n.key),t(n.rim),t(n.under);let i=new sr(16769712,9,0,.62,.9,1.4);i.position.set(0,1.3,4.4);let r=new ze;return r.position.set(0,.6,-.4),i.target=r,e.add(i),e.add(r),En.push(i),ot.add(e),e.visible=!1,e}var Ln=IS(),Ou=document.createElement("canvas");Ou.width=256;Ou.height=256;var Pp=Ou.getContext("2d"),Bu=Pp.createRadialGradient(128,128,0,128,128,128);Bu.addColorStop(0,"rgba(0, 0, 0, 0.9)");Bu.addColorStop(.4,"rgba(0, 0, 0, 0.5)");Bu.addColorStop(1,"rgba(0, 0, 0, 0)");Pp.fillStyle=Bu;Pp.fillRect(0,0,256,256);var US=new po(Ou),dr=new Ce(new Rr(1,1),new Ut({map:US,transparent:!0,opacity:.8,depthWrite:!1,blending:Qs}));dr.rotation.x=-Math.PI/2;dr.position.set(0,0,0);ot.add(dr);var Yt=new vt;ot.add(Yt);var pu=[],Kf=null,Zf=0,Dp=0,Ys={diameter:0,centerY:0,band:null};function NS(){return Ba?Number.isFinite(Ba.offsetTop)?Ba.offsetTop:Ba.getBoundingClientRect().top+(window.scrollY||0):NaN}function FS(){let{width:n,height:e}=di(),t=U.clamp(e*Rn.safeTopRatio,56,112),i=NS(),o=(Number.isFinite(i)&&i>0&&i<e*1.5?i:e*.78)-Math.max(18,e*Rn.gapRatio);return{w:n,h:e,top:t,bottom:o,height:Math.max(0,o-t)}}function Ip(){let n=FS(),{w:e,h:t}=n;if(!!0){let l=U.clamp(.028*e,16,34);return{diameter:Math.min(Math.max(l*9,Math.min(e,t)*(Fy()?.46:.4)),Math.min(e*.5,680),n.height>0?n.height*.82:1/0),centerY:t*.41,band:n}}let i=Math.max(Math.min(e,t)*Rn.minSizeRatio,Math.min(n.height*Rn.fillRatio,e*Rn.coinWidthRatio,t*Rn.maxSizeRatio)),r=i/2,o=n.top+r,s=n.bottom-r,a=n.top+n.height*Rn.bandAnchor,c=s>=o?U.clamp(a,o,s):(n.top+n.bottom)/2;return{diameter:i,centerY:c,band:n}}function OS(){return Ip().diameter}function fv(){let{height:n}=di(),e=Math.tan(Y.camera.fov*Math.PI/360),t=Y.camera.z,i=n/(2*e*t);return U.clamp(OS()/(Y.coin.scale*i),.25,3.4)}function pv(){let{height:n}=di(),e=n*Rn.centerYRatio,t=Math.tan(Y.camera.fov*Math.PI/360),i=n/(2*t*Y.camera.z);return U.clamp(Ns+(n*.5-e)/i,.15,2.5)}function mv(){Ys=Ip(),Dp=Ys.diameter,Kf&&Zf&&Kf.scale.setScalar(Zf*fv()),Y.coin.baseY=pv()}function BS(){return Y.coin.scale*fv()}Ys=Ip();Dp=Ys.diameter;Y.coin.baseY=pv();var qa=new ys;qa.onLoad=()=>{tc("Preparando la visualizaci\xF3n\u2026"),Gy(),Promise.all([uv(),Vy(),yv]).finally(()=>{setTimeout(()=>{bp(),Gv()},je?300:1200)})};qa.onError=n=>console.warn("Error cargando recurso:",n);setTimeout(()=>{je&&On&&!On.classList.contains("hidden")&&tc("La carga est\xE1 tomando m\xE1s tiempo del esperado. Verifique su conexi\xF3n a internet.")},15e3);setTimeout(()=>{On&&!On.classList.contains("hidden")&&bp(),Gv()},3e4);var Up=new vs(qa);Up.setDRACOLoader(Fs);Up.load("monedav7-draco.glb",n=>{let e=n.scene;e.rotation.y=-Math.PI/2;let t=new ct().setFromObject(e);if(!t.isEmpty()){let i=t.getCenter(new T);e.position.sub(i);let r=t.getSize(new T);Zf=Y.coin.scale/Math.max(r.x,r.y,r.z),Kf=e,mv()}if(e.traverse(i=>{!i.isMesh||!i.material||[i.material].flat().forEach(r=>{!r||!("metalness"in r)||(r.side=Jt,r.color&&r.color.setRGB(1,1.06,1.18),r.roughness=Math.min(r.roughness??.22,1.35),r.envMapIntensity=1.1,r.needsUpdate=!0,pu.push(r))})}),Yt.add(e),!0){let i=new $i(16767392,.55,12,1.8),r=new xn(16773852,.7);r.position.set(3.5,1.2,2),Yt.add(r),Yt.add(r.target),i.position.set(3.2,1.6,-2.6),Yt.add(i)}},void 0,n=>{je&&(console.error("Error cargando GLB:",n),On.innerHTML='<span style="opacity:.9">No se pudo cargar la moneda</span>'),setTimeout(bp,1200)});var it=new vt;ot.add(it);it.visible=!1;var Ru=new $i(Y.door?.roomLight?.color??16760435,0,16,1.8);Ru.position.set(Y.door?.roomLight?.x??0,Y.door?.roomLight?.y??.9,Y.door?.roomLight?.z??-.45);ot.add(Ru);var Un=new vt;it.add(Un);var Nn=null,za=[],wo=null,Mo=null,$f=null,Jf=null,Qf=null,ep=[],HS=[],tp=[],Wr=[],ni={vis:-1,colorT:-1,crossT:-1,scatter:-1,exitT:-1,fade:-1};function Np(){if(!Nn||!wo)return;let n=Y.door,e=di(),t=e.width/Math.max(e.height,1),i=U.clamp(1.9/t,.78,1),r=BS()*(n.widthVsCoin??1.4)*i,o=r/Math.max(wo.width,.001),a=!!Mo&&Nn===Mo?1:U.clamp(n.doorDepthSquash??1,.05,1),c=wo.depth*o*a,l=Math.min(1,(n.maxDepthWorld??1/0)/Math.max(c,1e-6));Un.scale.set(o,o,o*a*l),dr.scale.set(r*(n.shadowWidthMul??1.3),c*l*(n.shadowDepthMul??2.2),1)}function zS(n){n.updateMatrixWorld(!0);let e=new ct().setFromObject(n);if(e.isEmpty())return null;let t=e.getCenter(new T);n.position.sub(t),n.updateMatrixWorld(!0);let i=new ct().setFromObject(n),r=i.getSize(new T);return wo={width:Math.max(r.x,.001),depth:Math.max(r.z,.001)},ja=Math.max(r.y,.001),nc=i.min.y,zu=i.max.y,Nn=n,Np(),i}function gv(){let n=Y.doorText;if(!n)return;let e=document.getElementById("stageObjectiveContainer"),t=document.getElementById("stageObjectiveTitle"),i=document.getElementById("stageObjectiveParagraph");e&&(n.bottomOffset&&(e.style.paddingBottom=n.bottomOffset),n.horizontalOffset&&(e.style.transform=`translateX(${n.horizontalOffset})`)),t&&(n.titleSize&&(t.style.fontSize=n.titleSize),n.gap&&(t.style.marginBottom=n.gap),t.style.color="var(--color-gold)",t.style.letterSpacing="0.34em"),i&&(n.textSize&&(i.style.fontSize=n.textSize),n.maxWidth&&(i.style.maxWidth=n.maxWidth),i.style.lineHeight="1.38",i.style.fontWeight="500"),Sp()}gv();function Hu(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");e(i,n);let r=new po(t);return r.wrapS=r.wrapT=sn,r.anisotropy=8,r.colorSpace=Qe,r.needsUpdate=!0,r}function kS(){return Hu(512,(n,e)=>{n.fillStyle="#243044",n.fillRect(0,0,e,e);for(let t=0;t<5200;t++){let i=.04+Math.random()*.16;n.fillStyle=Math.random()>.45?`rgba(210,224,240,${i})`:`rgba(4,8,14,${i*1.5})`,n.fillRect(Math.random()*e,Math.random()*e,1+Math.random()*4,1+Math.random()*3)}n.globalAlpha=.22;for(let t=0;t<e;t+=28)n.fillStyle=t%56===0?"#121820":"#3a4c62",n.fillRect(0,t,e,2);n.globalAlpha=1})}function GS(){return Hu(256,(n,e)=>{n.fillStyle="#1a222e",n.fillRect(0,0,e,e),n.strokeStyle="#c5b48a",n.lineWidth=9,n.lineJoin="miter",n.lineCap="square";let t=64;for(let i=0;i<e;i+=t)for(let r=0;r<e;r+=t)n.beginPath(),n.moveTo(r+8,i+18),n.lineTo(r+46,i+18),n.lineTo(r+46,i+50),n.lineTo(r+22,i+50),n.lineTo(r+22,i+34),n.lineTo(r+8,i+34),n.closePath(),n.stroke()})}function VS(){return Hu(512,(n,e)=>{let t=n.createLinearGradient(0,0,e,e);t.addColorStop(0,"#f0c875"),t.addColorStop(.48,"#d8a653"),t.addColorStop(1,"#fff0b1"),n.fillStyle=t,n.fillRect(0,0,e,e);for(let i=0;i<4200;i++){let r=.025+Math.random()*.1;n.fillStyle=Math.random()>.52?`rgba(255,238,178,${r})`:`rgba(72,43,13,${r*1.2})`;let o=Math.random()*e,s=Math.random()*e;n.fillRect(o,s,1+Math.random()*2.5,3+Math.random()*16)}n.globalAlpha=.18,n.strokeStyle="#211307",n.lineWidth=1;for(let i=6;i<e;i+=18+Math.random()*8)n.beginPath(),n.moveTo(i,0),n.lineTo(i+Math.sin(i)*5,e),n.stroke();n.globalAlpha=1})}function WS(){return Hu(512,(n,e)=>{let t=n.createRadialGradient(e*.5,e*.45,0,e*.5,e*.48,e*.52);t.addColorStop(0,"rgba(255, 192, 94, 0.75)"),t.addColorStop(.3,"rgba(255, 150, 46, 0.26)"),t.addColorStop(.58,"rgba(146, 76, 20, 0.08)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=t,n.fillRect(0,0,e,e)})}var ip=kS();ip.repeat.set(2.4,3);var XS=VS();XS.repeat.set(1.4,4.6);var qS=GS();qS.repeat.set(6,8);var np=WS();np.wrapS=np.wrapT=zt;var rp=new Ut({map:np,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:pr,toneMapped:!1}),Dn=new Ce(new Rr(1,1),rp);Dn.name="doorEditorialAura";Dn.renderOrder=-5;Dn.visible=!1;it.add(Dn);var Ya=[],op=[],mu=[],YS=[],gu=[],xE=[],Os=[],xv=new Z("#07090f"),jS=new Z("#6b4f28"),KS=new Z("#d9a94f"),ZS=new Z("#201307"),$S=new Z("#2d1b08"),JS=new Z("#c9973f"),QS=new Z("#ffd76a"),Cu={stone:{hero:new Z("#6e7d92"),meet:new Z("#3a4048")},dark:{hero:new Z("#4c5666"),meet:new Z("#252b33")},granite:{hero:new Z("#2a2724"),meet:new Z("#22201e")},medal:{hero:new Z("#c9973f"),meet:new Z("#c9973f")}},ew=new Z(13951218),tw=new Z(15265526),iw=new Z(7242140),nw=new Z(9081763);function _E(n){return n==="stone_dark"?"dark":n==="granite"?"granite":"stone"}var xu=null,_u=null,yu=null,nc=-1.15,zu=1.15,ja=0;{let n=Ny(),e=n.group;$f=e,e.rotation.x=-Math.PI/2,xu=n.pivotL,_u=n.pivotR,yu=n.glowMat,e.updateMatrixWorld(!0);let t=new ct().setFromObject(e);if(!t.isEmpty()){let i=new ct;e.traverse(a=>{a.userData.role==="leaf"&&i.expandByObject(a)});let o=(i.isEmpty()?t:i).getCenter(new T);e.position.sub(o),e.updateMatrixWorld(!0);let s=t.getSize(new T);wo={width:Math.max(s.x,.001),depth:Math.max(s.z,.001)},ja=Math.max(s.y,.001),nc=t.min.y-o.y,zu=t.max.y-o.y,Nn=e,Np()}e.traverse(i=>{if(!i.isMesh||!i.material)return;let r=i.material;if(!("metalness"in r))return;let o=i.userData.role,s=o==="leaf",a=o==="glow",c=o==="facade",l=o==="medal",u=o==="frame",d=!!i.userData.glbMat;if(c&&YS.push(i),(i.userData.role==="interior"||i.userData.role==="glow")&&gu.push(i),s){xE.includes(i)||xE.push(i);let h=i.userData.matName||"";if(h!=="bronze_dark"&&!d&&(r.map=null,r.bumpMap=null,r.bumpScale=0),!i.isInstancedMesh&&h!=="bronze_dark"&&i.geometry&&!i.userData.edgeLinesAdded){let f=new fn({color:1444611,transparent:!0,opacity:.42,depthTest:!0,depthWrite:!1}),g=new er(new _s(i.geometry,38),f);g.name=`${i.name}_edgeLines`,g.renderOrder=3,i.add(g),op.push(f),i.userData.edgeLinesAdded=!0}}if((c||u)&&i.geometry&&!i.userData.edgeLinesAdded){let h=_E(i.userData.matName||"stone"),f=h==="dark"?.22:h==="granite"?.28:.12,g=new fn({color:h==="stone"?3945255:1117449,transparent:!0,opacity:f,depthTest:!0,depthWrite:!1}),x=new er(new _s(i.geometry,36),g);x.name=`${i.name}_stoneEdges`,x.renderOrder=2,i.add(x),mu.push({m:g,baseOpacity:f}),i.userData.edgeLinesAdded=!0}if(a){r.transparent=!0,r.opacity=0,r.depthWrite=!1,r.depthTest=!0,r.side=Dt,r.blending=pr,r.needsUpdate=!0;return}if(r.side=Jt,d){r.color&&r.color.set("#ffffff"),r.vertexColors=!1;let h=(i.userData.matName||"").toLowerCase();if((h.includes("farol")||h.includes("globo"))&&(r.envMapIntensity=Math.max(r.envMapIntensity??1,1.15)),!Os.some(g=>g.m===r)){let g=h.includes("granite")?"granite":h.includes("farol")||h.includes("placa")?"dark":"stone";Os.push({m:r,tone:g})}za.includes(r)||za.push(r),Wr.includes(r)||Wr.push(r),r.needsUpdate=!0;return}if(s)if(!0){if(r.color.copy(xv),r.metalness=.12,r.roughness=.92,r.envMapIntensity=.12,r.emissive||(r.emissive=new Z),r.emissive.set("#000000"),r.emissiveIntensity=0,!Ya.some(h=>h.m===r)){let h=i.userData.matName||"",f=h==="bronze_dark"?"dark":h==="bronze_matte"?"base":"orn";Ya.push({m:r,tone:f})}}else r.color.set("#ffd76a"),r.metalness=1,r.roughness=.22,r.envMapIntensity=1.3,r.emissive||(r.emissive=new Z),r.emissive.set("#3d2508"),r.emissiveIntensity=.05;else if(l)r.color.set("#c9973f"),r.metalness=1,r.roughness=.35,r.envMapIntensity=.9,r.emissive||(r.emissive=new Z),r.emissive.set("#000000"),r.emissiveIntensity=0;else if(!0){let h=_E(i.userData.matName||"stone"),f=Cu[h]||Cu.stone;r.color.copy(f.hero),r.metalness=h==="granite"?.1:.04,r.roughness=h==="granite"?.68:.86,r.map=ip,r.bumpMap=ip,r.bumpScale=h==="dark"?.02:.04,r.envMapIntensity=h==="granite"?.2:.26,r.emissive||(r.emissive=new Z),r.emissive.set("#000000"),r.emissiveIntensity=0,Os.some(g=>g.m===r)||Os.push({m:r,tone:h})}else r.color.set("#0d0f16"),r.metalness=.15,r.roughness=.75,r.envMapIntensity=.3,r.emissive||(r.emissive=new Z),r.emissive.set("#000000"),r.emissiveIntensity=0;r.needsUpdate=!0,za.includes(r)||za.push(r),Wr.includes(r)||Wr.push(r)}),Un.add(e),it.visible=!0}var yE=new Z("#2e3741"),rw=new Z("#5c6874"),ow=new Z("#232a32"),sw=new Z("#9f6118"),aw=new Z("#d9a23a"),cw=new Z("#f2d16a"),lw=new Z("#d6a030"),EE=new Z("#090502"),_v=new Z("#24251e"),uw=new Z("#f1f0e7"),dw=new Z("#211706"),hw=new Z("#05070a"),fw=new Z("#39434e");function Va(n,e,t){let i=U.clamp((t-n)/Math.max(e-n,1e-6),0,1);return i*i*(3-2*i)}function pw(n,e,t=!1,i=0){if(!t||e<-.86||e>.84||i<-.15||i>.24)return 0;let r=Va(-.86,-.72,e)*(1-Va(.74,.86,e));return U.clamp(.86+.14*r,0,1)}function mw(n,e=!1,t=new Z){let i=n.x,r=n.y,o=n.z,s=Math.abs(i),a=r<-.62||r<-.48&&s>.42,c=r>.82,l=s>.47&&s<.86&&r>-.64&&r<.84,u=pw(i,r,e,o);if(e){let h=U.clamp(.42+.34*(r+.85)/1.7+(i>0?.03:0),0,.86);t.copy(sw).lerp(aw,h),t.lerp(lw,.16),t.lerp(cw,.16+.1*u);let f=(1-Va(0,.035,s))*Va(-.7,-.54,r)*(1-Va(.64,.82,r));return t.lerp(EE,f*.18),.94}let d=U.clamp(.24+.18*(r+.9)/1.8+.05*(1-Math.min(s,1)),0,.46);return t.copy(yE).lerp(rw,d),u>.01&&t.lerp(fw,.62),l&&t.lerp(yE,.38),c&&t.lerp(EE,.3),a&&t.lerp(ow,.78),u>.01?.16:.08}function gw(n="frame"){let e=new ii({color:_v.clone(),vertexColors:!0,metalness:.1,roughness:.82,envMapIntensity:.72,emissive:0,emissiveIntensity:0,transparent:!0,opacity:0,depthWrite:!0,side:Dt});return e.userData.bcchKind=n,e.customProgramCacheKey=()=>`bcch-door-openable-recolor-v16-${n}`,e}function iu(n,e=0,t=0){if(!n.length)return null;let i=new Map;for(let o of n){let s=o[0].mat;i.has(s)||i.set(s,[]),i.get(s).push(o)}let r=o=>{let s=!!o[0]?.mat?.map,a=new Float32Array(o.length*9),c=new Float32Array(o.length*9),l=new Float32Array(o.length*6),u=s?null:new Float32Array(o.length*9),d=new Float32Array(o.length*3),h=!1,f=0,g=0,x=0,p=0,m=0;for(let _ of o)for(let v of _)a[f++]=v.x-e,a[f++]=v.y,a[f++]=v.z-t,c[g++]=v.nx,c[g++]=v.ny,c[g++]=v.nz,v.uv?(l[x++]=v.uv.u,l[x++]=v.uv.v,h=!0):(l[x++]=0,l[x++]=0),u&&(u[p++]=v.r,u[p++]=v.g,u[p++]=v.b),d[m++]=v.mask;let y=new Ge;return y.setAttribute("position",new Re(a,3)),y.setAttribute("normal",new Re(c,3)),h&&y.setAttribute("uv",new Re(l,2)),u&&y.setAttribute("color",new Re(u,3)),y.setAttribute("bcchDoorMask",new Re(d,1)),y.computeBoundingSphere(),y};if(i.size===1){let[o,s]=[...i.entries()][0];return{geometry:r(s),material:o}}return[...i.entries()].map(([o,s])=>({geometry:r(s),material:o}))}function xw(n,e){n.transparent=!0,(n.opacity===void 0||n.opacity===1)&&(n.opacity=0),n.depthWrite=!0,n.userData.bcchKind=e,n.userData.bcchIsGlb=!!n.userData.bcchIsGlb||n.userData.bcchFromGlb===!0,n.needsUpdate=!0}function _w(n,e){let t=n&&/globo/i.test(n.name||""),i=n&&(e==="leaf"||t)?n.clone():n||gw(e);if(i.userData.bcchFromGlb=!!n,xw(i,e),n){i.color&&i.color.set("#ffffff"),i.vertexColors=!1,i.envMapIntensity=Math.max(i.envMapIntensity??1,1.15);let r=(i.name||"").toLowerCase();if(r==="globo")i.emissive&&i.emissive.set("#ffe7bc"),i.emissiveIntensity=3.2,i.envMapIntensity=1.4;else if(i.metalness>=.9){let o={"material.002":.31,laton_farol:.4,perlas:.3}[r];i.roughness=o??.3,i.metalness=.35,i.envMapIntensity=2,i.emissive&&(i.emissive.set("#2a1a05"),i.emissiveIntensity=0)}i.needsUpdate=!0}return i}function yw(n,e,t){if(t&&e==="leaf"&&n.color&&(n.userData.litColor=new Z("#e8b45a"),n.userData.litEnv=2,n.userData.litEmissive=new Z("#3a2408"),n.userData.litEmissiveIntensity=.5,n.color.set("#2a1c0d"),n.envMapIntensity=.4,n.emissive&&(n.emissive.set("#1a0f04"),n.emissiveIntensity=.12)),t&&e==="frame"&&n.color){let i=(n.name||"").toLowerCase();i.includes("farol")||i.includes("globo")||i.includes("laton")||(n.userData.litColor=new Z("#ffffff"),n.userData.litEnv=Math.max(n.envMapIntensity??1,1.15),n.color.setRGB(.3,.3,.3),n.envMapIntensity=.32)}}function Ew(n,e,t,i){if(e.attributes.position?.count>0){let r=i==="leaf"||i==="medal",o=new fn({color:r?1181699:328707,transparent:!0,opacity:0,depthTest:!0,depthWrite:!1}),s=new er(new _s(e,r?26:34),o);s.name=`${t}_edgeLines`,s.renderOrder=6,n.add(s),tp.push({m:o,baseOpacity:r?.22:.15,kind:i})}}function vw(n,e,t="frame",i=null){if(!n)return null;let r=_w(i,t),o=new Ce(n,r);return o.name=e,o.renderOrder=5,yw(r,t,i),o.userData.role=t==="frame"?"frame":t,o.userData.glbMat=i?i.name||"glb":null,o.userData.matName=i?i.name||"glb":o.userData.matName||"",Ew(o,n,e,t),za.push(r),ep.push(r),t==="aperture"&&HS.push(r),o}var vi={axisX:-.0153,slabZ:[-.34,-.14],slabY:[-.9267,.8333],slabX:1,ballY:.0986,pilasterInnerX:.5053,gap:.02,splay:.06},dt=(n,e,t,i,r,o,s,a)=>({x:n,y:e,z:t,nx:i,ny:r,nz:o,uv:s||null,mat:a,r:0,g:0,b:0,mask:0}),nu=new T,ru=new T,Mw=n=>Math.abs(n-vi.slabZ[0])<.003||Math.abs(n-vi.slabZ[1])<.003;function bw(n,e){let t=[],i=[],r=[];return n.updateMatrixWorld(!0),n.traverse(o=>{if(!o.isMesh||!o.geometry)return;let s=o.geometry,a=s.attributes.position,c=s.attributes.normal;if(!a||!c)return;let l=s.attributes.uv||null,u=new Pe().getNormalMatrix(o.matrixWorld),d=/Puerta_Izquierda/i.test(o.name),h=/Puerta_Derecha/i.test(o.name),f=o.material||null,g=s.index,x=g?g.count/3:a.count/3;for(let p=0;p<x;p++){let y=(g?[g.getX(p*3),g.getX(p*3+1),g.getX(p*3+2)]:[p*3,p*3+1,p*3+2]).map(_=>(nu.fromBufferAttribute(a,_).applyMatrix4(o.matrixWorld).sub(e),ru.fromBufferAttribute(c,_).applyMatrix3(u).normalize(),dt(nu.x,nu.y,nu.z,ru.x,ru.y,ru.z,l?{u:l.getX(_),v:l.getY(_)}:null,f)));if(d){i.push(y);continue}if(h){r.push(y);continue}y.every(_=>Mw(_.z))||t.push(y)}}),{staticTris:t,leftTris:i,rightTris:r}}function Tw(n){let e=(r,o)=>{let s=r.map(a=>a[o]);return Math.max(...s)-Math.min(...s)},t=(r,o)=>{let s=1/0,a=-1/0,c=[];for(let u of r)if(o(u)){c.push(u);for(let d of u)s=Math.min(s,d.x),a=Math.max(a,d.x)}if(!c.length)return 0;let l=-(s+a)*.5;if(Math.abs(l)>1e-4)for(let u of c)for(let d of u)d.x+=l;return l};return{cornice:t(n,r=>r.every(o=>o.y>=vi.slabY[1]+.002)&&(e(r,"x")>.5||e(r,"z")>.5)),capitals:t(n,r=>r.every(o=>o.y>=.629&&o.y<=.845&&Math.abs(o.x)<.53)),steps:t(n,r=>r.every(o=>o.y<=-.7028&&o.z>=-.27))}}function vE(n,e){let t=e<0?1/0:-1/0;for(let i of n)for(let r of i)Math.abs(r.y-vi.ballY)<.07||(t=e<0?Math.min(t,r.x):Math.max(t,r.x));return t}function ME(n,e,t){let i=[],r=[];for(let o of n)(o.some(a=>t<0?a.x<e-1e-4:a.x>e+1e-4)?r:i).push(o);return{keep:i,medal:r}}function bE(n,e,t,i){let r=new ct;r.makeEmpty();for(let E of e)for(let M of E)r.expandByPoint(Rw.set(M.x,M.y,M.z));if(r.isEmpty())return;let o=r.getSize(new T),s=Math.min(o.x,o.y)*.5,a=Math.max(o.z,.02),c=(r.min.y+r.max.y)*.5,l=t<0?i.edgeL+i.leaves-vi.gap:i.edgeR+i.leaves+vi.gap,u=t*vi.pilasterInnerX,d=(l+u)*.5,h=vi.slabZ[1],f=h+a,g=28,x=E=>Array.from({length:g},(M,I)=>{let F=I/g*Math.PI*2;return new T(d+Math.cos(F)*s,c+Math.sin(F)*s,E)}),p=x(f),m=x(h),y=new T(d,c,f),_=new T(d,c,h),v=new T(0,0,1),C=new T(0,0,-1);for(let E=0;E<g;E++){let M=(E+1)%g;n.push([dt(y.x,y.y,y.z,v.x,v.y,v.z),dt(p[E].x,p[E].y,p[E].z,v.x,v.y,v.z),dt(p[M].x,p[M].y,p[M].z,v.x,v.y,v.z)]),n.push([dt(_.x,_.y,_.z,C.x,C.y,C.z),dt(m[M].x,m[M].y,m[M].z,C.x,C.y,C.z),dt(m[E].x,m[E].y,m[E].z,C.x,C.y,C.z)]);let I=new T(p[E].x-d,p[E].y-c,0).normalize(),F=new T(p[M].x-d,p[M].y-c,0).normalize();n.push([dt(m[E].x,m[E].y,m[E].z,I.x,I.y,I.z),dt(p[M].x,p[M].y,p[M].z,F.x,F.y,F.z),dt(p[E].x,p[E].y,p[E].z,I.x,I.y,I.z)]),n.push([dt(m[E].x,m[E].y,m[E].z,I.x,I.y,I.z),dt(m[M].x,m[M].y,m[M].z,F.x,F.y,F.z),dt(p[M].x,p[M].y,p[M].z,F.x,F.y,F.z)])}let w=f+a*.35,A=x(w).map(E=>E.sub(new T(d,c,0)).multiplyScalar(.55).add(new T(d,c,0))),L=new T(d,c,w);for(let E=0;E<g;E++){let M=(E+1)%g;n.push([dt(L.x,L.y,L.z,v.x,v.y,v.z),dt(A[E].x,A[E].y,A[E].z,v.x,v.y,v.z),dt(A[M].x,A[M].y,A[M].z,v.x,v.y,v.z)]);let I=new T(A[E].x-d,A[E].y-c,0).normalize(),F=new T(A[M].x-d,A[M].y-c,0).normalize(),te=new T(A[E].x,A[E].y,f),P=new T(A[M].x,A[M].y,f);n.push([dt(te.x,te.y,te.z,I.x,I.y,I.z),dt(A[M].x,A[M].y,A[M].z,F.x,F.y,F.z),dt(A[E].x,A[E].y,A[E].z,I.x,I.y,I.z)]),n.push([dt(te.x,te.y,te.z,I.x,I.y,I.z),dt(P.x,P.y,P.z,F.x,F.y,F.z),dt(A[M].x,A[M].y,A[M].z,F.x,F.y,F.z)])}}function Sw(n,e,t){let i=vE(n,-1),r=vE(e,1),o=ME(n,i,-1),s=ME(e,r,1);n.length=0,n.push(...o.keep),e.length=0,e.push(...s.keep);let a=[];t.leaves=-(i+r)*.5;let c={edgeL:i,edgeR:r,leaves:t.leaves};bE(a,o.medal,-1,c),bE(a,s.medal,1,c);for(let f of[n,e])for(let g of f)for(let x of g)x.x+=t.leaves;i+=t.leaves,r+=t.leaves;let l=1/0,u=-1/0;for(let f of[n,e])for(let g of f)for(let x of g)l=Math.min(l,x.z),u=Math.max(u,x.y);let d=i-vi.gap,h=r+vi.gap;return{edgeL:i,edgeR:r,backZ:l,top:u,openL:d,openR:h,medalTris:a,shifts:t}}function ww(n,e,t){let i=n,r=e,o=new ze,s=new ze;return o.name="Puerta_bcch_LeftPivot",s.name="Puerta_bcch_RightPivot",o.position.set(i,0,t),s.position.set(r,0,t),o.userData.openSign=1,s.userData.openSign=-1,{pivotL:o,pivotR:s}}function Aw(n,e){let t=vi.splay,i=e.openL,r=e.openR,[o,s]=vi.slabZ,[a,c]=vi.slabY,l=vi.slabX,u=(h,f,g,x)=>{let p=[h,f,g,x].map(y=>new T(...y)),m=new T().crossVectors(new T().subVectors(p[1],p[0]),new T().subVectors(p[2],p[0])).normalize();n.push([dt(p[0].x,p[0].y,p[0].z,m.x,m.y,m.z),dt(p[1].x,p[1].y,p[1].z,m.x,m.y,m.z),dt(p[2].x,p[2].y,p[2].z,m.x,m.y,m.z)],[dt(p[0].x,p[0].y,p[0].z,m.x,m.y,m.z),dt(p[2].x,p[2].y,p[2].z,m.x,m.y,m.z),dt(p[3].x,p[3].y,p[3].z,m.x,m.y,m.z)])},d=h=>{let f=h*l,g=h<0?i:r,x=g+h*t,p=[f,s],m=[g,s],y=[x,o],_=[f,o],v=(C,w)=>h<0?u([C[0],a,C[1]],[w[0],a,w[1]],[w[0],c,w[1]],[C[0],c,C[1]]):u([w[0],a,w[1]],[C[0],a,C[1]],[C[0],c,C[1]],[w[0],c,w[1]]);v(p,m),v(m,y),v(y,_),v(_,p),h<0?(u([p[0],c,p[1]],[m[0],c,m[1]],[y[0],c,y[1]],[_[0],c,_[1]]),u([_[0],a,_[1]],[y[0],a,y[1]],[m[0],a,m[1]],[p[0],a,p[1]])):(u([m[0],c,m[1]],[p[0],c,p[1]],[_[0],c,_[1]],[y[0],c,y[1]]),u([y[0],a,y[1]],[_[0],a,_[1]],[p[0],a,p[1]],[m[0],a,m[1]]))};d(-1),d(1),u([i-t,a,o],[r+t,a,o],[r,a,s],[i,a,s])}var TE=2e4,ou=new Z,Rw=new T;async function Cw(n,e,t,i){let r=async(o,s)=>{for(let a=0;a<o.length;a+=TE){let c=Math.min(a+TE,o.length);for(let l=a;l<c;l++){let u=o[l];for(let d=0;d<u.length;d++){let h=u[d];h.mask=mw(h,s,ou),h.r=ou.r,h.g=ou.g,h.b=ou.b}}c<o.length&&await In()}};await r(n,!1),await r(e,!0),await r(t,!0),await r(i,!0)}function su(n,e,t){if(!n)return[];let i=Array.isArray(n)?n:[n];return i.map((r,o)=>vw(r.geometry,i.length>1?`${e}_${o}`:e,t,r.material)).filter(Boolean)}async function Lw(n,e,t,i){let{staticTris:r,leftTris:o,rightTris:s,medalTris:a,leaves:c}=i,l=c.edgeL,u=c.edgeR,d=c.backZ,h=su(iu(r),"Puerta_bcch_frame","frame");await In();let f=su(iu(o,l,d),"Puerta_bcch_left_leaf","leaf");await In();let g=su(iu(s,u,d),"Puerta_bcch_right_leaf","leaf");await In();let x=su(iu(a),"Puerta_bcch_medals","medal");for(let p of h)n.add(p);for(let p of x)n.add(p);for(let p of f)e.add(p);for(let p of g)t.add(p);n.add(e,t)}async function Pw(n,e){let t=new vt;t.name="Puerta_bcch_Openable";let i=e.clone();i.x+=vi.axisX,n.updateMatrixWorld(!0);let{staticTris:r,leftTris:o,rightTris:s}=bw(n,i);await In();let a=Tw(r),c=Sw(o,s,a);Aw(r,c),await In(),await Cw(r,o,s,c.medalTris);let{pivotL:l,pivotR:u}=ww(c.edgeL,c.edgeR,c.backZ);return await Lw(t,l,u,{staticTris:r,leftTris:o,rightTris:s,medalTris:c.medalTris,leaves:c}),t.add(l,u),Jf=l,Qf=u,t.userData.bcchDoor={hingeL:c.edgeL,hingeR:c.edgeR,hingeZ:c.backZ,edgeL:c.edgeL,edgeR:c.edgeR,leafTop:c.top,openL:c.openL,openR:c.openR,shifts:a},t}var sp="puerta-v7b-fix.glb";console.info("[puerta] cargando GLB \u2192",sp,"\xB7 build","2026-12-29T17:00");var yv=Promise.resolve();Up.load(sp,n=>{let t=new ct().setFromObject(n.scene).getCenter(new T);yv=Pw(n.scene,t).then(i=>{i.visible=!1,Mo=i,zS(i),Un.add(i),ni.vis=-1,ni.colorT=-1,ni.crossT=-1,ni.scatter=-1,ni.exitT=-1,ni.fade=-1,it.visible=!0})},void 0,n=>{console.warn("No se pudo cargar "+sp+"; se usa la puerta procedural:",n)});var Dw=new Ca,yo=Y.coin,Af=-1,Ev=0,vv=0,Ka=0,js=0,Mv=0,bv=0,ku=!1,ap=0,cp=0,Lu=0,Pu=0;function Fp(n,e){let t=di();Ev=n/t.width*2-1,vv=e/t.height*2-1,ku&&(Lu+=(n-ap)*.005,Pu+=(e-cp)*.005,ap=n,cp=e)}function Gu(n,e){ku=!0,ap=n,cp=e,Xs===1&&(document.body.style.cursor="grabbing")}function Vu(){ku=!1,document.body.style.cursor==="grabbing"&&(document.body.style.cursor="")}var Op=n=>!!(n.target&&n.target.closest&&n.target.closest("a, button, .signal-card, #quotePanel, #timelineContainer, .closing-cta, .jargon-term, .voice-explorer, .voice-card, .voice-detail, .voice-profile-panel"));window.addEventListener("pointermove",n=>{n.pointerType==="touch"||Op(n)||(Mv=n.clientX,bv=n.clientY,Fp(n.clientX,n.clientY))});var Gr=null;window.addEventListener("pointerdown",n=>{if(!Op(n)){if(n.pointerType==="touch"){Gr={id:n.pointerId,x:n.clientX,y:n.clientY,at:performance.now()};return}Gu(n.clientX,n.clientY,n)}});window.addEventListener("pointerup",n=>{if(Gr&&n.pointerType==="touch"&&n.pointerId===Gr.id){let e=n.clientX-Gr.x,t=n.clientY-Gr.y,i=e*e+t*t<100&&performance.now()-Gr.at<600;Gr=null,i&&!Op(n)&&Gu(n.clientX,n.clientY,n)}Vu()});window.addEventListener("pointercancel",()=>{Gr=null,Vu()});window.addEventListener("blur",Vu);document.addEventListener("visibilitychange",Vu);var au=new T,fi=(window.QUOTES||[]).slice(),Hi=new vt;ot.add(Hi);var Tv=Math.max(fi.length,0),Mi=Tv||1,Eu=new Float32Array(Mi*3),Hs=new Float32Array(Mi*3),zs=new Float32Array(Mi*3),ks=new Float32Array(Mi*3),Gs=new Float32Array(Mi*3),Pn=new Float32Array(Mi*3),SE=new Int16Array(Mi),wE=new Int16Array(Mi),Xr=Y.room?.swarm??{},yi=Y.door?.funnel??null,Du=yi?new Float32Array(Mi*2):null,Oi=yi?new T:null,AE=yi?new Ee:null,RE=new T,Rf=new Float32Array(Mi).fill(1),Bp=new Z(16766826),Hp=new Z(9090296),zp=new Z(13620964);function kp(n,e){if(!e||e===1)return n;let t=.299*n.r+.587*n.g+.114*n.b;return new Z(U.clamp(t+(n.r-t)*e,0,1),U.clamp(t+(n.g-t)*e,0,1),U.clamp(t+(n.b-t)*e,0,1))}var Iw=kp(Bp,Xr.chroma),Uw=kp(Hp,Xr.chroma),Nw=kp(zp,Xr.chroma);for(let n=0;n<Mi;n++){let e=fi[n],t=e?e.label:"neutral",i=Nw;t==="hawkish"?i=Iw:t==="dovish"&&(i=Uw),Pn[n*3+0]=i.r,Pn[n*3+1]=i.g,Pn[n*3+2]=i.b;let r=n/Mi*Math.PI*2+(At(n,1)-.5)*.5,o=2.1+At(n,2)*1.5,s=(At(n,3)-.5)*1.6,a=Math.cos(r)*o,c=s,l=Math.sin(r)*o;Hs[n*3+0]=a,Hs[n*3+1]=c,Hs[n*3+2]=l,Eu[n*3+0]=a,Eu[n*3+1]=c,Eu[n*3+2]=l;let u=At(n,4)*Math.PI*2,d=3.8+At(n,5)*5.5;zs[n*3+0]=Math.cos(u)*d,zs[n*3+1]=(At(n,6)-.5)*6.5,zs[n*3+2]=(At(n,7)-.5)*4.5-1,yi&&(Du[n*2]=(yi.cx??0)+(At(n,8)-.5)*2*(yi.halfW??.42),Du[n*2+1]=(yi.cy??1.3)+(At(n,9)-.5)*2*(yi.halfH??.85))}var cr=Ia();if(cr){let n=r=>Number(r).toLocaleString("es-CL"),e=Kl(),t=e?(cr.neutral/e*100).toFixed(1).replace(".",","):null,i={filas:n(cr.filas),filasValidas:e?n(e):null,relevantesAnalizables:cr.relevantesAnalizables==null?null:n(cr.relevantesAnalizables),irrelevantesAnalizables:cr.irrelevantesAnalizables==null?null:n(cr.irrelevantesAnalizables),reuniones:n(cr.reuniones),actores:n(cr.actores),anios:String(Mf.length),neutralPct:t?`${t}\u2009%`:null};document.querySelectorAll("[data-corpus-stat]").forEach(r=>{let o=i[r.dataset.corpusStat];o&&(r.textContent=o)})}function Fw(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.85)"),t.addColorStop(.7,"rgba(255,255,255,0.2)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle="#fff",e.fillRect(0,0,64,64),e.globalCompositeOperation="destination-in",e.fillStyle=t,e.fillRect(0,0,64,64);let i=new po(n);return i.colorSpace=Qe,i}var Cf=null;function Wu(){return Cf||(Cf=Fw()),Cf}var hr=new Ge;hr.setAttribute("position",new Re(Eu,3));hr.setAttribute("color",new Re(new Float32Array(Pn),3));hr.boundingSphere=new Et(new T,12);var Sv=.14,Gp=new tr({size:Sv,sizeAttenuation:!0,vertexColors:!0,map:Wu(),transparent:!0,alphaTest:.06,opacity:.82,blending:pr,depthTest:!0,depthWrite:!1,fog:!1}),wv=new wn(hr,Gp);Hi.add(wv);var Br={roomWarm:-1,voiceFocusMix:-1,quoteStageMix:-1,focusName:null,activeQuoteIndex:-1},Ei=Y.room?.orbit??{},Ao=Math.max(0,Ei.count??12),Ro=Math.max(2,Ei.trail??58),rc=Ao*Ro,lp=[];{let n={hawkish:[],dovish:[],neutral:[]};fi.forEach((t,i)=>{let r=["hawkish","dovish","neutral"].includes(t?.label)?t.label:"neutral";n[r].push(i)});let e=["hawkish","dovish","neutral"];for(let t=0;lp.length<Ao&&t<Ao*3;t++){let i=n[e[t%3]];if(!i.length)continue;let r=Math.floor(t/3),o=i[Math.round((r+.5)*(i.length/Math.max(1,Math.ceil(Ao/3))))%i.length];o!=null&&lp.push(o)}}var tn=new vt;tn.name="roomOrbitals";tn.position.set(Y.room?.figure?.x??0,0,Y.room?.figure?.z??-4.8);tn.visible=!1;ot.add(tn);var Lo=lp.map((n,e)=>{let t=Ei.minRadius??.46,i=t+At(e,11)*((Ei.maxRadius??.95)-t),r=U.degToRad((At(e,12)-.5)*2*(Ei.tilt??34));return{quoteIndex:n,radius:i,ecc:.86+At(e,13)*.26,y:(Ei.minY??.26)+At(e,14)*((Ei.maxY??1.14)-(Ei.minY??.26)),tilt:r,node:At(e,15)*Math.PI*2,phase:At(e,16)*Math.PI*2,speed:(Ei.speed??.24)/Math.pow(i/.6,1.15)*(At(e,17)>.5?1:-1),bob:.05+At(e,18)*.07}}),vu=new Float32Array(rc*3),Mu=new Float32Array(rc*3),up=new Float32Array(rc),dp=new Float32Array(rc),Av=new Float32Array(rc);Lo.forEach((n,e)=>{let t=fi[n.quoteIndex],i=["hawkish","dovish","neutral"].includes(t?.label)?t.label:"neutral",r=i==="hawkish"?Bp:i==="dovish"?Hp:zp,o=i==="neutral"?Ei.neutralDim??.78:1;for(let s=0;s<Ro;s++){let a=e*Ro+s;if(Mu[a*3+0]=r.r*o,Mu[a*3+1]=r.g*o,Mu[a*3+2]=r.b*o,Av[a]=e,s===0)up[a]=Ei.headSize??.175,dp[a]=1;else{let c=1-(s-1)/Math.max(1,Ro-2);up[a]=(Ei.tailSize??.095)*(.34+.66*c),dp[a]=Math.pow(c,1.65)*.72}}});var Zr=new Ge;Zr.setAttribute("position",new Re(vu,3));Zr.setAttribute("aColor",new Re(Mu,3));Zr.setAttribute("aSize",new Re(up,1));Zr.setAttribute("aFade",new Re(dp,1));Zr.setAttribute("aOwner",new Re(Av,1));Zr.boundingSphere=new Et(new T(0,.7,0),2.4);var Po=new ri({uniforms:{uMap:{value:Wu()},uOpacity:{value:0},uScale:{value:450},uFocus:{value:-1}},vertexShader:`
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
  `,transparent:!0,depthTest:!0,depthWrite:!1,blending:pr}),Vp=new wn(Zr,Po);Vp.frustumCulled=!1;tn.add(Vp);var jr=110,$r=new Ge,Eo=new Float32Array(jr*3),bu=new Float32Array(jr*3),hp=new Float32Array(jr),fp=new Float32Array(jr);for(let n=0;n<jr;n++){let e=Bp;if(bu[n*3]=e.r,bu[n*3+1]=e.g,bu[n*3+2]=e.b,n===0)hp[n]=.17,fp[n]=1;else{let t=1-(n-1)/Math.max(1,jr-2);hp[n]=.095*(.34+.66*t),fp[n]=Math.pow(t,1.7)*.7}}$r.setAttribute("position",new Re(Eo,3));$r.setAttribute("aColor",new Re(bu,3));$r.setAttribute("aSize",new Re(hp,1));$r.setAttribute("aFade",new Re(fp,1));$r.setAttribute("aOwner",new Re(new Float32Array(jr).fill(-99),1));$r.boundingSphere=new Et(new T(0,1,0),14);var qr=Po.clone();qr.uniforms.uMap.value=Wu();qr.uniforms.uOpacity.value=0;qr.uniforms.uFocus.value=-1;var Na=document.getElementById("heraldBloom"),Ow=document.getElementById("heraldCompanionNeutral"),Bw=document.getElementById("heraldCompanionDovish"),bo=new T,Lf=document.querySelector("#stagePipeline .pipe-header h2 em"),Pf=document.querySelector("#stagePipeline .demo-mark--hawk"),Za=new wn($r,qr);Za.frustumCulled=!1;Za.visible=!1;ot.add(Za);var zr=28;function CE(n,e){let t=new Ge,i=new Float32Array(zr*3),r=new Float32Array(zr*3),o=new Float32Array(zr),s=new Float32Array(zr),a=new Float32Array(zr).fill(-99);for(let u=0;u<zr;u++){let d=1-u/Math.max(1,zr-1),h=u*3;r[h]=n.r,r[h+1]=n.g,r[h+2]=n.b,o[u]=u===0?.23:.085*(.35+.65*d),s[u]=u===0?1.2:Math.pow(d,1.6)*.78}t.setAttribute("position",new Re(i,3)),t.setAttribute("aColor",new Re(r,3)),t.setAttribute("aSize",new Re(o,1)),t.setAttribute("aFade",new Re(s,1)),t.setAttribute("aOwner",new Re(a,1)),t.boundingSphere=new Et(new T,16);let c=Po.clone();c.uniforms.uMap.value=Wu(),c.uniforms.uOpacity.value=0,c.uniforms.uFocus.value=-1;let l=new wn(t,c);return l.frustumCulled=!1,l.visible=!1,ot.add(l),{geometry:t,material:c,points:l,positions:i,head:new T,trail:new T,bloomEl:e,offset:{x:0,y:0,z:0,opacity:0},trailOffset:{x:0,y:0,z:0,opacity:0}}}var Hw=[CE(zp,Ow),CE(Hp,Bw)],Wa=0,Yr=0,pp=new T,cu=new T,lr=new T,Rv=new T,mp=new T,Cv=new T,$a=new T,lu=new T,Is=new T,LE=new T,Co=new T,Vs=new T,Ja=new T,Lv={x:0,y:0,z:0},Df={title:{x:0,y:0},evidence:{x:0,y:0}},uu=.25,Iu=!1;function gp(n,e){let t=U.clamp(n,0,1);if(t<=uu){let i=U.smoothstep(t/uu,0,1),r=mf(i,pp,Cv,$a);lu.set(r.x,r.y,r.z)}else{let i=U.smoothstep((t-uu)/(1-uu),0,1),r=mf(i,$a,mp,Is);lu.set(r.x,r.y,r.z)}return lu.add(_f(t,Lv)),e.copy(lu)}function PE(n,e){Hw.forEach((t,i)=>{let r=yf(n,i,t.offset);if(r.opacity<=.005||e<=.005){t.points.visible=!1,t.material.uniforms.uOpacity.value=0,t.bloomEl&&(t.bloomEl.style.opacity="0");return}t.head.copy(lr).addScaledVector(Vs,r.x).addScaledVector(Ja,r.y).addScaledVector(Co,r.z);for(let o=1;o<zr;o++){let s=Ef(n,o*.0015,Us),a=gf(s*.95);gp(a,t.trail);let c=yf(s,i,t.trailOffset);t.trail.addScaledVector(Vs,c.x).addScaledVector(Ja,c.y).addScaledVector(Co,c.z);let l=o*3;t.positions[l]=t.trail.x,t.positions[l+1]=t.trail.y,t.positions[l+2]=t.trail.z}if(t.positions[0]=t.head.x,t.positions[1]=t.head.y,t.positions[2]=t.head.z,t.geometry.attributes.position.needsUpdate=!0,t.material.uniforms.uOpacity.value=e*r.opacity,t.material.uniforms.uScale.value=qr.uniforms.uScale.value,t.points.visible=t.material.uniforms.uOpacity.value>.01,t.bloomEl){bo.copy(t.head).project(Se);let o=(bo.x*.5+.5)*innerWidth,s=(.5-bo.y*.5)*innerHeight;t.bloomEl.style.transform=`translate3d(${o.toFixed(1)}px, ${s.toFixed(1)}px, 0) scale(${(.78+r.opacity*.22).toFixed(3)})`,t.bloomEl.style.opacity=(e*r.opacity*.72).toFixed(3)}})}var Mn=0,Rs=0,To=1,Us=1,If=null,zw=.3,Uf=new ct,Qi=new T,du=new T,DE=new T(0,.1,1.9),Cs=new T,IE=.36;function UE(){return 4.8}var Pv=0;function Wp(){if(St)return 1;let n=document.getElementById("methodDemo");if(!n)return 1;let e=n.getBoundingClientRect(),t=e.top+window.scrollY+(e.height-window.innerHeight);return U.smoothstep(window.scrollY-t,window.innerHeight*1.3,window.innerHeight*1.7)}function Qa(){return St?0:U.smoothstep(Mn,.84,.95)*(1-Wp())}function xp(n){let e=Tt?.figures?.get("balanza");return e?.root&&(Uf.setFromObject(e.root),!Uf.isEmpty())?(Uf.getCenter(n),n.y-=Pv,n):n.set(Y.room?.figure?.x??0,1.9,Y.room?.figure?.z??-4.8)}var NE=new T(-.14,.89,.125),kw=new T(-.24,.666,.07),Gw=new T(-.06,.666,.07),FE=.14,Vw=.12,Ww=.925,Dv=0,Bi=null,Xw={H:{a:[1,.98,.86],b:[1,.84,.42],c:[1,.56,.16],base:[0,0,0],glow:[1,.72,.32]},D:{a:[.85,.95,1],b:[.4,.7,1],c:[.08,.3,.95],base:[0,0,0],glow:[.2,.5,1]}},qw=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,Yw=`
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
  }`;function jw(n){let e=Xw[n],t=new ri({vertexShader:qw,fragmentShader:Yw,uniforms:{uTime:{value:0},uOpacity:{value:0},uA:{value:new T(...e.a)},uB:{value:new T(...e.b)},uC:{value:new T(...e.c)},uBase:{value:new T(...e.base)},uGlow:{value:new T(...e.glow)}},transparent:!0,depthWrite:!1,blending:lc,blendEquation:rn,blendSrc:Do,blendDst:Do,blendSrcAlpha:uc,blendDstAlpha:Do});return new Ce(new Rr(.15,.24),t)}function Kw(n,e,t=1/0){let i=n.index?n.toNonIndexed():n,r=["position","normal","color"].filter(c=>i.attributes[c]),o={scale:{},sword:{},top:{}};r.forEach(c=>{o.scale[c]=[],o.sword[c]=[],o.top[c]=[]});let s=i.attributes.position;for(let c=0;c<s.count;c+=3){let l=(s.getX(c)+s.getX(c+1)+s.getX(c+2))/3,u=(s.getY(c)+s.getY(c+1)+s.getY(c+2))/3,d=l>=e?o.sword:u>t?o.top:o.scale;for(let h=0;h<3;h++)r.forEach(f=>{let g=i.attributes[f];for(let x=0;x<g.itemSize;x++)d[f].push(g.array[(c+h)*g.itemSize+x])})}let a=c=>{let l=new Ge;return r.forEach(u=>{let d=i.attributes[u];l.setAttribute(u,new Xe(c[u],d.itemSize))}),l};return{scale:a(o.scale),sword:a(o.sword),top:a(o.top)}}function Zw(n){let e=n.getObjectByName("mesh_0_1");if(!e?.geometry?.attributes?.position)return null;let t=e.parent,{scale:i,sword:r,top:o}=Kw(e.geometry,Vw,Ww),s=new Ce(i,e.material),a=new Ce(r,e.material),c=new Ce(o,e.material);[s,a,c].forEach(d=>{d.position.copy(e.position),d.quaternion.copy(e.quaternion),d.scale.copy(e.scale)}),t.remove(e),t.add(a),t.add(c),t.add(s);let l=new vt;l.position.copy(NE),t.add(l),l.attach(s);let u=(d,h,f=0)=>{let g=jw(h);return g.position.copy(d).sub(NE).add(new T(f,.12,.05)),l.add(g),{mesh:g,phase:Math.random()*10}};return{pivot:l,flames:[u(kw,"H"),u(Gw,"D",-.025)],angle:0,vel:0,last:performance.now()/1e3}}function $w(){let n=Tt?.figures?.get("balanza");if(!n?.root||!Bi&&(Bi=Zw(n.root),!Bi))return;let e=performance.now()/1e3,t=Math.min(.05,Math.max(0,e-Bi.last));Bi.last=e;let i=Dv,r=St?0:i===1?FE:i===2?-FE:0,o=24,s=2*.7*Math.sqrt(o);Bi.vel+=(o*(r-Bi.angle)-s*Bi.vel)*t,Bi.angle+=Bi.vel*t,Bi.pivot.rotation.z=Bi.angle;let a=[i===1||i===3?1:0,i===2||i===3?1:0];Bi.flames.forEach((c,l)=>{let u=e+c.phase,d=.92+.06*Math.sin(u*11.7)+.03*Math.sin(u*23.1),h=c.mesh.material.uniforms;h.uTime.value=u;let f=l===1?.9:.8;h.uOpacity.value+=(a[l]*f*d-h.uOpacity.value)*.15,c.mesh.visible=h.uOpacity.value>.003})}function Jw(){return St?0:U.smoothstep(Mn,.84,.95)*(1-U.smoothstep(Yr,.9,1))}function Qw(n){n>.001?Se.setViewOffset(innerWidth,innerHeight,-n*innerWidth,0,innerWidth,innerHeight):Se.view&&Se.view.enabled&&Se.clearViewOffset()}function eA(n){let e=St?0:U.smoothstep(n,.08,.62),t=zw*e;["soporte","balanza"].forEach(i=>{let r=Tt?.figures?.get(i);r?.root&&(r.root.rotation.y=t)})}function tA(){xp(Qi),Is.copy(Qi),Is.z+=.18,Is.y+=.02,mp.copy($a).lerp(Is,.5);let n=Math.min($a.distanceTo(Is)*.16,.55);mp.addScaledVector(Se.up,n)}function iA({time:n}){if(St||If===null)Mn=Wa,Rs=0;else{let p=U.clamp(n-If,0,.05),m=7,y=m*m*(Wa-Mn)-2*m*Rs;Rs+=y*p,Mn+=Rs*p}Rs<-.001?To=Us=-1:Rs>.001&&(To=Us=1),If=n;let e=Mn;eA(e),To<0?Us=-1:Us=1;let t=St?{header:1,evidence:1,camera:0,zoom:0}:$l(e);if(Lf&&Lf.style.setProperty("--sig",t.header.toFixed(3)),Pf&&Pf.style.setProperty("--herald-lit",t.evidence.toFixed(3)),St||e<=5e-4||e>=.9995&&Yr>=.999){Za.visible=!1,qr.uniforms.uOpacity.value=0,Na&&(Na.style.opacity="0"),Iu=!1,PE(0,0);return}let i=U.clamp(e/.9,0,1),r=gf(e*(.9/.86)),o=Tt?Tt.group.position:null,s=(Y.room?.figure?.x??0)+(o?o.x:0),a=.78+(o?o.y:0),c=Y.room?.figure?.z??-4.8;pp.set(s+.16,a,c-.42),Cv.set(s+.28,a+.38,c-.24),$a.set(s+.82,a+.16,c+.34);let l={x:innerWidth/2,y:innerHeight*.62},u=Lf?.getBoundingClientRect(),d=Pf?.getBoundingClientRect();Object.assign(Df.title,vf(u,l)),Object.assign(Df.evidence,vf(d,Df.title)),tA(),gp(r,lr),bo.copy(lr).project(Se),Co.copy(Se.getWorldDirection(Co)).normalize(),Vs.setFromMatrixColumn(Se.matrixWorld,0).normalize(),Ja.setFromMatrixColumn(Se.matrixWorld,1).normalize(),Rv.subVectors(lr,pp),Iu=!0;for(let p=1;p<jr;p++){let m=Ef(r,p*.0017,Us);gp(m,cu);let y=p*3;Eo[y]=cu.x,Eo[y+1]=cu.y,Eo[y+2]=cu.z}Eo[0]=lr.x,Eo[1]=lr.y,Eo[2]=lr.z,$r.attributes.position.needsUpdate=!0;let h=U.smoothstep(i,0,.06),f=1-U.smoothstep(Yr,.88,1);qr.uniforms.uOpacity.value=h*f,Za.visible=h*f>.01,PE(Yy(e),h*f);let g=U.lerp(.6,1,U.smoothstep(i,0,.2)),x=1-.8*U.smoothstep(r,.55,1);if(qr.uniforms.uScale.value=Po.uniforms.uScale.value*g*x,Na){bo.copy(lr).project(Se);let p=(bo.x*.5+.5)*innerWidth,m=(.5-bo.y*.5)*innerHeight,y=_f(e,Lv),_=(1-.88*U.smoothstep(e,.84,.92))*(1+Math.hypot(y.x,y.z)*.55);Na.style.transform=`translate3d(${p.toFixed(1)}px, ${m.toFixed(1)}px, 0) scale(${_.toFixed(3)})`;let v=Math.pow(U.smoothstep(i,.45,1),1.3)*(1-U.smoothstep(Yr,.88,1))*(1-.85*U.smoothstep(e,.84,.92));Na.style.opacity=(v*.3).toFixed(3)}}function Uu(){if(!je)return;let n=je.getSize(new _e);Po.uniforms.uScale.value=n.y*je.getPixelRatio()*.5}Uu();var hu=new T;function nA(n,e,t){let i=n.phase+n.speed*e,r=n.node+(Ei.precession??.028)*e,o=Math.cos(i)*n.radius,s=Math.sin(i)*n.radius*n.ecc,a=Math.cos(n.tilt),c=Math.sin(n.tilt),l=-s*c,u=s*a,d=Math.cos(r),h=Math.sin(r);return t.set(o*d+u*h,n.y+l+Math.sin(e*.5+n.phase)*n.bob,-o*h+u*d),t}var Iv=0;function rA(n,e){if(Iv=e,Po.uniforms.uOpacity.value=e*(Ei.opacity??.95),sA(e>.35&&Ao>0),e<.004||Ao===0){tn.visible=!1;return}tn.visible=!0;let t=Ei.trailStep??.07;for(let i=0;i<Ao;i++){let r=Lo[i];for(let o=0;o<Ro;o++){nA(r,n-o*t,hu);let s=(i*Ro+o)*3;vu[s]=hu.x,vu[s+1]=hu.y,vu[s+2]=hu.z}}Zr.attributes.position.needsUpdate=!0}var Ws=document.getElementById("roomVoiceNav"),OE=document.getElementById("roomVoiceNavList"),BE=null,Nu=!1;function oA(){if(!Ws||!OE||Lo.length===0)return;let n=document.createDocumentFragment();Lo.forEach((e,t)=>{let i=fi[e.quoteIndex];if(!i)return;let r=document.createElement("li");r.className="room-voice-nav-item";let o=document.createElement("button");o.type="button",o.className="room-voice-btn",o.dataset.quoteIndex=String(e.quoteIndex),o.dataset.tone=i.label||"neutral";let s=i.participant||"Participante an\xF3nimo",a=i.formatted_date||i.date||(i.year?"A\xF1o "+i.year:"fecha no especificada"),c=i.label||"neutral";o.appendChild(document.createTextNode(s));let l=document.createElement("span");l.className="room-voice-meta",l.textContent=`${a} \xB7 ${c}`,o.appendChild(l),o.setAttribute("aria-label",`${s}, ${a}, tono ${c}. Abrir la cita.`),o.addEventListener("focus",()=>{Nu||(of(e.quoteIndex),Ks())}),o.addEventListener("click",()=>{Ts(e.quoteIndex),xo.card=o,oc(e.quoteIndex,o.getBoundingClientRect());let u=document.getElementById("quotePanelClose");u&&u.focus({preventScroll:!0})}),r.appendChild(o),n.appendChild(r)}),OE.appendChild(n),Ws.addEventListener("focusout",e=>{Nu||Ws.contains(e.relatedTarget)||Xl()||(sf(),Ks())})}function sA(n){!Ws||n===BE||(BE=n,!n&&Ws.contains(document.activeElement)&&document.activeElement.blur(),Ws.hidden=!n)}oA();function aA(){if(typeof Fr.index!="number"||Fr.index<0)return-1;for(let n=0;n<Lo.length;n++)if(Lo[n].quoteIndex===Fr.index)return n;return-1}var Tu=new La,Nf=new _e,Ff=new T;function cA(n=1){let e=Y.interaction?.hoverRadius??.075,t=Hi.scale?.x||1;Tu.params.Points.threshold=e*t*n}function Uv(n,e,t=1){if(!Tv)return-1;let i=di();cA(t),Nf.x=n/i.width*2-1,Nf.y=-(e/i.height)*2+1,Tu.setFromCamera(Nf,Se);let r=Tu.intersectObject(wv,!1),o=Iv>.35&&tn.visible?Tu.intersectObject(Vp,!1):[];if(r.length===0&&o.length===0)return-1;let s=-1,a=1/0,c=(l,u)=>{Ff.copy(l.point).project(Se);let d=(Ff.x*.5+.5)*i.width,h=(-Ff.y*.5+.5)*i.height,f=d-n,g=h-e,x=f*f+g*g;x<a&&(a=x,s=u)};for(let l=0;l<r.length;l++)c(r[l],r[l].index);for(let l=0;l<o.length;l++){let u=Math.floor(o[l].index/Ro),d=Lo[u]?.quoteIndex;d!=null&&c(o[l],d)}return s}function lA(){let n=document.getElementById("quotePanel");if(!n)return;let e=Nr(),t=Math.max(180,e.height-24);n.style.maxHeight=`${t}px`,n.classList.remove("is-compact","is-ultra-compact"),n.scrollHeight>t&&n.classList.add("is-compact"),n.scrollHeight>t&&n.classList.add("is-ultra-compact")}function Nv(n){let e=document.getElementById("quotePanel");if(!e)return;lA();let t=Nr(),i=e.offsetWidth||t.width*.38,r=e.offsetHeight||t.height*.34,o=Math.max(12,Math.min(t.width,t.height)*.025),s=Math.max(10,Math.min(t.width,t.height)*.018),a=U.clamp(n&&typeof n.x=="number"?n.x:Mv,0,t.width),c=U.clamp(n&&typeof n.y=="number"?n.y:bv,0,t.height),l=[{name:"right",left:a+s,top:c-r/2},{name:"left",left:a-i-s,top:c-r/2},{name:"below",left:a-i/2,top:c+s},{name:"above",left:a-i/2,top:c-r-s}],u=g=>g.left>=o&&g.top>=o&&g.left+i<=t.width-o&&g.top+r<=t.height-o,d=l.find(u)||l.map(g=>({...g,overflow:Math.max(0,o-g.left)+Math.max(0,o-g.top)+Math.max(0,g.left+i-t.width+o)+Math.max(0,g.top+r-t.height+o)})).sort((g,x)=>g.overflow-x.overflow)[0],h=U.clamp(d.left,o,Math.max(o,t.width-i-o)),f=U.clamp(d.top,o,Math.max(o,t.height-r-o));e.style.left=`${h}px`,e.style.top=`${f}px`,e.style.right="auto",e.style.bottom="auto",e.dataset.placement=d.name}function oc(n,e){let t=fi[n];if(!t)return;Fr.index=n,document.getElementById("qpWho").textContent=t.participant||"Participante an\xF3nimo";let i=document.getElementById("qpTag");i.textContent=(t.label||"neutral").charAt(0).toUpperCase()+(t.label||"neutral").slice(1),i.className="tag "+(t.label||"neutral"),document.getElementById("qpWhen").textContent=t.formatted_date||t.date||"Fecha no especificada",document.getElementById("qpText").textContent=Ss(t.text||"Sin texto disponible"),document.getElementById("qpYear").textContent=t.year?"A\xF1o "+t.year:"A\xF1o no especificado";let r=document.getElementById("qpScore");if(r){let d=typeof t.score=="number"?t.score:null;if(d==null)r.style.display="none";else{r.style.display="flex";let h=document.getElementById("qpScoreBar"),f=U.clamp(Math.abs(d),0,1)*50;h.style.width=f.toFixed(0)+"%",h.parentElement.classList.toggle("negative",d<0),h.parentElement.classList.toggle("positive",d>0),h.parentElement.classList.toggle("neutral",d===0),document.getElementById("qpScoreVal").textContent=d.toFixed(2)}}let o=document.getElementById("qpSource");o&&(t.source?(o.hidden=!1,o.href=t.source):(o.hidden=!0,o.removeAttribute("href")));let s=document.getElementById("quotePanel"),a=t.label||"neutral",c=typeof t.score=="number"?t.score:0,l=a==="hawkish"?"var(--color-gold)":a==="dovish"?"var(--color-dovish)":"rgba(223, 229, 240, 0.96)",u=1.9+Math.min(Math.abs(c),1)*1.4;s.dataset.tone=a,s.style.setProperty("--quote-border-color",l),s.style.setProperty("--quote-border-width",`${u.toFixed(2)}px`),s.hidden=!1,s.setAttribute("aria-hidden","false"),s.classList.add("visible"),Nv(e),xo.card&&document.activeElement===xo.card&&document.getElementById("quotePanelClose").focus({preventScroll:!0})}var HE=!1,zE=0,Of=null;function Ks(){let n=Oy();n>=0?oc(n):$s()}function uA(n,e){if(!ur.classList.contains("visible"))return!1;let t=ur.getBoundingClientRect();return n>=t.left&&n<=t.right&&e>=t.top&&e<=t.bottom}function dA(n,e){let t=performance.now();if(t-zE<32)return;zE=t;let i=Uv(n,e),r=i>=0;if(r!==HE&&(HE=r),!Xl())if(r){if(uA(n,e)||i===Ai.hover&&Ai.hover>=0)return;Of&&clearTimeout(Of),Of=setTimeout(()=>{of(i),Ks()},Y.interaction?.hoverDelayMs??90)}else Ai.hover>=0?(sf(),Ks()):ur.classList.contains("visible")&&$s()}var hA=Fp;Fp=function(n,e){hA(n,e),dA(n,e)};var fA=Gu;Gu=function(n,e,t){let i=Uv(n,e,t?.pointerType==="touch"?Y.interaction?.touchRadiusMul??2.2:1);if(i>=0){Ts(i),oc(i);return}Xl()&&$s(),fA(n,e)};var pi=0,Fv=0,Vr=1,hi=1,jt=1,pA=["voices","timeline"],_p={voices:0,timeline:0},Kr={voices:0,timeline:0},Ov=!1,Bf=(n,e)=>{n in _p&&(_p[n]=U.clamp(Number(e)||0,0,1))},Ot=Y.door&&Y.door.transition==="doorway"?"doorway":"classic";Ot==="classic"&&document.body.classList.add("mode-classic");var Ft=0,Hf=1,yp=0,kE=0,Fn=0,So=0,Hr=new T(0,.7,0),Bv=new T(Y.door?.roomLook?.x??0,Y.door?.roomLook?.y??.45,Y.door?.roomLook?.z??-2),GE=document.getElementById("roomTitle"),mA=new pt,Su=new ct,VE=new T,fu=Y.door?.roomLook?.y??.45,Xp=!0;function WE(n){let{width:e,height:t}=di(),i=mA;return i.fov=Y.camera.fov,i.aspect=e/t,i.near=.1,i.far=100,i.position.set(Y.camera.x,Y.door?.roomCamY??.62,Y.door?.roomCamZ??-.5),i.up.set(0,1,0),i.lookAt(Y.door?.roomLook?.x??0,n,Y.door?.roomLook?.z??-2),i.updateMatrixWorld(!0),i.updateProjectionMatrix(),VE.set(Y.room?.figure?.x??0,Su.min.y,Y.room?.figure?.z??-4.8).project(i),(1-VE.y)*.5*t}function gA(){if(Xp=!1,!Tt||!GE)return;let n=Tt.figures.get("soporte")?.root;if(!n)return;let e=Tt.group,t=e.scale.x,i=e.position.y;if(e.scale.setScalar(1),e.position.y=0,e.updateMatrixWorld(!0),Su.setFromObject(n),e.scale.setScalar(t),e.position.y=i,e.updateMatrixWorld(!0),Su.isEmpty()||!Number.isFinite(Su.min.y))return;let{height:r}=di(),o=GE.offsetTop;if(!Number.isFinite(o)||o<=0)return;let s=o-Math.max(24,r*(Rn.gapRatio??.045)),a=fu,c=fu+.15,l=WE(a),d=(WE(c)-l)/(c-a);!Number.isFinite(d)||Math.abs(d)<1||(Bv.y=U.clamp(a+(s-l)/d,fu-.7,fu+.35))}var XE=new T(0,Ns,0),qE=new T,Ls=[{id:"hero",pos:[0,.72,7.15],look:[0,.95,-.25]},{id:"stageObjective",pos:[0,.7,4.45],look:[0,.78,-.55]},{id:"stagePipeline",pos:[1.5,.8,4.9],look:[0,.66,0]},{id:"stageResults",pos:[0,.66,5.55],look:[0,.7,0]},{id:"stageVoices",pos:[1.1,.74,5.2],look:[0,.68,0]},{id:"stageClosing",pos:[0,.6,5.8],look:[0,.7,0]}],Cn=[];function Hv(){if(!0){let i=Y.coin.baseY;Y.camera.y=i+.38,Ls[0].pos=[0,Y.camera.y,Y.camera.z],Ls[0].look=[0,i,0];let r=Y.door.approachCamY??.62,o=Y.door.approachCamZ??Y.camera.z;Ls[1].pos=[0,r,o],Ls[1].look=[0,r,0]}let n=document.documentElement.scrollHeight-window.innerHeight,e=[],t=Ls.length;for(let i=0;i<t;i++){let r=Ls[i],o=document.getElementById(r.id),s;if(o&&n>0){let a=o.getBoundingClientRect(),c=a.top+window.scrollY+a.height/2;s=U.clamp((c-window.innerHeight*.5)/n,0,1)}else s=t>1?i/(t-1):0;if(r.id==="stageObjective"){let a=document.getElementById("hero"),c=a?a.offsetHeight:window.innerHeight;s=U.clamp(c/Math.max(n,1e-4),0,1)}e.push({id:r.id,p:s,pos:r.pos,look:r.look})}if(n>0){let i=e.find(o=>o.id==="stageObjective"),r=document.getElementById("stageRoom");if(i&&r){let o=r.getBoundingClientRect().top+window.scrollY-window.innerHeight*.85,s=U.clamp(o/n,0,1),a=e.indexOf(i);e.splice(a+1,0,{id:"doorwayHold",p:Math.max(s,i.p+.001),pos:i.pos,look:i.look})}}for(let i=1;i<e.length;i++)e[i].p<e[i-1].p&&(e[i].p=e[i-1].p+.001);Cn=e}var Ps=new T,Ds=new T;function xA(n){if(St)return Ps.set(Y.camera.x,Ns,Y.camera.z),Ds.set(0,Ns,0),{pos:Ps,look:Ds};let e=U.clamp(n,0,1);if(!Cn.length)return Ps.set(Y.camera.x,Ns,Y.camera.z),Ds.set(0,Ns,0),{pos:Ps,look:Ds};let t=Cn[0],i=Cn[Cn.length-1];for(let s=0;s<Cn.length-1;s++)if(e>=Cn[s].p&&e<=Cn[s+1].p){t=Cn[s],i=Cn[s+1];break}let r=Math.max(i.p-t.p,1e-4),o=U.smoothstep((e-t.p)/r,0,1);return Ps.set(U.lerp(t.pos[0],i.pos[0],o),U.lerp(t.pos[1],i.pos[1],o),U.lerp(t.pos[2],i.pos[2],o)),Ds.set(U.lerp(t.look[0],i.look[0],o),U.lerp(t.look[1],i.look[1],o),U.lerp(t.look[2],i.look[2],o)),{pos:Ps,look:Ds}}var YE=new T,jE=new T;df(async()=>{let{initVoiceExplorer:n}=await Promise.resolve().then(()=>(rE(),nE));n({quotes:fi,openQuote:oc,closeQuotePanel:$s})});var vo=[],Fa=0,zv=0,Ep=!1;document.addEventListener("visibilitychange",()=>{document.hidden&&(Ep=!0)});var ec=!1,kv=0,zf=0;function Gv(){ec||(ec=!0,kv=performance.now())}function vp(n){if(!je||Math.abs(n-Ci)<.05)return;Ci=n,je.setPixelRatio(Ci);let e=di();je.setSize(e.width,e.height,!1),typeof Uu=="function"&&Uu()}function _A(){if(qs||!je)return;qs=!0;try{je.render(ot,Se)}catch{}let n=null;try{n=Xa.toDataURL("image/png")}catch{}let e=!1;if(n&&n.length>1e3)try{let t=document.createElement("img");t.id="canvasPoster",t.src=n,t.alt="",t.setAttribute("aria-hidden","true"),t.style.cssText="display:block; position:fixed; inset:0; width:100%; height:100%; z-index:2; object-fit:fill; pointer-events:none;",Xa.replaceWith(t),e=!0}catch{}if(gsap.ticker.remove(Vv),e)try{let i=je.getContext().getExtension("WEBGL_lose_context");i&&i.loseContext()}catch{}document.body.dataset.perfPoster="1",console.info("[perf] Modo p\xF3ster: la escena 3D queda como imagen fija (DPR 0,75 no fue suficiente). El relato sigue en el DOM.")}function Vv(){let{now:n,frameDt:e,time:t}=yA(),{roomExitT:i,crossEff:r,roomPresence:o}=EA(Ft);vA(e),MA(t);let s=DA(e),{roomSwarmT:a,roomSwarmLead:c,roomWarm:l}=IA({roomPresence:o,time:t}),{focusName:u,activeQuoteIndex:d,voiceStageMix:h}=UA(e);NA({roomWarm:l,voiceStageMix:h,focusName:u,activeQuoteIndex:d}),FA({roomSwarmT:a,frameDt:e,time:t,voiceStageMix:h,focusName:u}),OA(s),BA({roomSwarmLead:c,roomSwarmT:a,crossEff:r,roomExitT:i}),HA(o),zA(r);let f=kA({crossEff:r,roomExitT:i});GA({roomSwarmT:a,veilShape:f}),VA({roomExitT:i,time:t}),iA({time:t}),WA(n)}function yA(){zv++;let n=performance.now(),e=Fa>0?Math.min(n-Fa,100):1e3/60;if(Fa>0&&ec)if(Ep)Ep=!1;else{let i=n-Fa;i<2e3&&vo.push(i)}Fa=n;let t=Dw.getElapsedTime();return{now:n,frameDt:e,time:t}}function EA(n){let e=U.smoothstep(Fn,0,1),t=n,i=n*(1-e);if(gu.length){let r=n<.55;for(let o=0;o<gu.length;o++)gu[o].visible=r}if(xu&&_u){let r=U.smoothstep(n,.14,.72),o=U.degToRad(85)*r;xu.rotation.z=o*(xu.userData.openSign||1),_u.rotation.z=o*(_u.userData.openSign||-1)}if(Jf&&Qf){let r=U.smoothstep(n,.04,.42),o=U.degToRad(78)*r;Jf.rotation.y=o,Qf.rotation.y=-o}if(yu){let r=U.smoothstep(n,.02,.22),o=1-U.smoothstep(n,.32,.52),s=r*o;yu.opacity=.1*s,yu.emissiveIntensity=.03+.42*s}return{roomExitT:e,crossEff:t,roomPresence:i}}function vA(n){pA.forEach(e=>{Kr[e]=Or(Kr[e],_p[e],St?1:.14,n)}),Ka=Or(Ka,Ev,.06,n),js=Or(js,vv,.06,n),ku||(Lu=Or(Lu,0,.05,n),Pu=Or(Pu,0,.05,n))}function MA(n){if(Yt.children.length>0){Af<0&&(Af=n);let e=n-Af,t=Math.min(e/(St?1.2:1.8),1),i=1-Math.pow(1-t,3),r=St?.12:1,o=typeof window.__coinHold=="number"?window.__coinHold:e;Yt.rotation.y=o*yo.swaySpeedY*i*r+Ka*.08*r+Lu,Yt.rotation.x=-.11+.018*Math.sin(e*yo.tiltSpeed*r)+js*-.12*r+Pu,Yt.position.y=yo.baseY+yo.floatAmount*Math.sin(e*yo.floatSpeed*r)*r,hv.position.set(Ka*2.5,Y.coin.baseY+js*-1.8,4),Yt.getWorldPosition(au),au.project(Se);let s=di(),a=(au.x*.5+.5)*s.width,c=(-au.y*.5+.5)*s.height;if(qf.style.transform=`translate3d(${a}px, ${c}px, 0)`,Vr=U.clamp(1-pi/.45,0,1),eu)if(!0)eu.style.opacity="0";else{let l=Math.max(20,Dp*.48);eu.style.transform=`translate3d(${a}px, ${c+l}px, 0) scale(${.82+Vr*.18})`,eu.style.opacity=(Vr*.46).toFixed(3)}if(Yt.visible=Xs===1&&Vr>.01,Yt.position.z=.55,Yt.visible){let l=Vr<.999;for(let u=0;u<pu.length;u++)pu[u].transparent=l,pu[u].opacity=Vr}}}function bA(n){let e=hi;pi<.02&&Fn<.01&&(jt=1,hi=Math.max(hi,.98)),hi=Or(hi,jt,.12,n),jt===0&&hi<.03&&(hi=0);let t=0,i=Ot==="doorway"?U.smoothstep(Fn,0,.18):0;e=hi*(1-t)*(1-i);let r=e>.001&&!!Nn;return{doorVisOpacity:e,dissolve:t,visible:r}}function TA(){Ln&&(Ln.visible=!1),dr.visible=!1,Dn&&(Dn.visible=!1),ot.fog&&(ot.fog.density=0)}function SA(){let n=hi*hi*(3-2*hi),e=1-U.smoothstep(pi,.18,.88),t=1-e;it.rotation.y=Ka*.05*n*t,it.position.x=Y.door.baseX,it.position.z=Y.door.heroBaseZ??Y.door.baseZ??0;let i=U.lerp(1.25/Math.max(Y.door.widthVsCoin,.001),1,1-U.smoothstep(pi,.18,.88)),r=U.lerp(1.55,1,e),o=(.94+.06*n)*i*r;Ft<.001?Hf=1:kE<=.001&&Ft>.001&&(Hf=it.scale.x/Math.max(o,1e-6)),it.scale.setScalar(o*Hf),kE=Ft;let s=di();if(Ft<.01&&Nn&&ja>0){let d=ja*Un.scale.y*it.scale.y,h=Math.max(Se.position.distanceTo(it.position),.1),f=d*s.height/(2*h*Math.tan(U.degToRad(Se.fov*.5)));jE.copy(it.position).project(Se);let g=(-jE.y*.5+.5)*s.height,x=2*Math.max(80,Math.min(g-s.height*.02,(Ys?.band?.bottom??s.height*.72)-g)),m=s.width/Math.max(window.devicePixelRatio||1,1)<=900||s.height<=760,y=s.height*(m?.42:.52),_=U.lerp(y,x,e);f>_&&it.scale.multiplyScalar(_/f)}let a=Nn?nc*Un.scale.y*it.scale.x:0,c=s.height*.035*(Y.door.approachCamZ??Y.camera.z)*2*Math.tan(U.degToRad(Se.fov*.5))/s.height;Ft<.001&&(yp=c);let l=Nn?yp:0,u=(Y.door.groundY??0)-a-l;return it.rotation.x=-.12*e+js*-.03*n*t,it.position.y=U.lerp(u,Y.coin.baseY,e)+js*-.06*n*t,{doorEase:n,doorBottomWorld:a}}function wA(n){let e=Mo?1:0,t=Mo?0:1;return Mo&&(Mo.visible=n>.001),$f&&($f.visible=n>.001&&t>.001),{bcchVisualT:e,proceduralVisualT:t}}function AA(n,e){let t=U.smoothstep(pi,.18,.88),[i,r]=Y.door?.leafFadeT??[.84,.94],o=1,s=1-U.smoothstep(Ft,.86,.96),a=Math.abs(n-ni.vis)>1e-4||Math.abs(t-ni.colorT)>1e-4||Math.abs(Ft-ni.crossT)>1e-4||Math.abs(pi-ni.scatter)>1e-4||Math.abs(Fn-ni.exitT)>1e-4||Math.abs(hi-ni.fade)>1e-4;ni.vis=n,ni.colorT=t,ni.crossT=Ft,ni.scatter=pi,ni.exitT=Fn,ni.fade=hi,a&&(RA(n,{bcchVisualT:e.bcchVisualT,bcchColorT:t,lf0:i,lf1:r,apertureHold:o,porticoHold:s}),CA(n,{bcchVisualT:e.bcchVisualT,proceduralVisualT:e.proceduralVisualT,bcchColorT:t,lf0:i,lf1:r,apertureHold:o,porticoHold:s})),a&&!0&&Ya.length&&LA()}function RA(n,e){let{bcchVisualT:t,bcchColorT:i,lf0:r,lf1:o,apertureHold:s,porticoHold:a}=e;for(let c=0;c<ep.length;c++){let l=ep[c],u=l.userData?.bcchKind||"frame",d=u==="leaf",h=d||u==="medal",f=u==="aperture",g=U.smoothstep(i,.1,1),x=d?1-U.smoothstep(Ft,r,o):1,p=d?x:(f?s:1)*a,m=n*t*p;if(l.transparent=m<.999,l.opacity=m,l.visible=m>.001,l.userData?.bcchIsGlb){let y=l.userData.litColor;if(y){let _=U.smoothstep(i,.05,.95),C=u==="leaf"?.55:.1,w=U.lerp(C,1,_);l.color.setRGB(y.r*w,y.g*w,y.b*w),l.envMapIntensity=U.lerp(.2,l.userData.litEnv??1,_),l.emissive&&l.userData.litEmissive&&(l.emissive.copy(l.userData.litEmissive),l.emissiveIntensity=(l.userData.litEmissiveIntensity??0)*_)}continue}l.color.copy(_v).lerp(uw,i),l.envMapIntensity=h?U.lerp(.22,.58,g):U.lerp(.1,.24,g),l.emissive&&(l.emissive.copy(h?dw:hw),l.emissiveIntensity=(h?.006:.0015)*g)}}function CA(n,e){let{bcchVisualT:t,proceduralVisualT:i,bcchColorT:r,lf0:o,lf1:s,apertureHold:a,porticoHold:c}=e;for(let l=0;l<tp.length;l++){let u=tp[l],d=u.kind==="leaf"?1-U.smoothstep(Ft,o,s):(u.kind==="aperture"?a:1)*c;u.m.opacity=u.baseOpacity*n*t*d*(.55+.45*r)}for(let l=0;l<Wr.length;l++){let u=n*i;Wr[l].transparent=u<.999,Wr[l].opacity=u,Wr[l].visible=u>.001}for(let l=0;l<op.length;l++)op[l].opacity=.42*n*i;for(let l=0;l<mu.length;l++)mu[l].m.opacity=mu[l].baseOpacity*n*i}function LA(){let n=U.smoothstep(pi,.28,.9),e=U.smoothstep(Ft,.1,.6);for(let t=0;t<Ya.length;t++){let i=Ya[t],r=i.m,o=Y.door.leaf,s=i.tone==="orn",a=i.tone==="dark",c=s?o.meetOrn:a&&o.meetDark||o.meet,l=s?o.crossOrn:a&&o.crossDark||o.cross,u=s?JS:a?ZS:jS,d=s?QS:a?$S:KS;r.color.copy(xv).lerp(u,n).lerp(d,e),r.metalness=U.lerp(U.lerp(o.hero.metalness,c.metalness,n),l.metalness,e),r.roughness=U.lerp(U.lerp(o.hero.roughness,c.roughness,n),l.roughness,e),r.envMapIntensity=U.lerp(U.lerp(o.hero.envMapIntensity,c.envMapIntensity,n),l.envMapIntensity,e)}for(let t=0;t<Os.length;t++){let i=Os[t],r=i.m;if(r.userData?.bcchIsGlb)continue;let o=Cu[i.tone]||Cu.stone;r.color.copy(o.hero).lerp(o.meet,n);let s=Y.door.frameAnim,a=i.tone==="dark"?.72:i.tone==="granite"?.82:1;if(r.metalness=U.lerp(s.hero.metalness,s.meet.metalness,n)*a,r.roughness=U.lerp(s.hero.roughness,s.meet.roughness,n),r.envMapIntensity=U.lerp(s.hero.envMapIntensity,s.meet.envMapIntensity,n)*a,r.bumpScale!=null){let c=i.tone==="dark"?.55:1;r.bumpScale=U.lerp(s.hero.bumpScale,s.meet.bumpScale,n)*c}r.emissive&&(r.emissive.setRGB(0,0,0),r.emissiveIntensity=0)}En[0]&&(En[0].color.copy(ew).lerp(tw,n),En[0].intensity=U.lerp(8.5,13.5,n)),En[1]&&(En[1].color.copy(iw).lerp(nw,n),En[1].intensity=U.lerp(4.8,7.5,n)),En[2]&&(En[2].intensity=U.lerp(2.4,4.2,n))}function PA(n,e,t){let i=n.doorEase,r=n.doorBottomWorld,o=e>.01&&!!Nn;Ln&&(Ln.visible=o);let s=Ot==="doorway"?(1-U.smoothstep(Fn,0,.18))*(1-U.smoothstep(Ft,.45,.62)):1;if(dr.visible=o&&s>.02&&!(pi<.55),dr.material.opacity=.8*i*(1-t)*s,ot.fog&&(ot.fog.density=o?Y.door.fogDensity*i:0),dr.position.set(it.position.x,it.position.y+r,it.position.z),Dn&&Nn&&wo){let a=(nc+zu)*.5*Un.scale.y;Dn.position.set(0,a+.08,-.34),Dn.scale.set(wo.width*Un.scale.x*1.78,Math.max(ja*Un.scale.y*1.08,1),1);let c=1-U.smoothstep(Ft,.12,.36),l=U.smoothstep(pi,.48,.92)*c;rp.opacity=o?.18*i*l:0,Dn.visible=rp.opacity>.002}o&&(YE.set(it.position.x,it.position.y,it.position.z),En.forEach(a=>{a.target.position.copy(YE),a.target.updateMatrixWorld()}))}function DA(n){let e=hi;if(it.children.length>0){let t=bA(n);if(e=t.doorVisOpacity,it.visible=t.visible,!t.visible)TA();else{let i=SA(),r=wA(e);AA(e,r),PA(i,e,t.dissolve)}}return e}function IA({roomPresence:n,time:e}){let t=Y.door?.roomSwarm??{x:0,y:.55,lead:2,leadOut:1.2,transitLead:.8,scale:.35},i=Ot==="doorway"&&n>0?U.smoothstep((n-.25)/.5,0,1):0,r=U.lerp(1,t.scale??.35,i),o=Ot==="doorway"?jy(Ft,i,t.leadOut??1.2,t.transitLead??2.8,t.lead??2):U.lerp(t.leadOut??1.2,t.lead??2,i);Hi.position.set(U.lerp(0,t.x??0,i),U.lerp(0,t.y??.55,i),Hi.position.z),Hi.scale.setScalar(r),Gp.size=Sv*r;let s=e*.12+pi*.8,a=i*Math.sin(e*.35)*.06,c=Math.max(Kr.timeline,Kr.voices*So);Hi.rotation.y=s*(1-i)*(1-c)+a;let l=Ot==="doorway"?U.smoothstep((n-.3)/.5,0,1):0;return{roomSwarmT:i,roomSwarmLead:o,roomWarm:l}}function UA(n){let e=Ri.participant||Ri.rendered;So=Or(So,Ri.participant?1:0,St?1:.08,n),!Ri.participant&&So<.005&&(Ri.rendered=null);let t=Fr.index>=0?Fr.index:-1,i=Kr.voices*So;return{focusName:e,activeQuoteIndex:t,voiceStageMix:i}}function NA({roomWarm:n,voiceStageMix:e,focusName:t,activeQuoteIndex:i}){let r=Math.abs(n-Br.roomWarm)>1e-4||Math.abs(So-Br.voiceFocusMix)>.001||t!==Br.focusName||i!==Br.activeQuoteIndex;Br.roomWarm=n,Br.voiceFocusMix=So,Br.focusName=t,Br.activeQuoteIndex=i;let o=Xr.nearFade??null,s=!1;if(o){let a=hr.attributes.position.array;for(let c=0;c<Mi;c++){RE.set(a[c*3],a[c*3+1],a[c*3+2]).applyMatrix4(Hi.matrixWorld);let l=U.smoothstep(RE.distanceTo(Se.position),o[0],o[1]);Math.abs(l-Rf[c])>.01&&(Rf[c]=l,s=!0)}}if(r||s){let a=hr.attributes.color.array;for(let c=0;c<Mi;c++){let l=c*3,u=fi[c],d=!!(t&&u&&u.participant===t),h=c===i,f=t?U.lerp(1,d?1:.1,e):1,g=i>=0?U.lerp(1,h?1.15:.28,.55):1,x=f*g,p=n*.22,m=U.lerp(Pn[l],1,p),y=U.lerp(Pn[l+1],.8,p),_=U.lerp(Pn[l+2],.52,p),v=U.clamp(Math.max(x,.22),0,1),C=Math.max(1,x),w=Math.max(Pn[l]*.34,.14),A=Math.max(Pn[l+1]*.34,.16),L=Math.max(Pn[l+2]*.34,.2),E=Rf[c];a[l]=U.lerp(w,m,v)*C*E,a[l+1]=U.lerp(A,y,v)*C*E,a[l+2]=U.lerp(L,_,v)*C*E}hr.attributes.color.needsUpdate=!0}}function FA({roomSwarmT:n,frameDt:e,time:t,voiceStageMix:i,focusName:r}){let o=hr.attributes.position.array,s=U.lerp(pi,.06,n),a=Ov?Kr.timeline:0,c=ff(St?1:.16,e),l=Math.max(a,i),u=Ot==="doorway"?xf(Ft):null,d=yi&&u?Ky(Ft,u.escort):0;d>0&&(Hi.updateMatrixWorld(!0),AE.copy(Hi.matrixWorld).invert());for(let h=0;h<Mi;h++){let f=h*3,g=Hs[f],x=Hs[f+1],p=Hs[f+2],m=zs[f],y=zs[f+1],_=zs[f+2],v=U.lerp(g,m,s),C=U.lerp(x,y,s),w=U.lerp(p,_,s),A=Math.sin(t*.9+h*.5)*.08*TS*(1-l),L=v+A,E=C+A,M=w,I=fi[h];if(a>0&&(L=U.lerp(L,Gs[f],a),E=U.lerp(E,Gs[f+1],a),M=U.lerp(M,Gs[f+2],a)),i>0&&r&&I?.participant===r&&(L=U.lerp(L,ks[f],i),E=U.lerp(E,ks[f+1],i),M=U.lerp(M,ks[f+2],i)),d>0){Oi.set(L,E,M).applyMatrix4(Hi.matrixWorld);let F=1-U.smoothstep(Math.abs(Oi.z-yi.z)/yi.depth,0,1);if(F>.002){let te=F*(yi.squeeze??.75)*d;Oi.x+=(Du[h*2]-Oi.x)*te,Oi.y+=(Du[h*2+1]-Oi.y)*te,Oi.z>yi.z&&(Oi.z+=(yi.z-Oi.z)*F*(yi.zSqueeze??.6)*d),Oi.applyMatrix4(AE),L=Oi.x,E=Oi.y,M=Oi.z}}o[f]+=(L-o[f])*c,o[f+1]+=(E-o[f+1])*c,o[f+2]+=(M-o[f+2])*c}hr.attributes.position.needsUpdate=!0}function OA(n){let t=1-(it.children.length>0?n:0)*.85;Ap.intensity=gt.key.intensity*t,Rp.intensity=gt.fill.intensity*t,Cp.intensity=gt.rim.intensity*t,Lp.intensity=gt.front.intensity*t,dv.intensity=gt.ambient.intensity*t}function BA({roomSwarmLead:n,roomSwarmT:e,crossEff:t,roomExitT:i}){let r=xA(Fv),o=1-U.smoothstep(pi,.18,.88);if(o>0){let s=Y.door.approachCamY??.62,a=Y.door.approachCamZ??Y.camera.z;r.pos.set(0,U.lerp(s,Y.camera.y,o),U.lerp(a,Y.camera.z,o));let c=di().height,l=Math.max(Y.camera.z-.55,.001),u=c/(2*Math.tan(Y.camera.fov*Math.PI/360)*l),d=Y.coin.baseY+(Ys.centerY-c/2)/Math.max(u,1e-6);r.look.set(0,U.lerp(s,d,o),0)}if(Ot==="doorway"&&t>.001){let s=(Y.door.approachCamY??.62)-yp,a=Y.door.approachCamZ??Y.camera.z,c=U.smoothstep(t,0,1);Se.position.set(U.lerp(0,Y.camera.x,c),U.lerp(s,Y.door.roomCamY??.62,c),U.lerp(a,Y.door.roomCamZ??-.5,c));let l=St?0:Math.max(U.smoothstep(Mn,.28,.6)*(1-U.smoothstep(Yr,.9,1)),Jw());if(i>.001){let C=U.smoothstep(i,.96,1)*(1-l),w=i*(1-l);Se.position.set(U.lerp(Se.position.x,r.pos.x,C),U.lerp(Se.position.y,r.pos.y,w),U.lerp(Se.position.z,r.pos.z,w))}Hi.position.z=U.lerp(0,Se.position.z-n,e);let[u,d]=Y.door.aimDoorT??[0,.45],[h,f]=Y.door.aimRoomT??[.55,.95],g=U.smoothstep((t-u)/Math.max(d-u,.001),0,1),x=U.smoothstep((t-h)/Math.max(f-h,.001),0,1);XE.set(0,Y.door.approachCamY??.62,0),qE.set(it.position.x,it.position.y+(nc+zu)*.5*Un.scale.y*it.scale.x,it.position.z),Hr.copy(XE).lerp(qE,g).lerp(Bv,x),i>.001&&Hr.lerp(r.look,i);let p=Iu?$l(Mn).camera:0;if(p>.001){LE.copy(Rv).multiplyScalar(p*.28),Se.position.add(LE),Hr.lerp(lr,p*.78);let C=Zy(Mn);Co.subVectors(Hr,Se.position).normalize(),Vs.crossVectors(Co,Se.up).normalize(),Ja.crossVectors(Vs,Co).normalize(),Se.position.addScaledVector(Vs,C.x),Se.position.addScaledVector(Ja,C.y)}let m=St?0:U.smoothstep(Mn,.28,.6)*(1-Wp()),y=Qa(),_=Math.max(m,y);_>.001&&(xp(Qi),du.copy(Qi).add(DE.setZ(UE())),Se.position.lerp(du,_*.9),Cs.copy(Qi),Cs.y+=-.14,Hr.lerp(Cs,_));let v=_*IE;v>.001?Se.setViewOffset(innerWidth,innerHeight,-v*innerWidth,0,innerWidth,innerHeight):Se.view&&Se.view.enabled&&Se.clearViewOffset(),Se.lookAt(Hr)}else{Se.position.copy(r.pos);let s=Qa();s>.001?(xp(Qi),du.copy(Qi).add(DE.setZ(UE())),Se.position.lerp(du,s*.9),Cs.copy(Qi),Cs.y+=-.14,Hr.copy(r.look).lerp(Cs,s),Se.lookAt(Hr)):Se.lookAt(r.look),Qw(s*IE)}}function HA(n){if(Ru){let e=Ot==="doorway"?U.smoothstep(n,.1,.45):0;Ru.intensity=e*(Y.door?.roomLight?.intensity??10)}}function zA(n){let e=Ot==="doorway"?Math.sin(Math.PI*U.clamp(n,0,1))*(Y.door?.fovKick??4):0,t=Iu?$l(Mn).zoomIn*(1-Wp()):0,i=Math.max(t,Qa()),r=Y.camera.fov+e-Y.camera.fov*.28*i;Math.abs(Se.fov-r)>.01&&(Se.fov=r,Se.updateProjectionMatrix())}var kf=0;function kA({crossEff:n,roomExitT:e}){let t=Ot==="doorway"?Math.sin(Math.PI*U.clamp((n-.6)/.4,0,1)):0,i=1-U.smoothstep(e,.95,1);kf+=(Qa()-kf)*.18;let r=1-kf,o=Ot==="doorway"?U.smoothstep(e,0,.5)*i*r:0,s=Ot==="doorway"?U.smoothstep(e,.55,.9)*i*r:0;if(ot.fog){let a=t*(Y.door?.veilFog??0),c=o*(Y.door?.exitFog??.16)+s*(Y.door?.exitFogSink??.14);ot.fog.density=Math.max(ot.fog.density,a,c)}return t}function GA({roomSwarmT:n,veilShape:e}){let t=Math.max(Kr.voices*.72,Kr.timeline*.78),i=Math.max(Xr.stageFloor??.62,1-(Xr.stageFalloff??.38)*t),r=Math.max(Xr.ambientFloor??.62,.82-.3*pi),o=Ot==="doorway"?1-(1-(Xr.figureFloor??.6))*U.smoothstep((n-.1)/.5,0,1):1;Gp.opacity=r*(1-.5*e)*i*o}var Oa=0,Gf=null;function VA({roomExitT:n,time:e}){let t=Ot==="doorway"?U.smoothstep((Ft-.04)/.3,0,1):Xs!==1?1:0,i=0,r=new T,o=(()=>{let a=document.getElementById("methodDemo"),c=Tt?.figures?.get("balanza");if(!a||!c?.root||St)return Oa=0,Gf=null,0;let l=a.getBoundingClientRect(),u=l.height-window.innerHeight,d=l.top+window.scrollY+u,h=Math.max(0,window.scrollY-d);c.root.getWorldPosition(Qi);let f=Qi.y-Oa;Se.updateMatrixWorld();let g=C=>(r.set(Qi.x,f+C,Qi.z).project(Se),(1-r.y)/2*window.innerHeight),x=g(0);if(h<=0)return Oa=0,Gf=x,0;let p=(Gf??x)-h,m=Oa,y=g(m)-p,_=m+h*.001,v=g(_)-p;for(let C=0;C<5&&Math.abs(v)>.05&&v!==y;C++){let w=_-v*(_-m)/(v-y);m=_,y=v,_=w,v=g(_)-p}return Oa=_,_})();Pv=o;let s=Math.max(1-U.smoothstep(n,.25,.85),Qa());if(Tt)if(Xp&&gA(),Tt.group.visible=t>.01&&i<.99,!Tt.group.visible)Bs.intensity=0,Ga.intensity=0,tn.visible=!1,Tt.group.scale.setScalar(.86+.14*t),Tt.group.position.y=(1-t)*.5+o;else{Tt.group.scale.setScalar(.86+.14*t),Tt.group.position.y=(1-t)*.5+o;let a=!1,c=Ft>.6&&n<.001;Tt.figures.forEach(p=>{p.placeholder&&(p.placeholder.visible=c,p.placeholder.rotation.y=e*.18*t,p.placeholder.position.y=Math.sin(e*.6+p.def.x)*.04*t),p.model&&(a=!0)});let l=a?t*s*(1-i):0,u=Tt.figures.get("balanza"),d=u?.def,h=(d?.x??0)+Tt.group.position.x,f=d?.z??Y.room?.figure?.z??-4.8,g=Tt.group.position.y+.55*(d?.scale??1.15)+(u?.root?.position.y??0);Bs.intensity=l*(Y.room?.accentIntensity??14),Bs.position.set(h+.9,3.1,f+2.2),Fu.position.set(h,g,f),Ga.position.set(h-2.2,1.5,f+2.1),Ga.intensity=l*(Y.room?.fillIntensity??4);let x=Tt.figures.get("soporte");tn.position.set(h,Tt.group.position.y+(x?.height??0)*.25,f),tn.scale.setScalar(Tt.group.scale.x),Po.uniforms.uFocus.value=aA(),rA(St?0:e,t*(1-i))}}function WA(n){if(je&&rv&&(je.render(ot,Se),$w(),ec&&!St&&!ic&&vo.length>=90)){let e=0;for(let i=0;i<vo.length;i++)e+=vo[i];let t=e/vo.length;vo.length=0,lv=t,t>26&&Ci>.75?vp(Math.max(.75,Ci-.25)):t<12&&Ci<vn&&vp(Math.min(vn,Ci+.25)),Ci<=.76&&t>42&&n-kv>15e3?(zf++,zf>=3&&_A()):zf=0}}gsap.ticker.add(Vv);var ur=document.getElementById("quotePanel"),KE=null;function $s(){ur.classList.remove("visible"),ur.setAttribute("aria-hidden","true"),clearTimeout(KE),KE=setTimeout(()=>{ur.classList.contains("visible")||(ur.hidden=!0)},360),ql(),Fr.index=-1;let n=xo.card;if(xo.card=null,n){Nu=!0;try{n.focus({preventScroll:!0})}finally{Nu=!1}}}document.getElementById("quotePanelClose").addEventListener("click",$s);window.addEventListener("resize",()=>{ur.classList.contains("visible")&&Nv()});window.addEventListener("keydown",n=>{n.key==="Escape"&&ur.classList.contains("visible")&&$s()});function qp(){let{width:n,height:e}=Nr();Se.aspect=n/e,Se.updateProjectionMatrix(),je&&!qs&&(je.setPixelRatio(Ci),je.setSize(n,e)),Uu(),mv(),Xp=!0,Np(),gv()}window.addEventListener("resize",qp);window.visualViewport&&window.visualViewport.addEventListener("resize",qp);function Wv(){if(!fi.length)return;let n=new Map;fi.forEach((e,t)=>{let i=e?.participant||"Participante an\xF3nimo";n.has(i)||n.set(i,[]),n.get(i).push(t)}),n.forEach(e=>{e.forEach((t,i)=>{SE[t]=i,wE[t]=e.length})}),fi.forEach((e,t)=>{let i=t*3,r=Wy(e),o=e?.label==="hawkish"?.22:e?.label==="dovish"?-.22:0,s=Math.max(wE[t],1),a=SE[t];ks[i]=(a-(s-1)/2)*.18,ks[i+1]=.66+o+(At(t,13)-.5)*.12,ks[i+2]=-1.35+(At(t,14)-.5)*.28;let c=String(e?.date||"").match(/^(\d{4})/),u=(U.clamp(Number(c?c[1]:e?.year)||2005,2005,2015)-2005)/$y;Gs[i]=-2.65+u*5.3+(At(t,17)-.5)*.11,Gs[i+1]=.66+r*1.05+(At(t,18)-.5)*.12,Gs[i+2]=-.32+(At(t,19)-.5)*.18}),Ov=!0}Wv();var ZE;function Xv(){clearTimeout(ZE),ZE=setTimeout(()=>{Wv(),Hv()},150)}window.addEventListener("resize",Xv);window.visualViewport&&window.visualViewport.addEventListener("resize",Xv);function XA(){let n=(e,t)=>{document.querySelector(e)&&ScrollTrigger.create({trigger:e,start:"top 82%",end:"bottom 18%",scrub:!0,onUpdate:i=>{let r=i.progress,o=U.smoothstep(r/.18,0,1),s=U.smoothstep((r-.82)/.18,0,1);Bf(t,Math.min(o,1-s))},onLeave:()=>Bf(t,0),onLeaveBack:()=>Bf(t,0)})};n(".voice-profile-phase","voices"),n("#stageTimeline","timeline")}var qA=document.getElementById("tsProgress"),YA=document.getElementById("tsBar"),jA=document.getElementById("tsMarker"),KA=document.getElementById("tsSection"),Vf=[{label:"hero",start:0},{label:"door",start:.04},...Ot==="doorway"?[{label:"sala",start:.12}]:[],{label:"pipeline",start:.41},{label:"results",start:.69},{label:"timeline",start:.72},{label:"voices",start:.84},{label:"closing",start:.93}],$E=document.getElementById("progressBar"),Wf=document.getElementById("sectionIndicator"),JE,ka=-1;function qv(){ka=-1}window.addEventListener("resize",qv);ScrollTrigger.addEventListener("refresh",qv);var QE=-1;function Yv(){let n=window.scrollY||document.documentElement.scrollTop;ka<0&&(ka=document.documentElement.scrollHeight-di().height);let e=ka>0?n/ka:0;Fv=e;let t=Math.round(e*100);if(t!==QE&&(QE=t,$E.style.transform="scaleX("+t/100+")",$E.setAttribute("aria-valuenow",String(t))),!Zs)return;qA.textContent=t+"%",YA.style.height=t+"%",jA.style.top=t+"%";let i="hero";for(let r=Vf.length-1;r>=0;r--)if(e>=Vf[r].start){i=Vf[r].label;break}KA.textContent=i,Wf.textContent=i,Wf.style.opacity="0.6",clearTimeout(JE),JE=setTimeout(()=>{Wf.style.opacity="0"},1500)}window.addEventListener("scroll",Yv,{passive:!0});Yv();XA();Zs&&(window.__diag={get state(){return{stage:Xs,scatter:Number(pi.toFixed(3)),coinVisible:Yt.visible,coinChildren:Yt.children.length,coinFade:Number(Vr.toFixed(3)),crossT:Number(Ft.toFixed(3)),exitT:Number(Fn.toFixed(3)),y:Math.round(window.scrollY)}}},window.__objs={doorGroup:it,doorFloor:dr,swarm:Hi,orbitGroup:tn,figureGroup:Tt?Tt.group:null,scene:ot,camera:Se,coin:Yt});var en=new Lenis({duration:St?0:1.2,easing:n=>Math.min(1,1.001-Math.pow(2,-10*n)),smoothWheel:!St});en.on("scroll",ScrollTrigger.update);var jv=()=>{if(typeof en.resize=="function"&&en.resize(),typeof en.scroll=="number"){let n=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);en.scroll>n&&(en.scroll=n)}};if(typeof ResizeObserver=="function"){let n=0;new ResizeObserver(()=>{n||(n=requestAnimationFrame(()=>{n=0,jv()}))}).observe(document.documentElement)}document.getElementById("stageTimeline")?.setAttribute("data-pin","");document.getElementById("stageVoices")?.setAttribute("data-pin","");document.getElementById("stageClosing")?.setAttribute("data-pin","");gsap.ticker.add(n=>{en.raf(n*1e3)});gsap.ticker.lagSmoothing(0);(Zs||ic)&&(window.lenis=en);document.querySelector(".closing-cta")?.addEventListener("click",n=>{n.preventDefault(),en.scrollTo(0,{duration:1.8,easing:e=>1-Math.pow(1-e,3)})});var Yp=gsap.timeline({scrollTrigger:{trigger:".hero",start:"top top",end:"55% top",scrub:!0}});Yp.to(".hero-title",{opacity:0,y:-34,ease:"cinematicSilk",duration:.32},0);Yp.to(".scroll-hint",{opacity:0,ease:"cinematicSilk",duration:.22},0);Yp.to("#haloWrap",{opacity:0,ease:"cinematicSilk",duration:.62},.38);ScrollTrigger.create({trigger:".hero",start:"top top",end:"bottom top",scrub:!0,onUpdate:n=>{pi=n.progress,!!0&&n.progress<.25&&(jt=0,hi=0,it&&(it.visible=!1))},onLeaveBack:()=>{if(!0){jt=1;return}jt=0,hi=0,it&&(it.visible=!1)}});Ot==="doorway"&&ScrollTrigger.create({trigger:"#stageObjective",start:"top 70%",end:"top 15%",scrub:!0,onUpdate:n=>{if(!0){jt=1;return}jt=U.clamp(n.progress,0,1)}});ScrollTrigger.create({trigger:"#stageObjective",start:"top top",end:"bottom top",scrub:!0,onUpdate:n=>{let e=n.progress;if(Ot==="doorway"){jt=1;return}e<=0?jt=0:e<.15?jt=e/.15:e<=.35?jt=1:e<.55?jt=Math.max(0,1-(e-.35)/.2):jt=0},onLeave:()=>{Ot!=="doorway"&&(jt=0)},onLeaveBack:()=>{Ot!=="doorway"&&(jt=0)}});if(Ot==="doorway"){ScrollTrigger.create({trigger:"#stageRoom",start:"top 85%",end:"+=250%",scrub:!0,onUpdate:r=>{Ft=r.progress}}),ScrollTrigger.create({trigger:"#stagePipeline",start:"top 80%",end:"top 30%",scrub:!0,onUpdate:r=>{Fn=r.progress},onLeave:()=>{Fn=1},onLeaveBack:()=>{Fn=0}}),ScrollTrigger.create({trigger:"#stagePipeline",start:"top 85%",end:"top 20%",scrub:!0,onUpdate:r=>{jt=1-U.clamp(r.progress,0,1)},onLeave:()=>{jt=0},onEnterBack:()=>{jt=1}}),ScrollTrigger.create({trigger:"#stageRoom",start:"top 100%",end:"bottom 0%",onLeave:()=>{ql(),Ks()},onLeaveBack:()=>{ql(),Ks()}});let n=document.getElementById("roomTitle"),e=document.getElementById("roomLead"),t=document.getElementById("roomSub");if(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches){let r=document.querySelector(".axes-reading-trace");r&&(r.textContent="toca un punto \u2192 fecha \xB7 voz \xB7 fragmento")}let i=document.getElementById("stageRoomContainer");if(n&&e&&t){let r={v:0},o=()=>{i&&i.style.setProperty("--room-scrim",r.v.toFixed(3))},s=1/285;gsap.timeline({scrollTrigger:{trigger:"#stageRoom",start:"top top",end:"bottom bottom",scrub:!0}}).fromTo(r,{v:0},{v:1,duration:16*s,ease:"none",onUpdate:o},112*s).fromTo(n,{opacity:0,y:18},{opacity:1,y:0,duration:14*s,ease:"none"},118*s).fromTo(e,{opacity:0,y:18},{opacity:1,y:0,duration:14*s,ease:"none"},130*s).fromTo(t,{opacity:0,y:14},{opacity:1,y:0,duration:14*s,ease:"none"},144*s).to(n,{opacity:0,y:-14,duration:10*s,ease:"none"},255*s).to(e,{opacity:0,y:-14,duration:10*s,ease:"none"},259*s).to(t,{opacity:0,y:-12,duration:10*s,ease:"none"},263*s).to(r,{v:.5,duration:10*s,ease:"none",onUpdate:o},263*s).to(r,{v:0,duration:6*s,ease:"none",onUpdate:o},279*s)}}var Xf=document.querySelector(".voices-intro"),ev=document.getElementById("voiceExplorer");Xf&&ev&&gsap.timeline({scrollTrigger:{trigger:".voice-profile-phase",start:"top 85%",end:"bottom bottom",scrub:!0}}).fromTo(Xf,{opacity:0,y:18},{opacity:1,y:0,duration:.12,ease:"none"},.04).fromTo(ev,{opacity:0,y:24},{opacity:1,y:0,duration:.14,ease:"none"},.16).to(Xf,{opacity:0,y:-14,duration:.08,ease:"none"},.9);var ZA=gsap.timeline({scrollTrigger:{trigger:"#stageObjective",start:"top top",end:"bottom bottom",scrub:!0}});ZA.fromTo("[data-objective]",{opacity:0,y:30},{opacity:1,y:0,duration:.22,ease:"cinematicOut",stagger:.05},.06).to("[data-objective]",{opacity:0,y:-25,duration:.2,ease:"cinematicIn"},.8);(function(){let e=document.getElementById("stageBridge");if(!e)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches){e.classList.add("is-static");return}ScrollTrigger.create({trigger:e,start:"top 80%",end:"bottom 30%",onUpdate:o=>{Wa=o.progress,o.getVelocity()<-1?To=-1:o.getVelocity()>1&&(To=1)},onLeave:()=>{Wa=1,To=1},onLeaveBack:()=>{Wa=0,To=1}});let i=document.querySelector("#stagePipeline .pipe-header"),r=document.getElementById("demoFrame");i&&r&&gsap.timeline({scrollTrigger:{trigger:i,start:"top 125%",end:"top 85%",scrub:.55}}).fromTo(i,{autoAlpha:0,y:14},{autoAlpha:1,y:0,ease:"none"},0).fromTo(r,{autoAlpha:0,y:18,scale:.985},{autoAlpha:1,y:0,scale:1,ease:"none"},0)})();(function(){let e=document.getElementById("methodDemo");!e||typeof ScrollTrigger>"u"||ScrollTrigger.create({trigger:e,start:"top top",end:"bottom bottom",onUpdate:t=>{Yr=t.progress},onLeave:()=>{Yr=1},onLeaveBack:()=>{Yr=0}})})();(function(){let e=document.getElementById("methodDemo");if(!e)return;let t=e.querySelector(".demo-stage"),i=document.getElementById("demoFrame"),r=document.getElementById("demoCaption"),o=[...document.querySelectorAll("#demoSteps button")],s=["El mismo fragmento puede contener se\xF1ales que empujan la decisi\xF3n en direcciones distintas.","\xABLas holguras se han estrechado\xBB: menos capacidad ociosa empuja al lado restrictivo. Una se\xF1al hawkish.","El riesgo inflacionario queda contenido: la lectura se inclina al lado expansivo. Una se\xF1al dovish.","Las dos se\xF1ales conviven en una misma intervenci\xF3n. Aqu\xED se compensan: el modelo devuelve neutral, con un score de \u22120,002."],a=-1;function c(h){h!==a&&(a=h,i.classList.remove("s0","s1","s2","s3"),i.classList.add(`s${h}`),Dv=h,e&&(e.dataset.state=String(h)),r.textContent=s[h],o.forEach((f,g)=>{g===h?f.setAttribute("aria-current","step"):f.removeAttribute("aria-current")}))}let l=o.map(h=>h.querySelector(".demo-step-fill"));function u(h){let f=Math.min(3.9999,Math.max(0,h*4)),g=Math.floor(f),x=f-g,p=g===0?1/0:x/.1,m=g<3?(1-x)/.1:1/0;r.style.opacity=Math.min(1,p,m).toFixed(3),l.forEach((y,_)=>{y&&(y.style.width=`${Math.round(Math.min(1,Math.max(0,f-_))*100)}%`)})}let d=matchMedia("(prefers-reduced-motion: reduce)");if(o.forEach((h,f)=>{h.addEventListener("click",()=>{let g=e.getBoundingClientRect().top+window.scrollY,x=Math.max(1,e.offsetHeight-t.offsetHeight),p=g+x*((f+.5)/4);d.matches?en.scrollTo(p,{immediate:!0}):en.scrollTo(p,{duration:.9,easing:m=>1-Math.pow(1-m,3)})})}),c(0),d.matches){c(3),u(1);return}ScrollTrigger.create({trigger:e,start:"top top",end:"bottom bottom",scrub:!0,onUpdate:h=>{let f=Math.min(3,Math.max(0,Math.floor(h.progress*4)));c(f),u(h.progress)},onLeaveBack:()=>{c(0),u(0)},onLeave:()=>{c(3),u(1)}})})();df(async()=>{let{initTimeline:n}=await Promise.resolve().then(()=>(dE(),uE));n()});var Kv=document.querySelectorAll("[data-quote]");Kv.forEach(n=>{let e=n.dataset.quoteId,t=e?fi.find(a=>a.id===e):null;if(!t)return;let i=n.querySelector(".quote-text"),r=n.querySelector(".quote-author"),o=n.querySelector(".quote-tag"),s=Xy(t);i&&(i.textContent=s?t.text:Ss(t.text)),r&&(r.textContent=`\u2014 ${t.participant}, ${t.formatted_date||t.date}${s?" (comunicado oficial)":""}`),o&&(o.textContent=(t.label||"neutral").charAt(0).toUpperCase()+(t.label||"neutral").slice(1)),n.setAttribute("aria-label",`Abrir cita ${t.label} de ${t.participant}, ${t.formatted_date||t.date}`)});Kv.forEach(n=>{gsap.fromTo(n,{opacity:0,y:24},{opacity:1,y:0,duration:.8,ease:"cinematicOut",scrollTrigger:{trigger:n,start:"top 88%",toggleActions:"play none none reverse"}}),n.addEventListener("click",()=>{let e=n.dataset.quoteId,t=n.dataset.quoteParticipant,i=parseInt(n.dataset.quoteYear,10),r=e?fi.findIndex(o=>o.id===e):-1;if(r<0&&t&&(r=fi.findIndex(o=>o.participant===t&&o.year===i)),r<0&&t&&(r=fi.findIndex(o=>o.participant===t)),r>=0){xo.card=n,Ts(r);let o=n.getBoundingClientRect();oc(r,{x:o.left+o.width/2,y:o.top+o.height/2})}}),n.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),n.click())})});document.querySelectorAll("[data-closing]").forEach(n=>{if(n.matches("a, button")){gsap.fromTo(n,{opacity:0,y:16},{opacity:1,y:0,duration:.9,ease:"cinematicOut",scrollTrigger:{trigger:n,start:"top 92%",toggleActions:"play none none reverse"}});return}let e=n.textContent.replace(/\s+/g," ").trim(),t=new SplitText(n,{type:"words",wordsClass:"word-reveal",aria:"none"});t.words.forEach(r=>r.setAttribute("aria-hidden","true"));let i=document.createElement("span");i.className="sr-only",i.textContent=e,n.appendChild(i),gsap.fromTo(t.words,{opacity:0,y:12},{opacity:1,y:0,duration:.7,stagger:.028,ease:"cinematicOut",scrollTrigger:{trigger:n,start:"top 85%",toggleActions:"play none none reverse"}})});var $A=[{trigger:"#stageObjective",color:"#0c1020"},{trigger:"#stageRoom",color:"#0b0f1c"},{trigger:"#stagePipeline",color:"#0c1020"},{trigger:"#stageResults",color:"#0b0f1c"},{trigger:"#stageVoices",color:"#0b101c"},{trigger:"#stageClosing",color:"#0a0e1a"}];$A.forEach(({trigger:n,color:e})=>{ScrollTrigger.create({id:`bg${n}`,trigger:n,start:"top center",end:"bottom center",onToggle:t=>{t.isActive&&(gsap.to("html",{backgroundColor:e,duration:1.2,ease:"power2.inOut"}),gsap.to("body",{backgroundColor:e,duration:1.2,ease:"power2.inOut"}))}})});var kr=document.getElementById("ambientGlow"),tv=kr||document.documentElement,JA=[{trigger:"#hero",alpha:.16},{trigger:"#stageObjective",alpha:.14},{trigger:"#stageRoom",alpha:.07},{trigger:"#stagePipeline",alpha:.018},{trigger:"#stageResults",alpha:.035},{trigger:"#stageVoices",alpha:.035},{trigger:"#stageClosing",alpha:.08}];function Mp(n,e=!1){if(e){kr?kr.style.opacity=String(n):tv.style.setProperty("--ambient-alpha",String(n));return}let t=()=>kr&&kr.classList.remove("is-fading");kr&&kr.classList.add("is-fading"),gsap.to(tv,{...kr?{opacity:n}:{"--ambient-alpha":n},duration:1.25,ease:"power2.inOut",overwrite:"auto",onComplete:t,onInterrupt:t})}Mp(.16,!0);JA.forEach(({trigger:n,alpha:e})=>{ScrollTrigger.create({id:`ambient${n}`,trigger:n,start:"top center",end:"bottom center",onEnter:()=>Mp(e),onEnterBack:()=>Mp(e)})});var iv=0,QA=()=>{ScrollTrigger.sort(),ScrollTrigger.refresh(),clearTimeout(iv),iv=setTimeout(()=>{ScrollTrigger.sort(),ScrollTrigger.refresh()},120)},e1=()=>{jv(),qp(),Hv(),QA()},nv=0,t1=150;function Xu(){clearTimeout(nv),nv=setTimeout(e1,t1)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(Xu);window.addEventListener("load",Xu);qa.onLoad=(()=>{let n=qa.onLoad;return()=>{n(),Xu()}})();hf(Xu);(function(){if(!new URLSearchParams(location.search).has("probe"))return;let e=document.createElement("pre");e.style.cssText="position:fixed;left:8px;bottom:8px;z-index:99999;background:rgba(0,0,0,.85);color:#7CFC7C;font:12px/1.35 monospace;padding:8px;margin:0;pointer-events:none;border-radius:6px;max-width:92vw;white-space:pre-wrap",document.body.appendChild(e),window.__probe=[];let t=()=>{let i=document.querySelector("#methodDemo .demo-frame"),r=document.querySelector("#methodDemo .demo-stage");if(i&&r){let o=i.getBoundingClientRect(),s=r.getBoundingClientRect(),a={scrollY:Math.round(window.scrollY),stageTop:Math.round(s.top*10)/10,frameTop:Math.round(o.top*10)/10,offset:Math.round((o.top-s.top)*10)/10};window.__probe.push(a),window.__probe.length>3e3&&window.__probe.shift(),e.textContent=`scrollY ${a.scrollY}
stageTop ${a.stageTop}
frameTop ${a.frameTop}
offset ${a.offset}  (debe ser constante)`}requestAnimationFrame(t)};t()})();(function(){try{let l="color:#ffd76a;background:#0a0e1a;padding:2px 8px;border-radius:3px;",u="color:#8a93a6;background:#0a0e1a;padding:2px 0;";console.log("%cRPM \xB7 La sala donde ocurre la pol\xEDtica monetaria",l+"font-weight:bold;font-size:13px;"),console.log("%cThree.js + scroll cuadro a cuadro. Once a\xF1os de actas del Consejo del Banco Central de Chile, 2005\u20132015.",u),console.log("%cSi est\xE1s leyendo esto, eres de los nuestros: view-source bienvenido.",u)}catch{}let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?"Vuelve a la sala \xB7 RPM 2005\u20132015":t});let i=document.createElement("div");i.className="wow-grain",i.setAttribute("aria-hidden","true");let r=document.createElement("div");r.className="wow-vignette",r.setAttribute("aria-hidden","true"),document.body.appendChild(r),document.body.appendChild(i),document.addEventListener("click",l=>{let u=l.target?.closest?.('a[href^="#"]:not(.skip-link)');if(!u)return;let d=u.getAttribute("href");if(!d||d.length<2)return;let h=document.querySelector(d);h&&(l.preventDefault(),en.scrollTo(h,{duration:e?0:1.7,easing:f=>1-Math.pow(1-f,4)}),h.setAttribute("tabindex","-1"),h.focus({preventScroll:!0}))});let o=[...document.querySelectorAll(".closing-cta, .voice-detail-actions button, .voice-detail-actions a")],s=9,a=(l,u)=>{for(let d=0;d<o.length;d++){let h=o[d],f=h.getBoundingClientRect();if(f.width===0){h.style.transform&&(h.style.transform="");continue}let g=l-(f.left+f.width/2),x=u-(f.top+f.height/2),p=Math.max(f.width,f.height)*.75+46,m=Math.hypot(g,x);if(m<p){let y=(1-m/p)*.32,_=U.clamp(g*y,-s,s),v=U.clamp(x*y,-s,s);h.style.transition="transform .18s ease-out",h.style.transform=`translate(${_.toFixed(1)}px, ${v.toFixed(1)}px)`}else h.style.transform&&(h.style.transition="transform .55s cubic-bezier(0.22, 1.4, 0.36, 1)",h.style.transform="")}};window.addEventListener("pointermove",l=>{l.pointerType!=="touch"&&a(l.clientX,l.clientY)},{passive:!0});let c="border-color .35s cubic-bezier(0.16,1,0.3,1), box-shadow .35s cubic-bezier(0.16,1,0.3,1)";document.querySelectorAll(".quote-card").forEach(l=>{l.addEventListener("pointermove",u=>{if(u.pointerType==="touch")return;let d=l.getBoundingClientRect(),h=(u.clientX-d.left)/d.width-.5,f=(u.clientY-d.top)/d.height-.5;l.style.transition=`transform .12s ease-out, ${c}`,l.style.transform=`perspective(800px) rotateX(${(-f*5).toFixed(2)}deg) rotateY(${(h*6).toFixed(2)}deg) translateY(-3px)`}),l.addEventListener("pointerleave",()=>{l.style.transition=`transform .6s cubic-bezier(0.22, 1.2, 0.36, 1), ${c}`,l.style.transform=""})})})();(function(){let e=[...document.querySelectorAll("#methodEvaluation strong[data-count]")];if(!e.length||St||!("IntersectionObserver"in window))return;let t=(r,o,s)=>r.toFixed(o).replace(".",",")+s.replace(/&nbsp;/g,"\xA0"),i=(r,o)=>{let s=parseFloat(r.dataset.count),a=parseInt(r.dataset.decimals||"0",10),c=r.dataset.suffix||"",l=1500,u=performance.now()+o,d=h=>{let f=Math.min(Math.max((h-u)/l,0),1),g=1-Math.pow(1-f,4);r.textContent=t(s*g,a,c),f<1&&requestAnimationFrame(d)};requestAnimationFrame(d)};hf(()=>{let r=new IntersectionObserver(o=>{o.some(s=>s.isIntersecting)&&(r.disconnect(),e.forEach((s,a)=>i(s,a*120)))},{threshold:.4});r.observe(e[0].closest(".method-eval-grid")||e[0])})})();
