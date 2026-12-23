// Exercise the single-file game's logic without a browser.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(__dirname + '/index.html', 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
const noop = () => {}
const canvas = { getContext: () => new Proxy({}, { get: () => noop }) }
const env = { assert, location: {hash:""}, document: { querySelectorAll:()=>[], querySelector: () => canvas }, window: {},
  setTimeout: noop, clearTimeout: noop }
vm.runInNewContext(script + `
for (const direction of [1, -N]) {
  reset()
  steer(direction)
  for (let n=0; n<7; n++) step()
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
for(let n=0;n<7;n++) step()
assert.equal(state,'over')
assert.equal(score,0)
location.hash='#w'
stage()
for(const d of [1,-N]){
 reset()
 steer(d)
 for(let i=0;i<7;i++)step()
 assert.equal(head,d===1?'e⁻':'μ⁻')
 assert.equal(score,10)
}
for(const sign of ['⁻','⁺'])for(const l of flavours){
 head='W'+sign
 const decays=weakCards()
 assert.equal(decays.filter(t=>t.valid&&t.input===head).length,3)
 const match=decays.find(t=>t.valid&&t.out===l+sign)
 assert.equal(match.partner,(sign==='⁻'?'ν̅':'ν')+l)
 head=match.out
 const choices=weakCards().filter(t=>t.input===head)
 assert.equal(choices[0].out,'W'+sign)
 for(const pair of choices.slice(1)){
   assert.equal(pair.out,l+opposite(sign))
   head=pair.out
   assert.equal(weakCards()[0].out,'W'+opposite(sign))
 }
}
reset()
toggle()
cards[0]={...cards[5],x:25,y:15}
for(let i=0;i<7;i++)step()
assert.equal(state,'over')
assert.match(message,/flavours/)
for(const [w,h] of [[1440,740],[390,610],[1024,768]]){
 board.clientWidth=w;board.clientHeight=h;reset()
 assert.ok(Math.abs(N/rows-w/h)<0.04)
 assert.ok(cards.every(t=>t.x>=3&&t.y>=3&&t.x<N-3&&t.y<rows-3))
 steer(-N);for(let i=0;i<7;i++)step()
 assert.equal(head,"μ⁻")
 assert.ok(cards.every(t=>!body.some(p=>inside(p,t))))
}
location.hash='#qcd'
stage()
assert.equal(key,'qcdSnake')
assert.equal(cards[0].legs.length,3)
assert.equal(cards[1].legs.length,4)
for(const particle of ['g','q','q̄','γ']){
 head=particle
 const choices=strongCards()
 assert.ok(choices.some(t=>t.input===head&&!t.error))
 for(const t of choices){
   reset()
   head=particle
   assert.ok(!t.legs.some(k=>/W|Z/.test(k)))
   assert.equal(t.legs[t.entry],particle)
   assert.notEqual(t.entry,t.next)
   let blanks=0
   const originalLabel=label
   label=(value,...args)=>{if(value==='?')blanks++;originalLabel(value,...args)}
   strongDiagram(t)
   label=originalLabel
   assert.equal(blanks,1)
   const allowed=t.legs.every(k=>k==='g')||
     (['g','γ'].includes(t.legs[0])&&t.legs.includes('q')&&t.legs.includes('q̄'))
   assert.equal(!t.error,allowed)
   cards=[{...t,x:(N-1)/2+10,y:(rows-1)/2}]
   toggle()
   for(let n=0;n<7;n++)step()
   if(allowed&&t.input===particle){
     assert.equal(score,10)
     assert.equal(head,t.out)
     assert.equal(state,'playing')
   }else{
     assert.equal(state,'over')
     assert.equal(score,0)
     if(t.error)assert.equal(message,t.error)
   }
 }
}
`,env)
console.log('Opening moves, vertex rules, placement and mismatch checks passed.')
