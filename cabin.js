    /* ================= INSIDE THE CAR: dashboard, steering wheel, seats, doors. Every car gets its own style ================= */
    (function(){
      var k=RL?'rally':HY?'hyper':MG?'muscle':HV?'hauler':CP?'coupe':'racer',PI=Math.PI;
      var ST={ //      seats     edges     dash      wheel     roof back edge of windscreen, back seats
        racer:{s:0x24262b,a:0xd8232a,d:0x1b1d21,w:0x17181b,y:.06,back:0},
        coupe:{s:0x2b3a55,a:0xf0c23a,d:0x1c2028,w:0x1a1c20,y:.12,back:1},
        hauler:{s:0xa9743f,a:0xe9d3ac,d:0x3a3029,w:0x2a211b,y:.18,back:0},
        muscle:{s:0xe6d6b4,a:0x7a2f22,d:0x2a2320,w:0x8a4b22,y:.05,back:1},
        hyper:{s:0x1d2026,a:0x27d3f5,d:0x15171c,w:0x202329,y:.05,back:0},
        rally:{s:0x23262b,a:0xffc928,d:0x202327,w:0x2a2c30,y:.05,back:0} }[k];
      var I=new Merge(),L=new Merge();
      function top(y){ return bT(y)+.008; }
      function rbox(w,l,h,r){ r=Math.min(r||.02,w/2-.001,l/2-.001,h/2-.001); var s=new THREE.Shape(),a=w/2-r,b=l/2-r; s.absarc(a,b,r*.999,0,PI/2); s.absarc(-a,b,r*.999,PI/2,PI); s.absarc(-a,-b,r*.999,PI,PI*1.5); s.absarc(a,-b,r*.999,PI*1.5,PI*2); var q=r*.6,g=new THREE.ExtrudeGeometry(s,{depth:h-2*q,bevelEnabled:true,bevelSize:0,bevelThickness:q,bevelSegments:2,curveSegments:3}); // soft edges
        g.translate(0,0,-h/2+q); var P=g.attributes.position,i; for(i=0;i<P.count;i++){ var z=P.getZ(i),e=Math.max(0,Math.abs(z)-(h/2-q))/q,f=1-Math.min(1,e)*q*1.1/Math.max(w,l); if(e>0){ P.setX(i,P.getX(i)*f); P.setY(i,P.getY(i)*f); } } g.computeVertexNormals(); return g; }
      function box(M,w,l,h,c,x,y,z,rx,ry,rz,r){ M.add(rbox(w,l,h,r),c,x,y,z,rx,ry,rz); }
      function cyl(M,a,b,h,c,x,y,z,rx,ry,rz,n){ var g=new THREE.CylinderGeometry(a,b,h,n||14); g.rotateX(PI/2); M.add(g,c,x,y,z,rx,ry,rz); }
      function bar(M,p,c,r){ M.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(function(q){ return new THREE.Vector3(q[0],q[1],q[2]); }),false,'catmullrom',.12),p.length*7,r||.011,7),c); }
      function grid(M,c,rows){ var P=[],N=rows[0].length,a,b; function t(u,v,w){ P.push.apply(P,u); P.push.apply(P,v); P.push.apply(P,w); } for(a=0;a<rows.length-1;a++)for(b=0;b<N-1;b++){ t(rows[a][b],rows[a+1][b],rows[a][b+1]); t(rows[a+1][b],rows[a+1][b+1],rows[a][b+1]); } var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.computeVertexNormals(); M.add(g,c); }
      function skinZ(y,x){ for(var t=1;t>.5;t-=.01){ var e=bodyAt(y,t); if(e[0]>=x)return e[1]; } return top(y); }
      var yF=.7,yR=-1.19; while(cH(yF)<top(yF)+.015||yF>cy[cy.length-1])yF-=.005; while(cH(yR)<top(yR)+.02||yR<cy[0])yR+=.005;
      var yD=ST.y+(yF-ST.y)*(HY?.40:.44),ySeat=yD-(HV?.40:.42),rear=ST.back||RL,y0=rear?Math.max(yR+.10,ySeat-(RL?.52:.36)):Math.max(yR+.05,ySeat-.17),fl=top(0)-.29,fz=0,xd=-.20,n=18,i,y,rows;
      [U.p,D.p].forEach(function(P){ [[.2,yD-.12],[-.2,yD-.12],[.2,ySeat+.15],[-.2,ySeat]].forEach(function(q){ for(var a=0;a<P.length;a+=9){ function e(u,v){ return (P[a+v*3]-P[a+u*3])*(q[1]-P[a+u*3+1])-(P[a+v*3+1]-P[a+u*3+1])*(q[0]-P[a+u*3]); } var A=e(0,1),B3=e(1,2),C3=e(2,0); if((A>=0&&B3>=0&&C3>=0)||(A<=0&&B3<=0&&C3<=0)){ var z=Math.max(P[a+2],P[a+5],P[a+8]); if(z<top(0)-.12&&z>fz)fz=z; } } }); }); if(fz+.014>fl)fl=fz+.014;      // the floor lies on top of the belly plate
      if(HV)xd=-.23;
      SG.cut={y0:HV?yR-.03:y0-.045,y1:yD+.055,q:.045};
      function inner(y){ return cB(y)-.03; }
      /* floor, doors, front and back wall, and the edge that hides the cut */
      rows=[]; for(i=0;i<=n;i++){ y=y0+(yD+.10-y0)*i/n; var b=inner(y),zt=top(y); rows.push([[-b-.012,y,skinZ(y,b)+.012],[-b,y,zt-.02],[-b+.012,y,zt-.12],[-b+.01,y,fl],[b-.01,y,fl],[b-.012,y,zt-.12],[b,y,zt-.02],[b+.012,y,skinZ(y,b)+.012]]); } grid(I,ST.d,rows);
      [-1,1].forEach(function(s){ rows=[]; for(i=0;i<=n;i++){ y=y0-(HV?.10:.03)+(yD+(HV?.17:.10)-y0)*i/n; var b2=cB(y); rows.push([[s*(b2-.004),y,skinZ(y,b2-.01)+.012],[s*(b2-.05),y,skinZ(y,b2-.05)+.020],[s*(b2-.098),y,skinZ(y,b2-.09)+.012],[s*(b2-.10),y,skinZ(y,b2-.09)-.03]]); } grid(I,ST.d,rows);
        var ya=(ySeat+yD)/2-.02,xb=s*(inner(ya)-.03); box(I,.05,.30,.035,ST.a,xb,ya,top(ya)-.10,0,0,0,.015); box(I,.03,.34,.05,ST.s,s*(inner(ya)-.012),ya,top(ya)-.05,0,0,0,.012); });
      rows=[-1,-.5,0,.5,1].map(function(u){ return [[u*inner(y0),y0,fl],[u*inner(y0),y0-.02,top(y0)+.014]]; }); grid(I,ST.d,rows);
      /* shelf behind the seats */
      rows=[]; for(i=0;i<=8;i++){ y=yR+(y0-yR)*i/8; rows.push([-1,-.6,0,.6,1].map(function(u){ var x=u*(cB(y)-.012); return [x,y,skinZ(y,Math.abs(x))+.014]; })); } grid(I,ST.d,rows);
      if(k==='racer'||k==='hyper')for(i=0;i<4;i++){ y=y0-.07-i*.075; if(y>yR+.05)box(I,.34-(i*.03),.030,.018,i%2?0x3a3d44:ST.a,0,y,top(y)+.028,0,0,0,.008); }                       // engine cover fins
      /* dashboard */
      function dz(y,q){ return Math.min(top(y)+q,cH(y)-.03); }
      rows=[]; [[yF-.01,.012],[yF-(yF-yD)*.35,.020],[yD+.07,.034],[yD+.02,.036],[yD-.006,.018],[yD-.002,-.03],[yD+.03,-.10],[yD+.08,-.20]].forEach(function(q){ var w=cB(q[0])-.022; rows.push([-1,-.75,-.4,0,.4,.75,1].map(function(u){ return [u*w,q[0],dz(q[0],q[1])-(Math.abs(u)===1?.012:0)]; })); }); grid(I,ST.d,rows);
      var zD=top(yD); rows=[-1,-.75,-.4,0,.4,.75,1].map(function(u){ var w=inner(yD)-.01; return [[u*w,yD-.010,zD-.012],[u*w,yD-.008,zD-.030]]; }); grid(I,ST.a,rows);      // colored strip across the dash
      /* gauges in front of the driver, screen in the middle, air vents */
      box(I,.25,.10,.028,ST.d,xd,yD-.005,zD+(HY?.162:.112),-.10,0,0,.012); box(I,.236,.040,.100,0x0c0d10,xd,yD-.006,zD+(HY?.106:.058),-.22,0,0,.014);
      if(k==='racer'||CP||HY||HV){ box(I,.17,.022,.105,0x0c0d10,0,yD-.008,zD-.005,-.16,0,0,.012); box(L,.150,.006,.082,HY?0x0fa7d8:HV?0x2f9e6a:0x2f6fd8,0,yD-.021,zD-.004,-.16,0,0,.004); [-.04,0,.04].forEach(function(u,j){ box(L,.022,.006,.022,[0xffffff,0xffc83d,0xff6a4a][j],u,yD-.0225,zD-.014,-.16,0,0,.004); }); }
      else if(MG){ [-.05,0,.05].forEach(function(u){ cyl(I,.021,.021,.012,0xc9ccd2,u,yD-.006,zD+.006,PI/2-.1,0,0,16); var g=new THREE.CircleGeometry(.0165,16); g.rotateX(PI/2); L.add(g,0xffe2b0,u,yD-.0135,zD+.006); }); }
      else { for(i=0;i<6;i++)cyl(I,.009,.009,.016,[0xe0392b,0xffc928,0xffffff,0x3aa0ff,0xffc928,0xe0392b][i],-.05+(i%3)*.05,yD-.012,zD+.012-(i>2?.045:0),PI/2,0,0,10); box(I,.16,.012,.11,0x33373d,0,yD-.003,zD-.010,-.05,0,0,.006); }
      [-1,1].forEach(function(s){ box(I,.075,.012,.03,0x0b0c0e,s*(inner(yD)-.075),yD-.008,zD+.004,-.1,0,0,.008); [0,1,2].forEach(function(j){ box(I,.066,.006,.003,0x8b9097,s*(inner(yD)-.075),yD-.015,zD-.004+j*.008,-.1,0,0,.001); }); });
      if(!HV&&!HY)box(I,.17,.02,.05,ST.s,.20,yD-.008,zD-.070,.15,0,0,.01);         // glove box
      /* steering wheel */
      var wy=yD-.085,wz=zD+.040,wa=PI/2-.42,wr=HV?.112:.103; while(wz+wr*Math.sin(wa)+.03>cH(wy))wz-=.004;
      var SW=new Merge(); function onWheel(g,c,x,z,q){ g.translate(x||0,z||0,q||0); SW.add(g,c); }      // the steering wheel is its own piece, so it can turn
      function flat(w,h,d,r,rot){ var g=rbox(w,h,d,r); if(rot)g.rotateZ(rot); return g; }
      if(HY){ onWheel(flat(.215,.026,.026,.012),ST.w,0,.062); onWheel(flat(.150,.026,.026,.012),ST.w,0,-.066); [-1,1].forEach(function(s){ onWheel(flat(.030,.130,.030,.013),ST.w,s*.098,0); onWheel(flat(.012,.05,.034,.005),ST.a,s*.098,.02); }); }
      else onWheel(new THREE.TorusGeometry(wr,MG||HV?.0115:.0135,10,34),ST.w,0,0);
      if(!HY&&!MG)[.55,PI-.55].forEach(function(q){ onWheel(new THREE.TorusGeometry(wr,.0150,8,8,.42),ST.a,0,0); var g=new THREE.TorusGeometry(wr,.0152,8,8,.45); g.rotateZ(q-.22); onWheel(g,k==='racer'||RL||CP?ST.a:0x111215,0,0); });
      var sp=MG||HV||RL?[-PI/2,PI/6,PI*5/6]:[-PI/2,.06,PI-.06]; sp.forEach(function(q){ var g=flat(wr*.95,.020,.010,.006); g.translate(wr*.48,0,0); g.rotateZ(q); onWheel(g,MG||HV||RL?0xc9ccd2:0x3a3e45,0,0,-.004); });
      var hub=new THREE.CylinderGeometry(.036,.038,.022,20); hub.rotateX(PI/2); onWheel(hub,0x15161a,0,0,.004); var em=new THREE.CylinderGeometry(.015,.015,.026,16); em.rotateX(PI/2); onWheel(em,ST.a,0,0,.004);
      bar(I,[[xd,wy+.012,wz-.006],[xd,yD+.03,zD-.020]],0x15161a,.017); [-1,1].forEach(function(s){ bar(I,[[xd+s*.018,wy+.024,wz-.004],[xd+s*.085,wy+.020,wz+.006]],0x23262b,.0055); });
      /* seats */
      function seat(x,y,o){ o=o||{}; var w=o.w||.235,z=fl+.075,rec=o.rec||.24,yb=y-.115,lim=1; for(var q=0;q<=1;q+=.25)lim=Math.min(lim===1?9:lim,cH(yb-.02-q*.12)); lim-=.050; var xt=Math.min(cT(yb-.06)-.03-w*.40,Math.abs(x)); xt=(x<0?-1:x>0?1:0)*xt; var h=(lim-z-.02)/Math.cos(rec),hb=h*(o.low?.98:.74),tilt=x?(x-xt)/h*.9:0;
        box(I,w,.25,.085,ST.s,x,y+.01,z+.015,.10,0,0,.035); box(I,w*.52,.20,.02,ST.a,x,y+.02,z+.058,.10,0,0,.01);
        [-1,1].forEach(function(s){ box(I,.045,.23,.085,ST.s,x+s*(w/2-.012),y+.01,z+.040,.10,s*.20,0,.02); });
        function up(u,d){ return [x-tilt*u,yb-Math.sin(rec)*u+Math.cos(rec)*(d||0),z+Math.cos(rec)*u+Math.sin(rec)*(d||0)]; }
        var c=up(hb/2+.02); box(I,w,.070,hb,ST.s,c[0],c[1],c[2],rec,-tilt,0,.030); var m=up(hb/2+.02,.034); box(I,w*.50,.020,hb*.80,ST.a,m[0],m[1],m[2],rec,-tilt,0,.010);
        [-1,1].forEach(function(s){ var q2=up(hb*.46,.022); box(I,.045,.085,hb*.80,ST.s,q2[0]+s*(w/2-.014),q2[1],q2[2],rec,-tilt,s*.25,.020); });
        [.30,.5,.7].forEach(function(f){ var l=up(hb*f+.02,.0455); box(I,w*.44,.004,.005,ST.s,l[0],l[1],l[2],rec,-tilt,0,.0015); });
        if(!o.low){ var hd=up(h*.90,.008); box(I,w*.56,.060,h*.21,ST.s,hd[0],hd[1],hd[2],rec,-tilt,0,.026); var ha=up(h*.90,.038); box(I,w*.30,.010,h*.12,ST.a,ha[0],ha[1],ha[2],rec,-tilt,0,.006); [-.03,.03].forEach(function(u){ var a=up(hb,0),b3=up(h*.86,0); bar(I,[[a[0]+u,a[1],a[2]],[b3[0]+u,b3[1],b3[2]]],0xb9bec6,.0055); }); }
        if(o.belt){ [-.045,.045].forEach(function(u){ var a=up(hb+.012,.02),b4=up(hb*.5,.055),c4=up(.05,.075); grid(I,0xd8232a,[[[a[0]+u-.014,a[1],a[2]],[a[0]+u+.014,a[1],a[2]]],[[b4[0]+u-.014,b4[1],b4[2]],[b4[0]+u+.014,b4[1],b4[2]]],[[x+u*.3-.014,c4[1],c4[2]],[x+u*.3+.014,c4[1],c4[2]]]]); }); var bk=up(.06,.08); cyl(I,.018,.018,.012,0xd9dde2,bk[0],bk[1],bk[2],PI/2-.3,0,0,12); } }
      var sx=HY?.185:HV?.225:.198; if(HV)xd=-.225; seat(-sx,ySeat,{belt:RL,w:HY?.21:HV?.27:.235,rec:HY?.42:.24}); seat(sx,ySeat,{belt:RL,w:HY?.21:HV?.27:.235,rec:HY?.42:.24});
      if(ST.back){ var yb2=ySeat-.30; [-.175,.175].forEach(function(x){ seat(x,yb2+.02,{low:1,w:.26,rec:.34}); }); }
      /* middle: console, gear stick, hand brake, cup */
      var yc=(ySeat+yD)/2+.02,zc=fl+.10; box(I,.095,yD-ySeat+.22,.12,ST.d,0,yc-.03,zc-.02,0,0,0,.02); box(I,.075,.20,.012,k==='hyper'?0x2a2e36:MG?0x8a4b22:0x34383f,0,yc+.03,zc+.043,0,0,0,.005);
      bar(I,[[0,yc+.06,zc+.04],[0,yc+.045,zc+.125]],0xc3c8cf,.0065); I.add(new THREE.SphereGeometry(.019,14,10),MG?0xf4f1e8:ST.a,0,yc+.043,zc+.135); bar(I,[[.028,yc-.13,zc+.05],[.028,yc-.035,zc+.095]],RL?0xe0392b:0x202329,RL?.010:.0085);
      if(HV||k==='racer'||CP)cyl(I,.021,.017,.055,0xf3efe6,-.016,yc-.055,zc+.07,0,0,0,14);
      /* mirror under the roof, visors, pedals */
      var ym=ST.y+.055; box(I,.105,.014,.034,0x15161a,0,ym,cH(ym)-.050,-.25,0,0,.012); box(I,.092,.004,.024,0xaebfd0,0,ym-.0085,cH(ym)-.050,-.25,0,0,.002); bar(I,[[0,ym+.004,cH(ym)-.035],[0,ym+.012,cH(ym)-.012]],0x15161a,.005);
      if(RL){ var yh=ySeat-.215,Z=function(y,q){ return cabAt(y,q); },ho=[]; [.02,.25,.5,.66,.82,1].forEach(function(t){ var e=Z(yh,t); ho.push([e[0]-.035,yh,e[1]-.030]); }); var full=[[ho[0][0],yh,fl]].concat(ho); full=full.concat(ho.slice(0,-1).reverse().map(function(p){ return [-p[0],p[1],p[2]]; })).concat([[-ho[0][0],yh,fl]]); bar(I,full,0xf2f4f6,.013);      // roll cage
        [-1,1].forEach(function(s){ var tp=Z(yh,.62),bk2=y0+.03; bar(I,[[s*(tp[0]-.035),yh,tp[1]-.03],[s*(cB(bk2)-.09),bk2,top(bk2)-.03]],0xf2f4f6,.011); bar(I,[[s*(tp[0]-.035),yh,tp[1]-.03],[-s*(cB(bk2)-.09),bk2,top(bk2)-.05]],0xf2f4f6,.009); var a5=Z(.03,.66); bar(I,[[s*(tp[0]-.032),yh,tp[1]-.028],[s*(a5[0]-.036),.02,a5[1]-.030],[s*(cB(yD+.06)-.055),yD+.06,top(yD)+.02]],0xf2f4f6,.010); });
        cyl(I,.032,.032,.17,0xe0261c,.0,y0+.13,fl+.10,0,0,0,16); cyl(I,.012,.018,.04,0x15161a,0,y0+.13,fl+.205,0,0,0,10); I.add((function(){ var g=new THREE.TorusGeometry(.135,.050,10,22); g.rotateX(.25); return g; })(),0x1a1b1e,-.20,y0+.17,fl+.11); }      // extinguisher and spare wheel
      /* ---- THE DRIVER: sits in the seat, hands on the wheel. Built around the space this car has ---- */
      (function(){
        function egg(M,rx,ry,rz,c,x,y,z,a,b,d,n){ var g=new THREE.SphereGeometry(1,n||18,n?Math.max(6,n-4):13); g.scale(rx,ry,rz); M.add(g,c,x,y,z,a,b,d); }
        function limb(r1,r2,len,seg){ var p=[],q,a; for(q=0;q<=4;q++){ a=q/4*PI/2; p.push(new THREE.Vector2(Math.max(.0004,Math.sin(a)*r1),-Math.cos(a)*r1)); } for(q=0;q<=4;q++){ a=q/4*PI/2; p.push(new THREE.Vector2(Math.max(.0004,Math.cos(a)*r2),len+Math.sin(a)*r2)); } return new THREE.LatheGeometry(p,seg||14); }      // along +y
        function between(M,c,a,b,r1,r2){ var A=new THREE.Vector3(a[0],a[1],a[2]),B=new THREE.Vector3(b[0],b[1],b[2]),d=B.clone().sub(A),g=limb(r1,r2,d.length()); g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()))); M.add(g,c,A.x,A.y,A.z); }
        var x=-sx,cu=fl+.14,hy=ySeat-.115,roof=cH(hy)-.030,sc=Math.max(.86,Math.min(1.22,(roof-cu)/.40)),hz=roof-.098*sc,sh=hz-.112*sc,SK=0xd9a47c,SK2=0xc58c66,JK=MG?0x5a3324:HV?0x2f5d8c:HY?0x1b1f27:RL?0xf1f3f5:CP?0x22304a:0xf1f3f5,JA=ST.a,PT=0x2a3342,HR=0x2a1a12,B=new Merge(),Hd=new Merge();
        /* body and legs */
        var by=ySeat-.085,lean=hy-by; B.add((function(){ var pr=[[.0004,0],[.075,.004],[.098,.03],[.100,.08],[.112,.14],[.116,.175],[.098,.207],[.052,.225],[.0004,.230]].map(function(q){ return new THREE.Vector2(q[0]*sc,q[1]/.230*(sh+.028*sc-cu+.02)); }),g=new THREE.LatheGeometry(pr,22); g.rotateX(PI/2); g.scale(1,.70,1); g.rotateX(-Math.atan2(lean,sh-cu)); return g; })(),JK,x,by,cu-.02);
        between(B,SK2,[x,hy+.004,sh+.020*sc],[x,hy+.010,hz-.055*sc],.030*sc,.030*sc);
        [-1,1].forEach(function(s){ egg(B,.040*sc,.036*sc,.030*sc,JA,x+s*.098*sc,hy-.002,sh+.004); between(B,PT,[x+s*.045*sc,ySeat-.045,cu+.030],[x+s*.060,ySeat+.165,cu+.050],.046*sc,.038*sc); between(B,PT,[x+s*.060,ySeat+.165,cu+.050],[x+s*.050,Math.min(yD+.03,ySeat+.33),fl+.045],.037*sc,.027*sc); egg(B,.026,.055,.024,0x1a1c20,x+s*.050,Math.min(yD+.06,ySeat+.36),fl+.030); });
        box(B,.020*sc,.012,(sh-cu)*.70,JA,x,by+lean*.55+.074*sc,(sh+cu)/2+.012,Math.atan2(lean,sh-cu)*-1+.10,0,0,.004);      // zip
        between(B,0x1b1d22,[x-.085*sc,hy+.055*sc,sh+.002],[x+.070*sc,by+.085*sc,cu+.040],.009,.009);      // seat belt
        /* head: a real face */
        egg(Hd,.070,.076,.086,SK,0,0,0); egg(Hd,.054,.052,.050,SK,0,.014,-.044); egg(Hd,.012,.017,.015,SK2,0,.077,-.010); [-1,1].forEach(function(s){ egg(Hd,.013,.017,.022,SK2,s*.070,-.004,-.004); egg(Hd,.0165,.0085,.0150,0xffffff,s*.027,.0655,.012,0,0,-s*.25); egg(Hd,.0085,.0045,.0095,0x4a2f1c,s*.0265,.0735,.0115,0,0,-s*.2,10); egg(Hd,.0045,.0025,.0050,0x0c0c0e,s*.0265,.0772,.0118,0,0,-s*.2,8); egg(Hd,.0018,.0012,.0020,0xffffff,s*.0265+.003,.0795,.0150,0,0,0,6); box(Hd,.030,.007,.0065,HR,s*.028,.0705,.033,.15,s*.16,-s*.34,.003); });
        (function(){ var c=new THREE.CatmullRomCurve3([[-.021,.0645,-.041],[-.010,.0690,-.0465],[0,.0700,-.048],[.010,.0690,-.0465],[.021,.0645,-.041]].map(function(q){ return new THREE.Vector3(q[0],q[1],q[2]); })); Hd.add(new THREE.TubeGeometry(c,10,.0028,5),0x8c4a3c); })();
        (function(){ var g=new THREE.SphereGeometry(1,24,14,0,PI*2,0,PI*.56); g.rotateX(PI/2); g.scale(.0765,.083,.093); g.rotateX(.42); Hd.add(g,HR,0,-.004,.004); })(); egg(Hd,.068,.045,.055,HR,0,-.040,-.006); [[-.040,.052,.058,.3],[-.014,.062,.064,.1],[.016,.062,.064,-.1],[.042,.050,.058,-.35]].forEach(function(q){ egg(Hd,.024,.022,.017,HR,q[0],q[1],q[2],-.5,0,q[3],12); }); [-1,1].forEach(function(s){ box(Hd,.007,.022,.030,HR,s*.068,.018,.004,0,0,0,.003); });
        /* hands: part of the steering wheel, so they always hold it */
        var hr=HY?.098:wr,ha=HY?0:.20; [-1,1].forEach(function(s){ var a=s>0?ha:PI-ha,cx=Math.cos(a)*hr,cy=Math.sin(a)*hr; egg(SW,.024*sc,.033*sc,.023*sc,SK,cx+s*.005,cy,.012*sc,0,0,a-PI/2+PI/2); [-1.5,-.5,.5,1.5].forEach(function(f){ egg(SW,.0175*sc,.0082*sc,.0085*sc,SK2,cx-s*.008,cy+f*.0135*sc,-.006,0,s*.4,0,9); }); egg(SW,.010*sc,.020*sc,.009*sc,SK,cx-s*.014,cy+.018*sc,.012,0,0,s*.7,10); egg(SW,.022*sc,.022*sc,.018*sc,JA,cx+s*.014,cy-.006,.034*sc,0,0,0,12); });
        var ar=limb(.036,.029,1); ar=null;
        SG.dBody=B.geo(); SG.dHead=Hd.geo(); SG.dWheel=SW.geo();
        function arm(r1,r2,c1,c2){ var M=new Merge(),g=limb(1,1,1,12); M.add(g,0xffffff); return M; }
        function sleeve(r1,r2,c){ var g=limb(r1*sc,r2*sc,.15*sc,14),M=new Merge(); M.add(g,c); return M.geo(); }
        SG.dArm=sleeve(.038,.031,JK); SG.dFore=sleeve(.031,.024,JK);
        SG.drv={x:x,head:[x,hy+.012,hz],sc:sc,sh:[.100*sc,hy+.006,sh-.004],len:.15*sc,wheel:[xd,wy,wz],tilt:wa,hr:hr,ha:ha,eye:[xd,ySeat-.085,Math.max(wz+wr*.95+.045,Math.min(cH(ySeat-.085)-.050,cH(ST.y)-.30*(ST.y-ySeat+.085)))],mir:[0,ym-.0125,cH(ym)-.050],dash:[xd,yD-.030,zD+(HY?.124:.070)],gw:HY||CP?1:0};
      })();
      SG.inside=I.geo(); SG.inglow=L.geo();
      [SG.top,SG.skin].forEach(function(g){ var ix=g.index.array,P=g.attributes.position,o=[],a; function inn(v){ var y=P.getY(v); return y>=SG.cut.y0&&y<=SG.cut.y1&&P.getZ(v)>top(y)-.09&&Math.abs(P.getX(v))<cB(y)-SG.cut.q; } for(a=0;a<ix.length;a+=3)if(!(inn(ix[a])&&inn(ix[a+1])&&inn(ix[a+2])))o.push(ix[a],ix[a+1],ix[a+2]); g.setIndex(o); });      // open the painted lid under the cabin
    })();
