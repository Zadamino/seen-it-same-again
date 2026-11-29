import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const getCatalog = createServerFn({ method: 'GET' }).handler(async () => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) throw new Error('Marketplace connection is unavailable.');
  const client = createClient<Database>(url, key, { auth: { persistSession: false }, global: { fetch: (input, init) => {
    const headers = new Headers(init?.headers);
    if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
    headers.set('apikey',key); return fetch(input,{...init,headers});
  } } });
  const [servers, categories, counts] = await Promise.all([
    client.from('servers').select('*, categories(name,slug), server_tools(*), reviews(id,rating,comment,created_at), security_reports(*)').eq('status','approved').order('created_at',{ascending:false}).limit(1000),
    client.from('categories').select('*').order('name'),
    client.rpc('marketplace_counts'),
  ]);
  if (servers.error) throw new Error(servers.error.message);
  if (categories.error) throw new Error(categories.error.message);
  if (counts.error) throw new Error(counts.error.message);
  const byId=new Map(counts.data.map(c=>[c.server_id,c]));
  return { servers: servers.data.map(s=>({...s,favorites_count:Number(byId.get(s.id)?.favorites_count??0),views_count:Number(byId.get(s.id)?.views_count??0)})), categories: categories.data };
});

export const getAccount = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context}) => {
  const c=context.supabase;
  const [profile,servers,favorites,reviews,views,roles]=await Promise.all([
    c.from('profiles').select('*').eq('id',context.userId).single(),
    c.from('servers').select('*, categories(name,slug), server_tools(*), reviews(id,rating,comment,created_at), security_reports(*)').eq('owner_id',context.userId),
    c.from('favorites').select('*').eq('user_id',context.userId),
    c.from('reviews').select('*').eq('user_id',context.userId),
    c.from('server_views').select('id',{count:'exact',head:true}),
    c.from('user_roles').select('role').eq('user_id',context.userId),
  ]);
  for(const r of [profile,servers,favorites,reviews,views,roles]) if(r.error) throw new Error(r.error.message);
  return {profile:profile.data,servers:(servers.data??[]).map(s=>({...s,favorites_count:0,views_count:0})),favorites:favorites.data??[],reviews:reviews.data??[],views:views.count??0,isAdmin:roles.data?.some(r=>r.role==='admin')??false};
});
export const getAdmin = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async ({context})=>{
  const {data:allowed,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
  if(error || !allowed) throw new Error('Administrator access required.');
  const [servers,reviews,profiles]=await Promise.all([context.supabase.from('servers').select('*').order('created_at',{ascending:false}),context.supabase.from('reviews').select('*'),context.supabase.from('profiles').select('*')]);
  for(const r of [servers,reviews,profiles]) if(r.error) throw new Error(r.error.message);
  return {servers:servers.data??[],reviews:reviews.data??[],profiles:profiles.data??[]};
});
