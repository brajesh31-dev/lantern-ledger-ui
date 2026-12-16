import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeLanternRecords as normalize,filterLanternRecords as filter} from '../index.js';
const r=(id,category='Ribbed paper',extra={})=>({id,title:id,category,...extra});
test('same-category subset stays in source order without case or category guesses',()=>{
 const items=[r('barrel'),r('lotus','Folded forms'),r('pear'),r('oval')];
 assert.deepEqual(filter(items,'Ribbed paper').map(x=>x.id),['barrel','pear','oval']);
 assert.equal(filter(items,'ribbed paper').length,0);assert.equal(filter(items).length,4);
});
test('host URLs are limited to safe relative and credential-free HTTP(S) paths',()=>{
 for(const src of ['javascript:no','data:image/svg+xml,bad','//example.com/a','https://a:b@example.com/a','\\local\\art']){
  assert.equal(normalize([r('a','Ribbed paper',{image:src})])[0].image,'');
 }
 assert.equal(normalize([r('a','Ribbed paper',{image:'./lantern.webp'})])[0].image,'./lantern.webp');
});
test('bounds source, keeps first valid stable ID and renders metadata as literal data',()=>{
 assert.deepEqual(normalize([r('a',''),r('a','Folded forms',{title:'<b>Shape</b>',description:' <i>Note</i> '}),r('a')])[0].description,'<i>Note</i>');
 assert.equal(normalize(Array.from({length:56},(_,i)=>r(String(i)))).length,48);
});
