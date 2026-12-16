import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeOpeningCues,advanceOpeningCue} from '../index.js';
const initial={index:-1,phase:'standby'};
test('manual progression stops at hold and requires explicit finish',()=>{
 const live=advanceOpeningCue(initial,'go',2);
 assert.deepEqual(live,{index:0,phase:'live'});
 const held=advanceOpeningCue(live,'hold',2);
 assert.equal(advanceOpeningCue(held,'go',2),held);
 const resumed=advanceOpeningCue(held,'resume',2);
 assert.deepEqual(resumed,live);
 const last=advanceOpeningCue(resumed,'go',2);
 assert.equal(last.index,1);assert.equal(last.phase,'live');
 const finished=advanceOpeningCue(last,'go',2);
 assert.deepEqual(finished,{index:1,phase:'complete'});
 assert.equal(advanceOpeningCue(finished,'go',2),finished);
 assert.deepEqual(advanceOpeningCue(finished,'reset',2),initial);
 assert(Object.isFrozen(finished));
});
test('bounds data and rejects inconsistent states without inventing cues',()=>{
 assert.equal(advanceOpeningCue(initial,'go',0),initial);
 assert.throws(()=>advanceOpeningCue({index:0,phase:'live'},'go',0));
 const data=normalizeOpeningCues([{id:'a',title:'<h1>Literal</h1>'},{id:'a',title:'Duplicate'},{id:' bad',title:'Invalid'}]);
 assert.deepEqual(data,[{id:'a',title:'<h1>Literal</h1>',instruction:''}]);
 assert(Object.isFrozen(data)&&Object.isFrozen(data[0]));
});
