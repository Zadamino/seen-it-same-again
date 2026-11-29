import {Link,useRouter,type ErrorComponentProps} from '@tanstack/react-router';
import {Button} from '@/components/ui/button';
import {Shell} from './shell';
export function RouteError({error,reset}:ErrorComponentProps){const router=useRouter();return <Shell><div className="content-section"><div className="empty-state"><h2>This page didn’t load.</h2><p>{error instanceof Error?error.message:'Please try again.'}</p><Button onClick={()=>{void router.invalidate();reset();}}>Try again</Button></div></div></Shell>;}
export function RouteMissing(){return <Shell><div className="content-section"><div className="empty-state"><h2>Server not found</h2><p>This listing doesn’t exist or isn’t public.</p><Button asChild><Link to="/marketplace" search={{q:'',category:'',language:'',deployment:'',verified:false,sort:'popular',view:'grid',page:1}}>Browse marketplace</Link></Button></div></div></Shell>;}
