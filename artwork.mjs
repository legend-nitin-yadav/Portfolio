import {readdir,writeFile} from 'node:fs/promises';
const keys = new Map(Object.entries({
  'file-factory':'mark3','creator-care':'mark2','seva-samiti':'mark1',
  'internship-fair':'art3','ashoka-stambh':'art2'
}));
const artwork = {};
for(const filename of await readdir('artwork')) {
  const match = /^([a-z-]+)\.(png|jpe?g|webp)$/i.exec(filename);
  const key = match && keys.get(match[1].toLowerCase());
  if(key) artwork[key] = 'artwork/' + filename;
}
await writeFile('artwork.js', 'const artwork = ' + JSON.stringify(artwork) + ';\n');
