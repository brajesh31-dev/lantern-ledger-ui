import test from 'node:test';
import assert from 'node:assert/strict';
import {mountingMargins} from '../index.js';

test('signed offsets preserve 100 mm of combined margin and immutable snapshots',()=>{
  for(let n=-40;n<=40;n++){
    const result=mountingMargins(n);
    assert.equal(result.leftMargin,50+n);
    assert.equal(result.rightMargin,50-n);
    assert.equal(result.leftMargin+result.rightMargin,100);
    assert(Object.isFrozen(result));
  }
});
test('reject invalid inputs without rounding or coercion',()=>{
  for(const x of [-41,41,12.5,NaN,Infinity,'15',null,undefined]) assert.throws(()=>mountingMargins(x),RangeError);
  assert.equal(Object.is(mountingMargins(-0).offset,-0),false);
});
