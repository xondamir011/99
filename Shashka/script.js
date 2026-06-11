  const board = document.getElementById("board");
   const statusDiv = document.getElementById("status");
    let selectedPiece = null;
     let playerTurn = true; // Sen boshlaysan

    function createBoard() {
       for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
         let cell = document.createElement("div");
         cell.classList.add("cell");
         if ((row + col) % 2 === 0) {
            cell.classList.add("white");
        } else {
          cell.classList.add("black");

           if (row < 3) {
             let piece = document.createElement("div");
             piece.classList.add("piece", "red");
            cell.appendChild(piece);
          }
            if (row > 4) {
              let piece = document.createElement("div");
             piece.classList.add("piece", "blue");
             cell.appendChild(piece);
            }
          }
          cell.addEventListener("click", () => handleClick(cell));
          board.appendChild(cell);
        }
      }
    }

    function getCell(row, col) {
      if (row < 0 , row > 7 , col < 0 || col > 7) return null;
      return board.children[row * 8 + col];
    }

    function handleClick(cell) {
      if (!playerTurn) return; // Kompyuter yurayotganda blok
      const piece = cell.querySelector(".piece");

      if (selectedPiece) {
        if (!piece && cell.classList.contains("black")) {
          const fromIndex = [...board.children].indexOf(selectedPiece.parentElement);
          const toIndex = [...board.children].indexOf(cell);
          const fromRow = Math.floor(fromIndex / 8), fromCol = fromIndex % 8;
          const toRow = Math.floor(toIndex / 8), toCol = toIndex % 8;

          if (isValidMove(selectedPiece, fromRow, fromCol, toRow, toCol)) {
            movePiece(selectedPiece, cell, fromRow, fromCol, toRow, toCol);
            selectedPiece.classList.remove("selected");
            selectedPiece = null;
            playerTurn = false;
            checkWinner();
            setTimeout(computerMove, 1000);
          }
        } else {
          selectedPiece.classList.remove("selected");
          selectedPiece = null;
        }
      } else {
        if (piece && piece.classList.contains("red")) {
          selectedPiece = piece;
          piece.classList.add("selected");
        }
      }
    }
    function isValidMove(piece, fromRow, fromCol, toRow, toCol) {
      const dr = toRow - fromRow;
      const dc = toCol - fromCol;

      if (Math.abs(dr) === 1 && Math.abs(dc) === 1) {
        return true; // oddiy yurish
}
      if (Math.abs(dr) === 2 && Math.abs(dc) === 2) {
        const midRow = (fromRow + toRow) / 2;
        const midCol = (fromCol + toCol) / 2;
        const midCell = getCell(midRow, midCol);
        const enemy = midCell.querySelector(".piece.blue");
        if (enemy) {
          midCell.innerHTML = ""; // yeyildi
          return true;
        }
      }
      return false;
    }

    function movePiece(piece, cell, fromRow, fromCol, toRow, toCol) {
      cell.appendChild(piece);
    }
function canCapture(piece, row, col) {
  const directions = [
    [-1, -1], [-1, 1], // chap-yuqori, o'ng-yuqori      
    [1, -1], [1, 1]    // chap-past, o'ng-past
  ];

  let captures = [];

  directions.forEach(dir => {
    const [dr, dc] = dir;
    const enemyRow = row + dr;
    const enemyCol = col + dc;
    const jumpRow = row + dr * 2;
    const jumpCol = col + dc * 2;

    // doska ichida bo'lishini tekshiramiz
    if (
      jumpRow >= 0 && jumpRow < 8 &&
      jumpCol >= 0 && jumpCol < 8
    ) {
      const enemyCell = getCell(enemyRow, enemyCol);
      const jumpCell = getCell(jumpRow, jumpCol);

      // agar o'rtada raqib bo'lsa va keyingi katak bo'sh bo'lsa
      if (
        enemyCell && jumpCell &&
        enemyCell.querySelector(".piece.blue") && // ko‘k raqib
        jumpCell.innerHTML === ""
      ) {
        captures.push({ 
          enemyRow, enemyCol, 
          jumpRow, jumpCol 
        });
      }
    }
  });

  return captures;
}

function makeCapture(piece, row, col) {
  let moves = canCapture(piece, row, col);

  if (moves.length > 0) {
    // faqat birinchi variantni tanlaymiz (soddaroq qilish uchun)
    let move = moves[0];

    // raqibni o'chirish
    const enemyCell = getCell(move.enemyRow, move.enemyCol);
    enemyCell.innerHTML = "";

    // toshni yangi joyga qo‘yish
    const currentCell = getCell(row, col);
    currentCell.innerHTML = "";
    const jumpCell = getCell(move.jumpRow, move.jumpCol);
    jumpCell.appendChild(piece);

    // rekursiya → yana yeyish mumkinligini tekshir
    makeCapture(piece, move.jumpRow, move.jumpCol);
  }
}
    function computerMove() {
      const bluePieces = [...document.querySelectorAll(".piece.blue")];
      const moves = [];

      bluePieces.forEach(piece => {
        const cell = piece.parentElement;
        const index = [...board.children].indexOf(cell);
        const row = Math.floor(index / 8);
        const col = index % 8;

        const dirs = [[-1, -1], [-1, 1]]; // yuqoriga yuradi
        dirs.forEach(([dr, dc]) => {
          const newRow = row + dr;
          const newCol = col + dc;
          const jumpRow = row + dr * 2;
          const jumpCol = col + dc * 2;

          // oddiy yurish
          const newCell = getCell(newRow, newCol);
          if (newCell && !newCell.querySelector(".piece") && newCell.classList.contains("black")) {
            moves.push({ piece, toCell: newCell });
          }

          // yeyish
          const jumpCell = getCell(jumpRow, jumpCol);
          const midCell = getCell(newRow, newCol);
          if (
            jumpCell &&
            !jumpCell.querySelector(".piece") &&
            midCell.querySelector(".piece.red")
          ) {
            moves.push({ piece, toCell: jumpCell, eat: midCell });
          }
        });
      });

      if (moves.length > 0) {
        const move = moves[Math.floor(Math.random() * moves.length)];
        if (move.eat) move.eat.innerHTML = ""; // yeyish
        move.toCell.appendChild(move.piece);
      }

      playerTurn = true;
      checkWinner();
    }
    
  function checkWinner() {
   const reds = document.querySelectorAll(".piece.red");
   const blues = document.querySelectorAll(".piece.blue");
   const winnerDiv = document.getElementById("winner");

  if (reds.length === 0) {
    winnerDiv.innerText = "🏆 Ko'klar yutdi!";
  }
  if (blues.length === 0) {
    winnerDiv.innerText = "🏆 Qizillar yutdi!";
  }
} 
  createBoard();