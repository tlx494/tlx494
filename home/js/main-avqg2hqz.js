import{ya as w0}from"./main-4pn1yy56.js";import{Ab as v0,Bb as d0,Db as I0,Fb as b0,Hb as m0,Ib as O0,Ka as Z2,Kb as k0,La as p0,Lb as D0,Mb as f2,Mc as e0,Na as t0,Nb as B0,Nc as I1,Oa as c0,Ob as x0,Pb as a2,Rc as M0,Va as l0,Wc as O1,Yc as D1,Zc as M1,_c as r2,cb as q0,cc as h0,ec as y0,kb as s0,ob as o0,qb as C2,vc as a0,wb as e2,xb as u0,yc as r0}from"./main-w21ts1sy.js";var o2=[{group:"Games",items:[{id:"down-the-line",full:!0,name:"Down the Line",line:"Co-op horror on a steam train",asOf:"2026-12",status:"In development",text:"You and your friends keep a steam train running across the outback at night. There is a man behind the train.",links:[["See the game","https://danielodea.com/down-the-line/"]],load:()=>import("./downtheline-dsrb6wnv.js")},{id:"just-fits",name:"Just Fits",line:"Grow a shape, let go, fit the hole",asOf:"2026-12",status:"Out on iPhone, iPad and Android",text:"Hold to grow the shape, let go to drop it. You can play it right here.",links:[["See Just Fits","https://danielodea.com/just-fits/"]],load:()=>import("./justfits-56q4hx58.js")},{id:"fourspell",name:"Fourspell",line:"A daily word game",asOf:"2026-12",status:"In private testing",text:"A new word game every day, on sixteen letters. Join letters that touch and have a go.",links:[["fourspell.com","https://fourspell.com/"]],load:()=>import("./fourspell-y3pndy10.js")}]},{group:"Music",items:[{id:"steady",name:"Steady",line:"Metronome and tuner",asOf:"2026-12",status:"Out on iPhone and Android",text:"A metronome and tuner for iPhone and Android, with no ads. Drag the weight to change the tempo.",links:[["See Steady","https://danielodea.com/steady/"]],load:()=>import("./steady-twxj05he.js")},{id:"pianoroom",name:"PianoRoom",line:"Play piano together online",asOf:"2026-12",status:"Still online, six years on",text:"Play piano with someone in another house, in real time. I started it in 2020 and wrote it by hand, before AI could do it for me. It belongs in a museum, so I put it in one. You can still play it.",links:[["Play a duet","https://pianoroom.live"]],load:()=>import("./pianoroom-wea2wwp1.js")},{id:"compositions",name:"Compositions",line:"Piano music I've written",asOf:"2026-12",status:"All the scores are on MuseScore",text:"Piano music I've written and arranged, including La Campanella for 12 hands and a triangle. Take a score if you'd like to play one.",links:[["Read the scores on MuseScore","https://musescore.com/user/3321261"]],load:()=>import("./compositions-ahame3af.js")}]},{group:"Apps",items:[{id:"reclaim",name:"Reclaim Disk Space",line:"What is filling up your Mac",asOf:"2026-12",status:"Out on Mac",text:"Shows you what is filling up your Mac. Every slice is a folder - tap one to go inside.",links:[["What's on my disk","https://whatsonmydisk.com/"]],load:()=>import("./reclaim-mhrn5tp4.js")},{id:"byoself",name:"BYOself",line:"The decision engine for AI agents",asOf:"2026-12",status:"In private testing",text:"AI agents ask a lot of questions. BYOself holds on to them until I've made a decision, then gets back to the agents.",links:[["byoself.com","https://byoself.com"]],load:()=>import("./byoself-rxrvy8pd.js")},{id:"livepad",name:"LivePad",line:"Draw and talk, get a picture",asOf:"2026-12",status:"A tool I made for myself",text:"Draw something and talk about it while you draw, and it turns into a picture. I used it while making this website.",links:[["See LivePad","https://danielodea.com/livepad/"]],load:()=>import("./livepad-p585jsb2.js")}]},{group:"Electronics",items:[{id:"plants",full:!0,name:"Plant waterer",line:"Pump, valves, soil sensors",asOf:"2026-12",status:"The prototype works, the design isn't built yet",text:"This will water my plants when the soil gets dry. So far the prototype runs a pump and valves from a web page, with the first soil sensor wired in. I'm also designing a proper one, with its own case and circuit board.",links:[],load:()=>import("./plants-e0916jrn.js")},{id:"filament",full:!0,name:"LED net and hypercube",line:"Being soldered, December 2026",asOf:"2026-12",status:"I'm soldering the net, the hypercube is next",text:"I'm building these two in real life. The net has 40 LED filaments and the hypercube has 32 edges, so there is a lot of soldering.",links:[],load:()=>import("./filament-pkg6xx89.js")}]},{group:"Talks",items:[{id:"talks",name:"SREcon talks",line:"Monitoring Jira at Atlassian",when:"Given in 2022 and 2024",text:"Two talks from when I worked on Jira at Atlassian, about monitoring and when to trust an alert.",links:[["Both talks","https://danielodea.com/talks/"]],load:()=>import("./talks-6pj4sssx.js")}]}];function z0(I,M,B,{min:D=230,tall:J=236}={}){let A=Math.max(1,Math.floor(I/D));for(let T=1;T<=A;T++){let Y=Math.ceil(B/T),Z=M/Y;if(Z>=J&&Z>=I/T*0.62)return{cols:T,rows:Y,fits:!0,row:Math.min(Z,I/T*1.02)}}let C=Math.max(Math.min(2,B),Math.min(A,4));return{cols:C,rows:Math.ceil(B/C),fits:!1,row:Math.max(Math.min(J,I/C*1.25),I/C*0.9)}}function N0(I,M,B){let D=Math.hypot(I,M)/Math.max(1,B),J=Math.min(1,Math.max(0,(1.45-D)/1.1));return J*J*(3-2*J)}var $0=(I)=>0.45+1.55*I,L0=(I,M,B,D)=>B>0.03||(M+I)%D===0;function v2(I,M,B,D,J,A=60){let C=(Y,Z,L)=>{for(let b=Z,x=0;b>=0&&b<Y.length/4;b+=L,x++)if(Y[b*4+3]>A)return x;return 1/0},T=[C(I,B,-1),C(I,B,1),C(M,D,-1),C(M,D,1)];return Math.min(...T)<=J||Math.max(T[0],T[1])<1/0||Math.max(T[2],T[3])<1/0}var E0=[{turns:2,sharp:1,shadows:!0,models:1/0},{turns:3,sharp:1,shadows:!0,models:1/0},{turns:4,sharp:0.72,shadows:!0,models:1/0},{turns:5,sharp:0.6,shadows:!1,models:1/0},{turns:6,sharp:0.6,shadows:!1,models:4},{turns:7,sharp:0.55,shadows:!1,models:0}];function U0({memory:I=8,cores:M=8,software:B=!1,saveData:D=!1,saved:J=null}={}){if(B)return 5;if(D)return 4;if(J!==null)return J;return I<=2||M<=2?3:0}function W0(I=0){let M=0,B=0,D=0,J=new Set;return{get level(){return I},get now(){return E0[I]},feed(A){if(A>400)return!1;if(B++,M+=((A>24?1:0)-M)*0.05,D=A<19?D+1:0,B>40&&M>0.6&&I<E0.length-1)return J.add(I),I++,M=0,B=0,D=0,!0;if(D>420&&I>0&&!J.has(I-1))return I--,D=0,B=0,M=0,!0;return!1}}}function j0(I,M,B){return new Set([...I].filter((D)=>D.seen||D.i===M).sort((D,J)=>(J.i===M)-(D.i===M)||J.e-D.e||D.i-J.i).slice(0,Math.max(M>=0?1:0,B)).map((D)=>D.i))}function H0({ms:I=9,now:M=()=>performance.now(),next:B=()=>new Promise((D)=>{let J=!1,A=()=>{if(!J)J=!0,D()};requestAnimationFrame(A),setTimeout(A,120)})}={}){let D=-1,J=0,A={ms:I,at:"",long:[],note(C){if(J+=C,C>24&&A.long.length<200)A.long.push([A.at,Math.round(C)])},async breathe(){if(D<0){await B(),D=M();return}let C=M()-D;if(C<A.ms)return;A.note(C),D=-1,await B(),D=M()},async fresh(){if(D>=0)A.note(M()-D);D=-1,await B(),D=M()},end(){if(D>=0)A.note(M()-D);D=-1},take(){let C=J;return J=0,C}};return A}var S1=["x","y","z","tx","ty","tz"],f1=(I)=>{return I=Math.min(1,Math.max(0,I)),I*I*(3-2*I)};function S0(I,M,B,D){if(!B)return I;let J=(Z,L)=>{let b=M?.[Z];if(b)return{...I,...b};if(!L)return I;let x=Math.min(3,L),f=1+0.07*x;return{x:I.tx+(I.x-I.tx)*f,y:I.ty+(I.y-I.ty)*f+D*0.1*x,z:I.tz+(I.z-I.tz)*f,tx:I.tx,ty:I.ty,tz:I.tz}},A=Math.floor(B.depth),C=J(B.stop??B.from,A),T=J(B.next??B.to,A+1),Y=f1(B.k);return Object.fromEntries(S1.map((Z)=>[Z,C[Z]+(T[Z]-C[Z])*Y]))}function f0(I,M,B){let D=I.x-I.tx,J=I.y-I.ty,A=I.z-I.tz,C=Math.hypot(D,A),T=Math.hypot(C,J);if(T<0.000001)return I;let Y=Math.atan2(D,A)+M,Z=Math.min(1.45,Math.max(-1.45,Math.atan2(J,C)+B));return{...I,x:I.tx+Math.sin(Y)*Math.cos(Z)*T,y:I.ty+Math.sin(Z)*T,z:I.tz+Math.cos(Y)*Math.cos(Z)*T}}var w2=".:-=+*o#%@",q1=`
attribute float aCol; attribute float aN; uniform float uCell, uPx, uIn, uOut, uT, uPush, uFrom; uniform vec3 uRayO, uRayD; varying vec3 vCol; varying float vG;
float h(float n){ return fract(sin(n*12.9898)*43758.5453); }
void main(){
  float c=aCol<0.?aCol+65536.:aCol, r=floor(c/2048.), g=floor(mod(c,2048.)/32.), b=mod(c,32.); vCol=vec3(r/31.,g/63.,b/31.);
  float k=h(aN), late=smoothstep(k*.55,k*.55+.45,aN<uFrom?1.:uIn), gone=smoothstep(k*.6,k*.6+.4,uOut); vec3 p=position;
  vec3 far=vec3(h(aN+.3)-.5,h(aN+.7)-.5,h(aN+.9)-.5)*2.; p+=far*(1.-late)*.55*length(position)+far*gone*.35+vec3(0.,gone*gone*.5,0.);
  vec4 w=modelMatrix*vec4(p,1.); vec3 q=w.xyz-uRayO, side=q-uRayD*dot(q,uRayD); float d=length(side)/uCell; w.xyz+=(side/max(length(side),1e-4)*1.6-uRayD*1.3)*uCell*uPush*exp(-d*d/90.)*(1.+.5*sin(uT*3.+k*40.));
  vec4 mv=viewMatrix*w; gl_Position=projectionMatrix*mv; gl_PointSize=clamp(uCell*uPx/-mv.z*(.55+.45*late)*(1.-gone),0.,64.); if(late<.02||gone>.98) gl_Position=vec4(2.,2.,2.,1.);
  vG=floor(clamp(dot(vCol,vec3(.3,.55,.15))*1.15+(h(aN+floor(uT*1.5+k*9.))-.5)*.16,0.,.999)*${w2.length}.);
}`,u1=`
uniform sampler2D uAtlas; varying vec3 vCol; varying float vG;
void main(){ vec2 c=gl_PointCoord; float ink=texture2D(uAtlas,vec2((vG+clamp(c.x,.02,.98))/${w2.length}.,c.y)).r; gl_FragColor=vec4(mix(vCol*.42,min(vec3(1.),vCol*1.12+.03),ink),1.); }`,V2=null;function b1(){if(V2)return V2;let I=48,M=document.createElement("canvas");M.width=I*w2.length,M.height=I;let B=M.getContext("2d");return B.fillStyle="#000",B.fillRect(0,0,M.width,I),B.fillStyle="#fff",B.textAlign="center",B.textBaseline="middle",B.font=`bold ${I*1.15}px "Xanh Mono", ui-monospace, Menlo, monospace`,[...w2].forEach((D,J)=>B.fillText(D,(J+0.5)*I,I*0.52)),V2=new y0(M),V2.flipY=!1,V2.generateMipmaps=!0,V2.minFilter=q0,V2}var d2=(I,M)=>fetch(w0("dots/"+I)).then((B)=>{if(!B.ok)throw Error(I+" "+B.status);return B[M]()});async function i0(){let[I,M]=await Promise.all([d2("dots.json","json"),d2("first.bin","arrayBuffer")]);return{index:I,make(B){let D=I[B];if(!D)return null;let J=Math.max(...D.size)*0.65,A={uAtlas:{value:b1()},uCell:{value:1},uPx:{value:500},uIn:{value:0},uOut:{value:0},uT:{value:0},uPush:{value:0},uFrom:{value:0},uRayO:{value:new C2},uRayD:{value:new C2(0,0,-1)}},C=(b)=>{let x=new m0,f=new Int16Array(b),q=new x0(f,4),v=f.length/4,I2=new Float32Array(v);for(let z=0;z<v;z++)I2[z]=z;return x.setAttribute("position",new a2(q,3,0,!0)),x.setAttribute("aCol",new a2(q,1,3,!1)),x.setAttribute("aN",new b0(I2,1)),x.boundingSphere=new u0(new C2,2),x},T=M.slice(D.at,D.at+D.n*8),Y=new h0(C(T),new k0({uniforms:A,vertexShader:q1,fragmentShader:u1}));Y.scale.setScalar(J),Y.frustumCulled=!1,Y.userData.noShadow=!0;let Z=(b)=>1.22*Math.sqrt((D.area||J*J*5)/b);A.uCell.value=Z(D.n);let L={pts:Y,size:D.size,mid:D.mid,yaw:D.yaw,tilt:D.tilt,U:A,fine:!1,want:Z(D.n),async finer(){if(L.fine||L.asked)return;L.asked=!0;let b=await d2(B+".bin","arrayBuffer").catch(()=>null);if(!b||L.done)return;let x=new Uint8Array(T.byteLength+b.byteLength);x.set(new Uint8Array(T)),x.set(new Uint8Array(b),T.byteLength);let f=Y.geometry;Y.geometry=C(x.buffer),f.dispose(),A.uFrom.value=D.n,A.uIn.value=0,L.want=Z(D.all),L.fine=!0},frame(b,x,f,q,v){A.uIn.value=v?1:Math.min(1,A.uIn.value+b/1.1),A.uT.value+=b,A.uPx.value=x,A.uRayO.value.copy(f.origin),A.uRayD.value.copy(f.direction),A.uPush.value+=(q-A.uPush.value)*Math.min(1,b*7),A.uCell.value+=(L.want-A.uCell.value)*Math.min(1,b*2.6)},free(){L.done=!0,Y.geometry.dispose(),Y.material.dispose(),Y.removeFromParent()}};return L}}}function g0(I){let M=document.getElementById("load")||document.body.appendChild(Object.assign(document.createElement("p"),{id:"load"}));M.setAttribute("aria-hidden","true");let B=0,D=0,J=0,A=0,C=()=>{let Y=Math.min(1,(B+D)/I),Z=Math.round(Y*10);M.textContent=`Loading [${"#".repeat(Z)}${".".repeat(10-Z)}]`,M.classList.add("on"),clearTimeout(A)};return{start(){D=0,J++,C()},step(T){D=T,C()},done(){if(B++,D=0,J--,!J)A=setTimeout(()=>M.classList.remove("on"),700)}}}var m1={void:460812,sky:460812,far:460812,paper:15328991,ink:"#17181d",accent:12175321,wood:3808532,metal:12756072,display:"Xanh Mono",text:"Xanh Mono"},E2=(I,M,B)=>I+(M-I)*B,q2=(I,M=0,B=1)=>Math.min(B,Math.max(M,I)),n0=(I,M,B)=>{return B=q2((B-I)/(M-I)),B*B*(3-2*B)};function k1(I){let M=new B0,B=new r0(20,32,16),D=(C,T,Y,Z,L,b,x)=>{let f=new O0(new a0(Z,L),new I0({color:new d0(b).multiplyScalar(x),side:c0}));f.position.set(C,T,Y),f.lookAt(0,0,0),M.add(f)};M.add(new O0(B,new I0({color:1119260,side:t0}))),D(-7,9,5,9,6,16773598,9),D(10,3,4,3,11,12572415,5),D(-10,1,-5,2.5,12,14272767,5),D(0,-9,3,16,5,3955299,1.4),D(3,6,-11,14,2,16777215,5),D(0,4,13,12,3,16777215,1.6);let J=new D1(I),A=J.fromScene(M,0.03).texture;return J.dispose(),A}function B1({canvas:I,places:M,reduced:B,onframe:D}){let J=new M1({canvas:I,alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});J.setClearColor(0,0),J.autoClear=!1,J.toneMapping=l0,J.toneMappingExposure=1.12,J.shadowMap.enabled=!0,J.shadowMap.type=p0,J.shadowMap.autoUpdate=!1,J.info.autoReset=!1;let A=new B0;A.environment=k1(J),A.environmentIntensity=0.85;let C=new M0(16772829,2.3);C.position.set(-5,9,7),C.target.position.set(0,1.2,0),C.castShadow=!0,C.shadow.mapSize.set(1024,1024),C.shadow.bias=-0.0006,C.shadow.normalBias=0.025,Object.assign(C.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:1,far:26});let T=new M0(11847935,1.7);T.position.set(6,5,-7),A.add(C,C.target,T,new I1(10465480,1776162,0.5));let Y=new D0(30,1,0.05,90),Z=new O1,L=new C2,b=new C2,x=new e0,f=(()=>{let O=J.getContext(),X=O.getExtension("WEBGL_debug_renderer_info");return String(X?O.getParameter(X.UNMASKED_RENDERER_WEBGL):"")})(),q=W0(U0({memory:navigator.deviceMemory,cores:navigator.hardwareConcurrency,software:/swiftshader|llvmpipe|software|basic render/i.test(f),saveData:!!navigator.connection?.saveData})),v=()=>Math.max(0.75,Math.min(devicePixelRatio||1,1.75)*q.now.sharp),I2=g0(M.length),z=v(),S=1,j=1,$=0,H=0,l=performance.now(),p=!0,M2=-1,y={x:-1e5,y:-1e5,on:!1},m=new o0,R={renderer:J,scene:A,camera:Y,ptr:y,items:[],close:-1,calls:0,tris:0},t=()=>{let O=new v0;return O.material={},O},a={THREE:r2,theme:m1,reduced:B,ink:t,inkHere:t,mix:E2,clamp:q2,smooth:n0,engine:R,scene:A,tex:(O)=>{let X=x.load(O,()=>p=!0);return X.colorSpace=s0,X.anisotropy=8,X}};R.items=M.map((O,X)=>({...O,i:X,state:"waiting",spin:0,vel:0,e:0,t:X*7.3,owed:0,grow:0,fin:0,rect:null})),R.quality=q;let w=H0();R.work=w;let c=new Set;i0().then((O)=>{for(let X of R.items){let _=O.make(X.project.id);if(!_)continue;if(X.dots=_,!X.holder)X2(X),X.size=new C2(..._.size),X.mid=new C2(0,_.mid,0),X.holder.position.y=_.mid;if(X.pivot.add(_.pts),X.i===R.close)_.finer()}p=!0}).catch((O)=>console.error("sketches",O));function X2(O){O.holder=new f2,O.pivot=new f2,O.body=new f2,O.body.visible=!1,O.pivot.add(O.body),O.holder.add(O.pivot),O.holder.visible=!1,A.add(O.holder)}async function F2(O){O.state="loading",I2.start();try{w.at=O.project.id+" create";let X=await O.project.load();await w.fresh(),I2.step(0.2);let _=await X.default.create({...a,station:O.project,breathe:w.breathe});await w.breathe(),I2.step(0.6);let U=new f2;U.add(_.group),U.updateMatrixWorld(!0),_.group.traverse((W)=>{if(W.isMesh){if(!W.userData.noShadow&&!W.material?.transparent)W.castShadow=!0,W.receiveShadow=!0}}),_.update?.($2(O,0.016,!1)),U.updateMatrixWorld(!0),await w.breathe();let N=new e2,n=new e2;if(_.bounds)N.set(new C2(..._.bounds[0]),new C2(..._.bounds[1]));else _.group.traverseVisible((W)=>{if(W.isMesh&&!W.userData.noFit)N.union(n.setFromObject(W))});let F=N.getCenter(new C2),P=N.getSize(new C2);if(!O.holder)X2(O);if(_.group.position.sub(F),O.body.add(_.group),await h2(O,_.group,F.y),w.end(),Object.assign(O,{ex:_,mid:F,size:P,state:"ready"}),O.holder.position.y=F.y,!O.dots)O.fin=1;p=!0}catch(X){w.end(),O.state="failed",console.error("model "+O.project.id,X)}I2.done()}async function h2(O,X,_){let U=[],N=new Map,n=new Set;X.traverse((u)=>{if(u.isMesh||u.isPoints||u.isLine||u.isSprite)U.push(u)});let F=(u)=>{let r=[O.holder.visible,O.body.visible,O.dots?.pts.visible];for(let D2 of R.items)if(D2!==O&&D2.holder)D2.holder.visible=!1;if(O.holder.visible=O.body.visible=!0,O.dots)O.dots.pts.visible=!1;try{return u()}finally{if([O.holder.visible,O.body.visible]=r,O.dots)O.dots.pts.visible=r[2]}};for(let u of U)for(let r of[].concat(u.material||[])){if(!r.isMaterial)continue;let D2=[r.uuid,!!u.isInstancedMesh,!!u.instanceColor,!!u.geometry?.attributes.color,!!u.receiveShadow,!!u.morphTargetInfluences].join();if(!N.has(D2))N.set(D2,u);for(let A2 of Object.values(r))if(A2?.isTexture&&A2.image)n.add(A2);for(let A2 of Object.values(r.uniforms||{}))if(A2?.value?.isTexture&&A2.value.image)n.add(A2.value)}let P=O.project.id;w.at=P+" shaders";let W=[];for(let u of N.values()){await w.breathe();let r=u.children;u.children=[];try{W.push(F(()=>J.compileAsync(u,Y,A)))}finally{u.children=r}}I2.step(0.75),w.end(),await Promise.race([Promise.all(W),new Promise((u)=>setTimeout(u,6000))]),await w.fresh(),w.at=P+" pictures";for(let u of n){if(u.isRenderTargetTexture||u.isCubeTexture||!(u.image.width>0))continue;await w.breathe(),J.initTexture(u)}I2.step(0.85);let g=U.map((u)=>[u.layers.mask,u.frustumCulled,u.visible]),e=new D0(40,1,0.05,90);e.position.set(0,_,12),e.lookAt(0,_,0),e.updateMatrixWorld();for(let u=0;u<U.length;u++){await w.breathe();let r=U[u];w.at=P+" shapes",F(()=>{U.forEach((D2)=>D2.layers.mask=D2===r?1:0),r.frustumCulled=!1,J.setRenderTarget(null),J.setScissorTest(!0),J.setScissor(0,0,0,0),J.setViewport(0,0,4,4),J.shadowMap.needsUpdate=q.now.shadows,J.render(A,e)}),U.forEach((D2,A2)=>{D2.layers.mask=g[A2][0]}),r.frustumCulled=g[u][1]}await w.breathe()}let _2={t:0,dt:0,real:0,d:0,near:0,energy:0,close:!1,phase:0.5,scroll:0,pointer:m,ray:Z,portrait:!1};function $2(O,X,_){return _2.t=O.t,_2.dt=X,_2.near=_?1:O.e,_2.energy=O.e,_2.close=_,_2.portrait=_&&O.rect&&O.rect.width<O.rect.height,_2.page=_&&B2?{stop:B2.from,next:B2.to,k:B2.k,depth:B2.depth}:null,_2}let B2=null;R.travel=(O)=>{B2=O};function R2(){S=innerWidth,j=innerHeight,z=v(),J.setPixelRatio(z),J.setSize(S,j,!1),p=!0}addEventListener("resize",R2),R2();let T2={x:0,y:0};function L2(O,X,_){Y.aspect=X.width/X.height;let U=Math.tan(Y.fov*Math.PI/360),N=Math.hypot(O.size.x,O.size.z*0.55),n=O.size.y+O.size.z*0.22,F=Math.max(n/2/U,N/2/(U*Y.aspect))*(_?1.08:1.12)+O.size.z*0.5,P=O.ex?.tilt??O.dots?.tilt??0.2,W={x:0,y:O.mid.y+Math.sin(P)*F,z:Math.cos(P)*F,tx:0,ty:O.mid.y,tz:0};if(_&&O.ex?.camera){for(let g in W)if(O.ex.camera[g]!==void 0)W[g]=O.ex.camera[g]}if(_&&B2){let g=B2.stops||O.ex?.stops;W=S0(W,typeof g==="function"?g(X.width<X.height):g,B2,O.size.y)}O.cam=O.cam&&O.camClose===_&&_&&!B?Object.fromEntries(Object.keys(W).map((g)=>[g,E2(O.cam[g],W[g],O.ease??1)])):W,O.camClose=_,j2(O,_)}function j2(O,X){let _=B?O.cam:f0(O.cam,T2.x*(X?0.13:0.16),T2.y*(X?0.07:0.09));L.set(_.x,_.y,_.z),b.set(_.tx,_.ty,_.tz),Y.position.copy(L),Y.lookAt(b),Y.updateProjectionMatrix(),Y.updateMatrixWorld()}let y2=(O,X)=>{m.set((O.clientX-X.left)/X.width*2-1,1-(O.clientY-X.top)/X.height*2)};function H2(O,X){if(!O.ex||!O.cam||!O.rect)return null;return y2(X,O.rect),Y.aspect=O.rect.width/O.rect.height,j2(O,!0),Z.setFromCamera(m,Y),Z.intersectObject(O.ex.hitArea||O.ex.group,!0).find((U)=>{if(O.ex.hitArea)return!0;for(let N=U.object;N&&N!==O.holder;N=N.parent)if(!N.visible)return!1;return!0})||null}let k=J.getContext(),V={x:0,y:0,l:0,b:0,w:0,h:0};function E(O,X){let _=R.items.find((n)=>n.seen&&n.rect&&O>=n.rect.left&&O<n.rect.left+n.rect.width&&X>=n.rect.top&&X<n.rect.top+n.rect.height);if(!_)return null;let U=_.rect,N=V;return N.l=Math.max(0,Math.round(U.left*z)),N.b=Math.max(0,Math.round((j-U.top-U.height)*z)),N.w=Math.min(Math.round(S*z)-N.l,Math.round(U.width*z)),N.h=Math.min(Math.round(j*z)-N.b,Math.round(U.height*z)),N.x=Math.min(N.w-1,Math.max(0,Math.round(O*z)-N.l)),N.y=Math.min(N.h-1,Math.max(0,Math.round((j-X)*z)-N.b)),N.w>0&&N.h>0?N:null}R.over=(O,X,_=5)=>{let U=E(O,X);if(!U)return!1;let N=new Uint8Array(U.w*4),n=new Uint8Array(U.h*4);return k.bindFramebuffer(k.FRAMEBUFFER,null),k.readPixels(U.l,U.b+U.y,U.w,1,k.RGBA,k.UNSIGNED_BYTE,N),k.readPixels(U.l+U.x,U.b,1,U.h,k.RGBA,k.UNSIGNED_BYTE,n),v2(N,n,U.x,U.y,_*z)};let K={buf:k.createBuffer(),px:new Uint8Array(0),sync:null,x:0,y:0,w:0,on:!1},i=(O)=>{if(O!==K.on)K.on=O,document.body.classList.toggle("over",O)};function h(){if(K.sync){if(k.clientWaitSync(K.sync,0,0)===k.TIMEOUT_EXPIRED)return;k.deleteSync(K.sync),K.sync=null,k.bindBuffer(k.PIXEL_PACK_BUFFER,K.buf),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,K.px),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),i(y.on&&v2(K.px.subarray(0,K.w*4),K.px.subarray(K.w*4),K.x,K.y,5*z))}if($%4)return;let O=y.on?E(y.x,y.y):null;if(!O)return i(!1);let X=(O.w+O.h)*4;if(k.bindFramebuffer(k.FRAMEBUFFER,null),k.bindBuffer(k.PIXEL_PACK_BUFFER,K.buf),K.px.length!==X)K.px=new Uint8Array(X),k.bufferData(k.PIXEL_PACK_BUFFER,X,k.STREAM_READ);K.w=O.w,K.x=O.x,K.y=O.y,k.readPixels(O.l,O.b+O.y,O.w,1,k.RGBA,k.UNSIGNED_BYTE,0),k.readPixels(O.l+O.x,O.b,1,O.h,k.RGBA,k.UNSIGNED_BYTE,O.w*4),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),K.sync=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0),k.flush()}R.bind=(O,X,_,U)=>{let N=null;O.addEventListener("pointerdown",(F)=>{let P=X();if(!P?.holder){N={v:P,x:F.clientX,y:F.clientY,m:0};return}let W=null;if(_)W=H2(P,F);if(N={v:P,h:W,x:F.clientX,y:F.clientY,m:0},W||!_)try{O.setPointerCapture(F.pointerId)}catch{}if(W)P.ex.grab?.(W)}),O.addEventListener("pointermove",(F)=>{let P=X();if(!P?.holder)return;if(N){let W=F.clientX-N.x,g=F.clientY-N.y;N.x=F.clientX,N.y=F.clientY,N.m+=Math.abs(W)+Math.abs(g);let e=_?H2(P,F):null;if(!(N.h&&P.ex?.drag?.(W,g,Z,e)))P.spin+=W*0.008,P.vel=W*0.008}else if(_&&F.pointerType==="mouse"){let W=H2(P,F);P.ex?.hover?.(W),O.style.cursor=W?P.ex.cursor||"grab":""}});let n=(F)=>{let P=N;if(N=null,!P)return;if(P.v?.ex&&_){if(F.type==="pointerup"&&P.m<7&&P.h)P.v.ex.tap?.(P.h);P.v.ex.release?.()}if(!_&&F.type==="pointerup"&&P.m<7&&R.over(F.clientX,F.clientY,F.pointerType==="mouse"?5:14))U?.()};O.addEventListener("pointerup",n),O.addEventListener("pointercancel",n),O.addEventListener("pointerleave",()=>{if(!N)X()?.ex?.hover?.(null)})},addEventListener("pointermove",(O)=>{y.x=O.clientX,y.y=O.clientY,y.on=!0,y.mouse=O.pointerType==="mouse"},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{y.on=!1,y.x=-1e5}),R.open=(O,X)=>{let _=R.items[O];if(R.close>=0&&R.close!==O)R.items[R.close].ex?.sleep?.();if(R.close=O,R.closeEl=X,_.from=_.rect||X.getBoundingClientRect(),_.zoom=B?1:0,_.cam=null,_.state==="waiting")F2(_);_.dots?.finer(),p=!0},R.shut=()=>{let O=R.items[R.close];if(O)O.ex?.release?.(),O.ex?.hover?.(null),O.ex?.sleep?.(),O.cam=null;R.close=-1,B2=null,p=!0};function O2(O,X,_,U){let N=_?1:O.e,n=_?1:$0(N)*(B?0.25:1),F=U*n,P=O.ex;O.t+=F,O.rect=X,O.grow=Math.min(1,O.grow+U/0.9);let W=P&&c.has(O.i);if(O.fin=O.dots?q2(O.fin+U/(B?0.01:0.9)*(W?1:-1)):P?1:0,O.body.visible=!!P&&O.fin>0,O.dots)O.dots.pts.visible=O.fin<1,O.dots.U.uOut.value=O.fin;let g=B?0:1,e=O.t*0.9+O.i*1.7,u=(P?.yaw??O.dots?.yaw??-0.32)+g*Math.sin(e*0.42)*0.2;if(O.spin+=O.vel,O.vel*=Math.exp(-U*4),!_||P?.settle!==!1)O.spin*=Math.exp(-U*0.5);if(P?.turn){if(P.turn.rotation.y=O.spin,O.pivot.rotation.y=_?0:u,O.dots)O.dots.pts.rotation.y=O.spin}else O.pivot.rotation.y=O.spin+(_?0:u);if(O.pivot.rotation.z=g*(_?0.2:1)*Math.sin(e*0.6)*0.02,O.pivot.rotation.x=g*(_?0:1)*Math.sin(e*0.5+1)*0.025,O.pivot.position.y=g*(_?0.35:1)*Math.sin(e)*O.size.y*0.018,O.holder.scale.setScalar(n0(0,1,O.grow)*(1+0.05*(_?0:N))),O.ease=1-Math.exp(-U*(B2?6:3.5)),L2(O,X,_),m.set((y.x-X.left)/X.width*2-1,1-(y.y-X.top)/X.height*2),Z.setFromCamera(m,Y),O.body.visible){let S2=$2(O,F,_);S2.real=U,P.update?.(S2)}if(O.dots?.pts.visible)O.dots.frame(U,X.height*z/(2*Math.tan(Y.fov*Math.PI/360)),Z.ray,y.on?_?0.8:N:0,B);let r=(S2,H1)=>((H1?Math.ceil(S2*z-0.02):Math.floor(S2*z+0.02))+0.01)/z,D2=r(X.left),A2=r(j-X.top-X.height),G0=r(X.left+X.width,!0)-D2,V0=r(j-X.top,!0)-A2;if(_)Y.setViewOffset(X.width,X.height,-X.left,-X.top,S,j),J.setViewport(0,0,S,j),J.setScissor(0,0,S,j);else J.setViewport(D2,A2,G0,V0),J.setScissor(D2,A2,G0,V0);if(J.clear(),O.holder.visible=!0,q.now.shadows&&O.body.visible)J.shadowMap.needsUpdate=!0;if(J.render(A,Y),_)Y.clearViewOffset();O.holder.visible=!1,O.owed=0}function G2(O){let X=Math.min(0.06,(O-l)/1000);if(l=O,$++,J.info.reset(),J.setScissorTest(!0),scrollY!==M2)M2=scrollY,p=!0;if(p)J.setViewport(0,0,S,j),J.setScissor(0,0,S,j),J.clear();let _=p;p=!1;let U=R.items.filter((F)=>F.state==="loading").length;{let F=y.on&&y.mouse&&!B,P=Math.min(1,X*3);T2.x+=((F?q2(y.x/S*2-1,-1,1):0)-T2.x)*P,T2.y+=((F?q2(y.y/j*2-1,-1,1):0)-T2.y)*P}if($%15===1||_)c=j0(R.items,R.close,q.now.models);if(R.close>=0){let F=R.items[R.close];if(F.holder){let P=F.from,W=R.closeEl.getBoundingClientRect();F.zoom=Math.min(1,F.zoom+X/0.7);let g=1-Math.pow(1-F.zoom,3),e=F.zoom<1?{left:E2(P.left,W.left,g),top:E2(P.top,W.top,g),width:E2(P.width,W.width,g),height:E2(P.height,W.height,g)}:W;if(F.zoom<1)J.setViewport(0,0,S,j),J.setScissor(0,0,S,j),J.clear(),p=!0;if(F.e=1,e.width>4)O2(F,e,!0,X)}}else for(let F of R.items){let P=F.el.getBoundingClientRect(),W=P.bottom>-40&&P.top<j+40&&P.width>4;if(!F.holder){F.seen=W;continue}if(F.owed+=X,!W){if(F.seen)F.ex?.sleep?.();F.seen=!1;continue}let g=!F.seen;F.seen=!0;let e=y.on?N0(y.x-P.left-P.width/2,y.y-P.top-P.height/2,Math.min(P.width,P.height)):0;if(F.e+=(e-F.e)*Math.min(1,X*6),F.e<0.002)F.e=0;let u=F.dots&&(F.ex&&c.has(F.i)?F.fin<1:F.fin>0||F.dots.U.uIn.value<1);if(_||g||u||F.grow<1||L0(F.i,$,F.e,q.now.turns))O2(F,P,!1,Math.min(0.12,F.owed))}if(R.close<0)h();if(R.calls=J.info.render.calls,R.tris=J.info.render.triangles,!U&&$>12){let F=R.close>=0?null:R.items.filter((P)=>P.state==="waiting"&&(P.seen||q.now.models>99&&P.el.getBoundingClientRect().top<j*1.6)&&c.size&&(q.now.models>99||c.has(P.i))).sort((P,W)=>W.e-P.e||P.i-W.i)[0];if(F)F2(F)}if(q.now.models<99){for(let F of R.items)if(F.seen&&!c.has(F.i))F.dots?.finer()}let N=O-H,n=w.take();if($>60&&q.feed(U?N-n>45?N-n:16:N))C.shadow.intensity=q.now.shadows?1:0,R2();H=O,D?.(X)}R.run=()=>J.setAnimationLoop(G2),R.info=()=>({calls:R.calls,tris:R.tris,dpr:+z.toFixed(2),level:q.level,sketches:R.items.filter((O)=>O.dots).length,ready:R.items.filter((O)=>O.ex).length,failed:R.items.filter((O)=>O.state==="failed").map((O)=>O.project.id)});let J2=(O)=>O.state==="failed"||O.ex&&(O.fin>=1||!c.has(O.i))&&O.grow>=1||O.state==="waiting"&&q.now.models<99&&!!O.dots&&O.grow>=1;return R.settled=()=>$>20&&S===innerWidth&&j===innerHeight&&(R.close>=0?R.items[R.close].zoom>=1&&J2(R.items[R.close]):R.items.every((O)=>J2(O)||!O.seen&&O.state!=="loading"&&O.el.getBoundingClientRect().top>=j*1.6)),R.redraw=()=>p=!0,R}function J1(I,M,{damp:B=0.985,speed:D=0.24}={}){let J=new Float32Array(I*M),A=new Float32Array(I*M);return{w:I,h:M,get field(){return J},press(C,T,Y,Z){let L=C*I,b=T*M,x=Math.ceil(Y*2.5);for(let f=Math.max(1,b-x|0);f<Math.min(M-1,b+x);f++)for(let q=Math.max(1,L-x|0);q<Math.min(I-1,L+x);q++){let v=((q-L)**2+(f-b)**2)/(Y*Y);if(v<6)J[f*I+q]-=Z*Math.exp(-v)}},step(){for(let C=1;C<M-1;C++)for(let T=1,Y=C*I+1;T<I-1;T++,Y++)A[Y]=(2*J[Y]-A[Y]+D*(J[Y-1]+J[Y+1]+J[Y-I]+J[Y+I]-4*J[Y]))*B;[J,A]=[A,J]},energy(){let C=0;for(let T=0;T<J.length;T++)C+=J[T]*J[T];return C}}}var m2=15,N1=4,b2={ramp:[..." .`-,:~=+≈*oO%#"],edge:[..."_/|\\"]},A1=[...b2.ramp,...b2.edge].join(""),W2=A1+Array.from({length:95},(I,M)=>String.fromCharCode(32+M)).filter((I)=>!A1.includes(I)).join(""),x1=Object.fromEntries(["/\\","()","[]","<>","{}"].flatMap(([I,M])=>[[I,M],[M,I]])),i2=(I)=>{let M=I.replace(/^\n|\n *$/g,"").split(`
`),B=Math.max(...M.map((D)=>D.length));return M.map((D)=>D.padEnd(B))},h1=(I)=>i2(I).map((M)=>[...M].reverse().map((B)=>x1[B]||B).join("")).join(`
`),G=String.raw,U2=(...I)=>I.map((M)=>({f:[M]})),Q=(I,M={})=>({f:[I],...M}),s=(I,M,...B)=>({f:B,every:I,seq:M}),C1=G`
      ___    /
     /   \  /
    /  :  \/
    |  : [#]
   /   : / \
   |   :/  |
  /    o    \
  |_________|
 [___________] `,y1=G`
       |
     /-|-\
    /  |  \
    | [#] |
   /   |   \
   |   |   |
  /    o    \
  |_________|
 [___________] `,J0=G`
    __________
   |##########|
   |          |
   |          |
 @@|        @@|
@@@'       @@@' `,w1=G`
   |\
   | \
   |  )
   | /
 @@|
@@@' `,A0=G`
   |
   |
   |
 @@|
@@@' `,u2=G`
 |\
 | )
@| `,i1=G`
  | |
--|-|-
--|-|-
  | | `,g1=G`
   |     |
   |     |
   |     |
   |     |
    \___/
      |
      |
      O    `,n1=G`
   |     |
 ( |     | )
(( |     | ))
 ( |     | )
    \___/
      |
      |
      O    `,p1=[0,1,2,3].map((I)=>[1,2,3,4].map((M,B)=>B===I?`[${M}]`:` ${M} `).join("")),t1=(I)=>[" "+"_".repeat(27)+" ","|  |#| |#|  |  |#| |#| |#|  |","|  |#| |#|  |  |#| |#| |#|  |","|   |   |   |   |   |   |   |","|"+[0,1,2,3,4,5,6].map((M)=>M===I?"@@@":"___").join("|")+"|"].join(`
`),X1=(I)=>[" ___________ ","|  |#| |#|  |","|  |#| |#|  |","|   |   |   |","|"+[0,1,2].map((M)=>M===I?"@@@":"___").join("|")+"|"].join(`
`),c1=G`
                __.
           __.-' /
      __.-'     /
  _.-'_________/___
 |__|______________)
 '--'|      |     |
     |      |     |
     o      o     o `,l1=G`
----------|\-----------|---
----|-----|-)----------|---
----|-----|----@|----@@|---
--@@|---@@|-----|----------
----------------|---------- `,s1=G`
     .-.
     | |
     |/
    /|
  .' |_
 /  /| \
|  ( |  |
 \  '| /
  '--|'
     |
  (@_/ `,o1=G`
  .--.
 /    \  o
(@)    |
       |  o
      /
    .'
 _.'       `,v1=G`
  __  __
 / _|/ _|
| |_| |_
|  _|  _|
|_| |_|   `,d1=G`
          ___---
   ___----
<--
   '''----___
             --- `,a1=G`
   .---.
 .'     '.
/    o    \ `,r1=G`
||--3--------|\--------|---||
||-----|-----|-)-------|--o||
||--4--|-----|-------@@|---||
||-----|---@@|------------o||
||---@@|-------------------|| `,e1=G`
||
||o
||o
|| `,II=G`
        |=|
       /===\
      /     \
     /=======\
    /         \
   /===========\
  /             \
 /===============\ `,Z1=G`
        .--.
   .---'    '--.
 .'             '.
(                 )-.
 '--.___.-----.____) `,OI=G`
  .-.
.(   )-.
'-.___.-' `,_1=G`
  |
--*--
  | `,DI=G`
        *



*
               *
            .

       * `,MI=G`
    _.-.
  .' .'
 /  /
|  |
 \  \
  '. '.
    '-.- `,BI=G`
   ____         oo
  |_[]_|   _    ||
   |  |___( )___||_
   |  |            )
  _|__|____________|_
 =(O)=(O)==(o)==(o)==\  `,JI=["(o)     (o)","(-)     (-)"],AI=[G`
     .-.
     '-'

 ___     ___
|   |   |   |
|   |   |   |
|   '---'   |
|___________| `,G`
    .---.
    |   |
    '---'
 ___     ___
|   |   |   |
|   |   |   |
|   '---'   |
|___________| `,G`



 ___.---.___
|   |###|   |
|   |###|   |
|   '---'   |
|___________| `],CI=[G`

     ____
     \  /
      \/
 __        __
|  \      /  |
|   \    /   |
|    \  /    |
|_____\/_____| `,G`
   ________
   \      /
    \    /
     \  /
 __   \/   __
|  \      /  |
|   \    /   |
|    \  /    |
|_____\/_____| `,G`




 ____________
|  \######/  |
|   \####/   |
|    \##/    |
|_____\/_____| `],XI=G`
   .---.
 .'     '.
|         |
|         |
 '.     .'
   '---'   `,ZI=G`
 _______________
|    .-----.    |
|  .'       '.  |
|  |         |  |
|  '.       .'  |
|    '-----'    |
|_______________| `,C0=G`
   /\
  /  \
 /    \
/______\ `,F1=(I)=>"+"+"---+".repeat(I),_I=(I,M="")=>"|"+[...I].map((B,D)=>M.includes(D)?`(${B})`:` ${B} `).join("|")+"|",FI=(I)=>["FOUR","SPEL","LAIN","WORD"].flatMap((M,B)=>[F1(4),_I(M,I[B])]).concat(F1(4)).join(`
`),QI=(I)=>`.---.
| ${I} |
'---'`,Q1=G`
  _____
 /     \__________
|                 |
|-----------------|
|                 |
|                 |
|_________________| `,KI=G`
      _.---._
   .-'   |   '-.
  /      |      \
 |       |       |
 |       '-------|
  \     /       /
   '-._/     _.'
       '---''    `,TI=G`
 ________
|        |\
|  0110  |_\
|  1001     |
|  0111     |
|  1010     |
|___________| `,YI=G`
     ___
 ___[___]___
[___________]
 | |  |  | |
 | |  |  | |
 | |  |  | |
 |_|__|__|_| `,PI=[10,8,6,4,2].map((I)=>`[${"#".repeat(I)}${".".repeat(10-I)}]`),K1=G`
  _____
 / ___ \
|_/   \ |
     / /
    / /
   |_|
    _
   (_)    `,RI=G`
            /
           /
          /
 \       /
  \     /
   \   /
    \_/   `,T1=(I,M)=>`.----------------.
| ${I}  ----------- |
|    ----------- |
|    ------      |
|                |
| ${M} |
'----------------'`,GI=(I)=>[0,1,2].map((M)=>`[${M<I?"x":" "}] ${["-------","----------","-----"][M]}`).join(`
`),Y1=G`
            .--.
           /\  /
          /  \/
         /   /
        /   /
       /   /
      /   /
     /   /
    /\  /
   /  \/
  /.-'
 '           `,VI=G`
 ___________
|           |\
|  ~~~~~~~  |_\
|  ~~~~~~~~~~  |
|  ~~~~~~~~    |
|  ~~~~~~~~~   |
|  ~~~~        |
|______________| `,zI=G`
 __________________
|            \ | / |
|    /\      -(_)- |
|   /  \     / | \ |
|  /____\          |
|  | [] |   ~~~~~  |
|  |____|  ~~~~~~~ |
|__________________| `,NI=G`
 ___________________
|___|_|_____________\__
|___|_|_____________/--' `,$I=["~","~~e","~~eee","~~eeeee~","~~eeeee~~oO","~~eeeee~~oOo~~"],LI=G`
  .-.
  |=|
  |=|
( '-' )
 '-.-'
  _|_ `,P1=G`
    .
   / \
  /   \
 /     \
|       |
 \     /
  '---'   `,X0=G`
 .
( )
 ' `,EI=G`
   _     _
  / )   ( \
  \ '\ /' /
   '--Y--'
      |
  .---'---.
  \_______/
   |     |
   |_____| `,R1=G`
  _   _
 ( \ / )
  '-Y-'
    |
 .,_|_,. `,UI=G`


    ,
    |
 .,_|_,. `,WI=G`
          __..
      _.-'  /|
    .'   / / |
   /   / /  /
  |  / /  .'
  |/_/__.'
  /
 / `,jI=G`
     __|__
  ______|____
 |___        \
     '---.   |
         |___| `,HI=[1,2,3,0].map((I)=>[...i2(jI),...[1,2,3].map((M)=>" ".repeat(11)+(M===I?M===1?"'":"o":" "))].join(`
`)),G1=G`
     +----------+
    /|         /|
   / |        / |
  +----------+  |
  |  |       |  |
  |  +-------|--+
  | /        | /
  |/         |/
  +----------+   `,SI=G`
 +------------------+
 |\                /|
 | \              / |
 |  +------------+  |
 |  |            |  |
 |  |            |  |
 |  +------------+  |
 | /              \ |
 |/                \|
 +------------------+ `,fI=G`
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o `,V1=[G`
  \ | /
 -- * --
  / | \ `,G`
   .:.
  -:*:-
   ':'   `],qI=[G`
                      '
 _______________    '  .
(_______________)====--*
                     . '  `,G`
                       .
 _______________     . '
(_______________)====--*
                    '  .  `],uI=["o=::::::::::=o","o=**********=o"],z1=(I)=>` .${"-".repeat(I.length+2)}.
(  ${I}  )
 '--. .${"-".repeat(I.length-3)}'
    |/`,bI=G`
 ____   ____
|    | |    |
|_   | |_   |
  /  /   /  /
 /__/   /__/  `,mI=G`
      _
    .' '.
   /     \
   |     |
   |     |
  /       \
 '---------'
      O      `,kI=G`
      _
  ( .' '. )
 ( /     \ )
   |     |
   |     |
  /       \
 '---------'
       O     `,xI=[G`
|
|- - - - - - - - - -
|
|      _      __
|_/\__/ \_/\_/  \___
+------------------- `,G`
|               /\
|- - - - - - - /- \-
|             /    \
|      _     /
|_/\__/ \_/\/
+------------------- `],k2={steady:{ramp:[" ",".","'","`'","-",":",";","|","!","1234","1234","d&b&","dbqp","#b#b","@"],edge:["_","/","|","\\"],big:[s(0.357,[0,1,2,1],C1,y1,h1(C1)),Q(J0),s(0.8,[0,1],g1,n1),Q(w1),Q(A0)],small:[s(0.714,[0,1,2,3],...p1),Q(u2),Q(i1),Q(A0),Q(u2)]},pianoroom:{ramp:[" ",".","'","-","_",":","=","|:|:","|!|!","|'|'","| | ","|#| ","|#|#","H","#"],edge:["_","/","|","\\"],big:[s(0.5,[7,0,2,4,7,5,4,2],...[0,1,2,3,4,5,6,7].map(t1)),Q(c1),Q(l1),s(0.6,[3,0,1,2,1],...[0,1,2,3].map(X1)),Q(J0)],small:[Q(u2),Q(A0),s(0.6,[3,2,3,0],...[0,1,2,3].map(X1)),Q(u2)]},compositions:{ramp:[" ",".","'","-","-","~",":","=","rit.","poco","dim.","mp-p","mfmf","ff","#"],edge:["_","/","|","\\"],big:[Q(s1),Q(r1),Q(v1),Q(o1),Q(d1),Q(J0)],small:[...U2("rit.","a tempo","cresc.","dolce","pp","sfz","D.C. al Fine"),Q(a1),Q(u2),Q(e1)]},livepad:{ramp:[" ",".","'","`","-","~",",~","~s~c","c~s~","eeee","eses","oeoe","S&S&","&","@"],edge:["_","/","|","\\"],big:[Q(Y1),Q(VI),Q(zI),Q(NI),Q(Y1),Q(LI)],small:[s(0.45,[0,1,2,3,4,5,5,5,5],...$I.map((I)=>I.padEnd(14))),...U2("~~oOo~~","eeeeee~","x o x"),Q(C0)]},"down-the-line":{band:[0,0.42],ramp:[" ",".","'","`","-",":","~","=","-=-=","=|=|","=H=H","x","X","H","#"],edge:["_","/","=","\\"],big:[Q(MI,{once:!0}),Q(DI,{once:!0}),Q(Z1),Q(II),Q(BI,{once:!0}),Q(Z1)],small:[{...s(0.22,[...Array(14).fill(0),1,0,1,...Array(11).fill(0)],...JI),once:!0},Q(_1),Q("*"),Q("+"),Q(OI),Q(_1),Q("*"),Q(".")]},"just-fits":{ramp:[" ",".","'","-",",",":","^","<>","[]","()","<>[]","()<>","o","O","@"],edge:["_","/","|","\\"],big:[s(0.9,[0,1,2,2],...AI),s(1.1,[0,1,2,2],...CI),Q(ZI),Q(XI),Q(C0)],small:[Q(C0),...U2("[]","()","/\\","<>"),Q(`.---.
|   |
'---'`),Q(`.-.
'-'`)]},fourspell:{ramp:[" ",".","'","-","-",":","i","tile","line","word","spel","four","PLAY","WORD","M"],edge:["_","/","|","\\"],big:[s(0.7,[0,1,2,3,4,4,4],...[["","","",""],["","","","0"],["","","","01"],["","","","012"],["","","","0123"]].map(FI)),Q(`.---.---.---.
| J | O | T |
'---'---'---'`),Q(`[W]--[O]--[R]
             \\
             [D]`),Q(`.---.---.
| W | E |
'---'---'`)],small:["Q","A","Z","E","R","S","O","T"].map((I)=>Q(QI(I)))},reclaim:{ramp:[" ",".","'","-","-",":","=","0110","1001","0110","1101","0010","0B0B","8","#"],edge:["_","/","|","\\"],big:[Q(Q1),Q(KI),Q(TI),Q(YI),Q(Q1)],small:[s(0.6,[0,1,2,3,4,4,4],...PI),...U2("01101001","11000110","KB","MB","GB","TB","/..")]},byoself:{ramp:[" ",".","'","-","-",":",";","?","?:?;","yes?","no? ","ask?","YES?","&","#"],edge:["_","/","|","\\"],big:[s(1.1,[0,0,1,1],T1("?","[yes]    [no] "),T1("v","[YES]     no  ")),Q(K1),Q(RI),s(0.9,[0,1,2,3,3,3],...[0,1,2,3].map(GI)),Q(K1)],small:[...U2("yes?","no?","[?]","[x]","??","or ...?"),Q("?")]},plants:{ramp:[" ",".","'","`",",",":","~",",'","v","vYvy","yvYv","o","oOo0","0","@"],edge:["_","/","|","\\"],big:[Q(EI),Q(P1),Q(WI),s(0.5,[0,1,2,3],...HI),Q(P1)],small:[s(1.5,[0,1,1,1,1],UI,R1),Q(X0),Q(X0),Q(R1),Q(X0)]},filament:{ramp:[" ",".","'","-","-",":","~","=","-=-=","+-+-","o--o","*-*-","*","%","#"],edge:["_","/","|","\\"],big:[Q(SI),Q(fI),Q(G1),s(0.3,[0,1],...qI),Q(G1)],small:[s(0.25,[0,1,0,0,1],...V1),s(1.2,[0,1,1],...uI),s(0.4,[0,1,1],...V1),Q("o---o"),Q("*")]},talks:{ramp:[" ",".","'","-","-",":","=","+","200 ","p99 ","99.9","404 ","503 ","!","#"],edge:["_","/","|","\\"],big:[s(0.28,[0,1,0,1,0,1,0,0,0,0,0,0],mI,kI),s(1.8,[0,1],...xI),Q(bI),Q(z1("99.9%")),Q(z1("200 OK"))],small:[s(0.5,[0,1],"(!)","( )"),...U2("99.95%","p99","5xx","200 OK","...")]}};function _0(I){let M=new Float32Array(76);return[...I.ramp,...I.edge].forEach((B,D)=>{let J=[...B];for(let A=0;A<4;A++)M[D*4+A]=W2.indexOf(J[A%J.length])}),M}function hI(I,M=0,B=0){let D=i2(I);M=Math.max(M,D[0].length),B=Math.max(B,D.length);let J=(Z,L)=>D[L]?.[Z]??" ",A=new Uint8Array(M*B),C=[],T=(Z,L)=>{if(Z>=0&&L>=0&&Z<M&&L<B&&!A[L*M+Z]&&J(Z,L)===" ")A[L*M+Z]=1,C.push(Z,L)};for(let Z=0;Z<M;Z++)T(Z,0),T(Z,B-1);for(let Z=0;Z<B;Z++)T(0,Z),T(M-1,Z);while(C.length){let Z=C.pop(),L=C.pop();T(L+1,Z),T(L-1,Z),T(L,Z+1),T(L,Z-1)}let Y=[];for(let Z=0;Z<B;Z++)for(let L=0;L<M;L++)if(!A[Z*M+L])Y.push(L,Z,W2.indexOf(J(L,Z)));return Y}function yI(I,M,B){let D=M+4,J=new Uint8Array(D*(B+2)),A=[];for(let C=0;C<I.length;C+=3)J[(I[C+1]+1)*D+I[C]+2]=1;for(let C=0;C<B+2;C++)for(let T=0;T<D;T++){if(J[C*D+T])continue;let Y=!1;for(let Z=-1;Z<=1&&!Y;Z++)for(let L=-2;L<=2;L++)if(C+Z>=0&&C+Z<B+2&&T+L>=0&&T+L<D&&J[(C+Z)*D+T+L]){Y=!0;break}if(Y)A.push(T-2,C-1)}return A}var g2=254,Z0=new Map;function $1(I){if(!Z0.has(I)){let M=I.f.map(i2),B=Math.max(...M.map((A)=>A[0].length)),D=Math.max(...M.map((A)=>A.length)),J=I.f.map((A)=>hI(A,B,D));Z0.set(I,{w:B,h:D,frames:J,calm:J.map((A)=>yI(A,B,D)),seq:I.seq||[0],every:I.every||1,once:!!I.once})}return Z0.get(I)}var wI=Math.PI*2,F0=(I,M,B)=>Math.min(B,Math.max(M,I)),L1=(I,M,B)=>I.x-B<M.x+M.w&&M.x-B<I.x+I.w&&I.y-B<M.y+M.h&&M.y-B<I.y+I.h;function E1(I,{random:M=Math.random,still:B=!1}={}){let D=[],J=I.band||[0,1],A=0,C=0,T=[],Y=null,Z=0,L={big:0,small:0},b=!0,x=()=>{let z=A*C*(J[1]-J[0]);return{big:F0(Math.round(z/1300),2,12),small:F0(Math.round(z/1100),3,14)}},f=(z)=>z.x<1||z.y<1||z.x+z.w>A-1||z.y+z.h>C-1||T.some((S)=>L1(z,S,1));function q(z,S){let j=null,$=-1e9;for(let H=0;H<40;H++){let l={x:Math.floor(M()*(A-z+1)),y:Math.floor(C*J[0]+M()*(C*(J[1]-J[0])-S+1)),w:z,h:S};if(f(l)||D.some((m)=>L1(l,m,3)))continue;let p=l.x+z/2,M2=l.y+S/2,y=40;for(let m of D)y=Math.min(y,Math.hypot(p-m.x-m.w/2,(M2-m.y-m.h/2)*1.75));if(Y)y-=160*Math.max(0,1-Math.hypot((p-Y.x)/Y.rx,(M2-Y.y)/Y.ry));if(y>$)$=y,j=l}return j}function v(z){let S=I[z];for(let j=0;j<S.length;j++){let $=$1(S[L[z]++%S.length]);if($.once&&D.some((l)=>l.d===$))continue;let H=q($.w,$.h);if(!H)continue;return D.push({...H,kind:z,d:$,ox:0,oy:0,s:b||B?1:0,age:0,life:16+M()*30,drift:(M()<0.5?-1:1)*(0.12+M()*0.2),beat:M()*9,going:!1}),!0}return!1}let I2=()=>{let z=x();for(let S of["big","small"])for(let j=D.filter(($)=>$.kind===S).length;j<z[S];j++)if(!v(S))break};return{items:D,lay(z,S,j,$){let H=z!==A||S!==C;if(A=z,C=S,T=j,Y=$,H)D.length=0,b=!0;if(b)I2(),b=!1},step(z,S){for(let j=D.length-1;j>=0;j--){let $=D[j];if($.age+=z,$.beat+=z,!B){$.x+=$.drift*z;let H=S($.x+$.w/2,$.y+$.h/2)*wI,l=$.kind==="big"?1:0.7,p=Math.sin(H)*1.5*l,M2=-Math.cos(H)*1.25*l;if(Math.abs(p-$.ox)>0.7)$.ox=Math.round(p);if(Math.abs(M2-$.oy)>0.7)$.oy=Math.round(M2);if($.age>$.life)$.going=!0}if(f($))$.going=!0;if($.s=F0($.s+($.going?-z/1.1:z/1.6),0,1),$.going&&$.s<=0)D.splice(j,1)}if((Z-=z)<0)Z=0.7,I2()},write(z,S,j=A){for(let $ of D){let H=$.d,l=B?H.seq[0]:H.seq[Math.floor($.beat/H.every)%H.seq.length],p=H.frames[l],M2=H.calm[l],y=Math.round($.x)+$.ox,m=Math.round($.y)+$.oy,R=Math.round($.s*255);for(let t=0;t<p.length;t+=3){let a=y+p[t],w=m+p[t+1];if(a<0||w<0||a>=A||w>=C||S&&!S(a,w))continue;let c=(w*j+a)*2;z[c]=p[t+2]+1,z[c+1]=R}for(let t=0;t<M2.length;t+=2){let a=y+M2[t],w=m+M2[t+1];if(a<0||w<0||a>=A||w>=C||S&&!S(a,w))continue;let c=(w*j+a)*2;if(!z[c])z[c]=g2,z[c+1]=R}}}}}var Q2=m2+N1,iI=`#version 300 es
precision highp float; out vec4 o;
uniform vec2 uRes, uCell; uniform float uT, uGlow; uniform vec3 uCur; uniform sampler2D uAtlas, uSim, uQuiet, uArt;
uniform vec4 uLut[${Q2*2}], uRing; uniform vec2 uSheet; uniform float uFloat;   // letters of the old sea, then the new; where the change started, how far it has spread, whether it is on; the atlas in letters; are there drawings
float hash(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
vec3 nacre(float t){ return .62+.2*cos(6.2831*(t*vec3(1.,.93,.86)+vec3(.02,.30,.56))); }
// how far along its roll the water is, at a place on the screen
float roll(vec2 q, float asp){
  float t=clamp((q.y+.05)/1.05,0.,1.), dist=1./(t*.95+.30), x=(q.x-.5)*asp*dist, z=dist*2.6;
  return z*3.1+uT*.5+x*.9+noise(vec2(x*1.25+3.,uT*.04))*4.6+noise(vec2(x*3.1+9.,z*.6+uT*.07))*1.7;
}
void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y), cell=floor(px/uCell), c=(cell+.5)*uCell, uv=c/uRes;
  float asp=uRes.x/uRes.y; vec2 toCur=(uv-uCur.xy)*vec2(asp,1.); float dc=length(toCur);
  // the water gives way round the cursor
  float hole=uCur.z*exp(-dc*dc/.010); vec2 q=uv-(toCur/max(dc,1e-3))*hole*.055/vec2(asp,1.);
  float sim=(texture(uSim,uv).r-.50196)*2.8; sim*=smoothstep(.012,.05,abs(sim));
  float t=clamp((q.y+.05)/1.05,0.,1.), dist=1./(t*.95+.30), x=(q.x-.5)*asp*dist, z=dist*2.6;
  float r0=roll(q,asp), ph=r0/6.2831+sim*.45, id=floor(ph), p=1.-fract(ph);
  vec2 along=vec2(roll(q+vec2(.004,0.),asp)-r0,(roll(q+vec2(0.,.004*asp),asp)-r0));   // which way the front faces here
  float broken=smoothstep(.30,.62,noise(vec2(x*.8+id*7.7,uT*.05+id)));
  float lace=noise(vec2(x*7.,p*9.+uT*.25))*.65+noise(vec2(x*17.,p*22.))*.35;
  float face=smoothstep(0.,.035,p)*exp(-p*9.), trail=smoothstep(.03,.1,p)*exp(-p*3.6)*smoothstep(.42,.72,lace+.18*(1.-p));
  float swell=pow(.5+.5*cos(6.2831*p),2.)*.16;
  float I=(face*1.15+trail*.8)*(.22+.78*broken)+swell+.07*noise(cell*.37+uT*.12);
  // the edge of the sea on the sand
  float shore=.86+.055*sin(uT*.21)+.05*(noise(vec2(uv.x*3.2,uT*.06))-.5)+.012*sin(uv.x*31.+uT*.5), e=q.y-shore;
  float foam=exp(-pow(e/.013,2.))+.45*exp(-pow((e+.03)/.02,2.))*noise(cell*.6+uT*.3);
  float sand=step(.0,e)*(.10*step(.86,hash(cell))+.16*noise(vec2(uv.x*42.,uv.y*30.))*exp(-e*14.));
  I=mix(I,0.,smoothstep(-.012,.012,e))+foam*.72+sand;
  I*=.55+.45*smoothstep(-.02,.16,uv.y); I+=abs(sim)*.55; I*=1.-.8*hole;
  float quiet=texture(uQuiet,uv).r; I*=1.-.86*quiet;
  float shimmer=noise(uv*vec2(2.1*asp,2.1)+vec2(uT*.035,-uT*.028));
  I=clamp(I*(.82+.36*shimmer)+(hash(cell+floor(uT*2.5))-.5)*.035,0.,1.);
  float g=floor(I*${m2-0.01});
  float lean=-along.x/min(along.y,-1e-4);                                       // slope of the front, up to the right is positive
  if(p<.085&&broken>.2&&e<-.02&&hole<.5&&I>.12) g=${m2}.+(abs(lean)<.28?0.:abs(lean)>2.2?2.:lean>0.?3.:1.); vec2 in_=fract(px/uCell);
  int k=int(g), four=int(cell.x)&3; float row=0., front=0.;
  // the change of sea: a ring that spreads, letters turning over as it passes
  if(uRing.w>0.){
    float behind=uRing.z-length((uv-uRing.xy)*vec2(asp,1.))+(hash(cell+5.7)-.5)*.10;
    if(behind>0.){ front=exp(-behind*behind/.012)*(1.-quiet); if(hash(cell+floor(uT*18.))<front*1.3) k=3+int(hash(cell.yx+floor(uT*14.))*11.); I=max(I,front*.62); k+=${Q2}; }
  }
  // drawings: a crest, the wake and the cursor pull their letters apart, and they gather again behind it
  if(uFloat>0.){
    float torn=min(1.,smoothstep(.30,.80,face*(.22+.78*broken))+smoothstep(.12,.60,abs(sim))+hole*.3+foam*.3+front*.8);
    vec2 to=(vec2(hash(cell+3.1),hash(cell.yx+7.7))-.5)*torn*vec2(9.,4.); vec2 a=texelFetch(uArt,ivec2(clamp(floor(q*uRes/uCell+to),vec2(0.),floor(uRes/uCell))),0).rg;
    float letter=a.r*255.-1., here=a.g*(1.-smoothstep(.12,.45,quiet));
    if(letter>${g2-2}.){ if(k%${Q2}<${m2}){ int low=int(float(k%${Q2})*(1.-.75*here*(1.-torn))); k=k-k%${Q2}+low; } else if(torn<.5) k=k-k%${Q2}; }
    else if(letter>=0.&&hash(cell+11.3)<=here-torn*.45){ k=-1; g=letter; row=1.; I=max(I,.92+swell); }
  }
  if(k>=0) g=uLut[k][four];
  float ink=texture(uAtlas,vec2(g+in_.x,in_.y+row)/uSheet).r;
  float light=uCur.z*exp(-dc*dc/.16);                                   // wide, soft
  vec3 ground=mix(vec3(.022,.026,.040),vec3(.050,.040,.066),shimmer)+vec3(.012,.020,.024)*(1.-uv.y)+vec3(.050,.055,.068)*light*uGlow;
  vec3 tint=nacre(shimmer*.9+uv.x*.22+uT*.012+sim*.12);
  o=vec4(ground+tint*ink*(.12+.40*I+.20*light*uGlow),1.);
}`,gI=`#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0,1); }`;function U1(I,{reduced:M,font:B}){let D=I.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!D)return null;let J=(V,E)=>{let K=D.createShader(V);if(D.shaderSource(K,E),D.compileShader(K),!D.getShaderParameter(K,D.COMPILE_STATUS))console.error("sea",D.getShaderInfoLog(K));return K},A=D.createProgram();D.attachShader(A,J(D.VERTEX_SHADER,gI)),D.attachShader(A,J(D.FRAGMENT_SHADER,iI)),D.linkProgram(A),D.useProgram(A),D.bindBuffer(D.ARRAY_BUFFER,D.createBuffer()),D.bufferData(D.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),D.STATIC_DRAW),D.enableVertexAttribArray(0),D.bindAttribLocation(A,0,"p"),D.vertexAttribPointer(D.getAttribLocation(A,"p"),2,D.FLOAT,!1,0,0);let C=Object.fromEntries(["uRes","uCell","uT","uGlow","uCur","uAtlas","uSim","uQuiet","uArt","uLut","uRing","uSheet","uFloat"].map((V)=>[V,D.getUniformLocation(A,V)])),T=(V,E)=>{let K=D.createTexture();D.activeTexture(D.TEXTURE0+V),D.bindTexture(D.TEXTURE_2D,K);for(let i of[D.TEXTURE_MIN_FILTER,D.TEXTURE_MAG_FILTER])D.texParameteri(D.TEXTURE_2D,i,E);for(let i of[D.TEXTURE_WRAP_S,D.TEXTURE_WRAP_T])D.texParameteri(D.TEXTURE_2D,i,D.CLAMP_TO_EDGE);return K},Y=T(0,D.LINEAR);T(1,D.LINEAR),T(2,D.LINEAR),D.uniform1i(C.uAtlas,0),D.uniform1i(C.uSim,1),D.uniform1i(C.uQuiet,2),T(3,D.NEAREST),D.uniform1i(C.uArt,3),D.pixelStorei(D.UNPACK_ALIGNMENT,1);let Z=J1(144,84),L=new Uint8Array(Z.w*Z.h),b=document.createElement("canvas");b.width=160,b.height=100;let x=b.getContext("2d",{willReadFrequently:!1}),f=1,q=1,v=1,I2=8,z=14,S=40,j=0,$=3,H={x:0.5,y:0.5,k:0,want:0,px:0.5,py:0.5},l=!1;function p(){let V=Math.round(I2*v),E=Math.round(z*v),K=l?W2.length:Q2,i=document.createElement("canvas");i.width=V*K,i.height=l?E*2:E;let h=i.getContext("2d");h.fillStyle="#000",h.fillRect(0,0,i.width,i.height),h.fillStyle="#fff",h.textAlign="center",h.textBaseline="middle",h.font=`${E*0.86}px ${B}`;let O2=(J2,O,X)=>{if(h.save(),h.beginPath(),h.rect(O*V,X,V,E),h.clip(),X)h.translate((O+0.5)*V,X+E*0.52),h.scale(G2,1),h.fillText(J2,0,0),h.strokeText(J2,0,0);else h.fillText(J2,(O+0.5)*V,E*0.52);h.restore()},G2=1;if([...W2].slice(0,K).forEach((J2,O)=>O2(J2,O,0)),l)h.strokeStyle="#fff",h.lineWidth=E*0.03,h.font=`${E}px ${B}`,G2=V/h.measureText("-").width,[...W2].forEach((J2,O)=>O2(J2,O,E));D.activeTexture(D.TEXTURE0),D.bindTexture(D.TEXTURE_2D,Y),D.texImage2D(D.TEXTURE_2D,0,D.R8,D.RED,D.UNSIGNED_BYTE,i),D.uniform2f(C.uCell,V,E),D.uniform2f(C.uSheet,K,l?2:1),c=V/v,X2=E/v}let M2=(V)=>({id:V,lut:_0(k2[V]||b2),float:k2[V]?E1(k2[V],{still:M}):null}),y=new Float32Array(Q2*8),m={x:0.5,y:0.5,s:1,r:0,far:1,on:!1},R=null,t={id:null,lut:_0(b2),float:null},a=1,w=1,c=I2,X2=z,F2=new Uint8Array(2),h2=[],_2=null,$2=!1,B2=1.15;function R2(){y.set((R||t).lut,0),y.set(t.lut,Q2*4),D.uniform4fv(C.uLut,y),D.uniform4f(C.uRing,m.x,m.y,m.r,m.on?1:0)}let T2=()=>{for(let V of[R,t])V?.float?.lay(Math.floor(f/c),Math.floor(q/X2),h2,_2)},L2=(V,E)=>{V*=123.34,E*=345.45,V-=Math.floor(V),E-=Math.floor(E);let K=V*(V+34.345)+E*(E+34.345);return V=(V+K)*(E+K),V-Math.floor(V)},j2=(V,E)=>{let K=Math.floor(V),i=Math.floor(E),h=V-K,O2=E-i;h=h*h*(3-2*h),O2=O2*O2*(3-2*O2);let G2=L2(K,i),J2=L2(K,i+1);return(G2+(L2(K+1,i)-G2)*h)*(1-O2)+(J2+(L2(K+1,i+1)-J2)*h)*O2},y2=(V,E)=>{let K=1/(Math.min(1,Math.max(0,(E*X2/q+0.05)/1.05))*0.95+0.3),i=(V*c/f-0.5)*(f/q)*K,h=K*2.6,O2=(h*3.1+S*0.5+i*0.9+j2(i*1.25+3,S*0.04)*4.6+j2(i*3.1+9,h*0.6+S*0.07)*1.7)/6.2831;return 1-(O2-Math.floor(O2))};function H2(V){if(m.on){m.s+=V/B2;let i=Math.min(1,m.s);if(m.r=m.far*i*(0.35+0.65*i),m.s>=1.25)m.on=!1,R=null;if(R2(),!m.on)$2=!0}let E=R?.float||t.float;if(!E&&!$2)return;$2=!!E,F2.fill(0);let K=(i,h)=>Math.hypot(((i+0.5)*c/f-m.x)*(f/q),(h+0.5)*X2/q-m.y)<m.r;if(R?.float)R.float.step(V,y2),R.float.write(F2,m.on?(i,h)=>!K(i,h):null,a);if(t.float)t.float.step(V,y2),t.float.write(F2,m.on?K:null,a);D.activeTexture(D.TEXTURE3),D.texSubImage2D(D.TEXTURE_2D,0,0,0,a,w,D.RG,D.UNSIGNED_BYTE,F2),D.uniform1f(C.uFloat,E?1:0)}return{resize(V=1){f=innerWidth,q=innerHeight,v=Math.min(devicePixelRatio||1,2)*V,I.width=Math.round(f*v),I.height=Math.round(q*v),D.viewport(0,0,I.width,I.height),D.uniform2f(C.uRes,I.width,I.height),p(),a=Math.floor(f/c)+1,w=Math.floor(q/X2)+1,F2=new Uint8Array(a*w*2),D.activeTexture(D.TEXTURE3),D.texImage2D(D.TEXTURE_2D,0,D.RG8,a,w,0,D.RG,D.UNSIGNED_BYTE,F2),R2()},theme(V,E=f/2,K=q/2){if(!k2[V])V=null;if(V===t.id)return;if(!l)l=!0,p();R=t,t=M2(V);let i=f/q;Object.assign(m,{x:E/f,y:K/q,r:0,s:M?1:0,on:!0}),m.far=Math.hypot(Math.max(m.x,1-m.x)*i,Math.max(m.y,1-m.y))+0.1,R2()},quiet(V,E){h2=V.map((K)=>({x:K.left/c,y:K.top/X2,w:K.width/c,h:K.height/X2})),_2=E&&{x:(E.left+E.width/2)/c,y:(E.top+E.height/2)/X2,rx:E.width*0.42/c,ry:E.height*0.36/X2},x.globalCompositeOperation="source-over",x.filter="none",x.fillStyle="#000",x.fillRect(0,0,160,100),x.filter="blur(2px)",x.fillStyle="#fff";for(let K of V)x.fillRect(K.left/f*160-1,K.top/q*100-1,K.width/f*160+2,K.height/q*100+2);D.activeTexture(D.TEXTURE2),D.texImage2D(D.TEXTURE_2D,0,D.R8,D.RED,D.UNSIGNED_BYTE,b)},cursor(V,E,K){if(H.want=K?1:0,K)H.x=V/f,H.y=E/q},drop(V,E,K=1.6){Z.press(V/f,E/q,2.2,K)},frame(V){if(S+=V*(M?0.12:1),H.k+=(H.want-H.k)*Math.min(1,V*4),!M){if(($-=V)<0)$=5+Math.random()*7,Z.press(0.08+Math.random()*0.84,0.12+Math.random()*0.66,2.6,2.4);for(j=Math.min(j+V,0.1);j>0.016;j-=0.016){let K=Math.hypot(H.x-H.px,H.y-H.py);if(H.want&&K>0.0004)Z.press(H.x,H.y,2,Math.min(0.5,K*16));H.px+=(H.x-H.px)*0.6,H.py+=(H.y-H.py)*0.6,Z.step()}}let E=Z.field;for(let K=0;K<E.length;K++)L[K]=Math.max(0,Math.min(255,128+E[K]*90));D.activeTexture(D.TEXTURE1),D.texImage2D(D.TEXTURE_2D,0,D.R8,Z.w,Z.h,0,D.RED,D.UNSIGNED_BYTE,L),T2(),H2(V),D.uniform1f(C.uT,S),D.uniform1f(C.uGlow,1),D.uniform3f(C.uCur,H.x,H.y,H.k),D.drawArrays(D.TRIANGLES,0,3)}}}var l2=matchMedia("(prefers-reduced-motion: reduce)").matches,d=(I)=>document.getElementById(I),Q0=document.documentElement,K2=(I,M={},...B)=>{let D=Object.assign(document.createElement(I),M);return D.append(...B),D},Y2=o2.flatMap((I)=>I.items),nI=d("float"),pI=d("contents"),N2=[],z2=[];for(let I of o2)pI.append(K2("div",{},K2("h3",{textContent:I.group}),...I.items.map((M)=>{let B=K2("a",{href:"#"+M.id,textContent:M.name});return z2.push(B),B})));var W1=(I,M)=>Math.sin(I*12.9898+M*78.233)*(M?9:12);Y2.forEach((I,M)=>{let B=K2("div",{className:"view"}),D=K2("article",{},B,K2("button",{type:"button"},K2("span",{className:"name",textContent:I.name}),K2("span",{className:"line",textContent:I.line})));D.style.setProperty("--dx",W1(M,0)+"px"),D.style.setProperty("--dy",W1(M,1)+"px"),nI.append(D),N2.push({project:I,el:B,art:D}),D.querySelector("button").addEventListener("click",()=>P0(I.id)),D.addEventListener("pointerenter",()=>z2[M].classList.add("lit")),D.addEventListener("pointerleave",()=>z2[M].classList.remove("lit")),z2[M].addEventListener("pointerenter",()=>x2=M),z2[M].addEventListener("pointerleave",()=>x2=-1)});var x2=-1,j1=null,tI=(I)=>new Date(I+"-02").toLocaleDateString("en-AU",{month:"long",year:"numeric"}),P2=U1(d("sea"),{reduced:l2,font:'"Xanh Mono", ui-monospace, Menlo, monospace'}),o=B1({canvas:d("stage"),places:N2,reduced:l2,onframe:cI});window.eng=o;N2.forEach((I,M)=>o.bind(I.el,()=>o.items[M],!1,()=>P0(I.project.id)));o.bind(d("close-view"),()=>o.items[o.close],!0);function T0(){let I=innerWidth<=820,M=I?0:288,B=z0(innerWidth-M-24,innerHeight-(I?0:26),Y2.length,{min:I?165:230,tall:226});Q0.style.setProperty("--cols",B.cols),Q0.style.setProperty("--row",Math.floor(B.row)+"px"),P2?.resize(),p2(),t2(),o.redraw()}var Y0=0,p2=()=>{Y0=0,P2?.quiet([...document.querySelectorAll("#who h1,#who>p,#contents,article button,#close:not([hidden]) .words,body.near #hello,body.near .turn button")].filter((I)=>I.offsetParent!==null||I.closest("#who,#close")).filter((I)=>getComputedStyle(I).visibility!=="hidden").map((I)=>I.getBoundingClientRect()).filter((I)=>I.bottom>0&&I.top<innerHeight&&I.width),o.close>=0?d("close-view").getBoundingClientRect():null)},K0=d("more");function t2(){let I=N2.filter((M)=>M.el.getBoundingClientRect().top+40>innerHeight).length;if(K0.hidden=!I||o.close>=0||innerWidth<=820&&scrollY>60,I)K0.textContent=`${I} more below ↓`}K0.addEventListener("click",()=>scrollBy({top:innerHeight*0.8,behavior:l2?"auto":"smooth"}));function P0(I){if(location.hash==="#"+I)s2();else location.hash=I}function s2(){let I=Y2.findIndex((C)=>"#"+C.id===location.hash),M=d("close"),B=(o.close>=0?d("close-view"):N2[I]?.el)?.getBoundingClientRect();if(P2?.theme(Y2[I]?.id??null,B&&B.left+B.width/2,B&&B.top+B.height/2),I<0){if(o.close>=0)o.shut(),M.hidden=!0,document.body.classList.remove("near","full"),z2.forEach((C)=>C.removeAttribute("aria-current")),p2(),t2(),j1?.focus?.({preventScroll:!0});return}let D=Y2[I],J=o.close<0;if(J)j1=document.activeElement;let A=N2[I].el.getBoundingClientRect();if(A.bottom<0||A.top>innerHeight)N2[I].art.scrollIntoView({block:"center"});if(d("close-name").textContent=D.name,d("close-text").textContent=D.text,d("close-when").textContent=D.when||`${D.status} - as of ${tI(D.asOf)}`,d("close-links").replaceChildren(...D.links.map(([C,T])=>K2("a",{href:T,textContent:C}))),z2.forEach((C,T)=>T===I?C.setAttribute("aria-current","true"):C.removeAttribute("aria-current")),M.hidden=!1,M.style.setProperty("--in",0),document.body.classList.add("near"),document.body.classList.toggle("full",!!D.full),requestAnimationFrame(()=>M.style.setProperty("--in",1)),o.open(I,d("close-view")),p2(),t2(),J)d("shut").focus({preventScroll:!0})}d("home").addEventListener("click",(I)=>{if(I.metaKey||I.ctrlKey||I.shiftKey)return;if(I.preventDefault(),o.close>=0)R0();scrollTo({top:0,behavior:l2?"auto":"smooth"})});var R0=()=>{history.replaceState(null,"",location.pathname+location.search),s2()},c2=(I)=>P0(Y2[(o.close+I+Y2.length)%Y2.length].id);d("shut").addEventListener("click",R0);d("prev").addEventListener("click",()=>c2(-1));d("next").addEventListener("click",()=>c2(1));addEventListener("keydown",(I)=>{if(o.close<0)return;if(I.key==="Escape")R0();else if(I.key==="ArrowRight")c2(1);else if(I.key==="ArrowLeft")c2(-1)});addEventListener("hashchange",s2);addEventListener("resize",T0);addEventListener("scroll",()=>{Y0=1,t2()},{passive:!0});addEventListener("pointermove",(I)=>P2?.cursor(I.clientX,I.clientY,I.pointerType==="mouse"||I.buttons>0),{passive:!0});addEventListener("pointerdown",(I)=>P2?.drop(I.clientX,I.clientY));Q0.addEventListener("pointerleave",()=>P2?.cursor(0,0,!1));addEventListener("pointerup",(I)=>{if(I.pointerType!=="mouse")P2?.cursor(0,0,!1)});var n2=0;function cI(I){if(Y0)p2();if(x2>=0&&o.close<0)o.items[x2].e=Math.max(o.items[x2].e,0.75);if(n2+=I,n2>=0.03)P2?.frame(Math.min(n2,0.1)),n2=0}T0();document.fonts.load('16px "Xanh Mono"').catch(()=>{}).then(()=>{T0(),s2()});o.run();
