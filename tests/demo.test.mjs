import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lookup, saveIncident, listReports } from '../app/services/demo.ts'

test('les identifiants sont recherchés sans conversion ni rapprochement', () => {
  assert.deepEqual(lookup('01571816').driver, {name:'Arnaud Koudjo', plate:'BJ 6158 TM', model:'Bajaj Boxer 100', color:'Noir', since:2021, area:'Akpakpa'})
  assert.equal(lookup('01234567').driver.name, 'Joël Agossou')
  assert.equal(lookup('823691').driver.name, 'Serge Dossou')
  for (const input of ['234567','01823691','000000','01999999']) {
    assert.equal(lookup(input).error, 'Numéro introuvable dans la démo')
  }
})
test('les autres formats sont refusés', () => {
  for (const input of ['', '12345', '1234567', '02123456', '01AB4567', '012345678', '123 456']) {
    assert.match(lookup(input).error, /^Format invalide/)
  }
})
test('les signalements sans numéro et avec zéro initial sont relus séparément', () => {
  const storage = {setItem(k,v){this[k]=v},getItem(k){return this[k]},unrelated:'autre'}
  Object.defineProperty(globalThis,'localStorage',{value:storage,configurable:true})
  const data = {number:'', date:'2026-06-12', time:'18:30', location:'Dantokpa', facts:'Essai'}
  const a = saveIncident(data)
  const b = saveIncident({...data, number:'01234567'})
  assert.notEqual(a.reference,b.reference)
  assert.equal(listReports().length,2)
  for(const report of [a,b])assert.deepEqual(listReports().find(r=>r.reference===report.reference), report)
})
