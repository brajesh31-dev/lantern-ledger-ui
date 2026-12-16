import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeAccessionLabel as normalize,formatAccessionLabel as format,accessionLabelFilename as filename} from '../index.js';
const sample={title:'Celadon pear lantern',accessionId:'LL-002',provenance:'Study collection; workshop origin not recorded.'};
test('produces deterministic readable lines and a safe accession filename',()=>{
 assert.equal(format(sample),'Celadon pear lantern\nAccession ID: LL-002\nProvenance: Study collection; workshop origin not recorded.\n');
 assert.equal(filename({...sample,accessionId:'LL.02'}),'accession-label-ll-02.txt');
});
test('rejects slash, prefix dots, blank title, oversized and non-ASCII accession IDs',()=>{
 for(const id of ['../danger','x/y','a b','.label','a'.repeat(33),'é-1'])assert.equal(normalize({...sample,accessionId:id}),null);
 assert.equal(format({...sample,title:' '}),'');
});
test('sanitizes control and line separators, keeps Unicode and literal labels, optional provenance',()=>{
 assert.deepEqual(normalize({...sample,title:' Café\n<b>note</b> ',provenance:'Paper\u2028 Indigo\u202e tray'}),{title:'Café <b>note</b>',accessionId:'LL-002',provenance:'Paper Indigo tray'});
 assert.equal(format({title:'Object',accessionId:'2',provenance:''}),'Object\nAccession ID: 2\n');
});
