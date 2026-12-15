// Adaptive utility-based survival simulation.
export function createSurvival(seed=42,mode="play",scenario="standard",profile=null){
 const minStockToShare=2;
 const hint=profile?.skills?.cooperation;const cooperationBonus=Number.isFinite(hint)?4*Math.max(0,Math.min(1,hint)):0;
 let rng=Number(seed)>>>0;const rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const scenarios={standard:{hunger:5,thirst:6,heat:9,storm:5,regen:.5},drought:{hunger:5,thirst:9,heat:13,storm:5,regen:.23},winter:{hunger:7,thirst:6,heat:9,storm:12,regen:.35}};if(!Object.hasOwn(scenarios,scenario))throw new RangeError("Unknown scenario");const rules=scenarios[scenario];
 const width=12,height=9,limit=45,dirs=[[0,-1],[1,0],[0,1],[-1,0]],names=["You","Ember","Moss","Raven","Willow"],colors=["#67e8f9","#fb923c","#a3e635","#c4b5fd","#fda4af"];
 const cells=Array.from({length:width*height},(_,i)=>{const r=rand();return {x:i%width,y:Math.floor(i/width),kind:r<.1?"rock":r<.29?"water":r<.49?"forest":r<.67?"berries":"plain",stock:3,shelter:false}});
 const at=(x,y)=>x>=0&&x<width&&y>=0&&y<height?cells[y*width+x]:null;
 const agents=names.map((name,id)=>({id,name:id===0&&mode==="watch"?"Flint":name,color:colors[id],x:[1,10,1,10,6][id],y:[1,1,7,7,4][id],health:100,hunger:75,thirst:75,energy:80,wood:0,food:1,water:1,alive:true,goal:"Explore",memory:{},weights:{food:1,water:1,shelter:1},survived:0,damage:{hunger:0,thirst:0,storm:0,energy:0},decision:null,sharedFood:0,receivedFood:0,sharedWater:0,receivedWater:0,shelterTurns:0}));
 for(const a of agents){at(a.x,a.y).kind="plain";at(a.x,a.y).shelter=false}
 let turn=0,weather="Clear",done=false;const events=[];
 const log=(a,message)=>{events.unshift({turn,agent:a.name,message});if(events.length>80)events.pop()};
 const can=(x,y)=>!!at(x,y)&&at(x,y).kind!=="rock";
 function paths(a){const q=[{x:a.x,y:a.y,steps:0,first:null}],seen=new Set([a.x+","+a.y]);for(let i=0;i<q.length;i++){const p=q[i];for(const [dx,dy] of dirs){const x=p.x+dx,y=p.y+dy,k=x+","+y;if(!seen.has(k)&&can(x,y)){seen.add(k);q.push({x,y,steps:p.steps+1,first:p.first||{dx,dy}})}}}return q}
 const clamp=n=>Math.max(0,Math.min(100,n));
 function act(a,x){if(!a.alive||done)return false;const c=at(a.x,a.y);
 switch(x.type){
 case "move":if(!dirs.some(d=>d[0]===x.dx&&d[1]===x.dy)||!can(a.x+x.dx,a.y+x.dy)||a.energy<3)return false;a.x+=x.dx;a.y+=x.dy;a.energy-=3;return true;
 case "gather":if(!c.stock||a.energy<2||!["forest","berries","water"].includes(c.kind))return false;c.stock--;a.energy-=2;if(c.kind==="forest")a.wood++;if(c.kind==="berries")a.food++;if(c.kind==="water")a.water++;log(a,"Collected "+c.kind);return true;
 case "eat":if(!a.food||a.hunger>92)return false;a.food--;a.hunger=clamp(a.hunger+45);return true;
 case "drink":if(!a.water||a.thirst>92)return false;a.water--;a.thirst=clamp(a.thirst+50);return true;
 case "build":if(a.wood<2||c.shelter)return false;a.wood-=2;c.shelter=true;log(a,"Built a shelter");return true;
 case "rest":a.energy=clamp(a.energy+(c.shelter?30:18));if(c.shelter&&a.hunger>35&&a.thirst>35)a.health=clamp(a.health+8);return true;
 case "shareFood":
 case "shareWater":{const b=agents.find(b=>b.id===x.target&&b.id!==a.id&&b.alive&&Math.abs(a.x-b.x)+Math.abs(a.y-b.y)<=1);const k=x.type==="shareFood"?"food":"water";if(!b||a[k]<minStockToShare)return false;a[k]--;b[k]++;a[k==="food"?"sharedFood":"sharedWater"]++;b[k==="food"?"receivedFood":"receivedWater"]++;log(a,"Shared "+k+" with "+b.name);return true;}
 case "wait":return true;
 default:return false;}
 }
 function decide(a){
 const c=at(a.x,a.y),choices=[];const add=(action,u,goal)=>choices.push({action,u,goal});
 add({type:"rest"},a.energy<18?60:a.energy<45?24:1,"Recover");
 if(a.food&&a.hunger<=75)add({type:"eat"},(100-a.hunger)*a.weights.food,"Eat stored berries");
 if(a.water&&a.thirst<=75)add({type:"drink"},(100-a.thirst)*a.weights.water,"Drink stored water");
 for(const b of agents){if(b.id===a.id||!b.alive||(mode==="play"&&b.id===0)||Math.abs(a.x-b.x)+Math.abs(a.y-b.y)>1)continue;if(a.food>=minStockToShare&&a.hunger>=50&&b.food===0&&b.hunger<35)add({type:"shareFood",target:b.id},35+cooperationBonus,"Help "+b.name+" with food");if(a.water>=minStockToShare&&a.thirst>=50&&b.water===0&&b.thirst<35)add({type:"shareWater",target:b.id},40+cooperationBonus,"Help "+b.name+" with water");}
 if(a.wood>=2&&!c.shelter)add({type:"build"},weather==="Storm"?55:20,"Build shelter");
 if(c.stock&&a.energy>=2){if(c.kind==="water")add({type:"gather"},a.water<2?28+(100-a.thirst)*.55:1,"Gather water");if(c.kind==="berries")add({type:"gather"},a.food<2?24+(100-a.hunger)*.55:1,"Gather berries");if(c.kind==="forest")add({type:"gather"},a.wood<2?weather==="Storm"?37:19:1,"Collect wood")}
 if(a.energy>=3)for(const p of paths(a)){if(!p.first)continue;const cell=at(p.x,p.y);let u=2/(1+(a.memory[p.x+","+p.y]||0)),goal="Explore";if(cell.stock&&cell.kind==="water"&&a.water<2){u=25+(100-a.thirst)*.65*a.weights.water;goal="Find water"}if(cell.stock&&cell.kind==="berries"&&a.food<2){u=22+(100-a.hunger)*.65*a.weights.food;goal="Find berries"}if(cell.stock&&cell.kind==="forest"&&a.wood<2){u=weather==="Storm"?40:22;goal="Find wood"}if(cell.shelter&&weather==="Storm"){u=Math.max(u,45*a.weights.shelter);goal="Reach shelter"}add({type:"move",...p.first},u-p.steps*5,goal)}
 choices.sort((a,b)=>b.u-a.u);const chosen=choices[0];a.goal=chosen.goal;const success=act(a,chosen.action);if(!success)act(a,{type:"rest"});a.decision={action:success?chosen.action.type:"rest",goal:chosen.goal,utility:chosen.u,alternatives:choices.slice(1,4).map(x=>({goal:x.goal,utility:x.u})),fallback:!success};a.memory[a.x+","+a.y]=(a.memory[a.x+","+a.y]||0)+1;
 }
 function step(input={type:"wait"}){if(done)return false;if(mode==="play"&&agents[0].alive&&!act(agents[0],input))return false;
 turn++;weather=turn%12>=8?"Storm":turn%12>=5?"Heat":"Clear";
 for(const a of agents){if(!a.alive)continue;if(mode==="watch"||a.id!==0)decide(a);a.hunger=clamp(a.hunger-rules.hunger);a.thirst=clamp(a.thirst-(weather==="Heat"?rules.heat:rules.thirst));a.energy=clamp(a.energy-2);const shelter=at(a.x,a.y).shelter;if(shelter)a.shelterTurns++;if(a.hunger<20){a.damage.hunger+=Math.min(a.health,8);a.health=clamp(a.health-8);a.weights.food=Math.min(2,a.weights.food+.1)}if(a.thirst<20){a.damage.thirst+=Math.min(a.health,12);a.health=clamp(a.health-12);a.weights.water=Math.min(2,a.weights.water+.1)}if(weather==="Storm"&&!shelter){a.damage.storm+=Math.min(a.health,rules.storm);a.health=clamp(a.health-rules.storm);a.weights.shelter=Math.min(2,a.weights.shelter+.05)}if(a.energy===0){a.damage.energy+=Math.min(a.health,4);a.health=clamp(a.health-4);}a.survived=turn;if(a.health===0){a.alive=false;log(a,"Could not survive")}}
 if(turn%4===0)for(const c of cells)if(["water","forest","berries"].includes(c.kind)&&c.stock<3&&rand()<rules.regen)c.stock++;
 if(turn>=limit||agents.every(a=>!a.alive)||(mode==="play"&&!agents[0].alive))done=true;return true}
 function state(){return {width,height,limit,turn,weather,done,mode,scenario,cooperationBonus,nearby:agents.filter(b=>b.id!==0&&b.alive&&Math.abs(agents[0].x-b.x)+Math.abs(agents[0].y-b.y)<=1).map(b=>b.id),cells:cells.map(c=>({...c})),agents:agents.map(a=>({...a,memory:{...a.memory},weights:{...a.weights},damage:{...a.damage},decision:a.decision?{...a.decision,alternatives:a.decision.alternatives.map(x=>({...x}))}:null})),events:events.map(e=>({...e})),leaderboard:[...agents].sort((a,b)=>b.survived-a.survived||b.health-a.health||a.id-b.id).map(a=>({id:a.id,name:a.name,score:a.survived,health:a.health}))}}
 return {step,state}
}

export function restoreReplay(input){if(typeof input==='string'&&input.length>65536)throw RangeError('Replay too large');const p=typeof input==='string'?JSON.parse(input):input;if(!p||p.schema!=='agentsurvival-replay-v1'||!Number.isInteger(p.seed)||p.seed<0||p.seed>4294967295||!['play','watch'].includes(p.mode)||!['standard','drought','winter'].includes(p.scenario)||!Array.isArray(p.actions)||p.actions.length>45)throw TypeError('Invalid replay metadata');const game=createSurvival(p.seed,p.mode,p.scenario),actions=[];for(const raw of p.actions){if(!raw||!['move','gather','eat','drink','build','shareFood','shareWater','rest','wait'].includes(raw.type)||p.mode==='watch'&&raw.type!=='wait')throw TypeError('Invalid action');const a={type:raw.type};if(a.type==='move'){if(![[0,1],[0,-1],[1,0],[-1,0]].some(([x,y])=>x===raw.dx&&y===raw.dy))throw TypeError('Invalid direction');a.dx=raw.dx;a.dy=raw.dy;}if(['shareFood','shareWater'].includes(a.type)){if(!Number.isInteger(raw.target)||raw.target<1||raw.target>4)throw TypeError('Invalid target');a.target=raw.target;}if(!game.step(a))throw Error('Invalid action at turn '+(actions.length+1));actions.push(a);}return {game,replay:{schema:p.schema,seed:p.seed,mode:p.mode,scenario:p.scenario,actions}};}
