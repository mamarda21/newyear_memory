
import MemoryCard from "./MemoryCard";

function GameBoard({
  cards,
  flippedCards,
  matchedPairs,
  onCardClick,
}) {
  return (
    <div className="game-board">

      {cards.map((card) => (
        <MemoryCard
          key={card.id}
          card={card}
          isFlipped={flippedCards.includes(card.id)}
          isMatched={matchedPairs.includes(card.pairId)}
          onClick={() => onCardClick(card)}
        />
      ))}

    </div>
  );
}

export default GameBoard;
