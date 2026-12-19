import {useState,useEffect,useRef,createContext,useContext,memo,startTransition} from 'react'
import {createRoot} from 'react-dom/client'
import {read} from './data'
import {onCLS,onLCP,onINP} from 'web-vitals'
for(const observe of [onCLS,onLCP,onINP])observe(m=>console.log('metric',m.name,m.value),{reportAllChanges:true})
const Scope=createContext('')
const Child=memo(function Child(){
 const scope=useContext(Scope)
 return <strong ref={el=>{if(el)performance.mark('mount')}}>{scope}</strong>
})
function Panel({tenant}:{tenant:string}){
 const [value,set]=useState('loading')
 useEffect(()=>{
 const controller=new AbortController()
 read(tenant,controller.signal).then(x=>{if(!controller.signal.aborted)set(x.label)})
 .catch(e=>{if(!controller.signal.aborted)set(String(e))})
 return ()=>controller.abort()
 },[tenant])
 return <output>{value}</output>
}
function App(){
 const [scope,setScope]=useState('')
 const [tenant,change]=useState('a')
 const [error,warn]=useState(false)
 const [text,save]=useState('')
 const field=useRef<HTMLInputElement>(null)
 const [busy,block]=useState(false)
 async function login(name:string){
 block(true);setScope('');change('a')
 try{
 const token=await (await fetch('/token')).text()
 const r=await fetch('/session/'+name,{method:'POST',headers:{'X-CSRF':token}})
 if(r.ok && name!=='out')setScope(name)
 }finally{block(false)}
 }
 return <Scope.Provider value={scope}><h1>Lab</h1>
 <form onSubmit={e=>{e.preventDefault();const x=field.current!.value.trim();warn(!x);if(!x)field.current!.focus();else save(x)}}>
 <label>Title<input ref={field} aria-invalid={error} aria-describedby="hint"/></label>
 <span role="alert" id="hint">{error?'Required':''}</span><button>Save</button></form>
 <p>{text}</p>
 {['alice','bob','out'].map(n=><button key={n} disabled={busy} onClick={()=>login(n)}>{n}</button>)}
 <button onClick={()=>startTransition(()=>change(tenant==='a'?'b':'a'))}>Switch</button>
 <Child/>{scope&&<Panel key={scope+tenant} tenant={tenant}/>}</Scope.Provider>
}
createRoot(document.querySelector('main')!).render(<App/>)
