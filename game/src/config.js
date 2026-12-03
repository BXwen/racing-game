// 全部比赛参数、调色与赛道节点的唯一配置来源。
export const W=1280,H=720,STEP=1/60,LAPS=3;
export const CAR_SCALE=1.96,CAR_LENGTH=46*CAR_SCALE,CAR_WIDTH=28*CAR_SCALE,CAR_COLLISION_RADIUS=Math.hypot(CAR_LENGTH/2,CAR_WIDTH/2),AI_FOLLOW_DISTANCE=Math.ceil(CAR_COLLISION_RADIUS*2+12);
// Grid slots follow the existing start straight; AI positions account for their look-ahead distance.
export const GRID_START=[{distance:270,total:270,side:-20},{distance:405,total:405-AI_FOLLOW_DISTANCE+40,side:-4},{distance:0,total:-AI_FOLLOW_DISTANCE,side:-20},{distance:135,total:135-AI_FOLLOW_DISTANCE,side:-4}];
export const TRACK={width:112, nodes:[{x:240,y:115},{x:690,y:115},{x:805,y:145},{x:845,y:215},{x:820,y:278},{x:720,y:286},{x:680,y:330},{x:725,y:385},{x:975,y:385},{x:1080,y:435},{x:1075,y:545},{x:990,y:590},{x:775,y:582},{x:665,y:555},{x:590,y:590},{x:400,y:590},{x:320,y:550},{x:300,y:470},{x:365,y:420},{x:430,y:380},{x:390,y:330},{x:270,y:335},{x:175,y:290},{x:165,y:200}].map((p,i,a)=>({x:p.x,y:p.y}))};
export const CARS=[{name:'CYAN',color:'#35f4ff',roof:'#b7ffff',speed:0,style:'player',max:200,grip:7.3},{name:'PINK',color:'#ff35bd',roof:'#ffc5ef',speed:0,style:'straight',max:185,grip:8.4},{name:'EMBER',color:'#ff9a39',roof:'#fff0bc',speed:0,style:'steady',max:175,grip:9.5},{name:'VIOLET',color:'#a56cff',roof:'#e4d2ff',speed:0,style:'launch',max:180,grip:8.8}];
export const COLORS={night:'#071127',asphalt:'#222b3d',edge:'#00e9fa',pink:'#ff36c4',orange:'#ff9e43',white:'#eafaff'};
