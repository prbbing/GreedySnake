// Exercise the single-file game's logic without a browser.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(__dirname + '/index.html', 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
const noop = () => {}
const canvas = { getContext: () => new Proxy({}, { get: () => noop }) }
const env = { assert, document: { querySelector: () => canvas }, window: {},
  setTimeout: noop, clearTimeout: noop }
vm.runInNewContext(script + `
for (const direction of [1, -15]) {
  reset()
  steer(direction)
  for (let n=0; n<4; n++) step()
  assert.equal(score, 10)
  assert.equal(body.length, 5)
  assert.ok([1,2].includes(head))
}
for (let k=0; k<3; k++) {
  reset()
  head=k
  score=10
  deal()
  assert.equal(cards.filter(t=>t.input===head).length, 2)
  for (const t of cards) {
    assert.ok(!body.some(p=>inside(p,t)))
    assert.ok(t.outputs.includes(t.out))
    const incomingAsOutgoing = t.gap || !t.input ? t.input : 3-t.input
    assert.equal([incomingAsOutgoing,...t.outputs].sort().join(''), '012')
  }
}
reset()
toggle()
cards[0].input=1
for(let n=0;n<4;n++) step()
assert.equal(state,'over')
assert.equal(score,0)
`,env)
console.log('Opening moves, vertex rules, placement and mismatch checks passed.')
