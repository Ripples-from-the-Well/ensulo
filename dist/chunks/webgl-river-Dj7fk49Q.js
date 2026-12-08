import{E as e,M as t,N as n,T as r,_ as i,a,d as o,f as s,g as c,h as l,m as u,o as d,p as f,r as p,u as m}from"./shared-webgl-sQZC83JD.js";import{I as h}from"./shared-world-generated-DTLg8gS7.js";import{Z as g}from"../ensulo.js";import{t as _}from"./shared-defineproperty-BfQftubn.js";var v={kingfisherLength:.6,wakeHalfAngleDeg:19.5,wakeLength:5.5,wakePoints:14,wakeRadiusPx:1.6,wakeOpacity:.3,wakeLift:.03,sprayDroplets:14,spraySpeed:[1.2,2.6],sprayUp:[1.6,3.2],sprayGravity:6,sprayLife:1,sprayRadiusPx:[.9,2.2]};function y(e,t){return{color:e,role:t}}function b(e){let t=v.kingfisherLength,n=(n,r,i,a)=>({id:`kingfisher-${n}`,shape:{gen:`kingfisher`,params:{length:t,pose:r,facing:`left`},seed:e,part:i},fill:a,transform:{position:[0,0,0],rotationY:0,scale:[1,1]},material:`silhouette`,castShadow:!1,receiveShadow:!1}),r=y(g.tehom,`kingfisherDark`),i=y(g.nileMist,`kingfisherLight`),a=y(g.mountElgon,`kingfisherWing`);return[{card:n(`hover-body`,`hover`,`body`,r),part:`hover`},{card:n(`hover-belly`,`hover`,`belly`,i),part:`hover`},{card:n(`wing-up`,`hover`,`wingUp`,a),part:`wingUp`},{card:n(`wing-down`,`hover`,`wingDown`,a),part:`wingDown`},{card:n(`perched-body`,`perched`,`body`,r),part:`perched`},{card:n(`perched-belly`,`perched`,`belly`,i),part:`perched`},{card:n(`perched-wing`,`perched`,`wing`,a),part:`perched`}]}var x=class{constructor(u){_(this,`opaque`,void 0),_(this,`translucent`,[]),_(this,`effects`,void 0),_(this,`seed`,void 0),_(this,`paper`,void 0),_(this,`fills`,void 0),_(this,`table`,void 0),_(this,`bird`,void 0),_(this,`points`,void 0),_(this,`waterPlane`,{value:new n(0,1,0,-1e6)}),_(this,`matrix`,new r),_(this,`right`,new t),_(this,`up`,new t),_(this,`back`,new t),_(this,`share`,1),this.seed=u.seed;let m=b(u.seed),h=m.map(e=>e.card);this.table=new c(h.map(e=>i(e,0,!1))),this.fills=new p(h),this.paper=l({...u.paper,cardTable:this.table.texture,fills:this.fills.ramp(null),fillRows:this.fills.rows});let g={hover:[],wingUp:[],wingDown:[],perched:[]};m.forEach((e,t)=>{g[e.part].push(d(e.card,t,!0).placed)});let y=t=>{let n=a(g[t]),r=new e(n,this.paper);return r.frustumCulled=!1,r.matrixAutoUpdate=!1,r.visible=!1,r.name=`ensulo-kingfisher-${t}`,r};this.bird={hover:y(`hover`),wingUp:y(`wingUp`),wingDown:y(`wingDown`),perched:y(`perched`)},this.opaque=Object.values(this.bird),this.points=new o(2*v.wakePoints+4*v.sprayDroplets,s(f(u.sprites,this.waterPlane),0)),this.points.mesh.name=`ensulo-wake-spray`,this.points.mesh.renderOrder=10,this.effects=[this.points.mesh]}setParticleShare(e){this.share=Math.min(1,Math.max(0,e))}setLooks(e,t,n){this.paper.uniforms.uFillRamp.value=this.fills.ramp(e),this.paper.uniforms.uFillRampTo.value=this.fills.ramp(t),this.paper.uniforms.uLookWeight.value=n}update(e,t,n){t.matrixWorld.extractBasis(this.right,this.up,this.back),u(t.matrixWorldInverse,n,this.waterPlane.value),this.placeBird(e),this.points.begin(),this.writeWake(e,n),this.writeSpray(e),this.points.end()}jobs(){return[{name:`kingfisher`,object:this.bird.hover,material:this.paper},{name:`wake`,object:this.points.mesh,material:this.points.mesh.material}]}get bytes(){let e=this.table.records.length*4*16;e+=this.fills.all.length*this.fills.rows*256*4;for(let t of this.opaque)for(let n of Object.values(t.geometry.attributes))e+=n.array.byteLength;return e}dispose(){for(let e of this.opaque)e.geometry.dispose(),e.removeFromParent();this.paper.dispose(),this.table.dispose(),this.fills.dispose(),this.points.dispose(),this.points.mesh.material.dispose(),this.points.mesh.removeFromParent()}placeBird(e){let t=e.channels.kingfisher;for(let e of this.opaque)e.visible=!1;if(t===null)return;let n=t.perched?[this.bird.perched]:[this.bird.hover,t.wing<.5?this.bird.wingUp:this.bird.wingDown],r=t.headingDeg*Math.PI/180,i=Math.sin(r)*this.right.x-Math.cos(r)*this.right.z>0?-1:1,a=this.right;this.matrix.set(a.x*i,this.up.x,this.back.x,t.position[0],a.y*i,this.up.y,this.back.y,t.position[1],a.z*i,this.up.z,this.back.z,t.position[2],0,0,0,1);for(let e of n)e.matrix.copy(this.matrix),e.matrixWorld.copy(this.matrix),e.visible=!0}writeWake(e,t){let n=e.channels.boat,r=n?.wake??0;if(n===null||r<=0||(n.submerged??0)>=1)return;let i=(n.headingDeg+n.spinDeg)*Math.PI/180,a=Math.sin(i),o=-Math.cos(i),s=v.wakeHalfAngleDeg*Math.PI/180,c=n.position[0]-a*.9,l=n.position[2]-o*.9,u=[1,1,1];for(let e of[-1,1]){let n=e*s,i=-(a*Math.cos(n)-o*Math.sin(n)),d=-(o*Math.cos(n)+a*Math.sin(n));for(let e=1;e<=v.wakePoints;e++){let n=e/v.wakePoints,a=n*v.wakeLength,o=[c+i*a,t+v.wakeLift,l+d*a];this.points.push(o,[v.wakeRadiusPx,m.point,.6,0],[u[0],u[1],u[2],v.wakeOpacity*r*(1-n)*(1-n)],[0,0,0,0])}}}writeSpray(e){let t=e.channels.steer?.hits??[],n=Math.max(1,Math.round(v.sprayDroplets*this.share));for(let e of t){let t=e.age;if(t<0||t>=v.sprayLife)continue;let r=h(this.seed,`spray`,e.rock),i=1-t/v.sprayLife;for(let a=0;a<n;a++){let n=r.angle(),a=r.range(v.spraySpeed[0],v.spraySpeed[1]),o=r.range(v.sprayUp[0],v.sprayUp[1]),s=r.range(v.sprayRadiusPx[0],v.sprayRadiusPx[1]),c=e.at[1]+o*t-.5*v.sprayGravity*t*t;c<e.at[1]-.05||this.points.push([e.at[0]+Math.cos(n)*a*t,c,e.at[2]+Math.sin(n)*a*t],[s,m.point,.6,0],[1,1,1,.85*i],[0,0,0,0])}}}},S=`const float RELEASE_LINE_HALF_PX = 0.5;
float releaseLines(vec2 river, float dashNoise) {
float spacing = uLines.z;
float perPixel = max(length(vec2(dFdx(river.y), dFdy(river.y))), 1e-6);
float fade = 1.0 - smoothstep(LINE_FADE_START, LINE_FADE_END, perPixel / spacing);
float pixels = abs((fract(river.y / spacing + 0.5) - 0.5) * spacing) / perPixel;
float line = 1.0 - smoothstep(RELEASE_LINE_HALF_PX - 0.5, RELEASE_LINE_HALF_PX + 0.5, pixels);
float dash = smoothstep(LINE_DASH_THRESHOLD - LINE_DASH_SOFTNESS,
LINE_DASH_THRESHOLD + LINE_DASH_SOFTNESS, dashNoise);
return line * dash * fade;
}
`,C=`const float ITANDA_PILLOW_GAP = 0.3;
const float ITANDA_PILLOW_SPACING = 0.28;
const float ITANDA_PILLOW_WIDTH = 0.08;
const float ITANDA_PILLOW_HALF_COS = 0.342;
const float ITANDA_PILLOW_INNER = 0.8;
const float ITANDA_PILLOW_PX = 5.0;
const float ITANDA_PILLOW_OUTER = 0.08;
const float ITANDA_CRESCENT_GAP = 0.25;
const float ITANDA_CRESCENT_STRETCH = 1.35;
const float ITANDA_CRESCENT_WIDTH = 0.07;
const float ITANDA_CRESCENT_HALF_COS = 0.5;
const float ITANDA_CRESCENT_OPACITY = 0.3;
const int ITANDA_SPRAY_DOTS = 8;
const vec2 ITANDA_SPRAY_RADIUS_PX = vec2(1.0, 1.5);
const vec2 ITANDA_SPRAY_DISTANCE = vec2(1.45, 2.0);
const float ITANDA_SPRAY_HALF_SPAN = 1.2;
const float ITANDA_SPRAY_OPACITY = 0.15;
float itandaHash(vec2 p) {
return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float itandaStrips(vec2 q, float radius, float aa, float px, vec2 seed) {
float dist = length(q);
float facing = -q.x / max(dist, 1e-4);
float upstream = smoothstep(ITANDA_PILLOW_HALF_COS, ITANDA_PILLOW_HALF_COS + 0.17, facing);
float innerHalf = max(ITANDA_PILLOW_WIDTH, ITANDA_PILLOW_PX * uBufferScale.z * px) * 0.5;
float inner = strip(dist - radius * (1.0 + ITANDA_PILLOW_GAP) - innerHalf, innerHalf, aa);
float outer = max(
strip(dist - radius * (1.0 + ITANDA_PILLOW_GAP + ITANDA_PILLOW_SPACING), ITANDA_PILLOW_WIDTH * 0.5, aa),
strip(dist - radius * (1.0 + ITANDA_PILLOW_GAP + 2.0 * ITANDA_PILLOW_SPACING), ITANDA_PILLOW_WIDTH * 0.4, aa));
float pillow = upstream * max(inner * ITANDA_PILLOW_INNER, outer * ITANDA_PILLOW_OUTER);
float behind = -facing;
float stretched = length(vec2(q.x / ITANDA_CRESCENT_STRETCH, q.y));
float taper = smoothstep(ITANDA_CRESCENT_HALF_COS, 1.0, behind);
float crescent = strip(stretched - radius * (1.0 + ITANDA_CRESCENT_GAP),
ITANDA_CRESCENT_WIDTH * 0.5 * taper, aa) * step(0.0, behind);
crescent *= ITANDA_CRESCENT_OPACITY * smoothstep(0.0, 0.15, taper);
float spray = 0.0;
for (int k = 0; k < ITANDA_SPRAY_DOTS; k++) {
float a = itandaHash(seed + vec2(float(k) * 1.37, 0.71));
float b = itandaHash(seed + vec2(0.29, float(k) * 2.11));
float angle = (a * 2.0 - 1.0) * ITANDA_SPRAY_HALF_SPAN;
float reach = radius * mix(ITANDA_SPRAY_DISTANCE.x, ITANDA_SPRAY_DISTANCE.y, b);
vec2 at = vec2(-cos(angle), sin(angle)) * reach;
float r = mix(ITANDA_SPRAY_RADIUS_PX.x, ITANDA_SPRAY_RADIUS_PX.y, fract(a * 7.0 + b)) * px;
spray = max(spray, 1.0 - smoothstep(r - aa, r + aa, length(q - at)));
}
spray *= ITANDA_SPRAY_OPACITY;
return max(max(pillow, crescent), spray);
}
`;export{C as ITANDA_FOAM_GLSL,x as JourneyActors,S as RELEASE_LINES_GLSL};