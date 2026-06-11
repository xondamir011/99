/* ---------- utils ---------- */
const ranks = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const suits = ['♠','♥','♦','♣'];
function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]] } return arr; }
function colorOf(s){ return (s==='♥' || s==='♦') ? 'red' : 'black'; }
function rankValue(r){ return ranks.indexOf(r)+1; }

/* ---------- DOM refs ---------- */
const stockEl = document.getElementById('stock');
const wasteEl = document.getElementById('waste');
const tableauEl = document.getElementById('tableau');
const foundationsEl = document.getElementById('foundations');
const movesEl = document.getElementById('moves');
const msgEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');
let deck = [], stock = [], waste = [], tableau = [], foundations = { '♠':[], '♥':[], '♦':[], '♣':[] }, moves = 0;

/* ---------- create deck ---------- */
function createDeck(){
  const d = [];
  suits.forEach(s=>{
    ranks.forEach(r=>{
      d.push({suit:s,rank:r,color:colorOf(s),faceUp:false,id: s+r });
    });
  });
  return d;
}

/* ---------- render helpers ---------- */
function makeCardEl(card){
  const el = document.createElement('div');
  el.className = 'card' + (card.faceUp ? '' : ' back') + (card.color==='red' ? ' red' : '');
  el.dataset.id = card.id;
  el.dataset.suit = card.suit;
  el.dataset.rank = card.rank;
  el.dataset.face = card.faceUp ? '1' : '0';
  el.innerHTML = ` card.faceUp ? <div class="small">${card.suit}</div><div class="rank">${card.rank}</div><div class="suit">${card.suit}</div> : <div class="small">♠</div><div class="rank">?</div><div class="suit">♣</div>`;
  el.style.zIndex = 1;
  return el;
}

/* ---------- deal ---------- */
function deal(){
  deck = shuffle(createDeck());
  tableau = [];
  foundations = {'♠':[],'♥':[],'♦':[],'♣':[]};
  waste = [];
  stock = [];

  // clear DOM
  tableauEl.innerHTML = '';
  wasteEl.innerHTML = '';
  stockEl.innerHTML = '';
  foundationsEl.querySelectorAll('.pile').forEach(p=>p.innerHTML='');

  // tableau: 7 columns with increasing counts
  for(let c=0;c<7;c++){
    const col = [];
    for(let i=0;i<=c;i++){
      const card = deck.pop();
      card.faceUp = (i===c);
      col.push(card);
    }
    tableau.push(col);
  }

  // remaining to stock
  stock = deck.map(c => ({...c, faceUp:false}));
  deck = [];
  moves = 0;
  updateMoves();
  renderAll();
  msg('');
}

/* ---------- render all piles ---------- */
function renderAll(){
  // stock
  stockEl.innerHTML = `stock.length ? <div style="text-align:center;color:#bcd">${stock.length}</div> : <div style="text-align:center;color:#bcd;opacity:.6">Empty</div>`;
  // waste
  wasteEl.innerHTML = '';
  if(waste.length){
    const top = makeCardEl(waste[waste.length-1]);
    top.style.position='static';
    wasteEl.appendChild(top);
  }

  // foundations
  Array.from(foundationsEl.children).forEach((pileEl, idx) => {
    const suit = pileEl.dataset.suit;
    pileEl.innerHTML = '';
    const arr = foundations[suit];
    if(arr.length){
      const top = arr[arr.length-1];
      const el = makeCardEl({ ...top, faceUp:true });
      el.style.position='static';
      pileEl.appendChild(el);
    } else {
      pileEl.innerHTML = `<div style="color:#9aa">(${suit})</div>`;
    }
  });

  // tableau columns
  tableauEl.innerHTML = '';
  tableau.forEach((col, idx) => {
    const colWrap = document.createElement('div');
    colWrap.className = 'col';
    colWrap.dataset.col = idx;
    col.forEach((card, i) => {
      const el = makeCardEl(card);
      el.style.top = (i*28) + 'px';
      el.style.position = 'absolute';
      el.dataset.col = idx;
      colWrap.appendChild(el);
    });
    // allow dropping on empty col
    tableauEl.appendChild(colWrap);
  });

  // add listeners for interactive behavior
  addInteractivity();
}

/* ---------- interactions: stock click ---------- */
stockEl.addEventListener('click', () => {
  if(stock.length){
    const c = stock.pop();
    c.faceUp = true;
    waste.push(c);
  } else {
    // recycle waste -> stock
    stock = waste.splice(0).map(c=>({...c, faceUp:false})).reverse();
  }
  moves++; updateMoves();
  renderAll();
});

/* ---------- helper: valid moves ---------- */
function canStackOnto(cardMoving, targetTopCard){
  // if targetTopCard is undefined -> moving to empty tableau column: only if cardMoving.rank === 'K'
  if(!targetTopCard) return rankValue(cardMoving.rank) === 13; // K
  // else alternate color and rank one less
  return (colorOf(cardMoving.suit) !== colorOf(targetTopCard.suit)) && (rankValue(cardMoving.rank) === rankValue(targetTopCard.rank)-1);
  }
function canMoveToFoundation(card, foundationSuit){
  if(card.suit !== foundationSuit) return false;
  const arr = foundations[foundationSuit];
  if(arr.length === 0) return card.rank === 'A';
  const top = arr[arr.length-1];
  return rankValue(card.rank) === rankValue(top.rank)+1;
}

/* ---------- drag & drop (pointer events) ---------- */
let dragData = null;

function addInteractivity(){
  // make all faceUp cards draggable
  document.querySelectorAll('.col .card, #waste .card').forEach(cardEl => {
    const face = cardEl.dataset.face === '1';
    if(!face) return;
    cardEl.removeEventListener('pointerdown', onPointerDown);
    cardEl.addEventListener('pointerdown', onPointerDown);
  });

  // drop zones: tableau columns and foundations
  document.querySelectorAll('.col').forEach(colEl => {
    colEl.removeEventListener('pointerup', onPointerUp);
    colEl.addEventListener('pointerup', onPointerUp);
  });
  foundationsEl.querySelectorAll('.pile').forEach(f => {
    f.removeEventListener('pointerup', onPointerUpFoundation);
    f.addEventListener('pointerup', onPointerUpFoundation);
  });
}

function onPointerDown(e){
  e.preventDefault();
  const el = e.currentTarget;
  // determine stack being moved (all cards below this in column)
  const colIdx = +el.dataset.col;
  const colArr = tableau[colIdx] || [];
  const cardId = el.dataset.id;
  const startIndex = colArr.findIndex(c => c.id === cardId);
  let movingStack = [];
  let source = {type:'tableau', col:colIdx, startIndex};
  if(startIndex === -1){
    // maybe waste
    if(waste.length && waste[waste.length-1].id === cardId){
      movingStack = [waste[waste.length-1]];
      source = {type:'waste'};
    } else return;
  } else {
    movingStack = colArr.slice(startIndex);
  }

  // create dragging element (clone)
  const dragEl = document.createElement('div');
  dragEl.style.position='fixed';
  dragEl.style.left = (e.pageX - 40) + 'px';
  dragEl.style.top = (e.pageY - 60) + 'px';
  dragEl.style.zIndex = 9999;
  dragEl.style.pointerEvents = 'none';
  draggingClone = dragEl;
  // render stacked visuals
  movingStack.forEach((c, idx) => {
    const ce = makeCardEl(c);
    ce.style.position='absolute';
    ce.style.left='0px';
    ce.style.top = (idx*28)+'px';
    ce.style.width = '120px';
    dragEl.appendChild(ce);
  });
  document.body.appendChild(dragEl);
  dragData = {movingStack, source, el:dragEl, offsetX: e.offsetX, offsetY: e.offsetY};

  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUpWindow);
  el.setPointerCapture(e.pointerId);
}

function onPointerMove(e){
  if(!dragData) return;
  dragData.el.style.left = (e.pageX - dragData.offsetX) + 'px';
  dragData.el.style.top = (e.pageY - dragData.offsetY) + 'px';
}

function onPointerUpWindow(e){
  if(!dragData) return;
  // determine drop target by elementFromPoint
  const dropEl = document.elementFromPoint(e.clientX, e.clientY);
  // find closest tableau column or foundation
  const colDrop = dropEl?.closest('.col');
  const foundationDrop = dropEl?.closest('#foundations .pile');

  let moved = false;

  if(colDrop){
    const targetColIdx = +colDrop.dataset.col;
    const targetCol = tableau[targetColIdx];
    const targetTop = targetCol[targetCol.length-1];
    const movingTop = dragData.movingStack[0]; // topmost of moving stack
    if(canStackOnto(movingTop, targetTop || undefined)){
      // perform move
      performMoveToTableau(dragData.source, targetColIdx);
      moved = true;
    }
  } else if(foundationDrop && dragData.movingStack.length === 1){
    const suit = foundationDrop.dataset.suit;
    const card = dragData.movingStack[0];
    if(canMoveToFoundation(card, suit)){
      performMoveToFoundation(dragData.source, suit);
      moved = true;
    }
  }

  // cleanup
  dragData.el.remove(); dragData = null;
  window.removeEventListener('pointermove', onPointerMove);
  window.removeEventListener('pointerup', onPointerUpWindow);
  renderAll();
  if(moved) { moves++; updateMoves(); }
  checkWin();
}
function onPointerUp(e){
  // used for column handlers if needed
}

function onPointerUpFoundation(e){
  // not used individually; handled in window pointerup
}

/* ---------- perform moves ---------- */
function performMoveToTableau(source, targetColIdx){
  if(source.type === 'tableau'){
    const {col, startIndex} = source;
    const moving = tableau[col].splice(startIndex);
    tableau[targetColIdx] = tableau[targetColIdx].concat(moving);
    // flip top of source if needed
    if(tableau[col].length && !tableau[col][tableau[col].length-1].faceUp){
      tableau[col][tableau[col].length-1].faceUp = true;
    }
  } else if(source.type === 'waste'){
    const card = waste.pop();
    tableau[targetColIdx].push(card);
  }
}

function performMoveToFoundation(source, suit){
  if(source.type === 'tableau'){
    const {col, startIndex} = source;
    const moving = tableau[col].splice(startIndex);
    if(moving.length === 1){
      foundations[suit].push(moving[0]);
    } else {
      // shouldn't happen - only single card to foundation
      tableau[col] = tableau[col].concat(moving); // revert
    }
    if(tableau[col].length && !tableau[col][tableau[col].length-1].faceUp){
      tableau[col][tableau[col].length-1].faceUp = true;
    }
  } else if(source.type === 'waste'){
    const card = waste.pop();
    foundations[suit].push(card);
  }
}

/* ---------- moves counter ---------- */
function updateMoves(){ movesEl.textContent = `Moves: ${moves};`}

/* ---------- check win ---------- */
function checkWin(){
  const total = Object.values(foundations).reduce((s,a)=>s+a.length,0);
  if(total === 52){
    msg('🎉 Congrats — You won!');
  }
}

function msg(text){ msgEl.textContent = text; }

/* ---------- start & restart ---------- */
restartBtn.addEventListener('click', () => deal());
deal();