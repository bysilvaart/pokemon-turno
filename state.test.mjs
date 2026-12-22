import assert from 'node:assert/strict'
import {initialState,restoreState,updateState,MARKERS} from './state.mjs'
const s=initialState()
assert.equal(MARKERS.length,9)
for(const key of MARKERS){
const next=updateState(s,{type:'toggle',key})
assert(next.markers[key]);assert(!s.markers[key])
assert.deepEqual(restoreState(JSON.stringify(next)),next)
assert.deepEqual(updateState(next,{type:'reset'}),s)
}
assert.deepEqual(restoreState('invalido'),s)
console.log('9 marcas, restauración y reinicio correctos')
