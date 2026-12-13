/**
 * Home scroll scene: shared constants, manifest types and the inline boot script.
 * Files live in revision folders (never overwritten), see scripts/encode-scene.py.
 */
export const SCENE_REV = "home-section.r2";
export const SCENE_BASE = `/videos/${SCENE_REV}/`;
/** Pages that carry the scene: "/" (Arabic) and "/en". */
export const SCENE_PATH_RE = "^\\/(en\\/?)?$";

export type VideoDecodeIndex = {
  codec: string;
  description: string;
  keys: number[];
  samples: [number, number][];
};

export type SceneVariant = {
  name: "desktop" | "mobile";
  width: number;
  height: number;
  src: string;
  poster: string;
  bytes: number;
  decode: VideoDecodeIndex;
};

export type SceneManifest = {
  id: string;
  kind: "video";
  fps: number;
  frameCount: number;
  focal: { x: number; y: number };
  variants: SceneVariant[];
  timing: number[];
};

/** State the boot script shares with the player through window.__eaScene. */
export type BootScene = {
  variant: "desktop" | "mobile";
  manifest?: SceneManifest;
  loaded: number;
  total: number;
  bytes?: ArrayBuffer;
  done: boolean;
  error?: string;
  startedAt: number;
  abort?: () => void;
  on: (fn: () => void) => void;
};

declare global {
  interface Window {
    __eaScene?: BootScene;
  }
}

export const readyKey = (variant: string) => `ea-scene-ready-${SCENE_REV}-${variant}`;

/**
 * Runs inline in <head> before the body paints. On the scene pages it:
 *  - decides motion on/off with the same rules the player uses (reduced motion, Save-Data, 2G),
 *  - locks scrolling behind the splash (data-splash) so no wheel slips through,
 *  - starts the manifest and video downloads at once, with progress, for the player to adopt.
 * A 10 s failsafe releases the lock if the app script never takes over.
 */
export function bootScript(): string {
  const base = JSON.stringify(SCENE_BASE);
  const key = JSON.stringify(`ea-scene-ready-${SCENE_REV}-`);
  return `(function(){try{
var d=document.documentElement;
if(!new RegExp(${JSON.stringify(SCENE_PATH_RE)}).test(location.pathname))return;
try{history.scrollRestoration="manual"}catch(e){}
var c=navigator.connection,low=!!c&&(c.saveData===true||/(^|-)2g$/.test(c.effectiveType||""));
if(low||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.motion="off";d.dataset.splash="seen";return}
if(!window.fetch||!window.ReadableStream){d.dataset.motion="off";d.dataset.splash="seen";return}
var v=innerWidth/innerHeight<0.9?"mobile":"desktop",quick=false;
try{quick=sessionStorage.getItem(${key}+v)==="1"}catch(e){}
d.dataset.motion="on";d.dataset.splash=quick?"quick":"hold";
setTimeout(function(){if(!d.dataset.splashJs&&d.dataset.splash!=="seen")d.dataset.splash="seen"},10000);
var L=[],ctl=window.AbortController?new AbortController():null;
var S=window.__eaScene={variant:v,loaded:0,total:0,done:false,startedAt:performance.now(),
on:function(f){L.push(f)},abort:function(){ctl&&ctl.abort()}};
function n(){for(var i=0;i<L.length;i++)try{L[i]()}catch(e){}}
var o=ctl?{signal:ctl.signal}:{};
fetch(${base}+"manifest.json",o).then(function(r){if(!r.ok)throw new Error("manifest "+r.status);return r.json()}).then(function(m){
S.manifest=m;var x=m.variants.filter(function(q){return q.name===v})[0]||m.variants[0];S.total=x.bytes;n();
var fo={priority:"low"};if(ctl)fo.signal=ctl.signal;
return fetch(${base}+x.src,fo)}).then(function(r){
if(!r.ok)throw new Error("video "+r.status);var rd=r.body.getReader(),parts=[];
function pump(){return rd.read().then(function(s){if(s.done)return;parts.push(s.value);S.loaded+=s.value.byteLength;n();return pump()})}
return pump().then(function(){var out=new Uint8Array(S.loaded),off=0;for(var i=0;i<parts.length;i++){out.set(parts[i],off);off+=parts[i].byteLength}
S.bytes=out.buffer;S.done=true;n()})}).catch(function(e){S.error=String(e&&e.message||e);n()});
}catch(e){}})();`;
}
