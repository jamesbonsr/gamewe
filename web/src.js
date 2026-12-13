import * as T from 'three';
import {MODEL,collect,assetIndex,basename,dirname,virtualDir,PREFIX} from './archive.mjs';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js';
import {MTLLoader} from 'three/addons/loaders/MTLLoader.js';
import {STLLoader} from 'three/addons/loaders/STLLoader.js';
import {PLYLoader} from 'three/addons/loaders/PLYLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const $=id=>document.getElementById(id), v=$('view'), fmt=n=>Number(n).toLocaleString('es-ES'), dec=n=>Number(n.toPrecision(4)).toLocaleString('es-ES');
function message(s,error=false){$('status').textContent=s; if(error){const el=$('notice');el.replaceChildren(document.createTextNode(s));const b=document.createElement('button');b.textContent='Cerrar';b.onclick=()=>el.className='';el.append(b);el.className='show error';}}
function loading(s){$('notice').textContent=s;$('notice').className='show';$('status').textContent=s;}
function main(){
const scene=new T.Scene();scene.background=new T.Color('#182331');
let r;try{r=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});}catch(e){message('No se pudo inicializar WebGL. Actualiza Android System WebView o comprueba la GPU.',true);return;}
r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;v.prepend(r.domElement);r.domElement.setAttribute('aria-label','Visor 3D táctil');
r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();message('Contexto gráfico perdido. Cierra y vuelve a abrir el visor.',true);});
const pm=new T.PMREMGenerator(r), room=new RoomEnvironment(), env=pm.fromScene(room,0.04);scene.environment=env.texture;room.dispose();pm.dispose();
const hemi=new T.HemisphereLight(0xe4f0ff,0x354151,1.1);scene.add(hemi);const key=new T.DirectionalLight(0xffffff,2.4);key.position.set(5,9,7);scene.add(key);const fill=new T.DirectionalLight(0x87bfff,1.25);fill.position.set(-5,3,-7);scene.add(fill);
const persp=new T.PerspectiveCamera(42,1,.01,10000), ortho=new T.OrthographicCamera(-1,1,1,-1,.01,10000);let cam=persp, half=3, scale=1, root=null, model=null, meshList=[], originals=new Map(), overlays=[], clips=[], mixer=null, action=null, playing=false, selected=null, pickBox=null, wholeBox=null, grid=null, axes=null, busy=false, frameCount=0, frameTime=performance.now();
const controls=new OrbitControls(cam,r.domElement);controls.enableDamping=true;controls.dampingFactor=.085;controls.screenSpacePanning=true;controls.touches.ONE=T.TOUCH.ROTATE;controls.touches.TWO=T.TOUCH.DOLLY_PAN;controls.rotateSpeed=.82;controls.panSpeed=.95;controls.zoomSpeed=1.05;controls.autoRotateSpeed=1.2;controls.minDistance=.01;controls.maxDistance=1e6;
const clay=new T.MeshStandardMaterial({color:0xb1bdcb,metalness:.1,roughness:.65,side:T.DoubleSide}), wire=new T.MeshBasicMaterial({color:0x85e2fd,wireframe:true,side:T.DoubleSide}), normals=new T.MeshNormalMaterial({side:T.DoubleSide}), xray=new T.MeshBasicMaterial({color:0x70c9ec,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide}), lineMat=new T.LineBasicMaterial({color:0x62ddff,transparent:true,opacity:.7,depthTest:true});
function resize(){const w=Math.max(1,v.clientWidth),h=Math.max(1,v.clientHeight);r.setSize(w,h,false);persp.aspect=w/h;persp.updateProjectionMatrix();ortho.left=-half*w/h;ortho.right=half*w/h;ortho.top=half;ortho.bottom=-half;ortho.updateProjectionMatrix();}
new ResizeObserver(resize).observe(v);resize();
function stats(m){const g=m.geometry, p=g?.getAttribute('position');return {v:(p?.count||0)*(m.isInstancedMesh?m.count:1),t:Math.floor((g?.index?.count||p?.count||0)/3)*(m.isInstancedMesh?m.count:1)};}
function removeOverlay(){for(const o of overlays){o.removeFromParent();o.geometry.dispose();}overlays=[];}
function disposeModel(){removeOverlay();if(mixer){mixer.stopAllAction();mixer.uncacheRoot(model);}mixer=null;action=null;playing=false;pickBox?.removeFromParent();pickBox?.geometry.dispose();pickBox?.material.dispose();pickBox=null;selected=null;wholeBox?.removeFromParent();wholeBox?.geometry.dispose();wholeBox?.material.dispose();wholeBox=null;if(!root)return;const geos=new Set(),mats=new Set(),tex=new Set();for(const m of meshList){geos.add(m.geometry);for(const mat of [].concat(originals.get(m)||[])){if(mat){mats.add(mat);for(const x of Object.values(mat))if(x?.isTexture)tex.add(x);}}}root.removeFromParent();geos.forEach(g=>g?.dispose());mats.forEach(m=>m.dispose());tex.forEach(t=>t.dispose());root=null;meshList=[];originals.clear();}
function label(txt,color,size){const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d');ctx.font='bold 43px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(txt,32,33);const tex=new T.CanvasTexture(c), sp=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:false,transparent:true}));sp.scale.setScalar(size);return sp;}
function guides(){if(grid){grid.removeFromParent();grid.geometry.dispose();grid.material.dispose();}if(axes){axes.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose();}});axes.removeFromParent();}const size=Math.pow(10,Math.floor(Math.log10(Math.max(scale,1e-8))))*10;grid=new T.GridHelper(size,40,0x52667c,0x334457);grid.position.y=-scale*.001;grid.visible=$('grid').classList.contains('on');scene.add(grid);axes=new T.Group();const length=scale*.72;for(const [axis,color,hex] of [[new T.Vector3(1,0,0),0xff6677,'#ff7381'],[new T.Vector3(0,1,0),0x66d88a,'#78db94'],[new T.Vector3(0,0,1),0x66aaff,'#74baff']]){const a=new T.ArrowHelper(axis,new T.Vector3(),length,color,length*.075,length*.045);axes.add(a);const s=label(axis.x?'X':axis.y?'Y':'Z',hex,scale*.075);s.position.copy(axis).multiplyScalar(length*1.08);axes.add(s);}axes.visible=$('axes').classList.contains('on');scene.add(axes);}
function fit(){if(!root)return;const box=new T.Box3().setFromObject(root),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());const radius=Math.max(size.length()/2,.000001),aspect=Math.max(.1,persp.aspect),angle=2*Math.atan(Math.tan(T.MathUtils.degToRad(persp.fov/2))*Math.min(1,aspect));const dist=radius/Math.sin(angle/2)*1.12;controls.target.copy(center);cam.position.copy(center).add(new T.Vector3(1,.66,1.1).normalize().multiplyScalar(dist));cam.up.set(0,1,0);cam.near=Math.max(scale*.0001,1e-8);cam.far=Math.max(scale*200,dist*50);controls.minDistance=Math.max(scale*.025,1e-8);controls.maxDistance=scale*100;controls.minZoom=.025;controls.maxZoom=80;half=dist*Math.tan(T.MathUtils.degToRad(persp.fov/2));ortho.zoom=1;resize();cam.updateProjectionMatrix();controls.update();}
function setMode(){removeOverlay();const mode=$('mode').value;for(const m of meshList){m.material=mode==='clay'?clay:mode==='wire'?wire:mode==='normal'?normals:mode==='xray'?xray:originals.get(m);if((mode==='overlay'||mode==='xray')&&!m.isSkinnedMesh&&!m.isInstancedMesh&&!m.morphTargetInfluences){const w=new T.LineSegments(new T.WireframeGeometry(m.geometry),lineMat);w.userData.guide=true;w.renderOrder=1;m.add(w);overlays.push(w);}}$('viewinfo').textContent=(cam===persp?'PERSPECTIVA':'ORTOGRÁFICA')+' · '+$('mode').selectedOptions[0].textContent.toUpperCase();}
function select(m){selected=m||null;if(pickBox){pickBox.removeFromParent();pickBox.geometry.dispose();pickBox.material.dispose();pickBox=null;}if(m){pickBox=new T.BoxHelper(m,0xffd184);scene.add(pickBox);const s=stats(m);$('selected').textContent=(m.name||'Malla')+' · '+fmt(s.t)+' triángulos · '+fmt(s.v)+' vértices';$('object').value=String(meshList.indexOf(m));}else{$('selected').textContent='Toca una pieza para inspeccionarla.';$('object').value='';}}
function setAnimation(index){if(action)action.stop();playing=false;action=null;const clip=clips[index];if(!clip){$('play').disabled=true;$('time').disabled=true;return;}action=mixer.clipAction(clip);action.play();action.paused=true;$('time').max=clip.duration;$('time').value=0;$('time').disabled=false;$('play').disabled=false;$('play').textContent='▶ Reproducir';$('duration').textContent=dec(clip.duration)+' s · '+clips.length+' clip(s)';}
function install(obj,name,animations=[]){obj.updateMatrixWorld(true);const originalBox=new T.Box3().setFromObject(obj);if(originalBox.isEmpty())throw new Error('El archivo no contiene geometría visible.');disposeModel();model=obj;root=new T.Group();root.add(obj);const s=originalBox.getSize(new T.Vector3()),c=originalBox.getCenter(new T.Vector3());root.position.set(-c.x,-originalBox.min.y,-c.z);scale=Math.max(s.x,s.y,s.z,.000001);scene.add(root);root.updateMatrixWorld(true);const ms=new Set();let vertices=0,triangles=0;obj.traverse(m=>{if(m.isMesh&&m.geometry){meshList.push(m);originals.set(m,m.material);const t=stats(m);vertices+=t.v;triangles+=t.t;[].concat(m.material||[]).forEach(x=>ms.add(x));}});$('modelname').textContent=name;$('tri').textContent=fmt(triangles);$('verts').textContent=fmt(vertices);$('meshes').textContent=fmt(meshList.length);$('materials').textContent=fmt(ms.size);$('dx').textContent=dec(s.x);$('dy').textContent=dec(s.y);$('dz').textContent=dec(s.z);$('object').replaceChildren(new Option('Escena completa',''));meshList.forEach((m,i)=>$('object').add(new Option((m.name||'Malla '+(i+1))+' · '+fmt(stats(m).t)+' △',String(i))));wholeBox=new T.BoxHelper(root,0x9caec2);wholeBox.visible=$('bounds').classList.contains('on');scene.add(wholeBox);clips=animations||[];mixer=clips.length?new T.AnimationMixer(obj):null;$('animation').replaceChildren();clips.forEach((a,i)=>$('animation').add(new Option(a.name||'Clip '+(i+1),String(i))));$('animation').disabled=!clips.length;if(!clips.length){$('animation').add(new Option('Sin animaciones',''));$('duration').textContent='Este modelo no tiene clips.';$('play').textContent='▶ Reproducir';$('time').value=0;}setAnimation(0);guides();setMode();select(null);fit();message('Modelo listo · '+fmt(triangles)+' triángulos');}
function demo(){const group=new T.Group(), materials={body:new T.MeshStandardMaterial({color:0x697f97,metalness:.62,roughness:.34}),dark:new T.MeshStandardMaterial({color:0x202c38,metalness:.25,roughness:.82}),orange:new T.MeshStandardMaterial({color:0xe9a34b,metalness:.32,roughness:.36}),glass:new T.MeshStandardMaterial({color:0x48a8bc,metalness:.5,roughness:.19}),silver:new T.MeshStandardMaterial({color:0xb7c7d7,metalness:.78,roughness:.3})};
function part(n,g,m,x,y,z,rz=0){const a=new T.Mesh(g,materials[m]);a.name=n;a.position.set(x,y,z);a.rotation.z=rz;group.add(a);return a;}
const box=(n,w,h,d,m,x,y,z)=>part(n,new T.BoxGeometry(w,h,d),m,x,y,z);
box('Chasis principal',2.45,.42,3.8,'body',0,.85,0);box('Cabina central',1.8,.66,1.62,'body',0,1.29,-.48);box('Cristal frontal',1.59,.32,.055,'glass',0,1.43,.345);box('Techo reforzado',2,.13,1.77,'orange',0,1.69,-.48);box('Parachoques delantero',2.68,.22,.28,'dark',0,.78,1.98);box('Parachoques trasero',2.63,.24,.25,'dark',0,.78,-1.96);
for(const x of [-1.34,1.34])for(const z of [-1.37,1.37]){part('Neumático',new T.CylinderGeometry(.63,.63,.48,36,3), 'dark',x,.63,z,Math.PI/2);part('Llanta mecanizada',new T.CylinderGeometry(.36,.36,.51,24),'silver',x,.63,z,Math.PI/2);for(let k=0;k<16;k++){const a=k*Math.PI/8;const b=box('Banda de rodadura',.51,.10,.19,'dark',x,.63+.61*Math.cos(a),z+.61*Math.sin(a));b.rotation.x=-a;}}
for(const x of [-.87,.87]){box('Faro LED',.43,.19,.09,'glass',x,1.03,1.93);box('Módulo lateral',.24,.29,1.4,'orange',x*1.43,1.09,.12);for(let j=0;j<7;j++)box('Aleta de refrigeración',.14,.20,.095,'silver',x,1.08,-1.73+j*.13);}
part('Base de antena',new T.CylinderGeometry(.24,.31,.16,20),'silver',0,1.84,-.7);part('Antena',new T.CylinderGeometry(.026,.04,.74,12),'dark',0,2.21,-.7);part('Sensor LiDAR',new T.CylinderGeometry(.30,.30,.23,32),'glass',0,1.96,-.7);part('Punta de antena',new T.SphereGeometry(.055,12,8),'orange',0,2.6,-.7);for(let j=0;j<8;j++)box('Panel solar '+(j+1),.35,.055,.35,'glass',j%4*.39-.59,1.1,1.02+Math.floor(j/4)*.39);install(group,'ROVER / Malla de prueba');}
function chooseModel(models){
 if(models.length===1)return Promise.resolve(models[0]);
 return new Promise(resolve=>{
  const el=$('notice');el.replaceChildren();el.className='show';
  const heading=document.createElement('strong');heading.textContent='El paquete contiene '+models.length+' modelos';
  const select=document.createElement('select');select.style.cssText='display:block;width:100%;margin:12px 0;';select.setAttribute('aria-label','Modelo del ZIP');
  models.forEach((m,i)=>select.add(new Option(m.path,String(i))));
  const open=document.createElement('button');open.className='primary';open.textContent='Abrir modelo';
  const cancel=document.createElement('button');cancel.textContent='Cancelar';
  const done=value=>{el.className='';el.replaceChildren();resolve(value);};
  open.onclick=()=>done(models[Number(select.value)]);cancel.onclick=()=>done(null);
  el.append(heading,select,open,cancel);
 });
}
async function load(fileList){
 if(busy)return;
 const files=Array.from(fileList||[]);if(!files.length)return;
 busy=true;const urls=new Map();let filename=files[0].name;
 loading(/\.zip$/i.test(filename)?'Descomprimiendo '+filename+'…':'Preparando archivos…');
 try{
  await new Promise(resolve=>setTimeout(resolve,30));
  const records=await collect(files);
  const models=records.filter(f=>MODEL.test(f.path)).sort((a,b)=>a.path.localeCompare(b.path));
  if(!models.length)throw new Error('No se encontró ningún modelo GLB, GLTF, OBJ, STL o PLY.');
  const f=await chooseModel(models);if(!f){message('Importación cancelada.');return;}
  filename=f.path;loading('Abriendo '+basename(filename)+'…');
  const index=assetIndex(records),manager=new T.LoadingManager(),missing=new Set();
  const base=dirname(f.path);
  function urlFor(entry){
   if(!urls.has(entry.path))urls.set(entry.path,URL.createObjectURL(entry.file));
   return urls.get(entry.path);
  }
  manager.setURLModifier(url=>{
   if(/^(blob:|data:)/i.test(url))return url;
   const entry=index.locate(url,base);
   if(entry)return urlFor(entry);
   missing.add(url.startsWith(PREFIX)?url.slice(PREFIX.length):url);
   return 'data:application/octet-stream;base64,';
  });
  let obj,an=[];
  const ext=f.path.split('.').pop().toLowerCase();
  if(ext==='gltf'||ext==='glb'){
   const loader=new GLTFLoader(manager);
   const data=ext==='gltf'?await f.file.text():await f.file.arrayBuffer();
   const out=await loader.parseAsync(data,virtualDir(f.path));
   obj=out.scene;an=out.animations;
  }else if(ext==='obj'){
   const loader=new OBJLoader(manager),source=await f.file.text();
   const refs=[...source.matchAll(/^\s*mtllib\s+(.+?)\s*$/gmi)].map(m=>m[1].trim());
   let m=refs.map(ref=>index.locate(ref,base)).find(Boolean);
   if(!m)m=index.locate(basename(f.path).replace(/\.obj$/i,'.mtl'),base);
   if(!m){const nearby=records.filter(r=>dirname(r.path)===base&&/\.mtl$/i.test(r.path));if(nearby.length===1)m=nearby[0];}
   if(m){
    const materials=new MTLLoader(manager).parse(await m.file.text(),virtualDir(m.path));
    materials.preload();loader.setMaterials(materials);
   }
   obj=loader.parse(source);
  }else{
   const data=await f.file.arrayBuffer();
   const g=ext==='stl'?new STLLoader(manager).parse(data):new PLYLoader(manager).parse(data);
   if(!g.getAttribute('normal'))g.computeVertexNormals();
   obj=new T.Mesh(g,new T.MeshStandardMaterial({color:0xb5c4d2,roughness:.62,vertexColors:!!g.getAttribute('color'),side:T.DoubleSide}));
   obj.name=basename(f.path);
  }
  install(obj,f.path,an);$('notice').className='';
  if(missing.size)message('Modelo abierto con '+missing.size+' recurso(s) no encontrados.');
 }catch(e){message('No se pudo abrir '+filename+'. '+(e.message||e)+'. Draco/KTX2 no están incluidos.',true);}
 finally{busy=false;setTimeout(()=>urls.forEach(u=>URL.revokeObjectURL(u)),30000);}
}
$('open').onclick=()=>$('file').click();$('file').onchange=e=>{load(e.target.files);e.target.value='';};$('demo').onclick=()=>{if(!busy){$('notice').className='';demo();}};v.ondragover=e=>{e.preventDefault();$('drop').className='show';};v.ondragleave=()=>$('drop').className='';v.ondrop=e=>{e.preventDefault();$('drop').className='';load(e.dataTransfer.files);};$('fit').onclick=fit;$('proj').onclick=()=>{const old=cam;const dist=old.position.distanceTo(controls.target),dir=old.position.clone().sub(controls.target).normalize();if(old===persp){half=dist*Math.tan(T.MathUtils.degToRad(persp.fov/2));ortho.zoom=1;cam=ortho;}else{cam=persp;cam.position.copy(controls.target).addScaledVector(dir,half/old.zoom/Math.tan(T.MathUtils.degToRad(persp.fov/2)));}if(cam===ortho)cam.position.copy(old.position);cam.near=old.near;cam.far=old.far;cam.up.copy(old.up);controls.object=cam;resize();controls.update();$('proj').textContent=cam===persp?'Perspectiva':'Ortográfica';setMode();};
function toggle(id,fn){$(id).onclick=()=>{const on=$(id).classList.toggle('on');fn(on);};}
toggle('grid',on=>{if(grid)grid.visible=on;});toggle('axes',on=>{if(axes)axes.visible=on;});toggle('bounds',on=>{if(wholeBox)wholeBox.visible=on;});toggle('spin',on=>controls.autoRotate=on);toggle('inspect',on=>$('panel').classList.toggle('hidden',!on));$('hide').onclick=()=>{$('inspect').click();};$('mode').onchange=setMode;$('light').oninput=e=>r.toneMappingExposure=Number(e.target.value);$('bg').onchange=e=>scene.background.set(e.target.value);$('quality').onchange=e=>{r.setPixelRatio(Math.min(devicePixelRatio,+e.target.value));resize();};$('object').onchange=e=>select(e.target.value===''?null:meshList[+e.target.value]);$('animation').onchange=e=>setAnimation(+e.target.value);$('play').onclick=()=>{if(action){playing=!playing;action.paused=!playing;$('play').textContent=playing?'Ⅱ Pausa':'▶ Reproducir';}};$('time').oninput=e=>{if(action){action.time=+e.target.value;mixer.update(0);}};$('shot').onclick=()=>{try{r.render(scene,cam);const url=r.domElement.toDataURL('image/png');if(window.CleoAndroid)window.CleoAndroid.savePng(url);else{const a=document.createElement('a');a.href=url;a.download='cleo3d.png';a.click();}}catch(e){message('No se pudo crear captura.',true);}};
for(const b of document.querySelectorAll('[data-axis]'))b.onclick=()=>{const a=b.dataset.axis,sign=a.startsWith('-')?-1:1,axis=a.replace('-',''),d=cam.position.distanceTo(controls.target);const vec=new T.Vector3(axis==='x'?sign:0,axis==='y'?sign:0,axis==='z'?sign:0);if(axis==='y')vec.z=.0001;cam.position.copy(controls.target).addScaledVector(vec.normalize(),d);controls.update();};
const ray=new T.Raycaster(), mouse=new T.Vector2(), pointers=new Set();let tap=null;r.domElement.addEventListener('pointerdown',e=>{pointers.add(e.pointerId);if(pointers.size===1)tap={x:e.clientX,y:e.clientY,id:e.pointerId};else tap=null;});r.domElement.addEventListener('pointermove',e=>{if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>8)tap=null;});r.domElement.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);tap=null;});r.domElement.addEventListener('pointerup',e=>{pointers.delete(e.pointerId);if(tap&&tap.id===e.pointerId&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<8){const b=r.domElement.getBoundingClientRect();mouse.set((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height)*2+1);ray.setFromCamera(mouse,cam);const hits=ray.intersectObjects(meshList,false);select(hits[0]?.object);}tap=null;});
const ac=$('axisCanvas').getContext('2d'), q=new T.Quaternion(), vecs=[[1,0,0,'X','#ff7381'],[0,1,0,'Y','#78db94'],[0,0,1,'Z','#74baff'],[-1,0,0,'−X','#995764'],[0,-1,0,'−Y','#4c8f61'],[0,0,-1,'−Z','#4c7299']];
function gizmo(){ac.clearRect(0,0,180,152);q.copy(cam.quaternion).invert();const items=vecs.map(([x,y,z,t,c])=>({p:new T.Vector3(x,y,z).applyQuaternion(q),t,c})).sort((a,b)=>a.p.z-b.p.z);for(const a of items){const x=90+a.p.x*53,y=76-a.p.y*53;ac.strokeStyle=a.c;ac.lineWidth=3;ac.beginPath();ac.moveTo(90,76);ac.lineTo(x,y);ac.stroke();ac.fillStyle=a.c;ac.beginPath();ac.arc(x,y,13,0,Math.PI*2);ac.fill();ac.font='bold 15px sans-serif';ac.textAlign='center';ac.textBaseline='middle';ac.fillStyle='#101923';ac.fillText(a.t,x,y);}}
const clock=new T.Clock();function tick(){requestAnimationFrame(tick);const dt=Math.min(.1,clock.getDelta());if(mixer&&action){mixer.update(dt);if(playing)$('time').value=action.time;}controls.update();if(selected)pickBox?.update();if(wholeBox?.visible&&playing)wholeBox.update();r.render(scene,cam);gizmo();frameCount++;const now=performance.now();if(now-frameTime>1000){$('fps').textContent=Math.round(frameCount*1000/(now-frameTime))+' FPS';frameTime=now;frameCount=0;}}
demo();tick();
}
try{main();}catch(e){message('Error de inicialización: '+(e.message||e),true);}
