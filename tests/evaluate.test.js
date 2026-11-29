'use strict';
const assert=require('node:assert/strict');
const {test}=require('node:test');
const K=require('../app/khata-core');
const {CASES,evaluate}=require('../scripts/evaluate');
test('multilingual development corpus matches transaction slots and safe refusals',()=>{
  const result=evaluate(K);
  assert.equal(CASES.length,61);
  assert.equal(result.passed,result.total,JSON.stringify(result.failures));
  assert.equal(result.negativeWriteCandidates,0);
  assert.equal(result.negativeImmediateCandidates,0);
});
test('scoring does not count a guessed name, invalid follow-up or unsafe write as correct',()=>{
  const fake={key:s=>s.toLowerCase(),parse:q=>q==='write'?{intent:'pay',name:'Wrong',amount:100}:q==='follow'?{intent:'pay',name:'Ravi',amount:null,invalidAmount:true}:{intent:'pay',name:'Ravi',amount:null,multipleAmounts:true},canSaveImmediately:()=>true};
  const result=evaluate(fake,[['en','write','blocked','',null],['en','follow','blocked','',null],['en','multiple','blocked','',null]]);
  assert.equal(result.passed,1);assert.equal(result.negativeWriteCandidates,1);assert.equal(result.negativeImmediateCandidates,1);
});
