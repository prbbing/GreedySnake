// Exercise the single-file game's logic without a browser.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(__dirname + '/index.html', 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
const noop = () => {}
const canvas = { getContext: () => new Proxy({}, { get: () => noop }) }
const elements=new Map()
function element(){
 return {append:noop,replaceChildren:noop,querySelector:noop,blur:noop,focus:noop,
   showModal(){this.open=true},close(){this.open=false}}
}
function select(selector){
 if(['canvas','section'].includes(selector))return canvas
 if(!elements.has(selector))elements.set(selector,element())
 return elements.get(selector)
}
const storage=new Map()
const env = { assert,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}, location: {hash:""}, document: { querySelectorAll:()=>[], querySelector:select,createElement:element }, window: {},
  setTimeout: (fn,delay)=>({fn,delay}), clearTimeout: t=>{if(t)t.cancelled=true} }
vm.runInNewContext(script + `
assert.equal(stepDelay(),360)
function press(key,repeat=false){window.onkeydown({key,repeat,preventDefault(){}})}
toggle()
const origin=body[0],originalTimer=timer
press('ArrowRight')
assert.equal(body[0],origin+1)
assert.ok(originalTimer.cancelled)
assert.equal(timer.delay,180)
press('ArrowRight',true)
assert.equal(body[0],origin+1)
timer.fn()
assert.equal(body[0],origin+2)
window.onkeyup({key:'ArrowRight'})
assert.equal(boostKey,null)
assert.ok(timer.delay>180 && timer.delay<=360)
press('d')
assert.equal(body[0],origin+3)
press('ArrowUp')
assert.equal(boostKey,null)
timer.fn()
assert.equal(dir,-N)
assert.equal(timer.delay,360)
toggle()
reset()
for(const [level,initial,minimum] of [['easy',540,270],['normal',360,180],['hard',240,120]]){
 reset()
 difficulty.value=level
 difficulty.onchange()
 assert.equal(stepDelay(),initial)
 assert.equal(localStorage.getItem('greedySnake.difficulty'),level)
 score=300
 assert.equal(stepDelay(),minimum)
}
difficulty.value='normal'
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
location.hash='#higgs'
stage()
assert.equal(cards.length,8)
assert.equal(cards[1].legs.join(''),'Hγγ')
assert.equal(cards[6].legs.join(''),'Hγγ')
assert.ok(cards[1].loop&&!cards[6].loop&&cards[6].error)
assert.equal(cards.filter(t=>t.loop).length,2)
assert.equal(cards.filter(t=>t.error).length,2)
assert.ok(cards.some(t=>t.legs.join('')==='HHHH'))
for(const d of [1,-N]){
 reset();steer(d)
 for(let n=0;n<7;n++)step()
 assert.equal(head,d===1?'H':'γ')
 assert.equal(score,10)
}
const pairs=['bb̄','τ⁻τ⁺','cc̄','μ⁻μ⁺','e⁻e⁺','tt̄','W⁺W⁻','ZZ','HH','HHH']
for(const particle of new Set(['H',...fermions.flat(),...vectors.flat(),...loops.flat()])){
 head=particle
 const choices=higgsCards()
 assert.ok(choices.some(t=>!t.error&&t.out==='H'))
 for(const t of choices){
   reset()
   head=particle
   const pair=t.legs.slice(1)
   const allowed=t.loop?['γγ','gg'].includes(pair.join('')):
      pairs.includes(pair.join(''))||pairs.includes(pair.slice().reverse().join(''))
   assert.equal(!t.error,allowed,t.legs.join(' '))
   assert.equal(t.legs[t.entry],head)
   assert.notEqual(t.entry,t.next)
   let blanks=0
   const previous=label
   label=(v,...args)=>{if(v==='?')blanks++;previous(v,...args)}
   diagram(t)
   label=previous
   assert.equal(blanks,1)
   cards=[{...t,x:(N-1)/2+10,y:(rows-1)/2}]
   toggle()
   for(let n=0;n<7;n++)step()
   assert.equal(state,allowed?'playing':'over')
   assert.equal(score,allowed?10:0)
   if(allowed)assert.equal(head,t.out)
 }
}
for(const hash of ['#qed','#w','#qcd','#higgs']){
 location.hash=hash
 stage()
 const id=key+'Top20'
 assert.equal(readScores(id).length,0)
 function submit(name,points){
   reset()
   score=points
   stop('Test')
   assert.ok(panel.open)
   $('#nickname').value=name
   $('#entry').onsubmit({preventDefault(){}})
   assert.ok($('#entry').hidden)
   panel.close()
 }
 for(let i=0;i<25;i++)submit('Player '+i,i*10)
 assert.equal(readScores(id).length,20)
 assert.equal(readScores(id)[19].points,50)
 submit(' player 5 ',300)
 submit('PLAYER 5',20)
 assert.equal(readScores(id)[0].points,300)
 assert.equal(readScores(id)[1].points,240)
 reset();toggle();showScores(false)
 assert.equal(state,'paused')
 assert.ok($('#entry').hidden)
 panel.close()
}
`,env)
console.log('Opening moves, vertex rules, placement and mismatch checks passed.')
