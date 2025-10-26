import { useState } from "react";
import "./App.css";
import { Square } from "./components/Square.jsx";
import { Winner } from "./components/Winner.jsx";
import { checkWinner, checkEndGame } from "./logic/board.js";
import { TURNS } from "./Constants/constans";
import { Board } from "./components/Board.jsx";


function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState(TURNS.X);
  const [winner, setWinner] = useState(null);

  const resetGame = () =>{
    setBoard(Array(9).fill(null));
    setTurn(TURNS.X);
    setWinner(null)
  }

  const updateBoard = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;
    setTurn(newTurn);
    const newWinner = checkWinner(newBoard);
    if(newWinner){
      setWinner(newWinner)
    } else if (checkEndGame(newBoard)){
      setWinner(false)
    }

  };

  return (
    <main className="board">
      <h1>Tres en raya</h1>

      <Board board={board} updateBoard={updateBoard}></Board>

      <section className="turn">
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O}>{TURNS.O}</Square>
      </section>
      
      <Winner winner={winner} resetGame={resetGame}></Winner>
    
    </main>
  );
  
}

export default App;
