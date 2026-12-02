import * as THREE from 'three';
import { COLS, ROWS, GL } from './bouquet.js';
export const VS=`
attribute vec3 aStart; attribute vec3 aTarget; attribute vec3 aColor; attribute vec4 aMeta; attribute float aFid;
uniform float uTime,uPR,uHover,uScale;
varying vec3 vCol; varying float vGlyph,vA,vHv;
void main(){
  float t=clamp((uTime-aMeta.x)/1.6,0.,1.);
  float e=1.-pow(1.-t,3.);
  vec3 p=mix(aStart,aTarget,e);
  float sw=aMeta.w;
  p.x+=sin(uTime*.9+p.y*1.7+aMeta.x)*.035*sw*e;
  p.z+=cos(uTime*.7+p.y*1.3)*.035*sw*e;
  p.y+=sin(uTime*.8+p.x*2.)*.015*sw*e;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  float d=clamp((-mv.z-6.)/6.,0.,1.);
  float hv=(abs(aFid-uHover)<.5)?1.:0.;
  vCol=aColor*mix(1.3,.3,d)*(1.+hv*.7);
  vA=smoothstep(0.,.15,t)*mix(1.,.5,d);
  vGlyph=aMeta.y; vHv=hv;
  gl_PointSize=aMeta.z*uScale*uPR/(-mv.z)*smoothstep(0.,.2,t);
  gl_Position=projectionMatrix*mv;
}`;
export const FS=`
uniform sampler2D uAtlas; varying vec3 vCol; varying float vGlyph,vA,vHv;
void main(){
  vec2 pc=gl_PointCoord;
  float col=mod(vGlyph,${COLS}.), row=floor(vGlyph/${COLS}.);
  vec2 uv=vec2((col+pc.x)/${COLS}.,1.-(row+pc.y)/${ROWS}.);
  float a=texture2D(uAtlas,uv).a;
  float halo=smoothstep(.5,0.,length(pc-.5))*(.16+vHv*.3);
  gl_FragColor=vec4(vCol,(a+halo)*vA);
}`;

export function makeAtlas(){
  const cell=64, cv=document.createElement('canvas'); cv.width=cell*COLS; cv.height=cell*ROWS;
  const g=cv.getContext('2d'); g.fillStyle='#fff'; g.textAlign='center'; g.textBaseline='middle';
  g.font='56px "Times New Roman",Times,serif';
  [...GL].forEach((ch,i)=>g.fillText(ch,(i%COLS)*cell+cell/2,Math.floor(i/COLS)*cell+cell/2+2));
  const t=new THREE.CanvasTexture(cv); t.minFilter=THREE.LinearFilter; return t;
}

