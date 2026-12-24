'use strict'
const el=id=>document.getElementById(id)
el('wave').setAttribute('d',response().map((v,i)=>(i?'L':'M')+(i*1.25)+' '+(240-35*v)).join(' '))
el('print').onclick=()=>window.print()
const events=[
  {host:'WS-04',level:10,label:'Repeated sign-in failures'},
  {host:'DB-01',level:12,label:'Unexpected role change'},
  {host:'WS-07',level:3,label:'Session opened'},
  {host:'DB-01',level:7,label:'Configuration changed'}
]
const samples={'Gateway':[10,12,9,13,11],'Wi-Fi':[26,32,null,34,25],'VPN':[85,113,94,110,93],'Lab switch':[null,null,null,null,null]}
const assets=[{id:'LT-01',owner:'Morgan'},{id:'LT-02',owner:''},{id:'AP-01',owner:''}]
const panel=el('panel')
function table(labels,rows){
  const table=document.createElement('table')
  const head=table.createTHead().insertRow()
  for(const name of labels){
    const cell=document.createElement('th')
    cell.scope='col'
    cell.textContent=name
    head.append(cell)
  }
  const body=table.createTBody()
  for(const values of rows){
    const row=body.insertRow()
    for(const value of values)row.insertCell().append(String(value))
  }
  el('results').replaceChildren(table)
}
function security(){
  panel.innerHTML='<label>Minimum severity <select id="level"><option>3</option><option selected>7</option><option>10</option><option>12</option></select></label><p id="summary" aria-live="polite"></p><div id="results"></div>'
  function update(){
    const rows=incidents(events,Number(el('level').value))
    el('summary').textContent=rows.length+' of '+events.length+' events · highest severity first'
    table(['Host','Level','Event'],rows.map(e=>[e.host,e.level,e.label]))
  }
  el('level').onchange=update
  update()
}
function network(){
  panel.innerHTML='<label>Latency limit (ms) <select id="limit"><option>30</option><option selected>80</option><option>120</option></select></label><p>Five simulated probes per device. Lost responses are excluded from the mean.</p><div id="results" aria-live="polite"></div>'
  function update(){
    table(['Device','Mean','Loss','Status'],Object.entries(samples).map(([host,list])=>{
      const h=health(list,+el('limit').value)
      return [host,h.mean===null?'—':h.mean+' ms',h.loss+'%',h.status]
    }))
  }
  el('limit').onchange=update
  update()
}
function inventory(){
  panel.innerHTML='<label>Asset <select id="asset"></select></label><label>Assignee <input id="person" maxlength="32" placeholder="Sample name"></label><button id="assign">Assign</button> <button id="release">Return</button><p role="status" id="status"></p><div id="results"></div>'
  assets.forEach(a=>el('asset').add(new Option(a.id)))
  const current=()=>assets[el('asset').selectedIndex]
  function update(message){
    el('status').textContent=message
    table(['Asset ID','Assigned to'],assets.map(a=>[a.id,a.owner||'Available']))
  }
  el('assign').onclick=()=>update(assign(current(),el('person').value)?'Assigned.':'Choose an available asset and enter a name.')
  el('release').onclick=()=>{current().owner='';update('Available for assignment.')}
  update('Return an assigned device before reassigning it.')
}
const tabs=[...document.querySelectorAll('#tabs button')]
tabs.forEach((b,i)=>b.onclick=()=>{
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
  ;[security,network,inventory][i]()
})
security()
