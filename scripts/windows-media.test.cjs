require('./register-ts.cjs');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const {EventEmitter}=require('node:events');
const {PassThrough}=require('node:stream');
const Module=require('node:module');

test('native session selection resolves Yandex, skips exited apps and compares current source IDs', {skip:process.platform!=='win32'},()=>{
 const output=execFileSync(path.join(process.env.SystemRoot,'System32/WindowsPowerShell/v1.0/powershell.exe'),
  ['-NoLogo','-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',path.join(__dirname,'media-session.fixture.ps1')],{encoding:'utf8',windowsHide:true});
 const result=JSON.parse(output);
 assert.equal(result.yandexExecutable,'Яндекс Музыка.exe');
 assert.equal(result.unicodeExecutable,result.yandexExecutable);
 assert.equal(result.invalidExecutable,null);assert.equal(result.unknownExecutable,null);
 assert.equal(result.currentWins,'Chrome');assert.equal(result.deadSourceSkipped,'Chrome');
 assert.equal(result.noLiveSource,null);assert.equal(result.playingWins,'ru.yandex.desktop.music');
});

function fixture(){
 const children=[],handlers=new Map(),updates=[];
 const ui={isDestroyed:()=>false,send:(_channel,value)=>updates.push(value)};
 const original=Module._load;
 Module._load=function(name,...args){
  if(name==='electron')return {app:{isPackaged:false,getAppPath:()=>path.join(__dirname,'..'),getPath:()=>'.verification'},ipcMain:{handle:(key,fn)=>handlers.set(key,fn),removeHandler:key=>handlers.delete(key)}};
  if(name==='node:child_process')return {spawn:()=>{
   const child=new EventEmitter();child.stdout=new PassThrough();child.stderr=new PassThrough();child.stdin=new PassThrough();child.exitCode=null;child.signalCode=null;
   child.stdin.on('finish',()=>{child.exitCode=0;child.emit('close',0,null);});
   children.push(child);return child;
  },execFile(){throw Error('Unexpected process lookup');}};
  return original.call(this,name,...args);
 };
 const filename=require.resolve('../src/main/runtime/windows-media.ts');delete require.cache[filename];
 let media;
 try{media=require(filename).registerWindowsMedia(ui);}finally{Module._load=original;delete require.cache[filename];}
 return {media,children,updates,handlers,ui};
}
const frame=sourceId=>JSON.stringify({sourceId,title:'Track',artist:'Artist',album:'Album',playing:true,artwork:null})+'\n';

test('empty and replacement snapshots clear the old track and artwork immediately',async()=>{
 const f=fixture();try{
  f.children[0].stdout.write(frame('ru.yandex.desktop.music'));
  assert.equal(f.updates.at(-1).playback.sourceId,'ru.yandex.desktop.music');
  f.children[0].stdout.write('null\n');
  assert.equal(f.updates.at(-1).playback,undefined);assert.equal(f.updates.at(-1).artwork,null);
  f.children[0].stdout.write(frame('Chrome'));
  assert.equal(f.updates.at(-1).playback.sourceId,'Chrome');
 }finally{await f.media.dispose();}
});

test('stalled monitor clears metadata, ignores late frames and restarts without keeping old capture source',async t=>{
 t.mock.timers.enable({apis:['setInterval','setTimeout','Date']});
 const f=fixture();try{
  const old=f.children[0];old.stdout.write(frame('ru.yandex.desktop.music'));
  t.mock.timers.tick(10000);
  assert.equal(f.updates.at(-1).playback,undefined);assert.equal(f.updates.at(-1).error,'monitor.unavailable');
  old.stdout.write(frame('ru.yandex.desktop.music'));
  assert.equal(f.updates.at(-1).playback,undefined);
  await assert.rejects(f.media.capture(),/noSource/);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(f.children.length,2);
  f.children[1].stdout.write(frame('Chrome'));
  assert.equal(f.updates.at(-1).playback.sourceId,'Chrome');
 }finally{await f.media.dispose();t.mock.timers.reset();}
});

test('regular snapshots keep the monitor alive and disposal cancels all restarts',async t=>{
 t.mock.timers.enable({apis:['setInterval','setTimeout','Date']});
 const f=fixture();
 try{
  for(let i=0;i<20;i++){
   f.children[0].stdout.write(frame('Chrome'));
   t.mock.timers.tick(1000);
  }
  assert.equal(f.children.length,1);assert.equal(f.updates.at(-1).playback.sourceId,'Chrome');
  await f.media.dispose();
  t.mock.timers.tick(30000);await new Promise(resolve=>setImmediate(resolve));
  assert.equal(f.children.length,1);assert.equal(f.handlers.size,0);
 }finally{await f.media.dispose();t.mock.timers.reset();}
});
