require('./register-ts.cjs');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {parse,compileScript}=require('@vue/compiler-sfc');
const ts=require('typescript');
const {createRenderer,createSSRApp,h,nextTick,ref,watchEffect}=require('vue');
const {createPinia}=require('pinia');
const {renderToString}=require('@vue/server-renderer');
const en=require('../src/shared/locales/en.json'),ru=require('../src/shared/locales/ru.json');
const {message}=require('../src/shared/messages.ts');
const {detectLanguage}=require('../src/shared/language.ts');
const values=new Map();
global.localStorage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
global.document={documentElement:{lang:'en'}};
global.window={bridge:{getSystemLanguage:async()=>'ru-RU',onLiveState:()=>()=>{}}};
const {i18n,initializeLanguage,localizeMessage,localizeError}=require('../src/renderer/src/i18n/index.ts');

test('language detection handles regional tags and unsupported locales',()=>{
 assert.equal(detectLanguage('ru-RU'),'ru');assert.equal(detectLanguage('en_GB'),'en');
 assert.equal(detectLanguage('de-DE'),'en');assert.equal(detectLanguage(''),'en');
});
test('startup follows the system language even when an old preference differs',async()=>{
 const getSystemLanguage=window.bridge.getSystemLanguage;
 try {
  values.set('sonarelay.language','en');
  await initializeLanguage();
  assert.equal(i18n.global.locale.value,'ru');
  assert.equal(document.documentElement.lang,'ru');
  values.set('sonarelay.language','ru');
  window.bridge.getSystemLanguage=async()=>'de-DE';
  await initializeLanguage();
  assert.equal(i18n.global.locale.value,'en');
  assert.equal(document.documentElement.lang,'en');
 } finally {
  window.bridge.getSystemLanguage=getSystemLanguage;
  values.delete('sonarelay.language');
 }
});
test('locale catalogs have matching parameters and every message compiles in both languages',()=>{
 assert.deepEqual(Object.keys(en).sort(),Object.keys(ru).sort());
 for(const locale of ['en','ru']){
  i18n.global.locale.value=locale;
  for(const [key,value]of Object.entries(locale==='en'?en:ru)){
   assert.ok(value.trim(),key);assert.ok(!/\?{3}/.test(value),key);
   const placeholders=value.match(/\{\w+\}/g)??[];
   assert.deepEqual([...placeholders].sort(),[...(en[key].match(/\{\w+\}/g)??[])].sort(),key);
   const params=Object.fromEntries(placeholders.map(p=>[p.slice(1,-1),'123']));
   assert.notEqual(i18n.global.t(key,params),key,key);
  }
 }
});
test('active backend errors and status messages react to locale changes, including nested IPC errors',async()=>{
 i18n.global.locale.value='ru'; let rendered=''; const stop=watchEffect(()=>{rendered=localizeMessage('monitor.noPcm');});
 assert.equal(rendered,ru['monitor.noPcm']); i18n.global.locale.value='en'; await nextTick(); assert.equal(rendered,en['monitor.noPcm']); stop();
 assert.equal(localizeError(new Error("Error invoking remote method 'live:stop': Error: "+message('runtime092'))),en.runtime092);
 assert.equal(localizeMessage('PLAYING'),'Playing');assert.equal(localizeError('connect ECONNREFUSED 192.168.1.20'),en['errors.network']);
 assert.equal(localizeError('NotAllowedError: Permission denied'),en['errors.permission']);
 assert.equal(localizeError('unrecognized library error'),en['errors.unknown']);
});
// Compile the real components, including their templates, for a renderer smoke test.
require.extensions['.vue']=(module,filename)=>{
 const {descriptor}=parse(fs.readFileSync(filename,'utf8'),{filename});
 const script=compileScript(descriptor,{id:'i18n-test',inlineTemplate:true});
 module._compile(ts.transpileModule(script.content,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,filename);
};
test('real interface renders both languages and preserves protocol names',async()=>{
 const MainView=require('../src/renderer/src/views/MainView.vue').default;
 for(const locale of ['en','ru']){
  i18n.global.locale.value=locale;
  const app=createSSRApp(MainView).use(createPinia()).use(i18n);
  const html=await renderToString(app);
  assert.ok(!html.includes('id="audio-output"'));
  assert.ok(!html.includes('for="audio-output"'));
  const DeviceList=require('../src/renderer/src/components/DeviceList.vue').default;
  const {useDevices}=require('../src/renderer/src/stores/devices.ts');
  const pinia=createPinia();
  const store=useDevices(pinia);
  const renderList=()=>renderToString(createSSRApp(DeviceList).use(pinia).use(i18n));
  store.state.scanning=true;
  assert.ok(!(await renderList()).includes('id="audio-output"'));
  store.state.scanning=false;
  store.state.lastScan=1;
  const completed=await renderList();
  assert.ok(completed.includes('id="audio-output"'));
  assert.ok(completed.includes(locale==='en'?'This computer (Windows)':'Этот компьютер (Windows)'));
  store.state.scanning=true;
  assert.ok((await renderList()).includes('id="audio-output"'));
  assert.doesNotMatch(html, /<select class="service"|value="music\.yandex\.ru"/);
  assert.doesNotMatch(html,/class="app-settings"|id="language"/);
  for(const name of ['SonaRelay','DLNA','BluOS','Google Cast','AirPlay 2','Squeezelite'])assert.ok(html.includes(name),name);
  assert.ok(!html.includes('devices.local'));assert.ok(!html.includes('playback.onLocal'));
 }
});
test('a previously saved streaming service is ignored on startup',async()=>{
 const MainView=require('../src/renderer/src/views/MainView.vue').default;
 const getItem=localStorage.getItem;
 const reads=[];
 localStorage.getItem=key=>{ reads.push(key); return key==='selectedService'?'music.yandex.ru':getItem(key); };
 try {
  await renderToString(createSSRApp(MainView).use(createPinia()).use(i18n));
  assert.ok(!reads.includes('selectedService'));
 } finally { localStorage.getItem=getItem; }
});
test('relay shows receiver controls only when volume is available',async()=>{
 const DeviceControls=require('../src/renderer/src/components/DeviceControls.vue').default;
 const {useDevices}=require('../src/renderer/src/stores/devices.ts');
 const originalLive=window.bridge.onLiveState,originalVolume=window.bridge.receiverVolume,originalWindows=window.bridge.windowsVolume;
 try{
  i18n.global.locale.value='en';
  for(const output of ['receiver','unavailable','unsupported','local']){
   const pinia=createPinia(),devices=useDevices(pinia);
   devices.selectedId=output==='local'?require('../src/renderer/src/services/output.ts').LOCAL_OUTPUT_ID:'speaker';
   devices.state.devices=[{id:'speaker',name:'Test speaker',services:[],capabilities:output==='receiver'||output==='unavailable'?['SetVolume']:[]}];
   window.bridge.onLiveState=callback=>{callback({deviceId:'speaker',sessionId:'relay-test',active:true,playbackReady:true,volume:42});return ()=>{};};
   window.bridge.receiverVolume=async(deviceId,value)=>{
    if(output==='unavailable')throw new Error('volume.unavailable');
    return {deviceId,volume:value??42};
   };
   window.bridge.windowsVolume=async value=>({volume:value??55,muted:true});
   const renderControls=()=>renderToString(createSSRApp(DeviceControls).use(pinia).use(i18n));
   const html=await renderControls();
   assert.equal(html.includes('type="range"'),output==='local',output);
   if(output==='receiver')assert.ok(html.includes(en['volume.loading']),html);
   if(output==='local')assert.ok(html.includes(en['volume.windowsScope']),html);

   await new Promise(resolve=>setImmediate(resolve));
   const settled=await renderControls();
   assert.equal(settled.includes('type="range"'),output==='receiver'||output==='local',output);
   assert.equal(settled.includes(en['volume.unknown']),output==='unavailable'||output==='unsupported',output);
   if(output==='receiver')assert.equal(require('../src/renderer/src/stores/receiver-volume.ts').useReceiverVolume(pinia).value,10);
   if(output==='local'){const volume=require('../src/renderer/src/stores/receiver-volume.ts').useReceiverVolume(pinia);assert.equal(volume.value,10);assert.equal(volume.muted,true);}
  }
 }finally{window.bridge.onLiveState=originalLive;window.bridge.receiverVolume=originalVolume;window.bridge.windowsVolume=originalWindows;}
});

test('a brief pause in the same browser keeps the relay connected',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 const DeviceControls=require('../src/renderer/src/components/DeviceControls.vue').default;
 const {useDevices}=require('../src/renderer/src/stores/devices.ts');
 const playing=ref(true);
 const pinia=createPinia(), devices=useDevices(pinia);
 devices.selectedId='speaker';
 devices.state.devices=[{id:'speaker',name:'Test speaker',services:[]}];
 const bridge=window.bridge, original={...bridge};
 const stopped=[];
 let emitLive;
 let starts=0;
 Object.assign(bridge,{
  onLiveState:callback=>{emitLive=callback;return ()=>{};},
  liveBegin:async()=>({sessionId:String(++starts)}),
  liveConnect:async sessionId=>emitLive({deviceId:'speaker',sessionId,active:true,playbackReady:true}),
  liveStop:async sessionId=>stopped.push(sessionId),
 });
 const noop=()=>{};
 const node=()=>({});
 const renderer=createRenderer({
  createElement:node,createText:node,createComment:node,insert:noop,remove:noop,
  setText:noop,setElementText:noop,parentNode:node,nextSibling:()=>null,patchProp:noop,
 });
 const app=renderer.createApp({render:()=>h(DeviceControls,{sourceId:'Chrome',playing:playing.value})}).use(pinia).use(i18n);
 const settle=()=>new Promise(resolve=>setImmediate(resolve));
 app.mount({});
 try {
  await settle();
  assert.equal(starts,1);
  playing.value=false;
  await nextTick();
  t.mock.timers.tick(2100);
  await settle();
  assert.deepEqual(stopped,[]);
  playing.value=true;
  await settle();
  assert.equal(starts,1);
  t.mock.timers.tick(4000);
  await settle();
  assert.deepEqual(stopped,[]);
  playing.value=false;
  await nextTick();
  t.mock.timers.tick(4000);
  await settle();
  assert.deepEqual(stopped,['1']);
 } finally {
  app.unmount();
  await settle();
  for(const key of Object.keys(bridge))if(!(key in original))delete bridge[key];
  Object.assign(bridge,original);
 }
});

test('Vue templates and scripts contain no hardcoded user-facing copy',()=>{
 const dirs=['components','views'];
 for(const dir of dirs)for(const name of fs.readdirSync(path.join(__dirname,'../src/renderer/src',dir))){
  if(!name.endsWith('.vue'))continue;
  const source=fs.readFileSync(path.join(__dirname,'../src/renderer/src',dir,name),'utf8');
  assert.ok(!/[А-Яа-яЁё]/.test(source),name);
  const {descriptor}=parse(source);
  function visit(node){if(node.type===2)assert.ok(!/[a-zA-ZА-Яа-я]/.test(node.content),name+': '+node.content);for(const child of node.children??[])visit(child);}
  visit(descriptor.template.ast);
 }
});
