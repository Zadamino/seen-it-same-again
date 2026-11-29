import {RouteError,RouteMissing} from '@/components/mcphub/route-states';
import {createFileRoute,Link} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {Code,Database,Brain,Zap,Globe,Folder,MessageSquare,Search,Activity,Shield,ArrowUpRight} from 'lucide-react';
import {Shell} from '@/components/mcphub/shell';
import {catalogOptions,pageHead} from '@/lib/catalog';
export const Route=createFileRoute('/categories')({head:()=>pageHead('Categories','Explore MCP servers across ten developer workflow categories.'),loader:({context})=>context.queryClient.ensureQueryData(catalogOptions),errorComponent:RouteError,notFoundComponent:RouteMissing,component:Categories});
function Categories(){const {data}=useSuspenseQuery(catalogOptions);const icons=[Code,Database,Brain,Zap,Globe,Folder,MessageSquare,Search,Activity,Shield];return <Shell><section className="content-section page-title"><div className="section-eyebrow">EXPLORE THE ECOSYSTEM</div><h1>Every workflow. Connected.</h1><p>Find tools for what you want to build.</p><div className="category-grid mt-10">{data.categories.map((c,i)=>{const Icon=icons[i]??Code;return <Link key={c.id} to="/marketplace" search={{q:'',category:c.slug,language:'',deployment:'',verified:false,sort:'popular',view:'grid',page:1}} className="category-tile"><Icon/><div><h3>{c.name}</h3><p>{c.description}</p><span>{data.servers.filter(s=>s.category_id===c.id).length} servers</span></div><ArrowUpRight className="category-arrow"/></Link>;})}</div></section></Shell>;}
