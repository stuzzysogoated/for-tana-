import * as THREE from 'three';
import { createElement as h, useEffect, useRef } from 'react';
import { build, getFlowers, DONE, gi } from './bouquet.js';
import { VS, FS, makeAtlas } from './shaders.js';

export default function Bouquet({replayKey,paused,onTogglePause}){
  const mount=useRef(null), api=useRef({}), pausedRef=useRef(paused);
  pausedRef.current=paused;
  useEffect(()=>{
    const el=mount.current, st={t:0,speed:0,drag:false,moved:0,hover:-1};
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    el.appendChild(renderer.domElement);
    const canvas=renderer.domElement, scene=new THREE.Scene();
    const cam=new THREE.PerspectiveCamera(40,1,.1,100);
    const group=new THREE.Group(); group.rotation.x=0.12; scene.add(group);
    const pts=build(), n=pts.length;
    const A={s:new Float32Array(n*3),t:new Float32Array(n*3),c:new Float32Array(n*3),m:new Float32Array(n*4),f:new Float32Array(n)};
    pts.forEach((q,i)=>{
      q.s.toArray(A.s,i*3); q.p.toArray(A.t,i*3); A.c.set([q.c.r,q.c.g,q.c.b],i*3);
      A.m.set([q.delay,gi(q.ch),q.size,q.sway],i*4); A.f[i]=q.fid;
    });
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.BufferAttribute(A.t,3));
    geo.setAttribute('aStart',new THREE.BufferAttribute(A.s,3));
    geo.setAttribute('aTarget',new THREE.BufferAttribute(A.t,3));
    geo.setAttribute('aColor',new THREE.BufferAttribute(A.c,3));
    geo.setAttribute('aMeta',new THREE.BufferAttribute(A.m,4));
    geo.setAttribute('aFid',new THREE.BufferAttribute(A.f,1));
    const u={uTime:{value:0},uPR:{value:renderer.getPixelRatio()},uHover:{value:-1},uScale:{value:150},uAtlas:{value:makeAtlas()}};
    const mat=new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
    const cloud=new THREE.Points(geo,mat); cloud.frustumCulled=false; group.add(cloud);
    const hitMeshes=getFlowers().map((f,i)=>{
      const m=new THREE.Mesh(new THREE.SphereGeometry(f.R*0.95,12,8),new THREE.MeshBasicMaterial({visible:false}));
      m.position.set(...f.c).addScaledVector(new THREE.Vector3(...f.n).normalize(),0.2); m.userData.id=i; group.add(m); return m;
    });
    const ray=new THREE.Raycaster(), mouse=new THREE.Vector2();
    function resize(){
      const w=el.clientWidth||300, hh=el.clientHeight||300, asp=w/hh;
      renderer.setSize(w,hh,false); cam.aspect=asp;
      cam.position.set(0,0.3,asp<1?11/Math.max(asp,.45):12.8); cam.lookAt(0,0.1,0);
      cam.updateProjectionMatrix();
      u.uScale.value=Math.max(220,Math.min(hh,w*1.3))/800*190;
    }
    resize(); window.addEventListener('resize',resize);
    let lx=0,down=false;
    const pos=e=>{const r=canvas.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1)};
    const onDown=e=>{down=true;st.moved=0;lx=e.clientX;st.drag=true;canvas.classList.add('drag');canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId)};
    const onMove=e=>{
      if(down){const dx=e.clientX-lx;lx=e.clientX;st.moved+=Math.abs(dx);group.rotation.y+=dx*0.01;}
      else{
        pos(e);group.updateMatrixWorld(true);ray.setFromCamera(mouse,cam);
        const hit=ray.intersectObjects(hitMeshes)[0];
        st.hover=hit?hit.object.userData.id:-1; canvas.classList.toggle('hov',!!hit);
      }
    };
    const onUp=()=>{ if(!down)return; down=false;st.drag=false;canvas.classList.remove('drag'); if(st.moved<5)onTogglePauseRef.current(); };
    const onLeave=()=>{st.hover=-1};
    canvas.addEventListener('pointerdown',onDown);
    window.addEventListener('pointerup',onUp);
    canvas.addEventListener('pointermove',onMove);
    canvas.addEventListener('pointerleave',onLeave);
    api.current.replay=()=>{st.t=0;st.speed=0;group.rotation.y=0};
    let last=performance.now(),raf;
    function frame(now){
      const dt=Math.min((now-last)/1000,.05); last=now;
      st.t+=dt; u.uTime.value=st.t;
      const target=(pausedRef.current||st.drag||st.t<DONE)?0:0.38;
      st.speed+=(target-st.speed)*Math.min(1,dt*3);
      group.rotation.y+=st.speed*dt;
      u.uHover.value+=(st.hover-u.uHover.value)*Math.min(1,dt*10)*(st.hover<0?0:1);
      if(st.hover<0)u.uHover.value=-1;
      renderer.render(scene,cam); raf=requestAnimationFrame(frame);
    }
    raf=requestAnimationFrame(frame);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('pointerup',onUp);
      geo.dispose();mat.dispose();renderer.dispose();el.removeChild(canvas)};
  },[]);
  const onTogglePauseRef=useRef(onTogglePause); onTogglePauseRef.current=onTogglePause;
  useEffect(()=>{ if(replayKey>0&&api.current.replay)api.current.replay(); },[replayKey]);
  return h('div',{ref:mount,className:'stage',style:{position:'absolute',inset:0}});
}
