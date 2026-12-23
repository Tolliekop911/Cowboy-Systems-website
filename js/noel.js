// Christmas on the front page: a real garland, a snowbank with Santa behind it, and falling ice crystals. Every picture is a ray-traced render from _studio/real.
const D = document, el = (c, p, tag = "div") => { const e = D.createElement(tag); e.className = c; e.setAttribute("aria-hidden", "true"); p.append(e); return e; }, img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = no; i.src = src; });

export function dress(hero, { calm, save }) {
  const g = el("garland", hero); for (const n of [0, 1, 2, 3]) el(n ? "lit l" + n : "fir", g);
  const s = el("santa", hero), c = el("", s, "canvas"); el("bank", hero); D.documentElement.classList.add("dressed");
  santa(hero, c, { calm: calm || save, small: innerWidth < 821 });
}

async function santa(hero, c, { calm, small }) {
  const N = 17, at = (i) => `/assets/noel/santa${small ? "-s" : ""}/${String(i).padStart(3, "0")}.webp`, first = await img(at(8)), g = c.getContext("2d"); c.width = first.naturalWidth; c.height = first.naturalHeight; g.drawImage(first, 0, 0); c.parentNode.classList.add("in"); if (calm) return;
  const F = await Promise.all(Array.from({ length: N }, (_, i) => (i === 8 ? first : img(at(i))))); let on = false, raf = 0, was = -1;
  // he waves a few times, rests, then waves again
  const loop = (t) => { raf = 0; const s = (t / 1000) % 7.5, k = Math.min(1, s / .5) * Math.min(1, Math.max(0, (5.2 - s) / .9)), p = 8 + 7.99 * k * Math.sin(s * 5.1), i = Math.floor(p), f = p - i, id = Math.round(p * 24);
    if (id !== was) { was = id; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, c.width, c.height); g.globalAlpha = 1 - f; g.drawImage(F[i], 0, 0); g.globalCompositeOperation = "lighter"; g.globalAlpha = f; g.drawImage(F[Math.min(N - 1, i + 1)], 0, 0); g.globalAlpha = 1; }
    c.style.transform = `rotate(${(Math.sin(t / 1900) * .55 + k * Math.sin(s * 5.1 + .6) * .35).toFixed(3)}deg) scale(1,${(1 + Math.sin(t / 1150) * .0035).toFixed(4)})`; if (on) raf = requestAnimationFrame(loop); };
  new IntersectionObserver((l) => { on = l[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(hero);
}

// Falling snow. Each flake is one of eight grown crystals or clumps, tumbling, at its own depth and focus.
export async function snow(host, c, { count = 150, speed = () => 0 } = {}) {
  const gl = c.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return; const pic = await img("/assets/noel/flakes.webp");
  const V = `#version 300 es
layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform vec2 res;uniform float t,dpr,sc;uniform vec2 gust;out float vA,vB,vF,vR;void main(){float z=a.z,k=.16+z*z*.84;float fall=t*(38.+z*150.)*(.75+.5*b.w)+a.y*4000.+sc*(.2+z);float H=res.y+160.,y=mod(fall,H)-80.;float x=a.x*(res.x+200.)+sin(t*(.5+b.x)+b.y*6.3)*(10.+34.*z)+sin(t*.23+y*.004+b.y*3.)*46.+t*(9.+22.*z)+gust.x*(.25+z);x=mod(x,res.x+200.)-100.;gl_Position=vec4(x/res.x*2.-1.,1.-y/res.y*2.,0.,1.);float near=smoothstep(.80,1.,z);float sz=(5.+k*30.+near*46.)*(.8+.4*b.w);gl_PointSize=sz*dpr;vA=(.45+.55*min(1.,z*1.5))*(1.-near*.62)*smoothstep(-60.,20.,y)*smoothstep(res.y,res.y-70.,y);vB=near*3.6+(1.-smoothstep(0.,.34,z))*.8;vF=floor(b.z*8.)*8.+mod(floor(t*(3.+5.*b.x)+b.y*8.),8.);vR=b.y*6.3+t*(b.x-.5)*1.1;}`;
  const F = `#version 300 es
precision highp float;uniform sampler2D m;in float vA,vB,vF,vR;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;float c=cos(vR),s=sin(vR);p=mat2(c,-s,s,c)*p*1.2;if(max(abs(p.x),abs(p.y))>.49)discard;vec2 cell=vec2(mod(vF,8.),floor(vF/8.));vec4 q=texture(m,(cell+p+.5)/8.,vB);o=vec4(mix(q.rgb,vec3(q.a),.62),q.a)*vA;}`;
  const sh = (k, x) => { const q = gl.createShader(k); gl.shaderSource(q, x); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); return q; }, P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, V)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(P); gl.useProgram(P);
  const A = [], B = []; for (let i = 0; i < count; i++) { A.push(Math.random(), Math.random(), i / count, 0); B.push(Math.random(), Math.random(), Math.random(), Math.random()); } [A, B].forEach((x, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(x), gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 0, 0); });
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, pic); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, 5); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const u = (n) => gl.getUniformLocation(P, n), U = { res: u("res"), t: u("t"), dpr: u("dpr"), sc: u("sc"), gust: u("gust") }; let on = false, raf = 0, W = 0, H = 0, vx = 0, gx = 0, sc = 0, mx = null; addEventListener("pointermove", (e) => { if (mx !== null) vx += Math.max(-60, Math.min(60, e.clientX - mx)) * .05; mx = e.clientX; }, { passive: true });
  const loop = (t) => { raf = 0; const d = Math.min(devicePixelRatio || 1, 2); if (W !== c.clientWidth || H !== c.clientHeight) { W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; gl.viewport(0, 0, c.width, c.height); } vx *= .955; gx += vx; sc += speed(); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U.res, W, H); gl.uniform1f(U.t, t / 1000 + 90); gl.uniform1f(U.dpr, d); gl.uniform1f(U.sc, sc); gl.uniform2f(U.gust, gx, 0); gl.drawArrays(gl.POINTS, 0, count); if (on) raf = requestAnimationFrame(loop); };
  new IntersectionObserver((l) => { on = l[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(host); c.classList.add("in");
}
