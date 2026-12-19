
import { useState, useEffect, useRef } from "react";

import { cardData } from "./data/cards";

import Header from "./components/Header";
import StatsPanel from "./components/StatsPanel";
import GameBoard from "./components/GameBoard";

function shuffleCards(cards) {
  const shuffled = [...cards];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i],
    ];
  }

  return shuffled;
}

function App() {
  const [cards, setCards] = useState(() =>
    shuffleCards(cardData)
  );

  const [flippedCards, setFlippedCards] = useState([]);

  const [matchedPairs, setMatchedPairs] = useState([]);

  const [moves, setMoves] = useState(0);

  const [time, setTime] = useState(0);

  const [isLocked, setIsLocked] = useState(false);

  const timerRef = useRef(null);

  const timeoutRef = useRef(null);

  const totalPairs = cardData.length / 2;

  const pairsFound = matchedPairs.length;

  const isGameWon = pairsFound === totalPairs;

  // TIMER

  const startTimer = () => {
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  // CARD CLICK

  const handleCardClick = (selectedCard) => {
    if (isLocked) return;

    if (flippedCards.includes(selectedCard.id)) return;

    if (matchedPairs.includes(selectedCard.pairId)) return;

    startTimer();

    if (flippedCards.length === 0) {
      setFlippedCards([selectedCard.id]);
      return;
    }

    const firstCard = cards.find(
      (card) => card.id === flippedCards[0]
    );

    setFlippedCards((prev) => [
      ...prev,
      selectedCard.id,
    ]);

    setMoves((prev) => prev + 1);

    setIsLocked(true);

    // CHECK MATCH

    if (firstCard.pairId === selectedCard.pairId) {
      setMatchedPairs((prev) => [
        ...prev,
        selectedCard.pairId,
      ]);

      setFlippedCards([]);
      setIsLocked(false);

    } else {
      timeoutRef.current = setTimeout(() => {
        setFlippedCards([]);
        setIsLocked(false);
        timeoutRef.current = null;
      }, 850);
    }
  };

  // STOP TIMER WHEN GAME IS WON

  useEffect(() => {
    if (isGameWon) {
      stopTimer();
    }
  }, [isGameWon]);

  // NEW GAME

  const startNewGame = () => {
    stopTimer();

    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;

    setCards(shuffleCards(cardData));
    setFlippedCards([]);
    setMatchedPairs([]);
    setMoves(0);
    setTime(0);
    setIsLocked(false);
  };

  // CLEANUP

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <main className="app-container">

      <div className="snow-decoration">❄</div>

      <Header />

      <StatsPanel
        time={time}
        moves={moves}
        pairsFound={pairsFound}
        totalPairs={totalPairs}
      />

      <GameBoard
        cards={cards}
        flippedCards={flippedCards}
        matchedPairs={matchedPairs}
        onCardClick={handleCardClick}
      />

      {isGameWon && (
        <div className="win-message">
          <h2>🎉 Congratulations!</h2>

          <p>
            You found all the pairs!
          </p>

          <p>
            Your time: {Math.floor(time / 60)
              .toString()
              .padStart(2, "0")}:
            {(time % 60).toString().padStart(2, "0")}
          </p>

          <p>Moves: {moves}</p>
        </div>
      )}

      <button
        className="new-game-button"
        onClick={startNewGame}
      >
        ↻ New Game
      </button>

      <footer className="footer">
        Made with ❄️ for the New Year
      </footer>

    </main>
  );
}

export default App;
