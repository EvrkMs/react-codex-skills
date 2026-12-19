import {endpoint} from './private'
import type {paths} from '../contract'
type Row=paths['/data/{tenant}']['get']['responses'][200]['content']['application/json']
export function parse(x:unknown):Row{
 if(!x || typeof x!=='object'|| !('label' in x)||typeof x.label!=='string')throw Error('schema')
 return {label:x.label}
}
export async function read(tenant:string,signal:AbortSignal){
 const r=await fetch(endpoint+encodeURIComponent(tenant),{signal})
 if(!r.ok)throw Error(String(r.status))
 return parse(await r.json())
}
