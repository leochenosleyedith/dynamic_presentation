const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json' };
http.createServer((req,res) => {
  const file = req.url === '/' ? 'index.html' : req.url.split('?')[0].replace(/^\//,'');
  const target = path.resolve(root, file);
  if (!target.startsWith(root) || !fs.existsSync(target)) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, {'Content-Type': types[path.extname(target)] || 'application/octet-stream'});
  fs.createReadStream(target).pipe(res);
}).listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('MotionCue ready'));
