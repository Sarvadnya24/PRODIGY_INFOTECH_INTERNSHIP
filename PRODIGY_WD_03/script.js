const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board=Array(9).fill(''),turn='X',mode='pvp',over=false,pending=null,scores={X:0,O:0,D:0};
const $=id=>document.getElementById(id), cells=[];
function result(b){const line=lines.find(l=>b[l[0]]&&l.every(i=>b[i]===b[l[0]]));return line?{winner:b[line[0]],line}:b.every(Boolean)?{winner:'D',line:[]}:null;}
function minimax(b,t,depth=0){const r=result(b);if(r)return r.winner==='O'?10-depth:r.winner==='X'?depth-10:0;let best=t==='O'?-Infinity:Infinity;for(let i=0;i<9;i++){if(b[i])continue;b[i]=t;const v=minimax(b,t==='O'?'X':'O',depth+1);b[i]='';best=t==='O'?Math.max(best,v):Math.min(best,v);}return best;}
function bestMove(b){let best=-Infinity,move=-1;for(let i=0;i<9;i++){if(b[i])continue;b[i]='O';const v=minimax(b,'X');b[i]='';if(v>best){best=v;move=i;}}return move;}
function render(){const r=result(board);cells.forEach((c,i)=>{c.textContent=board[i];c.className='cell '+board[i].toLowerCase()+(r?.line.includes(i)?' win':'');c.disabled=over||!!board[i]||(mode==='ai'&&turn==='O');c.setAttribute('aria-label',`Row ${Math.floor(i/3)+1}, column ${i%3+1}: ${board[i]||'empty'}`);});$('status').textContent=r?(r.winner==='D'?'It’s a draw!':`Player ${r.winner} wins!`):(mode==='ai'&&turn==='O'?'AI is thinking…':`Player ${turn}'s turn`);$('sx').textContent=scores.X;$('so').textContent=scores.O;$('sd').textContent=scores.D;}
function play(i){if(over||board[i]||i<0)return;board[i]=turn;const r=result(board);if(r){over=true;scores[r.winner]++;}else turn=turn==='X'?'O':'X';render();if(!over&&mode==='ai'&&turn==='O'){pending=setTimeout(()=>{pending=null;play(bestMove(board));},300);}}
function restart(){clearTimeout(pending);pending=null;board=Array(9).fill('');turn='X';over=false;render();}
for(let i=0;i<9;i++){const c=document.createElement('button');c.type='button';c.addEventListener('click',()=>{if(mode==='ai'&&turn==='O')return;play(i);});$('board').append(c);cells.push(c);}
function changeMode(m){if(mode===m)return;mode=m;$('pvp').setAttribute('aria-pressed',m==='pvp');$('ai').setAttribute('aria-pressed',m==='ai');scores={X:0,O:0,D:0};restart();}
$('pvp').onclick=()=>changeMode('pvp');$('ai').onclick=()=>changeMode('ai');$('restart').onclick=restart;$('reset').onclick=()=>{scores={X:0,O:0,D:0};restart();};restart();
