import {replyRewardFrame} from './reply-discoveries.mjs';
import {mountAnsiTerminal,ansiGeometry} from './ansi-terminal.mjs';
import {ansiFontFamily} from './ansi-ui.mjs';
import {compileSubtitleCues,subtitleFrame,createSubtitleTrack,createRollingSubtitleTrack} from './subtitle-cues.mjs';
/* The response IS the retained boot terminal. Its single bitmap, parser,
 * palette and glyph grid survive handoff. DOM contributes accessible actions
 * and real editable fields only; it never draws a second reply interface. */
const C=ansiGeometry.columns,R=ansiGeometry.rows,W=C*ansiGeometry.cellWidth,H=R*ansiGeometry.cellHeight;
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const idOK=id=>typeof id==='string'&&id.length>0&&id.length<=128&&!/[\x00-\x1f\x7f]/.test(id);
export function nativeTerminalGrid(rect){
 const aspect=Math.max(.8,Math.min(3.2,(Number(rect.width)||1280)/Math.max(1,Number(rect.height)||800)));
 return aspect<1.6?{columns:80,rows:Math.min(50,Math.ceil(40/aspect))}:{columns:Math.min(160,Math.floor(aspect*50)),rows:25};
}
export function nativeTerminalFit(rect,grid={columns:C,rows:R},{pixelRatio=0}={}){
 const width=Math.max(0,Number(rect.width)||0),height=Math.max(0,Number(rect.height)||0);
 const w=grid.columns*16,h=grid.rows*32,limit=Math.min(width/w,height/h);
 const step=pixelRatio>0?Math.floor(limit*2*pixelRatio+1e-9):0;
 const scale=step?step/(2*pixelRatio):limit;
 const align=value=>step?Math.round(value*pixelRatio)/pixelRatio:value;
 const left=align((Number(rect.left)||0)+(width-w*scale)/2),top=align((Number(rect.top)||0)+(height-h*scale)/2);
 return {left,top,width:w*scale,height:h*scale,right:left+w*scale,bottom:top+h*scale,scale,columns:grid.columns,rows:grid.rows,cellWidth:16*scale,cellHeight:32*scale};
}
export function nativeTerminalCell(fit,x,y){if(!fit.scale||!Number.isFinite(x)||!Number.isFinite(y)||x<fit.left||y<fit.top||x>=fit.right||y>=fit.bottom)return null;return {row:Math.floor((y-fit.top)/fit.cellHeight)+1,column:Math.floor((x-fit.left)/fit.cellWidth)+1};}
function cellsRect(value,kind,{columns:C,rows:R}){
 if(!value||!idOK(value.id)||!integer(value.row,1,R)||!integer(value.column,1,C)||!integer(value.width,1,C)||!integer(value.height??1,1,R)||value.row+(value.height??1)>R+1||value.column+value.width>C+1)throw Error('Bounded 1-based ANSI '+kind+' required');
 return {...value,height:value.height??1};
}
export function normalizeNativeProgram(program){
 if(!program||typeof program.text!=='string'||program.text.length>128000)throw Error('Bounded ANSI program text required');
 if(!Array.isArray(program.hotspots??[])||(program.hotspots??[]).length>96||!Array.isArray(program.fields??[])||(program.fields??[]).length>16)throw Error('Bounded ANSI program controls required');
 const grid=program.grid||{columns:C,rows:R};if(!integer(grid.columns,40,160)||!integer(grid.rows,8,50))throw Error('Bounded ANSI grid required'); // a page in a panel is only as big as its content (8 rows, 40 columns at least)
 const hotspots=(program.hotspots??[]).map(h=>{const v=cellsRect(h,'hotspot',grid);if(v.key!==undefined&&(typeof v.key!=='string'||v.key.length>20))throw Error('Bounded ANSI hotkey required');return v;});
 const seen=new Set(),fields=(program.fields??[]).map(f=>{const v=cellsRect(f,'field',grid);if(seen.has(v.id))throw Error('Duplicate ANSI field');seen.add(v.id);const maxLength=v.maxLength??1200;if(!integer(maxLength,1,['chapter-input','chapter-export'].includes(v.id)?2*1024*1024:32000))throw Error('Bounded ANSI field length required');const value=String(v.value??'');if(value.length>maxLength)throw Error('ANSI field value exceeds its limit');return {...v,value,maxLength};});
 return {...program,grid,hotspots,fields};
}
const contains=(h,cell)=>cell&&cell.row>=h.row&&cell.row<h.row+h.height&&cell.column>=h.column&&cell.column<h.column+h.width;
const sanitise=text=>String(text??'').replace(/[\x00-\x1f\x7f]/g,' ');
function captionProgram(frame,speaker,grid={columns:C,rows:R}){
 const raw=sanitise(speaker||'GHOST').toUpperCase(),name=raw==='COMPANION'?'ELSE':raw==='GHOST'?'FRIKEN.GHOST':raw.slice(0,24),colour=/ELSE|COMPANION/.test(name)?13:14;
 let s='\x1b[2J\x1b[1;3H\x1b[96m'+name+' / LIVE SIGNAL\x1b[1;'+(grid.columns-11)+'H\x1b[93m[ BACK ]';
 if(frame?.lines.length){s+='\x1b['+(grid.rows-5)+';3H\x1b['+(colour>7?90+colour-8:30+colour)+'m'+name;for(let i=0;i<frame.lines.length;i++){const line=frame.lines[i];if(!line)continue;const glyphs=Array.from(line.text);s+='\x1b['+(grid.rows-4+i)+';3H\x1b[97m'+glyphs.slice(0,line.spoken).join('')+'\x1b[90m'+glyphs.slice(line.spoken).join('');}}return s;
}
export function mountNativeResponseHost(root,{terminal,onAction=()=>{},onInput=()=>{},onFocus=()=>{},onPointer=()=>{},onGrid=()=>{},onPaint=()=>{},onTick=()=>{},sceneFrame=()=>null,onSceneWheel=()=>false,energy=()=>null,onReward=()=>{},onError=error=>console.warn('Ghost ANSI host:',error),overlayRoot=null,reduced=false,maxFps=20,gridForRect=null,pixelSnap=false,label='Friken.Ghost / living ANSI terminal'}={}){
 if(!root?.ownerDocument||!terminal?.canvas||typeof terminal.update!=='function'||typeof terminal.setProgram!=='function')throw Error('The retained boot ANSI terminal is required');
 if(!Number.isFinite(maxFps)||maxFps<1||maxFps>240)throw Error('ANSI host cadence must be 1..240 Hz');
 const doc=root.ownerDocument,win=doc.defaultView||window,input=win.SDUI||globalThis.SDUI;if(typeof input?.press!=='function')throw Error('Shared SDUI press binder required');
 const element=doc.createElement('section');element.className='native-response-host';element.tabIndex=0;element.setAttribute('role','application');element.setAttribute('aria-label',label);element.style.cssText='position:absolute;inset:0;overflow:hidden;background:var(--sd-dark,#000);z-index:6;';input.grant?.(element,'retained ANSI terminal response');
 const canvas=terminal.canvas;canvas.className=((canvas.className||'')+' sd-face').trim();canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;display:block;image-rendering:pixelated;pointer-events:auto;touch-action:none;';element.append(canvas);
 const semantics=doc.createElement('div');semantics.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;';element.append(semantics);root.append(element);
 const rewardTerminal=mountAnsiTerminal({canvas:doc.createElement('canvas'),transparent:true,animation:false,cursor:false});rewardTerminal.setGrid(28,8);const rewardCanvas=rewardTerminal.canvas;rewardCanvas.hidden=true;rewardCanvas.setAttribute('aria-hidden','true');rewardCanvas.style.cssText='position:absolute;pointer-events:none;z-index:9;image-rendering:pixelated;transform-origin:center top;';element.append(rewardCanvas);let reward=null,rewardAt=null,rewardElapsed=0,rewardLastClock=0,rewardLabel='',scorePainted=-1;
 const lifecycle=new AbortController(),listen={signal:lifecycle.signal},fields=new Map(),buttons=new Map(),subtitles=createRollingSubtitleTrack();let program=normalizeNativeProgram({text:'',hotspots:[],fields:[]}),fit=nativeTerminalFit(root.getBoundingClientRect()),focused=null,destroyed=false,raf=0,last=0,clock=0,programAt=0,lastPaint=-Infinity,overlayVisible=false,captionFrame=null,captionSpeaker='GHOST',captionPainted=null,shown=false,revealProgram=true,deferredFocus=undefined,adaptive=!!gridForRect,promotion=null;let grid={columns:C,rows:R};
 const metrics={frames:0,fps:0,paintMs:0};let meterStart=0,meterFrames=0;
 let overlay=null,back=null,captionBand=null,captionCrop=null,lastCaptionKey=null;if(overlayRoot){overlay=mountAnsiTerminal({canvas:doc.createElement('canvas'),transparent:true,animation:false,cursor:false});overlay.canvas.className='native-caption-header';overlay.canvas.setAttribute('aria-hidden','true');overlay.canvas.style.cssText='position:absolute;display:block;image-rendering:pixelated;pointer-events:none;z-index:5;';overlay.canvas.hidden=true;overlayRoot.append(overlay.canvas);captionBand=doc.createElement('div');captionBand.className='native-caption-band';captionBand.style.cssText='position:absolute;overflow:hidden;pointer-events:none;z-index:5;';captionCrop=doc.createElement('canvas');captionCrop.style.cssText='display:block;width:100%;height:100%;image-rendering:pixelated;';captionBand.append(captionCrop);overlayRoot.append(captionBand);back=doc.createElement('button');back.type='button';back.textContent='Back to terminal';back.setAttribute('aria-label','Back to terminal');back.style.cssText='position:absolute;opacity:0;background:transparent;border:0;outline:0;padding:0;margin:0;pointer-events:auto;z-index:6;';back.hidden=true;input.press(back,()=>invoke('overlay-back'));overlayRoot.append(back);overlayRoot.addEventListener('keydown',event=>{if(overlayVisible&&event.key==='Escape'){event.preventDefault();event.stopPropagation();invoke('overlay-back');}},listen);}
 function paintCaption(){if(!overlay)return;const text=captionProgram(captionFrame,captionSpeaker,grid);if(text===captionPainted)return;captionPainted=text;overlay.setProgram(text);overlay.reveal();if(captionCrop){captionCrop.width=grid.columns*16;captionCrop.height=64;captionCrop.getContext('2d').drawImage(overlay.canvas,0,(grid.rows-5)*32,grid.columns*16,64,0,0,grid.columns*16,64);const nextKey=captionFrame?.field+':'+captionFrame?.cueIndex;if(lastCaptionKey!==null&&nextKey!==lastCaptionKey&&!reduced)captionCrop.animate?.([{transform:'translateY(50%)',opacity:.8},{transform:'translateY(0)',opacity:1}],{duration:170,easing:'cubic-bezier(.22,.8,.3,1)'});lastCaptionKey=nextKey;}}
 function paintReward(){
  if(!reward||!terminal.complete||overlayVisible||program.scoreHold){rewardCanvas.hidden=true;rewardLastClock=clock;return;}
  if(rewardAt===null){rewardAt=clock;rewardLastClock=clock;onReward({bonus:reward.bonus,delta:reward.to-reward.from});}
  rewardElapsed+=Math.max(0,clock-rewardLastClock);rewardLastClock=clock;const frame=replyRewardFrame(reward,rewardElapsed,{reduced});
  if(frame.score!==scorePainted){scorePainted=frame.score;terminal.patch('\x1b[1;3H\x1b[93m'+(' SCORE '+String(frame.score).padStart(4,'0')+' ').padEnd(15).slice(0,15));}
  rewardCanvas.hidden=!frame.active;if(!frame.active){reward=null;rewardAt=null;return;}
  const title=frame.bonus?'SECRET FOUND':'SCORE UP',line=title+'  +'+frame.delta,label=frame.label;
  if(line+label!==rewardLabel){rewardLabel=line+label;rewardTerminal.setProgram('\x1b[2J\x1b[93m╔'+'═'.repeat(26)+'╗\x1b[2;1H║'+line.padStart(Math.floor((26+line.length)/2)).padEnd(26)+'║\x1b[3;1H╚'+'═'.repeat(26)+'╝\x1b[4;2H\x1b[97m'+label);rewardTerminal.reveal();}
  const base=root.getBoundingClientRect();Object.assign(rewardCanvas.style,{left:(fit.left-base.left+2*fit.cellWidth)+'px',top:(fit.top-base.top+(3.6-.45*frame.rise)*fit.cellHeight)+'px',width:28*fit.cellWidth+'px',height:8*fit.cellHeight+'px',opacity:String(frame.opacity),transform:'scale('+frame.scale+')'});
 }
 function invoke(id,cell=null){if(destroyed)return;try{const result=onAction(id,cell);if(result?.catch)result.catch(onError);}catch(error){onError(error);}}
 function focus(id=focused){if(arguments.length===0)element.focus({preventScroll:true});if(destroyed)return false;if(id!==null&&!program.hotspots.some(h=>h.id===id)&&!fields.has(id))return false;if(focused===id)return true;focused=id;element.dataset.focus=id||'';if(terminal.complete)onFocus(id);else deferredFocus=id;return true;}
 function cssRect(node,h,base){node.style.left=(fit.left-base.left+(h.column-1)*fit.cellWidth)+'px';node.style.top=(fit.top-base.top+(h.row-1)*fit.cellHeight)+'px';node.style.width=h.width*fit.cellWidth+'px';node.style.height=h.height*fit.cellHeight+'px';}
 function layout(){if(destroyed)return;const base=root.getBoundingClientRect();if(adaptive){const next=(gridForRect||nativeTerminalGrid)(base);if(next.columns!==grid.columns||next.rows!==grid.rows){grid=next;terminal.setGrid(grid.columns,grid.rows);overlay?.setGrid(grid.columns,grid.rows);captionPainted=null;onGrid({...grid});}}const ratio=win.devicePixelRatio||1;fit={...nativeTerminalFit(base,grid,{pixelRatio:pixelSnap?ratio:0}),pixelRatio:ratio,pixelSnap};if(promotion){const t=Math.min(1,(clock-promotion.at)/promotion.duration),u=t*t*(3-2*t),a=promotion.from;fit={...fit,left:a.left+(fit.left-a.left)*u,top:a.top+(fit.top-a.top)*u,width:a.width+(fit.width-a.width)*u,height:a.height+(fit.height-a.height)*u};fit.right=fit.left+fit.width;fit.bottom=fit.top+fit.height;fit.cellWidth=fit.width/grid.columns;fit.cellHeight=fit.height/grid.rows;}canvas.style.left=(fit.left-base.left)+'px';canvas.style.top=(fit.top-base.top)+'px';canvas.style.width=fit.width+'px';canvas.style.height=fit.height+'px';for(const [id,node]of fields){const f=program.fields.find(f=>f.id===id);if(f){cssRect(node,f,base);node.style.font='normal '+fit.cellHeight+'px/'+fit.cellHeight+'px '+ansiFontFamily+',monospace';}}
  if(overlay){const b=overlayRoot.getBoundingClientRect();overlay.canvas.style.left=(fit.left-b.left)+'px';overlay.canvas.style.top=(fit.top-b.top)+'px';overlay.canvas.style.width=fit.width+'px';overlay.canvas.style.height=fit.height+'px';overlay.canvas.style.clipPath='inset(0 0 '+(fit.height-fit.cellHeight*2)+'px 0)';Object.assign(captionBand.style,{left:(fit.left-b.left)+'px',top:(fit.top-b.top+(grid.rows-5)*fit.cellHeight)+'px',width:fit.width+'px',height:fit.cellHeight*2+'px'});cssRect(back,{row:1,column:grid.columns-11,width:8,height:1},b);}canvas.dataset.nativeFit=fit.width.toFixed(2)+'×'+fit.height.toFixed(2);canvas.dataset.nativeScale=fit.scale.toFixed(4);}
 function syncControls(){const ids=new Set(program.fields.map(f=>f.id));for(const [id,node]of fields)if(!ids.has(id)){node.remove();fields.delete(id);}for(const f of program.fields){let node=fields.get(f.id);if(!node){node=doc.createElement(f.secret?'input':'textarea');if(f.secret)node.type='password';node.dataset.ansiField=f.id;node.setAttribute('aria-label',f.ariaLabel||f.label||f.id);node.style.cssText='position:absolute;z-index:2;padding:0;margin:0;border:0;border-radius:0;outline:0;background:#000;color:#55ffff;caret-color:#ffff55;resize:none;overflow:auto;scrollbar-width:none;white-space:pre-wrap;overflow-wrap:anywhere;font-kerning:none;font-variant-ligatures:none;appearance:none;';node.spellcheck=false;node.autocomplete='off';node.wrap='soft';node.addEventListener('input',()=>onInput(f.id,node.value),listen);node.addEventListener('focus',()=>focus(f.id),listen);fields.set(f.id,node);element.append(node);}node.setAttribute('aria-label',f.ariaLabel||f.label||f.id);node.style.background=f.inline?'transparent':'#000';node.maxLength=f.maxLength;node.readOnly=!!f.readOnly;node.disabled=!!f.disabled;if(node.value!==f.value){const active=doc.activeElement===node,start=node.selectionStart,end=node.selectionEnd;node.value=f.value;if(active)node.setSelectionRange(Math.min(start,f.value.length),Math.min(end,f.value.length));}}
  const actions=new Map();for(const h of program.hotspots)if(!actions.has(h.id))actions.set(h.id,h);for(const [id,node]of buttons)if(!actions.has(id)){node.remove();buttons.delete(id);}for(const [id,h]of actions){let node=buttons.get(id);if(!node){node=doc.createElement('button');node.type='button';node.tabIndex=-1;input.press(node,()=>invoke(id));node.addEventListener('focus',()=>focus(id),listen);buttons.set(id,node);semantics.append(node);}node.textContent=h.ariaLabel||h.label||id;node.disabled=!!h.disabled;if(h.expanded!==undefined)node.setAttribute('aria-expanded',String(h.expanded));}layout();}
 function pointerCell(event){if(promotion)return null;const bounds=canvas.getBoundingClientRect(),live={...fit,left:bounds.left,top:bounds.top,right:bounds.right,bottom:bounds.bottom,width:bounds.width,height:bounds.height,scale:bounds.width/(grid.columns*16),cellWidth:bounds.width/grid.columns,cellHeight:bounds.height/grid.rows};return nativeTerminalCell(live,event.clientX,event.clientY);}
 function hit(cell){return program.hotspots.find(h=>!h.disabled&&contains(h,cell)&&(!h.afterReveal||terminal.complete)&&(terminal.complete||Array.from({length:h.height*h.width},(_,n)=>terminal.buffer.cells[(h.row-1+Math.floor(n/h.width))*grid.columns+h.column-1+n%h.width]?.char).some(ch=>ch&&ch!==' ')))||null;}
 input.press(canvas,event=>{const cell=pointerCell(event),h=hit(cell);if(h){element.focus({preventScroll:true});focus(h.id);invoke(h.id,cell);}});
 canvas.addEventListener('wheel',event=>{if(!overlayVisible&&terminal.complete&&onSceneWheel(pointerCell(event),event.deltaY,event))event.preventDefault();},{...listen,passive:false});
 // Editable fields are canvas siblings; their native pointer selection is
 // never intercepted by the one-shot canvas press binder.
 element.addEventListener('pointermove',event=>{const cell=event.target?.dataset?.ansiField?null:pointerCell(event);
  const initial=hit(cell);
  if((terminal.complete||initial?.expanded!==undefined)&&event.pointerType!=='touch')onPointer(cell);
  const h=hit(cell);element.style.cursor=h?'pointer':'default';
  if(terminal.complete&&event.pointerType!=='touch')focus(h?.id||null);},listen);element.addEventListener('pointerleave',()=>{element.style.cursor='default';onPointer(null);if(doc.activeElement===element&&terminal.complete)focus(null);},listen);
 element.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();invoke(overlayVisible?'overlay-back':program.settingsOpen?'settings-close':'back');return;}const editing=event.target?.dataset?.ansiField;if(event.key==='Tab'){const list=[...new Map([...program.hotspots.filter(h=>!h.disabled).map(h=>[h.id,h]),...program.fields.filter(f=>!f.disabled).map(f=>[f.id,f])]).values()].sort((a,b)=>a.row-b.row||a.column-b.column);if(!list.length)return;event.preventDefault();const index=list.findIndex(h=>h.id===focused),next=list[index<0?(event.shiftKey?list.length-1:0):(index+(event.shiftKey?-1:1)+list.length)%list.length];focus(next.id);if(fields.has(next.id))fields.get(next.id).focus({preventScroll:true});else element.focus({preventScroll:true});return;}if(editing)return;if(event.key==='Enter'&&focused){const h=program.hotspots.find(h=>h.id===focused&&!h.disabled);if(h){event.preventDefault();invoke(h.id);return;}}const h=program.hotspots.find(h=>!h.disabled&&h.key&&h.key.toLowerCase()===event.key.toLowerCase());if(h){event.preventDefault();focus(h.id);invoke(h.id);}},listen);
 const frameInterval=1000/maxFps;
 function tick(now){
  raf=0;
  if(destroyed||doc.hidden)return;
  if(last)clock+=Math.max(0,(now-last)/1000);
  // A window dragged to another monitor changes DPR without a resize: re-snap.
  if((win.devicePixelRatio||1)!==fit.pixelRatio)layout();
  last=now;
  if(promotion){
   layout();
   if(clock-promotion.at>=promotion.duration){
    const done=promotion.resolve;promotion=null;element.style.background='var(--sd-dark,#000)';
    adaptive=true;layout();done();
   }
  }
  // rAF lands a little early or late (display jitter): a deadline missed by a hair skipped a whole frame (50 fps on a 60 Hz screen). A third of a frame of slack keeps every frame.
  if(now+Math.min(5,frameInterval/3)>=lastPaint){
   // Keep the deadline on its own cadence. Reset only after a missed frame.
   lastPaint=now-lastPaint>frameInterval?now+frameInterval:lastPaint+frameInterval;
   const begin=performance.now();
   try{
    onTick(clock,metrics);
    terminal.update(Math.max(0,clock-programAt),{time:clock,reveal:revealProgram,reducedMotion:reduced,energy:energy(),artCells:terminal.complete?sceneFrame(program,clock):null});
    onPaint(clock,metrics);paintReward();
    if(terminal.complete&&deferredFocus!==undefined){
     const id=deferredFocus;deferredFocus=undefined;onFocus(id);
    }
    if(overlayVisible)overlay?.update(0,{reveal:true,time:clock,reducedMotion:true});
   }catch(error){
    if(element.dataset.error!==error.message){element.dataset.error=error.message;onError(error);}
   }
   metrics.paintMs=performance.now()-begin;metrics.frames++;meterFrames++;
   if(!meterStart)meterStart=now;
   if(now-meterStart>=1000){
    metrics.fps=meterFrames*1000/(now-meterStart);meterFrames=0;meterStart=now;
    canvas.dataset.hostFPS=metrics.fps.toFixed(1);
   }
   canvas.dataset.hostPaintMs=metrics.paintMs.toFixed(2);
  }
  raf=win.requestAnimationFrame(tick);
 }
 function schedule(){
  if(destroyed||doc.hidden||raf)return;
  last=0;lastPaint=-Infinity;meterStart=0;meterFrames=0;raf=win.requestAnimationFrame(tick);
 }
 const resize=new ResizeObserver(layout);resize.observe(root);doc.addEventListener('visibilitychange',()=>{if(doc.hidden){win.cancelAnimationFrame(raf);raf=0;last=0;}else schedule();},listen);win.addEventListener('resize',layout,listen);layout();schedule();
 return {canvas,element,terminal,captionTerminal:overlay,metrics,rect:()=>({...fit}),relayout:()=>layout(),get grid(){return {...grid};},reward(value){if(!value||!Number.isFinite(value.from)||!Number.isFinite(value.to)||value.to<=value.from)return false;replyRewardFrame(value,0);reward={...value,from:reward?Math.min(reward.from,value.from):value.from,bonus:!!(reward?.bonus||value.bonus)};rewardAt=null;rewardElapsed=0;rewardLastClock=clock;rewardLabel='';scorePainted=-1;return true;},clearReward(){reward=null;rewardAt=null;rewardCanvas.hidden=true;scorePainted=-1;},promote({from,duration=.65}={}){if(!from||!Number.isFinite(from.width)||!Number.isFinite(from.height))return Promise.reject(Error('Physical terminal rectangle required'));element.style.background='transparent';return new Promise(resolve=>{promotion={from:{left:from.left??from.x,top:from.top??from.y,width:from.width,height:from.height},at:clock,duration:reduced?0:duration,resolve};layout();});},focus,cellAt:(x,y)=>nativeTerminalCell(fit,x,y),get program(){return program;},get clock(){return clock;},show(next,{immediate=false,preserve=false}={}){if(destroyed)throw Error('ANSI host destroyed');const admitted=normalizeNativeProgram(next),changed=!shown||admitted.text!==program.text;shown=true;program=admitted;if(reward)scorePainted=-1;syncControls();if(changed){programAt=clock;revealProgram=!!immediate;deferredFocus=undefined;terminal.setProgram(program.text,{hotspots:program.hotspots.map(h=>({...h,row:h.row-1,column:h.column-1})),animation:program.animation,preserve});}if(immediate){revealProgram=true;terminal.reveal();}return this;},reveal(){revealProgram=true;terminal.reveal();return this;},patch(text){terminal.patch(text);return this;},caption(text,{speaker='GHOST',visible=overlayVisible}={}){const source=String(text??'');subtitles.clear();captionFrame=subtitleFrame(compileSubtitleCues(source,{phraseBreaks:false}),source.length,{speaker,state:'complete'});captionSpeaker=speaker;paintCaption();this.overlay(visible);return this;},captionProgress(text,{speaker='GHOST',field='ghost',index=0,state='speaking',visible=overlayVisible}={}){const frame=subtitles.update({text,speaker,field,index,state});if(state==='waiting'||!frame)return this;captionFrame=frame;captionSpeaker=frame.speaker;paintCaption();this.overlay(visible);return this;},get captionFrame(){return captionFrame;},overlay(value){overlayVisible=!!value;if(overlay){overlay.canvas.hidden=!overlayVisible;captionBand.hidden=!overlayVisible;back.hidden=!overlayVisible;if(overlayVisible)paintCaption();}if(!overlayVisible){subtitles.clear();captionFrame=null;captionPainted=null;lastCaptionKey=null;}return this;},setPalette(id){terminal.setPalette(id);overlay?.setPalette(id);rewardTerminal.setPalette(id);for(const node of fields.values()){node.style.color=terminal.canvas.dataset.colourTheme==='phosphor'?'#91f0b3':terminal.canvas.dataset.colourTheme==='ember'?'#ffd49b':'#b6d7dc';}if(overlayVisible)paintCaption();return this;},setReducedMotion(value){reduced=!!value;},setPixelSnap(value){pixelSnap=!!value;layout();},destroy(){if(destroyed)return;destroyed=true;win.cancelAnimationFrame(raf);resize.disconnect();lifecycle.abort();promotion?.resolve();promotion=null;overlay?.canvas.remove();captionBand?.remove();back?.remove();element.remove();fields.clear();buttons.clear();}};
}
