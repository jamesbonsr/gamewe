import {build} from 'esbuild';
import {mkdir,copyFile} from 'node:fs/promises';
const out='android/app/src/main/assets';
await mkdir(out,{recursive:true});
await copyFile('web/index.html',out+'/index.html');
await build({entryPoints:['web/src.js'],bundle:true,format:'iife',target:'chrome90',minify:true,outfile:out+'/viewer.js',legalComments:'eof'});
