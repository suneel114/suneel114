// Run with Node.js from any directory. No npm packages required.
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/planner.html','utf8');
const script = html.split('<script>')[1].split('</script>')[0];
// Exercise the same handlers as the page using a minimal DOM.
const cells=[], tools=['rack','start','goal'].map(tool=>({dataset:{tool},setAttribute(){}}));
const nodes={'#map':{children:cells,append:c=>cells.push(c)},'#reset':{},'#clear':{},output:{}};
const doc={querySelector:s=>nodes[s],querySelectorAll:()=>tools,createElement:()=>({setAttribute(){}})};
const api=new Function('document',script+';return {plan,example:plan(start,goal,shelves)}')(doc);
console.log('Default route',api.example);
nodes['#clear'].onclick();
assert.match(nodes.output.textContent,/^13 steps/);
cells[57].onclick();
assert.match(nodes.output.textContent,/^15 steps/);
tools[1].onclick();cells[0].onclick();
tools[2].onclick();cells[1].onclick();
assert.match(nodes.output.textContent,/^1 steps?/);
nodes['#reset'].onclick();
assert.equal(cells[56].textContent,'S');
assert.equal(cells[69].textContent,'G');
let seed=23;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
function adjacent(i){
  return [i%14?i-1:-1,i%14<13?i+1:-1,i-14,i+14].filter(j=>j>=0&&j<126);
}
for(let trial=0;trial<150;trial++){
  const from=Math.floor(random()*126),to=Math.floor(random()*126);
  const blocked=new Set(cells.map((_,i)=>i).filter(i=>i!==from&&i!==to&&random()<0.32));
  const {path}=api.plan(from,to,blocked);
  const queue=[from],cost=new Map([[from,0]]);
  for(const i of queue)for(const j of adjacent(i)){
    if(blocked.has(j)||cost.has(j))continue;
    cost.set(j,cost.get(i)+1);queue.push(j);
  }
  assert.equal(path.length,(cost.get(to)??-1)+1);
  if(path.length){
    assert.equal(path[0],from);assert.equal(path.at(-1),to);
    path.forEach((i,k)=>assert(!blocked.has(i)&&(!k||adjacent(i).includes(path[k-1]))));
  }
}
console.log('Controls and 150 comparisons with breadth-first search passed.');
