'use strict'
function response(){
  let a=Math.PI/30, rate=0
  const samples=[]
  for(let i=0;i<=400;i++){
    if(i===100) rate+=0.45
    samples.push(a*180/Math.PI)
    const torque=Math.max(-8,Math.min(8,-34*a-8*rate))
    rate+=.01*(16*Math.sin(a)+torque)
    a+=.01*rate
  }
  return samples
}
function incidents(events,minimum){
  return events.filter(e=>e.level>=minimum).sort((a,b)=>b.level-a.level)
}
function health(samples,limit){
  const ok=samples.filter(Number.isFinite)
  const mean=ok.length?Math.round(ok.reduce((a,b)=>a+b,0)/ok.length):null
  return {mean,loss:Math.round(100*(1-ok.length/samples.length)),
    status:!ok.length?'Offline':ok.length<samples.length?'Packet loss':mean>limit?'Slow':'Healthy'}
}
function assign(asset,person){
  if(asset.owner || !person.trim() || person.length>32)return false
  asset.owner=person.trim()
  return true
}
if(typeof module!=='undefined')module.exports={response,incidents,health,assign}
