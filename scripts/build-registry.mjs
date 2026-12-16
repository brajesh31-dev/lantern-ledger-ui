import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

export async function buildRegistry(destination='dist/r') {
  const names=(await readdir('components',{withFileTypes:true})).filter(e=>e.isDirectory()).map(e=>e.name).sort();
  assert.equal(names.length,9,'Lantern Ledger ships exactly nine components');
  const license=(await readFile('LICENSE','utf8')).trim();
  assert(!license.includes('*/'),'cannot embed license in a block comment');
  const url='https://brajesh31-dev.github.io/lantern-ledger-ui/';
  const itemSchema='https://ui.shadcn.com/schema/registry-item.json';
  await mkdir(destination,{recursive:true});
  const items=[];
  for(const name of names){
    assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name));
    const root='components/'+name;
    const packageJson=JSON.parse(await readFile(root+'/package.json','utf8'));
    assert.equal(packageJson.name,'@brajesh31-dev/'+name);
    const title=/^# (.+)$/m.exec(await readFile(root+'/README.md','utf8'))?.[1];
    assert(title);
    const source=await readFile(root+'/index.js','utf8');
    const content='/*\n'+license+'\n*/\n'+source;
    const files=[{path:root+'/index.js',type:'registry:file',target:'public/lantern-ledger/'+name+'.js'}];
    const item={name,type:'registry:item',title,description:packageJson.description,files};
    items.push(item);
    await writeFile(destination+'/'+name+'.json',JSON.stringify({$schema:itemSchema,...item,files:[{...files[0],content}]},null,2)+'\n');
  }
  await writeFile(destination+'/registry.json',JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry.json',name:'lantern-ledger',homepage:url,items},null,2)+'\n');
}

if (import.meta.url === new URL(process.argv[1]??'', 'file:').href) await buildRegistry();
