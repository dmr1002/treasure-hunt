// Shared test harness: serves a folder over http://127.0.0.1, launches headless Chrome
// and maps the CDN libraries to local copies (the test box has no internet).
// Run with NODE_PATH pointing at a node_modules that has puppeteer-core, html2canvas, jspdf.
const http = require('http'), fs = require('fs'), path = require('path');
const puppeteer = require('puppeteer-core');

const MIME = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
 '.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml'};

function serve(root){
 return new Promise(ok=>{
  const srv = http.createServer((req,res)=>{
   let p = decodeURIComponent(new URL(req.url,'http://x').pathname);
   if(p.endsWith('/')) p += 'index.html';
   const f = path.join(root, p);
   if(!f.startsWith(root) || !fs.existsSync(f)){res.writeHead(404);res.end('nf');return}
   res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});
   fs.createReadStream(f).pipe(res);
  });
  srv.listen(0,'127.0.0.1',()=>ok({srv,url:`http://127.0.0.1:${srv.address().port}/`}));
 });
}

const LOCAL = {
 'html2canvas.min.js': require.resolve('html2canvas/dist/html2canvas.min.js'),
 'jspdf.umd.min.js': require.resolve('jspdf/dist/jspdf.umd.min.js'),
};

async function launch(){
 return puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
}

// new page with CDN interception, error collection
async function openPage(browser,url,{clear=true}={}){
 const pg = await browser.newPage();
 const errors = [];
 pg.on('pageerror',e=>errors.push('pageerror: '+e.message));
 pg.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_FAILED|net::/.test(m.text()))errors.push('console: '+m.text())});
 await pg.setRequestInterception(true);
 pg.on('request',req=>{
  const u = req.url();
  if(u.startsWith('https://cdnjs.cloudflare.com/')){
   const f = LOCAL[u.split('/').pop()];
   if(f) return req.respond({status:200,contentType:'text/javascript',body:fs.readFileSync(f)});
   return req.abort();
  }
  if(u.startsWith('http://127.0.0.1')||u.startsWith('data:')||u.startsWith('blob:')) return req.continue();
  return req.abort(); // fonts, nakdan, anything external
 });
 await pg.setViewport({width:1300,height:1000});
 await pg.goto(url,{waitUntil:'load'});
 if(clear){await pg.evaluate(()=>localStorage.clear());await pg.reload({waitUntil:'load'})}
 await new Promise(r=>setTimeout(r,800));
 return {pg,errors};
}

module.exports = {serve,launch,openPage};
