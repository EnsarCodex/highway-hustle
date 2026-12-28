  // ---------- NEW 3D GARAGE ROOM: brick wall + logo, blue lights, red tool cabinets, shiny floor ----------
  // Each wall has its own group. A wall hides when the camera goes past it, so nothing blocks the car.
  // All shapes of one wall are merged into one mesh to keep the garage fast on tablets.
  var garageAnim = [];
  // rounded shapes + the same shiny material as the car
  function roundBox(w, h, d, rad){
    var m = Math.min(w, h, d), R = rad === undefined ? Math.min(.13, m * .42) : Math.min(rad, m * .499), k = m < .07 ? 1 : 2;
    function lines(H){ var a = []; for (var i = k; i > 0; i--) a.push(-(H - R) - R * Math.tan(i / k * Math.PI / 4)); a.push(-(H - R), H - R); for (i = 1; i <= k; i++) a.push((H - R) + R * Math.tan(i / k * Math.PI / 4)); return a; }
    var hs = [w / 2, h / 2, d / 2], L = hs.map(lines), P = [], N = [], I = [];
    [[0,1,2],[1,2,0],[2,0,1]].forEach(function(ax){ [1,-1].forEach(function(sg){
      var U = L[ax[1]], V = L[ax[2]], b = P.length / 3, n = U.length, q = [0,0,0], c = [0,0,0], i, j, e;
      for (i = 0; i < n; i++) for (j = 0; j < n; j++){ q[ax[0]] = sg * hs[ax[0]]; q[ax[1]] = U[i]; q[ax[2]] = V[j]; var l = 0;
        for (e = 0; e < 3; e++){ var f = Math.max(-(hs[e] - R), Math.min(hs[e] - R, q[e])); c[e] = f; q[e] -= f; l += q[e] * q[e]; } l = Math.sqrt(l);
        for (e = 0; e < 3; e++){ N.push(q[e] / l); P.push(c[e] + q[e] / l * R); } }
      for (i = 0; i < n - 1; i++) for (j = 0; j < n - 1; j++){ var a = b + i * n + j; sg > 0 ? I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1) : I.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); }
    }); });
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  }
  function roundCyl(top, bot, h, seg){
    var b = Math.min(h * .45, Math.min(top, bot) * .45, .07), p = [new THREE.Vector2(0, -h / 2)], i, a;
    for (i = 0; i <= 3; i++){ a = i / 3 * Math.PI / 2; p.push(new THREE.Vector2(bot - b + Math.sin(a) * b, -h / 2 + b - Math.cos(a) * b)); }
    for (i = 0; i <= 3; i++){ a = i / 3 * Math.PI / 2; p.push(new THREE.Vector2(top - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b)); }
    p.push(new THREE.Vector2(0, h / 2)); return new THREE.LatheGeometry(p, seg || 14);
  }
  function shinyMat(o){ o.specular = 0x7d7d7d; o.shininess = 65; o.envMap = window.hhStudioEnv(); o.combine = THREE.MixOperation; o.reflectivity = o.reflectivity || .085; return new THREE.MeshPhongMaterial(o); }
  var room = (function(){
    var S = gar.scene, W = 7.5, ZB = -5.5, ZF = 6.5, H = 6;
    S.background = null; gar.renderer.setClearColor(0x07090c, 1);
    gar.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    var L0 = S.children.filter(function(o){ return o.isLight; });
    L0[0].intensity = 0.5; L0[1].intensity = 0.5; L0[1].color.setHex(0xffe2bd); L0[1].position.set(-3, 8, 7); L0[2].color.setHex(0x4f9dff); L0[2].intensity = 0.4; L0[2].position.set(-6, 4, -4);
    function lamp(c, i, d, x, y, z){ var l = new THREE.PointLight(c, i, d); l.position.set(x, y, z); S.add(l); }
    lamp(0xffb867, 0.8, 8, 5.4, 3.4, -0.6); lamp(0x4aa3ff, 0.8, 9, -3.5, 3.6, -3.6);

    /* ---- merged shapes with vertex colours ---- */
    var M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), ONE = new THREE.Vector3(1, 1, 1);
    function Batch(){ this.p = []; this.n = []; this.c = []; this.i = []; }
    Batch.prototype.add = function(g, color, x, y, z, rx, ry, rz){
      var col = new THREE.Color(color), base = this.p.length / 3, i;
      g.applyMatrix4(M4.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(EU.set(rx || 0, ry || 0, rz || 0)), ONE));
      var P = g.attributes.position.array, N = g.attributes.normal.array, I = g.index.array;
      for (i = 0; i < P.length; i += 3){ this.p.push(P[i], P[i+1], P[i+2]); this.n.push(N[i], N[i+1], N[i+2]); this.c.push(col.r, col.g, col.b); }
      for (i = 0; i < I.length; i++) this.i.push(base + I[i]);
      return this;
    };
    Batch.prototype.box = function(w, h, d, c, x, y, z, rx, ry, rz){ return this.add(roundBox(w, h, d), c, x, y, z, rx, ry, rz); };
    Batch.prototype.cyl = function(r1, r2, h, c, x, y, z, seg, rx, ry, rz){ return this.add(roundCyl(r1, r2, h, seg), c, x, y, z, rx, ry, rz); };
    Batch.prototype.mesh = function(mat){
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i);
      return new THREE.Mesh(g, mat);
    };
    var litMat = shinyMat({ vertexColors: true }), glowMat = hhGlow(new THREE.MeshBasicMaterial({ vertexColors: true }), .62);
    var FX = window.hhFX ? hhFX(gar.renderer) : null; if (FX){ var fu = FX.U; fu.shad.value.set(.90, .98, 1.12); fu.high.value.set(1.06, 1.01, .94); fu.sat.value = 1.10; fu.con.value = .24; fu.vig.value = .30; fu.bloom.value = 1.05; fu.rayK.value = 0; }
    gar.camera.layers.enable(2);

    /* ---- painting helpers ---- */
    var PX = 100;
    function canvas(w, h, paint){
      var c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h);
      paint(c.getContext('2d'), c.width, c.height);
      var t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
    }
    var sd = 7; function rnd(){ sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    function pool(x, cx, cy, rx, ry, color, mode){
      x.save(); x.globalCompositeOperation = mode || 'lighter'; x.translate(cx, cy); x.scale(1, ry / rx);
      var g = x.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx, 0, 7); x.fill(); x.restore();
    }
    function pill(x, X, Y, W, Hh, R){ x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + Hh, R); x.arcTo(X + W, Y + Hh, X, Y + Hh, R); x.arcTo(X, Y + Hh, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath(); }
    function bricks(x, w, h){                                  // soft, shiny, rounded tiles
      x.fillStyle = '#0c0e12'; x.fillRect(0, 0, w, h);
      for (var r = 0, y = 0; y < h; y += 30, r++) for (var bx = (r % 2) * -36; bx < w; bx += 72){
        var v = 34 + rnd() * 9, g = x.createLinearGradient(0, y, 0, y + 30); g.addColorStop(0, 'rgb(' + [v + 34, v + 38, v + 48].map(Math.round) + ')'); g.addColorStop(.28, 'rgb(' + [v + 4, v + 7, v + 14].map(Math.round) + ')'); g.addColorStop(1, 'rgb(' + [v - 18, v - 16, v - 11].map(Math.round) + ')');
        x.fillStyle = g; pill(x, bx + 2, y + 2, 68, 26, 11); x.fill();
        x.fillStyle = 'rgba(255,255,255,.13)'; pill(x, bx + 12, y + 5, 46, 4, 2); x.fill();
      }
    }
    function concrete(x, w, h){                                // big smooth rounded wall panels
      x.fillStyle = '#1d1c1b'; x.fillRect(0, 0, w, h);
      for (var bx = 0; bx < w; bx += 250) [[6, 192], [206, 206], [420, 174]].forEach(function(p){
        var g = x.createLinearGradient(bx, p[0], bx + 60, p[0] + p[1]); g.addColorStop(0, '#86827b'); g.addColorStop(.18, '#65625d'); g.addColorStop(1, '#3f3d3a'); x.fillStyle = g; pill(x, bx + 5, p[0], 240, p[1], 30); x.fill();
        x.strokeStyle = 'rgba(255,255,255,.16)'; x.lineWidth = 3; x.beginPath(); x.moveTo(bx + 38, p[0] + 5); x.lineTo(bx + 212, p[0] + 5); x.stroke();
      });
      var g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.05)'); g.addColorStop(1, 'rgba(0,0,0,.4)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
    }
    function flag(x, cx, cy, s, dir){
      x.save(); x.translate(cx, cy); x.scale(dir * s, s); x.transform(1, .22, -.12, 1, 0, 0);
      for (var i = 0; i < 6; i++) for (var j = 0; j < 4; j++){ x.fillStyle = (i + j) % 2 ? '#e9edf1' : '#14171b'; x.fillRect(i * 13, j * 14 + Math.sin(i * .9) * 4, 13.6, 14.6); }
      x.restore();
    }
    function logo(x, cx, cy, s){
      x.save(); x.translate(cx, cy); x.scale(s, s);
      pool(x, 0, 0, 380, 190, 'rgba(70,140,255,.30)');
      flag(x, -205, 22, 1.15, -1); flag(x, 205, 22, 1.15, 1);
      x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = '#000'; x.shadowBlur = 10; x.shadowOffsetY = 4;
      function line(color, w){ x.strokeStyle = color; x.lineWidth = w; x.beginPath(); x.moveTo(-200, -92); x.quadraticCurveTo(-150, -112, -95, -118); x.quadraticCurveTo(-20, -168, 60, -140); x.quadraticCurveTo(105, -122, 130, -112); x.quadraticCurveTo(190, -106, 205, -82); x.stroke(); }
      line('#dfe6ec', 9);
      x.strokeStyle = '#ff9a2a'; x.lineWidth = 5; x.beginPath(); x.moveTo(20, -112); x.quadraticCurveTo(120, -104, 180, -84); x.stroke();
      x.textAlign = 'center'; x.textBaseline = 'middle';
      function word(t, y, size, a, b, c){ var g = x.createLinearGradient(0, y - size / 2, 0, y + size / 2); g.addColorStop(0, a); g.addColorStop(.5, b); g.addColorStop(1, c); x.font = 'italic 900 ' + size + 'px Arial Black, Arial, sans-serif'; x.lineWidth = 12; x.strokeStyle = '#0c0e11'; x.strokeText(t, 0, y, 390); x.fillStyle = g; x.fillText(t, 0, y, 390); }
      word('HIGHWAY', -42, 88, '#ffffff', '#c3ccd5', '#77828d'); word('HUSTLE', 42, 92, '#ffc04a', '#ff8a1e', '#d6540a');
      x.font = '700 38px Arial, sans-serif'; x.fillStyle = '#d5dbe1'; x.fillText('G A R A G E', 0, 116); x.fillRect(-190, 114, 62, 3); x.fillRect(128, 114, 62, 3);
      x.restore();
    }

    /* ---- walls: local x runs along the wall, y is up, z comes out into the room ---- */
    var sides = [];
    function side(len, x, z, ry, inside, paint, props){
      var g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g);
      var wall = new THREE.Mesh(new THREE.PlaneGeometry(len, H), new THREE.MeshBasicMaterial({ map: canvas(len * PX, H * PX, paint) }));
      wall.position.y = H / 2; g.add(wall);
      var lit = new Batch(), glow = new Batch(), pg = new THREE.Group(); props(lit, glow); pg.add(lit.mesh(litMat)); if (glow.p.length) pg.add(glow.mesh(glowMat)); g.add(pg);
      sides.push({ wall: wall, props: pg, inside: inside });
      return pg;
    }
    var RED = 0xc4201f, DK = 0x1c1f24, STEEL = 0xaeb6bd, BLUE = 0x1c4fa8, YEL = 0xf2b21c, WARM = 0xffd9a0, COOL = 0x8fd0ff, RUB = 0x17191c;
    function cabinet(b, x, w, h, d, c, rows){                  // one clean red body, flat drawers with thin gaps, slim handles
      var F = d + .08, wt = [1, 1, 1, 1.35, 1.7, 2.1].slice(6 - rows), sum = wt.reduce(function(p, q){ return p + q; }, 0), H = h - .13, top = h + .05, i;
      b.add(roundBox(w, h, d, .07), c, x, h / 2 + .14, d / 2 + .08).add(roundBox(w - .12, h - .10, .04, .018), 0x14161a, x, h / 2 + .14, F - .006);
      for (i = 0; i < rows; i++){ var dh = H * wt[i] / sum, y = top + .025 - dh / 2; top -= dh;
        b.add(roundBox(w - .15, dh - .022, .05, .02), c, x, y, F + .012).add(roundBox(w - .34, .034, .036, .016), 0xd5dade, x, y + dh / 2 - .052, F + .048); }
      b.add(roundBox(w + .05, .075, d + .07, .035), DK, x, h + .17, d / 2 + .09).add(roundBox(w - .06, .08, d - .06, .035), DK, x, .15, d / 2 + .08);
      [-1, 1].forEach(function(s){ [.2, d - .04].forEach(function(z){ b.cyl(.075, .075, .07, RUB, x + s * (w / 2 - .16), .076, z, 14, 0, 0, Math.PI / 2); }); });
    }
    function toolCase(b, x, y, z, w, h, d, c){                 // tool case: base, lid, two clips and a handle. y = the surface it stands on
      b.add(roundBox(w, h * .6, d, .045), c, x, y + h * .3, z).add(roundBox(w - .03, .03, d - .03, .012), 0x14161a, x, y + h * .61, z).add(roundBox(w, h * .37, d, .045), c, x, y + h * .81, z);
      [-1, 1].forEach(function(s){ b.add(roundBox(.055, .10, .025, .01), 0xd5dade, x + s * w * .3, y + h * .62, z + d / 2 + .008).add(roundBox(.03, .08, .03, .013), 0x1c1f24, x + s * .10, y + h + .03, z); });
      b.add(roundBox(.25, .035, .04, .016), 0x1c1f24, x, y + h + .075, z);
    }
    function tireAt(b, x, y, z, r, flat){ b.add(new THREE.TorusGeometry(r, r * .38, 10, 24), RUB, x, y, z, flat ? Math.PI / 2 : 0, flat ? 0 : Math.PI / 2, 0); }
    function post(b, x, z){ b.add(roundBox(.46, 4.5, .46, .17), BLUE, x, 2.25, z).box(.14, 4.3, .06, 0x0f2f6b, x, 2.25, z + .22).add(roundBox(1.15, .16, .95, .075), DK, x, .08, z).add(roundBox(1.05, .09, .2, .04), YEL, x, .16, z + .36).box(.16, .9, .3, RED, x, .75, z + .32).box(.6, .2, .5, BLUE, x, 4.55, z); }
    function can(b, x, y, z, c){ b.add(roundBox(.44, .5, .32, .13), c, x, y + .25, z).box(.24, .06, .08, c, x - .02, y + .58, z).box(.05, .1, .08, c, x - .12, y + .53, z).cyl(.05, .05, .1, DK, x + .15, y + .55, z, 8); }
    function bottle(b, x, y, z, c, l){ b.cyl(.095, .105, .34, c, x, y + .17, z, 16).cyl(.04, .05, .1, l, x + .04, y + .39, z, 8).cyl(.109, .109, .13, l, x, y + .15, z, 16); }

    // back wall: brick, logo, blue light strips, red cabinets, tire rack, lift post
    side(15, 0, ZB, 0, function(p){ return p.z - ZB; }, function(x, w, h){
      bricks(x, w, h);
      var g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.4)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      pool(x, 240, 90, 330, 300, 'rgba(40,120,255,.42)'); pool(x, 1010, 90, 300, 280, 'rgba(40,120,255,.38)'); pool(x, 1085, 260, 130, 260, 'rgba(40,130,255,.45)'); pool(x, 60, 300, 150, 280, 'rgba(40,130,255,.4)');
      [230, 520, 800].forEach(function(cx){ pool(x, cx, 440, 170, 80, 'rgba(255,170,80,.42)'); });
      logo(x, 640, 235, 1.12);
    }, function(b, g){
      [-7.35, 7.35].forEach(function(x){ b.cyl(.34, .34, 6.1, 0x23272d, x, 3, .16, 18); }); b.add(roundBox(14.4, .16, .16, .075), DK, 0, .08, .06);
      [-5.6, -4.04, -2.48, -.92, .64].forEach(function(x){ cabinet(b, x, 1.5, 1.25, .75, RED, 6); });
      toolCase(b, -5.7, 1.455, .45, .7, .32, .36, RED); toolCase(b, -4.25, 1.455, .45, .52, .25, .32, 0x33383e); toolCase(b, -2.5, 1.455, .45, .62, .28, .36, 0x1c4fa8); toolCase(b, -.95, 1.455, .45, .7, .32, .36, RED); bottle(b, -3.6, 1.44, .4, 0x222222, YEL); bottle(b, .5, 1.44, .4, 0xb8bec4, RED); bottle(b, .8, 1.44, .45, BLUE, 0xffffff);
      [-5.2, -2.3, .5].forEach(function(x){ b.box(1.2, .07, .22, DK, x, 2.05, .2); g.box(1.1, .03, .16, WARM, x, 2.0, .2); });
      g.box(.05, 3.3, .05, COOL, 3.35, 3.1, .06).box(.05, 3.3, .05, COOL, -6.95, 3.1, .06).box(1.6, .06, .08, COOL, -5.1, 5.1, .1).box(1.6, .06, .08, COOL, 2.6, 5.1, .1);
      post(b, 4.1, 1.0);
      [[4.75, .25], [6.75, .25], [4.75, 1.1], [6.75, 1.1]].forEach(function(p){ b.cyl(.055, .055, 2.7, YEL, p[0], 1.35, p[1], 12); });
      [.35, 1.3, 2.25].forEach(function(y){ b.cyl(.045, .045, 2.05, RED, 5.75, y, .25, 10, 0, 0, Math.PI / 2).cyl(.045, .045, 2.05, RED, 5.75, y, 1.1, 10, 0, 0, Math.PI / 2); for (var i = 0; i < 6; i++) tireAt(b, 4.98 + i * .31, y + .42, .68, .32); });
    });

    // right wall: concrete, high windows, tool board, work bench, laptop, extinguisher, plant and wheel
    side(12, W, .5, -Math.PI / 2, function(p){ return W - p.x; }, function(x, w, h){
      concrete(x, w, h);
      [70, 440, 810].forEach(function(wx){ // windows with trees outside
        var s = x.createLinearGradient(0, 60, 0, 190); s.addColorStop(0, '#bfe6f5'); s.addColorStop(1, '#7fb6c9'); x.fillStyle = s; x.fillRect(wx, 60, 320, 130);
        for (var i = 0; i < 110; i++){ x.fillStyle = ['#2f6b46', '#3f8455', '#24553a', '#5a9a62'][i % 4]; x.globalAlpha = .75; x.beginPath(); x.arc(wx + 6 + rnd() * 308, 108 + rnd() * 76, 5 + rnd() * 9, 0, 7); x.fill(); } x.globalAlpha = 1;
      });
      pool(x, 380, 330, 400, 200, 'rgba(255,170,80,.42)'); pool(x, 800, 330, 220, 150, 'rgba(255,170,80,.26)');
    }, function(b, g){
      var FR = 0x1d4a86;
      [70, 440, 810].forEach(function(wx){ var cx = wx / 100 + 1.6 - 6; [5.42, 4.08].forEach(function(y){ b.add(roundBox(3.42, .15, .16, .07), FR, cx, y, .06); }); [-1.63, 1.63].forEach(function(q){ b.add(roundBox(.15, 1.45, .16, .07), FR, cx + q, 4.75, .06); });
        [-.8, 0, .8].forEach(function(q){ b.add(roundBox(.075, 1.3, .1, .035), FR, cx + q, 4.75, .05); }); b.add(roundBox(3.2, .075, .1, .035), FR, cx, 4.75, .05); });
      b.add(roundBox(4.9, 2.0, .16, .075), 0x1b4b92, -2.3, 2.55, .07).add(roundBox(4.62, 1.74, .1, .045), 0x262a30, -2.3, 2.55, .12);
      for (var n = 0; n < 15; n++){ var tx = -4.38 + n * .297, tl = .46 + (n % 5) * .045, ty = 3.17;           // wrenches and screwdrivers
        b.add(roundCyl(.026, .026, tl, 8), 0xcfd5da, tx, ty - tl / 2, .2).add(new THREE.TorusGeometry(.055, .022, 8, 14, 4.9), 0xcfd5da, tx, ty + .05, .2, 0, 0, 2.27).add(new THREE.TorusGeometry(.045, .02, 8, 14), 0xcfd5da, tx, ty - tl - .04, .2);
        b.add(roundBox(.095, .27, .095, .045), [0xe0392b, 0xff8a1e, 0xe0392b, 0xf2b21c][n % 4], tx, 2.24, .21).add(roundCyl(.018, .018, .24, 8), 0xcfd5da, tx, 1.99, .21); }
      cabinet(b, -4.3, 1.6, 1.15, .85, RED, 6); cabinet(b, .9, 1.9, 1.15, .85, RED, 5);
      b.box(6.4, .09, .98, 0x6e7479, -1.75, 1.38, .56).box(.1, 1.3, .1, DK, -3.2, .68, .95).box(.1, 1.3, .1, DK, -.4, .68, .95).box(2.7, .06, .7, 0x3a4046, -1.8, .5, .5);
      b.box(.6, .45, .5, 0x8a5a2b, -2.5, .76, .5); toolCase(b, -1.4, .53, .5, .6, .3, .38, RED);
      toolCase(b, -4.4, 1.43, .5, .66, .3, .36, RED); toolCase(b, -3.45, 1.43, .5, .46, .24, .32, 0x33383e); b.cyl(.1, .1, .26, YEL, -2.7, 1.55, .45).cyl(.1, .1, .26, BLUE, -2.45, 1.55, .55).box(.5, .18, .3, DK, -1.6, 1.52, .5);
      b.box(.62, .03, .42, 0x9aa2a9, .9, 1.44, .55).box(.62, .42, .03, DK, .9, 1.66, .32, -.2); g.box(.56, .35, .01, 0x3f9be8, .9, 1.66, .342, -.2).box(.2, .12, .012, 0xd8efff, .8, 1.7, .345, -.2); // laptop
      [-3.4, -2.3, -1.2].forEach(function(x){ g.box(.8, .03, .08, WARM, x, 3.52, .16); b.box(.86, .05, .14, DK, x, 3.56, .16); });
      b.box(2.0, .07, .5, DK, 2.0, 2.75, .28).box(.06, .3, .4, DK, 1.2, 2.58, .24).box(.06, .3, .4, DK, 2.8, 2.58, .24);
      b.add(new THREE.TorusGeometry(.42, .14, 10, 26), RUB, 2.45, 3.33, .3).cyl(.3, .3, .1, 0x59616a, 2.45, 3.33, .3, 22, Math.PI / 2); for (var i = 0; i < 5; i++) b.box(.07, .3, .05, 0xd9dfe4, 2.45 + Math.sin(i * 1.2566) * .16, 3.33 + Math.cos(i * 1.2566) * .16, .37, 0, 0, -i * 1.2566);
      b.cyl(.19, .13, .28, 0xb5552c, 1.45, 2.92, .3); for (var l = 0; l < 14; l++){ var an = l * 2.4, tl = .35 + (l % 3) * .18; b.add(new THREE.ConeGeometry(.06, .55, 10), [0x2f7a3f, 0x3f9550, 0x24602f][l % 3], 1.45 + Math.cos(an) * tl * .42, 3.25 + (l % 4) * .06, .32 + Math.sin(an) * tl * .42, Math.sin(an) * .8, 0, -Math.cos(an) * .8); }
      b.cyl(.16, .16, .8, 0xd01f1f, 3.4, .55, .35, 16).cyl(.05, .08, .14, DK, 3.4, 1.02, .35, 10).box(.2, .05, .06, DK, 3.46, 1.1, .35).box(.18, .22, .02, 0xf0f0f0, 3.4, .6, .515);
      b.box(.5, 1.3, .5, 0x33383e, 2.35, .65, .35);
    });

    function rail(b){ b.add(roundBox(11.9, .26, .14, .065), 0x1a4c95, 0, 1.05, .05).add(roundBox(11.9, .16, .16, .075), DK, 0, .08, .06); }
    // left wall: concrete, blue shelf with oil and cans, tires, lift post
    side(12, -W, .5, Math.PI / 2, function(p){ return p.x + W; }, function(x, w, h){
      concrete(x, w, h); pool(x, 830, 200, 380, 260, 'rgba(40,120,255,.35)'); pool(x, 860, 380, 260, 150, 'rgba(255,170,80,.28)'); pool(x, 250, 250, 300, 240, 'rgba(40,120,255,.22)');
    }, function(b, g){
      rail(b); [.5, 4.3].forEach(function(x){ [.2, 1.1].forEach(function(z){ b.add(roundBox(.15, 4.2, .15, .07), BLUE, x, 2.1, z); }); });
      [.3, 1.5, 2.7, 3.9].forEach(function(y, i){ b.add(roundBox(4.0, .13, 1.1, .06), i % 2 ? 0xc98524 : 0x8a929a, 2.4, y - .01, .65); if (i < 3) g.box(1.4, .03, .06, WARM, 2.4, y + 1.12, .3); });
      can(b, 1.0, 2.75, .8, RED); can(b, 1.6, 2.75, .8, YEL); can(b, 2.2, 2.75, .8, BLUE); bottle(b, 2.8, 2.75, .85, 0xb8bec4, RED); bottle(b, 3.15, 2.75, .85, DK, YEL); b.cyl(.28, .28, .6, DK, 3.8, 3.05, .7, 18);
      bottle(b, .95, 1.55, .85, 0x4a5057, RED); bottle(b, 1.3, 1.55, .85, DK, YEL); bottle(b, 1.65, 1.55, .85, BLUE, 0xffffff); can(b, 2.3, 1.55, .75, 0x2563b8); bottle(b, 2.85, 1.55, .85, 0xb8bec4, BLUE); b.box(.7, .5, .6, 0x9b7b4d, 3.6, 1.8, .65);
      b.box(.8, .6, .7, 0xb08a55, 1.1, .66, .65).box(.7, .5, .7, 0x8a5a2b, 2.1, .6, .65); [0, 1, 2].forEach(function(i){ tireAt(b, 3.4, .5 + i * .28, .68, .38, true); });
      b.cyl(.3, .3, .55, 0x4a5057, 1.4, 4.24, .7, 18).cyl(.3, .3, .55, DK, 2.2, 4.24, .7, 18);
      [0, 1, 2, 3].forEach(function(i){ tireAt(b, -2.6, .2 + i * .33, .9, .48, true); }); b.cyl(.35, .35, .9, 0xc4201f, -4.1, .45, .7, 20).cyl(.36, .36, .05, DK, -4.1, .3, .7, 20).cyl(.36, .36, .05, DK, -4.1, .65, .7, 20);
      post(b, -.6, 1.3); g.box(.05, 3.2, .05, COOL, -1.6, 3, .06).box(.05, 3.2, .05, COOL, 5.0, 3, .06);
    });

    // front wall: big roller door (you see it when you turn the camera around)
    side(15, 0, ZF, Math.PI, function(p){ return ZF - p.z; }, function(x, w, h){
      concrete(x, w, h);
      pool(x, 750, 120, 460, 260, 'rgba(255,180,100,.30)'); pool(x, 180, 200, 260, 260, 'rgba(40,120,255,.35)'); pool(x, 1320, 200, 260, 260, 'rgba(40,120,255,.35)');
    }, function(b, g){
      b.add(roundBox(7.3, 5.1, .1, .04), 0x101317, 0, 2.55, .03); [-3.55, 3.55].forEach(function(x){ b.add(roundBox(.32, 5.2, .3, .13), 0x2b3036, x, 2.6, .14); }); b.add(roundBox(7.5, .5, .46, .21), 0x2b3036, 0, 5.05, .22);
      for (var q = 0; q < 17; q++) b.add(roundBox(6.84, .255, .17, .08), 0x89929a, 0, .55 + q * .262, .11);
      for (q = 0; q < 22; q++) b.add(roundBox(.33, .27, .2, .08), q % 2 ? 0x17191c : YEL, -3.2 + q * .305, .27, .13);
      [-5.55, 5.55].forEach(function(x){ b.add(roundBox(3.7, .26, .14, .065), 0x1a4c95, x, 1.05, .05); });
      b.box(1.4, .1, .24, DK, 0, 5.4, .5); g.box(1.3, .04, .18, WARM, 0, 5.34, .5).box(.05, 3.2, .05, COOL, 4.3, 3, .06).box(.05, 3.2, .05, COOL, -4.3, 3, .06);
      cabinet(b, 5.6, 1.6, 1.15, .75, RED, 5); [0, 1, 2].forEach(function(i){ tireAt(b, -5.6, .2 + i * .33, .8, .48, true); });
    });

    /* ---- ceiling, roof beams and lamps ---- */
    var ceil = new THREE.Mesh(new THREE.PlaneGeometry(15, 12), new THREE.MeshBasicMaterial({ map: canvas(512, 410, function(x, w, h){
      x.fillStyle = '#0d1013'; x.fillRect(0, 0, w, h); for (var i = 0; i < w; i += 14){ x.fillStyle = i % 28 ? '#13171b' : '#0a0c0f'; x.fillRect(i, 0, 12, h); }
      pool(x, 130, 120, 130, 90, 'rgba(50,120,220,.35)'); pool(x, 380, 260, 130, 90, 'rgba(50,120,220,.3)');
    }) }));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, .5); S.add(ceil);
    var tb = new Batch(), tg = new Batch(), BEAM = 0x2a2f36;
    [-4.3, -1.7, .9, 3.5].forEach(function(z){ tb.cyl(.08, .08, 15, BEAM, 0, 5.85, z, 10, 0, 0, Math.PI / 2).cyl(.075, .075, 15, BEAM, 0, 5.3, z, 10, 0, 0, Math.PI / 2); for (var i = 0; i < 14; i++) tb.cyl(.036, .036, .78, BEAM, -6.9 + i * 1.06, 5.57, z, 7, 0, 0, i % 2 ? .75 : -.75); });
    [[-3.4, -3], [2.2, -3], [-3.4, 2.2], [4.4, 1.6]].forEach(function(p){ tb.add(roundBox(.28, .12, 2.8, .055), DK, p[0], 5.18, p[1]); tg.cyl(.06, .06, 2.6, 0xd2edff, p[0], 5.10, p[1], 12, Math.PI / 2); });
    var lamps = [[-.6, 4.5, .6], [3.5, 4.4, -1.4]];
    lamps.forEach(function(p){ tb.cyl(.02, .02, 1.5, DK, p[0], p[1] + .9, p[2], 5).cyl(.12, .14, .22, 0x30353b, p[0], p[1] + .3, p[2], 14); tb.add(new THREE.SphereGeometry(.56, 30, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0x59626c, p[0], p[1] - .25, p[2]); tb.add(new THREE.TorusGeometry(.545, .035, 10, 30), 0x59626c, p[0], p[1] - .25, p[2], Math.PI / 2); tg.cyl(.5, .5, .02, 0xffe3b0, p[0], p[1] - .25, p[2], 22); });
    var top = new THREE.Group(); top.add(tb.mesh(litMat), tg.mesh(glowMat)); S.add(top);

    /* ---- soft glow around lamps ---- */
    var glowTex = canvas(64, 64, function(x){ var g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
    function halo(parent, c, op, s, x, y, z){ var m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: c, opacity: op, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.scale.set(s, s, 1); m.position.set(x, y, z); m.renderOrder = 5; parent.add(m); return m; }
    lamps.forEach(function(p){ halo(top, 0xffc47a, .55, 2.2, p[0], p[1] - .3, p[2]); });
    /* ---- light you can see in the air: cones under the lamps, daylight from the windows, floating dust ---- */
    var air = [];
    lamps.forEach(function(p){ var c = hhCone(.42, 1.75, 4.1, 0xffcf96, .62, 1.35), m = new THREE.Mesh(c.geo, c.mat); c.mat.uniforms.nr.value = 1.5; m.position.set(p[0], p[1] - .3, p[2]); m.renderOrder = 6; m.layers.set(2); top.add(m); air.push(m); });
    [-3.7, 0, 3.7].forEach(function(q){ var c = hhCone(.62, 1.15, 5.6, 0xbfe4ff, .34, 1.1), m = new THREE.Mesh(c.geo, c.mat); c.mat.uniforms.nr.value = 1.2; m.scale.x = 1.5; m.position.set(7.3, 4.85, .5 + q); m.rotation.set(0, 0, -.86); m.renderOrder = 6; m.layers.set(2); sides[2].props.add(m); air.push(m); });
    var DN = 90, dp = new Float32Array(DN * 3), ds = []; for (var di = 0; di < DN; di++){ var lp = lamps[di % 2]; dp[di * 3] = lp[0] + (rnd() - .5) * 2.6; dp[di * 3 + 1] = .4 + rnd() * 3.6; dp[di * 3 + 2] = lp[2] + (rnd() - .5) * 2.6; ds.push(rnd() * 6.3); }
    var dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); var dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: glowTex, color: 0xffe2b8, size: .035, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); dust.renderOrder = 6; dust.layers.set(2); top.add(dust); air.push(dust);
    garageAnim.push(function(t){ for (var i = 0; i < DN; i++){ dp[i * 3 + 1] += Math.sin(t * .3 + ds[i]) * .0016; dp[i * 3] += Math.cos(t * .23 + ds[i] * 2) * .0012; } dg.attributes.position.needsUpdate = true; });
    [-5.2, -2.3, .5].forEach(function(x){ halo(sides[0].props, 0xffb867, .4, 1.5, x, 1.98, .3); });

    /* ---- shiny floor: the room is drawn upside down first, then this see-through floor on top ---- */
    disc.geometry.dispose(); disc.geometry = new THREE.PlaneGeometry(15, 12); disc.position.set(0, 0, .5); disc.renderOrder = -3;
    disc.material = new THREE.MeshBasicMaterial({ transparent: true, opacity: .74, map: canvas(1200, 960, function(x, w, h){ // 80 px = 1 unit, top = back wall
      x.fillStyle = '#45464a'; x.fillRect(0, 0, w, h);
      for (var i = 0; i < 320; i++) pool(x, rnd() * w, rnd() * h, 15 + rnd() * 80, 10 + rnd() * 40, rnd() < .5 ? 'rgba(15,15,18,.15)' : 'rgba(150,150,155,.09)', 'source-over');
      pool(x, 300, 120, 330, 220, 'rgba(50,110,220,.30)'); pool(x, 980, 470, 330, 330, 'rgba(255,160,70,.28)'); pool(x, 560, 760, 420, 230, 'rgba(255,190,120,.20)'); pool(x, 120, 700, 260, 260, 'rgba(50,110,220,.22)');
      x.fillStyle = '#d9a21a'; x.fillRect(1030, 90, 4, 780); x.fillRect(90, 100, 944, 4);
      x.fillStyle = 'rgba(0,0,0,.55)'; x.filter = 'blur(10px)'; x.fillRect(80, 0, 660, 78); x.fillRect(960, 0, 200, 105); x.fillRect(1115, 60, 85, 570); x.fillRect(0, 90, 95, 330); x.fillRect(20, 610, 110, 220); x.filter = 'none';
    }) });
    var pad = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 6), new THREE.MeshBasicMaterial({ transparent: true, opacity: .93, map: canvas(552, 720, function(x, w, h){
      x.fillStyle = '#1b1d20'; x.fillRect(0, 0, w, h);
      for (var i = 0, a = 0; a < w; a += 12, i++) for (var k = 0, y = 0; y < h; y += 12, k++){ x.save(); x.translate(a + 6, y + 6); x.rotate((i + k) % 2 ? .78 : -.78); x.fillStyle = '#34383d'; x.fillRect(-5, -1.5, 10, 3); x.restore(); }
      pool(x, w / 2, h * .8, 330, 230, 'rgba(255,200,140,.16)'); x.globalCompositeOperation = 'destination-in'; pill(x, 6, 6, w - 12, h - 12, 74); x.fillStyle = '#000'; x.fill();
    }) }));
    pad.rotation.x = -Math.PI / 2; pad.position.set(0, .012, 0); pad.renderOrder = -2; S.add(pad);
    var edge = new THREE.Curve();
    edge.getPoint = function(t){ var A = 2.17, B = 2.87, R = .55, sx = 2 * (A - R), sz = 2 * (B - R), q = Math.PI * R / 2, d = (t % 1) * (2 * sx + 2 * sz + 4 * q), parts = [[sx, 1, 0, -A + R, -B], [sz, 0, 1, A, -B + R], [sx, -1, 0, A - R, B], [sz, 0, -1, -A, B - R]], c = [[A - R, -B + R], [A - R, B - R], [-A + R, B - R], [-A + R, -B + R]];
      for (var i = 0; i < 4; i++){ var p = parts[i]; if (d <= p[0]) return new THREE.Vector3(p[3] + p[1] * d, 0, p[4] + p[2] * d); d -= p[0]; if (d <= q){ var a = -Math.PI / 2 + i * Math.PI / 2 + d / R; return new THREE.Vector3(c[i][0] + Math.cos(a) * R, 0, c[i][1] + Math.sin(a) * R); } d -= q; } return new THREE.Vector3(-A + R, 0, -B); };
    var ring = new THREE.Mesh(new THREE.TubeGeometry(edge, 120, .14, 10, true), shinyMat({ color: 0xf0ab18 })); ring.scale.y = .42; ring.position.y = .02; S.add(ring);

    return {
      // turn the car so its lights face you, and switch the headlights on
      dress: function(car){
        car.rotation.z = Math.PI;
        [-.4, .4].forEach(function(x){ halo(car, 0xdcecff, .75, .75, x, 1.27, (car.userData.dims && car.userData.dims.front ? car.userData.dims.front.z : .5) + .07); });
      },
      draw: function(){
        var now = performance.now(), ms = now - (room.last || now); room.last = now;
        if (ms > 0 && ms < 400 && !room.low && window.hhGraphics && hhGraphics.auto()){ room.avg = (room.avg || 16) * .97 + ms * .03; if (room.avg > 38){ room.low = true; gar.renderer.setPixelRatio(1); gar.fit.w = 0; gar.fit(); } }
        // graphics setting: high = everything, medium = softer picture, low = no floor mirror, glow or light beams
        var gq = window.hhGraphics ? hhGraphics.get() : 'high'; if (room.low) gq = 'low';
        if (gq !== room.gq){ if (room.gq || gq !== 'high'){ gar.renderer.setPixelRatio(Math.min(devicePixelRatio, { high: 1.5, medium: 1.2, low: 1 }[gq])); gar.fit.w = 0; gar.fit(); } room.gq = gq; if (room.op === undefined) room.op = disc.material.opacity; disc.material.opacity = gq === 'low' ? 1 : room.op; air.forEach(function(m){ m.visible = gq !== 'low'; }); }
        var dv = garCar.userData.drv; if (dv){ var tt = now / 1000, hv = room.hv || (room.hv = new THREE.Vector3()); garCar.updateMatrixWorld(true); hv.copy(gar.camera.position); garCar.worldToLocal(hv); hv.sub(dv.head.position);      // the driver looks at you when you are in front of him
          var ya = Math.atan2(-hv.x, hv.y), see = Math.abs(ya) < 1.9 ? Math.max(-1.05, Math.min(1.05, ya)) : Math.sin(tt * .35) * .35, pi = Math.abs(ya) < 1.9 ? Math.max(-.2, Math.min(.35, Math.atan2(hv.z, Math.hypot(hv.x, hv.y)))) : 0;
          room.dy = (room.dy || 0) + (see - (room.dy || 0)) * .06; room.dp = (room.dp || 0) + (pi - (room.dp || 0)) * .06; var wv = Math.max(0, Math.sin(tt * .55)); dv.set(Math.sin(tt * 1.3) * .55 * wv * wv, room.dy, room.dp + Math.sin(tt * 1.7) * .015); }
        var p = gar.camera.position, R = gar.renderer;
        sides.forEach(function(s){ var d = s.inside(p); s.wall.visible = d > .05; s.props.visible = d > 1.9; });
        top.visible = p.y < 4.2; ceil.visible = p.y < H;
        function paintRoom(){
          R.autoClear = false; R.clear(); var L = gar.camera.layers;
          if (gq !== 'low'){ disc.visible = pad.visible = false; L.set(0); S.scale.y = -1; R.render(S, gar.camera); }      // reflection
          disc.visible = pad.visible = true; L.enable(2); S.scale.y = 1; R.clearDepth(); R.render(S, gar.camera);
        }
        if (FX && FX.on && gq !== 'low') FX.draw(paintRoom); else paintRoom();
      }
    };
  })();
  room.dress(garCar);
  garRig.scale.set(1.45, 1.45, 1.45);   // real car size next to the mechanic

