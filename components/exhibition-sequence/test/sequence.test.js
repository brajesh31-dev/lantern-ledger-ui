import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeExhibitionItems,moveExhibitionItem} from '../index.js';
const rows = () => normalizeExhibitionItems([{id:'a',title:'A'},{id:'b',title:'B'},{id:'c',title:'C'}]);
test('normalizes first unique valid literal items and freezes snapshots',()=>{
  const result = normalizeExhibitionItems([{id:' a ',title:' <b>A</b> ',note:' literal '},{id:'a',title:'duplicate'},{id:'b',title:null}]);
  assert.deepEqual(result,[{id:'a',title:'<b>A</b>',note:'literal'}]);
  assert.ok(Object.isFrozen(result)&&Object.isFrozen(result[0]));
});
test('moves exactly one neighbor without changing its input',()=>{
  const input=rows();
  const result=moveExhibitionItem(input,'b',-1);
  assert.deepEqual(result.items.map(({id})=>id),['b','a','c']);
  assert.deepEqual(input.map(({id})=>id),['a','b','c']);
  assert.deepEqual([result.from,result.to],[1,0]);
  assert.ok(Object.isFrozen(result)&&Object.isFrozen(result.items));
});
test('boundary moves, nonexistent IDs, and bad steps are no-ops',()=>{
  for(const [id,step] of [['a',-1],['c',1],['x',1],['a',0],['a',2],['a','1']])
    assert.equal(moveExhibitionItem(rows(),id,step),null);
  assert.equal(normalizeExhibitionItems(Array.from({length:100},(_,i)=>({id:String(i),title:'ok'}))).length,80);
});
