import "./artwork.mjs";
// Cache the public video covers when available. Visitors can also load them directly.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
const projects = await readFile('projects.js','utf8');
const ids = [...projects.matchAll(/'([\w-]{11})'\],?$/gm)].map(match => match[1]);
await mkdir('originals',{recursive:true});
await Promise.all(ids.map(async id => {
  for (const size of ['maxresdefault','mqdefault']) {
    try {
      const response = await fetch('https://i.ytimg.com/vi/'+id+'/'+size+'.jpg', {signal:AbortSignal.timeout(5000)});
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/jpeg')) continue;
      const data = new Uint8Array(await response.arrayBuffer());
      if (data.length < 2000 || data[0] !== 255 || data[1] !== 216) continue;
      await writeFile('originals/'+id+'.jpg',data);
      return;
    } catch (error) { console.warn(id,error.message); }
  }
  console.warn('Using YouTube directly for '+id);
}));
