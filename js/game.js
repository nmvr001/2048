// let board = [
//   2,4,2,4,
//   4,2,4,2,
//   2,8,2,4,
//   8,2,4,2
// ]; // No more possible moves / Game over scenario -Reach End game

// let board = [
//   512,512,512,512,
//   0,0,0,0,
//   0,0,0,0,
//   0,0,0,0
// ]; // Reach 2048 tile in 2 moves

// let board = [
//   0,0,0,0,
//   0,0,0,0,
//   0,0,0,0,
//   0,0,0,0
// ]; // 1D array - regular game

// Game State GLOBAL VARIABLES

  // Array function
  const defaultState = () => ({ // This is a function that returns a fresh game state object.
    board: [
      0,0,0,0,
      0,0,0,0,
      0,0,0,0,
      0,0,0,0
    ],
    hasWon: false,
    gameEnded: false,
    isGameStarted: false,
    currentScore: 0,
    highestTile: 0,
    moves: 0,
    lastMergedRows: [] // last merged tiles or last merged index numbers
  });

  const TILE_SPAWN_DELAY = 150;

  let gameState = defaultState(); // initialize - This calls the function and assigns the result to gameState.
  let bestScore = Number(localStorage.getItem("bestScore")) || 0; // Get Highest score from local storage if available
// Game State GLOBAL VARIABLES

// DOM ELEMENT REFERENCES
  // Initialize score elements from DOM
  const currentScoreElement = document.getElementById("currentScore");
  const bestScoreElement = document.getElementById("bestScore");
  const highestTileElement = document.getElementById("highestTile");
  const movesElement = document.getElementById("Moves");
  const actionBtnElement = document.getElementById("actionButton");
  const boardGridElement = document.querySelector(".board-grid");
  const gameEndStatusElement = document.querySelector("#gameEndStatus");

  const tiles = document.querySelectorAll(".tile"); // Render the board by updating the text content of each tile
// DOM ELEMENT REFERENCES

// INITIAL UI SETUP
  currentScoreElement.innerText = gameState.currentScore;
  highestTileElement.innerText = gameState.highestTile;
  movesElement.innerText = gameState.moves;
  bestScoreElement.innerText = bestScore;
  actionBtnElement.textContent = "Start";
// INITIAL UI SETUP

// Map board array values with the board cells on UI
function renderBoard() {

  tiles.forEach((tile, index) => {
    let value = gameState.board[index];
    
    // console.log("tile:", tile); returns <div class="tile"></div> or <div class="tile"><img src="./images/2.jpg" class="tile-img"></div>(after .innerHTML from below line)

    if (value === 0) { tile.innerHTML = ""; } // .contextArea - Treats everything as plain text ::: <b>hi</b> - is rendered as same in html where .innerHTML will render it as bold hi
    else { tile.innerHTML = `<img src="./images/${value}.jpg" class="tile-img">`; }

    if (gameState.lastMergedRows.includes(index)) {

      // Animation(Add and Remove) for merged tiles
      tile.classList.add("tile-merge");
      tile.addEventListener("animationend", () => {
        tile.classList.remove("tile-merge");
      }, { once: true });

      console.log("tile-merge animation triggered");
    }
    
  });
  console.log("Rendered UI board based on the contents of board array");
}

// Add a random tile (or 2/4 number) to an empty spot on the board
function addRandomTile() {
  console.log("Called addRandomTile Function");

  // Add a tile only if there is an empty cell available
  if (gameState.board.includes(0)) {

    let emptyTiles = [];

    // get all empty(0) indexes from board Array
    gameState.board.forEach((value, index) => {
      if (value === 0) {
        emptyTiles.push(index);gameState.board.includes(0)
      }
    });

    // Select a random index to insert a new tile

    let randomIndex = emptyTiles[Math.floor(Math.random() * emptyTiles.length)];

    gameState.board[randomIndex] = Math.random() < 0.9 ? 2 : 4;

    // Animation(Add and Remove) for newly added tile
    tiles[randomIndex].classList.add("tile-new");
    tiles[randomIndex].addEventListener("animationend", () => {
      tiles[randomIndex].classList.remove("tile-new"); // clean up so it can fire again next time
    }, { once: true });

    console.log("Called addRandomTile Function and added an new default tile (2/4)");

  } else {
    console.log("Called addRandomTile Function but all tiles are full");
  }
}

// Checks if possible combinations or moves are present
function canMove() {
  console.log("Called canMove Function and Checking if any valid moves or merges are available...");

  // If any cell is empty - Exists directly out of function even if one of the tile is empty or 0
  if (gameState.board.includes(0)) {
    console.log("empty cells present/available");
    return true
  };

  // Comes here only if all the tiles are filled and non-zero  

  // Check horizontal merges
  for (let i = 0; i < 16; i += 4) { // Rows

    for (let j = 0; j < 3; j++) { // Elements in each row

      if (gameState.board[i + j] === gameState.board[i + j + 1]) { //consecutive(Side by side) elements 
        console.log("horizontal merges possible");
        return true;
      }
    }
  }

  // Check vertical merges
  for (let col = 0; col < 4; col++) {  // Columns

    for (let row = 0; row < 3; row++) { // Elements in each column

      if (gameState.board[row * 4 + col] === gameState.board[(row + 1) * 4 + col]) { //consecutive(up and down) elements 
        console.log("Vertical merges possible");
        return true;
      }
    }
  }

  // No Empty cells and no moves left / no tile combinations present
  console.log("no empty cells present");
  return false;
}

// Reverse Rows
function reverseRows() { // From whole board array > get 4 Elements each time (A row) > reverse them > insert them into the board array > repeat this 4 times(Since 4 rows)
  console.log( "<<>>Function - Reverse Rows  Triggered" );

  // Reverse each row of the board --> write the reversed rows back into board array
  for (let i = 0; i < gameState.board.length; i += 4) {

    let row = gameState.board.slice(i, i + 4); // Extract each row (4 elements) from the board
    row.reverse(); // Reverse the order of the row

    // Copy the reversed row back into the original board array
    for (let j = 0; j < 4; j ++) {
        gameState.board[i + j] = row[j];
    }
  }
}

// Reverse a single index back to original position - used in move right left up down functions
function reverseIndex(index) {
  console.log("reverseindex fn triggered");
  let row = Math.floor(index / 4);  // which row
  let col = index % 4;              // which col
  let reversedCol = 3 - col;        // mirror the column
  return row * 4 + reversedCol; //reversed index
}

// Transpose a single index back to original position - used in move right left up down functions
function transposeIndex(index) {
  let row = Math.floor(index / 4);
  let col = index % 4; // Remainder
  return col * 4 + row;  // swap row and col index
}

// Transose  board array - used in move right left up down functions
function transpose() {
  console.log( "<<>>Function - Transpose  Triggered" );

  let newBoard = [...gameState.board]; // copy current board

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      gameState.board[r * 4 + c] = newBoard[c * 4 + r];
    }
  }
}

//Merge tiles and Move left Fucntion is Handled here
function moveLeft() {
  console.log( "<<>>Function - Move Left  Triggered" );

  // get each row --> remove zeroes --> merge same elements --> fill zeroes at the end to fill empty cells
  for (let i = 0; i < gameState.board.length; i += 4) { //Row

    let row = gameState.board.slice(i, i + 4); // Get all elements from current row
    let newRow = row.filter(value => value !== 0); // Remove zeros

    //Merge tiles
    for (let j = 0; j < newRow.length - 1; j++) { // Row elements or column number //No of merges or comparisions are 1 less than the no of elements present in the row

      if(newRow[j] === newRow[j+1]) { //compare consecutive elements

        newRow[j] *= 2; // Merge same tiles

        gameState.currentScore += newRow[j]; // update current score

        gameState.lastMergedRows.push(i + j); // store indexes of merged rows

        // Update Score html element based on the current score
        currentScoreElement.innerText = gameState.currentScore;
        
        newRow.splice(j + 1, 1); // remove merged tile
        // j++; 

        // Update best score
        if (gameState.currentScore > bestScore) {
          console.log("Best score updated from " + String(bestScore) + " to " + String(gameState.currentScore));
          bestScore = gameState.currentScore;
          localStorage.setItem("bestScore", bestScore);
          console.log( "updated new best score in local storage" );
          bestScoreElement.innerText = bestScore;
        }
      }
    }

    // fill zeros at the end of each row of newRow to make length of each row back to 4
    while (newRow.length < 4) {
      newRow.push(0);
    }

    // Write new row back to board
    for (let j = 0; j < 4; j ++) {
      gameState.board[i+j] = newRow[j];
    }

  }
}

function moveRight() {
  // Score update and merge logic handled inside moveLeft
  // Reverse the board --> move left --> reverse the board
  reverseRows();   // Reverse each row so a right move can be treated as a left move
  moveLeft();      // Apply the existing left-move logic (merge + shift tiles)
  reverseRows();   // Reverse rows again to restore the board orientation

  // translate indices back from reversed space
  gameState.lastMergedRows = gameState.lastMergedRows.map(reverseIndex); // check the README document for explanation
  console.log("gameState.lastMergedRows after :", gameState.lastMergedRows);
}

function moveTop() {
  // Score update and merge logic handled inside moveLeft
  // Transpose the board, move left, then transpose back
  console.log( "<<>>Function - Move Top  Triggered" );
  transpose();
  moveLeft();
  transpose();

  // translate indices back from transposed space 
  gameState.lastMergedRows = gameState.lastMergedRows.map(transposeIndex);
}

function moveBottom() {
  // Score update and merge logic handled inside moveLeft
  // Transpose the board, move right(Reverse , Move left , Reverse), then transpose back
  console.log( "<<>>Function - Move Bottom  Triggered" );
  transpose();
  reverseRows();
  moveLeft();
  reverseRows();
  transpose();

  // moveBottom = transpose + moveRight, so: reverse first, then transpose 
  gameState.lastMergedRows = gameState.lastMergedRows.map(reverseIndex); 
  gameState.lastMergedRows = gameState.lastMergedRows.map(transposeIndex);
}

// Listen for key presses to move the tiles
document.addEventListener("keydown", handleKey); //calls handleKey function on key down event

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
} 

async function handlePostMove(previousBoard) { 

  let boardChanged = gameState.board.some((value, index) => value !== previousBoard[index]);

  if (boardChanged) { //When board changed

    console.log( "Board updated" );

    //Update the  highest tile value
    gameState.highestTile = Math.max(...gameState.board); 
    highestTileElement.innerText = gameState.highestTile;
    gameState.moves++; 
    movesElement.innerText = gameState.moves;
    
    playMergeSound();
    renderBoard();
    await sleep(TILE_SPAWN_DELAY);
    addRandomTile();
    renderBoard();
  }

  if (!boardChanged) {  // When board is not changed
    // Shake the board effect
    boardGridElement.classList.add("shake");
    
    boardGridElement.addEventListener("animationend", () => {
      boardGridElement.classList.remove("shake");  // clean up so it can fire again next time
    }, { once: true });
  }

  if (!gameState.hasWon && gameState.board.includes(2048)) {
    console.log("2048 tile reached, game won.....");
    gameState.hasWon = true;
    gameState.gameEnded = true;
    playGameWonSound();
    showGameStatus("gameWon");
  }

  if (!canMove() && !gameState.gameEnded) {
    console.log("No possible moves, Game over.....");
    playGameOverSound();
    gameState.gameEnded = true;
    showGameStatus("gameOver");
  }

  // Shared — runs for both win and game over
  if (gameState.gameEnded) {
    gameState.isGameStarted = false;
    actionBtnElement.textContent = "Play Again";
    actionBtnElement.classList.remove("startButton", "restartButton", "replayButton");
    actionBtnElement.classList.add("replayButton");
    gameEndStatusElement.textContent = `You scored ${gameState.currentScore} in ${gameState.moves} moves with max tile ${gameState.highestTile}`;
  }
}

// Handle keyboard arrow key presses and perform the corresponding tile move
async function handleKey(e) {

  console.log("handleKey function triggered");

  if (gameState.gameEnded) return;

  if (!gameState.isGameStarted) {
    console.log("game not yet started, key press doesn't work");
    return;
  }

  if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) {
    e.preventDefault();
  }

  let previousBoard = [...gameState.board]; //Store the Start of board before performing a merge or shift of tiles

  console.log( e.key + " : Key pressed");

  gameState.lastMergedRows = [];

  if (e.key === "ArrowLeft") moveLeft();
  else if (e.key === "ArrowRight") moveRight();
  else if (e.key === "ArrowUp") moveTop();
  else if (e.key === "ArrowDown") moveBottom();

  await handlePostMove(previousBoard);

}

document.addEventListener("click", function (e) {

  if (e.target.id === "actionButton") {

    gameState = defaultState();
    currentScoreElement.innerText = gameState.currentScore; //  reset current score to 0
    highestTileElement.innerText = gameState.highestTile; //  reset highest tile to 0
    movesElement.innerText = gameState.moves; //  reset moves to 0

    gameState.isGameStarted = true;
    playStartGameSound();
    renderBoard();
    addRandomTile();
    addRandomTile();
    renderBoard();
    
    actionBtnElement.textContent = "Restart"; 
    actionBtnElement.classList.remove("startButton", "restartButton", "replayButton");
    actionBtnElement.classList.add("resetButton"); 
  }
});

// <<<<<<<< Audio Playbacks >>>>>>>>>
  // for Tile merging
  const mergeSound = new Audio("./audio_files/mixkit-tile-merge.wav"); // Create a new Audio object, passing the file path to the constructor
  mergeSound.preload = "auto"; //This loads the audio early, so when the merge happens the sound is instant.

  function playMergeSound() {
    console.log( "<<>>Function - Play Tile Merge sound Triggered" );
    mergeSound.currentTime = 0;
    mergeSound.play();
  }

  // for Game start
  const gameStartSound = new Audio("./audio_files/foxboytails-game-start.mp3");
  gameStartSound.preload = "auto";

  function playStartGameSound() {
    console.log( "<<>>Function - Play Start game sound Triggered" );
    gameStartSound.currentTime = 0;
    gameStartSound.play();
  }

  // for Game Won
  const gameWonSound = new Audio("./audio_files/mixkit-game-level-completed.wav");
  gameWonSound.preload = "auto";

  function playGameWonSound() {
    console.log( "<<>>Function - Play game won sound  Triggered" );
    gameWonSound.currentTime = 0;
    gameWonSound.play();
  }

  // for Game Over
  const gameOverSound = new Audio("./audio_files/tuomas-losing-game.mp3");
  gameOverSound.preload = "auto";

  function playGameOverSound() {
    console.log( "<<>>Function - Play game over sound  Triggered" );
    gameOverSound.currentTime = 0;
    gameOverSound.play();
  }
// <<<<<<<< Audio Playbacks >>>>>>>>>

//  Game Over and Game Won Pop Up:

function showGameStatus(gameStatus) {

  console.log("<<<<<<<<>>>>>>>>>>>>>>triggering pop up function ")

  let overlay = document.getElementById("overlay");
  let message = document.getElementById("gameMessage");

  if(gameStatus === "gameWon") {message.innerText =  "You Win!";}
  if(gameStatus === "gameOver") {message.innerText =  "Game Over!";}
  
  overlay.classList.remove("hidden");
}

function closePopUp() {
  document.getElementById("overlay").classList.add("hidden");
}

// document.getElementById("overlay").addEventListener("click", function(e) {
//   if (e.target.id === "overlay") {
//     this.classList.add("hidden");
//   }
// });

// Mobile Swipe interaction

// Touch / Swipe Support
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX; // record finger start X position
  touchStartY = e.touches[0].clientY; // record finger start Y position
  console.log("press hand - triggered");
}, { passive: false });  // ← passive: false is required to allow preventDefault

document.addEventListener("touchmove", (e) => {
  e.preventDefault();  // ← blocks scroll, pull-to-refresh, and screen movement during swipe
}, { passive: false });  // ← passive: false required here too

document.addEventListener("touchend", (e) => {
  console.log("removed hand - triggered");

  let dx = e.changedTouches[0].clientX - touchStartX;  // horizontal distance travelled
  let dy = e.changedTouches[0].clientY - touchStartY;  // vertical distance travelled

  // math.abs() - It returns the absolute value of a number ➡️ Meaning: distance from 0 (always positive)
  if (Math.abs(dx) < 20 && Math.abs(dy) < 20) { // ignore tap (too small to be a swipe)
    console.log("ignore tap (too small to be a swipe)");
    return; 
  } else {
    handleSwipe (dx,dy);
  }
});

async function handleSwipe (dx,dy) {

  console.log("<<<>>> FUNCTION - Handle swipe triggered");

  if (gameState.gameEnded) return;

  if (!gameState.isGameStarted) {
    console.log("game not yet started key press doesn't work");
    return;
  }

  let previousBoard = [...gameState.board]; //Store the Start of board before performing a merge or shift of tiles

  gameState.lastMergedRows = [];

  if (Math.abs(dx) > Math.abs(dy)) {
    // Horizontal swipe
    dx > 0 ? moveRight() : moveLeft();
    console.log("Horizontal swipe triggered");
  } else {
    // Vertical swipe
    dy > 0 ? moveBottom() : moveTop();
    console.log("Vertical swipe triggered");
  }
  
  await handlePostMove(previousBoard);
}
