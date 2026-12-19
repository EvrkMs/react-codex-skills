import React,{createContext,useState,useContext,useLayoutEffect,memo,startTransition} from 'react'
import {createRoot} from 'react-dom/client'
import {flushSync} from 'react-dom'
const C=createContext(0)
function Static(){return <i>fixed</i>}
const Reader=memo(function Reader(){
 const value=useContext(C)
 useLayoutEffect(()=>{performance.mark('reader')})
 return <b>{value}</b>
})
function App(){
 const [n,set]=useState(0),[s,scope]=useState(0),[size,resize]=useState(0)
 useLayoutEffect(()=>{
 performance.mark('commit')
 window.batch=()=>{set(x=>x+1);set(x=>x+1)}
 window.split=()=>{flushSync(()=>set(x=>x+1));flushSync(()=>set(x=>x+1))}
 window.switchScope=()=>startTransition(()=>scope(x=>x+1))
 window.list=count=>flushSync(()=>resize(count))
 })
 return <C.Provider value={s}><Reader/><Static/><output>{n}</output>{Array.from({length:size},(_,i)=><div key={i}>{i}</div>)}</C.Provider>
}
createRoot(document.querySelector('main')).render(<App/>)
