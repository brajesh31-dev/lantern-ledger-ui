import test from 'node:test';
import assert from 'node:assert/strict';
import {estimateExposure} from '../index.js';
const p={illuminance:60,hoursPerDay:8,days:28,allowance:18000};
test('uses lux × hours × days with a signed allowance balance',()=>{
 const r=estimateExposure(p);
 assert.equal(r.totalLuxHours,13440);assert.equal(r.remainingLuxHours,4560);assert.equal(r.relation,'under');
 assert(Object.isFrozen(r));assert.equal(p.allowance,18000);
});
test('handles zero, exact allowance, and uncapped excess',()=>{
 assert.equal(estimateExposure({...p,illuminance:0}).ratio,0);
 assert.equal(estimateExposure({...p,allowance:13440}).relation,'equal');
 const r=estimateExposure({...p,allowance:1});
 assert.equal(r.relation,'over');assert.equal(r.remainingLuxHours,-13439);assert.equal(r.ratio,13440);
});
test('allows fractional daily hours without treating representation error as excess',()=>{
 const r=estimateExposure({...p,illuminance:.1,hoursPerDay:.2,days:1,allowance:1});
 assert.equal(r.relation,'under');
 assert.equal(estimateExposure({illuminance:.1,hoursPerDay:20,days:3,allowance:6}).relation,'equal');
});
test('rejects missing, non-finite, fractional days and values outside the domain',()=>{
 for(const q of [null,{}, {...p,illuminance:'60'},{...p,illuminance:NaN},{...p,days:1.5},{...p,days:3661},{...p,hoursPerDay:24.1},{...p,allowance:0}]){
   assert.throws(()=>estimateExposure(q),RangeError);
 }
});
