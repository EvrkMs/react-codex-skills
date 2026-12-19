import {build} from 'vite'
import {chromium} from 'playwright'
import {transformSync} from '@babel/core'
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
const b=await chromium.launch({channel:process.env.CHANNEL})
try{
for(const compiler of [false,true]){
 const result=await build({logLevel:'error',plugins:compiler?[{name:'compile',enforce:'pre',transform(src,id){
 if(!id.endsWith('/probe.jsx'))return
 const {code}=transformSync(src,{filename:id,parserOpts:{plugins:['jsx']},plugins:['babel-plugin-react-compiler']})
 assert(code.includes('compiler-runtime'))
 return code
 }}]:[],build:{write:false,rollupOptions:{input:'probe.jsx'}}})
 const code=result.output[0].code
 const p=await b.newPage()
 await p.setContent('<main></main>')
 await p.addScriptTag({type:'module',content:code})
 await p.waitForFunction(()=>window.batch!==undefined)
 const marks=()=>p.evaluate(()=>['commit','reader'].map(k=>performance.getEntriesByName(k).length))
 assert.deepEqual(await marks(),[1,1])
 await p.evaluate(()=>batch())
 await p.waitForFunction(()=>document.querySelector('output').value==='2')
 assert.deepEqual(await marks(),[2,1])
 await p.evaluate(()=>split())
 assert.deepEqual(await marks(),[4,1])
 await p.evaluate(()=>switchScope())
 await p.waitForFunction(()=>document.querySelector('b').textContent==='1')
 assert.deepEqual(await marks(),[5,2])
 const times=await p.evaluate(()=>Array.from({length:5},()=>[5000,50].map(n=>{
 list(0);void document.body.offsetHeight
 const t=performance.now();list(n);void document.body.offsetHeight;return +(performance.now()-t).toFixed(2)
 })))
 console.log(JSON.stringify({compiler,bytes:Buffer.byteLength(code),gzip:gzipSync(code).length,times}))
 await p.close()
}
}finally{await b.close()}
