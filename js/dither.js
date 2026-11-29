/* Hero field: ordered (Bayer 8x8) dither over drifting noise, disturbed by the pointer.
   One canvas, one job. Paused offscreen / hidden; static frame under reduced motion. */
(function () {
  'use strict';
  var canvas = document.querySelector('.hero__field');
  if (!canvas) return;
  var gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
  if (!gl) { canvas.classList.add('is-fallback'); return; }

  var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var fs = [
    /* Phone GPUs run mediump as fp16: the sin-hash below collapses to 0 there and the field goes blank. */
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uScan;uniform float uCell;uniform float uPower;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
    ' return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}',
    'float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}',
    'float b4(vec2 a){return b2(.5*a)*.25+b2(a);}',
    'float b8(vec2 a){return b4(.5*a)*.25+b2(a);}',
    'void main(){',
    ' vec2 cell=floor(gl_FragCoord.xy/uCell);',
    ' vec2 uv=(cell*uCell)/uRes; vec2 q=uv; q.x*=uRes.x/uRes.y;',
    ' float t=uTime*.035;',
    ' vec2 w=vec2(fbm(q*1.4+t),fbm(q*1.4-t+4.1));',
    ' float v=fbm(q*1.8+w*1.6+vec2(t*.6,-t));',
    ' vec2 m=uMouse; m.x*=uRes.x/uRes.y;',
    ' float d=distance(q,m);',
    ' v+=.32*exp(-d*d*16.)*uPower*(.6+.4*sin(d*42.-uTime*2.4));',
    ' v=smoothstep(.28,.92,v);',
    ' v*=smoothstep(1.25,.25,uv.y+.15)*.85+.15;',             /* darker towards the bottom (text area) */
    ' float y=1.-uv.y;',
    ' float printed=step(y,uScan);',                            /* only what the scan line has passed */
    ' float on=step(b8(cell),v*.62)*printed;',
    ' vec3 ink=vec3(.055,.055,.047); vec3 paper=vec3(.737,.169,.137);',
    ' vec3 col=mix(ink,paper,on);',
    ' float band=exp(-pow((y-uScan)*uRes.y/(uCell*6.),2.));',   /* red heat right behind the laser */
    ' col=mix(col,vec3(.737,.169,.137),band*on*.9);',
    ' gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.classList.add('is-fallback'); return; }
  gl.useProgram(prog);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {};
  ['uRes', 'uTime', 'uMouse', 'uScan', 'uCell', 'uPower'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Render one fragment per dither cell (3 CSS px) and let CSS upscale it pixelated:
     same look, a fraction of the fragment work on high-DPR phones. */
  var CELL = 3;
  var state = { scan: reduce ? 1 : 0, mx: .7, my: .35, tx: .7, ty: .35, power: 0, tp: 0 };
  var running = false, visible = true, raf = 0, t0 = performance.now(), last = 0;

  function resize() {
    var r = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.ceil(r.width / CELL)), h = Math.max(1, Math.ceil(r.height / CELL));
    if (w === canvas.width && h === canvas.height) return;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (!running) draw(last);
  }
  function draw(time) {
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uTime, time);
    gl.uniform2f(U.uMouse, state.mx, state.my);
    gl.uniform1f(U.uScan, state.scan);
    gl.uniform1f(U.uCell, 1);
    gl.uniform1f(U.uPower, state.power);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) {
    raf = 0;
    if (!running) return;
    last = (now - t0) / 1000;
    state.mx += (state.tx - state.mx) * .08;
    state.my += (state.ty - state.my) * .08;
    state.power += (state.tp - state.power) * .05;
    state.tp *= .985;
    draw(last);
    raf = requestAnimationFrame(loop);
  }
  function setRunning(on) {
    on = on && visible && !reduce && !document.hidden;
    if (on === running) return;
    running = on;
    if (on && !raf) raf = requestAnimationFrame(loop);
  }

  var lastMove = 0;
  window.addEventListener('pointermove', function (e) {
    var now = performance.now();
    if (now - lastMove < 16) return;
    lastMove = now;
    var r = canvas.getBoundingClientRect();
    state.tx = (e.clientX - r.left) / r.width;
    state.ty = 1 - (e.clientY - r.top) / r.height;
    state.tp = 1;
  }, { passive: true });

  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; setRunning(true); }).observe(canvas);
  document.addEventListener('visibilitychange', function () { setRunning(true); });
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); running = false; canvas.classList.add('is-fallback'); });
  window.addEventListener('resize', resize);

  window.HeroField = {
    setScan: function (v) { state.scan = v; if (!running) draw(last); },
    start: function () { setRunning(true); }
  };
  resize();
  draw(0);
  setRunning(true);
})();
