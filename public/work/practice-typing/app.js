const $=s=>document.querySelector(s), paragraphs=[
['Everyday moments','The morning light falls softly across the room. A warm cup of coffee waits beside an open notebook. Outside, the world begins to stir, but for a moment, there is nothing to do except breathe and begin.'],
['A different pace','Take the quieter road today. Notice the leaves moving in the breeze and the sound of your footsteps on the path. Progress does not always need to be loud. Sometimes it is simply choosing to try again.'],
['Small discoveries','There is a small bookshop at the end of the street. Its shelves are full of stories waiting for someone to find them. You open a book at random and discover a sentence that feels like it was written just for you.'],
['Practice makes progress','The quick brown fox jumps over the lazy dog. Every letter has a place, and every word has a rhythm. Let your hands learn the way. Start with care, stay curious, and give yourself the time to improve.'],
['After the rain','Rain leaves the city looking new. The pavement catches the light, the air feels cool, and the trees seem a little greener. You close your umbrella and walk home slowly, enjoying the quiet between the clouds.']];
paragraphs.push(...[["Custom passage 1", "To be free, baby\nFree within yourself\nTo be free, baby\nElectric in your realm\nEndless possibility\nOf us in synchronicity\nTo be free, baby\nFree within yourself\nIn symmetry\nFree within your realm\nIt could be so easy to be\nIf I didn’t have to fight within\nInside of me\nA spectacle\nThe dream of being capable\nGot me merging with machinery\nThe machine in me"], ["Custom passage 2", "Do you believe\nThat you'll stay forever young\nWith the right technology\nEvade the laws of physics\nWhat about\nThe crust that forms around your soul?\nThe loops of recurring thoughts\nThe edges of your being\nSo I vanish to a cobalt sky\nThe shape of what I thought was I\nWild shadow with a pale blue eye\nRomanticism must die\nAin't this the dream you wanted all along?\nSolid honey you can call home\nAin't this the dream you wanted all along?\nMost of us are just drifting"]]);
paragraphs.push(
 ['A quiet start', 'Before the first meeting, the office is still. A notebook rests beside the window, and a pale stripe of sunlight crosses the desk. I take a breath, write down one clear goal, and begin.'],
 ['The long way home', 'The train was delayed, so Mara walked the last few streets. She passed a bakery closing for the night, a dog waiting patiently by a gate, and a corner shop glowing beneath a green sign. The slower route turned out to be the better one.'],
 ['A useful question', 'When a problem feels too large, describe the smallest part you can test. Check what you know, write down what is uncertain, and change one thing at a time. A careful question can make the next step easier to see.'],
 ['Field notes', 'At 6:20, the wind shifted from the west. Three silver clouds gathered above the ridge, while the path below stayed dry. I marked the time in my notebook and packed the camera before the light began to fade.'],
 ['A recipe for Sunday', 'Rinse the rice until the water runs clear, then leave it to soak. Slice a lemon, chop a handful of herbs, and warm the pan over a low flame. The best meals are often made without hurrying.'],
 ['Signal and noise', 'A phone buzzed once beneath a stack of papers. Nobody reached for it. The team kept comparing notes, checking the figures, and listening for the detail that did not fit. By noon, the confusing report finally made sense.']
);
let freestyle=false,freeDraft='',freeStarted=0,platform='mac';
let page=0,typed='',started=0,finished=false,attempts=0,mistakes=0,hints=true,history=[];const safeGet=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};history=safeGet('pt-history',[]);if(!Array.isArray(history))history=[];let dark=safeGet('pt-dark',false);hints=safeGet('pt-hints',true);$('#hints').checked=hints;
function theme(){document.body.classList.toggle('dark',dark);$('#dark').checked=dark;$('#theme').textContent=dark?'☾':'☼';save('pt-dark',dark)}theme();$('#theme').onclick=()=>{dark=!dark;theme()};$('#dark').onchange=e=>{dark=e.target.checked;theme()};$('#hints').onchange=e=>{hints=e.target.checked;save('pt-hints',hints);hint()};
const key=(code,label,w=1)=>[code,label,w];const rows=[
[key('Escape','esc'),...Array.from({length:12},(_,i)=>key('F'+(i+1),'F'+(i+1))),key('AudioVolumeDown','vol −'),key('AudioVolumeUp','vol +'),key('Delete','del')],
[key('Backquote','~\n`'),...Array.from('1234567890',(n,i)=>key('Digit'+n,'!@#$%^&*()'[i]+'\n'+n)),key('Minus','_\n-'),key('Equal','+\n='),key('Backspace','back',2),key('Home','home')],
[key('Tab','tab',1.5),...Array.from('QWERTYUIOP',c=>key('Key'+c,c)),key('BracketLeft','{\n['),key('BracketRight','}\n]'),key('Backslash','|\n\\',1.5),key('End','end')],
[key('CapsLock','caps',1.75),...Array.from('ASDFGHJKL',c=>key('Key'+c,c)),key('Semicolon',':\n;'),key('Quote','"\n\''),key('Enter','enter',2.25),key('PageUp','pg up')],
[key('ShiftLeft','shift',2.25),...Array.from('ZXCVBNM',c=>key('Key'+c,c)),key('Comma','<\n,'),key('Period','>\n.'),key('Slash','?\n/'),key('ShiftRight','shift',1.75),key('ArrowUp','↑'),key('PageDown','pg dn')],
[key('ControlLeft','ctrl',1.25),key('AltLeft','opt / win',1.25),key('MetaLeft','cmd / alt',1.25),key('Space','',6.25),key('MetaRight','cmd / alt'),key('Fn','fn'),key('AltRight','opt / ctrl'),key('ArrowLeft','←'),key('ArrowDown','↓'),key('ArrowRight','→')]];
// US ANSI geometry measured as shared key pitches from the supplied top-down reference.
// Each MacBook row is 14.5 units wide; quarter units keep all row offsets aligned.
const macRows=[
 [key('Escape','esc',1.5),...Array.from({length:12},(_,i)=>key('F'+(i+1),'F'+(i+1))),key('TouchID','')],
 [...rows[1].slice(0,-2),key('Backspace','delete',1.5)],
 [key('Tab','tab',1.5),...rows[2].slice(1,-2),key('Backslash','|\n\\')],
 [...rows[3].slice(0,-2),key('Enter','return',1.75)],
 [key('ShiftLeft','shift',2.25),...rows[4].slice(1,-3),key('ShiftRight','shift',2.25)],
 [key('Fn','fn / 🌐'),key('ControlLeft','control'),key('AltLeft','option'),key('MetaLeft','command',1.25),key('Space','',5),key('MetaRight','command',1.25),key('AltRight','option'),key('ArrowLeft','◀'),key('ArrowUp','▲'),key('ArrowDown','▼'),key('ArrowRight','▶')]
];
const keys=new Map();let keyboardModel=safeGet('pt-keyboard','logitech');if(!['logitech','macbook'].includes(keyboardModel))keyboardModel='logitech';
function buildKeyboard(){
 const mac=keyboardModel==='macbook',board=$('#keyboard');keys.clear();board.replaceChildren();board.classList.toggle('macbook',mac);board.style.setProperty('--columns',mac?58:64);board.setAttribute('aria-label',mac?'MacBook Pro 2021 onward US ANSI keyboard visualization':'Logitech MX Mechanical Mini US keyboard visualization');
 (mac?macRows:rows).forEach((row,index)=>{const r=document.createElement('div');r.className='keyrow';row.forEach(([code,label,w])=>{const el=document.createElement('div');el.className='key'+(label.length>3?' mod':'');el.textContent=label;el.style.setProperty('--width',w);el.style.gridColumn='span '+Math.round(w*4);el.dataset.code=code;
 if(mac&&index===5){el.style.gridRow='1 / span 2';const arrows={ArrowLeft:[47,2],ArrowUp:[51,1],ArrowDown:[51,2],ArrowRight:[55,2]};if(arrows[code]){el.style.gridColumn=arrows[code][0]+' / span 4';el.style.gridRow=String(arrows[code][1]);el.classList.add('half-height')}}
 if(code==='TouchID'){el.setAttribute('aria-label','Touch ID / power');el.classList.add('touch-id')}
 r.append(el);keys.set(code,el)});board.append(r)});$('#model').value=keyboardModel;
}
buildKeyboard();
const text=()=>paragraphs[page][1];function hint(){keys.forEach(k=>k.classList.remove('hint'));if(freestyle||!hints||finished)return;const c=text()[typed.length];let code=/[a-z]/i.test(c)?'Key'+c.toUpperCase():({' ':'Space','.':'Period',',':'Comma',"'":'Quote',';':'Semicolon','\n':'Enter','’':'Quote','?':'Slash'})[c];keys.get(code)?.classList.add('hint');if(c&&/[A-Z]/.test(c))keys.get('ShiftLeft').classList.add('hint')}
function render(){if(freestyle){hint();metrics();return}const frag=document.createDocumentFragment();Array.from(text()).forEach((c,i)=>{const s=document.createElement('span');s.textContent=c;s.className=i<typed.length?(typed[i]===c?'correct':'wrong'):i===typed.length&&!finished?'cursor':'';frag.append(s)});if(finished){const endCaret=document.createElement('span');endCaret.className='cursor end-cursor';endCaret.setAttribute('aria-hidden','true');endCaret.textContent='\u200b';frag.append(endCaret)}$('#paragraph').replaceChildren(frag);$('#page').textContent=String(page+1).padStart(2,'0')+' / '+String(paragraphs.length).padStart(2,'0');$('#prev').disabled=page===0;$('#next').disabled=page===paragraphs.length-1;$('#progresslabel').textContent=Math.round(typed.length/text().length*100)+'% complete';$('#progressbar').style.width=typed.length/text().length*100+'%';hint();metrics();const cursor=$('#paragraph .cursor');if(cursor){const box=$('#paragraph');if(cursor.offsetTop<box.scrollTop||cursor.offsetTop>box.scrollTop+box.clientHeight-48)box.scrollTop=Math.max(0,cursor.offsetTop-48)}}
function metrics(){if(freestyle){const seconds=freeStarted?Math.max((Date.now()-freeStarted)/1000,.1):0;$('#wpm').textContent=seconds?Math.round($('#freeinput').value.length/5/(seconds/60)):0;$('#elapsed').innerHTML=Math.floor(seconds)+'<span>s</span>';$('#accuracy').innerHTML='—';return}let seconds=started?Math.max((Date.now()-started)/1000,.1):0;let correct=Array.from(typed).filter((c,i)=>c===text()[i]).length;$('#wpm').textContent=seconds?Math.round(correct/5/(seconds/60)):0;$('#elapsed').innerHTML=Math.floor(seconds)+'<span>s</span>';$('#accuracy').innerHTML=(attempts?Math.round((attempts-mistakes)/attempts*100):100)+'<span>%</span>'}
function renderHistory(){$('#count').textContent=history.length;if(!history.length)return;$('#history').replaceChildren(...history.slice(0,8).map(h=>{const d=document.createElement('div');d.className='session';let strong=document.createElement('strong');strong.textContent=h.wpm;d.append(strong,document.createTextNode('wpm · '+h.accuracy+'%'));const p=document.createElement('p');p.textContent=new Date(h.date).toLocaleDateString(undefined,{month:'short',day:'numeric'})+' · '+new Date(h.date).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})+' · '+h.seconds+' sec';d.append(p);return d}))}
function reset(){if(freestyle){$('#freeinput').value='';freeDraft='';freeStarted=0;metrics();return}typed='';started=0;finished=false;attempts=0;mistakes=0;$('#mobile').value='';render()}
$('#prev').onclick=()=>{if(page>0){page--;reset()}};$('#next').onclick=()=>{if(page<paragraphs.length-1){page++;reset()}};$('#restart').onclick=()=>{reset();(freestyle?$('#freeinput'):$('#mobile')).focus()};$('#practice').onclick=e=>{if(!e.target.closest('button'))(freestyle?$('#freeinput'):$('#mobile')).focus()};
function inputChar(c){if((c==='\n')!==(text()[typed.length]==='\n'))return;if(c==="'"&&text()[typed.length]==='’')c='’';if(finished||typed.length>=text().length)return;if(!started)started=Date.now();attempts++;if(c!==text()[typed.length])mistakes++;typed+=c;if(typed.length===text().length){finished=true;metrics();history.unshift({wpm:Number($('#wpm').textContent),accuracy:attempts?Math.round((attempts-mistakes)/attempts*100):100,seconds:Math.floor((Date.now()-started)/1000),date:Date.now()});history=history.slice(0,100);save('pt-history',history);renderHistory();}render()}
document.addEventListener('keydown',e=>{
 if(e.target.closest('.settings-panel'))return;
 const freeTarget=e.target===$('#freeinput');
 const control=e.target.closest('button,select,input,textarea')&&e.target!==$('#mobile')&&!freeTarget;
 if(control)return;
 keys.get(e.code)?.classList.add('pressed');
 if(freestyle){if(freeTarget&&e.key==='Backspace'&&((platform==='mac'&&(e.altKey||e.metaKey))||(platform==='win'&&e.ctrlKey))){e.preventDefault();deleteFree(e)}return}
 if(e.key==='Backspace'){
  if(e.ctrlKey||e.metaKey||e.altKey){
   if(platform==='mac'&&e.metaKey){e.preventDefault();deletePractice('line')}
   else if((platform==='mac'&&e.altKey)||(platform==='win'&&e.ctrlKey)){e.preventDefault();deletePractice('word')}
   return;
  }
  e.preventDefault();deletePractice('character');return;
 }
 if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
 if(e.key==='Enter'){e.preventDefault();inputChar('\n')}else if(e.key.length===1){e.preventDefault();inputChar(e.key)}
});document.addEventListener('keyup',e=>keys.get(e.code)?.classList.remove('pressed'));window.addEventListener('blur',()=>keys.forEach(k=>k.classList.remove('pressed')));$('#mobile').addEventListener('input',e=>{if(e.inputType==='deleteContentBackward'){if(!finished){typed=typed.slice(0,-1);render()}}else if(e.data)for(const c of e.data)inputChar(c);e.target.value=''});$('#mobile').addEventListener('paste',e=>e.preventDefault());setInterval(()=>{if((freestyle&&freeStarted)||(!freestyle&&started&&!finished))metrics()},1000);renderHistory();render();

for(const [id,side] of [['history-shortcut','history'],['settings','navigation']]){const button=$('#'+id);function setCollapsed(collapsed){document.body.classList.toggle(side+'-collapsed',collapsed);button.setAttribute('aria-expanded',String(!collapsed));save('pt-'+side+'-collapsed',collapsed)}setCollapsed(safeGet('pt-'+side+'-collapsed',true));button.onclick=()=>setCollapsed(!document.body.classList.contains(side+'-collapsed'))}

// Editing uses rendered line positions so Command–Backspace respects wrapping.
function previousWord(value,end){const prefix=value.slice(0,end);const match=prefix.match(/(?:[\p{L}\p{N}_]+|[^\p{L}\p{N}_\s]+)\s*$|\s+$/u);return match?end-match[0].length:0}
function visualLineStart(value,end,element){
 if(!end)return 0;
 const style=getComputedStyle(element),mirror=document.createElement('div');
 Object.assign(mirror.style,{position:'fixed',left:'-100000px',top:'0',visibility:'hidden',width:element.clientWidth+'px',boxSizing:'border-box',font:style.font,letterSpacing:style.letterSpacing,lineHeight:style.lineHeight,padding:style.padding,whiteSpace:'pre-wrap',overflowWrap:'break-word',wordBreak:style.wordBreak});
 const chars=Array.from(value.slice(0,end));let offset=0;
 for(const character of chars){const span=document.createElement('span');span.textContent=character;span.dataset.index=offset;offset+=character.length;mirror.append(span)}
 const caret=document.createElement('span');caret.textContent='\u200b';mirror.append(caret);document.body.append(mirror);
 const top=caret.getBoundingClientRect().top;let start=end;
 for(let i=mirror.children.length-2;i>=0;i--){const span=mirror.children[i];if(span.textContent==='\n'||Math.abs(span.getBoundingClientRect().top-top)>2)break;start=Number(span.dataset.index)}
 mirror.remove();return start;
}
function deletePractice(kind){if(finished)return;let start=typed.length;if(kind==='word')start=previousWord(typed,start);else if(kind==='line'){
 const spans=$('#paragraph').children;if(start){const next=spans[start]||spans[start-1],top=next.offsetTop;while(start>0&&spans[start-1].offsetTop===top)start--}
 }else start=Math.max(0,start-1);typed=typed.slice(0,start);render()}
function deleteFree(event){const input=$('#freeinput'),end=input.selectionEnd;let start=input.selectionStart;if(start===end)start=platform==='mac'&&event.metaKey?visualLineStart(input.value,end,input):previousWord(input.value,end);input.setRangeText('',start,end,'end');freeDraft=input.value;metrics()}
platform=safeGet('pt-platform',/Mac|iPhone|iPad/.test(navigator.platform)?'mac':'win');
function updatePlatform(){const mac=platform==='mac';$('#platform').textContent=mac?'Mac':'Win';$('#platform').setAttribute('aria-label','Keyboard shortcuts: '+(mac?'Mac. Switch to Windows':'Windows. Switch to Mac'));for(const [code,label] of [['AltLeft',mac?'opt':'win'],['MetaLeft',mac?'cmd':'alt'],['MetaRight',mac?'cmd':'alt'],['AltRight',mac?'opt':'ctrl']])keys.get(code).textContent=keyboardModel==='macbook'?({AltLeft:'option',MetaLeft:'command',MetaRight:'command',AltRight:'option'})[code]:label;save('pt-platform',platform)}
updatePlatform();$('#platform').onclick=()=>{platform=platform==='mac'?'win':'mac';updatePlatform()};
$('#freeinput').addEventListener('input',()=>{if(!freeStarted&&$('#freeinput').value)freeStarted=Date.now();freeDraft=$('#freeinput').value;metrics()});
$('#freestyle').onclick=()=>{freestyle=!freestyle;document.body.classList.toggle('freestyle',freestyle);$('#freestyle').setAttribute('aria-pressed',String(freestyle));$('#paragraph').hidden=freestyle;$('#mobile').hidden=freestyle;$('#freeinput').hidden=!freestyle;$('#prev').disabled=freestyle||page===0;$('#next').disabled=freestyle||page===paragraphs.length-1;$('#page').hidden=freestyle;$('.progress').hidden=freestyle;$('#practice').setAttribute('aria-label',freestyle?'Freestyle typing area':'Typing practice. Type the displayed paragraph.');if(freestyle){$('#freeinput').value=freeDraft;$('#freeinput').focus()}else{$('#mobile').focus()}render()};

$('#model').onchange=()=>{keyboardModel=$('#model').value;save('pt-keyboard',keyboardModel);if(keyboardModel==='macbook')platform='mac';buildKeyboard();updatePlatform();hint()};
