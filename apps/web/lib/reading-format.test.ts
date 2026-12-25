import test from 'node:test';
import assert from 'node:assert/strict';
import {readingParts,splitConcept} from './reading-format';
test('formatted prose preserves every character and highlights code',()=>{
    const text='Line 5 — Integer boxed = age; converts int into Integer.';
    assert.equal(readingParts(text).map(x=>x.text).join(''),text);
    assert.ok(readingParts(text).some(x=>x.code&&x.text==='Integer boxed = age;'));
    assert.deepEqual(splitConcept(text),{heading:'Line 5',body:'Integer boxed = age; converts int into Integer.'});
    assert.deepEqual(splitConcept('Whole numbers: byte, int and long.'),{heading:'Whole numbers',body:'byte, int and long.'});
    assert.deepEqual(splitConcept('A variable holds a value. It has a type.'),{heading:'A variable holds a value.',body:'It has a type.'});
    assert.deepEqual(splitConcept('Use a meaningful name.'),{heading:'',body:'Use a meaningful name.'});
});
