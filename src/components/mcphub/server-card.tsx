import { Link } from '@tanstack/react-router';
import { ArrowUpRight,Star,Bookmark,ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ServerIcon } from './server-icon';
import { rating,type ServerEntry } from '@/lib/catalog';
import { useSession } from './session';
import { supabase } from '@/integrations/supabase/client';
import { useQuery,useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
export function FavoriteButton({id}:{id:string}){
 const {user}=useSession();const qc=useQueryClient();
 const {data}=useQuery({queryKey:['favorite',user?.id,id],enabled:!!user,queryFn:async()=>{const r=await supabase.from('favorites').select('id').eq('server_id',id).eq('user_id',user?.id??'');if(r.error)throw r.error;return r.data[0]??null;}});
 async function toggle(){if(!user){toast('Sign in to save servers.');return;}const r=data?await supabase.from('favorites').delete().eq('id',data.id):await supabase.from('favorites').insert({user_id:user.id,server_id:id});if(r.error){toast.error(r.error.message);return;}toast.success(data?'Removed from favorites':'Saved to favorites');await qc.invalidateQueries({queryKey:['favorite']});await qc.invalidateQueries({queryKey:['account']});}
 return <Button variant="ghost" size="icon" aria-label={data?'Remove from favorites':'Save to favorites'} title={data?'Remove from favorites':'Save to favorites'} onClick={()=>void toggle()} className={data?'text-primary':''}><Bookmark className={data?'fill-primary':''}/></Button>;
}
export function ServerCard({server,list=false}:{server:ServerEntry;list?:boolean}){const r=rating(server);return <article className={`server-card ${list?'list-card':''}`}>
 <div className="flex items-start justify-between"><ServerIcon slug={server.slug}/><FavoriteButton id={server.id}/></div>
 <Link to="/servers/$slug" params={{slug:server.slug}} className="server-name">{server.name}{server.verified_at&&<ShieldCheck className="size-4 text-primary"/>}<ArrowUpRight className="card-arrow"/></Link>
 <p className="server-description">{server.description}</p>
 <div className="flex flex-wrap gap-2"><span className="tag">{server.categories?.name??'Uncategorized'}</span>{server.is_demo&&<span className="demo-tag">Demo</span>}</div>
 <div className="card-bottom"><span className="language"><i className={`lang-${server.language.toLowerCase()}`}/>{server.language}</span><span className="flex items-center gap-1.5"><Star className="size-3.5 text-rating"/>{r?r.toFixed(1):'Unrated'}<span className="text-muted-foreground">({server.reviews.length})</span></span><span className="flex items-center gap-1"><Bookmark className="size-3"/>{server.favorites_count}</span><Link to="/servers/$slug" params={{slug:server.slug}} aria-label={`View ${server.name} details`} title="View details"><ArrowUpRight className="size-4"/></Link></div>
 </article>;
}
