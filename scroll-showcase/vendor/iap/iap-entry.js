import{g as Qe,h as en,j as Me,m as $,n as Se,p as nn,t as tn}from"./chunk-CLHGKENF.js";import{a as an,b as rn,c as sn,d as on,e as ln,f as dn,g as ge,h as un,i as mn,j as fn,k as cn,l as gn,m as hn,n as pn,o as yn,p as vn}from"./chunk-LMYENCS6.js";import"./chunk-I7AUKTXE.js";var re=[{fraction:.5,px:0},{fraction:.5,px:0}];function Oe(e,n,t,a=re){let[r,s]=n,[o,l]=t;if(!(r>0&&s>0&&o>0&&l>0))return{scale:[1,1],offset:[0,0]};let y=Math.min(r/o,s/l),m=e==="contain"?y:e==="cover"?Math.max(r/o,s/l):e==="none"?1:e==="scale-down"?Math.min(1,y):void 0,f=m===void 0?[r,s]:[o*m,l*m],h=(c,E,{fraction:U,px:T})=>[c/E,(U*(E-c)-T)/E],[k,_]=h(r,f[0],a[0]),[z,A]=h(s,f[1],a[1]);return{scale:[k,z],offset:[_,A]}}var bn={left:0,top:0,center:.5,right:1,bottom:1};function wn(e){if(e in bn)return{fraction:bn[e],px:0};let n=e.startsWith("calc(")&&e.endsWith(")")?e.slice(5,-1):e,t=0,a=0,r=n.trim(),s=1;for(;r;){let o=/^(-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%|px)?\s*/i.exec(r);if(!o)return;let l=Number(o[1])*s;if(o[2]==="%")t+=l/100;else if(o[2]==="px"||l===0)a+=l;else return;if(r=r.slice(o[0].length),!r)break;let y=/^([+-])\s+/.exec(r);if(!y)return;s=y[1]==="-"?-1:1,r=r.slice(y[0].length)}return{fraction:t,px:a}}function Pe(e){let n=e.trim().toLowerCase().match(/calc\([^)]*\)|\S+/g)??[];if(n.length===1&&n.push("center"),n.length!==2)return re;let[t,a]=n[0]==="top"||n[0]==="bottom"||n[1]==="left"||n[1]==="right"?[n[1],n[0]]:[n[0],n[1]],r=wn(t),s=wn(a);return r&&s?[r,s]:re}var oe=new Set,pt=18,kn=.02,be=!1,X="unknown",W;function Pn(){return typeof window<"u"&&"DeviceOrientationEvent"in window}function yt(){return typeof window<"u"&&window.matchMedia?.("(hover: none) and (pointer: coarse)").matches===!0}function vt(){return W!==void 0}var bt=new Set;function Ae(e){if(X===e)return;X=e;let n=Le();for(let t of bt)t(n)}function wt(){let e=window.DeviceOrientationEvent;return X==="unknown"&&typeof e?.requestPermission=="function"}function Le(){return Pn()?typeof window.DeviceOrientationEvent?.requestPermission!="function"?"not-required":X==="unknown"?"prompt":X:"unavailable"}async function kt(){let e=window.DeviceOrientationEvent;if(typeof e?.requestPermission!="function")return Le();try{Ae(await e.requestPermission()==="granted"?"granted":"denied")}catch{Ae("denied")}return X==="granted"&&Rn(),Le()}function _t(){return((screen.orientation?.angle??window.orientation??0)%360+360)%360}function Cn(e){let{gamma:n,beta:t}=e;if(n===null||t===null||!Number.isFinite(n)||!Number.isFinite(t))return;X==="unknown"&&Ae("granted");let a=_t();a===90?[n,t]=[t,-n]:a===270?[n,t]=[-t,n]:a===180&&([n,t]=[-n,-t]),W?.angle!==a&&(W={angle:a,x:n,y:t}),W.x+=(n-W.x)*kn,W.y+=(t-W.y)*kn;let r=l=>Math.max(-1,Math.min(1,l/pt)),s=r(n-W.x),o=r(t-W.y);for(let l of oe)l(s,o)}function Rn(){be||oe.size===0||X==="denied"||(be=!0,window.addEventListener("deviceorientation",Cn))}function zt(){be&&(be=!1,W=void 0,window.removeEventListener("deviceorientation",Cn))}function xt(e){return oe.add(e),Rn(),()=>{oe.delete(e),oe.size===0&&zt()}}var Nt=["hover","gyro","scroll","sway","manual"],le=e=>typeof e=="number"&&Number.isFinite(e);function _n(e){if(le(e))return e;if(!e||typeof e!="object")return;let{x:n,y:t}=e,a={};return le(n)&&(a.x=n),le(t)&&(a.y=t),a}function Bn(e){let n=e?.trim();if(!n)return 1;let t=Number(n);if(Number.isFinite(t))return t;if(!n.startsWith("{")){let s=n.split(/\s*,\s*|\s+/),[o,l]=s.map(Number);return s.length===2&&Number.isFinite(o)&&Number.isFinite(l)?{x:o,y:l}:1}let a;try{a=JSON.parse(n)}catch{return 1}if(!a||typeof a!="object"||Array.isArray(a))return 1;let r=_n(a);for(let s of Nt){let o=_n(a[s]);o!==void 0&&(r[s]=o)}return r}function Fn(e){return typeof e=="string"||typeof e=="number"?String(e):Object.keys(e).filter(n=>e[n]!==void 0).length===2&&le(e.x)&&le(e.y)?`${e.x} ${e.y}`:JSON.stringify(e)}function Mt(e,n){if(typeof e=="number")return[e,e];let t=e[n],a=r=>typeof t=="number"?t:t?.[r]??e[r]??1;return[a("x"),a("y")]}var de=new Set,he=!1;function zn(e){if(e.pointerType==="touch")return;let n={x:e.clientX,y:e.clientY};for(let t of de)t(n)}function De(){for(let e of de)e(null)}function xn(e){e.relatedTarget||De()}function St(e){return de.add(e),he||(he=!0,addEventListener("pointermove",zn,{passive:!0}),document.addEventListener("pointerout",xn),addEventListener("blur",De)),()=>{de.delete(e),de.size===0&&he&&(he=!1,removeEventListener("pointermove",zn),document.removeEventListener("pointerout",xn),removeEventListener("blur",De))}}var se=new Set,ue;function Et(){ue=void 0;for(let e of se)e()}function pe(){ue??=requestAnimationFrame(Et)}function Ut(e){return se.add(e),se.size===1&&(document.addEventListener("scroll",pe,{capture:!0,passive:!0}),addEventListener("resize",pe,{passive:!0})),()=>{se.delete(e),se.size===0&&(document.removeEventListener("scroll",pe,{capture:!0}),removeEventListener("resize",pe),ue!==void 0&&cancelAnimationFrame(ue),ue=void 0)}}function Nn(e,n,t){let a=(t+n)/2;if(a<=0)return 0;let r=(e+n/2-t/2)/a;return Math.max(-1,Math.min(1,r))}var Tt=["auto","hover","gyro","scroll","manual","self-hover","page-hover","both"],ke={"self-hover":"`hover`","page-hover":'`hover` with `trigger-hover-target="document"`',both:"`hover gyro`"},At=new Set(Tt);function _e(e){return(e??"").trim().toLowerCase().split(/\s+/).filter(n=>At.has(n))}function Z(e){let n=e?.trim();if(!n)return null;let t=n.toLowerCase();return t==="self"||t==="document"?t:n}function Lt(e,n,t){let a=_e(e),r=new Set;for(let l of a.length?a:["auto"])switch(l){case"hover":case"self-hover":case"page-hover":r.add("hover");break;case"gyro":case"scroll":r.add(l);break;case"both":r.add("hover").add("gyro");break;case"auto":t?r.add("gyro").add("scroll"):r.add("hover")}let s=Z(n.target),o=a.includes("page-hover")&&!a.includes("self-hover")?"document":"self";return{inputs:r,scrollFallback:r.has("scroll")&&!a.includes("scroll"),hoverTarget:Z(n.hover)??s??o,scrollTarget:Z(n.scroll)??s??"self",deprecated:a.filter(l=>l in ke)}}function Mn(e,n,t){let a=n-t;return a<=0?0:Math.max(-1,Math.min(1,1-2*(e/a)))}function Q(e,n,t,a){if(e===null||e.trim()==="")return n;let r=Number(e);return Number.isFinite(r)?Math.min(a,Math.max(t,r)):n}function ee(e,n,t){let a=e?.trim().toLowerCase();return n.includes(a??"")?a:t}function jn(e){if(e===null)return null;let n=e.trim();return/^\d+(?:\.\d+)?$/.test(n)?`${n}px`:null}function Ee(e,n){return n<=0?1:1-Math.exp(-e/(n/1e3))}var Sn=e=>Math.max(-1,Math.min(1,e)),En=new Set;function Dt(e,n){En.has(e)||(En.add(e),console.warn(`[img-auto-parallax] ${n}`))}function Gn(e={}){let n=e.element??null,t=e.trigger??"auto",a=e.triggerTarget??null,r=e.triggerHoverTarget??null,s=e.triggerScrollTarget??null,o=e.multiplier??1,l=e.invert??!1,y=e.idle??"none",m=e.smoothing??150,f=e.focusDepth,h=e.focusBlur??0,k=e.focusBlurOn??"always",_=e.visible??!0,z=e.onChange,A=e.onWarn??Dt,c=!1,E=null,U,T,b,w,p,M=!1,N=null,L=!1;function g(i){N?.[0]===i?.[0]&&N?.[1]===i?.[1]||(N=i,L=!0)}let u=[0,0],v=[0,0],S,j=Math.random()*77,D=!1,F,I=0,C=k==="hover"?0:1,H=0;function q(){return Lt(t,{target:a,hover:r,scroll:s},yt())}function Ge(i){if(i==="self")return n;if(i==="document")return null;let d=n?.getRootNode()??document;try{return d.querySelector(i)??(d===document?null:document.querySelector(i))}catch{return A(`selector ${i}`,`\`${i}\` is not a valid trigger target: use \`self\`, \`document\` or a CSS selector.`),null}}function $e(i){let[d,x]=Mt(o,i);return l?[-d,-x]:[d,x]}function Ie(){if(S){let[i,d]=$e(S.source);v[0]=S.x*i,v[1]=S.y*d}z?.()}function Y(i,d,x){D=!0,S={source:x,x:Sn(i),y:Sn(d)},Ie()}function ie(){if(!_||p?.matches)return;let i=q().scrollTarget;if(i==="document"){let x=document.scrollingElement??document.documentElement;Y(Mn(x.scrollLeft,x.scrollWidth,x.clientWidth),Mn(x.scrollTop,x.scrollHeight,x.clientHeight),"scroll");return}let d=Ge(i)?.getBoundingClientRect();!d?.width||!d.height||Y(Nn(d.left,d.width,innerWidth),Nn(d.top,d.height,innerHeight),"scroll")}function ne(){D=!1,N=null,M=!1,S=void 0,v[0]=v[1]=0,w==="explicit"&&ie(),z?.()}function We(){let{inputs:i,hoverTarget:d}=q();return i.has("hover")&&d==="self"}function gt(i){if(!_)return;if(!i){ne();return}let d=n?.getBoundingClientRect();if(!d?.width||!d.height)return;let x=q().hoverTarget,O=(i.x-d.left)/d.width,P=(i.y-d.top)/d.height,te=O>=0&&O<=1&&P>=0&&P<=1?[O,P]:null;if(x==="document")g(te),Y((i.x-(d.left+d.width/2))/Math.max(1,innerWidth/2),(i.y-(d.top+d.height/2))/Math.max(1,innerHeight/2),"hover");else{let G=Ge(x)?.getBoundingClientRect(),J=G?.width?(i.x-G.left)/G.width:-1,K=G?.height?(i.y-G.top)/G.height:-1;if(J<0||J>1||K<0||K>1){M&&ne();return}M=!0,g(te),Y(J*2-1,K*2-1,"hover")}}function qe(i){if(!We()||!n||i.pointerType==="touch"&&U)return;let d=n.getBoundingClientRect();if(!d.width||!d.height)return;let x=(i.clientX-d.left)/d.width,O=(i.clientY-d.top)/d.height;g([x,O]),Y(x*2-1,O*2-1,"hover")}function He(i){We()&&(i.pointerType==="touch"&&U||ne())}function Ke(){U&&wt()&&kt()}function Ne(){E&&(E.removeEventListener("pointermove",qe),E.removeEventListener("pointerleave",He),E.removeEventListener("click",Ke),E=null)}function Ve(){if(!c||!n){Ne();return}E!==n&&(Ne(),n.addEventListener("pointermove",qe),n.addEventListener("pointerleave",He),n.addEventListener("click",Ke),E=n)}function Xe(i=q()){let d;if(c&&i.inputs.has("scroll")&&(i.scrollFallback?vt()||(d="fallback"):d="explicit"),d===w||(b?.(),b=void 0,w=d,!d))return;let x=Ut(ie);if(d==="explicit"){b=x,ie();return}let O=window.matchMedia?.("(prefers-reduced-motion: reduce)");p=O;let P=()=>{O?.matches&&S?.source==="scroll"&&ne()};O?.addEventListener("change",P),b=()=>{x(),O?.removeEventListener("change",P),p=void 0}}function Ye(){let i=q(),{inputs:d,hoverTarget:x}=i,O=c&&d.has("gyro")&&Pn();O&&!U?U=xt((te,G)=>{w==="fallback"&&Xe(),_&&Y(te,G,"gyro")}):!O&&U&&(U(),U=void 0);let P=c&&d.has("hover")&&x!=="self";P&&!T?T=St(gt):!P&&T&&(T(),T=void 0),Xe(i)}return{get pointer(){return u},get engaged(){return D},connect(){c||(c=!0,Ve(),Ye())},disconnect(){c&&(c=!1,Ne(),U?.(),U=void 0,T?.(),T=void 0,b?.(),b=void 0,w=void 0,F=void 0)},configure(i){let d=!1,x=!1;"element"in i&&i.element!==n&&(n=i.element??null,Ve()),"trigger"in i&&i.trigger!==void 0&&i.trigger!==t&&(t=i.trigger,d=!0),"triggerTarget"in i&&i.triggerTarget!==a&&(a=i.triggerTarget??null,d=!0),"triggerHoverTarget"in i&&i.triggerHoverTarget!==r&&(r=i.triggerHoverTarget??null,d=!0),"triggerScrollTarget"in i&&i.triggerScrollTarget!==s&&(s=i.triggerScrollTarget??null,d=!0),"multiplier"in i&&i.multiplier!==void 0&&(o=i.multiplier,x=!0),"invert"in i&&i.invert!==void 0&&i.invert!==l&&(l=i.invert,x=!0),"idle"in i&&i.idle!==void 0&&(y=i.idle),"smoothing"in i&&i.smoothing!==void 0&&(m=i.smoothing),"focusDepth"in i&&i.focusDepth!==void 0&&i.focusDepth!==f&&(f!==void 0&&(L=!0),f=i.focusDepth),"focusBlur"in i&&i.focusBlur!==void 0&&(h=i.focusBlur,h<=0&&(H=0)),"focusBlurOn"in i&&i.focusBlurOn!==void 0&&(k=i.focusBlurOn),"visible"in i&&i.visible!==void 0&&(_=i.visible),"onChange"in i&&(z=i.onChange),"onWarn"in i&&i.onWarn&&(A=i.onWarn),d?(ne(),Ye()):x?Ie():z?.()},setVisible(i){_=i,_&&w==="explicit"&&ie()},setPointer(i,d=0){i===null?ne():Y(i,d,"manual")},reset(){u[0]=u[1]=v[0]=v[1]=0,S=void 0,D=!1,N=null,M=!1,I=0,C=k==="hover"?0:1,H=0,L=!1,F=void 0},snapBlur(i){C=i},sampleScroll(){w==="explicit"&&ie()},step(i){let d=y==="sway"&&!D&&_;if(d){let V=i/1e3+j,[ce,ht]=$e("sway");v[0]=Math.sin(V*Math.PI*2/7)*.6*ce,v[1]=Math.sin(V*Math.PI*2/11)*.35*ht}let x=F===void 0?1/60:Math.min(.1,(i-F)/1e3),O=Ee(x,m),P=!1,te=S?.source==="hover"&&!N,G=D&&!te,J=G||d?1:0,K=k==="always"||G&&N?1:0;Math.abs(J-I)>.001?(I+=(J-I)*Ee(x,250),P=!0):I=J,Math.abs(K-C)>.001?(C+=(K-C)*Ee(x,250),P=!0):C=K;for(let V of[0,1]){let ce=v[V]-u[V];Math.abs(ce)>1e-4?(u[V]+=ce*O,P=!0):u[V]=v[V]}let Je=h>0&&(C>0||K>0);(P||L)&&Je&&(H=i+800),L=!1;let Ze=P||d||Je&&i<H;return F=Ze?i:void 0,{pointer:[u[0],u[1]],focusPoint:N?[N[0],N[1]]:[u[0]*.5+.5,u[1]*.5+.5],follow:I,blur:C,dt:x,engaged:D,active:Ze}},peek(){return{pointer:[u[0],u[1]],focusPoint:N?[N[0],N[1]]:[u[0]*.5+.5,u[1]*.5+.5],follow:I,blur:C,dt:1/60,engaged:D,active:!1}},pauseClock(){F=void 0},dispose(){this.disconnect(),this.reset()}}}var $n=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach($n),e),Un=$n({version:2,wgsl:`// One half of a morphological closing of nearness (dilate, then erode): run
// once with mode 0 (max) and again with mode 1 (min) on the result. Closing
// fills thin far-depth slivers that cut into a near surface, like the feathered
// top edge of a roof against the sky, without growing the surface itself.
// Left alone, those slivers keep the near surface's colour but the far depth,
// so they stay behind as a ghost outline when the surface moves.
struct Uniforms {
  size: vec2u,
  radius: i32,
  /** 0 = max (dilate the near side), 1 = min (erode it back). */
  mode: u32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> closed: array<f32>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= uniforms.size.x || id.y >= uniforms.size.y) {
    return;
  }
  let limit = vec2i(uniforms.size) - vec2i(1);
  let r = uniforms.radius;
  let index = id.y * uniforms.size.x + id.x;
  var value = source[index];
  for (var dy = -r; dy <= r; dy = dy + 1) {
    for (var dx = -r; dx <= r; dx = dx + 1) {
      // A disc, so diagonal edges are treated like straight ones.
      if (dx * dx + dy * dy > r * r) {
        continue;
      }
      let p = clamp(vec2i(id.xy) + vec2i(dx, dy), vec2i(0), limit);
      let n = source[u32(p.y) * uniforms.size.x + u32(p.x)];
      value = select(max(value, n), min(value, n), uniforms.mode == 1u);
    }
  }
  closed[index] = value;
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_baa77d65__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_baa77d65__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"radius",type:{kind:"scalar",name:"i32"}},{name:"mode",type:{kind:"scalar",name:"u32"}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_baa77d65__Uniforms"},align:8,size:16,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"radius",offset:8,align:4,size:4,type:{kind:"scalar",name:"i32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"i32"},align:4,size:4}},{name:"mode",offset:12,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}},{group:0,binding:1,name:"source",mangledName:"source",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"source",mangledName:"source",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"source[]",mangledName:"source[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"closed",mangledName:"closed",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"closed",mangledName:"closed",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"closed[]",mangledName:"closed[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_baa77d65__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"radius",type:{kind:"scalar",name:"i32"}},{name:"mode",type:{kind:"scalar",name:"u32"}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_baa77d65__Uniforms"},align:8,size:16,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"radius",offset:8,align:4,size:4,type:{kind:"scalar",name:"i32"},layout:{name:"radius",mangledName:"radius",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"i32"},align:4,size:4}},{name:"mode",offset:12,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]},{name:"source",mangledName:"source",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"source[]",mangledName:"source[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"closed",mangledName:"closed",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"closed[]",mangledName:"closed[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:9995d116b3b57283",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),In=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(In),e),Ot=In({version:2,wgsl:`// Copies the nearness buffer into an r16float target, once per image, for parallax.wgsl
// to sample. The compute passes keep the f32 buffer; rendering reads the texture, which
// filters in hardware (r16float is filterable everywhere, r32float only with a feature).
// A pass, not copyBufferToTexture: that needs 256-byte rows and a matching format.
struct Uniforms {
  size: vec2u,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> nearness: array<f32>;

@fragment
fn fs_main(@builtin(position) position: vec4f) -> @location(0) vec4f {
  // The target is the map's own size, so each fragment is one texel.
  let c = min(vec2u(position.xy), uniforms.size - vec2u(1u));
  return vec4f(nearness[c.y * uniforms.size.x + c.x], 0.0, 0.0, 1.0);
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_2d96d895__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_2d96d895__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_2d96d895__Uniforms"},align:8,size:8,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:8}}},{group:0,binding:1,name:"nearness",mangledName:"nearness",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_2d96d895__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_2d96d895__Uniforms"},align:8,size:8,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}}]},{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:0e9ba7d7660d5c22",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),Wn=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Wn),e),Pt=Wn({version:2,wgsl:`// Converts the model's raw output into 0..1 nearness in a buffer we own, so the
// parallax view can keep redrawing after ONNX Runtime releases its tensor.
struct Uniforms {
  count: u32,
  mode: f32,
  near_meters: f32,
  far_meters: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> depth: array<f32>;
@group(0) @binding(2) var<storage, read> range: array<u32>;
@group(0) @binding(3) var<storage, read_write> nearness: array<f32>;

const PRESENTATION_AUTO_RANGE: f32 = 1.0;

fn value_of(key: u32) -> f32 {
  let bits = select(~key, key & 0x7fffffffu, (key & 0x80000000u) != 0u);
  return bitcast<f32>(bits);
}

fn nearness_of(value: f32) -> f32 {
  if (uniforms.mode == PRESENTATION_AUTO_RANGE) {
    // Relative models output inverse depth: larger means nearer.
    let lo = value_of(range[0]);
    let hi = value_of(range[1]);
    let span = hi - lo;
    if (span <= 0.0) {
      return 0.0;
    }
    return clamp((value - lo) / span, 0.0, 1.0);
  }

  let near = max(uniforms.near_meters, 1e-3);
  let far = max(uniforms.far_meters, near * 1.001);
  let d = clamp(value, near, far);
  return clamp(1.0 - log(d / near) / log(far / near), 0.0, 1.0);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= uniforms.count) {
    return;
  }
  let value = depth[id.x];
  nearness[id.x] = select(0.0, nearness_of(value), value == value);
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_6d0ef7d5__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_6d0ef7d5__Uniforms",members:[{name:"count",type:{kind:"scalar",name:"u32"}},{name:"mode",type:{kind:"scalar",name:"f32"}},{name:"near_meters",type:{kind:"scalar",name:"f32"}},{name:"far_meters",type:{kind:"scalar",name:"f32"}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_6d0ef7d5__Uniforms"},align:4,size:16,members:[{name:"count",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"count",mangledName:"count",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"mode",offset:4,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"near_meters",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"near_meters",mangledName:"near_meters",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"far_meters",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"far_meters",mangledName:"far_meters",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}},{group:0,binding:1,name:"depth",mangledName:"depth",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"depth",mangledName:"depth",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"depth[]",mangledName:"depth[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"range",mangledName:"range",type:{kind:"array",element:{kind:"scalar",name:"u32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"range",mangledName:"range",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"u32"}},align:4,stride:4,element:{name:"range[]",mangledName:"range[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:3,name:"nearness",mangledName:"nearness",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[64,1,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_6d0ef7d5__Uniforms",members:[{name:"count",type:{kind:"scalar",name:"u32"}},{name:"mode",type:{kind:"scalar",name:"f32"}},{name:"near_meters",type:{kind:"scalar",name:"f32"}},{name:"far_meters",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_6d0ef7d5__Uniforms"},align:4,size:16,members:[{name:"count",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"count",mangledName:"count",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"mode",offset:4,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"near_meters",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"near_meters",mangledName:"near_meters",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"far_meters",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"far_meters",mangledName:"far_meters",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},{name:"depth",mangledName:"depth",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"depth[]",mangledName:"depth[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"range",mangledName:"range",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"u32"}},align:4,stride:4,element:{name:"range[]",mangledName:"range[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4},runtimeSized:!0},{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:2b5cc95e72dec489",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),qn=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(qn),e),Ct=qn({version:2,wgsl:`// One 64-thread workgroup reduces a relative-depth frame without a CPU readback.
struct Uniforms {
  count: u32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> depth: array<f32>;
@group(0) @binding(2) var<storage, read_write> range: array<u32>;

const THREADS: u32 = 64u;
var<workgroup> shared_min: array<u32, 64>;
var<workgroup> shared_max: array<u32, 64>;

// Order-preserving float key, allowing integer min/max.
fn key_of(value: f32) -> u32 {
  let bits = bitcast<u32>(value);
  let mask = select(0x80000000u, 0xFFFFFFFFu, (bits & 0x80000000u) != 0u);
  return bits ^ mask;
}

@compute @workgroup_size(64)
fn main(@builtin(local_invocation_index) lane: u32) {
  var local_min = 0xFFFFFFFFu;
  var local_max = 0u;

  var i = lane;
  loop {
    if (i >= uniforms.count) { break; }
    let value = depth[i];
    if (value == value) {
      let key = key_of(value);
      local_min = min(local_min, key);
      local_max = max(local_max, key);
    }
    i = i + THREADS;
  }

  shared_min[lane] = local_min;
  shared_max[lane] = local_max;
  workgroupBarrier();

  var stride = THREADS / 2u;
  loop {
    if (stride == 0u) { break; }
    if (lane < stride) {
      shared_min[lane] = min(shared_min[lane], shared_min[lane + stride]);
      shared_max[lane] = max(shared_max[lane], shared_max[lane + stride]);
    }
    workgroupBarrier();
    stride = stride / 2u;
  }

  if (lane == 0u) {
    range[0] = shared_min[0];
    range[1] = shared_max[0];
  }
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_c7c15893__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_c7c15893__Uniforms",members:[{name:"count",type:{kind:"scalar",name:"u32"}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_c7c15893__Uniforms"},align:4,size:4,members:[{name:"count",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"count",mangledName:"count",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:4}}},{group:0,binding:1,name:"depth",mangledName:"depth",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"depth",mangledName:"depth",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"depth[]",mangledName:"depth[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"range",mangledName:"range",type:{kind:"array",element:{kind:"scalar",name:"u32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"range",mangledName:"range",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"u32"}},align:4,stride:4,element:{name:"range[]",mangledName:"range[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[64,1,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_c7c15893__Uniforms",members:[{name:"count",type:{kind:"scalar",name:"u32"}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_c7c15893__Uniforms"},align:4,size:4,members:[{name:"count",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"count",mangledName:"count",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]},{name:"depth",mangledName:"depth",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"depth[]",mangledName:"depth[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"range",mangledName:"range",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"u32"}},align:4,stride:4,element:{name:"range[]",mangledName:"range[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:55281fe8204957b5",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),Hn=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Hn),e),Rt=Hn({version:2,wgsl:`// Turns soft depth edges into steps, at full resolution. After joint bilateral
// upsampling the edges follow the photo, but still ramp over a few pixels;
// parallax would stretch those ramp pixels across revealed background. Where a
// small window spans a large depth range (an occlusion edge), each pixel snaps to
// one of the local extremes. Gentle slopes, like a receding floor, stay.
// The snap leans to the near side: an edge pixel mixes both colours, and moving it
// with the subject is invisible, while leaving it behind draws a ghost outline.
// On top of that, the near side grows by \`grow\` px into the far side, so the
// subject carries a thin rim of its surroundings instead of leaving its own rim behind.
struct Uniforms {
  size: vec2u,
  /** Pixels the near side grows at an occlusion edge, at most RADIUS. */
  grow: i32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> nearness: array<f32>;
@group(0) @binding(2) var<storage, read_write> sharpened: array<f32>;

const RADIUS: i32 = 4;
/** Local nearness range above which a window counts as an occlusion edge. */
const THRESHOLD: f32 = 0.15;
/** Fraction of the local range above the far extreme that already counts as near. */
const NEAR_BIAS: f32 = 0.3;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= uniforms.size.x || id.y >= uniforms.size.y) {
    return;
  }
  let limit = vec2i(uniforms.size) - vec2i(1);
  let index = id.y * uniforms.size.x + id.x;
  let n = nearness[index];
  var lo = n;
  var hi = n;
  // A plus-shaped window: cheap, and enough to find the two sides of an edge.
  for (var k = -RADIUS; k <= RADIUS; k = k + 1) {
    let h = clamp(vec2i(i32(id.x) + k, i32(id.y)), vec2i(0), limit);
    let v = clamp(vec2i(i32(id.x), i32(id.y) + k), vec2i(0), limit);
    let a = nearness[u32(h.y) * uniforms.size.x + u32(h.x)];
    let b = nearness[u32(v.y) * uniforms.size.x + u32(v.x)];
    lo = min(lo, min(a, b));
    hi = max(hi, max(a, b));
  }
  if (hi - lo < THRESHOLD) {
    sharpened[index] = n;
    return;
  }
  let near_from = lo + (hi - lo) * NEAR_BIAS;
  if (n >= near_from) {
    sharpened[index] = hi;
    return;
  }
  // A far pixel within \`grow\` px of the near side joins it.
  let g = uniforms.grow;
  for (var dy = -g; dy <= g; dy = dy + 1) {
    for (var dx = -g; dx <= g; dx = dx + 1) {
      if (dx * dx + dy * dy > g * g) {
        continue;
      }
      let p = clamp(vec2i(id.xy) + vec2i(dx, dy), vec2i(0), limit);
      if (nearness[u32(p.y) * uniforms.size.x + u32(p.x)] >= near_from) {
        sharpened[index] = hi;
        return;
      }
    }
  }
  sharpened[index] = lo;
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_7a558240__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_7a558240__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"grow",type:{kind:"scalar",name:"i32"}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_7a558240__Uniforms"},align:8,size:16,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"grow",offset:8,align:4,size:4,type:{kind:"scalar",name:"i32"},layout:{name:"grow",mangledName:"grow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"i32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}},{group:0,binding:1,name:"nearness",mangledName:"nearness",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"sharpened",mangledName:"sharpened",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"sharpened",mangledName:"sharpened",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"sharpened[]",mangledName:"sharpened[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_7a558240__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"grow",type:{kind:"scalar",name:"i32"}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_7a558240__Uniforms"},align:8,size:16,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"grow",offset:8,align:4,size:4,type:{kind:"scalar",name:"i32"},layout:{name:"grow",mangledName:"grow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"i32"},align:4,size:4}}]},{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"sharpened",mangledName:"sharpened",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"sharpened[]",mangledName:"sharpened[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:6e530c0be1905748",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),Kn=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Kn),e),Bt=Kn({version:2,wgsl:`// Joint bilateral upsampling (Kopf et al. 2007): resamples nearness to the colour
// image's resolution, weighting each low-res depth texel by how similar its colour
// is to this pixel's colour. Depth edges snap to the photo's own edges instead of
// the model's soft, low-res ones, which is what keeps parallax edges clean.
// Mirrored on the CPU by \`jointBilateralUpsample\` in depth-map.ts.
struct Uniforms {
  low_size: vec2u,
  high_size: vec2u,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> low: array<f32>;
@group(0) @binding(2) var colour: texture_2d<f32>;
@group(0) @binding(3) var<storage, read_write> high: array<f32>;

const RADIUS: i32 = 2;
/** Spatial falloff, in low-res texels. */
const SIGMA_SPACE: f32 = 1.0;
/** Colour falloff, RGB distance in 0..1. */
const SIGMA_RANGE: f32 = 0.08;

fn colour_at(p: vec2i) -> vec3f {
  let c = clamp(p, vec2i(0), vec2i(uniforms.high_size) - vec2i(1));
  return textureLoad(colour, c, 0).rgb;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= uniforms.high_size.x || id.y >= uniforms.high_size.y) {
    return;
  }
  let low_size = vec2f(uniforms.low_size);
  let scale = vec2f(uniforms.high_size) / low_size;
  // This pixel's position in low-res texel space.
  let q = (vec2f(id.xy) + vec2f(0.5)) / scale - vec2f(0.5);
  let base = vec2i(floor(q));
  let centre = colour_at(vec2i(id.xy));
  var sum = 0.0;
  var weight = 0.0;
  for (var dy = -RADIUS; dy <= RADIUS + 1; dy = dy + 1) {
    for (var dx = -RADIUS; dx <= RADIUS + 1; dx = dx + 1) {
      let j = clamp(base + vec2i(dx, dy), vec2i(0), vec2i(uniforms.low_size) - vec2i(1));
      let d = vec2f(j) - q;
      let ws = exp(-dot(d, d) / (2.0 * SIGMA_SPACE * SIGMA_SPACE));
      let guide = colour_at(vec2i((vec2f(j) + vec2f(0.5)) * scale));
      let diff = guide - centre;
      let wr = exp(-dot(diff, diff) / (2.0 * SIGMA_RANGE * SIGMA_RANGE));
      let w = ws * wr + 1e-6;
      sum += low[u32(j.y) * uniforms.low_size.x + u32(j.x)] * w;
      weight += w;
    }
  }
  high[id.y * uniforms.high_size.x + id.x] = sum / weight;
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_b86f4881__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_b86f4881__Uniforms",members:[{name:"low_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"high_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_b86f4881__Uniforms"},align:8,size:16,members:[{name:"low_size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"low_size",mangledName:"low_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"high_size",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"high_size",mangledName:"high_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:16}}},{group:0,binding:1,name:"low",mangledName:"low",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"low",mangledName:"low",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"low[]",mangledName:"low[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"colour",mangledName:"colour",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"high",mangledName:"high",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"high",mangledName:"high",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"high[]",mangledName:"high[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_b86f4881__Uniforms",members:[{name:"low_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"high_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_b86f4881__Uniforms"},align:8,size:16,members:[{name:"low_size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"low_size",mangledName:"low_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"high_size",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"high_size",mangledName:"high_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}}]},{name:"low",mangledName:"low",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"low[]",mangledName:"low[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"high",mangledName:"high",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"high[]",mangledName:"high[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:2a1128aaece0d3c2",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]});function Ft(e){e.destroy?.()}function ye(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function jt(e,n="img-auto-parallax-depth"){let t=$(e,Ct,{label:`${n}-range`}),a=$(e,Pt,{label:`${n}-normalize`}),r=$(e,Bt,{label:`${n}-upsample`}),s=$(e,Un,{label:`${n}-dilate`}),o=$(e,Un,{label:`${n}-erode`}),l=$(e,Rt,{label:`${n}-sharpen`}),y=Me(e,Ot,{label:`${n}-texture`}),m=(g,u)=>e.device.createBuffer({size:Math.max(4,g),usage:["storage","copy_dst"],label:`${n}-${u}`}),f=m(8,"range"),h=m(4,"nearness-low"),k=4,_=m(4,"nearness-full"),z=m(4,"nearness"),A=4,c=[1,1],E=!1,U=0,T=nn(e,{size:[1,1],format:"r16float",label:`${n}-nearness-texture`});function b(g,u,v,S){return u===v?g:(g.dispose(),m(v,S))}function w(g){let u=g[0]*g[1]*4;h=b(h,k,u,"nearness-low"),k=u}function p(g){let u=g[0]*g[1]*4;A!==u&&(_=b(_,A,u,"nearness-full"),z=b(z,A,u,"nearness")),A=u,c=[g[0],g[1]]}function M(){(T.size[0]!==c[0]||T.size[1]!==c[1])&&T.resize(c),y.set({uniforms:{size:c},nearness:z}),Se(e,g=>g.pass({target:T},u=>u.draw(y))),E=!0,U+=1}function N(){let g=[Math.ceil(c[0]/8),Math.ceil(c[1]/8)],u=Math.max(1,Math.round(Math.max(c[0],c[1])/512));s.set({uniforms:{size:c,radius:u,mode:0},source:_,closed:z}),s.dispatch(g[0],g[1]),o.set({uniforms:{size:c,radius:u,mode:1},source:z,closed:_}),o.dispatch(g[0],g[1]),l.set({uniforms:{size:c,grow:Math.min(4,Math.max(1,Math.round(Math.max(c[0],c[1])/768)))},nearness:_,sharpened:z}),l.dispatch(g[0],g[1]),M()}function L(g,u,v){let S=[u.size[0],u.size[1]??1];p(S),r.set({uniforms:{low_size:g,high_size:S},low:h,colour:u,high:v?_:z}),r.dispatch(Math.ceil(S[0]/8),Math.ceil(S[1]/8)),v?N():M()}return{get hasDepth(){return E},get size(){return c},get version(){return U},get buffer(){return z},get texture(){return T},fromModelBuffer(g,u,v,S,j){let D=j?.refine??!0,F=j?.sharpen??D,I=D&&!!S&&(S.size[0]!==v[0]||S.size[1]!==v[1]),C=v[0]*v[1],H;I?(w(v),H=h):(p(v),H=F?_:z),f.write(ye(new Uint32Array([4294967295,0]))),t.set({uniforms:{count:C},depth:g,range:f}),t.dispatch(1);let q=u.output.kind==="metric"?u.output:void 0;a.set({uniforms:{count:C,mode:q?0:1,near_meters:q?.near??.35,far_meters:q?.far??10},depth:g,range:f,nearness:H}),a.dispatch(Math.ceil(C/64)),I?L(v,S,F):F?N():M()},fromNearness(g,u,v,S){let j=S?.refine??!0,D=S?.sharpen??j;if(j&&v&&(v.size[0]!==u[0]||v.size[1]!==u[1])){w(u),h.write(ye(g)),L(u,v,D);return}p(u),D?(_.write(ye(g)),N()):(z.write(ye(g)),M())},fromImage(g,u,v){let{nearness:S,depthSize:j}=gn(g);this.fromNearness(S,j,u,v)},dispose(){for(let g of[t,a,r,s,o,l,y])g.dispose();Ft(T),f.dispose(),h.dispose(),_.dispose(),z.dispose()}}}var Vn=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Vn),e),Gt=Vn({version:2,wgsl:`// Background fill for \`layer="background"\`: the photo with everything nearer than
// \`cutoff\` removed, the gap filled from the background around it (push-pull).
//
// One kernel, four modes, over a mip pyramid of packed RGBA8 texels in one buffer
// (alpha = how much real background a texel holds):
// - 0 seed: level 0 from the photo; texels near the foreground get weight 0
// - 1 push: level k \u2192 k+1, a weighted 2\xD72 average
// - 2 pull: level k+1 \u2192 k, holes take the coarser level's colour
// - pull runs from the top down, so level 0 ends up opaque everywhere
// Level 0 is also written to \`filled\`, the texture parallax.wgsl samples.
struct Uniforms {
  /** Size of the level written. */
  size: vec2u,
  /** Size of the level read (children for push, parent for pull). */
  other_size: vec2u,
  /** Texel offset of the level written. */
  offset: u32,
  /** Texel offset of the level read. */
  other_offset: u32,
  mode: u32,
  /** Radius, in texels, the foreground is grown by before filling (seed only). */
  grow: i32,
  cutoff: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> nearness: array<f32>;
@group(0) @binding(2) var colour: texture_2d<f32>;
@group(0) @binding(3) var<storage, read_write> pyramid: array<u32>;
@group(0) @binding(4) var filled: texture_storage_2d<rgba8unorm, write>;

fn unpack(p: u32) -> vec4f {
  return vec4f(
    f32(p & 0xffu),
    f32((p >> 8u) & 0xffu),
    f32((p >> 16u) & 0xffu),
    f32((p >> 24u) & 0xffu),
  ) / 255.0;
}

fn pack(c: vec4f) -> u32 {
  let q = vec4u(round(clamp(c, vec4f(0.0), vec4f(1.0)) * 255.0));
  return q.x | (q.y << 8u) | (q.z << 16u) | (q.w << 24u);
}

fn read_other(texel: vec2i) -> vec4f {
  let c = clamp(texel, vec2i(0), vec2i(uniforms.other_size) - vec2i(1));
  return unpack(pyramid[uniforms.other_offset + u32(c.y) * uniforms.other_size.x + u32(c.x)]);
}

fn seed(id: vec2i) -> vec4f {
  let size = vec2i(uniforms.size);
  let limit = size - vec2i(1);
  // Grow the foreground a little: its edge pixels mix in its colour.
  let r = uniforms.grow;
  var near = 0.0;
  for (var dy = -r; dy <= r; dy = dy + 1) {
    for (var dx = -r; dx <= r; dx = dx + 1) {
      if (dx * dx + dy * dy > r * r) {
        continue;
      }
      let p = clamp(id + vec2i(dx, dy), vec2i(0), limit);
      near = max(near, nearness[u32(p.y) * u32(size.x) + u32(p.x)]);
    }
  }
  let weight = 1.0 - smoothstep(uniforms.cutoff - 0.06, uniforms.cutoff - 0.02, near);
  let rgb = textureLoad(colour, id, 0).rgb;
  return vec4f(rgb, weight);
}

fn push(id: vec2i) -> vec4f {
  var sum = vec3f(0.0);
  var weight = 0.0;
  for (var dy = 0; dy < 2; dy = dy + 1) {
    for (var dx = 0; dx < 2; dx = dx + 1) {
      let c = read_other(id * 2 + vec2i(dx, dy));
      sum += c.rgb * c.a;
      weight += c.a;
    }
  }
  if (weight <= 0.0) {
    return vec4f(0.0);
  }
  // Any real background below makes the coarse texel count: holes fill from the nearest one.
  return vec4f(sum / weight, min(1.0, weight));
}

fn pull(id: vec2i) -> vec4f {
  let index = uniforms.offset + u32(id.y) * uniforms.size.x + u32(id.x);
  let fine = unpack(pyramid[index]);
  if (fine.a >= 1.0) {
    return fine;
  }
  // Bilinear from the coarser level, which is already filled.
  let p = (vec2f(id) + 0.5) * vec2f(uniforms.other_size) / vec2f(uniforms.size) - 0.5;
  let base = floor(p);
  let f = p - base;
  let i = vec2i(base);
  let top = mix(read_other(i).rgb, read_other(i + vec2i(1, 0)).rgb, f.x);
  let bottom = mix(read_other(i + vec2i(0, 1)).rgb, read_other(i + vec2i(1, 1)).rgb, f.x);
  let coarse = mix(top, bottom, f.y);
  return vec4f(mix(coarse, fine.rgb, fine.a), 1.0);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= uniforms.size.x || gid.y >= uniforms.size.y) {
    return;
  }
  let id = vec2i(gid.xy);
  var out: vec4f;
  switch uniforms.mode {
    case 0u: { out = seed(id); }
    case 1u: { out = push(id); }
    default: { out = pull(id); }
  }
  pyramid[uniforms.offset + gid.y * uniforms.size.x + gid.x] = pack(out);
  // Seed, then pull, write level 0 (push never does): the last write is the filled photo.
  if (uniforms.offset == 0u) {
    textureStore(filled, id, vec4f(out.rgb, 1.0));
  }
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_97c50323__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_97c50323__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"other_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"offset",type:{kind:"scalar",name:"u32"}},{name:"other_offset",type:{kind:"scalar",name:"u32"}},{name:"mode",type:{kind:"scalar",name:"u32"}},{name:"grow",type:{kind:"scalar",name:"i32"}},{name:"cutoff",type:{kind:"scalar",name:"f32"}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_97c50323__Uniforms"},align:8,size:40,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"other_size",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"other_size",mangledName:"other_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"offset",offset:16,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"offset",mangledName:"offset",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"other_offset",offset:20,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"other_offset",mangledName:"other_offset",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"mode",offset:24,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"grow",offset:28,align:4,size:4,type:{kind:"scalar",name:"i32"},layout:{name:"grow",mangledName:"grow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"i32"},align:4,size:4}},{name:"cutoff",offset:32,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"cutoff",mangledName:"cutoff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:40}}},{group:0,binding:1,name:"nearness",mangledName:"nearness",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"colour",mangledName:"colour",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"pyramid",mangledName:"pyramid",type:{kind:"array",element:{kind:"scalar",name:"u32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"pyramid",mangledName:"pyramid",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"u32"}},align:4,stride:4,element:{name:"pyramid[]",mangledName:"pyramid[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}},{group:0,binding:4,name:"filled",mangledName:"filled",type:{kind:"texture",textureKind:"texture_storage_2d",dimension:"2d",texelFormat:"rgba8unorm",access:"write"},kind:"texture",bindingLayout:{kind:"storageTexture",storageTexture:{access:"write-only",format:"rgba8unorm",viewDimension:"2d"}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[8,8,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3},{group:0,binding:4}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_97c50323__Uniforms",members:[{name:"size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"other_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}}},{name:"offset",type:{kind:"scalar",name:"u32"}},{name:"other_offset",type:{kind:"scalar",name:"u32"}},{name:"mode",type:{kind:"scalar",name:"u32"}},{name:"grow",type:{kind:"scalar",name:"i32"}},{name:"cutoff",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_97c50323__Uniforms"},align:8,size:40,members:[{name:"size",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"size",mangledName:"size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"other_size",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},layout:{name:"other_size",mangledName:"other_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"u32"}},align:8,size:8}},{name:"offset",offset:16,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"offset",mangledName:"offset",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"other_offset",offset:20,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"other_offset",mangledName:"other_offset",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"mode",offset:24,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"mode",mangledName:"mode",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}},{name:"grow",offset:28,align:4,size:4,type:{kind:"scalar",name:"i32"},layout:{name:"grow",mangledName:"grow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"i32"},align:4,size:4}},{name:"cutoff",offset:32,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"cutoff",mangledName:"cutoff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"pyramid",mangledName:"pyramid",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"u32"}},align:4,stride:4,element:{name:"pyramid[]",mangledName:"pyramid[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:71b42dc67591a211",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),Xn=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Xn),e),$t=Xn({version:2,wgsl:`// Depth-of-field focus that follows the pointer. Averages the nearness under
// the pointer and eases the stored focus toward it, so focus pulls smoothly
// instead of snapping at object edges. One invocation per frame.
struct Uniforms {
  point: vec2f,      // pointer position over the image, 0..1
  follow: f32,       // 0 = use \`focus\`, 1 = use the depth under the pointer
  focus: f32,        // fallback focus (focus-depth)
  ease: f32,         // 0..1 step toward the target this frame
  depth_size: vec2f,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> nearness: array<f32>;
@group(0) @binding(2) var<storage, read_write> focus_state: array<f32>;

fn nearness_at(uv: vec2f) -> f32 {
  let size = vec2i(uniforms.depth_size);
  let c = clamp(vec2i(uv * uniforms.depth_size), vec2i(0), size - vec2i(1));
  return nearness[u32(c.y) * u32(size.x) + u32(c.x)];
}

@compute @workgroup_size(1)
fn main() {
  // Centre plus a ring of 8, about 2% of the image around the pointer.
  var sum = nearness_at(uniforms.point) * 2.0;
  var weight = 2.0;
  for (var i = 0; i < 8; i = i + 1) {
    let a = f32(i) * 0.785398;
    let tap = uniforms.point + vec2f(cos(a), sin(a)) * 0.02;
    sum += nearness_at(clamp(tap, vec2f(0.0), vec2f(1.0)));
    weight += 1.0;
  }
  let goal = mix(uniforms.focus, sum / weight, uniforms.follow);
  focus_state[0] = mix(focus_state[0], goal, clamp(uniforms.ease, 0.0, 1.0));
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_735e209c__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_735e209c__Uniforms",members:[{name:"point",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"follow",type:{kind:"scalar",name:"f32"}},{name:"focus",type:{kind:"scalar",name:"f32"}},{name:"ease",type:{kind:"scalar",name:"f32"}},{name:"depth_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_735e209c__Uniforms"},align:8,size:32,members:[{name:"point",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"point",mangledName:"point",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"follow",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"follow",mangledName:"follow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"focus",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"focus",mangledName:"focus",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ease",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ease",mangledName:"ease",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"depth_size",offset:24,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"depth_size",mangledName:"depth_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:32}}},{group:0,binding:1,name:"nearness",mangledName:"nearness",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"focus_state",mangledName:"focus_state",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"focus_state",mangledName:"focus_state",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"focus_state[]",mangledName:"focus_state[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[1,1,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_735e209c__Uniforms",members:[{name:"point",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"follow",type:{kind:"scalar",name:"f32"}},{name:"focus",type:{kind:"scalar",name:"f32"}},{name:"ease",type:{kind:"scalar",name:"f32"}},{name:"depth_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_735e209c__Uniforms"},align:8,size:32,members:[{name:"point",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"point",mangledName:"point",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"follow",offset:8,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"follow",mangledName:"follow",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"focus",offset:12,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"focus",mangledName:"focus",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"ease",offset:16,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"ease",mangledName:"ease",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"depth_size",offset:24,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"depth_size",mangledName:"depth_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}}]},{name:"nearness",mangledName:"nearness",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"nearness[]",mangledName:"nearness[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"focus_state",mangledName:"focus_state",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"focus_state[]",mangledName:"focus_state[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:14b827f9f3b21953",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),Yn=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(Yn),e),It=Yn({version:2,wgsl:`// Depth parallax: the photo is displaced by its nearness map, reacting to the
// pointer or device tilt, with optional depth of field focused under the pointer.
struct Uniforms {
  resolution: vec2f,   // canvas size, device px
  depth_size: vec2f,
  colour_size: vec2f,
  pointer: vec2f,      // -1..1
  strength: f32,       // max shift, fraction of image height
  focus: f32,          // nearness that stays still (and in focus)
  has_result: f32,
  view: f32,           // 0 = colour, 1 = depth map
  blur: f32,           // depth-of-field amount, 0..1
  // object-fit: image uv = canvas uv * fit_scale + fit_offset (outside 0..1 is letterbox).
  fit_scale: vec2f,
  fit_offset: vec2f,
  // 0 = depth parallax, 1 = only what is nearer than \`cutoff\`, 2 = the whole image as a flat plate,
  // 3 = only what is farther than \`cutoff\`, the gap filled (fill-background.wgsl).
  layer: f32,
  cutoff: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
// Nearness as r16float, a copy of the compute pipeline's buffer (nearness-texture.wgsl):
// a texture so the sampler filters it in hardware and reads hit the texture cache.
@group(0) @binding(1) var nearness: texture_2d<f32>;
@group(0) @binding(2) var colour: texture_2d<f32>;
// Eased depth-of-field focus, maintained by focus.wgsl.
@group(0) @binding(3) var<storage, read> focus_state: array<f32>;
// The photo with the foreground filled in (fill-background.wgsl).
// Only read by layer 3; the other layers bind the colour texture here.
@group(0) @binding(4) var filled: texture_2d<f32>;
// Bilinear, clamp-to-edge: what the manual 4-tap filter used to do.
@group(0) @binding(5) var bilinear: sampler;

const MAX_STEPS: i32 = 64;
/** Half-width, in taps, of the background fill for revealed pixels. */
const HOLE_TAPS: i32 = 4;
/** Nearness jump between two march steps that marks an occlusion edge. */
const DISOCCLUSION_JUMP: f32 = 0.12;
/** Blur radius at blur = 1 and the farthest defocus, in image heights. */
const MAX_BLUR: f32 = 0.014;
const BLUR_TAPS: i32 = 16;
const GOLDEN_ANGLE: f32 = 2.39996323;

// \`textureSampleLevel\`, not \`textureSample\`: the march and the gathers sample in non-uniform control flow.
fn nearness_sample(uv: vec2f) -> f32 {
  return textureSampleLevel(nearness, bilinear, uv, 0.0).r;
}

/** Nearest texel, for threshold tests that do not need filtering. */
fn nearness_nearest(uv: vec2f) -> f32 {
  let size = vec2i(uniforms.depth_size);
  let c = clamp(vec2i(floor(uv * uniforms.depth_size)), vec2i(0), size - vec2i(1));
  return textureLoad(nearness, c, 0).r;
}

fn colour_sample(uv: vec2f) -> vec4f {
  return textureSampleLevel(colour, bilinear, uv, 0.0);
}

fn filled_sample(uv: vec2f) -> vec4f {
  return textureSampleLevel(filled, bilinear, uv, 0.0);
}

struct March {
  s: vec2f,
  /** Nearness at \`s\`, so the caller need not sample it again. */
  n: f32,
  /** 1 when the pixel was hidden in the photo (filled from the background). */
  hole: f32,
  /** Background nearness at the hole's edge. */
  background: f32,
};

fn hit(s: vec2f, n: f32) -> March {
  return March(s, n, 0.0, 0.0);
}

// A surface point s with nearness n appears at u = s + o * (n - focus).
// March layers from near to far and take the first s whose surface is at or
// above the layer, so near content correctly covers what is behind it.
fn parallax_uv(u: vec2f, o: vec2f) -> March {
  let shift_px = length(o * uniforms.depth_size);
  if (shift_px < 0.01) {
    return hit(u, nearness_sample(u));
  }
  // About one step per depth texel: the secant step on a hit smooths the surface.
  let steps = clamp(i32(ceil(shift_px)), 4, MAX_STEPS);

  var prev_s = u - o * (1.0 - uniforms.focus);
  var prev_n = nearness_sample(prev_s);
  var prev_diff = prev_n - 1.0;
  if (prev_diff >= 0.0) {
    return hit(prev_s, prev_n);
  }
  var s = prev_s;
  for (var i = 1; i <= steps; i = i + 1) {
    let h = 1.0 - f32(i) / f32(steps);
    s = u - o * (h - uniforms.focus);
    let n = nearness_sample(s);
    let diff = n - h;
    if (diff >= 0.0) {
      // Stepping from far onto a much nearer surface means this pixel was hidden
      // behind that surface in the photo: there is no real colour for it. Fill it
      // from the background beside the edge (see \`hole_colour\`) instead of
      // stretching the subject's edge across it. Depth edges are sharp enough
      // for this because the map is upsampled against the photo and sharpened.
      if (n - prev_n > DISOCCLUSION_JUMP) {
        // Two texels further into the background, past the edge's mixed pixels.
        let away = (prev_s - s) * uniforms.depth_size;
        let len = max(length(away), 1e-4);
        return March(prev_s + away / len * 2.0 / uniforms.depth_size, prev_n, 1.0, prev_n);
      }
      // Interpolate between the last miss and this hit for a smooth surface.
      let t = prev_diff / (prev_diff - diff);
      return hit(mix(prev_s, s, t), mix(prev_n, n, t));
    }
    prev_s = s;
    prev_n = n;
    prev_diff = diff;
  }
  return hit(s, prev_n);
}

// Revealed background: average a short run of background-depth samples across
// the direction of motion, so the gap reads as a soft continuation of what is
// behind instead of one edge pixel smeared into lines. Returns premultiplied RGBA.
fn hole_colour(m: March, o: vec2f) -> vec4f {
  let dir = normalize(o * uniforms.depth_size + vec2f(1e-6, 0.0));
  let across = vec2f(-dir.y, dir.x) / uniforms.depth_size;
  let along = dir / uniforms.depth_size;
  var sum = vec4f(0.0);
  var weight = 0.0;
  for (var k = -HOLE_TAPS; k <= HOLE_TAPS; k = k + 1) {
    for (var j = 0; j < 3; j = j + 1) {
      // Fan out across the motion, and a little deeper into the background.
      // The march advances along \`o\`, so the background side is \`-along\`.
      let p = m.s + across * f32(k) * 2.0 - along * f32(j) * 3.0;
      let n = nearness_nearest(p);
      if (n <= m.background + 0.08) {
        let w = 1.0 / (1.0 + abs(f32(k)) * 0.35);
        let c = colour_sample(p);
        sum += vec4f(c.rgb * c.a, c.a) * w;
        weight += w;
      }
    }
  }
  if (weight <= 0.0) {
    let c = colour_sample(m.s);
    return vec4f(c.rgb * c.a, c.a);
  }
  return sum / weight;
}

// Depth of field: a golden-angle disk gather whose radius grows with the
// distance from the focus depth (the depth under the pointer). Taps that are both nearer and more in focus
// than the centre are skipped, so sharp foreground does not bleed into a
// blurred background as a halo. Returns premultiplied RGBA.
fn defocused(s: vec2f, n: f32, aspect: f32) -> vec4f {
  let focus = focus_state[0];
  let defocus = smoothstep(0.04, 0.55, abs(n - focus));
  let radius = uniforms.blur * MAX_BLUR * defocus;
  let centre = colour_sample(s);
  let centre_pm = vec4f(centre.rgb * centre.a, centre.a);
  if (radius * uniforms.colour_size.y < 0.5) {
    return centre_pm;
  }
  var sum = centre_pm;
  var weight = 1.0;
  for (var i = 0; i < BLUR_TAPS; i = i + 1) {
    let k = f32(i) + 0.5;
    let r = radius * sqrt(k / f32(BLUR_TAPS));
    let a = k * GOLDEN_ANGLE;
    let tap = s + vec2f(cos(a) / aspect, sin(a)) * r;
    let tap_n = nearness_nearest(tap);
    let sharper_in_front = tap_n > n + 0.08 && abs(tap_n - focus) < abs(n - focus);
    let w = select(1.0, 0.0, sharper_in_front);
    let c = colour_sample(tap);
    sum += vec4f(c.rgb * c.a, c.a) * w;
    weight += w;
  }
  return sum / weight;
}

// Flat layers for stacking content inside a photo, like a lock-screen depth effect.
// Each moves rigidly as one plane. A cut-out (1) and the whole photo (2) share the
// foreground's average depth, so they stay in lockstep and nothing is ever revealed.
// The filled background (3) sits at the background's average depth instead: the
// cut-out slides over it, uncovering the fill where the subject was.
fn flat_layer(u: vec2f, o: vec2f, aspect: f32) -> vec4f {
  let is_background = uniforms.layer > 2.5;
  let plane = select((1.0 + uniforms.cutoff) * 0.5, uniforms.cutoff * 0.5, is_background);
  let s = u - o * (plane - uniforms.focus);
  if (any(s < vec2f(0.0)) || any(s > vec2f(1.0))) {
    return vec4f(0.0);
  }
  let n = nearness_sample(s);
  var alpha = 1.0;
  if (uniforms.layer < 1.5) {
    alpha = smoothstep(uniforms.cutoff - 0.03, uniforms.cutoff + 0.03, n);
    if (alpha <= 0.0) {
      return vec4f(0.0);
    }
  }
  if (is_background) {
    // Where the foreground was, the fill; elsewhere this is the photo itself.
    if (uniforms.view > 0.5) {
      let rgb = vec3f(0.04 + 0.92 * min(n, uniforms.cutoff));
      return vec4f(clamp(rgb, vec3f(0.0), vec3f(1.0)), 1.0);
    }
    if (uniforms.blur > 0.0 && n < uniforms.cutoff - 0.06) {
      return clamp(defocused(s, n, aspect), vec4f(0.0), vec4f(1.0));
    }
    let c = filled_sample(s);
    let a = clamp(c.a, 0.0, 1.0);
    return vec4f(clamp(c.rgb, vec3f(0.0), vec3f(1.0)) * a, a);
  }
  if (uniforms.view > 0.5) {
    let rgb = clamp(vec3f(0.04 + 0.92 * n), vec3f(0.0), vec3f(1.0));
    return vec4f(rgb * alpha, alpha);
  }
  if (uniforms.blur > 0.0) {
    return clamp(defocused(s, n, aspect), vec4f(0.0), vec4f(1.0)) * alpha;
  }
  let c = colour_sample(s);
  let a = clamp(c.a, 0.0, 1.0) * alpha;
  // Premultiplied, so content behind shows through a cut-out's soft edge or source transparency.
  return vec4f(clamp(c.rgb, vec3f(0.0), vec3f(1.0)) * a, a);
}

@fragment
fn fs_main(@builtin(position) position: vec4f) -> @location(0) vec4f {
  if (uniforms.has_result < 0.5) {
    return vec4f(0.0);
  }
  let uv = (position.xy / max(uniforms.resolution, vec2f(1.0))) * uniforms.fit_scale + uniforms.fit_offset;
  if (any(uv < vec2f(0.0)) || any(uv > vec2f(1.0))) {
    return vec4f(0.0);
  }
  let aspect = uniforms.colour_size.x / max(uniforms.colour_size.y, 1.0);
  // Offset in image heights so x and y move equally on screen.
  let o = -uniforms.pointer * uniforms.strength * vec2f(1.0 / aspect, 1.0);

  // Zoom in just enough that shifted edges never reveal outside the image,
  // scaled by the pointer so the resting frame matches the plain <img>.
  let pull = max(abs(uniforms.pointer.x), abs(uniforms.pointer.y));
  let reach = uniforms.strength * max(uniforms.focus, 1.0 - uniforms.focus) * pull;
  let zoom = 1.0 - 2.0 * max(reach / aspect, reach);
  let u = vec2f(0.5) + (uv - vec2f(0.5)) * zoom;

  if (uniforms.layer > 0.5) {
    return flat_layer(u, o, aspect);
  }

  let m = parallax_uv(u, o);
  let s = m.s;
  let n = m.n;
  if (uniforms.view > 0.5) {
    let rgb = vec3f(0.04 + 0.92 * select(n, m.background, m.hole > 0.5));
    return vec4f(clamp(rgb, vec3f(0.0), vec3f(1.0)), 1.0);
  }
  if (m.hole > 0.5) {
    return clamp(hole_colour(m, o), vec4f(0.0), vec4f(1.0));
  }
  if (uniforms.blur > 0.0) {
    return clamp(defocused(s, n, aspect), vec4f(0.0), vec4f(1.0));
  }
  let c = colour_sample(s);
  let a = clamp(c.a, 0.0, 1.0);
  return vec4f(clamp(c.rgb, vec3f(0.0), vec3f(1.0)) * a, a);
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_53b20a65__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_53b20a65__Uniforms",members:[{name:"resolution",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"depth_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"colour_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"pointer",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"strength",type:{kind:"scalar",name:"f32"}},{name:"focus",type:{kind:"scalar",name:"f32"}},{name:"has_result",type:{kind:"scalar",name:"f32"}},{name:"view",type:{kind:"scalar",name:"f32"}},{name:"blur",type:{kind:"scalar",name:"f32"}},{name:"fit_scale",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"fit_offset",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"layer",type:{kind:"scalar",name:"f32"}},{name:"cutoff",type:{kind:"scalar",name:"f32"}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_53b20a65__Uniforms"},align:8,size:80,members:[{name:"resolution",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"resolution",mangledName:"resolution",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"depth_size",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"depth_size",mangledName:"depth_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"colour_size",offset:16,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"colour_size",mangledName:"colour_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"pointer",offset:24,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"pointer",mangledName:"pointer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"strength",offset:32,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"strength",mangledName:"strength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"focus",offset:36,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"focus",mangledName:"focus",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"has_result",offset:40,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"has_result",mangledName:"has_result",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"view",offset:44,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"view",mangledName:"view",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"blur",offset:48,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"blur",mangledName:"blur",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fit_scale",offset:56,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"fit_scale",mangledName:"fit_scale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"fit_offset",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"fit_offset",mangledName:"fit_offset",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"layer",offset:72,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"layer",mangledName:"layer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"cutoff",offset:76,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"cutoff",mangledName:"cutoff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:80}}},{group:0,binding:1,name:"nearness",mangledName:"nearness",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:2,name:"colour",mangledName:"colour",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:3,name:"focus_state",mangledName:"focus_state",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"focus_state",mangledName:"focus_state",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"focus_state[]",mangledName:"focus_state[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:4,name:"filled",mangledName:"filled",type:{kind:"texture",textureKind:"texture_2d",dimension:"2d",sampleType:{kind:"scalar",name:"f32"}},kind:"texture",bindingLayout:{kind:"texture",texture:{sampleType:"unfilterable-float",viewDimension:"2d",multisampled:!1}}},{group:0,binding:5,name:"bilinear",mangledName:"bilinear",type:{kind:"sampler",comparison:!1},kind:"sampler",bindingLayout:{kind:"sampler",sampler:{type:"filtering"}}}],entryPoints:[{name:"fs_main",mangledName:"fs_main",stage:"fragment",bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2},{group:0,binding:3},{group:0,binding:4},{group:0,binding:5}],samplingPairs:[{texture:{group:0,binding:1},sampler:{group:0,binding:5},mode:"filtering"},{texture:{group:0,binding:2},sampler:{group:0,binding:5},mode:"filtering"},{texture:{group:0,binding:4},sampler:{group:0,binding:5},mode:"filtering"}]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_53b20a65__Uniforms",members:[{name:"resolution",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"depth_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"colour_size",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"pointer",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"strength",type:{kind:"scalar",name:"f32"}},{name:"focus",type:{kind:"scalar",name:"f32"}},{name:"has_result",type:{kind:"scalar",name:"f32"}},{name:"view",type:{kind:"scalar",name:"f32"}},{name:"blur",type:{kind:"scalar",name:"f32"}},{name:"fit_scale",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"fit_offset",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"layer",type:{kind:"scalar",name:"f32"}},{name:"cutoff",type:{kind:"scalar",name:"f32"}}]},{name:"March",mangledName:"_vgsl_53b20a65__March",members:[{name:"s",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}}},{name:"n",type:{kind:"scalar",name:"f32"}},{name:"hole",type:{kind:"scalar",name:"f32"}},{name:"background",type:{kind:"scalar",name:"f32"}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_53b20a65__Uniforms"},align:8,size:80,members:[{name:"resolution",offset:0,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"resolution",mangledName:"resolution",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"depth_size",offset:8,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"depth_size",mangledName:"depth_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"colour_size",offset:16,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"colour_size",mangledName:"colour_size",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"pointer",offset:24,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"pointer",mangledName:"pointer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"strength",offset:32,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"strength",mangledName:"strength",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"focus",offset:36,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"focus",mangledName:"focus",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"has_result",offset:40,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"has_result",mangledName:"has_result",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"view",offset:44,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"view",mangledName:"view",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"blur",offset:48,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"blur",mangledName:"blur",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"fit_scale",offset:56,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"fit_scale",mangledName:"fit_scale",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"fit_offset",offset:64,align:8,size:8,type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},layout:{name:"fit_offset",mangledName:"fit_offset",layoutMode:"wgsl-host-shareable-v1",type:{kind:"vector",width:2,element:{kind:"scalar",name:"f32"}},align:8,size:8}},{name:"layer",offset:72,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"layer",mangledName:"layer",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}},{name:"cutoff",offset:76,align:4,size:4,type:{kind:"scalar",name:"f32"},layout:{name:"cutoff",mangledName:"cutoff",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4}}]},{name:"focus_state",mangledName:"focus_state",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"focus_state[]",mangledName:"focus_state[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:996559eaa2741485",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),Ce={image:0,foreground:1,flat:2,background:3},Wt={scale:[1,1],offset:[0,0]},qt=.18;function Ht(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function Kt(e){return typeof e=="object"&&e!==null&&"gpu"in e&&"view"in e&&"size"in e}function Vt(e){return typeof e=="object"&&e!==null&&"rgba"in e&&"size"in e}function Xt(e){return e===void 0?0:typeof e=="number"?e:Ce[e]}function Yt(e,n="img-auto-parallax"){let t=Me(e,It,{label:`${n}-view`}),a=$(e,$t,{label:`${n}-focus`}),r=en(e,{magFilter:"linear",minFilter:"linear"}),s=(b,w)=>e.device.createBuffer({size:Math.max(4,b),usage:["storage","copy_dst"],label:`${n}-${w}`}),o=s(4,"focus"),l=!0,y=(b,w,p=!1)=>tn(e,{kind:"2d",size:[b[0],b[1]],format:"rgba8unorm",usage:p?["texture_binding","storage_binding"]:["texture_binding","copy_dst","render_attachment"],label:`${n}-${w}`}),m=y([1,1],"colour"),f=m,h=[1,1],k=0,_,z,A=0,c,E;function U(b){let w=Math.max(1,Math.round(b[0])),p=Math.max(1,Math.round(b[1]));return(m.size[0]!==w||m.size[1]!==p)&&(m.destroy(),m=y([w,p],"colour")),f=m,h=[w,p],k+=1,E=void 0,m}function T(b,w){_??=$(e,Gt,{label:`${n}-fill`});let p=[],M=[h[0],h[1]],N=0;for(;p.push({size:M,offset:N}),N+=M[0]*M[1],!(M[0]===1&&M[1]===1);)M=[Math.max(1,Math.ceil(M[0]/2)),Math.max(1,Math.ceil(M[1]/2))];A!==N*4&&(z?.dispose(),z=s(N*4,"fill"),A=N*4),(c?.size[0]!==h[0]||c.size[1]!==h[1])&&(c?.destroy(),c=y(h,"filled",!0));let L=(g,u,v)=>{_.set({uniforms:{size:u.size,other_size:v.size,offset:u.offset,other_offset:v.offset,mode:g,grow:Math.max(1,Math.round(Math.max(h[0],h[1])/512)),cutoff:w},nearness:b.buffer,colour:f,pyramid:z,filled:c}),_.dispatch(Math.ceil(u.size[0]/8),Math.ceil(u.size[1]/8))};L(0,p[0],p[0]);for(let g=0;g+1<p.length;g++)L(1,p[g+1],p[g]);for(let g=p.length-2;g>=0;g--)L(2,p[g],p[g+1]);E=`${k}:${b.version}:${w}`}return{get colour(){return f},get colourSize(){return h},ensureColourTexture:U,setColour(b,w){if(Kt(b))return f=b,h=[b.size[0],b.size[1]??1],k+=1,E=void 0,b;if(Vt(b)){let L=U(b.size);return e.device.queue.gpu.writeTexture({texture:L.gpu},Ht(b.rgba),{bytesPerRow:h[0]*4},h),L}let[p,M]=w?.size??mn(b);if(!(p>0&&M>0))throw new Error(`[img-auto-parallax] colour source has no intrinsic size (${p}x${M}).`);let N=U([p,M]);return e.device.queue.gpu.copyExternalImageToTexture({source:b,flipY:w?.flipY??!1},{texture:N.gpu,premultipliedAlpha:w?.premultipliedAlpha??!1},h),N},invalidateFill(){k+=1,E=void 0},snapFocus(){l=!0},draw(b,w,p){let M=p.fit??Wt,N=p.blur??0,L=p.follow??0,g=p.dt??1/60,u=Xt(p.layer),v=p.cutoff??.6,S=p.focusPoint??[p.pointer[0]*.5+.5,p.pointer[1]*.5+.5];w.hasDepth&&N>0?(a.set({uniforms:{point:[S[0]*M.scale[0]+M.offset[0],S[1]*M.scale[1]+M.offset[1]],follow:L,focus:p.focus,ease:l?1:1-Math.exp(-g/qt),depth_size:w.size},nearness:w.buffer,focus_state:o}),a.dispatch(1),l=!1):N<=0&&(l=!0);let j=`${k}:${w.version}:${v}`;w.hasDepth&&u===3&&E!==j&&T(w,v),t.set({uniforms:{resolution:b.size,depth_size:w.size,colour_size:h,pointer:p.pointer,strength:p.strength,focus:p.focus,has_result:w.hasDepth?1:0,view:p.depthView?1:0,blur:N,fit_scale:M.scale,fit_offset:M.offset,layer:u,cutoff:v},nearness:w.texture,colour:f,focus_state:o,filled:u===3&&c?c:f,bilinear:r}),Se(e,D=>D.pass({target:b},F=>F.draw(t)))},dispose(){t.dispose(),a.dispose(),_?.dispose(),z?.dispose(),c?.destroy(),o.dispose(),m.destroy()}}}function Jn(e,n="img-auto-parallax"){let t=jt(e,n),a=Yt(e,n);return{get hasResult(){return t.hasDepth},depth:t,renderer:a,update(r,s,o){let l=a.setColour({rgba:o.rgba,size:o.colourSize});a.snapFocus(),t.fromModelBuffer(r,s,o.depthSize,l)},setNearness(r){let s=a.setColour({rgba:r.rgba,size:r.colourSize});a.snapFocus(),t.fromNearness(r.nearness,r.depthSize,s)},draw(r,s){a.draw(r,t,s)},dispose(){a.dispose(),t.dispose()}}}async function Jt(e,n){let t=await import("./ort.webgpu.bundle.min-PH2DGZS5.js");return t.env.webgpu.adapter=e,t.env.wasm.numThreads=1,n&&(t.env.wasm.wasmPaths=n),t}async function Zt(e,n){let t=await fetch(e);if(!t.ok)throw new Error(`Model ${e} failed to load (HTTP ${t.status}).`);let a=Number(t.headers.get("content-length"))||void 0;if(!t.body||!n)return new Uint8Array(await t.arrayBuffer());let r=t.body.getReader(),s=[],o=0;for(;;){let{done:m,value:f}=await r.read();if(m)break;s.push(f),o+=f.byteLength,n(o,a)}let l=new Uint8Array(o),y=0;for(let m of s)l.set(m,y),y+=m.byteLength;return l}async function Qt(e,n,t,a){try{return await e.InferenceSession.create(n,{executionProviders:["webgpu"],preferredOutputLocation:"gpu-buffer",...a})}catch(r){throw new Error(`Could not create a WebGPU session for ${t}.`,{cause:r})}}async function ea(e){let n=await e.env.webgpu.device;if(!n)throw new Error("ONNX Runtime did not expose its GPUDevice.");let{initFromDevice:t}=await import("./dist-UN3Z2KAD.js"),a=await t(n);if(a.gpu!==n||a.device.gpu!==n)throw new Error("vgpu adopted a different GPUDevice than ONNX Runtime.");return a}function na(e,n,t){if(!e)throw new Error(`${t}: missing output tensor.`);if(e.type!=="float32")throw new Error(`${t}: expected float32 output.`);let a=e.dims,[r,s]=n,o=a.slice(0,-2).reduce((y,m)=>y*m,1);if(a.length<2||a.at(-1)!==r||a.at(-2)!==s||o!==1)throw new Error(`${t}: expected output [..., ${s}, ${r}], got [${a.join(", ")}].`);let l=e.gpuBuffer;if(!l||l.size<r*s*4)throw new Error(`${t}: output is not GPU-resident.`);return l}async function ta(e,n,t){let a,r,s;try{if(a=e.device.wrapBuffer(n),a.gpu!==n)throw new Error("wrapBuffer lost GPUBuffer identity.");try{r=t(a)}catch(o){s={error:o}}try{await e.device.queue.flush()}catch(o){s??={error:o}}}catch(o){s={error:o}}try{a?.dispose()}catch(o){s??={error:o}}if(s)throw s.error;return r}var me={model:yn};function Re(){return me.cacheModel||"none"}function Zn(){return me.cacheDepthMap||"none"}var Tn,Be=new EventTarget;function Qn(){return me.model}var An=!1;function ae(e){An||(An=!0,console.warn(`[img-auto-parallax] WebGPU could not start.${typeof isSecureContext<"u"&&!isSecureContext?" WebGPU needs a secure context: serve the page over https:// (or localhost).":""}`,...e===void 0?[]:[e]))}function fe(){return typeof navigator<"u"&&"gpu"in navigator&&!!navigator.gpu}var we,Ue=new Map,Ln,Dn,On=Promise.resolve();function Te(e){let n=On.then(e);return On=n.catch(()=>{}),n}function aa(){return Tn??=(async()=>{if(!fe())throw ae(),new Error("WebGPU is not available.");let e=await navigator.gpu.requestAdapter().catch(n=>{throw ae(n),n});if(!e){let n=new Error("No WebGPU adapter is available.");throw ae(n),n}return{ort:await Jt(e,me.wasmPaths),supportsF16:e.features.has("shader-f16")}})(),Tn}async function Fe(e,n=Re()){let{ort:t,supportsF16:a}=await aa(),r=vn(e,a),s=String(r.url),o=Ue.get(s);return o||(o=ia(t,r,s,a,n,typeof e=="string"?e:s),Ue.set(s,o),o.catch(l=>{Ue.delete(s),console.warn(`[img-auto-parallax] model ${s} unavailable, images stay static:`,l)})),o}async function ra(e,n,t){let a=me.onProgress,r=await on(n,t,e);if(r)return a?.({url:e,loaded:r.byteLength,total:r.byteLength}),r;let s=await Zt(e,a&&((o,l)=>a({url:e,loaded:o,total:l})));return ln(n,t,e,s),s}async function ia(e,n,t,a,r,s){if(n.requiresF16&&!a)throw new Error(`${n.label??t} needs the WebGPU "shader-f16" feature, which this GPU lacks.`);let o=await ra(t,r,s),l=await Te(()=>Qt(e,o,n.label??t,{logSeverityLevel:3}));we??=ea(e);let y=await we;async function m(f,h){let[k,_]=f.depthSize,z=new e.Tensor("float32",f.nchw,[1,3,_,k]),A;try{A=await l.run({[n.inputName]:z});let c=na(A[n.outputName],f.depthSize,"img-auto-parallax");await ta(y,c,E=>h(E,f))}finally{for(let c of new Set([...Object.values(A??{}),z]))try{c.dispose()}catch{}}}return{gpu:y,model:n,key:t,estimate(f,h,k){return Te(()=>(Ln??=cn(),m(Ln(f,n,h.resolution),k)))},estimateDepth(f,h,k){return Te(()=>(Dn??=fn(),m(Dn(f,n,h.resolution),(_,z)=>{k(_,z.depthSize)})))}}}var ve;async function et(){return we||(ve??=(async()=>{if(!fe())throw new Error("WebGPU is not available.");let{init:e}=await import("./dist-UN3Z2KAD.js");return e()})(),ve.catch(e=>{ae(e),ve=void 0}),ve)}var sa=["fill","contain","cover","none","scale-down"];function nt(e,n,t={}){let a=t.host??n,r=Qe(e,n,{dpr:t.dpr??[1,2],alphaMode:t.alphaMode??"premultiplied"}),s=[0,0],o="fill",l=re;function y(){let h=getComputedStyle(a),k=h.objectFit;o=sa.includes(k)?k:"fill",l=Pe(h.objectPosition)}function m(){let h=a.offsetWidth,k=a.offsetHeight;if(s=[h,k],h>0&&k>0){let _=r.dpr;r.resize([Math.round(n.clientWidth*_),Math.round(n.clientHeight*_)])}y(),t.onResize?.(s)}let f=typeof ResizeObserver<"u"?new ResizeObserver(()=>m()):void 0;return f?.observe(a),m(),{surface:r,get box(){return s},get fit(){return o},get position(){return l},measure:m,readLayout:y,fitTransform(h){return Oe(o,s,h,l)},dispose(){f?.disconnect();try{r.dispose()}catch{}}}}var mt=e=>(e!==null&&typeof e=="object"&&Object.values(Object.freeze(e)).forEach(mt),e),oa=mt({version:2,wgsl:`// Copy a model output into a buffer we own, so it outlives the inference and can be reused.
// A kernel rather than copyBufferToBuffer: ONNX Runtime's buffers need not allow COPY_SRC.
struct Uniforms {
  count: u32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> copy: array<f32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  if (id.x < uniforms.count) {
    copy[id.x] = source[id.x];
  }
}
`,reflection:{bindings:[{group:0,binding:0,name:"uniforms",mangledName:"uniforms",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_93f79e19__Uniforms"},kind:"buffer",addressSpace:"uniform",struct:{name:"Uniforms",mangledName:"_vgsl_93f79e19__Uniforms",members:[{name:"count",type:{kind:"scalar",name:"u32"}}]},layout:{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_93f79e19__Uniforms"},align:4,size:4,members:[{name:"count",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"count",mangledName:"count",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]},bindingLayout:{kind:"buffer",buffer:{type:"uniform",hasDynamicOffset:!1,minBindingSize:4}}},{group:0,binding:1,name:"source",mangledName:"source",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read",layout:{name:"source",mangledName:"source",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"source[]",mangledName:"source[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"read-only-storage",hasDynamicOffset:!1}}},{group:0,binding:2,name:"copy",mangledName:"copy",type:{kind:"array",element:{kind:"scalar",name:"f32"}},kind:"buffer",addressSpace:"storage",access:"read_write",layout:{name:"copy",mangledName:"copy",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"copy[]",mangledName:"copy[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},bindingLayout:{kind:"buffer",buffer:{type:"storage",hasDynamicOffset:!1}}}],entryPoints:[{name:"main",mangledName:"main",stage:"compute",workgroupSize:[64,1,1],bindings:[{group:0,binding:0},{group:0,binding:1},{group:0,binding:2}],samplingPairs:[]}],overrides:[],featuresRequired:[],aliases:[],structs:[{name:"Uniforms",mangledName:"_vgsl_93f79e19__Uniforms",members:[{name:"count",type:{kind:"scalar",name:"u32"}}]}],hostShareableLayouts:[{name:"uniforms",mangledName:"uniforms",layoutMode:"wgsl-host-shareable-v1",type:{kind:"identifier",name:"Uniforms",mangledName:"_vgsl_93f79e19__Uniforms"},align:4,size:4,members:[{name:"count",offset:0,align:4,size:4,type:{kind:"scalar",name:"u32"},layout:{name:"count",mangledName:"count",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"u32"},align:4,size:4}}]},{name:"source",mangledName:"source",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"source[]",mangledName:"source[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0},{name:"copy",mangledName:"copy",layoutMode:"wgsl-host-shareable-v1",type:{kind:"array",element:{kind:"scalar",name:"f32"}},align:4,stride:4,element:{name:"copy[]",mangledName:"copy[]",layoutMode:"wgsl-host-shareable-v1",type:{kind:"scalar",name:"f32"},align:4,size:4},runtimeSized:!0}]},sourceChecksum:"fnv1a64-utf16le-v1:a10f71d5d265c813",producer:"@vgpu/wgsl/prepare-v2",functionExports:[]}),la=100663296,B=new Map,ft=new WeakSet;function da(e){return e.kind==="model"?e.depth.gpu.size+e.frame.rgba.byteLength:e.frame.nearness.byteLength+e.frame.rgba.byteLength}function je(e){if(e.disposed=!0,!!e.value&&(ft.add(e.value),e.value.kind==="model"))try{e.value.depth.dispose()}catch{}}function ua(){let e=0;for(let n of B.values())e+=n.bytes;for(let[n,t]of B){if(e<=la||B.size<=1)break;t.value&&(B.delete(n),e-=t.bytes,je(t))}}function ma(e,n){let t=B.get(e);if(t)return B.delete(e),B.set(e,t),t.promise;let a={promise:n(),bytes:0,disposed:!1};return B.set(e,a),a.promise.then(r=>{if(a.value=r,a.disposed){je(a);return}a.bytes=da(r),ua()},()=>{B.get(e)===a&&B.delete(e)}),a.promise}function tt(e){return B.has(e)}function fa(e){return ft.has(e)}function at(e){let n=B.get(e);n&&(B.delete(e),je(n))}var rt=new WeakMap;async function ca(e,n,t){let{gpu:a,model:r}=e,s;if(await e.estimate(n,{resolution:t},(o,l)=>{let y=l.depthSize[0]*l.depthSize[1],m=a.device.createBuffer({size:Math.max(4,y*4),usage:["storage","copy_dst","copy_src"],label:"img-auto-parallax-depth-cache"});try{let f=rt.get(a);f||(f=$(a,oa,{label:"img-auto-parallax-copy-depth"}),rt.set(a,f)),f.set({uniforms:{count:y},source:o,copy:m}),f.dispatch(Math.ceil(y/64))}catch(f){throw m.dispose(),f}s={kind:"model",gpu:a,model:r,depth:m,frame:{depthSize:l.depthSize,rgba:l.rgba,colourSize:l.colourSize}}}),!s)throw new Error("[img-auto-parallax] the model produced no depth.");return s}async function ga(e){let[n,t]=e.frame.depthSize,a=new Float32Array(await e.depth.read(n*t*4));return dn(an(a,e.model.output),n,t)}var ha=["none","sway"],pa=["image","depth"],ya=["always","hover"],it=["auto","webgpu","webgl","static"],va=["image","foreground","flat","background"],st=["src","srcset","sizes","alt","width","height","loading","decoding","crossorigin","referrerpolicy","fetchpriority"],R={renderer:"auto",strength:.03,focusDepth:.5,smoothing:150,resolution:518,trigger:"auto",idle:"none",view:"image",focusBlur:0,focusBlurOn:"always",defocus:0,layer:"image",cutoff:.6},ba=`
  :host {
    display: inline-block;
    position: relative;
    width: var(--_iap-width, auto);
    height: var(--_iap-height, auto);
  }
  :host([hidden]) { display: none; }
  img, canvas {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: inherit;
  }
  /* object-fit / object-position on the element apply to the image, like on <img>. */
  img {
    object-fit: inherit;
    object-position: inherit;
    /* Near-instant transitions, so any change to the element's object-fit / object-position
       (class, inline style, media query, stylesheet) fires transitionrun to redraw with. */
    transition: object-fit 1ms allow-discrete, object-position 1ms allow-discrete;
  }
  canvas {
    position: absolute;
    inset: 0;
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--img-auto-parallax-fade, 0.3s) ease;
  }
  :host([data-state="ready"]) canvas { opacity: 1; }
  /* While live, a press or drag steers the effect: no callout, selection or image drag.
     Scrolling stays (no touch-action change), and a plain-image fallback keeps <img> behaviour. */
  :host([data-state="ready"]) {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  :host([data-state="ready"]) img { -webkit-user-drag: none; }
  /* A foreground layer has no plain-image fallback: without depth it shows nothing. */
  :host([layer="foreground"]) img { visibility: hidden; }
`,wa=["fill","contain","cover","none","scale-down"],ka=1e3,ot=class extends HTMLElement{static observedAttributes=[...st,"disabled","renderer","model","src-depth","cache-model","cache-depth-map","strength","focus-depth","smoothing","resolution","trigger","trigger-target","trigger-hover-target","trigger-scroll-target","multiplier","invert","idle","view","focus-blur","focus-blur-on","defocus","refocus","layer","cutoff"];#t;#s;#e;#n;#_;#v=0;#c=0;#i;#z;#r=!1;#b=!1;#d=!1;#S;#E;#u;#U=!1;#P=!1;#g={renderer:"static",depthSource:null,depthTime:null,frames:0};constructor(){super();let e=this.attachShadow({mode:"open"}),n=document.createElement("style");n.textContent=ba,this.#t=document.createElement("img"),this.#t.part.add("img"),this.#s=document.createElement("canvas"),this.#s.part.add("canvas"),this.#s.setAttribute("aria-hidden","true"),e.append(n,this.#t,this.#s),this.#e=Gn({element:this,visible:!1,onChange:()=>this.#l(),onWarn:xe}),this.#t.addEventListener("load",()=>{this.#C(),this.dispatchEvent(new Event("load")),this.#n&&this.#p&&this.#m()}),this.#t.addEventListener("error",()=>{this.dispatchEvent(new Event("error")),this.#n&&this.#p&&this.#m()}),this.#t.addEventListener("transitionrun",t=>{(t.propertyName==="object-fit"||t.propertyName==="object-position")&&(this.#C(),this.#l())}),this.addEventListener("pointerdown",this.#Z),this.addEventListener("dragstart",this.#Q),this.addEventListener("contextmenu",this.#ee)}get src(){return this.#t.src}set src(e){this.setAttribute("src",e)}get alt(){return this.getAttribute("alt")??""}set alt(e){this.setAttribute("alt",e)}get currentSrc(){return this.#t.currentSrc}get complete(){return this.#t.complete}get naturalWidth(){return this.#t.naturalWidth}get naturalHeight(){return this.#t.naturalHeight}decode(){return this.#t.decode()}get disabled(){return this.hasAttribute("disabled")}set disabled(e){this.toggleAttribute("disabled",e)}get renderer(){return ee(this.getAttribute("renderer"),it,R.renderer)}set renderer(e){this.setAttribute("renderer",e)}get srcDepth(){return this.getAttribute("src-depth")}set srcDepth(e){e?this.setAttribute("src-depth",e):this.removeAttribute("src-depth")}get model(){return this.getAttribute("model")}set model(e){e===null?this.removeAttribute("model"):this.setAttribute("model",e)}get cacheModel(){return lt(this.getAttribute("cache-model"),rn)}set cacheModel(e){e===null?this.removeAttribute("cache-model"):this.setAttribute("cache-model",e)}get cacheDepthMap(){return lt(this.getAttribute("cache-depth-map"),sn)}set cacheDepthMap(e){e===null?this.removeAttribute("cache-depth-map"):this.setAttribute("cache-depth-map",e)}get strength(){return Q(this.getAttribute("strength"),R.strength,0,.3)}set strength(e){this.setAttribute("strength",String(e))}get focusDepth(){return Q(this.getAttribute("focus-depth"),R.focusDepth,0,1)}set focusDepth(e){this.setAttribute("focus-depth",String(e))}get smoothing(){return Q(this.getAttribute("smoothing"),R.smoothing,0,5e3)}set smoothing(e){this.setAttribute("smoothing",String(e))}get resolution(){return Q(this.getAttribute("resolution"),R.resolution,56,1540)}set resolution(e){this.setAttribute("resolution",String(e))}get trigger(){let e=_e(this.getAttribute("trigger"));return e.length?e.join(" "):R.trigger}set trigger(e){this.setAttribute("trigger",e)}get triggerTarget(){return Z(this.getAttribute("trigger-target"))}set triggerTarget(e){this.#T("trigger-target",e)}get triggerHoverTarget(){return Z(this.getAttribute("trigger-hover-target"))}set triggerHoverTarget(e){this.#T("trigger-hover-target",e)}get triggerScrollTarget(){return Z(this.getAttribute("trigger-scroll-target"))}set triggerScrollTarget(e){this.#T("trigger-scroll-target",e)}#T(e,n){n?this.setAttribute(e,n):this.removeAttribute(e)}get multiplier(){return Bn(this.getAttribute("multiplier"))}set multiplier(e){this.setAttribute("multiplier",Fn(e))}get invert(){return this.hasAttribute("invert")}set invert(e){this.toggleAttribute("invert",e)}get idle(){return ee(this.getAttribute("idle"),ha,R.idle)}set idle(e){this.setAttribute("idle",e)}get view(){return ee(this.getAttribute("view"),pa,R.view)}set view(e){this.setAttribute("view",e)}get focusBlur(){return Q(this.getAttribute("focus-blur")??this.getAttribute("defocus"),R.focusBlur,0,1)}set focusBlur(e){this.removeAttribute("defocus"),this.setAttribute("focus-blur",String(e))}get focusBlurOn(){let e=this.getAttribute("focus-blur-on");return e===null&&this.hasAttribute("refocus")?"hover":ee(e,ya,R.focusBlurOn)}set focusBlurOn(e){this.removeAttribute("refocus"),this.setAttribute("focus-blur-on",e)}get defocus(){return this.focusBlur}set defocus(e){ze("defocus"),this.focusBlur=e}get refocus(){return this.focusBlurOn==="hover"}set refocus(e){ze("refocus"),this.removeAttribute("refocus"),e?this.setAttribute("focus-blur-on","hover"):this.removeAttribute("focus-blur-on")}get layer(){return ee(this.getAttribute("layer"),va,R.layer)}set layer(e){this.setAttribute("layer",e)}get cutoff(){return Q(this.getAttribute("cutoff"),R.cutoff,0,1)}set cutoff(e){this.setAttribute("cutoff",String(e))}get stats(){return{...this.#g}}get state(){return this.dataset.state??"static"}setPointer(e,n=0){this.#e.setPointer(e,n)}refresh(){this.#b=!0,this.#w()}#w(){this.#v+=1,this.#c+=1,this.#i=void 0,this.#z=void 0,(this.state==="error"||this.state==="unsupported")&&delete this.dataset.state,this.#y(),this.#n&&this.#p&&this.#m()}connectedCallback(){this.#v+=1,this.#E=new IntersectionObserver(e=>{this.#d=e.some(n=>n.isIntersecting),this.#e.setVisible(this.#d),clearTimeout(this.#S),this.#d?(this.#y(),this.#e.sampleScroll()):this.#S=setTimeout(()=>this.#J(),ka)},{rootMargin:"200px"}),this.#E.observe(this),Be.addEventListener("change",this.#H),this.dataset.renderer="static",this.#K(),this.#e.connect(),this.#y()}disconnectedCallback(){this.#v+=1,this.#c+=1,this.#i=void 0,this.#E?.disconnect(),Be.removeEventListener("change",this.#H),this.#e.disconnect(),this.#e.setVisible(!1),this.#d=!1,clearTimeout(this.#S),this.#f(),this.#o()}attributeChangedCallback(e,n,t){switch(st.includes(e)&&(t===null?this.#t.removeAttribute(e):this.#t.setAttribute(e,t)),e){case"width":case"height":this.style.setProperty(`--_iap-${e}`,jn(t));break;case"src":case"srcset":case"sizes":this.#c+=1,this.#i=void 0,this.#r=!1,this.#p&&this.#n?this.#a("loading"):this.state==="error"&&(delete this.dataset.state,this.#y());break;case"src-depth":case"model":n!==t&&this.#w();break;case"resolution":this.#n&&this.#p&&this.#m();break;case"cache-model":case"cache-depth-map":break;case"disabled":this.#y();break;case"renderer":ee(n,it,R.renderer)!==this.renderer&&(this.#f(),this.#o(),this.#w());break;case"layer":this.#n&&"gpu"in this.#n?this.#l():n!==t&&this.#w();break;case"defocus":t!==null&&ze(e),this.#e.configure({focusBlur:this.#x});break;case"focus-depth":this.#e.configure({focusDepth:this.focusDepth});break;case"focus-blur":this.#e.configure({focusBlur:this.#x});break;case"refocus":t!==null&&ze(e),this.#R();break;case"focus-blur-on":this.#R();break;case"invert":t!==null&&xe("invert",'`invert` is deprecated: use `multiplier="-1"` (or `multiplier="-1 1"` to reverse one axis).'),this.#e.configure({invert:this.invert});break;case"multiplier":this.#e.configure({multiplier:this.multiplier});break;case"idle":this.#e.configure({idle:this.idle});break;case"smoothing":this.#e.configure({smoothing:this.smoothing});break;case"trigger":for(let a of _e(t))a in ke&&xe(`trigger ${a}`,`\`trigger="${a}"\` is deprecated: use ${ke[a]}.`);this.#e.configure({trigger:this.trigger});break;case"trigger-target":this.#e.configure({triggerTarget:this.triggerTarget});break;case"trigger-hover-target":this.#e.configure({triggerHoverTarget:this.triggerHoverTarget});break;case"trigger-scroll-target":this.#e.configure({triggerScrollTarget:this.triggerScrollTarget});break;default:this.#l()}}get#x(){return this.#n&&"webgl"in this.#n?0:this.focusBlur}#K(){this.#e.configure({trigger:this.trigger,triggerTarget:this.triggerTarget,triggerHoverTarget:this.triggerHoverTarget,triggerScrollTarget:this.triggerScrollTarget,multiplier:this.multiplier,invert:this.invert,idle:this.idle,smoothing:this.smoothing,focusDepth:this.focusDepth,focusBlur:this.#x,focusBlurOn:this.focusBlurOn})}#C(){let e=this.#n;e&&("gpu"in e?e.viewport.readLayout():e.readLayout())}#R(){let e=this.focusBlurOn;this.#r||this.#e.snapBlur(e==="hover"?0:1),this.#e.configure({focusBlurOn:e})}get#h(){return this.disabled||this.renderer==="static"}get#p(){return this.isConnected&&!this.#h}get#A(){return this.renderer==="auto"||this.renderer==="webgpu"}get#B(){return window.isSecureContext&&!!this.srcDepth&&this.layer==="image"}get#N(){return(this.renderer==="auto"||this.renderer==="webgl")&&this.#B}get#F(){return window.isSecureContext?this.srcDepth?'WebGL renderer only supports layer="image".':"WebGL renderer requires a precompiled depth map (src-depth).":"WebGL renderer requires a secure context."}get#L(){return this.model??Qn()}get#j(){return this.cacheModel??Re()}get#G(){return this.srcDepth?"none":this.cacheDepthMap??Zn()}#D(e){return`${this.#M} ${this.resolution} ${e}`}async#V(){let e=this.#G;if(e==="none"||this.#b)return!1;await xa(this.#t);let n=this.#t.currentSrc||this.#t.src;return n?tt(`stored ${this.#D(n)}`)||!!await ge(e,this.#D(n)):!1}get#X(){let e=this.srcDepth;return e?new URL(e,document.baseURI).href:void 0}get#M(){let e=this.#L;return typeof e=="object"?String(e.url):e}#a(e,n){let t=e==="ready"&&this.#n?"webgl"in this.#n?"webgl":"webgpu":"static";this.#g.renderer=t,this.dataset.renderer=t,this.dataset.state!==e&&(this.dataset.state=e,e==="ready"?this.dispatchEvent(new Event("parallax-ready")):(e==="error"||e==="unsupported")&&this.dispatchEvent(new CustomEvent("parallax-error",{detail:{state:e,error:n}})))}#y(){if(!this.isConnected)return;if(this.#h){this.#f(),this.#o(),this.#e.reset(),this.#W(),this.#a("static");return}if(this.#n&&"webgl"in this.#n&&!this.#N&&(this.#f(),this.#o()),this.#n&&"gpu"in this.#n&&!this.#A&&(this.#f(),this.#o()),this.renderer==="webgl"&&!this.#B){this.#a("unsupported",new Error(this.#F));return}if((!this.#A||!fe())&&!this.#N){ae(),this.#a("unsupported",new Error("WebGPU is not available."));return}if(!this.#d||!this.srcDepth&&this.#z===this.#M)return;if(this.#n){this.#r?(this.#a("ready"),this.#l()):this.state!=="error"&&this.#m();return}if(this.state==="error")return;let e=this.#v;this.#_!==e&&(this.#_=e,this.#Y(e).finally(()=>{this.#_===e&&(this.#_=void 0)}))}#k(e){return e!==this.#v||!this.isConnected?!1:!this.#d||this.#h?(this.#a("static"),!1):!0}async#Y(e){let n=this.#M;this.#a("loading");let t=!!this.srcDepth||await this.#V();if(this.#k(e)){if(this.#A)try{if(!fe())throw new Error("WebGPU is not available.");let a=t?await et():(await Fe(this.#L,this.#j)).gpu;if(!this.#k(e))return;let r=nt(a,this.#s,{host:this,dpr:[1,2],alphaMode:"premultiplied",onResize:()=>this.#l()});try{this.#n={gpu:a,viewport:r,pipeline:Jn(a)}}catch(s){throw r.dispose(),s}}catch(a){if(!this.#k(e))return;if(!this.#N){t||(this.#z=n),this.#a("unsupported",a);return}}if(!this.#n){if(!this.#N){this.#a("unsupported",new Error(this.#F));return}try{let{createWebGLRenderer:a}=await import("./webgl-BhbABxuJ-ENXVMSX2.js");if(!this.#k(e))return;let r=this.#$(),s=a(r);this.#n=_a(this,s,()=>this.#l()),r.addEventListener("webglcontextlost",()=>{this.#s===r&&(this.#f(),this.#o(),this.#a("unsupported",new Error("WebGL context lost.")))},{once:!0})}catch(a){this.#k(e)&&this.#a("unsupported",a);return}}this.#e.configure({focusBlur:this.#x}),this.#m()}}async#m(){let e=this.#n;if(!e||!this.#p)return;if(!this.#t.complete){this.#r||this.#a("loading");return}let n=this.#t.currentSrc||this.#t.src;if(!n){this.#a("static");return}let t;try{t=this.#X}catch(c){this.#r=!1,this.#a("error",c);return}let a=this.#M,r=this.resolution,s=t?`depth ${t} ${n}`:this.#D(n);if(s===this.#i)return;this.#i=s;let o=++this.#c,l=()=>o!==this.#c||this.#n!==e;this.#r||this.#a("loading");let y=this.#G,m=`stored ${s}`,f,h=!1;if(!t&&y!=="none")if(this.#b)at(m);else if(tt(m))h=!0;else{if(f=await ge(y,s),l())return;h=!!f}let k;if(!t&&!h){try{k=await Fe(this.#L,this.#j)}catch(c){if(l())return;this.#i=void 0,this.#z=a,this.#r=!1,this.#a("unsupported",c);return}if(l())return;if(!("gpu"in e)||k.gpu!==e.gpu){this.#i=void 0,this.#o(),this.#y();return}}let _=k?`${k.key} ${r} ${n}`:h?m:s;this.#b&&(this.#b=!1,at(_));let z,A=async(c,E)=>{let U=performance.now(),T=await E();return"gpu"in e&&await e.gpu.device.gpu.queue.onSubmittedWorkDone().catch(()=>{}),z={source:c,time:performance.now()-U},T};try{let c=await ma(_,()=>{if(k)return this.#O(n,U=>A("model",async()=>{let T=await ca(k,U,r);return y!=="none"&&ga(T).then(b=>un(y,s,b)).catch(()=>{}),T}));if(h)return this.#O(n,U=>A("stored",async()=>{let T=f??await ge(y,s);if(!T)throw new Error("[img-auto-parallax] the stored depth map is gone.");return{kind:"precompiled",frame:hn(U,T)}}));let E=dt(t);return E.catch(()=>{}),this.#O(n,U=>A("precompiled",async()=>({kind:"precompiled",frame:pn(U,await E)})))});if(l())return;if(fa(c))return this.#i=void 0,this.#m();za(e,c),this.#r=!0,this.#g.depthSource=z?.source??"shared",this.#g.depthTime=z?.time??null,this.#I(e,this.#e.peek())}catch(c){if(l())return;this.#i=void 0,this.#r=!1,console.warn(t?`[img-auto-parallax] showing a plain image; could not use depth map ${t}:`:`[img-auto-parallax] showing a plain image for ${n}:`,c),this.#a("error",c);return}this.#h?this.#a("static"):(this.#a("ready"),this.#l())}async#O(e,n){let t=this.#t,a;if(t.complete&&t.naturalWidth>0&&(t.currentSrc||t.src)===e)try{a=await createImageBitmap(t),Na(a)||(a.close(),a=void 0)}catch{a=void 0}try{return await n(a??await dt(e))}finally{a?.close()}}#J(){this.#d||!this.#n||(this.#f(),this.#c+=1,this.#o(),(this.state==="loading"||this.state==="ready")&&this.#a("static"))}#o(){let e=this.#n;if(this.#n=void 0,this.#r=!1,this.#i=void 0,this.#g.renderer="static",this.dataset.renderer="static",!!e){if("webgl"in e){this.#$(),e.dispose();return}try{e.pipeline.dispose()}catch{}try{e.viewport.dispose()}catch{}}}#$(){let e=this.#s.cloneNode(!1);return this.#s.replaceWith(e),this.#s=e,e}#I(e,n){this.#g.frames+=1;let t=[this.#t.naturalWidth,this.#t.naturalHeight],a={pointer:n.pointer,strength:this.strength,focus:this.focusDepth,depthView:this.view==="depth",fit:"webgl"in e?e.fitTransform(t):e.viewport.fitTransform(t)};if("webgl"in e){e.webgl.draw(a);return}e.pipeline.draw(e.viewport.surface,{...a,blur:this.focusBlur*n.blur,focusPoint:n.focusPoint,follow:n.follow,dt:n.dt,layer:Ce[this.layer],cutoff:this.cutoff})}#W(){let[e,n]=this.#e.pointer;this.style.setProperty("--img-auto-parallax-x",e.toFixed(4)),this.style.setProperty("--img-auto-parallax-y",n.toFixed(4)),this.toggleAttribute("data-active",this.#e.engaged)}#l(){this.#U=!0,!(this.#u!==void 0||!this.#n||!this.#r||this.#h)&&(this.#u=requestAnimationFrame(this.#q))}#f(){this.#u!==void 0&&cancelAnimationFrame(this.#u),this.#u=void 0,this.#e.pauseClock()}#q=e=>{this.#u=void 0;let n=this.#n;if(!n||!this.#r||this.#h){this.#e.pauseClock();return}let t=this.#e.step(e);if(!(!t.active&&!this.#U)){this.#U=!1;try{this.#I(n,t),this.#W()}catch(a){console.warn("[img-auto-parallax] draw failed, showing a plain image:",a),this.#o(),this.#a("error",a);return}t.active&&(this.#u=requestAnimationFrame(this.#q))}};#H=()=>{this.model===null&&this.#w()};#Z=e=>{this.#P=e.pointerType!=="mouse"};#Q=e=>{this.state==="ready"&&e.preventDefault()};#ee=e=>{this.state==="ready"&&this.#P&&e.preventDefault()}};function _a(e,n,t){let a=[0,0],r="fill",s=re,o=()=>{let m=getComputedStyle(e),f=m.objectFit;r=wa.includes(f)?f:"fill",s=Pe(m.objectPosition)},l=()=>{let m=e.offsetWidth,f=e.offsetHeight;a=[m,f],m>0&&f>0&&n.resize([m,f]),o(),t()},y=typeof ResizeObserver<"u"?new ResizeObserver(()=>l()):void 0;return y?.observe(e),l(),{webgl:n,readLayout:o,fitTransform(m){return Oe(r,a,m,s)},dispose(){y?.disconnect(),n.dispose()}}}function za(e,n){if("webgl"in e){if(n.kind!=="precompiled")throw new Error("WebGL requires a precompiled depth map.");e.webgl.setDepth(n.frame)}else n.kind==="model"?e.pipeline.update(n.depth,n.model,n.frame):e.pipeline.setNearness(n.frame)}function lt(e,n){return n.includes(e)?e:null}function xa(e){return e.complete?Promise.resolve():new Promise(n=>{e.addEventListener("load",()=>n(),{once:!0}),e.addEventListener("error",()=>n(),{once:!0})})}function Na(e){let n=new OffscreenCanvas(1,1).getContext("2d");if(!n)return!1;try{return n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),!0}catch{return!1}}async function dt(e){let n=new Image;return n.crossOrigin="anonymous",n.decoding="async",n.src=e,await n.decode(),n}function ze(e){xe(e,e==="defocus"?"`defocus` is deprecated: use `focus-blur` (the `focusBlur` property).":'`refocus` is deprecated: use `focus-blur-on="hover"` (the `focusBlurOn` property).')}var ut=new Set;function xe(e,n){ut.has(e)||(ut.add(e),console.warn(`[img-auto-parallax] ${n}`))}var Ma="img-auto-parallax";function ct(e=Ma){let n=customElements.get(e);if(n)return n;let t=e==="img-auto-parallax"?ot:class extends ot{};return customElements.define(e,t),t}ct();
