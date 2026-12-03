import {STEP,GRID_START} from './config.js';import{sampleTrack}from'./track.js';
// Names below match shots.json exactly. Each photograph is reached by fixed-step autopilot play.
export const SHOT_NAMES={'grid-start':{limit:300},'night-drift':{limit:9000},'final-straight':{limit:18000},'race-finish':{limit:24000}};
export function stageShot(name,state,step){
  const scene=SHOT_NAMES[name]||SHOT_NAMES['grid-start'];
  state.mode='countdown';
  for(let tick=0;tick<scene.limit;tick++){
    step(state,STEP,{},true);
    const p=state.player,pink=state.cars.find(car=>car.name==='PINK'),pinkGap=pink?pink.total-p.total:Infinity;
    const hudSpeed=p.speed*1.02;
    const ready=name==='grid-start'?state.mode==='race'&&hudSpeed>=90:name==='night-drift'?p.lap===1&&p.drift>.3&&p.place===1&&hudSpeed>=160&&hudSpeed<=175:name==='final-straight'?p.lap===2&&p.progress>=state.length*.94&&p.place===2&&hudSpeed>=195&&pinkGap>=0&&pinkGap<=55:state.mode==='finish';
    if(ready)break;
  }
  state.frozen=true;state.shot=name;if(name==='grid-start'){state.go=2;for(let i=0;i<state.cars.length;i++){const car=state.cars[i],slot=GRID_START[i],p=sampleTrack(slot.distance);car.x=p.x+Math.sin(p.angle)*slot.side;car.y=p.y-Math.cos(p.angle)*slot.side;car.angle=p.angle;car.drift=0;car.smoke.length=0}}
  window.__shotStats={name,mode:state.mode,time:state.time,lap:Math.min(3,state.player.lap+1),speed:state.player.speed,place:state.player.place,frozen:true};
}
