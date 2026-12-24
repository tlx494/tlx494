import{ab as e0}from"./main-gga05vg1.js";import{Cb as C1,Gb as X1,Ib as R2,Nc as Q1,Ob as _0,Pb as v0,Qc as F1,Sb as Z1,Tb as _1,Vb as Q0,Xb as l0,Zb as d0,_b as F0,ac as a0,bb as M1,bc as K0,cc as y2,cd as K1,db as B1,dc as R0,dd as P1,eb as J1,ec as s0,fc as X0,hd as P0,lb as A1,md as R1,od as T1,pd as Y1,qd as Z0,ub as t0,uc as o0,wc as r0}from"./main-g5v21378.js";import{sd as _2}from"./main-xkskqzzy.js";var J0=[{group:"Games",items:[{id:"down-the-line",full:!0,name:"Down the Line",line:"Co-op horror on a steam train",asOf:"2026-12",status:"In development",text:"You and your friends keep a steam train running across the outback at night. There is a man behind the train.",links:[["See the game","https://danielodea.com/down-the-line/"]],load:()=>import("./downtheline-4cjnj9zv.js")},{id:"just-fits",name:"Just Fits",line:"Grow a shape, let go, fit the hole",asOf:"2026-12",status:"Out on iPhone, iPad and Android",text:"Hold to grow the shape, let go to drop it. You can play it right here.",links:[["See Just Fits","https://danielodea.com/just-fits/"]],load:()=>import("./justfits-b53fe8g6.js")},{id:"fourspell",name:"Fourspell",line:"A daily word game",asOf:"2026-12",status:"In private testing",text:"A new word game every day, on sixteen letters. Join letters that touch and have a go.",links:[["fourspell.com","https://fourspell.com/"]],load:()=>import("./fourspell-msehqdzd.js")}]},{group:"Music",items:[{id:"steady",name:"Steady",line:"Metronome and tuner",asOf:"2026-12",status:"Out on iPhone and Android",text:"A metronome and tuner for iPhone and Android, with no ads. Drag the weight to change the tempo.",links:[["See Steady","https://danielodea.com/steady/"]],load:()=>import("./steady-gc607mm7.js")},{id:"pianoroom",name:"PianoRoom",line:"Play piano together online",asOf:"2026-12",status:"Still online, six years on",text:"Play piano with someone in another house, in real time. I started it in 2020 and wrote it by hand, before AI could do it for me. It belongs in a museum, so I put it in one. You can still play it.",links:[["Play a duet","https://pianoroom.live"]],load:()=>import("./pianoroom-0v0ypxya.js")},{id:"compositions",path:"/compositions/",hint:"About the scores",description:"Piano music by Daniel O'Dea, including La Campanella arranged for twelve hands and a triangle. Read the scores, or play four bars of one on a 3D page.",name:"Compositions",line:"Piano music I've written",asOf:"2026-12",status:"All the scores are on MuseScore",text:"Piano music I've written and arranged, including La Campanella for 12 hands and a triangle. Take a score if you'd like to play one.",links:[["Read the scores on MuseScore","https://musescore.com/user/3321261"]],load:()=>import("./compositions-z2ds81w4.js"),page:()=>import("./compositions-2f1fbxxp.js")}]},{group:"Apps",items:[{id:"reclaim",name:"Reclaim Disk Space",line:"What is filling up your Mac",asOf:"2026-12",status:"Out on Mac",text:"Shows you what is filling up your Mac. Every slice is a folder - tap one to go inside.",links:[["What's on my disk","https://whatsonmydisk.com/"]],load:()=>import("./reclaim-cqjfcxc7.js")},{id:"byoself",name:"BYOself",line:"The decision engine for AI agents",asOf:"2026-12",status:"In private testing",text:"AI agents ask a lot of questions. BYOself holds on to them until I've made a decision, then gets back to the agents.",links:[["byoself.com","https://byoself.com"]],load:()=>import("./byoself-8dqtm96s.js")},{id:"livepad",name:"LivePad",line:"Draw and talk, get a picture",asOf:"2026-12",status:"A tool I made for myself",text:"Draw something and talk about it while you draw, and it turns into a picture. I used it while making this website.",links:[["See LivePad","https://danielodea.com/livepad/"]],load:()=>import("./livepad-khdswzsj.js")}]},{group:"Electronics",items:[{id:"plants",path:"/plant-waterer/",title:"How my plant waterer works - Daniel O'Dea",description:"An automatic plant waterer I'm building: an ESP32, a relay board, 12 solenoid valves, a pump and soil probes. How it is wired, what went wrong, and the design that comes next.",full:!0,name:"Plant waterer",line:"Pump, valves, soil sensors",asOf:"2026-12",status:"The prototype works, the design isn't built yet",text:"This will water my plants when the soil gets dry. So far the prototype runs a pump and valves from a web page, with the first soil sensor wired in. I'm also designing a proper one, with its own case and circuit board.",links:[],load:()=>import("./plants-3zk0zek0.js"),page:()=>import("./plants-xptm2zpr.js")},{id:"filament",path:"/led-net-and-hypercube/",title:"An LED filament net and a hypercube - Daniel O'Dea",description:"Two things I'm making from LED filaments: a net of 40 and a hypercube of 32. How the current runs, how the joints are made and how a 4D cube gets one filament per edge.",full:!0,name:"LED net and hypercube",line:"Being soldered, December 2026",asOf:"2026-12",status:"I'm soldering the net, the hypercube is next",text:"I'm building these two in real life. The net has 40 LED filaments and the hypercube has 32 edges, so there is a lot of soldering.",links:[],load:()=>import("./filament-cn7jqzej.js"),page:()=>import("./filament-1qky9adm.js")}]},{group:"Talks",items:[{id:"talks",name:"SREcon talks",line:"Monitoring Jira at Atlassian",when:"Given in 2022 and 2024",text:"Two talks from when I worked on Jira at Atlassian, about monitoring and when to trust an alert.",links:[["Both talks","https://danielodea.com/talks/"]],load:()=>import("./talks-7h7758zx.js")}]}];function m0(O,M,B,{min:D=230,tall:J=236}={}){let A=Math.max(1,Math.floor(O/D));for(let Q=1;Q<=A;Q++){let Z=Math.ceil(B/Q),X=M/Z;if(X>=J&&X>=O/Q*0.62)return{cols:Q,rows:Z,fits:!0,row:Math.min(X,O/Q*1.02)}}let C=Math.max(Math.min(2,B),Math.min(A,4));return{cols:C,rows:Math.ceil(B/C),fits:!1,row:Math.max(Math.min(J,O/C*1.25),O/C*0.9)}}function k0(O,M,B){let D=Math.hypot(O,M)/Math.max(1,B),J=Math.min(1,Math.max(0,(1.45-D)/1.1));return J*J*(3-2*J)}var x0=(O)=>0.45+1.55*O,y0=(O,M,B,D)=>B>0.03||(M+O)%D===0;function A0(O,M,B,D,J,A=60){let C=(Z,X,$)=>{for(let H=X,x=0;H>=0&&H<Z.length/4;H+=$,x++)if(Z[H*4+3]>A)return x;return 1/0},Q=[C(O,B,-1),C(O,B,1),C(M,D,-1),C(M,D,1)];return Math.min(...Q)<=J||Math.max(Q[0],Q[1])<1/0||Math.max(Q[2],Q[3])<1/0}var h0=[{turns:2,sharp:1,shadows:!0,models:1/0},{turns:3,sharp:1,shadows:!0,models:1/0},{turns:4,sharp:0.72,shadows:!0,models:1/0},{turns:5,sharp:0.6,shadows:!1,models:1/0},{turns:6,sharp:0.6,shadows:!1,models:4},{turns:7,sharp:0.55,shadows:!1,models:0}];function w0({memory:O=8,cores:M=8,software:B=!1,saveData:D=!1,saved:J=null}={}){if(B)return 5;if(D)return 4;if(J!==null)return J;return O<=2||M<=2?3:0}function g0(O=0){let M=0,B=0,D=0,J=new Set;return{get level(){return O},get now(){return h0[O]},feed(A){if(A>400)return!1;if(B++,M+=((A>24?1:0)-M)*0.05,D=A<19?D+1:0,B>40&&M>0.6&&O<h0.length-1)return J.add(O),O++,M=0,B=0,D=0,!0;if(D>420&&O>0&&!J.has(O-1))return O--,D=0,B=0,M=0,!0;return!1}}}function i0(O,M,B){return new Set([...O].filter((D)=>D.seen||D.i===M).sort((D,J)=>(J.i===M)-(D.i===M)||J.e-D.e||D.i-J.i).slice(0,Math.max(M>=0?1:0,B)).map((D)=>D.i))}function n0({ms:O=9,now:M=()=>performance.now(),next:B=()=>new Promise((D)=>{let J=!1,A=()=>{if(!J)J=!0,D()};requestAnimationFrame(A),setTimeout(A,120)})}={}){let D=-1,J=0,A={ms:O,at:"",long:[],note(C){if(J+=C,C>24&&A.long.length<200)A.long.push([A.at,Math.round(C)])},async breathe(){if(D<0){await B(),D=M();return}let C=M()-D;if(C<A.ms)return;A.note(C),D=-1,await B(),D=M()},async fresh(){if(D>=0)A.note(M()-D);D=-1,await B(),D=M()},end(){if(D>=0)A.note(M()-D);D=-1},take(){let C=J;return J=0,C}};return A}var DO=["x","y","z","tx","ty","tz"],IO=(O)=>{return O=Math.min(1,Math.max(0,O)),O*O*(3-2*O)};function c0(O,M,B,D){if(!B)return O;let J=(X,$)=>{let H=M?.[X];if(H)return{...O,...H};if(!$)return O;let x=Math.min(3,$),b=1+0.07*x;return{x:O.tx+(O.x-O.tx)*b,y:O.ty+(O.y-O.ty)*b+D*0.1*x,z:O.tz+(O.z-O.tz)*b,tx:O.tx,ty:O.ty,tz:O.tz}},A=Math.floor(B.depth),C=J(B.stop??B.from,A),Q=J(B.next??B.to,A+1),Z=IO(B.k);return Object.fromEntries(DO.map((X)=>[X,C[X]+(Q[X]-C[X])*Z]))}function p0(O,M,B){let D=O.x-O.tx,J=O.y-O.ty,A=O.z-O.tz,C=Math.hypot(D,A),Q=Math.hypot(C,J);if(Q<0.000001)return O;let Z=Math.atan2(D,A)+M,X=Math.min(1.45,Math.max(-1.45,Math.atan2(J,C)+B));return{...O,x:O.tx+Math.sin(Z)*Math.cos(X)*Q,y:O.ty+Math.sin(X)*Q,z:O.tz+Math.cos(Z)*Math.cos(X)*Q}}var r2=".:-=+*o#%@",MO=`
attribute float aCol; attribute float aN; uniform float uCell, uPx, uIn, uOut, uT, uPush, uFrom; uniform vec3 uRayO, uRayD; varying vec3 vCol; varying float vG;
float h(float n){ return fract(sin(n*12.9898)*43758.5453); }
void main(){
  float c=aCol<0.?aCol+65536.:aCol, r=floor(c/2048.), g=floor(mod(c,2048.)/32.), b=mod(c,32.); vCol=vec3(r/31.,g/63.,b/31.);
  float k=h(aN), late=smoothstep(k*.55,k*.55+.45,aN<uFrom?1.:uIn), gone=smoothstep(k*.6,k*.6+.4,uOut); vec3 p=position;
  vec3 far=vec3(h(aN+.3)-.5,h(aN+.7)-.5,h(aN+.9)-.5)*2.; p+=far*(1.-late)*.55*length(position)+far*gone*.35+vec3(0.,gone*gone*.5,0.);
  vec4 w=modelMatrix*vec4(p,1.); vec3 q=w.xyz-uRayO, side=q-uRayD*dot(q,uRayD); float d=length(side)/uCell; w.xyz+=(side/max(length(side),1e-4)*1.6-uRayD*1.3)*uCell*uPush*exp(-d*d/90.)*(1.+.5*sin(uT*3.+k*40.));
  vec4 mv=viewMatrix*w; gl_Position=projectionMatrix*mv; gl_PointSize=clamp(uCell*uPx/-mv.z*(.55+.45*late)*(1.-gone),0.,64.); if(late<.02||gone>.98) gl_Position=vec4(2.,2.,2.,1.);
  vG=floor(clamp(dot(vCol,vec3(.3,.55,.15))*1.15+(h(aN+floor(uT*1.5+k*9.))-.5)*.16,0.,.999)*${r2.length}.);
}`,BO=`
uniform sampler2D uAtlas; varying vec3 vCol; varying float vG;
void main(){ vec2 c=gl_PointCoord; float ink=texture2D(uAtlas,vec2((vG+clamp(c.x,.02,.98))/${r2.length}.,c.y)).r; gl_FragColor=vec4(mix(vCol*.7,min(vec3(1.),vCol*1.2+.04),ink),1.); }`,j2=null;function JO(){if(j2)return j2;let O=48,M=document.createElement("canvas");M.width=O*r2.length,M.height=O;let B=M.getContext("2d");return B.fillStyle="#000",B.fillRect(0,0,M.width,O),B.fillStyle="#fff",B.textAlign="center",B.textBaseline="middle",B.font=`bold ${O*1.15}px "Xanh Mono", ui-monospace, Menlo, monospace`,[...r2].forEach((D,J)=>B.fillText(D,(J+0.5)*O,O*0.52)),j2=new r0(M),j2.flipY=!1,j2.generateMipmaps=!0,j2.minFilter=t0,j2}var C0=(O,M)=>fetch(e0("dots/"+O)).then((B)=>{if(!B.ok)throw Error(O+" "+B.status);return B[M]()});async function O1(){let[O,M]=await Promise.all([C0("dots.json","json"),C0("first.bin","arrayBuffer")]);return{index:O,make(B){let D=O[B];if(!D)return null;let J=Math.max(...D.size)*0.65,A={uAtlas:{value:JO()},uCell:{value:1},uPx:{value:500},uIn:{value:0},uOut:{value:0},uT:{value:0},uPush:{value:0},uFrom:{value:0},uRayO:{value:new R2},uRayD:{value:new R2(0,0,-1)}},C=(H)=>{let x=new d0,b=new Int16Array(H),q=new s0(b,4),r=b.length/4,o=new Float32Array(r);for(let V=0;V<r;V++)o[V]=V;return x.setAttribute("position",new X0(q,3,0,!0)),x.setAttribute("aCol",new X0(q,1,3,!1)),x.setAttribute("aN",new l0(o,1)),x.boundingSphere=new v0(new R2,2),x},Q=M.slice(D.at,D.at+D.n*8),Z=new o0(C(Q),new a0({uniforms:A,vertexShader:MO,fragmentShader:BO}));Z.scale.setScalar(J),Z.frustumCulled=!1,Z.userData.noShadow=!0;let X=(H)=>1.22*Math.sqrt((D.area||J*J*5)/H);A.uCell.value=X(D.n);let $={pts:Z,size:D.size,mid:D.mid,yaw:D.yaw,tilt:D.tilt,U:A,fine:!1,want:X(D.n),async finer(){if($.fine||$.asked)return;$.asked=!0;let H=await C0(B+".bin","arrayBuffer").catch(()=>null);if(!H||$.done)return;let x=new Uint8Array(Q.byteLength+H.byteLength);x.set(new Uint8Array(Q)),x.set(new Uint8Array(H),Q.byteLength);let b=Z.geometry;Z.geometry=C(x.buffer),b.dispose(),A.uFrom.value=D.n,A.uIn.value=0,$.want=X(D.all),$.fine=!0},frame(H,x,b,q,r){A.uIn.value=r?1:Math.min(1,A.uIn.value+H/1.1),A.uT.value+=H,A.uPx.value=x,A.uRayO.value.copy(b.origin),A.uRayD.value.copy(b.direction),A.uPush.value+=(q-A.uPush.value)*Math.min(1,H*7),A.uCell.value+=($.want-A.uCell.value)*Math.min(1,H*2.6)},free(){$.done=!0,Z.geometry.dispose(),Z.material.dispose(),Z.removeFromParent()}};return $}}}function D1(O){let M=document.getElementById("load")||document.body.appendChild(Object.assign(document.createElement("p"),{id:"load"}));M.setAttribute("aria-hidden","true");let B=0,D=0,J=0,A=0,C=()=>{let Z=Math.min(1,(B+D)/O),X=Math.round(Z*10);M.textContent=`Loading [${"#".repeat(X)}${".".repeat(10-X)}]`,M.classList.add("on"),clearTimeout(A)};return{start(){D=0,J++,C()},step(Q){D=Q,C()},done(){if(B++,D=0,J--,!J)A=setTimeout(()=>M.classList.remove("on"),700)}}}var AO={void:460812,sky:460812,far:460812,paper:15328991,ink:"#17181d",accent:12175321,wood:3808532,metal:12756072,display:"Xanh Mono",text:"Xanh Mono"},u2=(O,M,B)=>O+(M-O)*B,h2=(O,M=0,B=1)=>Math.min(B,Math.max(M,O)),I1=(O,M,B)=>{return B=h2((B-O)/(M-O)),B*B*(3-2*B)};function CO(O){let M=new R0,B=new F1(20,32,16),D=(C,Q,Z,X,$,H,x)=>{let b=new F0(new Q1(X,$),new Q0({color:new _1(H).multiplyScalar(x),side:J1}));b.position.set(C,Q,Z),b.lookAt(0,0,0),M.add(b)};M.add(new F0(B,new Q0({color:1119260,side:B1}))),D(-7,9,5,9,6,16773598,9),D(10,3,4,3,11,12572415,5),D(-10,1,-5,2.5,12,14272767,5),D(0,-9,3,16,5,3955299,1.4),D(3,6,-11,14,2,16777215,5),D(0,4,13,12,3,16777215,1.6);let J=new T1(O),A=J.fromScene(M,0.03).texture;return J.dispose(),A}function G1({canvas:O,places:M,reduced:B,onframe:D}){let J=new Y1({canvas:O,alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});J.setClearColor(0,0),J.autoClear=!1,J.toneMapping=A1,J.toneMappingExposure=1.12,J.shadowMap.enabled=!0,J.shadowMap.type=M1,J.shadowMap.autoUpdate=!1,J.info.autoReset=!1;let A=new R0;A.environment=CO(J),A.environmentIntensity=0.85;let C=new P0(16772829,2.3);C.position.set(-5,9,7),C.target.position.set(0,1.2,0),C.castShadow=!0,C.shadow.mapSize.set(1024,1024),C.shadow.bias=-0.0006,C.shadow.normalBias=0.025,Object.assign(C.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:1,far:26});let Q=new P0(11847935,1.7);Q.position.set(6,5,-7),A.add(C,C.target,Q,new P1(10465480,1776162,0.5));let Z=new K0(30,1,0.05,90),X=new R1,$=new R2,H=new R2,x=new K1,b=(()=>{let I=J.getContext(),_=I.getExtension("WEBGL_debug_renderer_info");return String(_?I.getParameter(_.UNMASKED_RENDERER_WEBGL):"")})(),q=g0(w0({memory:navigator.deviceMemory,cores:navigator.hardwareConcurrency,software:/swiftshader|llvmpipe|software|basic render/i.test(b),saveData:!!navigator.connection?.saveData})),r=()=>Math.max(0.75,Math.min(devicePixelRatio||1,1.75)*q.now.sharp),o=D1(M.length),V=r(),j=1,m=1,N=0,f=0,d=performance.now(),t=!0,I2=-1,w={x:-1e5,y:-1e5,on:!1},k=new X1,Y={renderer:J,scene:A,camera:Z,ptr:w,items:[],close:-1,calls:0,tris:0},a=()=>{let I=new Z1;return I.material={},I},M2={THREE:Z0,theme:AO,reduced:B,ink:a,inkHere:a,mix:u2,clamp:h2,smooth:I1,engine:Y,scene:A,tex:(I)=>{let _=x.load(I,()=>t=!0);return _.colorSpace=C1,_.anisotropy=8,_}};Y.items=M.map((I,_)=>({...I,i:_,state:"waiting",spin:0,vel:0,e:0,t:_*7.3,owed:0,grow:0,fin:0,rect:null})),Y.quality=q;let i=n0();Y.work=i;let v=new Set;O1().then((I)=>{for(let _ of Y.items){let K=I.make(_.project.id);if(!K)continue;if(_.dots=K,!_.holder)Q2(_),_.size=new R2(...K.size),_.mid=new R2(0,K.mid,0),_.holder.position.y=K.mid;if(_.pivot.add(K.pts),_.i===Y.close)K.finer()}t=!0}).catch((I)=>console.error("sketches",I));function Q2(I){I.holder=new y2,I.pivot=new y2,I.body=new y2,I.body.visible=!1,I.pivot.add(I.body),I.holder.add(I.pivot),I.holder.visible=!1,A.add(I.holder)}async function T2(I){I.state="loading",o.start();try{i.at=I.project.id+" create";let _=await I.project.load();await i.fresh(),o.step(0.2);let K=await _.default.create({...M2,station:I.project,breathe:i.breathe});await i.breathe(),o.step(0.6);let W=new y2;W.add(K.group),W.updateMatrixWorld(!0),K.group.traverse((u)=>{if(u.isMesh){if(!u.userData.noShadow&&!u.material?.transparent)u.castShadow=!0,u.receiveShadow=!0}}),K.update?.(g(I,0.016,!1)),W.updateMatrixWorld(!0),await i.breathe();let U=new _0,s=new _0;if(K.bounds)U.set(new R2(...K.bounds[0]),new R2(...K.bounds[1]));else K.group.traverseVisible((u)=>{if(u.isMesh&&!u.userData.noFit)U.union(s.setFromObject(u))});let P=U.getCenter(new R2),G=U.getSize(new R2);if(!I.holder)Q2(I);if(K.group.position.sub(P),I.body.add(K.group),await N2(I,K.group,P.y),i.end(),Object.assign(I,{ex:K,mid:P,size:G,state:"ready"}),I.holder.position.y=P.y,!I.dots)I.fin=1;t=!0}catch(_){i.end(),I.state="failed",console.error("model "+I.project.id,_)}o.done()}async function N2(I,_,K){let W=[],U=new Map,s=new Set;_.traverse((y)=>{if(y.isMesh||y.isPoints||y.isLine||y.isSprite)W.push(y)});let P=(y)=>{let J2=[I.holder.visible,I.body.visible,I.dots?.pts.visible];for(let Z2 of Y.items)if(Z2!==I&&Z2.holder)Z2.holder.visible=!1;if(I.holder.visible=I.body.visible=!0,I.dots)I.dots.pts.visible=!1;try{return y()}finally{if([I.holder.visible,I.body.visible]=J2,I.dots)I.dots.pts.visible=J2[2]}};for(let y of W)for(let J2 of[].concat(y.material||[])){if(!J2.isMaterial)continue;let Z2=[J2.uuid,!!y.isInstancedMesh,!!y.instanceColor,!!y.geometry?.attributes.color,!!y.receiveShadow,!!y.morphTargetInfluences].join();if(!U.has(Z2))U.set(Z2,y);for(let P2 of Object.values(J2))if(P2?.isTexture&&P2.image)s.add(P2);for(let P2 of Object.values(J2.uniforms||{}))if(P2?.value?.isTexture&&P2.value.image)s.add(P2.value)}let G=I.project.id;i.at=G+" shaders";let u=[];for(let y of U.values()){await i.breathe();let J2=y.children;y.children=[];try{u.push(P(()=>J.compileAsync(y,Z,A)))}finally{y.children=J2}}o.step(0.75),i.end(),await Promise.race([Promise.all(u),new Promise((y)=>setTimeout(y,6000))]),await i.fresh(),i.at=G+" pictures";for(let y of s){if(y.isRenderTargetTexture||y.isCubeTexture||!(y.image.width>0))continue;await i.breathe(),J.initTexture(y)}o.step(0.85);let l=W.map((y)=>[y.layers.mask,y.frustumCulled,y.visible]),C2=new K0(40,1,0.05,90);C2.position.set(0,K,12),C2.lookAt(0,K,0),C2.updateMatrixWorld();for(let y=0;y<W.length;y++){await i.breathe();let J2=W[y];i.at=G+" shapes",P(()=>{W.forEach((Z2)=>Z2.layers.mask=Z2===J2?1:0),J2.frustumCulled=!1,J.setRenderTarget(null),J.setScissorTest(!0),J.setScissor(0,0,0,0),J.setViewport(0,0,4,4),J.shadowMap.needsUpdate=q.now.shadows,J.render(A,C2)}),W.forEach((Z2,P2)=>{Z2.layers.mask=l[P2][0]}),J2.frustumCulled=l[y][1]}await i.breathe()}let L={t:0,dt:0,real:0,d:0,near:0,energy:0,close:!1,phase:0.5,scroll:0,pointer:k,ray:X,portrait:!1};function g(I,_,K){return L.t=I.t,L.dt=_,L.near=K?1:I.e,L.energy=I.e,L.close=K,L.portrait=K&&I.rect&&I.rect.width<I.rect.height,L.page=K&&S?{stop:S.from,next:S.to,k:S.k,depth:S.depth}:null,L}let S=null;Y.travel=(I)=>{S=I};function c(){j=innerWidth,m=innerHeight,V=r(),J.setPixelRatio(V),J.setSize(j,m,!1),t=!0}addEventListener("resize",c),c();let B2={x:0,y:0};function e(I,_,K){Z.aspect=_.width/_.height;let W=Math.tan(Z.fov*Math.PI/360),U=Math.hypot(I.size.x,I.size.z*0.55),s=I.size.y+I.size.z*0.22,P=Math.max(s/2/W,U/2/(W*Z.aspect))*(K?1.08:1.12)+I.size.z*0.5,G=I.ex?.tilt??I.dots?.tilt??0.2,u={x:0,y:I.mid.y+Math.sin(G)*P,z:Math.cos(G)*P,tx:0,ty:I.mid.y,tz:0};if(K&&I.ex?.camera){for(let l in u)if(I.ex.camera[l]!==void 0)u[l]=I.ex.camera[l]}if(K&&S){let l=S.stops||I.ex?.stops;u=c0(u,typeof l==="function"?l(_.width<_.height):l,S,I.size.y)}I.cam=I.cam&&I.camClose===K&&K&&!B?Object.fromEntries(Object.keys(u).map((l)=>[l,u2(I.cam[l],u[l],I.ease??1)])):u,I.camClose=K,$2(I,K)}function $2(I,_){let K=B?I.cam:p0(I.cam,B2.x*(_?0.13:0.16),B2.y*(_?0.07:0.09));$.set(K.x,K.y,K.z),H.set(K.tx,K.ty,K.tz),Z.position.copy($),Z.lookAt(H),Z.updateProjectionMatrix(),Z.updateMatrixWorld()}let f2=(I,_)=>{k.set((I.clientX-_.left)/_.width*2-1,1-(I.clientY-_.top)/_.height*2)};function Y2(I,_){if(!I.ex||!I.cam||!I.rect)return null;return f2(_,I.rect),Z.aspect=I.rect.width/I.rect.height,$2(I,!0),X.setFromCamera(k,Z),X.intersectObject(I.ex.hitArea||I.ex.group,!0).find((W)=>{if(I.ex.hitArea)return!0;for(let U=W.object;U&&U!==I.holder;U=U.parent)if(!U.visible)return!1;return!0})||null}let h=J.getContext(),F={x:0,y:0,l:0,b:0,w:0,h:0};function E(I,_){let K=Y.items.find((s)=>s.seen&&s.rect&&I>=s.rect.left&&I<s.rect.left+s.rect.width&&_>=s.rect.top&&_<s.rect.top+s.rect.height);if(!K)return null;let W=K.rect,U=F;return U.l=Math.max(0,Math.round(W.left*V)),U.b=Math.max(0,Math.round((m-W.top-W.height)*V)),U.w=Math.min(Math.round(j*V)-U.l,Math.round(W.width*V)),U.h=Math.min(Math.round(m*V)-U.b,Math.round(W.height*V)),U.x=Math.min(U.w-1,Math.max(0,Math.round(I*V)-U.l)),U.y=Math.min(U.h-1,Math.max(0,Math.round((m-_)*V)-U.b)),U.w>0&&U.h>0?U:null}Y.over=(I,_,K=5)=>{let W=E(I,_);if(!W)return!1;let U=new Uint8Array(W.w*4),s=new Uint8Array(W.h*4);return h.bindFramebuffer(h.FRAMEBUFFER,null),h.readPixels(W.l,W.b+W.y,W.w,1,h.RGBA,h.UNSIGNED_BYTE,U),h.readPixels(W.l+W.x,W.b,1,W.h,h.RGBA,h.UNSIGNED_BYTE,s),A0(U,s,W.x,W.y,K*V)};let T={buf:h.createBuffer(),px:new Uint8Array(0),sync:null,x:0,y:0,w:0,on:!1},p=(I)=>{if(I!==T.on)T.on=I,document.body.classList.toggle("over",I)};function n(){if(T.sync){if(h.clientWaitSync(T.sync,0,0)===h.TIMEOUT_EXPIRED)return;h.deleteSync(T.sync),T.sync=null,h.bindBuffer(h.PIXEL_PACK_BUFFER,T.buf),h.getBufferSubData(h.PIXEL_PACK_BUFFER,0,T.px),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),p(w.on&&A0(T.px.subarray(0,T.w*4),T.px.subarray(T.w*4),T.x,T.y,5*V))}if(N%4)return;let I=w.on?E(w.x,w.y):null;if(!I)return p(!1);let _=(I.w+I.h)*4;if(h.bindFramebuffer(h.FRAMEBUFFER,null),h.bindBuffer(h.PIXEL_PACK_BUFFER,T.buf),T.px.length!==_)T.px=new Uint8Array(_),h.bufferData(h.PIXEL_PACK_BUFFER,_,h.STREAM_READ);T.w=I.w,T.x=I.x,T.y=I.y,h.readPixels(I.l,I.b+I.y,I.w,1,h.RGBA,h.UNSIGNED_BYTE,0),h.readPixels(I.l+I.x,I.b,1,I.h,h.RGBA,h.UNSIGNED_BYTE,I.w*4),h.bindBuffer(h.PIXEL_PACK_BUFFER,null),T.sync=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0),h.flush()}Y.bind=(I,_,K,W)=>{let U=null;I.addEventListener("pointerdown",(P)=>{let G=_();if(!G?.holder){U={v:G,x:P.clientX,y:P.clientY,m:0};return}let u=null;if(K)u=Y2(G,P);if(U={v:G,h:u,x:P.clientX,y:P.clientY,m:0},u||!K)try{I.setPointerCapture(P.pointerId)}catch{}if(u)G.ex.grab?.(u)}),I.addEventListener("pointermove",(P)=>{let G=_();if(!G?.holder)return;if(U){let u=P.clientX-U.x,l=P.clientY-U.y;U.x=P.clientX,U.y=P.clientY,U.m+=Math.abs(u)+Math.abs(l);let C2=K?Y2(G,P):null;if(!(U.h&&G.ex?.drag?.(u,l,X,C2)))G.spin+=u*0.008,G.vel=u*0.008}else if(K&&P.pointerType==="mouse"){let u=Y2(G,P);G.ex?.hover?.(u),I.style.cursor=u?G.ex.cursor||"grab":""}});let s=(P)=>{let G=U;if(U=null,!G)return;if(G.v?.ex&&K){if(P.type==="pointerup"&&G.m<7&&G.h)G.v.ex.tap?.(G.h);G.v.ex.release?.()}if(!K&&P.type==="pointerup"&&G.m<7&&Y.over(P.clientX,P.clientY,P.pointerType==="mouse"?5:14))W?.()};I.addEventListener("pointerup",s),I.addEventListener("pointercancel",s),I.addEventListener("pointerleave",()=>{if(!U)_()?.ex?.hover?.(null)})},addEventListener("pointermove",(I)=>{w.x=I.clientX,w.y=I.clientY,w.on=!0,w.mouse=I.pointerType==="mouse"},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{w.on=!1,w.x=-1e5}),Y.open=(I,_)=>{let K=Y.items[I];if(Y.close>=0&&Y.close!==I)Y.items[Y.close].ex?.sleep?.();if(Y.close=I,Y.closeEl=_,K.from=K.rect||_.getBoundingClientRect(),K.zoom=B?1:0,K.cam=null,K.state==="waiting")T2(K);K.dots?.finer(),t=!0},Y.shut=()=>{let I=Y.items[Y.close];if(I)I.ex?.release?.(),I.ex?.hover?.(null),I.ex?.sleep?.(),I.cam=null;Y.close=-1,S=null,t=!0};function X2(I,_,K,W){let U=K?1:I.e,s=K?1:x0(U)*(B?0.25:1),P=W*s,G=I.ex;I.t+=P,I.rect=_,I.grow=Math.min(1,I.grow+W/0.9);let u=G&&v.has(I.i);if(I.fin=I.dots?h2(I.fin+W/(B?0.01:0.9)*(u?1:-1)):G?1:0,I.body.visible=!!G&&I.fin>0,I.dots)I.dots.pts.visible=I.fin<1,I.dots.U.uOut.value=I.fin;let l=B?0:1,C2=I.t*0.9+I.i*1.7,y=(G?.yaw??I.dots?.yaw??-0.32)+l*Math.sin(C2*0.42)*0.2;if(I.spin+=I.vel,I.vel*=Math.exp(-W*4),!K||G?.settle!==!1)I.spin*=Math.exp(-W*0.5);if(G?.turn){if(G.turn.rotation.y=I.spin,I.pivot.rotation.y=K?0:y,I.dots)I.dots.pts.rotation.y=I.spin}else I.pivot.rotation.y=I.spin+(K?0:y);if(I.pivot.rotation.z=l*(K?0.2:1)*Math.sin(C2*0.6)*0.02,I.pivot.rotation.x=l*(K?0:1)*Math.sin(C2*0.5+1)*0.025,I.pivot.position.y=l*(K?0.35:1)*Math.sin(C2)*I.size.y*0.018,I.holder.scale.setScalar(I1(0,1,I.grow)*(1+0.05*(K?0:U))),I.ease=1-Math.exp(-W*(S?6:3.5)),e(I,_,K),k.set((w.x-_.left)/_.width*2-1,1-(w.y-_.top)/_.height*2),X.setFromCamera(k,Z),I.body.visible){let x2=g(I,P,K);x2.real=W,G.update?.(x2)}if(I.dots?.pts.visible)I.dots.frame(W,_.height*V/(2*Math.tan(Z.fov*Math.PI/360)),X.ray,w.on?K?0.8:U:0,B);let J2=(x2,OO)=>((OO?Math.ceil(x2*V-0.02):Math.floor(x2*V+0.02))+0.01)/V,Z2=J2(_.left),P2=J2(m-_.top-_.height),b0=J2(_.left+_.width,!0)-Z2,q0=J2(m-_.top,!0)-P2;if(K)Z.setViewOffset(_.width,_.height,-_.left,-_.top,j,m),J.setViewport(0,0,j,m),J.setScissor(0,0,j,m);else J.setViewport(Z2,P2,b0,q0),J.setScissor(Z2,P2,b0,q0);if(J.clear(),I.holder.visible=!0,q.now.shadows&&I.body.visible)J.shadowMap.needsUpdate=!0;if(J.render(A,Z),K)Z.clearViewOffset();I.holder.visible=!1,I.owed=0}function U2(I){let _=Math.min(0.06,(I-d)/1000);if(d=I,N++,J.info.reset(),J.setScissorTest(!0),scrollY!==I2)I2=scrollY,t=!0;if(t)J.setViewport(0,0,j,m),J.setScissor(0,0,j,m),J.clear();let K=t;t=!1;let W=Y.items.filter((P)=>P.state==="loading").length;{let P=w.on&&w.mouse&&!B,G=Math.min(1,_*3);B2.x+=((P?h2(w.x/j*2-1,-1,1):0)-B2.x)*G,B2.y+=((P?h2(w.y/m*2-1,-1,1):0)-B2.y)*G}if(N%15===1||K)v=i0(Y.items,Y.close,q.now.models);if(Y.close>=0){let P=Y.items[Y.close];if(P.holder){let G=P.from,u=Y.closeEl.getBoundingClientRect();P.zoom=Math.min(1,P.zoom+_/0.7);let l=1-Math.pow(1-P.zoom,3),C2=P.zoom<1?{left:u2(G.left,u.left,l),top:u2(G.top,u.top,l),width:u2(G.width,u.width,l),height:u2(G.height,u.height,l)}:u;if(P.zoom<1)J.setViewport(0,0,j,m),J.setScissor(0,0,j,m),J.clear(),t=!0;if(P.e=1,C2.width>4)X2(P,C2,!0,_)}}else for(let P of Y.items){let G=P.el.getBoundingClientRect(),u=G.bottom>-40&&G.top<m+40&&G.width>4;if(!P.holder){P.seen=u;continue}if(P.owed+=_,!u){if(P.seen)P.ex?.sleep?.();P.seen=!1;continue}let l=!P.seen;P.seen=!0;let C2=w.on?k0(w.x-G.left-G.width/2,w.y-G.top-G.height/2,Math.min(G.width,G.height)):0;if(P.e+=(C2-P.e)*Math.min(1,_*6),P.e<0.002)P.e=0;let y=P.dots&&(P.ex&&v.has(P.i)?P.fin<1:P.fin>0||P.dots.U.uIn.value<1);if(K||l||y||P.grow<1||y0(P.i,N,P.e,q.now.turns))X2(P,G,!1,Math.min(0.12,P.owed))}if(Y.close<0)n();if(Y.calls=J.info.render.calls,Y.tris=J.info.render.triangles,!W&&N>12){let P=Y.close>=0?null:Y.items.filter((G)=>G.state==="waiting"&&(G.seen||q.now.models>99&&G.el.getBoundingClientRect().top<m*1.6)&&v.size&&(q.now.models>99||v.has(G.i))).sort((G,u)=>u.e-G.e||G.i-u.i)[0];if(P)T2(P)}if(q.now.models<99){for(let P of Y.items)if(P.seen&&!v.has(P.i))P.dots?.finer()}let U=I-f,s=i.take();if(N>60&&q.feed(W?U-s>45?U-s:16:U))C.shadow.intensity=q.now.shadows?1:0,c();f=I,D?.(_)}Y.run=()=>J.setAnimationLoop(U2),Y.info=()=>({calls:Y.calls,tris:Y.tris,dpr:+V.toFixed(2),level:q.level,sketches:Y.items.filter((I)=>I.dots).length,ready:Y.items.filter((I)=>I.ex).length,failed:Y.items.filter((I)=>I.state==="failed").map((I)=>I.project.id)});let K2=(I)=>I.state==="failed"||I.ex&&(I.fin>=1||!v.has(I.i))&&I.grow>=1||I.state==="waiting"&&q.now.models<99&&!!I.dots&&I.grow>=1;return Y.settled=()=>N>20&&j===innerWidth&&m===innerHeight&&(Y.close>=0?Y.items[Y.close].zoom>=1&&K2(Y.items[Y.close]):Y.items.every((I)=>K2(I)||!I.seen&&I.state!=="loading"&&I.el.getBoundingClientRect().top>=m*1.6)),Y.redraw=()=>t=!0,Y}function V1(O,M,{damp:B=0.985,speed:D=0.24}={}){let J=new Float32Array(O*M),A=new Float32Array(O*M);return{w:O,h:M,get field(){return J},press(C,Q,Z,X){let $=C*O,H=Q*M,x=Math.ceil(Z*2.5);for(let b=Math.max(1,H-x|0);b<Math.min(M-1,H+x);b++)for(let q=Math.max(1,$-x|0);q<Math.min(O-1,$+x);q++){let r=((q-$)**2+(b-H)**2)/(Z*Z);if(r<6)J[b*O+q]-=X*Math.exp(-r)}},step(){for(let C=1;C<M-1;C++)for(let Q=1,Z=C*O+1;Q<O-1;Q++,Z++)A[Z]=(2*J[Z]-A[Z]+D*(J[Z-1]+J[Z+1]+J[Z-O]+J[Z+O]-4*J[Z]))*B;[J,A]=[A,J]},energy(){let C=0;for(let Q=0;Q<J.length;Q++)C+=J[Q]*J[Q];return C}}}var i2=15,k1=4,g2={ramp:[..." .`-,:~=+≈*oO%#"],edge:[..."_/|\\"]},z1=[...g2.ramp,...g2.edge].join(""),q2=z1+Array.from({length:95},(O,M)=>String.fromCharCode(32+M)).filter((O)=>!z1.includes(O)).join(""),XO=Object.fromEntries(["/\\","()","[]","<>","{}"].flatMap(([O,M])=>[[O,M],[M,O]])),e2=(O)=>{let M=O.replace(/^\n|\n *$/g,"").split(`
`),B=Math.max(...M.map((D)=>D.length));return M.map((D)=>D.padEnd(B))},ZO=(O)=>e2(O).map((M)=>[...M].reverse().map((B)=>XO[B]||B).join("")).join(`
`),z=String.raw,b2=(...O)=>O.map((M)=>({f:[M]})),R=(O,M={})=>({f:[O],...M}),O2=(O,M,...B)=>({f:B,every:O,seq:M}),N1=z`
      ___    /
     /   \  /
    /  :  \/
    |  : [#]
   /   : / \
   |   :/  |
  /    o    \
  |_________|
 [___________] `,_O=z`
       |
     /-|-\
    /  |  \
    | [#] |
   /   |   \
   |   |   |
  /    o    \
  |_________|
 [___________] `,T0=z`
    __________
   |##########|
   |          |
   |          |
 @@|        @@|
@@@'       @@@' `,QO=z`
   |\
   | \
   |  )
   | /
 @@|
@@@' `,Y0=z`
   |
   |
   |
 @@|
@@@' `,w2=z`
 |\
 | )
@| `,FO=z`
  | |
--|-|-
--|-|-
  | | `,KO=z`
   |     |
   |     |
   |     |
   |     |
    \___/
      |
      |
      O    `,PO=z`
   |     |
 ( |     | )
(( |     | ))
 ( |     | )
    \___/
      |
      |
      O    `,RO=[0,1,2,3].map((O)=>[1,2,3,4].map((M,B)=>B===O?`[${M}]`:` ${M} `).join("")),TO=(O)=>[" "+"_".repeat(27)+" ","|  |#| |#|  |  |#| |#| |#|  |","|  |#| |#|  |  |#| |#| |#|  |","|   |   |   |   |   |   |   |","|"+[0,1,2,3,4,5,6].map((M)=>M===O?"@@@":"___").join("|")+"|"].join(`
`),$1=(O)=>[" ___________ ","|  |#| |#|  |","|  |#| |#|  |","|   |   |   |","|"+[0,1,2].map((M)=>M===O?"@@@":"___").join("|")+"|"].join(`
`),YO=z`
                __.
           __.-' /
      __.-'     /
  _.-'_________/___
 |__|______________)
 '--'|      |     |
     |      |     |
     o      o     o `,GO=z`
----------|\-----------|---
----|-----|-)----------|---
----|-----|----@|----@@|---
--@@|---@@|-----|----------
----------------|---------- `,VO=z`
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
  (@_/ `,zO=z`
  .--.
 /    \  o
(@)    |
       |  o
      /
    .'
 _.'       `,NO=z`
  __  __
 / _|/ _|
| |_| |_
|  _|  _|
|_| |_|   `,$O=z`
          ___---
   ___----
<--
   '''----___
             --- `,LO=z`
   .---.
 .'     '.
/    o    \ `,EO=z`
||--3--------|\--------|---||
||-----|-----|-)-------|--o||
||--4--|-----|-------@@|---||
||-----|---@@|------------o||
||---@@|-------------------|| `,UO=z`
||
||o
||o
|| `,jO=z`
        |=|
       /===\
      /     \
     /=======\
    /         \
   /===========\
  /             \
 /===============\ `,L1=z`
        .--.
   .---'    '--.
 .'             '.
(                 )-.
 '--.___.-----.____) `,SO=z`
  .-.
.(   )-.
'-.___.-' `,E1=z`
  |
--*--
  | `,WO=z`
        *



*
               *
            .

       * `,HO=z`
    _.-.
  .' .'
 /  /
|  |
 \  \
  '. '.
    '-.- `,fO=z`
   ____         oo
  |_[]_|   _    ||
   |  |___( )___||_
   |  |            )
  _|__|____________|_
 =(O)=(O)==(o)==(o)==\  `,uO=["(o)     (o)","(-)     (-)"],bO=[z`
     .-.
     '-'

 ___     ___
|   |   |   |
|   |   |   |
|   '---'   |
|___________| `,z`
    .---.
    |   |
    '---'
 ___     ___
|   |   |   |
|   |   |   |
|   '---'   |
|___________| `,z`



 ___.---.___
|   |###|   |
|   |###|   |
|   '---'   |
|___________| `],qO=[z`

     ____
     \  /
      \/
 __        __
|  \      /  |
|   \    /   |
|    \  /    |
|_____\/_____| `,z`
   ________
   \      /
    \    /
     \  /
 __   \/   __
|  \      /  |
|   \    /   |
|    \  /    |
|_____\/_____| `,z`




 ____________
|  \######/  |
|   \####/   |
|    \##/    |
|_____\/_____| `],mO=z`
   .---.
 .'     '.
|         |
|         |
 '.     .'
   '---'   `,kO=z`
 _______________
|    .-----.    |
|  .'       '.  |
|  |         |  |
|  '.       .'  |
|    '-----'    |
|_______________| `,G0=z`
   /\
  /  \
 /    \
/______\ `,U1=(O)=>"+"+"---+".repeat(O),xO=(O,M="")=>"|"+[...O].map((B,D)=>M.includes(D)?`(${B})`:` ${B} `).join("|")+"|",yO=(O)=>["FOUR","SPEL","LAIN","WORD"].flatMap((M,B)=>[U1(4),xO(M,O[B])]).concat(U1(4)).join(`
`),hO=(O)=>`.---.
| ${O} |
'---'`,j1=z`
  _____
 /     \__________
|                 |
|-----------------|
|                 |
|                 |
|_________________| `,wO=z`
      _.---._
   .-'   |   '-.
  /      |      \
 |       |       |
 |       '-------|
  \     /       /
   '-._/     _.'
       '---''    `,gO=z`
 ________
|        |\
|  0110  |_\
|  1001     |
|  0111     |
|  1010     |
|___________| `,iO=z`
     ___
 ___[___]___
[___________]
 | |  |  | |
 | |  |  | |
 | |  |  | |
 |_|__|__|_| `,nO=[10,8,6,4,2].map((O)=>`[${"#".repeat(O)}${".".repeat(10-O)}]`),S1=z`
  _____
 / ___ \
|_/   \ |
     / /
    / /
   |_|
    _
   (_)    `,cO=z`
            /
           /
          /
 \       /
  \     /
   \   /
    \_/   `,W1=(O,M)=>`.----------------.
| ${O}  ----------- |
|    ----------- |
|    ------      |
|                |
| ${M} |
'----------------'`,pO=(O)=>[0,1,2].map((M)=>`[${M<O?"x":" "}] ${["-------","----------","-----"][M]}`).join(`
`),H1=z`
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
 '           `,tO=z`
 ___________
|           |\
|  ~~~~~~~  |_\
|  ~~~~~~~~~~  |
|  ~~~~~~~~    |
|  ~~~~~~~~~   |
|  ~~~~        |
|______________| `,vO=z`
 __________________
|            \ | / |
|    /\      -(_)- |
|   /  \     / | \ |
|  /____\          |
|  | [] |   ~~~~~  |
|  |____|  ~~~~~~~ |
|__________________| `,lO=z`
 ___________________
|___|_|_____________\__
|___|_|_____________/--' `,dO=["~","~~e","~~eee","~~eeeee~","~~eeeee~~oO","~~eeeee~~oOo~~"],aO=z`
  .-.
  |=|
  |=|
( '-' )
 '-.-'
  _|_ `,f1=z`
    .
   / \
  /   \
 /     \
|       |
 \     /
  '---'   `,V0=z`
 .
( )
 ' `,sO=z`
   _     _
  / )   ( \
  \ '\ /' /
   '--Y--'
      |
  .---'---.
  \_______/
   |     |
   |_____| `,u1=z`
  _   _
 ( \ / )
  '-Y-'
    |
 .,_|_,. `,oO=z`


    ,
    |
 .,_|_,. `,rO=z`
          __..
      _.-'  /|
    .'   / / |
   /   / /  /
  |  / /  .'
  |/_/__.'
  /
 / `,eO=z`
     __|__
  ______|____
 |___        \
     '---.   |
         |___| `,OD=[1,2,3,0].map((O)=>[...e2(eO),...[1,2,3].map((M)=>" ".repeat(11)+(M===O?M===1?"'":"o":" "))].join(`
`)),b1=z`
     +----------+
    /|         /|
   / |        / |
  +----------+  |
  |  |       |  |
  |  +-------|--+
  | /        | /
  |/         |/
  +----------+   `,DD=z`
 +------------------+
 |\                /|
 | \              / |
 |  +------------+  |
 |  |            |  |
 |  |            |  |
 |  +------------+  |
 | /              \ |
 |/                \|
 +------------------+ `,ID=z`
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o
|   |   |   |   |
o---o---o---o---o `,q1=[z`
  \ | /
 -- * --
  / | \ `,z`
   .:.
  -:*:-
   ':'   `],MD=[z`
                      '
 _______________    '  .
(_______________)====--*
                     . '  `,z`
                       .
 _______________     . '
(_______________)====--*
                    '  .  `],BD=["o=::::::::::=o","o=**********=o"],m1=(O)=>` .${"-".repeat(O.length+2)}.
(  ${O}  )
 '--. .${"-".repeat(O.length-3)}'
    |/`,JD=z`
 ____   ____
|    | |    |
|_   | |_   |
  /  /   /  /
 /__/   /__/  `,AD=z`
      _
    .' '.
   /     \
   |     |
   |     |
  /       \
 '---------'
      O      `,CD=z`
      _
  ( .' '. )
 ( /     \ )
   |     |
   |     |
  /       \
 '---------'
       O     `,XD=[z`
|
|- - - - - - - - - -
|
|      _      __
|_/\__/ \_/\_/  \___
+------------------- `,z`
|               /\
|- - - - - - - /- \-
|             /    \
|      _     /
|_/\__/ \_/\/
+------------------- `],n2={steady:{ramp:[" ",".","'","`'","-",":",";","|","!","1234","1234","d&b&","dbqp","#b#b","@"],edge:["_","/","|","\\"],big:[O2(0.357,[0,1,2,1],N1,_O,ZO(N1)),R(T0),O2(0.8,[0,1],KO,PO),R(QO),R(Y0)],small:[O2(0.714,[0,1,2,3],...RO),R(w2),R(FO),R(Y0),R(w2)]},pianoroom:{ramp:[" ",".","'","-","_",":","=","|:|:","|!|!","|'|'","| | ","|#| ","|#|#","H","#"],edge:["_","/","|","\\"],big:[O2(0.5,[7,0,2,4,7,5,4,2],...[0,1,2,3,4,5,6,7].map(TO)),R(YO),R(GO),O2(0.6,[3,0,1,2,1],...[0,1,2,3].map($1)),R(T0)],small:[R(w2),R(Y0),O2(0.6,[3,2,3,0],...[0,1,2,3].map($1)),R(w2)]},compositions:{ramp:[" ",".","'","-","-","~",":","=","rit.","poco","dim.","mp-p","mfmf","ff","#"],edge:["_","/","|","\\"],big:[R(VO),R(EO),R(NO),R(zO),R($O),R(T0)],small:[...b2("rit.","a tempo","cresc.","dolce","pp","sfz","D.C. al Fine"),R(LO),R(w2),R(UO)]},livepad:{ramp:[" ",".","'","`","-","~",",~","~s~c","c~s~","eeee","eses","oeoe","S&S&","&","@"],edge:["_","/","|","\\"],big:[R(H1),R(tO),R(vO),R(lO),R(H1),R(aO)],small:[O2(0.45,[0,1,2,3,4,5,5,5,5],...dO.map((O)=>O.padEnd(14))),...b2("~~oOo~~","eeeeee~","x o x"),R(G0)]},"down-the-line":{band:[0,0.42],ramp:[" ",".","'","`","-",":","~","=","-=-=","=|=|","=H=H","x","X","H","#"],edge:["_","/","=","\\"],big:[R(HO,{once:!0}),R(WO,{once:!0}),R(L1),R(jO),R(fO,{once:!0}),R(L1)],small:[{...O2(0.22,[...Array(14).fill(0),1,0,1,...Array(11).fill(0)],...uO),once:!0},R(E1),R("*"),R("+"),R(SO),R(E1),R("*"),R(".")]},"just-fits":{ramp:[" ",".","'","-",",",":","^","<>","[]","()","<>[]","()<>","o","O","@"],edge:["_","/","|","\\"],big:[O2(0.9,[0,1,2,2],...bO),O2(1.1,[0,1,2,2],...qO),R(kO),R(mO),R(G0)],small:[R(G0),...b2("[]","()","/\\","<>"),R(`.---.
|   |
'---'`),R(`.-.
'-'`)]},fourspell:{ramp:[" ",".","'","-","-",":","i","tile","line","word","spel","four","PLAY","WORD","M"],edge:["_","/","|","\\"],big:[O2(0.7,[0,1,2,3,4,4,4],...[["","","",""],["","","","0"],["","","","01"],["","","","012"],["","","","0123"]].map(yO)),R(`.---.---.---.
| J | O | T |
'---'---'---'`),R(`[W]--[O]--[R]
             \\
             [D]`),R(`.---.---.
| W | E |
'---'---'`)],small:["Q","A","Z","E","R","S","O","T"].map((O)=>R(hO(O)))},reclaim:{ramp:[" ",".","'","-","-",":","=","0110","1001","0110","1101","0010","0B0B","8","#"],edge:["_","/","|","\\"],big:[R(j1),R(wO),R(gO),R(iO),R(j1)],small:[O2(0.6,[0,1,2,3,4,4,4],...nO),...b2("01101001","11000110","KB","MB","GB","TB","/..")]},byoself:{ramp:[" ",".","'","-","-",":",";","?","?:?;","yes?","no? ","ask?","YES?","&","#"],edge:["_","/","|","\\"],big:[O2(1.1,[0,0,1,1],W1("?","[yes]    [no] "),W1("v","[YES]     no  ")),R(S1),R(cO),O2(0.9,[0,1,2,3,3,3],...[0,1,2,3].map(pO)),R(S1)],small:[...b2("yes?","no?","[?]","[x]","??","or ...?"),R("?")]},plants:{ramp:[" ",".","'","`",",",":","~",",'","v","vYvy","yvYv","o","oOo0","0","@"],edge:["_","/","|","\\"],big:[R(sO),R(f1),R(rO),O2(0.5,[0,1,2,3],...OD),R(f1)],small:[O2(1.5,[0,1,1,1,1],oO,u1),R(V0),R(V0),R(u1),R(V0)]},filament:{ramp:[" ",".","'","-","-",":","~","=","-=-=","+-+-","o--o","*-*-","*","%","#"],edge:["_","/","|","\\"],big:[R(DD),R(ID),R(b1),O2(0.3,[0,1],...MD),R(b1)],small:[O2(0.25,[0,1,0,0,1],...q1),O2(1.2,[0,1,1],...BD),O2(0.4,[0,1,1],...q1),R("o---o"),R("*")]},talks:{ramp:[" ",".","'","-","-",":","=","+","200 ","p99 ","99.9","404 ","503 ","!","#"],edge:["_","/","|","\\"],big:[O2(0.28,[0,1,0,1,0,1,0,0,0,0,0,0],AD,CD),O2(1.8,[0,1],...XD),R(JD),R(m1("99.9%")),R(m1("200 OK"))],small:[O2(0.5,[0,1],"(!)","( )"),...b2("99.95%","p99","5xx","200 OK","...")]}};function N0(O){let M=new Float32Array(76);return[...O.ramp,...O.edge].forEach((B,D)=>{let J=[...B];for(let A=0;A<4;A++)M[D*4+A]=q2.indexOf(J[A%J.length])}),M}function ZD(O,M=0,B=0){let D=e2(O);M=Math.max(M,D[0].length),B=Math.max(B,D.length);let J=(X,$)=>D[$]?.[X]??" ",A=new Uint8Array(M*B),C=[],Q=(X,$)=>{if(X>=0&&$>=0&&X<M&&$<B&&!A[$*M+X]&&J(X,$)===" ")A[$*M+X]=1,C.push(X,$)};for(let X=0;X<M;X++)Q(X,0),Q(X,B-1);for(let X=0;X<B;X++)Q(0,X),Q(M-1,X);while(C.length){let X=C.pop(),$=C.pop();Q($+1,X),Q($-1,X),Q($,X+1),Q($,X-1)}let Z=[];for(let X=0;X<B;X++)for(let $=0;$<M;$++)if(!A[X*M+$])Z.push($,X,q2.indexOf(J($,X)));return Z}function _D(O,M,B){let D=M+4,J=new Uint8Array(D*(B+2)),A=[];for(let C=0;C<O.length;C+=3)J[(O[C+1]+1)*D+O[C]+2]=1;for(let C=0;C<B+2;C++)for(let Q=0;Q<D;Q++){if(J[C*D+Q])continue;let Z=!1;for(let X=-1;X<=1&&!Z;X++)for(let $=-2;$<=2;$++)if(C+X>=0&&C+X<B+2&&Q+$>=0&&Q+$<D&&J[(C+X)*D+Q+$]){Z=!0;break}if(Z)A.push(Q-2,C-1)}return A}var O0=254,z0=new Map;function x1(O){if(!z0.has(O)){let M=O.f.map(e2),B=Math.max(...M.map((A)=>A[0].length)),D=Math.max(...M.map((A)=>A.length)),J=O.f.map((A)=>ZD(A,B,D));z0.set(O,{w:B,h:D,frames:J,calm:J.map((A)=>_D(A,B,D)),seq:O.seq||[0],every:O.every||1,once:!!O.once})}return z0.get(O)}var QD=Math.PI*2,$0=(O,M,B)=>Math.min(B,Math.max(M,O)),y1=(O,M,B)=>O.x-B<M.x+M.w&&M.x-B<O.x+O.w&&O.y-B<M.y+M.h&&M.y-B<O.y+O.h;function h1(O,{random:M=Math.random,still:B=!1}={}){let D=[],J=O.band||[0,1],A=0,C=0,Q=[],Z=null,X=0,$={big:0,small:0},H=!0,x=()=>{let V=A*C*(J[1]-J[0]);return{big:$0(Math.round(V/1300),2,12),small:$0(Math.round(V/1100),3,14)}},b=(V)=>V.x<1||V.y<1||V.x+V.w>A-1||V.y+V.h>C-1||Q.some((j)=>y1(V,j,1));function q(V,j){let m=null,N=-1e9;for(let f=0;f<40;f++){let d={x:Math.floor(M()*(A-V+1)),y:Math.floor(C*J[0]+M()*(C*(J[1]-J[0])-j+1)),w:V,h:j};if(b(d)||D.some((k)=>y1(d,k,3)))continue;let t=d.x+V/2,I2=d.y+j/2,w=40;for(let k of D)w=Math.min(w,Math.hypot(t-k.x-k.w/2,(I2-k.y-k.h/2)*1.75));if(Z)w-=160*Math.max(0,1-Math.hypot((t-Z.x)/Z.rx,(I2-Z.y)/Z.ry));if(w>N)N=w,m=d}return m}function r(V){let j=O[V];for(let m=0;m<j.length;m++){let N=x1(j[$[V]++%j.length]);if(N.once&&D.some((d)=>d.d===N))continue;let f=q(N.w,N.h);if(!f)continue;return D.push({...f,kind:V,d:N,ox:0,oy:0,s:H||B?1:0,age:0,life:16+M()*30,drift:(M()<0.5?-1:1)*(0.12+M()*0.2),beat:M()*9,going:!1}),!0}return!1}let o=()=>{let V=x();for(let j of["big","small"])for(let m=D.filter((N)=>N.kind===j).length;m<V[j];m++)if(!r(j))break};return{items:D,lay(V,j,m,N){let f=V!==A||j!==C;if(A=V,C=j,Q=m,Z=N,f)D.length=0,H=!0;if(H)o(),H=!1},step(V,j){for(let m=D.length-1;m>=0;m--){let N=D[m];if(N.age+=V,N.beat+=V,!B){N.x+=N.drift*V;let f=j(N.x+N.w/2,N.y+N.h/2)*QD,d=N.kind==="big"?1:0.7,t=Math.sin(f)*1.5*d,I2=-Math.cos(f)*1.25*d;if(Math.abs(t-N.ox)>0.7)N.ox=Math.round(t);if(Math.abs(I2-N.oy)>0.7)N.oy=Math.round(I2);if(N.age>N.life)N.going=!0}if(b(N))N.going=!0;if(N.s=$0(N.s+(N.going?-V/1.1:V/1.6),0,1),N.going&&N.s<=0)D.splice(m,1)}if((X-=V)<0)X=0.7,o()},write(V,j,m=A){for(let N of D){let f=N.d,d=B?f.seq[0]:f.seq[Math.floor(N.beat/f.every)%f.seq.length],t=f.frames[d],I2=f.calm[d],w=Math.round(N.x)+N.ox,k=Math.round(N.y)+N.oy,Y=Math.round(N.s*255);for(let a=0;a<t.length;a+=3){let M2=w+t[a],i=k+t[a+1];if(M2<0||i<0||M2>=A||i>=C||j&&!j(M2,i))continue;let v=(i*m+M2)*2;V[v]=t[a+2]+1,V[v+1]=Y}for(let a=0;a<I2.length;a+=2){let M2=w+I2[a],i=k+I2[a+1];if(M2<0||i<0||M2>=A||i>=C||j&&!j(M2,i))continue;let v=(i*m+M2)*2;if(!V[v])V[v]=O0,V[v+1]=Y}}}}}var V2=i2+k1,FD=`#version 300 es
precision highp float; out vec4 o;
uniform vec2 uRes, uCell; uniform float uT, uGlow; uniform vec3 uCur; uniform sampler2D uAtlas, uSim, uQuiet, uArt;
uniform vec4 uLut[${V2*2}], uRing; uniform vec2 uSheet; uniform float uFloat;   // letters of the old sea, then the new; where the change started, how far it has spread, whether it is on; the atlas in letters; are there drawings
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
  float g=floor(I*${i2-0.01});
  float lean=-along.x/min(along.y,-1e-4);                                       // slope of the front, up to the right is positive
  if(p<.085&&broken>.2&&e<-.02&&hole<.5&&I>.12) g=${i2}.+(abs(lean)<.28?0.:abs(lean)>2.2?2.:lean>0.?3.:1.); vec2 in_=fract(px/uCell);
  int k=int(g), four=int(cell.x)&3; float row=0., front=0.;
  // the change of sea: a ring that spreads, letters turning over as it passes
  if(uRing.w>0.){
    float behind=uRing.z-length((uv-uRing.xy)*vec2(asp,1.))+(hash(cell+5.7)-.5)*.10;
    if(behind>0.){ front=exp(-behind*behind/.012)*(1.-quiet); if(hash(cell+floor(uT*18.))<front*1.3) k=3+int(hash(cell.yx+floor(uT*14.))*11.); I=max(I,front*.62); k+=${V2}; }
  }
  // drawings: a crest, the wake and the cursor pull their letters apart, and they gather again behind it
  if(uFloat>0.){
    float torn=min(1.,smoothstep(.30,.80,face*(.22+.78*broken))+smoothstep(.12,.60,abs(sim))+hole*.3+foam*.3+front*.8);
    vec2 to=(vec2(hash(cell+3.1),hash(cell.yx+7.7))-.5)*torn*vec2(9.,4.); vec2 a=texelFetch(uArt,ivec2(clamp(floor(q*uRes/uCell+to),vec2(0.),floor(uRes/uCell))),0).rg;
    float letter=a.r*255.-1., here=a.g*(1.-smoothstep(.12,.45,quiet));
    if(letter>${O0-2}.){ if(k%${V2}<${i2}){ int low=int(float(k%${V2})*(1.-.75*here*(1.-torn))); k=k-k%${V2}+low; } else if(torn<.5) k=k-k%${V2}; }
    else if(letter>=0.&&hash(cell+11.3)<=here-torn*.45){ k=-1; g=letter; row=1.; I=max(I,.92+swell); }
  }
  if(k>=0) g=uLut[k][four];
  float ink=texture(uAtlas,vec2(g+in_.x,in_.y+row)/uSheet).r;
  float light=uCur.z*exp(-dc*dc/.16);                                   // wide, soft
  vec3 ground=mix(vec3(.022,.026,.040),vec3(.050,.040,.066),shimmer)+vec3(.012,.020,.024)*(1.-uv.y)+vec3(.050,.055,.068)*light*uGlow;
  vec3 tint=nacre(shimmer*.9+uv.x*.22+uT*.012+sim*.12);
  o=vec4(ground+tint*ink*(.12+.40*I+.20*light*uGlow),1.);
}`,KD=`#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0,1); }`;function w1(O,{reduced:M,font:B}){let D=O.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!D)return null;let J=(F,E)=>{let T=D.createShader(F);if(D.shaderSource(T,E),D.compileShader(T),!D.getShaderParameter(T,D.COMPILE_STATUS))console.error("sea",D.getShaderInfoLog(T));return T},A=D.createProgram();D.attachShader(A,J(D.VERTEX_SHADER,KD)),D.attachShader(A,J(D.FRAGMENT_SHADER,FD)),D.linkProgram(A),D.useProgram(A),D.bindBuffer(D.ARRAY_BUFFER,D.createBuffer()),D.bufferData(D.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),D.STATIC_DRAW),D.enableVertexAttribArray(0),D.bindAttribLocation(A,0,"p"),D.vertexAttribPointer(D.getAttribLocation(A,"p"),2,D.FLOAT,!1,0,0);let C=Object.fromEntries(["uRes","uCell","uT","uGlow","uCur","uAtlas","uSim","uQuiet","uArt","uLut","uRing","uSheet","uFloat"].map((F)=>[F,D.getUniformLocation(A,F)])),Q=(F,E)=>{let T=D.createTexture();D.activeTexture(D.TEXTURE0+F),D.bindTexture(D.TEXTURE_2D,T);for(let p of[D.TEXTURE_MIN_FILTER,D.TEXTURE_MAG_FILTER])D.texParameteri(D.TEXTURE_2D,p,E);for(let p of[D.TEXTURE_WRAP_S,D.TEXTURE_WRAP_T])D.texParameteri(D.TEXTURE_2D,p,D.CLAMP_TO_EDGE);return T},Z=Q(0,D.LINEAR);Q(1,D.LINEAR),Q(2,D.LINEAR),D.uniform1i(C.uAtlas,0),D.uniform1i(C.uSim,1),D.uniform1i(C.uQuiet,2),Q(3,D.NEAREST),D.uniform1i(C.uArt,3),D.pixelStorei(D.UNPACK_ALIGNMENT,1);let X=V1(144,84),$=new Uint8Array(X.w*X.h),H=document.createElement("canvas");H.width=160,H.height=100;let x=H.getContext("2d",{willReadFrequently:!1}),b=1,q=1,r=1,o=8,V=14,j=40,m=0,N=3,f={x:0.5,y:0.5,k:0,want:0,px:0.5,py:0.5},d=!1;function t(){let F=Math.round(o*r),E=Math.round(V*r),T=d?q2.length:V2,p=document.createElement("canvas");p.width=F*T,p.height=d?E*2:E;let n=p.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,p.width,p.height),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font=`${E*0.86}px ${B}`;let X2=(K2,I,_)=>{if(n.save(),n.beginPath(),n.rect(I*F,_,F,E),n.clip(),_)n.translate((I+0.5)*F,_+E*0.52),n.scale(U2,1),n.fillText(K2,0,0),n.strokeText(K2,0,0);else n.fillText(K2,(I+0.5)*F,E*0.52);n.restore()},U2=1;if([...q2].slice(0,T).forEach((K2,I)=>X2(K2,I,0)),d)n.strokeStyle="#fff",n.lineWidth=E*0.03,n.font=`${E}px ${B}`,U2=F/n.measureText("-").width,[...q2].forEach((K2,I)=>X2(K2,I,E));D.activeTexture(D.TEXTURE0),D.bindTexture(D.TEXTURE_2D,Z),D.texImage2D(D.TEXTURE_2D,0,D.R8,D.RED,D.UNSIGNED_BYTE,p),D.uniform2f(C.uCell,F,E),D.uniform2f(C.uSheet,T,d?2:1),v=F/r,Q2=E/r}let I2=(F)=>({id:F,lut:N0(n2[F]||g2),float:n2[F]?h1(n2[F],{still:M}):null}),w=new Float32Array(V2*8),k={x:0.5,y:0.5,s:1,r:0,far:1,on:!1},Y=null,a={id:null,lut:N0(g2),float:null},M2=1,i=1,v=o,Q2=V,T2=new Uint8Array(2),N2=[],L=null,g=!1,S=1.15;function c(){w.set((Y||a).lut,0),w.set(a.lut,V2*4),D.uniform4fv(C.uLut,w),D.uniform4f(C.uRing,k.x,k.y,k.r,k.on?1:0)}let B2=()=>{for(let F of[Y,a])F?.float?.lay(Math.floor(b/v),Math.floor(q/Q2),N2,L)},e=(F,E)=>{F*=123.34,E*=345.45,F-=Math.floor(F),E-=Math.floor(E);let T=F*(F+34.345)+E*(E+34.345);return F=(F+T)*(E+T),F-Math.floor(F)},$2=(F,E)=>{let T=Math.floor(F),p=Math.floor(E),n=F-T,X2=E-p;n=n*n*(3-2*n),X2=X2*X2*(3-2*X2);let U2=e(T,p),K2=e(T,p+1);return(U2+(e(T+1,p)-U2)*n)*(1-X2)+(K2+(e(T+1,p+1)-K2)*n)*X2},f2=(F,E)=>{let T=1/(Math.min(1,Math.max(0,(E*Q2/q+0.05)/1.05))*0.95+0.3),p=(F*v/b-0.5)*(b/q)*T,n=T*2.6,X2=(n*3.1+j*0.5+p*0.9+$2(p*1.25+3,j*0.04)*4.6+$2(p*3.1+9,n*0.6+j*0.07)*1.7)/6.2831;return 1-(X2-Math.floor(X2))};function Y2(F){if(k.on){k.s+=F/S;let p=Math.min(1,k.s);if(k.r=k.far*p*(0.35+0.65*p),k.s>=1.25)k.on=!1,Y=null;if(c(),!k.on)g=!0}let E=Y?.float||a.float;if(!E&&!g)return;g=!!E,T2.fill(0);let T=(p,n)=>Math.hypot(((p+0.5)*v/b-k.x)*(b/q),(n+0.5)*Q2/q-k.y)<k.r;if(Y?.float)Y.float.step(F,f2),Y.float.write(T2,k.on?(p,n)=>!T(p,n):null,M2);if(a.float)a.float.step(F,f2),a.float.write(T2,k.on?T:null,M2);D.activeTexture(D.TEXTURE3),D.texSubImage2D(D.TEXTURE_2D,0,0,0,M2,i,D.RG,D.UNSIGNED_BYTE,T2),D.uniform1f(C.uFloat,E?1:0)}return{resize(F=1){b=innerWidth,q=innerHeight,r=Math.min(devicePixelRatio||1,2)*F,O.width=Math.round(b*r),O.height=Math.round(q*r),D.viewport(0,0,O.width,O.height),D.uniform2f(C.uRes,O.width,O.height),t(),M2=Math.floor(b/v)+1,i=Math.floor(q/Q2)+1,T2=new Uint8Array(M2*i*2),D.activeTexture(D.TEXTURE3),D.texImage2D(D.TEXTURE_2D,0,D.RG8,M2,i,0,D.RG,D.UNSIGNED_BYTE,T2),c()},theme(F,E=b/2,T=q/2){if(!n2[F])F=null;if(F===a.id)return;if(!d)d=!0,t();Y=a,a=I2(F);let p=b/q;Object.assign(k,{x:E/b,y:T/q,r:0,s:M?1:0,on:!0}),k.far=Math.hypot(Math.max(k.x,1-k.x)*p,Math.max(k.y,1-k.y))+0.1,c()},quiet(F,E){N2=F.map((T)=>({x:T.left/v,y:T.top/Q2,w:T.width/v,h:T.height/Q2})),L=E&&{x:(E.left+E.width/2)/v,y:(E.top+E.height/2)/Q2,rx:E.width*0.42/v,ry:E.height*0.36/Q2},x.globalCompositeOperation="source-over",x.filter="none",x.fillStyle="#000",x.fillRect(0,0,160,100),x.filter="blur(2px)",x.fillStyle="#fff";for(let T of F)x.fillRect(T.left/b*160-1,T.top/q*100-1,T.width/b*160+2,T.height/q*100+2);D.activeTexture(D.TEXTURE2),D.texImage2D(D.TEXTURE_2D,0,D.R8,D.RED,D.UNSIGNED_BYTE,H)},cursor(F,E,T){if(f.want=T?1:0,T)f.x=F/b,f.y=E/q},drop(F,E,T=1.6){X.press(F/b,E/q,2.2,T)},frame(F){if(j+=F*(M?0.12:1),f.k+=(f.want-f.k)*Math.min(1,F*4),!M){if((N-=F)<0)N=5+Math.random()*7,X.press(0.08+Math.random()*0.84,0.12+Math.random()*0.66,2.6,2.4);for(m=Math.min(m+F,0.1);m>0.016;m-=0.016){let T=Math.hypot(f.x-f.px,f.y-f.py);if(f.want&&T>0.0004)X.press(f.x,f.y,2,Math.min(0.5,T*16));f.px+=(f.x-f.px)*0.6,f.py+=(f.y-f.py)*0.6,X.step()}}let E=X.field;for(let T=0;T<E.length;T++)$[T]=Math.max(0,Math.min(255,128+E[T]*90));D.activeTexture(D.TEXTURE1),D.texImage2D(D.TEXTURE_2D,0,D.R8,X.w,X.h,0,D.RED,D.UNSIGNED_BYTE,$),B2(),Y2(F),D.uniform1f(C.uT,j),D.uniform1f(C.uGlow,1),D.uniform3f(C.uCur,f.x,f.y,f.k),D.drawArrays(D.TRIANGLES,0,3)}}}var L0=(O,M,B)=>Math.min(B,Math.max(M,O)),PD=(O)=>O.replace(/index\.html$/,"").replace(/\/*$/,"/"),RD=(O)=>{try{return decodeURIComponent((O||"").slice(1))}catch{return""}};function E0({pathname:O,hash:M},B,D=!1){let J=PD(O),A=RD(M);if(J==="/"){let Z=B.find((X)=>X.id===A);return{id:Z?.id??null,section:"",moved:Z?.path??null}}let C=B.find((Z)=>Z.path===J);if(C)return{id:C.id,section:A,moved:null};let Q=D&&B.find((Z)=>Z.path&&J.startsWith(Z.path));return Q?{id:Q.id,section:A,moved:null,below:!0}:null}var m2=(O,M)=>!O?"/":O.path?O.path+(M?"#"+M:""):"/#"+O.id,i1=(O)=>!O?"Daniel O'Dea":O.title||`${O.name} - Daniel O'Dea`,TD=(O)=>new Date(O+"-02T00:00:00Z").toLocaleDateString("en-AU",{month:"long",year:"numeric",timeZone:"UTC"}),n1=(O)=>O.when||`${O.status} - as of ${TD(O.asOf)}`;function c1(O,M,B,D=!1){let J=D?0.5:0.12,A=D?0.35:0.88,C=0;return O.map((Q,Z)=>{let X=Math.max(C,Z?Math.min(Q.top-M*J,B):0),$=Math.max(X,Z?Math.min(Q.top+Q.height-M*A,B):M*0.03);return C=$,{stop:Q.stop,a:X,b:$}})}function p1(O,M){let B=0;while(B<O.length-1&&M>=O[B+1].a)B++;let D=O[B],J=O[B+1],A=J?L0((M-D.b)/Math.max(1,J.a-D.b),0,1):0;return{from:D.stop,to:(J||D).stop,k:A,depth:B+A,at:Math.round(B+A)}}var c2=288,YD=340,t1=(O,M)=>M?O*0.46:0,GD=(O)=>L0(O*0.03,20,56),g1=(O)=>L0((O-c2)*0.42,300,560);function v1(O,{W:M,H:B,narrow:D}){if(D)return{left:0,width:M};let J=GD(M),A=M-c2;if(O==="wide")return{left:c2,width:A};if(O==="left"){let C=c2+J+g1(M)+24;return{left:C,width:M-C}}return{left:c2,width:A-J-24-(O==="top"?YD:g1(M))}}var p2=(O)=>String(O).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),VD=(O)=>O.replace(/^https:\/\/danielodea\.com(?=\/)/,""),U0=(O)=>O.links.map(([M,B])=>`<a href="${p2(VD(B))}">${p2(M)}</a>`).join(""),l1=(O)=>O.map((M)=>`<div><h3>${p2(M.group)}</h3>${M.items.map((B)=>`<a href="${m2(B)}">${p2(B.name)}</a>`).join("")}</div>`).join(""),d1=(O,M)=>`<footer class="on">${O.links.length?`<p class="doors">${U0(O)}</p>`:""}<p>Next: <a href="${m2(M)}">${p2(M.name)}</a></p></footer>`,t2="How it works";var a1=(O,M,B)=>O+(M-O)*B,zD=(O)=>O*O*(3-2*O);function s1({stage:O,reduced:M,view:B,root:D,down:J,along:A,words:C,next:Q,changed:Z}){let X=new Map,$=Object.assign(document.createElement("i"),{className:"tall"});document.body.append($);let H=null,x=null,b=0,q=[],r=[],o=1,V=0,j=null,m,N=null,f=null,d=!1,t=-1,I2=-1,w=!1,k=()=>innerWidth<=820,Y=()=>D.firstElementChild;function a(L){if(!X.has(L.id))X.set(L.id,fetch(`/home/pages/${L.id}.html.txt`).then((g)=>{if(!g.ok)throw Error("page "+L.id+": "+g.status);return g.text()}).catch((g)=>{throw X.delete(L.id),g}));return X.get(L.id)}function M2(L){for(let g of D.querySelectorAll("[data-live]")){let S=[...g.childNodes].some((c)=>c.nodeType===8&&c.data.trim()==="live");if(L&&!S)continue;fetch(g.dataset.live).then((c)=>c.ok?c.text():Promise.reject(Error(c.status))).then((c)=>g.innerHTML=c).catch(()=>{})}}let i=()=>[...D.querySelectorAll("section[data-stop]")];function v(){if(!H)return;o=$.offsetHeight||innerHeight;let L=(S)=>S.getBoundingClientRect().top+scrollY,g=i();q=[{stop:"top",side:"top",top:0,height:o},...g.map((S)=>({stop:S.dataset.stop,side:S.dataset.side||"right",top:L(S),height:S.offsetHeight,el:S}))],r=c1(q,o,document.documentElement.scrollHeight-innerHeight,k()),V=k()?L(C)-6:0,t=-1,m=typeof N?.stops==="function"?N.stops(innerWidth<innerHeight):N?.stops}new ResizeObserver(()=>v()).observe(D);function Q2(){let L=i(),g=(S)=>S.querySelector("h2")?.textContent||S.id;if(J.hidden=A.hidden=!L.length,!L.length)return;J.removeAttribute("target"),J.href="#"+L[0].id,J.firstChild.data=(H.hint||t2)+" ",A.replaceChildren(...[{id:"",label:H.name},...L.map((S)=>({id:S.id,label:g(S)}))].map(({id:S,label:c})=>{let B2=document.createElement("a"),e=document.createElement("span");return B2.href="#"+S,e.textContent=c,B2.append(e),B2})),I2=-1}let T2=(L)=>{let{side:g}=L,S=v1(g,{W:innerWidth,H:o,narrow:k()});if(k())S.top=0,S.height=g==="top"?V:o*0.5;else S.top=24,S.height=o-48;return S},N2={get open(){return H},measure:v,early:(L)=>L.path&&D.dataset.id!==L.id&&a(L).catch(()=>{}),async show(L,g){let S=++b;N2.drop(),H=L,x=O.items[g],N=null,d=!1,j=null,t=I2=-1;let c=D.dataset.id===L.id;if(!c)D.replaceChildren(),D.dataset.id="",J.hidden=A.hidden=!0,v();let B2=L.page?L.page().catch((e)=>(console.error("page "+L.id,e),null)):null;if(!c)try{let e=await a(L);if(S!==b)return!1;D.innerHTML=`<div id="page-${L.id}">${e}${d1(L,Q(L))}</div>`,D.dataset.id=L.id}catch(e){if(S===b)console.error(e),J.hidden=!1,J.href=L.path,J.target="_self";return!1}return M2(c),Q2(),v(),Z(),B2?.then((e)=>{if(S===b)N=e,v()}),!0},to(L,g){let S=L&&document.getElementById(L),c=S&&D.contains(S)?S.closest("section"):null,B2=c?(S===c?c:S).getBoundingClientRect().top+scrollY-(S===c?t1(o,k()):o*0.16):0;if(scrollTo({top:B2,behavior:g&&!M?"smooth":"instant"}),c&&g){let e=c.querySelector("h2");if(e)e.tabIndex=-1,e.focus({preventScroll:!0})}return!!c},toLive(){let L=D.querySelector("[data-live]");if(L)scrollTo({top:L.getBoundingClientRect().top+scrollY-Math.max(o*0.2,(o-L.offsetHeight)/2),behavior:"instant"})},drop(){try{f?.leave?.()}catch(L){console.error(L)}f=null},shut(){b++,N2.drop(),H=null,O.travel?.(null),B.removeAttribute("style"),document.body.classList.remove("under"),J.hidden=A.hidden=!0},frame(L){if(!H||!r.length)return;let g=p1(r,scrollY),S=Math.floor(g.depth),c=q[S],B2=q[Math.min(S+1,q.length-1)],e=zD(g.k),$2=T2(c),f2=T2(B2),Y2={},h=j&&!M?1-Math.exp(-L*7):1;for(let F in $2)Y2[F]=a1($2[F],f2[F],M?Math.round(e):e);if(!j||Object.keys(Y2).some((F)=>Math.abs(Y2[F]-j[F])>0.2)){j=Object.fromEntries(Object.entries(Y2).map(([F,E])=>[F,j?a1(j[F],E,h):E]));for(let F in j)B.style[F]=j[F].toFixed(1)+"px";w=!0}else if(w)w=!1,Z();if(scrollY!==t)t=scrollY,document.body.classList.toggle("under",g.depth>0.12),O.travel?.({stops:m,from:g.from,to:g.to,k:g.k,depth:g.depth});if(g.at!==I2)I2=g.at,[...A.children].forEach((F,E)=>E===I2?F.setAttribute("aria-current","true"):F.removeAttribute("aria-current"));if(N?.mount&&!d&&(x.ex||x.state==="failed")){d=!0;try{f=N.mount(Y(),{exhibit:x.ex||null,stage:O,reduced:M})||{}}catch(F){console.error("page "+H.id,F)}}f?.frame?.(L)}};return N2}var o2=matchMedia("(prefers-reduced-motion: reduce)").matches,D2=(O)=>document.getElementById(O),j0=document.documentElement,v2=(O,M={},...B)=>{let D=Object.assign(document.createElement(O),M);return D.append(...B),D},F2=J0.flatMap((O)=>O.items),ND=D2("float"),r1=D2("contents"),H2=[],W2=[];r1.innerHTML=l1(J0);W2.push(...r1.querySelectorAll("a"));var o1=(O,M)=>Math.sin(O*12.9898+M*78.233)*(M?9:12);F2.forEach((O,M)=>{let B=v2("div",{className:"view"}),D=v2("article",{},B,v2("a",{className:"to",href:m2(O),textContent:O.name}),v2("span",{className:"line",textContent:O.line}),...O.path?[v2("a",{className:"deep",href:m2(O),textContent:O.hint||t2,ariaLabel:`${O.name}: ${O.hint||t2}`})]:[]);D.style.setProperty("--dx",o1(M,0)+"px"),D.style.setProperty("--dy",o1(M,1)+"px"),ND.append(D),H2.push({project:O,el:B,art:D}),D.addEventListener("pointerenter",()=>{W2[M].classList.add("lit"),G2?.early(O)}),D.addEventListener("pointerleave",()=>W2[M].classList.remove("lit")),W2[M].addEventListener("pointerenter",()=>{d2=M,G2?.early(O)}),W2[M].addEventListener("pointerleave",()=>d2=-1)});var d2=-1,G2,E2=w1(D2("sea"),{reduced:o2,font:'"Xanh Mono", ui-monospace, Menlo, monospace'}),A2=G1({canvas:D2("stage"),places:H2,reduced:o2,onframe:ED});window.eng=A2;H2.forEach((O,M)=>A2.bind(O.el,()=>A2.items[M],!1,()=>B0(O.project)));A2.bind(D2("close-view"),()=>A2.items[A2.close],!0);function W0(){let O=innerWidth<=820,M=O?0:288,B=m0(innerWidth-M-24,innerHeight-(O?0:26),F2.length,{min:O?165:230,tall:226});j0.style.setProperty("--cols",B.cols),j0.style.setProperty("--row",Math.floor(B.row)+"px"),E2?.resize(),a2(),s2(),A2.redraw()}var H0=0,a2=()=>{H0=0,E2?.quiet([...document.querySelectorAll("#who h1,#who>p,#contents,article .to,article .line,article .deep,#close:not([hidden]) .words,#page section>*,#page footer>*,#down,#along,body.near #hello,body.near .turn button")].filter((O)=>O.offsetParent!==null||O.closest("#who,#close")).filter((O)=>getComputedStyle(O).visibility!=="hidden").map((O)=>O.getBoundingClientRect()).filter((O)=>O.bottom>0&&O.top<innerHeight&&O.width),A2.close>=0?D2("close-view").getBoundingClientRect():null)},S0=D2("more");function s2(){let O=H2.filter((M)=>M.el.getBoundingClientRect().top+40>innerHeight).length;if(S0.hidden=!O||A2.close>=0||innerWidth<=820&&scrollY>60,O)S0.textContent=`${O} more below ↓`}S0.addEventListener("click",()=>scrollBy({top:innerHeight*0.8,behavior:o2?"auto":"smooth"}));history.scrollRestoration="manual";var L2=D2("close"),f0=()=>Math.random().toString(36).slice(2),M0=(O)=>B0(F2[(A2.close+O+F2.length)%F2.length]),z2=history.state?.k,k2={},S2=null,l2=null,I0=0;try{k2=JSON.parse(sessionStorage.getItem("ys"))||{}}catch{}var $D=k2[z2];if(!z2)history.replaceState({k:z2=f0()},"");G2=s1({stage:A2,reduced:o2,view:D2("close-view"),root:D2("page"),down:D2("down"),along:D2("along"),words:L2.querySelector(".words"),next:(O)=>F2[(F2.indexOf(O)+1)%F2.length],changed:()=>{a2(),s2()}});function B0(O,M=""){let B=m2(O,M);if(B!==location.pathname+location.hash)history.pushState({k:z2=f0()},"",B);u0(!0)}async function u0(O){let M=E0(location,F2,!0)||{id:null},B=F2.findIndex((X)=>X.id===M.id),D=F2[B]||null,J=O===!0?void 0:O==="start"?$D:k2[z2],A=document.body.classList;if(M.moved)history.replaceState(history.state,"",M.moved);if(D&&D===S2){if(J!==void 0)scrollTo({top:J,behavior:"instant"});else if(D.path)G2.to(M.section,!0);return}let C=(S2?D2("close-view"):H2[B]?.el)?.getBoundingClientRect();E2?.theme(D?.id??null,C&&C.left+C.width/2,C&&C.top+C.height/2);let Q=S2,Z=!!D?.path;if(S2=D,!Q&&D)I0=scrollY,l2=document.activeElement;if(Q?.path)G2.shut();if(document.title=i1(Z?D:null),W2.forEach((X,$)=>$===B?X.setAttribute("aria-current","true"):X.removeAttribute("aria-current")),A.toggle("near",!!D),A.toggle("page",Z),A.toggle("full",!!D?.full),L2.hidden=!D,!D){A2.shut(),scrollTo({top:J??I0,behavior:"instant"}),a2(),s2(),(l2?.isConnected&&l2!==document.body?l2:W2[F2.indexOf(Q)])?.focus?.({preventScroll:!0});return}if(Z)L2.setAttribute("role","main"),L2.removeAttribute("aria-modal");else{if(L2.setAttribute("role","dialog"),L2.setAttribute("aria-modal","true"),Q?.path)scrollTo({top:I0,behavior:"instant"});let X=H2[B].el.getBoundingClientRect();if(X.bottom<0||X.top>innerHeight)H2[B].art.scrollIntoView({block:"center"})}if(D2("close-name").textContent=D.name,D2("close-name").ariaLevel=Z?"1":null,D2("close-text").textContent=D.text,D2("close-when").textContent=n1(D),D2("close-links").innerHTML=U0(D),L2.style.setProperty("--in",0),requestAnimationFrame(()=>L2.style.setProperty("--in",1)),Z)scrollTo({top:0,behavior:"instant"});if(A2.open(B,D2("close-view")),a2(),s2(),Z?Q||l2!==document.body:!Q||Q.path)D2(Z?"close-name":"shut").focus({preventScroll:!0});if(Z&&await G2.show(D,B)&&S2===D){if(J!==void 0)scrollTo({top:J,behavior:"instant"});else if(M.section)G2.to(M.section);else if(M.below)G2.toLive()}}var e1=()=>B0(null);document.addEventListener("click",(O)=>{let M=O.target.closest?.("a[href]");if(!M||O.defaultPrevented||O.button||O.metaKey||O.ctrlKey||O.shiftKey||O.altKey||M.target||M.hasAttribute("download")||M.origin!==location.origin)return;let B=E0(M,F2);if(!B||B.id===null&&M.hash)return;let D=F2.find((J)=>J.id===B.id)||null;if(O.preventDefault(),!D&&!S2)scrollTo({top:0,behavior:o2?"auto":"smooth"});else{if(!D&&M.id==="home")I0=0;B0(D,B.section)}});D2("shut").addEventListener("click",e1);D2("prev").addEventListener("click",()=>M0(-1));D2("next").addEventListener("click",()=>M0(1));addEventListener("keydown",(O)=>{if(!S2||O.defaultPrevented||O.metaKey||O.ctrlKey||O.altKey||O.target.closest?.("input,select,textarea,[role=slider],[contenteditable]"))return;if(O.key==="Escape")e1();else if(O.key==="ArrowRight")M0(1);else if(O.key==="ArrowLeft")M0(-1)});var LD=()=>{if(history.state?.k)z2=history.state.k;else history.replaceState({k:z2=f0()},"");u0()};addEventListener("popstate",LD);addEventListener("pagehide",()=>{k2[z2]=scrollY;try{sessionStorage.setItem("ys",JSON.stringify(Object.fromEntries(Object.entries(k2).slice(-60))))}catch{}});addEventListener("resize",()=>{W0(),G2.measure()});addEventListener("scroll",()=>{k2[z2]=scrollY,H0=1,s2()},{passive:!0});addEventListener("pointermove",(O)=>E2?.cursor(O.clientX,O.clientY,O.pointerType==="mouse"||O.buttons>0),{passive:!0});addEventListener("pointerdown",(O)=>E2?.drop(O.clientX,O.clientY));j0.addEventListener("pointerleave",()=>E2?.cursor(0,0,!1));addEventListener("pointerup",(O)=>{if(O.pointerType!=="mouse")E2?.cursor(0,0,!1)});var D0=0;function ED(O){if(G2?.frame(O),H0)a2();if(d2>=0&&A2.close<0)A2.items[d2].e=Math.max(A2.items[d2].e,0.75);if(D0+=O,D0>=0.03)E2?.frame(Math.min(D0,0.1)),D0=0}W0();document.fonts.load('16px "Xanh Mono"').catch(()=>{}).then(()=>{W0(),u0("start")});A2.run();
