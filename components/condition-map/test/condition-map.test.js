import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REGIONS,STATES,nearestRegion,normalizeState,normalizeNote,normalizeObjectId} from '../index.js';

test('precise marked coordinates and finite valid boundary mapping',()=>{
  for(const r of REGIONS) assert.equal(nearestRegion(r.x,r.y),r.id);
  assert.equal(nearestRegion(0,0),'upper-collar');
  assert.equal(nearestRegion(100,100),'folded-seam');
});
test('out-of-range and nonnumeric values do not select a region',()=>{
  for(const xy of [[-1,22],[20,101],[NaN,20],[Infinity,2],['50',20]]) assert.equal(nearestRegion(...xy),null);
});
test('states are a closed set and stable is never an invalid fallback',()=>{
  for(const key of Object.keys(STATES)) assert.equal(normalizeState(key),key);
  for(const key of [null,'damaged','hasOwnProperty','__proto__',3]) assert.equal(normalizeState(key),'unexamined');
});
test('long and multiline review notes are normalized safely',()=>{
  assert.equal(normalizeNote('paper\r\nfold\tchecked'),'paper fold checked');
  assert.equal(normalizeNote('x'.repeat(131)).length,120);
  assert.equal(normalizeNote(null),'');
});
test('identifier defaults and control characters are scrubbed',()=>{
  assert.equal(normalizeObjectId('  LL / C01  '),'LL / C01');
  assert.equal(normalizeObjectId('   '),'LL-C01');
  assert.equal(normalizeObjectId('LL\u0005-42'),'LL-42');
  assert.equal(normalizeObjectId('x'.repeat(80)).length,64);
});
test('region constants are frozen at all relevant levels',()=>{
  assert(Object.isFrozen(REGIONS));
  for(const region of REGIONS) assert(Object.isFrozen(region));
  assert(Object.isFrozen(STATES));
});
