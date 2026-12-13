import test from 'node:test';
import assert from 'node:assert/strict';
import {zipSync,strToU8} from 'fflate';
import {unpack,assetIndex,normalizePath,virtualDir,MODEL,collect,LIMITS} from '../web/archive.mjs';
const zip=files=>zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,strToU8(v)])));
test('ZIP with GLTF, relative texture and buffer, nested OBJ and MTL',async()=>{
 const records=unpack(zip({'project/models/robot.gltf':'{}','project/models/robot.bin':'buf','project/textures/body.png':'png','project/other/body.png':'wrong','project/models/vehicle.obj':'v 1 1 1','project/materials/vehicle.mtl':'newmtl paint','README.txt':'ignore'}));
 assert.equal(records.length,6);
 assert.equal(records.filter(r=>MODEL.test(r.path)).length,2);
 const idx=assetIndex(records);
 assert.equal(await idx.locate(virtualDir('project/models/robot.gltf')+'../textures/body.png').file.text(),'png');
 assert.equal(await idx.locate('robot.bin','project/models/').file.text(),'buf');
 assert.equal(idx.locate('body.png'),null);
 assert.equal(idx.locate('https://example.com/body.png'),null);
 assert.equal(idx.locate('../../../../body.png','project/models/'),null);
});
test('ZIP file picker handles an archive directly',async()=>{
 const records=await collect([new File([zip({'asset.glb':'GLB','map.jpg':'jpg'})],'package.zip')]);
 assert.equal(records.length,2);
});
test('normalizes safe paths and rejects traversal',()=>{
 assert.equal(normalizePath('folder\\\\a.obj'),'folder/a.obj');
 assert.throws(()=>normalizePath('../a.obj'));
 assert.throws(()=>normalizePath('/a.obj'));
 assert.throws(()=>unpack(zip({'../bad.obj':'unsafe'})));
});
test('malformed ZIP rejected',()=>assert.throws(()=>unpack(new Uint8Array([0,1,2]))));
test('compressed size checked before reading',async()=>{
 await assert.rejects(collect([{name:'large.zip',size:LIMITS.compressed+1,arrayBuffer:()=>{throw new Error('should not read');}}]),/demasiado grande/);
});
test('encoded spaces and case-insensitive exact references',()=>{
 const records=unpack(zip({'A/Texture Diffuse.PNG':'x'}));
 const idx=assetIndex(records);
 assert.equal(idx.locate('cleo-local:///a/texture%20diffuse.png').path,'A/Texture Diffuse.PNG');
});
