import { createElement as h, useState } from 'react';
import Bouquet from './Bouquet.jsx';

export default function App(){
  const [key,setKey]=useState(0), [paused,setPaused]=useState(false);
  return h('div',{className:'stage'},
    h(Bouquet,{replayKey:key,paused,onTogglePause:()=>setPaused(p=>!p)}),
    h('div',{className:'title'},'for tana<3'),
    h('div',{className:'bar'},
      h('div',{className:'hint'},'drag to turn · click to ',paused?'resume':'pause'),
      h('div',{className:'btns'},
        h('button',{onClick:()=>setKey(k=>k+1)},'Replay bloom'),
        h('button',{onClick:()=>setPaused(p=>!p)},paused?'Resume':'Pause'))));
}
