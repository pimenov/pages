import{i as d,h as t,e,b as n,u as o,s as r,a as b,f as u,p as f,c as p,m as y,d as l,o as g,g as v}from"./theme-BtmEfzNX.js";const i=(a,s=document)=>s.querySelector(a),c=(a,s)=>`<a href="${e(a)}" target="_blank" rel="noopener">${e(s)}</a>`;function _(){const a=[{href:"#uses",label:"Карта"},{href:"#film",label:"Фильм"},{href:"#story",label:"История"},{href:t.ctaPrimary.href,label:t.ctaPrimary.label}];i("#nav").innerHTML=a.map(s=>`<a href="${e(s.href)}">${e(s.label)}</a>`).join("")}function j(){i("#hero").innerHTML=`
    <div class="hero__text">
      <div class="chips">${t.chips.map((a,s)=>`<span class="chip${s===0?" hot":""}">${e(a)}</span>`).join("")}</div>
      <p class="eyebrow">${e(t.eyebrow)}</p>
      <h1>${e(t.title)}</h1>
      <p class="lead">${e(t.lead)}</p>
      <div class="btns">
        <a class="btn" href="${e(t.ctaSecondary.href)}">${e(t.ctaSecondary.label)}</a>
      </div>
    </div>`}function H(){const a="/atlas-dona/",s=n.image.webp.split(",").map($=>{const[h,m]=$.trim().split(" ");return`${a}${h} ${m}`}).join(", ");i("#open").innerHTML=`
    <a class="banner" href="${e(n.href)}" aria-label="${e(n.label)}. ${e(n.caption)}">
      <picture>
        <source type="image/webp" srcset="${e(s)}" sizes="100vw" />
        <img src="${a}${e(n.image.src)}" alt="${e(n.image.alt)}" width="${n.image.width}" height="${n.image.height}" decoding="async" />
      </picture>
      <span class="banner__shade" aria-hidden="true"></span>
      <span class="banner__in">
        <span class="banner__title">${e(n.label)}</span>
        <span class="banner__cap">${e(n.caption)}</span>
      </span>
    </a>`}function w(){i("#uses").innerHTML=`
    <h2>${e(o.title)}</h2>
    <ul class="uses">${o.items.map((a,s)=>`<li><i>${String(s+1).padStart(2,"0")}</i><div><h3>${e(a.title)}</h3><p>${e(a.text)}</p></div></li>`).join("")}</ul>`}function T(){i("#stats").innerHTML=`
    <h2>${e(r.title)}</h2>
    <p class="sub">${e(r.lead)}</p>
    <ul class="stats">${r.items.map(a=>`<li><b>${e(a.value)}</b><span>${e(a.label)}</span><em>${e(a.note)}</em></li>`).join("")}</ul>
    ${r.notes.map(a=>`<p class="note">${e(a)}</p>`).join("")}
    <p class="note">${e(b.text)}</p>`}function L(){i("#film").innerHTML=`
    <h2>${e(u.title)}</h2>
    ${f()}`}function M(){i("#story").innerHTML=`
    <h2>${e(p.title)}</h2>
    ${p.paras.map(a=>`<p class="prose">${y(a)}</p>`).join("")}
    <p class="links">${p.links.map(a=>c(a.href,a.name)).join(" · ")}</p>`}function S(){i("#foot").innerHTML=`
    <h2>${e(l.title)}</h2>
    <p class="attrib">${e(l.formula)}</p>
    <p class="note">${e(l.note)}</p>
    ${l.groups.map(a=>`<h3 class="h3">${e(a.title)}</h3><ul class="srcs">${a.items.map(s=>`<li>${c(s.href,s.name)}</li>`).join("")}</ul>`).join("")}
    <p class="meta">${e(g.note)} ${e(v.asOf)}.</p>`}d();_();j();H();w();T();L();M();S();
