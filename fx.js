<!-- HIGHWAY HUSTLE LIGHT: emissive bloom, volumetric light, planar reflections, color grading -->
<script>
(function(){
 if(typeof THREE==='undefined')return; var T=THREE;
 // things that shine write how strong they shine into the picture's alpha channel. a: 0 = full glow, 1 = no glow
 window.hhGlow=function(m,g){ m.blending=T.NoBlending; m.opacity=1-g; m.userData.glow=g; return m; };
 window.hhFX=function(R){
  var gl=R.getContext(),ok=R.capabilities.isWebGL2,raw=R.hhRaw||R.render,V=new T.Vector2(),rt={},cw=0,ch=0,ss=4;
  if(ok){ var _bf=gl.blendFunc; gl.blendFunc=function(s,d){ if(s===gl.SRC_ALPHA&&d===gl.ONE)gl.blendFuncSeparate(s,d,gl.ZERO,gl.ONE); else _bf.call(gl,s,d); }; }      // see-through light must not wipe out the glow information
  var cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),tri=new T.BufferGeometry(); tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)); var q=new T.Mesh(tri); q.frustumCulled=false; sc.add(q);
  function mat(u,f){ return new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;\n'+f}); }
  var ex=mat({m:{value:null},px:{value:new T.Vector2()}},'uniform sampler2D m;uniform vec2 px;vec4 g(vec2 o){vec4 c=texture2D(m,u+o*px);return vec4(c.rgb*(1.-c.a),1.-c.a);}void main(){gl_FragColor=(g(vec2(-1.,-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.,1.)))*.25;}');
  var bl=mat({m:{value:null},d:{value:new T.Vector2()}},'uniform sampler2D m;uniform vec2 d;void main(){vec4 c=texture2D(m,u)*.227;c+=(texture2D(m,u+d*1.385)+texture2D(m,u-d*1.385))*.316;c+=(texture2D(m,u+d*3.231)+texture2D(m,u-d*3.231))*.0705;gl_FragColor=c;}');
  // light shafts: walk from every pixel towards the sun and collect the light that is not blocked by trees, houses or clouds
  var ry=mat({m:{value:null},sun:{value:new T.Vector2()},asp:{value:1}},'uniform sampler2D m;uniform vec2 sun;uniform float asp;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){vec2 st=(sun-u)/22.*.96;vec2 p=u+st*h(gl_FragCoord.xy);vec3 c=vec3(0.);float w=1.;for(int i=0;i<22;i++){vec2 k=(p-sun)*vec2(asp,1.);c+=texture2D(m,p).rgb*smoothstep(.30,.04,length(k))*w;w*=.972;p+=st;}gl_FragColor=vec4(c/22.,1.);}');
  var U={m:{value:null},b1:{value:null},b2:{value:null},b3:{value:null},rays:{value:null},bloom:{value:.8},rayK:{value:0},sat:{value:1.08},con:{value:.25},shad:{value:new T.Vector3(1,1,1)},high:{value:new T.Vector3(1,1,1)},vig:{value:.22},expo:{value:1},t:{value:0},mbK:{value:0},mbA:{value:1.8},mbC:{value:new T.Vector2(.5,.6)},mbP:{value:new T.Vector2(.5,.25)},mbR:{value:new T.Vector2(.1,.2)}};
  var co=mat(U,'uniform sampler2D m,b1,b2,b3,rays;uniform float bloom,rayK,sat,con,vig,expo,t;uniform vec3 shad,high;uniform float mbK,mbA;uniform vec2 mbC,mbP,mbR;\n/* MOTION BLUR: everything streaks away from the end of the road. the middle of the road and your car stay sharp */\nvec3 pic(){vec3 c=texture2D(m,u).rgb;if(mbK<.002)return c;vec2 d=u-mbC;float r=length(d*vec2(mbA,1.)),k=mbK*smoothstep(.13,.85,r)*smoothstep(1.,1.75,length((u-mbP)/mbR));if(k<.002)return c;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5),w=1.;for(int i=0;i<9;i++){vec2 p=u-d*k*((float(i)+j)/9.);float o=smoothstep(.95,1.25,length((p-mbP)/mbR));c+=texture2D(m,p).rgb*o;w+=o;}return c/w;}\nvoid main(){vec3 c=pic();vec3 b=texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.75+texture2D(b3,u).rgb*.95;b=b*bloom+texture2D(rays,u).rgb*rayK;c=(1.-(1.-min(c,1.))*(1.-min(b,1.)))*expo;'
   +'float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c*=mix(shad,high,smoothstep(.05,.85,l));c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),con);vec2 v=u-.5;c*=1.-vig*smoothstep(.22,.95,dot(v,v)*2.2);c+=(fract(sin(dot(gl_FragCoord.xy+t,vec2(12.98,78.23)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}');
  // LOW graphics: only smooth edges and the colors, no glow. one cheap pass
  var lo=mat({m:U.m,sat:U.sat,con:U.con,shad:U.shad,high:U.high,vig:U.vig,expo:U.expo},'uniform sampler2D m;uniform float sat,con,vig,expo;uniform vec3 shad,high;void main(){vec3 c=texture2D(m,u).rgb*expo;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c*=mix(shad,high,smoothstep(.05,.85,l));c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),con);vec2 v=u-.5;c*=1.-vig*smoothstep(.22,.95,dot(v,v)*2.2);gl_FragColor=vec4(c,1.);}');
  function T2(w,h,k){ return new T.WebGLRenderTarget(Math.max(2,Math.round(w/k)),Math.max(2,Math.round(h/k)),{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false}); }
  function size(){ R.getDrawingBufferSize(V); if(V.x===cw&&V.y===ch&&ss===(F.samples||4))return; cw=V.x; ch=V.y; for(var k in rt)rt[k].dispose(); var M=new T.WebGLMultisampleRenderTarget(cw,ch,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,stencilBuffer:true}); M.samples=ss=F.samples||4; rt={main:M,a:T2(cw,ch,4),b:T2(cw,ch,4),c:T2(cw,ch,8),d:T2(cw,ch,8),e:T2(cw,ch,20),f:T2(cw,ch,20),r:T2(cw,ch,6),s:T2(cw,ch,6)}; }
  function pass(m,to){ q.material=m; R.setRenderTarget(to); raw.call(R,sc,cam); }
  function blur(from,x,to){ bl.uniforms.m.value=from.texture; bl.uniforms.d.value.set(1/from.width,0); pass(bl,x); bl.uniforms.m.value=x.texture; bl.uniforms.d.value.set(0,1/x.height); pass(bl,to); }
  var F={on:ok,ok:ok,plain:false,U:U,rays:false,sun:new T.Vector2(),
   draw:function(fn){ if(!F.on){ fn(); return; } size(); var ac=R.autoClear; R.setRenderTarget(rt.main); fn(); R.autoClear=true; if(F.plain){ U.m.value=rt.main.texture; pass(lo,null); R.autoClear=ac; return; }
     ex.uniforms.m.value=rt.main.texture; ex.uniforms.px.value.set(1/cw,1/ch); pass(ex,rt.a);
     if(F.rays&&U.rayK.value>.01){ ry.uniforms.m.value=rt.a.texture; ry.uniforms.sun.value.copy(F.sun); ry.uniforms.asp.value=cw/ch; pass(ry,rt.r); blur(rt.r,rt.s,rt.r); }
     blur(rt.a,rt.b,rt.a); blur(rt.a,rt.d,rt.c); blur(rt.c,rt.f,rt.e);
     U.m.value=rt.main.texture; U.b1.value=rt.a.texture; U.b2.value=rt.c.texture; U.b3.value=rt.e.texture; U.rays.value=rt.r.texture; U.t.value=(U.t.value+7.13)%97; pass(co,null); R.autoClear=ac; } };
  return F; };
 // a soft cone of light in the air. top and bottom size, height; brighter near the lamp, soft at the sides
 window.hhCone=function(r0,r1,h,col,k,fade){ var g=new T.CylinderGeometry(r0,r1,h,28,1,true); g.translate(0,-h/2,0); var m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{col:{value:new T.Color(col)},k:{value:k},h:{value:h},fd:{value:fade||1.6},nr:{value:7},fr:{value:1e4}},
   vertexShader:'varying float y;varying vec3 n,v,v0;uniform float h;void main(){y=-position.y/h;mat4 M=modelMatrix;\n#ifdef USE_INSTANCING\nM=modelMatrix*instanceMatrix;\n#endif\nvec4 w=M*vec4(position,1.);n=normalize(mat3(M)*normal);v0=cameraPosition-w.xyz;v=normalize(v0);gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'varying float y;varying vec3 n,v,v0;uniform vec3 col;uniform float k,fd,nr,fr;void main(){float e=abs(dot(normalize(n),normalize(v)));float a=pow(e,2.2)*pow(max(1.-y,0.),fd)*smoothstep(0.,.03,y)*smoothstep(nr,nr*2.6,length(v0))*(1.-smoothstep(fr*.35,fr,length(v0)))*k;gl_FragColor=vec4(col,a);}'}); return {geo:g,mat:m}; };
})();
</script>
