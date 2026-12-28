  /* ---------- MECHANIC: smooth body with a face, bending elbows and knees, work clothes with the game's name ---------- */
  (function(){
    var NAVY = 0x23478f, NAVY2 = 0x172f60, ORANGE = 0xff8a1e, BAND = 0xdfe4e8, SKIN = 0xdba47c, SKIN2 = 0xc98f68, HAIR = 0x3b2417, GLOVE = 0x2b2f35, BOOT = 0x4a2f1c, SOLE = 0x15171a, STEEL = 0xcfd5da;
    var cloth = shinyMat({ vertexColors: true, reflectivity: .035 }); cloth.shininess = 34; cloth.specular.setHex(0x555555);
    function B(){ return new room.Batch(); }
    function put(b, parent, x, y, z){ var m = b.mesh(cloth); m.position.set(x || 0, y || 0, z || 0); parent.add(m); return m; }
    function joint(parent, x, y, z){ var g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; }
    function egg(rx, ry, rz){ var m = Math.max(rx, ry, rz), g = m < .03 ? new THREE.SphereGeometry(1, 9, 6) : m < .09 ? new THREE.SphereGeometry(1, 14, 10) : new THREE.SphereGeometry(1, 22, 14); g.scale(rx, ry, rz); return g; }
    function limb(r1, r2, len){                                 // soft tapered tube hanging down from its joint, round at both ends
      var p = [], i, a, N = r1 < .03 ? 2 : 4; for (i = 0; i <= N; i++){ a = i / N * Math.PI / 2; p.push(new THREE.Vector2(Math.max(.0005, Math.sin(a) * r2), -len - Math.cos(a) * r2)); }
      for (i = 0; i <= N; i++){ a = i / N * Math.PI / 2; p.push(new THREE.Vector2(Math.max(.0005, Math.cos(a) * r1), Math.sin(a) * r1)); } return new THREE.LatheGeometry(p, r1 < .03 ? 7 : 18);
    }
    function ring(r, t, flat, squash){ var g = new THREE.TorusGeometry(r, t, 8, r > .2 ? 32 : 20); g.rotateX(Math.PI / 2); g.scale(1, flat || 1, squash || 1); return g; }
    function band(r1, r2, h, squash){ var g = new THREE.LatheGeometry([new THREE.Vector2(r2 - .006, -h / 2 - .004), new THREE.Vector2(r2, -h / 2), new THREE.Vector2(r1, h / 2), new THREE.Vector2(r1 - .006, h / 2 + .004)], 36); g.scale(1, 1, squash || 1); return g; }

    var man = new THREE.Group(); gar.scene.add(man);
    var body = new THREE.Group(); man.add(body);
    var HIP = .98, TH = .44, SH = .42, FT = .12, DEEP = .70;
    /* legs */
    function leg(s){
      var hip = joint(body, s * .135, HIP, 0), knee = joint(hip, 0, -TH, 0), foot = joint(knee, 0, -SH, 0);
      put(B().add(limb(.135, .102, TH), NAVY, 0, 0, 0).add(roundBox(.045, .19, .16, .02), NAVY2, s * .118, -.23, 0, 0, 0, -s * .06), hip);
      put(B().add(limb(.104, .092, SH - .05), NAVY, 0, 0, 0).add(egg(.075, .095, .035), NAVY2, 0, -.01, .082).add(band(.0985, .0975, .05), BAND, 0, -.24, 0).add(ring(.088, .022, .9), NAVY2, 0, -.385, 0), knee);
      put(B().cyl(.085, .092, .16, BOOT, 0, .02, 0, 20).add(egg(.098, .075, .165), BOOT, 0, -.055, .065).add(egg(.092, .062, .085), 0x5b3b24, 0, -.055, .145).add(roundBox(.205, .045, .37, .022), SOLE, 0, -.098, .06).add(roundBox(.10, .014, .02, .006), 0xe8c27a, 0, .012, .085).add(roundBox(.10, .014, .02, .006), 0xe8c27a, 0, -.012, .115, .5), foot);
      return { hip: hip, knee: knee, foot: foot };
    }
    var L = leg(-1), R = leg(1);
    put(B().add(egg(.262, .17, .195), NAVY, 0, HIP + .02, 0), body);

    /* upper body: leans from the hips */
    var up = joint(body, 0, HIP, 0);
    var prof = [[.0005, -.06], [.17, -.055], [.247, -.01], [.262, .05], [.256, .14], [.272, .26], [.306, .40], [.326, .51], [.322, .59], [.285, .665], [.205, .715], [.125, .742], [.0005, .75]];
    var pc = new THREE.CatmullRomCurve3(prof.map(function(q){ return new THREE.Vector3(q[0], q[1], 0); })), pts = pc.getPoints(26).map(function(v){ return new THREE.Vector2(Math.max(.0005, v.x), v.y); });
    function rad(y){ for (var i = 1; i < pts.length; i++) if (pts[i].y >= y){ var a = pts[i - 1], b = pts[i]; return a.x + (b.x - a.x) * (y - a.y) / (b.y - a.y || 1); } return .1; }
    var torso = new THREE.LatheGeometry(pts, 32); torso.scale(1, 1, DEEP);
    var u = B().add(torso, NAVY, 0, 0, 0), zip = [], y;
    function front(x, yy, off){ var r = rad(yy); return DEEP * Math.sqrt(Math.max(0, r * r - x * x)) + (off || 0); }
    for (y = .07; y <= .69; y += .04) zip.push(new THREE.Vector3(0, y, front(0, y, .003)));
    u.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(zip), 30, .009, 6), STEEL, 0, 0, 0).add(roundBox(.022, .05, .012, .005), STEEL, 0, .60, front(0, .6, .014));
    u.add(band(rad(.335) + .006, rad(.275) + .006, .06, DEEP), BAND, 0, .305, 0).add(band(rad(.268) + .005, rad(.248) + .005, .02, DEEP), ORANGE, 0, .258, 0);
    [-1, 1].forEach(function(s){                                                                      // chest pockets, shoulder patches
      u.add(roundBox(.135, .13, .03, .014), NAVY2, s * .155, .46, front(.155, .46, 0), -.1, s * .42, 0).add(roundBox(.145, .035, .036, .015), NAVY, s * .155, .515, front(.155, .515, .003), -.1, s * .42, 0);
      u.add(egg(.125, .055, .115), ORANGE, s * .235, .668, 0, 0, 0, -s * .42);
      u.add(egg(.10, .045, .05), NAVY2, s * .062, .738, .07, .5, 0, s * .55);
    });
    u.add(roundBox(.085, .035, .012, .005), 0xffffff, -.155, .447, front(.155, .447, .018), -.1, -.42, 0);      // name tag
    u.add(ring(.125, .035, 1, .86), NAVY2, 0, .735, -.005).cyl(.085, .10, .17, SKIN2, 0, .80, 0, 22);           // collar + neck
    u.add(ring(.258, .030, 1.15, .76), 0x5a3a1e, 0, .035, 0).add(roundBox(.085, .07, .03, .012), 0xe2b04a, 0, .035, .216);  // belt + buckle
    u.add(roundBox(.075, .17, .15, .03), 0x6b4524, .285, -.05, .02).add(roundBox(.082, .06, .158, .025), 0x5a3a1e, .287, .02, .02).cyl(.014, .014, .15, STEEL, .285, .08, .05, 10).add(roundBox(.036, .10, .036, .016), 0xe0392b, .285, .10, -.02);  // tool pouch
    put(u, up);
    var tx = document.createElement('canvas'); tx.width = 512; tx.height = 200; (function(x){ x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'italic 900 88px Arial Black, Arial, sans-serif'; x.fillStyle = '#ffffff'; x.fillText('HIGHWAY', 256, 58, 470); x.fillStyle = '#ff9a2a'; x.fillText('HUSTLE', 256, 144, 470); })(tx.getContext('2d'));
    var bg = new THREE.CylinderGeometry(rad(.585) + .006, rad(.425) + .010, .16, 26, 1, true, Math.PI - .66, 1.32); bg.scale(1, 1, DEEP);
    var bm = new THREE.Mesh(bg, new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(tx), transparent: true })); bm.position.set(0, .505, -.003); up.add(bm);

    /* head */
    var head = joint(up, 0, .855, .01), h = B();
    // one smooth face: a ball that gets a little narrower at the chin. onFace gives the depth of the skin at x,y
    var FX = .198, FY = .245, FZ = .208, FC = .150;
    function narrow(n){ return n < 0 ? 1 - .20 * n * n : 1; }
    function onFace(x, y){ var n = (y - FC) / FY, k = narrow(n), q = x / (FX * k); return FZ * Math.sqrt(Math.max(0, 1 - n * n - q * q)) + (n < 0 ? .030 * n * n : 0); }
    var skull = new THREE.SphereGeometry(1, 30, 24), sp = skull.attributes.position; for (var vi = 0; vi < sp.count; vi++){ var n0 = sp.getY(vi), k0 = narrow(n0); sp.setXYZ(vi, sp.getX(vi) * FX * k0, n0 * FY, sp.getZ(vi) * FZ + (n0 < 0 ? .030 * n0 * n0 : 0)); } skull.computeVertexNormals();
    h.add(skull, SKIN, 0, FC, 0).add(egg(.206, .170, .200), HAIR, 0, .215, -.026).add(egg(.196, .205, .165), HAIR, 0, .165, -.062);
    [-1, 1].forEach(function(s){ h.add(egg(.026, .052, .038), SKIN2, s * .200, .145, -.005, 0, s * .3, 0).add(egg(.016, .034, .024), 0xb97d58, s * .214, .145, .004, 0, s * .3, 0)
      .add(roundBox(.03, .085, .05, .014), HAIR, s * .188, .19, .05).add(roundBox(.080, .019, .022, .009), HAIR, s * .076, .226, onFace(.076, .226) + .003, -.2, s * .36, -s * .12); });
    h.add(egg(.025, .026, .028), SKIN, 0, .118, onFace(0, .118) + .010).add(egg(.013, .040, .016), SKIN, 0, .150, onFace(0, .150) + .001);   // nose
    var lip = [], lo = [], m; for (m = -8; m <= 8; m++){ var mx = m / 8 * .066, my = .036 + Math.pow(m / 8, 2) * .024; lip.push(new THREE.Vector3(mx, my, onFace(mx, my) + .001)); if (Math.abs(m) < 4) lo.push(new THREE.Vector3(mx * .9, .013 + Math.pow(m / 8, 2) * .02, onFace(mx * .9, .013) - .003)); }
    h.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lip), 28, .0062, 8), 0x7a2f28, 0, 0, 0).add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lo), 14, .007, 8), SKIN2, 0, 0, 0);   // friendly smile
    var cap = new THREE.SphereGeometry(1, 26, 9, 0, Math.PI * 2, 0, Math.PI / 2); cap.scale(.222, .175, .232); h.add(cap, NAVY, 0, .235, -.008, -.08);
    h.add(ring(.219, .015, 1.3, 1.045), NAVY2, 0, .238, -.008, -.08).add(egg(.150, .016, .135), ORANGE, 0, .246, .262, .16).add(egg(.022, .012, .022), ORANGE, 0, .412, -.02).add(egg(.058, .042, .014), 0xffffff, 0, .305, .198, -.42).add(egg(.044, .030, .014), ORANGE, 0, .306, .203, -.42);
    put(h, head);
    var e = B(); [-1, 1].forEach(function(s){ var ez = onFace(.074, .172); e.add(egg(.032, .034, .013), 0xffffff, s * .074, 0, ez - .003, 0, s * .36, 0).add(egg(.0175, .020, .007), 0x5a3a22, s * .072, -.001, ez + .0075, 0, s * .3, 0).add(egg(.0098, .0115, .005), 0x0c0d10, s * .0715, -.001, ez + .0118, 0, s * .28, 0).add(egg(.0042, .0048, .003), 0xffffff, s * .0715 + .006, .007, ez + .0152); });
    var eyes = put(e, head, 0, .172, 0);

    /* arms */
    function arm(s){
      var sh = joint(up, s * .335, .625, 0), el = joint(sh, 0, -.30, 0);
      put(B().add(limb(.103, .080, .30), NAVY, 0, 0, 0).add(band(.0945, .0915, .045), BAND, 0, -.15, 0), sh);
      var f = B().add(limb(.082, .060, .235), NAVY, 0, 0, 0).add(ring(.064, .018, 1.1), NAVY2, 0, -.215, 0).cyl(.052, .062, .07, ORANGE, 0, -.255, 0, 18).add(egg(.052, .068, .062), GLOVE, 0, -.325, .004);
      for (var i = 0; i < 4; i++){ var z = .042 - i * .028; f.add(limb(.0165, .015, .045), GLOVE, -s * .012, -.372, z, 0, 0, -s * .5).add(limb(.015, .013, .034), GLOVE, -s * .036, -.408, z, 0, 0, -s * 1.9); }
      f.add(limb(.018, .015, .05), GLOVE, -s * .03, -.315, .052, -.5, 0, -s * .7); put(f, el);
      return { sh: sh, el: el };
    }
    var AL = arm(-1), AR2 = arm(1);
    var hammer = new THREE.Group(); gar.scene.add(hammer); put(B().add(roundBox(.13, .07, .42, .012), 0x8a939b, 6.86, 1.455, -2.40).add(roundBox(.17, .02, .10, .006), 0x3a4047, 6.86, 1.43, -2.24), gar.scene);   // the steel bar he shapes on the bench
    put(B().add(roundCyl(.017, .021, .44, 14), 0x9a6231, 0, 0, .11, Math.PI / 2).add(roundCyl(.036, .036, .10, 18), 0x3a4047, 0, -.055, .315).add(roundCyl(.03, .02, .09, 16), 0x3a4047, 0, .045, .315), hammer);
    // wrench: its jaws sit at 0,0,0 and the handle runs along +z, so it can turn around a wheel nut. GRIP = where the hand holds it
    var GRIP = .30, spanner = new THREE.Group(); gar.scene.add(spanner); spanner.visible = false;
    put(B().add(roundBox(.040, .020, .34, .009), STEEL, 0, 0, .215).add(new THREE.TorusGeometry(.040, .017, 8, 20, 4.9), STEEL, 0, 0, 0, Math.PI / 2, 0, -.88).add(new THREE.TorusGeometry(.030, .013, 8, 20), STEEL, 0, 0, .405, Math.PI / 2), spanner);

    /* the wheel he works on: measured on the car that is really standing there */
    var spot = null, V = function(x, y, z){ return new THREE.Vector3(x, y, z); };
    function wheelSpot(){
      if (spot && spot.car === garCar) return spot;
      garRig.updateMatrixWorld(true); var best = null;
      garCar.userData.wheels.forEach(function(w){ var b = new THREE.Box3().setFromObject(w), c = b.getCenter(V()); if (c.x > 0 && (!best || c.z > best.c.z)) best = { b: b, c: c }; });
      var ray = new THREE.Raycaster(), c = best.c, R = (best.b.max.y - best.b.min.y) / 2;
      var solid = []; garCar.traverseVisible(function(o){ if (o.isMesh) solid.push(o); });
      function skin(y, z){ ray.set(V(6, y, z), V(-1, 0, 0)); var h = ray.intersectObjects(solid)[0]; return h && h.point.x > c.x - .1 ? h.point.x : best.b.max.x; }
      ray.set(V(best.b.max.x - .16, 4, c.z), V(0, -1, 0)); var th = ray.intersectObjects(solid)[0], top = th ? th.point.y : .8, tall = Math.max(0, Math.min(1, (top - .84) / .2));   // tall fenders: he sits back a little
      var ty = c.y + R * .30, tz = c.z + R * .80;
      return spot = { car: garCar, top: top, tall: tall, R: R, face: best.b.max.x, hub: V(skin(c.y, c.z), c.y, c.z), tire: V(skin(ty, tz) + .045, ty, tz) };
    }
    /* put a hand exactly on a point: bends shoulder and elbow the way a real arm does.  hold = direction of the thing in the fist */
    var DOWN = { palm: V(0, -1, 0) }, UPA = .30, FOA = .375, miss = [0, 0];
    function handTo(A, s, target, w, hold, n){
      up.updateMatrixWorld(true); var S = A.sh.position, T = up.worldToLocal(target.clone()), off = V(0, 0, 0), inv = up.getWorldQuaternion(new THREE.Quaternion()).invert(), qs, qe;
      for (var it = 0; it < 3; it++){
        var d = T.clone().sub(off).sub(S), len = Math.min(d.length(), (UPA + FOA) * .995); d.normalize();
        var pole = V(s * .8, -.6, -.25); pole.addScaledVector(d, -pole.dot(d)).normalize();
        var ca = (UPA * UPA + len * len - FOA * FOA) / (2 * UPA * len), a = Math.acos(Math.max(-1, Math.min(1, ca)));
        var u = d.clone().multiplyScalar(Math.cos(a)).addScaledVector(pole, Math.sin(a)), E = u.clone().multiplyScalar(UPA), f = d.clone().multiplyScalar(len).sub(E).normalize();
        var y = u.clone().negate(), z = f.clone().addScaledVector(u, -f.dot(u)).normalize(), x = V().crossVectors(y, z);
        qs = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
        qe = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.acos(Math.max(-1, Math.min(1, u.dot(f)))));
        if (hold && hold.palm){ var pl = hold.palm.clone().applyQuaternion(inv).applyQuaternion(qs.clone().multiply(qe).invert()); qe.multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.atan2(-pl.z, pl.x) + (s > 0 ? Math.PI : 0))); }      // palm faces the thing he touches
        else if (hold){ var hl = hold.clone().applyQuaternion(inv).applyQuaternion(qs.clone().multiply(qe).invert()); qe.multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.atan2(hl.x, hl.z))); }
        off = V(-s * .03, 0, 0).applyQuaternion(qs.clone().multiply(qe));
      }
      A.sh.quaternion.slerp(qs, w); A.el.quaternion.slerp(qe, w); A.sh.updateMatrixWorld(true);
      miss[n] = fist(A, s).distanceTo(target);
    }
    function fist(A, s){ return A.el.localToWorld(V(-s * .03, -FOA, 0)); }

    // route around the car:  [x, z, stop-action, seconds, face-x, face-z]
    var route = [
      [ 6.20, 1.4,'type',5.5, 9.0, 1.4],    // works on the laptop
      [ 6.17,-2.4,'hammer',5.2, 9.0,-2.4],  // works at the bench
      [ 3.1,-3.3],
      [-1.3,-4.3,'reach',4.0,-1.3,-9.0],    // looks for a tool
      [ 3.1,-3.3],
      [ 3.1, 1.1],
      [ 2.0, 1.1,'wrench',10.5, 0.0, 1.1]    // tightens the front wheel (the place is measured on the car)
    ];
    var idx = 0, state = 'walk', stateT = 0, phase = 0, yaw = Math.PI / 2, walkT = 0, P = {};
    man.position.set(route[0][0], 0, route[0][1]);
    function angleDiff(a, b){ var d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }
    var KEYS = ['lt','lk','rt','rk','ls','le','rs','re','lz','rz','lean','hx','hy','hz','rspl'];
    KEYS.forEach(function(k){ P[k] = 0; });

    garageAnim.push(function(t, dt){
      if (idx >= 5 || idx === 0){ var ws = wheelSpot(), stop = route[6]; stop[0] = ws.face + .595 + .07 * ws.tall; stop[1] = stop[5] = ws.hub.z + .04; route[5][1] = stop[1]; }
      var wp = route[idx], walking = false, act = null, targetYaw = yaw;
      if (state === 'walk'){
        var dx = wp[0] - man.position.x, dz = wp[1] - man.position.z, dist = Math.sqrt(dx * dx + dz * dz);
        if (dist < .06){ if (wp[2]){ state = 'act'; stateT = 0; } else idx = (idx + 1) % route.length; }
        else { targetYaw = Math.atan2(dx, dz); walkT += dt; var step = Math.min(dist, 1.15 * dt * Math.max(dist < .3 ? .25 : 0, Math.cos(angleDiff(yaw, targetYaw))));      // turns first, then walks
          man.position.x += dx / dist * step; man.position.z += dz / dist * step; walking = true; phase += dt * 6.2; }
      } else {
        man.position.x += (wp[0] - man.position.x) * Math.min(1, dt * 5); man.position.z += (wp[1] - man.position.z) * Math.min(1, dt * 5);      // stays right if you change the car while he works
        stateT += dt; walkT = 0; act = wp[2]; targetYaw = Math.atan2(wp[4] - man.position.x, wp[5] - man.position.z);
        if (stateT > wp[3]){ state = 'walk'; idx = (idx + 1) % route.length; }
      }
      man.visible = man.position.distanceTo(gar.camera.position) > 3.8;   // never block the view
      yaw += Math.max(-3.6 * dt, Math.min(3.6 * dt, angleDiff(yaw, targetYaw) * Math.min(dt * 7, 1))); man.rotation.y = yaw;

      // target pose (rotation: minus = forward)
      var s = Math.sin(phase), c = Math.cos(phase), G = { lt: 0, lk: .04, rt: 0, rk: .04, ls: .03, le: -.22, rs: .03, re: -.22, lz: -.07, rz: .07, lean: Math.sin(t * 1.7) * .012, hx: 0, hy: Math.sin(t * .7) * .25, hz: 0, rspl: 0 }, sharp = 9;
      if (walking){ G.lt = -s * .5; G.rt = s * .5; G.lk = .1 + Math.max(0, c) * .85; G.rk = .1 + Math.max(0, -c) * .85; G.ls = s * .45; G.rs = -s * .45; G.le = -.45; G.re = -.5; G.lean = .05; G.hy = 0; sharp = Math.min(22, 5 + walkT * 20); }
      else if (act === 'type'){ G.ls = G.rs = -.55; G.le = G.re = -1.12; G.hx = .20 + Math.sin(t * 1.3) * .04; G.hy = Math.sin(t * .9) * .14; G.lean = .06; }
      else if (act === 'hammer'){ G.rs = G.ls = -.75; G.re = G.le = -.9; G.hx = .30; G.lean = .10; }
      else if (act === 'wrench'){ G.lt = -.6; G.lk = 2.35; G.rt = -1.7; G.rk = 2.1; G.lean = .44 - .17 * wheelSpot().tall; G.ls = -.9; G.le = -.7; G.rs = -.9; G.re = -.7; G.rspl = .42; sharp = 7; }   // down on one knee; the arms are placed below
      else if (act === 'reach'){ G.rs = G.ls = -.8; G.re = G.le = -.8; G.lean = .10; G.hx = .22; G.hy = .15 + Math.sin(t * 1.4) * .25; }
      if (act) sharp = Math.min(sharp, 3 + stateT * 14);
      var q = Math.min(1, dt * sharp); KEYS.forEach(function(n){ P[n] += (G[n] - P[n]) * q; });   // move softly between poses
      L.hip.rotation.x = P.lt; L.knee.rotation.x = P.lk; R.hip.rotation.x = P.rt; R.knee.rotation.x = P.rk;
      L.foot.rotation.x = -(P.lt + P.lk) * (walking ? .75 : 1); R.foot.rotation.x = -(P.rt + P.rk) * (walking ? .75 : 1);
      R.hip.rotation.z = P.rspl; var kneel = P.rspl / .42; L.foot.rotation.x += kneel * 1.05;      // front knee points past the tire, back foot stands on its toes
      AL.sh.rotation.x = P.ls; AL.el.rotation.x = P.le; AL.sh.rotation.z = P.lz; AR2.sh.rotation.x = P.rs; AR2.el.rotation.x = P.re; AR2.sh.rotation.z = P.rz; AL.sh.rotation.y = AR2.sh.rotation.y = AL.el.rotation.y = AR2.el.rotation.y = AL.el.rotation.z = AR2.el.rotation.z = 0;
      up.rotation.x = P.lean; up.rotation.y = walking ? s * .07 : 0; head.rotation.set(P.hx - P.lean * .5, P.hy, P.hz);
      function reach(a, b){ return TH * Math.cos(a) + SH * Math.cos(a + b) + FT; }
      body.position.y = Math.max(reach(P.lt, P.lk), reach(P.rt, P.rk), (TH * Math.cos(P.lt) + .10) * Math.min(1, kneel)) - HIP;                       // feet always stay on the floor
      /* wheel job: wrench on the nut, other hand on the tire */
      var job = act === 'wrench', w = 0, ez = function(v){ v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }; spanner.visible = man.visible && (idx === 6 || (idx === 5 && state === 'walk') || (idx === 0 && state === 'walk'));
      if (spanner.visible){
        man.updateMatrixWorld(true); var hq = AL.el.getWorldQuaternion(new THREE.Quaternion()), sp = wheelSpot();
        if (job){
          w = Math.min(ez((stateT - .55) / .6), ez((wp[3] - .15 - stateT) / .5));
          // one turn: push the handle down, lift the wrench off the nut, swing it back up, put it on again
          var k2 = (Math.max(0, stateT - 1.15) % 1.7) / 1.7, push = ez(k2 / .52), back = ez((k2 - .62) / .26), lift = ez((k2 - .54) / .08) * (1 - ez((k2 - .90) / .09)), an = 1.05 - .75 * (push - back);
          var dir = V(0, Math.sin(an), -Math.cos(an)), nut = sp.hub.clone(); nut.x += .012 + lift * .05;
          var xx = V(0, 0, 0), yy = V(1, 0, 0); xx.crossVectors(yy, dir);
          var tq = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx, yy, dir));
          up.rotation.x += (push - back) * .035 * w;                                                       // his back helps to push
          handTo(AL, -1, nut.clone().addScaledVector(dir, GRIP), w, dir, 0); handTo(AR2, 1, sp.tire, w, { palm: V(-1, 0, 0) }, 1);
          hq = AL.el.getWorldQuaternion(new THREE.Quaternion()).slerp(tq, w);
          up.updateMatrixWorld(true); var lk = up.worldToLocal(sp.hub.clone()).sub(head.position); lk.y -= .16;
          head.rotation.y += (Math.atan2(lk.x, lk.z) - head.rotation.y) * w; head.rotation.x += (Math.min(.42, Math.atan2(-lk.y, Math.hypot(lk.x, lk.z))) - head.rotation.x) * w;
        }
        spanner.quaternion.copy(hq); spanner.position.copy(fist(AL, -1)).sub(V(0, 0, GRIP).applyQuaternion(hq));
        if (job) man.userData.nutGap = spanner.position.distanceTo(nut);
      }
      /* his other jobs: hands really on the laptop, the bench and the tool box */
      hammer.visible = man.visible && act === 'hammer';
      if (act && !job && man.visible){
        w = Math.min(ez((stateT - .25) / .45), ez((wp[3] - .05 - stateT) / .4)); man.updateMatrixWorld(true);
        if (act === 'type'){ var pa = Math.max(0, Math.sin(t * 15)), pb = Math.max(0, Math.sin(t * 13 + 2)); handTo(AL, -1, V(6.79, 1.512 + pa * .022, 1.51 + Math.sin(t * 2.1) * .03), w, DOWN, 0); handTo(AR2, 1, V(6.79, 1.512 + pb * .022, 1.27 + Math.sin(t * 1.7) * .03), w, DOWN, 1); }
        else if (act === 'reach'){ handTo(AR2, 1, V(-1.58, 1.512, -4.73), w, DOWN, 1); handTo(AL, -1, V(-1.0 + Math.sin(t * 2.2) * .10, 1.69, -4.835), w, { palm: V(0, -.5, -1) }, 0); }
        else {
          var hp = (Math.max(0, stateT - .7) % .85) / .85, rise = hp < .62 ? ez(hp / .62) : 1 - Math.pow((hp - .62) / .16, 2); if (hp > .78 || stateT < .7) rise = 0;      // lift slowly, strike fast, rest a moment
          var ha = rise * 1.05, hd = V(Math.cos(ha), Math.sin(ha), 0), hy = V(-Math.sin(ha), Math.cos(ha), 0), hit = V(6.86, 1.490, -2.46), grip = hit.clone().sub(V(1, 0, 0).multiplyScalar(.315)).addScaledVector(V(0, 1, 0), .105 + rise * .10); grip.x -= rise * .05;
          handTo(AR2, 1, grip, w, hd, 1); handTo(AL, -1, V(6.80, 1.530, -2.22), w, DOWN, 0);
          hammer.quaternion.copy(AR2.el.getWorldQuaternion(new THREE.Quaternion())).slerp(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V().crossVectors(hy, hd), hy, hd)), w); hammer.position.copy(fist(AR2, 1));
        }
      }
      man.userData.job = { act: act, idx: idx, t: stateT, w: w, wrench: miss[0], tire: miss[1], spot: spot }; window.hhMan = man; man.userData.head = head; man.userData.hand = function(){ man.updateMatrixWorld(true); return fist(AL, -1); }; man.userData.go = function(n){ idx = n; state = 'walk'; man.position.set(route[n][0], 0, route[n][1]); };
      var bl = t % 3.7; eyes.scale.y = bl < .13 ? .12 : 1;                                            // blink
    });
  })();

