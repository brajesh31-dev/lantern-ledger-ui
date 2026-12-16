import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
const dir='dist/r';
const catalog=JSON.parse(await readFile(dir+'/registry.json','utf8'));
assert.equal(catalog.items.length,9);
assert.equal(new Set(catalog.items.map(x=>x.name)).size,9);
assert.equal((await readdir(dir)).length,10,'nine items plus the catalog');
const license=(await readFile('LICENSE','utf8')).trim();
for(const item of catalog.items) {
  assert.match(item.name,/^[a-z0-9]+(-[a-z0-9]+)*$/);
  const loaded=JSON.parse(await readFile(dir+'/'+item.name+'.json','utf8'));
  const module=loaded.files[0];
  assert.equal(loaded.name,item.name); assert.equal(loaded.type,'registry:item'); assert.equal(loaded.files.length,1); assert.equal(module.type,'registry:file');
  assert.equal(module.target,'public/lantern-ledger/'+item.name+'.js');
  assert.equal(module.content,'/*\n'+license+'\n*/\n'+await readFile('components/'+item.name+'/index.js','utf8'));
  await import('data:text/javascript;base64,'+Buffer.from(module.content).toString('base64'));
}
console.log('All nine registry items match their standalone source, carry the MIT notice, and import offline.');
