import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {handleContact} from './contact.js';
const root=process.cwd();
const port=Number(process.env.PORT)||4173;
http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost');if(url.pathname==='/api/contact'){await handleContact(req,res);return;}const name=decodeURIComponent(url.pathname)==='/'?'index.html':decodeURIComponent(url.pathname).slice(1);const file=path.resolve(root,name);if(!file.startsWith(root+path.sep)||name.startsWith('.')){res.writeHead(403).end();return;}const data=await readFile(file);res.writeHead(200,{'Content-Type':({'html':'text/html; charset=utf-8','css':'text/css','js':'text/javascript','svg':'image/svg+xml','png':'image/png','gif':'image/gif','jpg':'image/jpeg','mp4':'video/mp4'})[path.extname(file).slice(1)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(data);}catch{res.writeHead(404).end('Not found');}}).listen(port,'127.0.0.1',()=>console.log(`Portfolio: http://localhost:${port}`));
