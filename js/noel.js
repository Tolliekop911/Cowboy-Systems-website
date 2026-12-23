// Christmas on the front page: a real garland, a snowbank with Santa behind it, and falling ice crystals. Every picture is a ray-traced render from _studio/real.
const D = document, el = (c, p, tag = "div") => { const e = D.createElement(tag); e.className = c; e.setAttribute("aria-hidden", "true"); p.append(e); return e; }, img = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = no; i.src = src; });

export function dress(hero, { calm, save }) {
  const g = el("garland", hero); for (const n of [0, 1, 2, 3]) el(n ? "lit l" + n : "fir", g);
  const s = el("santa", hero), c = el("", s, "canvas"); el("bank", hero); D.documentElement.classList.add("dressed");
  santa(hero, c, { calm: calm || save });
}

// Santa lives behind the snowbank: he pops up, waves, turns, walks along it, waves again, ducks, and comes up somewhere else.
// One sheet holds every pose: 17 of the wave, 13 of the turn, 9 waving while facing left, 9 facing right.
async function santa(hero, c, { calm }) {
  const pic = await img("/assets/noel/santa.webp"), W = pic.naturalWidth / 8, H = pic.naturalHeight / 6, g = c.getContext("2d"), box = c.parentNode; c.width = W; c.height = H;
  const put = (n, a) => { g.globalAlpha = a; g.drawImage(pic, (n % 8) * W, Math.floor(n / 8) * H, W, H, 0, 0, W, H); }, pose = (at, N, p) => { p = Math.max(0, Math.min(N - 1, p)); const k = Math.floor(p), f = p - k; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H); put(at + k, 1 - f); if (f > .004) { g.globalCompositeOperation = "lighter"; put(at + k + 1, f); } };
  const WAVE = 0, TURN = 17, LEFT = 30, RIGHT = 39, FRONT = 4.96, ez = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, spring = (x) => (x >= 1 ? 1 : 1 - Math.exp(-5.5 * x) * Math.cos(8.5 * x));
  const set = (x, up, tilt, hop) => { box.style.transform = `translate3d(${(x * (hero.clientWidth - box.clientWidth)).toFixed(1)}px,${((1 - up) * 118 - hop).toFixed(2)}%,0) rotate(${tilt.toFixed(2)}deg)`; };
  pose(WAVE, 17, 8); set(.06, 1, 0, 0); box.classList.add("in"); if (calm) return;
  // each trip: where he comes up, where he walks to
  const trips = innerWidth < 821 ? [[.04, .52], [.96, .44], [.3, .9], [.7, .1]] : [[.03, .3], [.97, .68], [.36, .04], [.62, .95]], WAVES = 2.7; let trip = 0, t0 = 0, on = false, raf = 0, last = 0, t = 0;
  const loop = (now) => { raf = 0; t += Math.min(50, now - (last || now)) / 1000; last = now; const [a, b] = trips[trip % 4], right = b > a, go = 1.4 + Math.abs(b - a) * hero.clientWidth / (hero.clientWidth < 821 ? 62 : 105); let s = t - t0;
    const waveFront = (q) => pose(WAVE, 17, 8 + 7.9 * Math.min(1, q / .4, (WAVES - q) / .4) * Math.sin(q * 7.5)), turnTo = (q) => pose(TURN, 13, FRONT + ((right ? 0 : 12) - FRONT) * ez(q));
    if (s < .9) { pose(WAVE, 17, 8); set(a, spring(s / .9), 0, 0); }
    else if ((s -= .9) < WAVES) { waveFront(s); set(a, 1, Math.sin(s * 3.75) * 2.2, 0); }
    else if ((s -= WAVES) < .55) { turnTo(s / .55); set(a, 1, 0, Math.sin(s / .55 * Math.PI) * 4); }
    else if ((s -= .55) < go) { const e = Math.min(1, s / .5, (go - s) / .5), k = ez(s / go) * .35 + s / go * .65, st = s * 5.6; pose(right ? RIGHT : LEFT, 9, 4 + 3.9 * Math.sin(s * 4.2) * e); set(a + (b - a) * k, 1, (Math.sin(st) * 3.6 + (right ? 2.5 : -2.5)) * e, Math.abs(Math.sin(st)) * 7 * e); }
    else if ((s -= go) < .55) { turnTo(1 - s / .55); set(b, 1, 0, Math.sin(s / .55 * Math.PI) * 4); }
    else if ((s -= .55) < WAVES) { waveFront(s); set(b, 1, Math.sin(s * 3.75) * 2.2, 0); }
    else if ((s -= WAVES) < .6) { pose(WAVE, 17, 8); set(b, 1 - ez(s / .6), 0, Math.sin(Math.min(1, s / .25) * Math.PI) * 6); }
    else if (s > 1.5) { trip++; t0 = t; }
    if (on) raf = requestAnimationFrame(loop); };
  new IntersectionObserver((l) => { on = l[0].isIntersecting; if (on && !raf) { last = 0; raf = requestAnimationFrame(loop); } }).observe(hero);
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
  const loop = (t) => { raf = 0; if (D.documentElement.classList.contains("lite")) { gl.clear(gl.COLOR_BUFFER_BIT); return; } const d = Math.min(devicePixelRatio || 1, 1.5); if (W !== c.clientWidth || H !== c.clientHeight) { W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; gl.viewport(0, 0, c.width, c.height); } vx *= .955; gx += vx; sc += speed(); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U.res, W, H); gl.uniform1f(U.t, t / 1000 + 90); gl.uniform1f(U.dpr, d); gl.uniform1f(U.sc, sc); gl.uniform2f(U.gust, gx, 0); gl.drawArrays(gl.POINTS, 0, count); if (on) raf = requestAnimationFrame(loop); };
  new IntersectionObserver((l) => { on = l[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(host); c.classList.add("in");
}
