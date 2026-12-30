const http=require('http'),fs=require('fs'),path=require('path');
const PUB=path.join(__dirname,'public'),cache=new Map();
const dec=s=>s.replace(/<!\[CDATA\[|\]\]>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,'&');
const tag=(x,t)=>dec((x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`))||[])[1]||'');
async function noticias(time){
  const c=cache.get(time);
  if(c&&Date.now()-c.t<600000)return c.l;
  const q=encodeURIComponent((time?`"${time}" `:'futebol brasileiro ')+'contratação reforço mercado da bola when:7d');
  const r=await fetch(`https://news.google.com/rss/search?q=${q}&hl=pt-BR&gl=BR&ceid=BR:pt-419`,{signal:AbortSignal.timeout(8000)});
  if(!r.ok)throw new Error('RSS '+r.status);
  const l=((await r.text()).match(/<item>[\s\S]*?<\/item>/g)||[]).slice(0,15).map(i=>({texto:tag(i,'title'),url:tag(i,'link'),fonte:tag(i,'source'),para:time,status:'noticia'}));
  if(cache.size>200)cache.clear();
  cache.set(time,{t:Date.now(),l});
  return l;
}
http.createServer(async(req,res)=>{
  const u=new URL(req.url,'http://x');
  const send=(code,type,body)=>{res.writeHead(code,{'Content-Type':type+'; charset=utf-8'});res.end(body)};
  if(u.pathname=='/config.js')return send(200,'text/javascript',`window.CFG=${JSON.stringify({url:process.env.SUPABASE_URL||'',key:process.env.SUPABASE_ANON_KEY||''})};`);
  if(u.pathname=='/api/noticias'){
    try{return send(200,'application/json',JSON.stringify(await noticias((u.searchParams.get('time')||'').slice(0,40))))}
    catch(e){console.error(e.message);return send(502,'application/json','[]')}
  }
  if(u.pathname=='/'||u.pathname=='/index.html')return send(200,'text/html',fs.readFileSync(path.join(PUB,'index.html')));
  send(404,'text/plain','Não encontrado');
}).listen(process.env.PORT||3000,()=>console.log('Jogo no ar'));
