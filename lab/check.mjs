import ts from 'typescript'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
const cfg=ts.getParsedCommandLineOfConfigFile('tsconfig.json',{},ts.sys)
const program=ts.createProgram(cfg.fileNames,cfg.options)
assert.deepEqual(ts.getPreEmitDiagnostics(program).map(d=>d.messageText),[])
const graph=new Map()
for(const file of program.getSourceFiles()){
 if(file.isDeclarationFile)continue
 const id=path.relative('src',file.fileName).replaceAll('\\','/')
 const edges=[]
 graph.set(id,edges)
 for(const st of file.statements)if(st.moduleSpecifier?.text.startsWith('.')){
 const dest=ts.resolveModuleName(st.moduleSpecifier.text,file.fileName,cfg.options,ts.sys).resolvedModule
 edges.push(path.relative('src',dest.resolvedFileName).replaceAll('\\','/'))
 }
}
function check(){
 const visited=new Set()
 function visit(id,stack){
 if(stack.includes(id))throw Error('cycle')
 if(visited.has(id))return
 visited.add(id)
 for(const to of graph.get(id)??[]){
 if(!id.startsWith('data/')&&to.startsWith('data/')&&to!=='data/index.ts')throw Error('private')
 visit(to,[...stack,id])
 }
 }
 for(const id of graph.keys())visit(id,[])
}
check()
for(const [id,to,reason] of [['main.tsx','data/private.ts',/private/],['data/private.ts','main.tsx',/cycle/]]){
 const edges=graph.get(id);edges.push(to);assert.throws(check,reason);edges.pop();check()
}
const src=fs.readFileSync('src/data/index.ts','utf8')
const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText
const {parse}=await import('data:text/javascript,'+encodeURIComponent(js.replace(/import .*private.*;/,'')))
assert.throws(()=>parse({label:null}),/schema/)
assert.deepEqual(parse({label:'a'}),{label:'a'})
const cache=new Map()
for(const key of [(s,t)=>t,(s,t)=>JSON.stringify([s,t])]){
 cache.clear();cache.set(key('alice','a'),1)
 assert.equal(cache.has(key('bob','a')),key.length===2&&key('alice','a')==='a')
}
console.log('PASS types, graph controls, parser and cache',graph.size)
