def mech(s):
    a=s.index("  /* ---------- Animated 3D mechanic"); b=s.index("  gar.camera.position.set(0, 2.6, 8.5);")
    s=s[:a]+open('man.js',encoding='utf-8').read()+s[b:]
    x="      // turn the car so its lights face you"; assert s.count(x)==1
    return s.replace(x,"      Batch: Batch,\n"+x)
