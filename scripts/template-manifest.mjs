import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const path=process.argv[2];
assert(path,'Usage: node scripts/template-manifest.mjs path-list');
const prefix='lantern-ledger-ui/';
const lines=readFileSync(path,'utf8').split('\n').filter(Boolean);
assert.equal(new Set(lines).size,lines.length,'duplicate archive entries');
for(const line of lines){
 assert(line.startsWith(prefix),'unexpected archive root: '+line);
 const relative=line.slice(prefix.length);
 assert(!relative.split('/').some(p=>p==='..'||p==='node_modules'||p==='.git'||p==='dist'||p==='.env'||p.endsWith('.pem')),'private, generated, or escaping path: '+line);
}
const required=['README.md','LICENSE','TEMPLATE.md','package.json','package-lock.json','index.html','studio.css','gallery.js','robots.txt','sitemap.xml','examples/exhibition-desk/index.html','examples/exhibition-desk/index.js','llms.txt','scripts/stage.mjs','scripts/build-registry.mjs','scripts/verify-registry.mjs','scripts/serve.mjs','docs/ARCHITECTURE.md','docs/ACCESSIBILITY.md','docs/RELEASE.md','.github/workflows/quality.yml'];
const components=['lantern-contact-sheet','light-table-compare','accession-label-composer','exhibition-sequence','condition-map','exposure-ledger','mounting-gauge','custody-trail','crate-layout'];
const manifests=lines.filter(line=>/^lantern-ledger-ui\/components\/[^/]+\/package\.json$/.test(line));
assert.equal(manifests.length,components.length,'expected exactly nine standalone component manifests');
for(const name of components)for(const path of ['package.json','index.js','index.d.ts','demo.html','README.md','LICENSE'])required.push('components/'+name+'/'+path);
for(const file of required)assert(lines.includes(prefix+file),'missing '+file);
console.log('Starter archive includes all nine standalone components and required project files.');
