import{i as m,h as t,e,u as p,s as r,a as f,f as d,p as u,b as c,m as b,c as n,o as y,d as v}from"./theme-C96iaNRK.js";const i=(a,s=document)=>s.querySelector(a),$=(a,s)=>`<a href="${e(a)}" target="_blank" rel="noopener">${e(s)}</a>`;function g(){const a=[{href:"#uses",label:"Карта"},{href:"#film",label:"Фильм"},{href:"#story",label:"История"},{href:t.ctaPrimary.href,label:t.ctaPrimary.label}];i("#nav").innerHTML=a.map(s=>`<a href="${e(s.href)}">${e(s.label)}</a>`).join("")}function j(){const a=`/atlas-dona/${t.image.src}`,s=t.image.srcset.split(",").map(l=>{const[o,h]=l.trim().split(" ");return`/atlas-dona/${o} ${h}`}).join(", ");i("#hero").innerHTML=`
    <div class="hero__text">
      <div class="chips">${t.chips.map((l,o)=>`<span class="chip${o===0?" hot":""}">${e(l)}</span>`).join("")}</div>
      <p class="eyebrow">${e(t.eyebrow)}</p>
      <h1>${e(t.title)}</h1>
      <p class="lead">${e(t.lead)}</p>
      <div class="btns">
        <a class="btn p" href="${e(t.ctaPrimary.href)}">${e(t.ctaPrimary.label)}</a>
        <a class="btn" href="${e(t.ctaSecondary.href)}">${e(t.ctaSecondary.label)}</a>
      </div>
    </div>
    <figure class="hero__fig">
      <img src="${e(a)}" srcset="${e(s)}" sizes="(max-width: 760px) calc(100vw - 32px), 560px" width="800" height="450" alt="${e(t.image.alt)}" decoding="async" />
    </figure>`}function H(){i("#uses").innerHTML=`
    <h2>${e(p.title)}</h2>
    <ul class="uses">${p.items.map((a,s)=>`<li><i>${String(s+1).padStart(2,"0")}</i><div><h3>${e(a.title)}</h3><p>${e(a.text)}</p></div></li>`).join("")}</ul>`}function x(){i("#stats").innerHTML=`
    <h2>${e(r.title)}</h2>
    <p class="sub">${e(r.lead)}</p>
    <ul class="stats">${r.items.map(a=>`<li><b>${e(a.value)}</b><span>${e(a.label)}</span><em>${e(a.note)}</em></li>`).join("")}</ul>
    ${r.notes.map(a=>`<p class="note">${e(a)}</p>`).join("")}
    <p class="note">${e(f.text)}</p>`}function T(){i("#film").innerHTML=`
    <h2>${e(d.title)}</h2>
    ${u()}`}function L(){i("#story").innerHTML=`
    <h2>${e(c.title)}</h2>
    ${c.paras.map(a=>`<p class="prose">${b(a)}</p>`).join("")}
    <p class="links">${c.links.map(a=>$(a.href,a.name)).join(" · ")}</p>`}function M(){i("#foot").innerHTML=`
    <h2>${e(n.title)}</h2>
    <p class="attrib">${e(n.formula)}</p>
    <p class="note">${e(n.note)}</p>
    ${n.groups.map(a=>`<h3 class="h3">${e(a.title)}</h3><ul class="srcs">${a.items.map(s=>`<li>${$(s.href,s.name)}</li>`).join("")}</ul>`).join("")}
    <p class="meta">${e(y.note)} ${e(v.asOf)}.</p>`}m();g();j();H();x();T();L();M();
