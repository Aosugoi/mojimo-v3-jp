/* 10.0.jp — recorded Hanae narration, language-aware and no synthesized fallback. */
const hanaeRead1010={
  enabled:true,serial:0,scene:'',playing:false,lang:'',cache:new Map(),pending:new Map(),
  clips:new Map(),manifest:null,ready:null,started:false
};
try{const p=localStorage.getItem('mojimo1010.hanae');if(p!==null)hanaeRead1010.enabled=p==='true'}catch{}
const hanaeReadL1010=(en,ja,id)=>local84(l84(en,ja,id));
const hanaeReadManifest1010=()=>{
 if(hanaeRead1010.ready)return hanaeRead1010.ready;
 hanaeRead1010.ready=fetch('hanae-read-10-manifest.jp.json?v=1',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Narration manifest unavailable');return r.json()}).then(m=>{hanaeRead1010.manifest=m;return m}).catch(()=>({packs:{},keys:{}}));
 return hanaeRead1010.ready;
};
function hanaeReadKey1010(key,lang=language){return lang+'|'+key}
function hanaeReadPack1010(i){
 if(hanaeRead1010.cache.has(i))return Promise.resolve(hanaeRead1010.cache.get(i));
 if(hanaeRead1010.pending.has(i))return hanaeRead1010.pending.get(i);
 const p=fetch('hanae-read-10-'+i+'.jp.json?v=1',{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('Narration pack unavailable');return r.json()}).then(rows=>{if(!Array.isArray(rows))return [];for(const c of rows)if(c?.file?.startsWith('data:audio/mpeg;base64,')&&Array.isArray(c.keys))for(const k of c.keys)if(hanaeRead1010.manifest?.keys?.[k]?.pack===i)hanaeRead1010.clips.set(k,c);hanaeRead1010.cache.set(i,rows);return rows}).catch(()=>[]).finally(()=>hanaeRead1010.pending.delete(i));
 hanaeRead1010.pending.set(i,p);return p
}
async function hanaeReadResolve1010(key){
 const m=await hanaeReadManifest1010(),entry=m.keys?.[key];if(!entry)return null;
 if(!hanaeRead1010.clips.has(key))await hanaeReadPack1010(entry.pack);
 return hanaeRead1010.clips.get(key)||null
}
function hanaeReadCancel1010(){hanaeRead1010.serial++;hanaeRead1010.playing=false;voice910Stop()}
function hanaeReadSound1010(clip,serial){
 return new Promise(resolve=>{
  if(!clip?.file||serial!==hanaeRead1010.serial||!voice820||voice910Vol('Hanae Sensei')<=0||typeof Audio==='undefined'){resolve(false);return}
  voice910Stop();
  const a=new Audio(clip.file),token=voice910.token;
  voice910.audio=a;voice910.active={name:'Hanae Sensei',index:-1};a.preload='auto';a.volume=voice910Vol('Hanae Sensei');
  let finished=false;
  const finish=(ok)=>{if(finished)return;finished=true;if(token===voice910.token){voice910.cancel=null;voice910Stop()}resolve(ok)};
  voice910.cancel=()=>{if(!finished){finished=true;resolve(false)}};
  a.addEventListener('playing',()=>{if(token===voice910.token&&typeof alphaMusicDuck==='function')alphaMusicDuck(true)});
  a.addEventListener('ended',()=>finish(true),{once:true});a.addEventListener('error',()=>finish(false),{once:true});
  try{a.play()?.catch(()=>finish(false))}catch{finish(false)}
 })
}
const hanaeReadNorm1010=s=>String(s??'').normalize('NFKC').replace(/\s+/g,' ').trim();
function hanaeReadStoryKey1010(){
 if(!['secretTalk','eggChoice','eggHatch'].includes(view))return null;
 const s=getStory();if(!s)return null;
 if(view==='secretTalk'&&s.page>0)return [null,s.placement?.perfect?'comfortPerfect':'comfort','secret','invisible','rare'][s.page];
 if(view==='eggChoice')return 'rare';
 if(view==='eggHatch')return s.taps===0?'safe':s.taps===1?'warm':'crack';return null
}
function hanaeReadPageKey1010(p){
 if(p?.mid&&!p.mid.startsWith('kana:'))return p.mid;
 if(!p)return null;
 for(const [level,rows] of Object.entries(legacyTeaching861))for(let i=0;i<rows.length;i++)if(rows[i].example===p.example&&rows[i].explanation.en===p.explanation.en){
  for(const [mid,v] of Object.entries(teaching861))if(v.example===p.example&&v.explanation.en===p.explanation.en)return mid;
  return 'legacy-'+level+'-'+i
 }
 return null
}
function hanaeReadExample1010(p){
 if(!p?.example)return null;
 const s=p.example.replace(/（[^）]*）/g,'').replace(/—/g,'。');return voice910Match('Hanae Sensei',s)?.clip||null
}
function hanaeReadScene1010(){
 const l=language;
 if(view==='intro'&&phase===2)return {scene:'arrival',key:hanaeReadKey1010('arrival'),target:'.intro-text'};
 if(view==='examReady')return {scene:'purpose',key:hanaeReadKey1010('purpose'),target:'.exam-purpose849'};
 const k=hanaeReadStoryKey1010();
 if(k)return {scene:'story:'+k,key:hanaeReadKey1010('story:'+k),fallback:l==='ja'?voice910Match('Hanae Sensei',storyVoice1001())?.clip:null,target:'.story-dialogue843 .story-line'};
 if(view!=='schoolDay')return null;
 const d=schedule84(),a=d?.active;
 if(app.querySelector?.('.assembly-world851')&&!ui851.directory)return {scene:'assembly:'+d.day,key:hanaeReadKey1010('assembly'),target:'.assembly-roster851 > p'};
 if(a?.id!=='lesson'||a.phase!=='play')return null;
 const st=lessonState861(d,a);if(!st)return null;
 if(!st.ready){
  const p=pagesFor861(d,a)?.[st.page],mid=hanaeReadPageKey1010(p);
  return {scene:'teach:'+d.day+':'+st.page+':'+mid,key:mid?hanaeReadKey1010('teach:'+mid):null,example:hanaeReadExample1010(p),target:'.teach-speech861',page:p,mid}
 }
 const q=questions84(a.id,d)[a.q];if(!q)return null;
 const feedback=a.answered||a.selected>=0,skipped=a.skipped860?.includes(a.q),kind=skipped?'skipped':a.answered?'correct':'wrong';
 if(feedback)return {scene:'feedback:'+d.day+':'+a.q+':'+a.selected+':'+kind,key:hanaeReadKey1010('feedback:'+kind),after:!skipped&&q.mid?hanaeReadKey1010('teach:'+q.mid):null,target:'.practice-feedback861'};
 return {scene:'practice:'+d.day+':'+a.q+':'+q.mid,key:q.mid?hanaeReadKey1010((typeof alternate860!=='undefined'&&alternate860[q.mid]&&hanaeReadNorm1010(local84(alternate860[q.mid]))===hanaeReadNorm1010(local84(q.p))?'alternate:':'question:')+q.mid):null,prompt:local84(q.p),prefix:q.category==='reading'?hanaeReadExample1010(teaching861[q.mid]):null,prefixText:q.category==='reading'?teaching861[q.mid]?.example:null,target:'.class-question842'}
}
async function hanaeReadPlay1010(s,manual=false){
 if(!s||!voice820||voice910Vol('Hanae Sensei')<=0||(!manual&&!hanaeRead1010.enabled))return false;
 hanaeReadCancel1010();const serial=hanaeRead1010.serial;hanaeRead1010.playing=true;
 const scene=s.scene+'|'+language,cur=()=>serial===hanaeRead1010.serial&&scene===hanaeRead1010.scene;
 // Native Japanese examples are played first. Listening prompts are NEVER played here:
 // their existing explicit listening button remains the only way to hear the test sentence.
 const clip=s.key?await hanaeReadResolve1010(s.key):null;
 if(!cur())return false;
 let c=clip||s.fallback;
 // Review questions may use alternate wording; never read a different prompt.
 let readingPrefix=null;
 if(s.prompt&&c&&hanaeReadNorm1010(s.prompt)!==hanaeReadNorm1010(c.text)){
  const parts=String(s.prompt).split(/\s+—\s+/);
  if(parts.length===2&&s.prefix&&hanaeReadNorm1010(parts[0])===hanaeReadNorm1010(s.prefixText)&&hanaeReadNorm1010(parts[1])===hanaeReadNorm1010(c.text))readingPrefix=s.prefix;else c=null;
 }
 if(readingPrefix&&cur()){const ok=await hanaeReadSound1010(readingPrefix,serial);if(!ok||!cur())return false}
 // Japanese lesson recording already reads the Japanese phrase and example.
 if(s.example&&(language!=='ja'||!c)){await hanaeReadSound1010(s.example,serial);if(!cur()){hanaeRead1010.playing=false;return false}}
 if(c&&cur()){const ok=await hanaeReadSound1010(c,serial);if(!ok){if(cur())hanaeRead1010.playing=false;return false}}
 if(s.after&&cur()){const p=await hanaeReadResolve1010(s.after);if(p&&cur())await hanaeReadSound1010(p,serial)}
 if(cur())hanaeRead1010.playing=false;
 return !!(c||s.example)
}
/* A tap on explicit sample/listening controls cancels any pending narration. */
const hanaeOldListenTeaching1010=listenTeaching861,hanaeOldListenPractice1010=playListening860;
listenTeaching861=function(){hanaeReadCancel1010();return hanaeOldListenTeaching1010()};
playListening860=function(){hanaeReadCancel1010();return hanaeOldListenPractice1010()};
function hanaeReadToggle1010(v){hanaeRead1010.enabled=!!v;try{localStorage.setItem('mojimo1010.hanae',String(!!v))}catch{}hanaeReadCancel1010();hanaeRead1010.scene='';render()}
function hanaeReplay1010(){const s=hanaeReadScene1010();if(!s)return;hanaeRead1010.scene=s.scene+'|'+language;hanaeReadPlay1010(s,true)}
function hanaeReadButton1010(s){
 if(!s?.target)return;const el=app.querySelector?.(s.target);if(!el||el.querySelector?.('.hanae-read1010'))return;
 const m=hanaeRead1010.manifest,has=s.key&&m?.keys?.[s.key]||s.example||s.fallback||s.after&&m?.keys?.[s.after];
 if(!has)return;
 const b=document.createElement('button');b.className='paper-small841 hanae-read1010';b.type='button';b.textContent='♪';b.title=hanaeReadL1010('Hear Hanae','はなえ先生の こえ','');b.setAttribute('aria-label',b.title);b.onclick=e=>{e.stopPropagation();hanaeReplay1010()};el.append(b)
}
function hanaeReadWarm1010(l){
 hanaeReadManifest1010().then(m=>{for(const i of m.prefetch?.[l]||[])hanaeReadPack1010(i)})
}
const hanaeReadMenu1010=menuContent841;
menuContent841=function(d,a,p){const m=hanaeReadMenu1010(d,a,p);if(m?.kind==='settings')m.html+='<div class="prefs820"><label>'+esc(hanaeReadL1010('Hanae reads her dialogue automatically','はなえ先生の こえを じどうで きく',''))+'<input type="checkbox" '+(hanaeRead1010.enabled?'checked':'')+' onchange="hanaeReadToggle1010(this.checked)"></label></div>';return m};
const hanaeReadRender1010=render;
render=function(){
 const r=hanaeReadRender1010(),s=hanaeReadScene1010();
 if(language!==hanaeRead1010.lang){hanaeRead1010.lang=language;hanaeReadWarm1010(language)}
 if(!s){if(hanaeRead1010.scene)hanaeReadCancel1010();hanaeRead1010.scene='';return r}
 const key=s.scene+'|'+language;
 if(key!==hanaeRead1010.scene){hanaeReadCancel1010();hanaeRead1010.scene=key;if(hanaeRead1010.enabled&&voice910.unlocked)hanaeReadPlay1010(s)}
 hanaeReadButton1010(s);if(!hanaeRead1010.manifest)hanaeReadManifest1010().then(()=>{if(hanaeRead1010.scene===key)hanaeReadButton1010(s)});
 return r
};
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(document.hidden)hanaeReadCancel1010()});
history8111.unshift(['10.0.jp narration',CH8111('Hanae’s multilingual narration','はなえ先生の ボイス',''),[CH8111('Hanae reads recorded lesson explanations and dialogue in the selected language. Japanese example audio and listening assessments stay in Japanese. Unrecorded lines remain silent; narration can be turned off in Settings.','えらんだ げんごで せつめいを きく。日本語の れいと ききとりは 日本語。','')]]); 