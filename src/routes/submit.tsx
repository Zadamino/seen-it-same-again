import {RouteError,RouteMissing} from '@/components/mcphub/route-states';
import {createFileRoute} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {Shell} from '@/components/mcphub/shell';
import {SubmissionForm} from '@/components/mcphub/submission-form';
import {catalogOptions,pageHead} from '@/lib/catalog';
export const Route=createFileRoute('/submit')({head:()=>pageHead('Submit a server','Publish your MCP server for community discovery and administrator review.'),loader:({context})=>context.queryClient.ensureQueryData(catalogOptions),errorComponent:RouteError,notFoundComponent:RouteMissing,component:Submit});
function Submit(){const {data}=useSuspenseQuery(catalogOptions);return <Shell><section className="content-section form-page"><div className="page-title"><div className="section-eyebrow">BUILD IN THE OPEN</div><h1>Submit your server.</h1><p>Connect your work to the MCP community.</p></div><SubmissionForm categories={data.categories}/></section></Shell>;}
