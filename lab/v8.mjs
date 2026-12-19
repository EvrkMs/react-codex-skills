import assert from 'node:assert/strict'
function addValue(o){return o.x+1}
let sum=0
for(let i=0;i<2000000;i++)sum+=addValue({x:i%10})
assert.equal(sum,11000000)
console.log(process.version,process.versions.v8,sum,addValue({other:true,x:'2'}))
const sample=()=>{global.gc();global.gc();const {heapUsed,arrayBuffers,rss}=process.memoryUsage();return {heapUsed,arrayBuffers,rss}}
const before=sample()
const retained=new Set()
for(let i=0;i<32;i++){
 const bytes=new Uint8Array(1024*1024).fill(i)
 retained.add(()=>bytes[0])
}
const held=sample()
retained.clear()
const after=sample()
console.log(JSON.stringify({before,held,after}))
