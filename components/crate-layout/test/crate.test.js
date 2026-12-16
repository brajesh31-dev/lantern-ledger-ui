import test from 'node:test';
import assert from 'node:assert/strict';
import {crateClearance} from '../index.js';
const p={caseWidth:370,caseHeight:222,objectWidth:290,objectHeight:168};
test('reports both signed clearances and preserves exact boundary fits',()=>{
 let f=crateClearance(p);
 assert.deepEqual([f.horizontalClearance,f.verticalClearance,f.fits],[80,54,true]);
 f=crateClearance(p,90);
 assert.deepEqual([f.horizontalClearance,f.verticalClearance,f.fits],[202,-68,false]);
 assert.equal(crateClearance({...p,caseHeight:290},90).fits,true);
 assert(Object.isFrozen(f)&&Object.isFrozen(f.plan));
});
test('rejects invalid dimensions, coercion, and unsupported angles',()=>{
 for(const caseWidth of [0,-1,'370',NaN,3.4,20001])assert.throws(()=>crateClearance({...p,caseWidth}),RangeError);
 assert.throws(()=>crateClearance(p,45),RangeError);
});
