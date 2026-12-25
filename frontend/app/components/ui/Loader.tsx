/**
 * First-visit loading screen. Server-rendered so it paints immediately; a tiny inline
 * script tracks eager images + fonts and fades it out (max 6s, once per session).
 * Lazy (below-the-fold) images are intentionally not awaited.
 */
const script = `(function(){
var d=document.documentElement;if(d.classList.contains('loaded'))return;
var t0=Date.now(),done=false;
function set(p){d.style.setProperty('--mj-progress',p)}
function finish(){if(done)return;done=true;set(1);
setTimeout(function(){d.classList.add('loaded');try{sessionStorage.setItem('mj-loaded','1')}catch(e){}},Math.max(400,900-(Date.now()-t0)))}
setTimeout(finish,6000);
function start(){
var imgs=[].slice.call(document.images).filter(function(i){return i.loading!=='lazy'&&!i.closest('#loader')});
var total=imgs.length+1,count=0;
function tick(){count++;set(Math.max(0.15,Math.min(count/total,0.9)));if(count>=total)finish()}
imgs.forEach(function(i){if(i.complete)tick();else{i.addEventListener('load',tick,{once:true});i.addEventListener('error',tick,{once:true})}});
(document.fonts?document.fonts.ready:Promise.resolve()).then(tick,tick)}
set(0.08);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})()`

export const loaderSkipScript = `try{if(sessionStorage.getItem('mj-loaded'))document.documentElement.classList.add('loaded')}catch(e){}`

export default function Loader() {
  return (
    <>
      <div id="loader" aria-hidden="true">
        <div className="flex flex-col items-center gap-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.jpg"
            alt=""
            width={112}
            height={112}
            className="loader-logo size-28 rounded-[1.75rem] shadow-lift"
          />
          <div className="loader-bar h-1.5 w-52 overflow-hidden rounded-full bg-forest/10">
            <span />
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{__html: script}} />
      <noscript>
        <style>{`#loader{display:none}.animate-rise,.animate-settle,.animate-draw,.animate-pop,.animate-window,.word-in{animation-play-state:running!important}`}</style>
      </noscript>
    </>
  )
}
