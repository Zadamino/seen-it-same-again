import { queryOptions } from '@tanstack/react-query';
import { getCatalog, getAccount, getAdmin } from './catalog.functions';
export const catalogOptions=queryOptions({queryKey:['catalog'],queryFn:()=>getCatalog(),staleTime:60_000});
export const accountOptions=queryOptions({queryKey:['account'],queryFn:()=>getAccount()});
export const adminOptions=queryOptions({queryKey:['admin'],queryFn:()=>getAdmin()});
export type ServerEntry=Awaited<ReturnType<typeof getCatalog>>['servers'][number];
export function rating(server:ServerEntry){ const rs=server.reviews;return rs.length?rs.reduce((n,r)=>n+r.rating,0)/rs.length:0; }
export function filterServers(servers:ServerEntry[],q:string,category:string,language:string,deployment:string,verified:boolean,sort:string){
  return servers.filter(s=>(`${s.name} ${s.description}`.toLowerCase().includes(q.toLowerCase()))&&(!category||s.categories?.slug===category)&&(!language||s.language===language)&&(!deployment||s.deployment_type===deployment)&&(!verified||s.verified_at!==null)).sort((a,b)=>sort==='rating'?rating(b)-rating(a):sort==='newest'?new Date(b.created_at).getTime()-new Date(a.created_at).getTime():b.favorites_count-a.favorites_count||b.reviews.length-a.reviews.length);
}
export function pageHead(title:string,description:string){return {meta:[{title:`${title} · MCPHub`},{name:'description',content:description},{property:'og:title',content:`${title} · MCPHub`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
