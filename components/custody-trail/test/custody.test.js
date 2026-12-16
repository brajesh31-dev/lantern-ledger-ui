import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCustodyRecords,chooseCustodyRecord} from '../index.js';

test('preserves source order and date precision while normalizing the evidence category',()=>{
 const r=normalizeCustodyRecords([{id:'b',title:'<b>label</b>',dateLabel:'Circa 1948',evidence:'approximate'},{id:'a',title:'Intake',evidence:'confirmed'},{id:'c',title:'Unknown',evidence:'__proto__'},{id:'b',title:'Duplicate'},{id:' bad ',title:'Invalid ID'}]);
 assert.deepEqual(r.map(x=>[x.id,x.dateLabel,x.evidence]),[['b','Circa 1948','approximate'],['a','Undated','confirmed'],['c','Undated','unverified']]);
 assert.equal(r[0].title,'<b>label</b>');
 assert(r.every(Object.isFrozen));assert(Object.isFrozen(r));
 assert.equal(chooseCustodyRecord(r,'b',false).id,'b');
 assert.equal(chooseCustodyRecord(r,'b',true).id,'a');
 assert.equal(chooseCustodyRecord([r[0]],'b',true),null);
});
test('preserves confirmed selection and bounds invalid input',()=>{
 assert.deepEqual(normalizeCustodyRecords({}),[]);
 const ordered=normalizeCustodyRecords([{id:'x',title:'A',evidence:'confirmed'},{id:'z',title:'B',evidence:'confirmed'}]);
 assert.equal(chooseCustodyRecord(ordered,'z',true).id,'z');
 assert.equal(normalizeCustodyRecords(Array.from({length:420},(_,i)=>({id:'r'+i,title:'Record'}))).length,400);
});
