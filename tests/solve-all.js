const E=require('../engine.js')(require('../planck.min.js'));
const scrib=(x,y,r,n=4)=>{const p=[];for(let k=0;k<n;k++){const q=r*(1-k/(n+.5));for(let i=0;i<=12;i++)p.push([x+q*Math.cos(i*Math.PI/6),y+q*Math.sin(i*Math.PI/6)])}return p};
const brick=(x,y,w,n)=>{const p=[];for(let i=0;i<n;i++){const a=[x-w/2,y+i*.24],b=[x+w/2,y+i*.24];p.push(...(i%2?[b,a]:[a,b]))}return p};
const S={
1:[scrib(7.55,8.5,.35,3)],
2:[[[5.35,1.25],[7.5,7.7]]],
3:[[[5,4.35],[10.6,4.1]]],
4:[[[2.4,6.9],[8.2,4.8]]],
5:[[[6.5,6],[6.5,9],[8.5,8.5],[9.5,5.1],[7,5.7],[7,8.4],[8.2,8],[9,5.6]]],
6:[[[6.8,2.2],[8,8.9],[9.2,2.2]]],
7:[scrib(1.15,7.5,.4,4)],
8:[[[3.5,3.5],[3.5,8.8],[12.5,8.8],[12.5,4.7]]],
9:[scrib(1,7.4,.95)],
10:[[[2,7.15],[6,4.87]],[[14,8.1],[10.3,5.38]]],
11:[brick(11.3,5.9,1.4,3)],
12:[[[7.4,2.5],[7.4,5.3],[6.6,6.8],[7.5,5.4],[8.6,5.4],[9.6,6.8],[8.6,5.3],[8.6,2.5]]],
13:[[[6,1.2],[6,3.78],[10.1,3.72],[10.1,1.2]]],
14:[brick(9.8,3.6,1.8,6)],
15:[[[2.7,7.95],[8.4,5.75]],[[13.2,4],[13.2,5.4]]],
16:[[[2.9,3],[3.5,11],[3.2,11],[2.7,6]]],
17:[scrib(5.3,10.8,.4,3)],
18:[[[7.05,5.3],[7.05,6.1],[6.1,6.1],[6.1,4],[5.7,4],[5.7,6.3],[5.3,6.3],[5.3,4]]],
19:[[[5.45,4.2],[10.55,4]],scrib(.6,7,.5,5)],
20:[[[1.3,7.85],[5.7,5.1]],[[14.7,7.85],[10.3,5.1]],scrib(7.65,10.6,.3,3)]};
function play(n,strokes,log,d=2){const g=E.start(E.levels[n-1],d);
 for(const s of strokes){if(!g.begin(...s[0])){if(log)log.push('BLOCKED '+s[0]);return g}
  for(let i=1;i<s.length;i++)g.extend(...s[i]);const e=g.stroke[g.stroke.length-1],w=s[s.length-1];if(log&&Math.hypot(e[0]-w[0],e[1]-w[1])>.12)log.push('clipped at '+e.map(v=>v.toFixed(1)));g.end()}
 while(g.t<20&&g.state==='run')g.step();return g}
module.exports={E,S,play,scrib,brick};
if(require.main===module){let s=1;const rnd=()=>(s=(s*48271)%2147483647)/2147483647;
const N=+process.argv[2]||0;
for(const l of E.levels){const log=[],g=play(l.n,S[l.n],log);let wins=0;
 for(let k=0;k<N;k++){const st=[];for(let j=0;j<l.prep;j++){let p;for(let q=0;q<60;q++){p=[rnd()*16,rnd()*12];if(E.start(l).free(...p))break}
  const m=1+(rnd()*3|0),a=[p];for(let i=0;i<m;i++)a.push([rnd()*16,rnd()*12]);st.push(a)}
  if(play(l.n,st).state==='won')wins++}
 const pos=g.state=='won'?'':Object.keys(g.b).filter(k=>g.b[k].isDynamic()).map(k=>k+':'+g.x(k).toFixed(1)+','+g.y(k).toFixed(1)+'@'+g.tilt(k).toFixed(0)).join(' ');
 console.log(l.n,g.state,g.t.toFixed(1),'ink',g.inkUsed.toFixed(1)+'/'+l.ink,'par',l.par.join('/'),N?'rand '+(100*wins/N).toFixed(0)+'%':'',log.join(';'),pos)}}

/* every level must be solvable on Easy, Medium and Hard, both with the test solution and with the Easy guide line */
if (require.main === module) {
  const GUIDES = new Function(require('fs').readFileSync(__dirname + '/../guides.js', 'utf8') + ';return GUIDES')();
  let bad = 0;
  for (const l of E.levels) for (const d of [1, 2, 3]) for (const q of [S[l.n], GUIDES[l.n]]) if (play(l.n, q, null, d).state !== 'won') { bad++; console.log('NOT SOLVED: level', l.n, 'setting', d); }
  console.log(bad ? bad + ' problems' : 'All 20 levels solved on Easy, Medium and Hard');
}
