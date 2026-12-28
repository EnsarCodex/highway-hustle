def cut(s):
    a=s.index("  // ---------- Full 3D garage room"); b=s.index("  /* ---------- Animated 3D mechanic")
    s=s[:a]+open('room.js',encoding='utf-8').read()+s[b:]
    def r(x,y):
        nonlocal s
        assert s.count(x)==1,(x,s.count(x)); s=s.replace(x,y)
    # mechanic: blue work clothes and cap, new walking route
    r("box(0.7,0.34,0.4,0xe8e1d0,0,1.62,0.01,body);                       // shirt","box(0.8,0.3,0.48,0x234a94,0,1.63,0,body);                       // shoulders")
    r("0x2f5fb8,0,1.36,0,body);","0x234a94,0,1.36,0,body);"); r("0x2f5fb8,0,-0.475,0,p);","0x234a94,0,-0.475,0,p);")
    r("    box(0.5,0.06,0.04,0xe0392b,0,1.95,0.24,body);                       // red neckerchief\n","")
    r("box(0.54,0.16,0.54,0xd12020,0,0.2,0,headG); box(0.46,0.06,0.3,0xd12020,0,0.16,0.36,headG);","box(0.54,0.16,0.54,0x1b3b7a,0,0.2,0,headG); box(0.46,0.06,0.3,0x1b3b7a,0,0.16,0.36,headG);")
    r("    box(0.3,0.07,0.04,0x6b3b1a,0,-0.1,0.27,headG);                      // moustache\n","")
    r("box(0.22,0.78,0.24,0xe8e1d0,0,-0.39,0,p);","box(0.22,0.78,0.24,0x234a94,0,-0.39,0,p);")
    a=s.index("    var route = ["); b=s.index("    ];",a)+7
    s=s[:a]+"""    var route = [
      [ 5.8, 1.4,'inspect',5.0, 9.0, 1.4],  // reads the laptop
      [ 5.8,-2.4,'hammer',4.2, 9.0,-2.4],   // works at the bench
      [ 3.1,-3.3],
      [-1.5,-3.6,'reach',3.0,-1.5,-9.0],    // looks for a tool
      [ 3.1,-3.3],
      [ 3.1, 1.1],
      [ 2.1, 1.1,'wrench',3.8, 0.0, 1.1]    // checks a wheel
    ];
"""+s[b:]
    r("rotY = 0.35, rotX = 0.28, tRotY = 0.35, tRotX = 0.28;","rotY = -0.5, rotX = 0.13, tRotY = -0.5, tRotX = 0.13;")
    r("garCar=buildUICar(0xff3b3b); garRig.add(garCar);","garCar=buildUICar(0xff3b3b); room.dress(garCar); garRig.add(garCar);")
    r("    gar.fit();\n    gar.renderer.render(gar.scene, gar.camera);","    gar.fit();\n    room.draw();")
    r("      var w = wrap.clientWidth || 200, h = wrap.clientHeight || 160;\n","      var w = wrap.clientWidth || 200, h = wrap.clientHeight || 160;\n      if (w === fit.w && h === fit.h) return; fit.w = w; fit.h = h;   // only resize when the size really changed\n")
    r("      Math.sin(rotY) * Math.cos(rotX) * 9,\n","      Math.max(-7.3, Math.min(7.3, Math.sin(rotY) * Math.cos(rotX) * 7.7)),   // stay inside the side walls\n")
    r("      Math.cos(rotY) * Math.cos(rotX) * 9\n","      Math.max(-5.3, Math.cos(rotY) * Math.cos(rotX) * 7.7)\n")
    r("      yaw += angleDiff(yaw, targetYaw)","      man.visible = man.position.distanceTo(gar.camera.position) > 3.8;   // never block the view\n      yaw += angleDiff(yaw, targetYaw)")
    r("transform:translateX(-50%);z-index:130;width:min(440px,94vw)","transform:translateX(-50%);z-index:200;width:min(440px,94vw)")
    r("return mm[c] || (mm[c] = new THREE.MeshLambertMaterial({ color: c }));","return mm[c] || (mm[c] = shinyMat({ color: c, reflectivity: .05 }));")
    r("new THREE.Mesh(new THREE.BoxGeometry(w,h,d), MT(c)); m.position.set(x,y,z); (par||man).add(m); return m; }","new THREE.Mesh(roundBox(w, h, d, Math.min(.2, Math.min(w, h, d) * .48)), MT(c)); m.position.set(x,y,z); (par||man).add(m); return m; }")
    r("new THREE.SphereGeometry(0.27,18,14)","new THREE.SphereGeometry(0.27,28,20)")
    r("box(0.54,0.16,0.54,0x1b3b7a,0,0.2,0,headG);","var capTop = new THREE.Mesh(new THREE.SphereGeometry(0.295,26,12,0,Math.PI*2,0,Math.PI/2), MT(0x1b3b7a)); capTop.position.set(0,0.07,0); headG.add(capTop);")
    r("box(0.46,0.06,0.3,0x1b3b7a,0,0.16,0.36,headG);","box(0.44,0.06,0.34,0x1b3b7a,0,0.1,0.33,headG);")
    css='''<!-- PLAYER INFO: white text that is easy to read -->
<style>
#playerInfo{padding:8px 0 0 12px;color:#fff;font:700 15px/1.35 Arial,sans-serif;text-shadow:0 1px 3px #000,0 0 8px #000}
#profileIcon{float:left;margin-right:7px;filter:brightness(2.2)}
@media (max-width:700px) and (orientation:portrait){#playerInfo{padding:6px 0 0 8px;font-size:12px}#playerStats{max-width:72px}}
</style>
'''
    i=s.rindex('</html>'); return s[:i]+css+s[i:]
