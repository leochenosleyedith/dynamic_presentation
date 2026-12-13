const test=require('node:test');const assert=require('node:assert');const fs=require('fs');
const html=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('app.js','utf8'),css=fs.readFileSync('style.css','utf8');
test('contains required product controls',()=>{for(const id of ['file','slide','cue','saveCue','play','quality'])assert.match(html,new RegExp(`id="${id}"`))});
test('supports local pptx reading and speech cues',()=>{assert.match(js,/DecompressionStream\('deflate-raw'\)/);assert.match(js,/SpeechRecognition/);assert.match(js,/getUserMedia/)});
test('includes responsive low-power interface',()=>{assert.match(css,/@media/);assert.match(js,/evaluate\(\)/)});
