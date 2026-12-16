import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeRevealPosition as normalize,revealPositionAt as fromPoint,normalizeLightTableImage as image} from '../index.js';
test('clamps and rounds numeric reveal bounds, uses even split for invalid values',()=>{
 assert.deepEqual([-1,0,50.6,100,103,'4',NaN].map(normalize),[0,0,51,100,100,50,50]);
});
test('projects pointer geometry even outside edges and preserves fallback on malformed size',()=>{
 assert.deepEqual([fromPoint(20,20,200),fromPoint(120,20,200),fromPoint(240,20,200),fromPoint(10,20,200),fromPoint(50,20,0,73)],[0,50,100,0,73]);
});
test('keeps literal labels, valid relative or HTTP(S) sources, rejects unsafe schemes',()=>{
 assert.deepEqual(image({label:' <b>Paper</b> ',src:'./drawings/pattern.webp',alt:' Scored paper '}),{label:'<b>Paper</b>',src:'./drawings/pattern.webp',alt:'Scored paper'});
 for(const src of ['javascript:no','data:image/svg+xml,no','//example.com/x','https://u:p@example.com/x','\\share\\x'])assert.equal(image({src}).src,'');
 assert.equal(image({src:'https://example.com/p.webp'}).src,'https://example.com/p.webp');
});
