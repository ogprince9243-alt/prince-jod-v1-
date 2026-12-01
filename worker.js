const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers:{'content-type':'application/json; charset=utf-8','access-control-allow-origin':'*'}});
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (request.method === 'OPTIONS') return new Response(null,{headers:{'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'content-type,authorization'}});
  if (url.pathname.startsWith('/api/')) {
   if (!env.DB) return json({error:'D1 binding DB is missing'},500);
   if (url.pathname === '/api/health') return json({ok:true, service:'PRINCE GULLY CRICKET'});
   if (url.pathname === '/api/teams') { const {results=[]}=await env.DB.prepare('SELECT id,name,logo_url,purse,spent,approved FROM teams ORDER BY id').all(); return json(results); }
   if (url.pathname === '/api/players') { const {results=[]}=await env.DB.prepare('SELECT * FROM players ORDER BY id DESC').all(); return json(results); }
   if (url.pathname === '/api/state') { const state=await env.DB.prepare('SELECT * FROM auction_state WHERE id=1').first(); return json(state||{}); }
   if (url.pathname === '/api/register-owner' && request.method==='POST') {
    const b=await request.json(); if(!b.email||!b.password||!b.team_id) return json({error:'email, password and team_id required'},400);
    const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(b.password)); const password_hash=[...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('');
    try { await env.DB.prepare("INSERT INTO users(team_id,email,password_hash,role,approved) VALUES(?,?,?,'owner',0)").bind(b.team_id,b.email,password_hash).run(); return json({ok:true,message:'Registration submitted; admin approval required'}); } catch(e){ return json({error:'Could not register account'},400); }
   }
   if (url.pathname === '/api/admin/add-player' && request.method==='POST') {
    const b=await request.json(); if(!b.name||!['Batsman','Bowler','All-rounder'].includes(b.role)) return json({error:'Valid name and role required'},400);
    const r=await env.DB.prepare('INSERT INTO players(name,role,base_price) VALUES(?,?,?)').bind(b.name,b.role,Number(b.base_price)||500).run(); return json({ok:true,id:r.meta.last_row_id});
   }
   return json({error:'API route not found'},404);
  }
  return env.ASSETS.fetch(request);
 }
};
