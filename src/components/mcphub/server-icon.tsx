import { siGithub,siPostgresql,siBrave } from 'simple-icons';
import { Folder,Globe,Brain,Drama,Code,Hash } from 'lucide-react';
export function ServerIcon({slug,large=false}:{slug:string;large?:boolean}){
 const icon=({github:siGithub,postgresql:siPostgresql,'brave-search':siBrave} as Record<string,typeof siGithub|undefined>)[slug];
 const Glyph=slug==='slack'?Hash:slug==='filesystem'?Folder:slug==='memory'?Brain:slug==='playwright'?Drama:slug==='fetch'?Globe:Code;
 return <span className={`server-icon icon-${slug} ${large?'large':''}`}>{icon?<svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path}/></svg>:<Glyph/>}</span>;
}
