import crypto from 'node:crypto';
export function validateInitData(initData, botToken){
 if(!initData || !botToken) return null;
 const p=new URLSearchParams(initData); const hash=p.get('hash'); if(!hash)return null; p.delete('hash');
 const data=[...p.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>`${k}=${v}`).join('\n');
 const secret=crypto.createHmac('sha256','WebAppData').update(botToken).digest();
 const check=crypto.createHmac('sha256',secret).update(data).digest('hex');
 if(!crypto.timingSafeEqual(Buffer.from(check),Buffer.from(hash)))return null;
 const authDate=Number(p.get('auth_date')||0); if(Date.now()/1000-authDate>86400)return null;
 try{return JSON.parse(p.get('user')||'{}')}catch{return null}
}
export function auth(req,res,next){
 const user=validateInitData(req.headers['x-telegram-init-data'],process.env.BOT_TOKEN);
 if(!user?.id)return res.status(401).json({error:'Telegram authentication required'});
 req.player={id:String(user.id),username:user.username||'PLAYER'}; next();
}
