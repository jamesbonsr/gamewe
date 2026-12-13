import {unzipSync} from 'fflate';

const MiB=1024*1024;
export const LIMITS=Object.freeze({compressed:80*MiB,expanded:192*MiB,entry:96*MiB,count:4096});
export const MODEL=/\.(glb|gltf|obj|stl|ply)$/i;
const ASSET=/\.(glb|gltf|obj|stl|ply|bin|mtl|png|jpe?g|webp|gif|bmp|tga|ktx2|dds|hdr|exr|avif|basis|ico|dat|data|buffer)$/i;
export const basename=p=>p.slice(p.lastIndexOf('/')+1);
export const dirname=p=>p.slice(0,p.lastIndexOf('/')+1);
export const PREFIX='cleo-local:///';
export const virtualDir=p=>PREFIX+dirname(p);

export function normalizePath(path,{reference=false}={}){
  const s=String(path).replace(/\\/g,'/');
  if(!s||s.startsWith('/')||/^[a-z][a-z0-9+.-]*:/i.test(s)||/[\u0000-\u001f]/.test(s))throw new Error('Ruta no válida dentro del paquete.');
  const result=[];
  for(const part of s.split('/')){
    if(!part||part==='.')continue;
    if(part==='..'){
      if(!reference||!result.length)throw new Error('Ruta fuera del paquete.');
      result.pop();
    }else result.push(part);
  }
  if(!result.length)throw new Error('Ruta vacía.');
  return result.join('/');
}
function mime(p){
  const ext=p.split('.').pop().toLowerCase();
  return {png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',bmp:'image/bmp',avif:'image/avif',gltf:'model/gltf+json',glb:'model/gltf-binary',mtl:'text/plain',obj:'text/plain'}[ext]||'application/octet-stream';
}
function checkDirectory(bytes){
  if(bytes.length<22)throw new Error('ZIP incompleto.');
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  let e=-1;
  for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--){
    if(v.getUint32(i,true)===0x06054b50&&i+22+v.getUint16(i+20,true)===bytes.length){e=i;break;}
  }
  if(e<0)throw new Error('Archivo ZIP no válido.');
  if(v.getUint16(e+4,true)!==0||v.getUint16(e+6,true)!==0)throw new Error('No se admiten ZIP divididos en varias partes.');
  const n=v.getUint16(e+10,true), size=v.getUint32(e+12,true), start=v.getUint32(e+16,true);
  if(n===65535||n>LIMITS.count||start===0xffffffff||size===0xffffffff||start+size>e||v.getUint16(e+8,true)!==n)throw new Error('Directorio ZIP inválido o demasiado grande.');
  let at=start;
  for(let i=0;i<n;i++){
    if(at+46>e||v.getUint32(at,true)!==0x02014b50)throw new Error('Directorio ZIP dañado.');
    const flags=v.getUint16(at+8,true),method=v.getUint16(at+10,true);
    if(flags&1)throw new Error('No se admiten ZIP protegidos con contraseña.');
    if(method!==0&&method!==8)throw new Error('Método de compresión ZIP no compatible.');
    at+=46+v.getUint16(at+28,true)+v.getUint16(at+30,true)+v.getUint16(at+32,true);
    if(at>start+size)throw new Error('Directorio ZIP dañado.');
  }
}
export function unpack(bytes){
  if(!(bytes instanceof Uint8Array))throw new Error('Datos ZIP inválidos.');
  if(bytes.length>LIMITS.compressed)throw new Error('ZIP demasiado grande (máximo 80 MiB).');
  checkDirectory(bytes);
  const allowed=new Map(), seen=new Set();let total=0;
  const unpacked=unzipSync(bytes,{filter:entry=>{
    if(entry.name.endsWith('/')||entry.name.endsWith('\\'))return false;
    const path=normalizePath(entry.name);
    if(path.startsWith('__MACOSX/')||basename(path).startsWith('._')||!ASSET.test(path))return false;
    if(seen.has(path))throw new Error('Hay rutas de archivos duplicadas en el ZIP.');
    seen.add(path);
    if(!Number.isSafeInteger(entry.originalSize)||entry.originalSize<0||entry.originalSize>LIMITS.entry)throw new Error('Un recurso del ZIP supera 96 MiB.');
    total+=entry.originalSize;
    if(total>LIMITS.expanded)throw new Error('El ZIP contiene más de 192 MiB de recursos.');
    allowed.set(entry.name,{path,size:entry.originalSize});
    return true;
  }});
  return Object.entries(unpacked).map(([name,data])=>{
    const a=allowed.get(name);
    if(!a||data.byteLength!==a.size)throw new Error('Tamaño de recurso ZIP incorrecto.');
    return {path:a.path,file:new Blob([data],{type:mime(a.path)})};
  });
}
export async function collect(files){
  const zips=files.filter(f=>/\.zip$/i.test(f.name));
  if(zips.length>1)throw new Error('Abre un ZIP cada vez.');
  let records=[];
  if(zips.length){
    const zip=zips[0];
    if(zip.size>LIMITS.compressed)throw new Error('ZIP demasiado grande (máximo 80 MiB).');
    records=unpack(new Uint8Array(await zip.arrayBuffer()));
  }
  for(const file of files){
    if(/\.zip$/i.test(file.name))continue;
    const path=normalizePath(file.webkitRelativePath||file.name);
    records.push({path,file});
  }
  const unique=new Map();
  for(const entry of records){
    if(unique.has(entry.path))throw new Error('Dos recursos tienen la misma ruta: '+entry.path);
    unique.set(entry.path,entry);
  }
  return [...unique.values()];
}
export function assetIndex(records){
  const exact=new Map(records.map(r=>[r.path,r])), lower=new Map(), names=new Map();
  function insert(map,key,val){map.set(key,map.has(key)?null:val);}
  for(const r of records){
    insert(lower,r.path.toLowerCase(),r);
    insert(names,basename(r.path).toLowerCase(),r);
  }
  function locate(ref,base=''){
    let path=String(ref);
    if(path.startsWith(PREFIX)){path=path.slice(PREFIX.length);base='';}
    else if(/^[a-z][a-z0-9+.-]*:/i.test(path)||path.startsWith('//')||path.startsWith('/'))return null;
    path=path.split(/[?#]/)[0];
    for(const decode of [false,true]){
      try{
        const candidate=normalizePath(base+(decode?decodeURIComponent(path):path),{reference:true});
        const found=exact.get(candidate)||lower.get(candidate.toLowerCase());
        if(found)return found;
      }catch{}
    }
    try{
      const normalized=normalizePath(base+decodeURIComponent(path),{reference:true});
      return names.get(basename(normalized).toLowerCase())||null;
    }catch{return null;}
  }
  return {locate};
}
