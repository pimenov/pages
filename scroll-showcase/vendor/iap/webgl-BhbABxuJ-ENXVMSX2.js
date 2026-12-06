import{f as T}from"./chunk-LMYENCS6.js";import"./chunk-I7AUKTXE.js";var A=`
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`,L=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D colour;
uniform sampler2D nearness;
uniform vec2 resolution, fitScale, fitOffset, shift;
uniform float zoom, focus;
uniform bool depthView;
void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  uv.y = 1.0 - uv.y;
  vec2 image = uv * fitScale + fitOffset;
  if (any(lessThan(image, vec2(0.0))) || any(greaterThan(image, vec2(1.0)))) {
    gl_FragColor = vec4(0.0);
    return;
  }
  vec2 centre = (image - 0.5) * zoom + 0.5;
  vec2 source = centre;
  if (any(notEqual(shift, vec2(0.0)))) {
    vec2 previous = centre - shift * (1.0 - focus);
    float previousGap = texture2D(nearness, previous).r - 1.0;
    for (int i = 1; i <= 12; i++) {
      float layer = 1.0 - float(i) / 12.0;
      vec2 candidate = centre - shift * (layer - focus);
      float gap = texture2D(nearness, candidate).r - layer;
      if (gap >= 0.0) {
        float fraction = -previousGap / max(gap - previousGap, 0.00001);
        source = mix(previous, candidate, fraction);
        break;
      }
      previous = candidate;
      previousGap = gap;
    }
  }
  gl_FragColor = depthView ? vec4(vec3(texture2D(nearness, source).r), 1.0) : texture2D(colour, source);
}`;function D(c){let e=c.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!1});if(!e)throw new Error("No WebGL context is available.");let a=e.createProgram(),u=e.createBuffer(),l=e.createTexture(),h=e.createTexture(),E=()=>{e.isContextLost()||(e.useProgram(null),e.deleteProgram(a),e.deleteBuffer(u),e.deleteTexture(l),e.deleteTexture(h),e.getExtension("WEBGL_lose_context")?.loseContext())};try{if(!a||!u||!l||!h)throw new Error("Could not allocate WebGL resources.");for(let[t,o]of[[e.VERTEX_SHADER,A],[e.FRAGMENT_SHADER,L]]){let r=e.createShader(t);if(!r)throw new Error("Could not allocate a WebGL shader.");e.shaderSource(r,o),e.compileShader(r),e.attachShader(a,r),e.deleteShader(r)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a)||"Could not link the WebGL parallax program.");e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let f=e.getAttribLocation(a,"position");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0),e.pixelStorei(e.UNPACK_ALIGNMENT,1);for(let[t,o,r]of[[0,"colour",l],[1,"nearness",h]])e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.uniform1i(e.getUniformLocation(a,o),t);let n=t=>e.getUniformLocation(a,t),g=n("resolution"),p=n("fitScale"),x=n("fitOffset"),R=n("shift"),_=n("zoom"),w=n("focus"),v=n("depthView"),d=1;return{setDepth(t){let[o,r]=t.colourSize,i=T(t.nearness,...t.depthSize);if(e.activeTexture(e.TEXTURE0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,o,r,0,e.RGBA,e.UNSIGNED_BYTE,t.rgba),e.activeTexture(e.TEXTURE1),e.texImage2D(e.TEXTURE_2D,0,e.LUMINANCE,i.width,i.height,0,e.LUMINANCE,e.UNSIGNED_BYTE,i.data),e.getError()!==e.NO_ERROR||e.isContextLost())throw new Error("Could not upload the photo and depth map to WebGL.");d=o/r},resize([t,o]){let r=Math.min(2,Math.max(1,window.devicePixelRatio)),i=Math.max(1,Math.round(t*r)),s=Math.max(1,Math.round(o*r));c.width!==i&&(c.width=i),c.height!==s&&(c.height=s),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.uniform2f(g,e.drawingBufferWidth,e.drawingBufferHeight)},draw(t){if(e.isContextLost())throw new Error("The WebGL context was lost.");let{fit:o,pointer:[r,i],strength:s}=t,m=s*Math.max(t.focus,1-t.focus)*Math.max(Math.abs(r),Math.abs(i));e.uniform2f(p,...o.scale),e.uniform2f(x,...o.offset),e.uniform2f(R,-r*s/d,-i*s),e.uniform1f(_,1-2*Math.max(m/d,m)),e.uniform1f(w,t.focus),e.uniform1i(v,Number(t.depthView)),e.drawArrays(e.TRIANGLES,0,3)},dispose:E}}catch(f){throw E(),f}}export{D as createWebGLRenderer};
