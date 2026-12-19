
function MemoryCard({ card, isFlipped, isMatched, onClick }) {
  return (
    <button
      className={`memory-card ${isFlipped ? "flipped" : ""} ${
        isMatched ? "matched" : ""
      }`}
      onClick={onClick}
      disabled={isMatched}
      aria-label={isFlipped ? card.name : "Hidden card"}
    >
      <span className="card-inner">

        <span className="card-front">
          ✦
        </span>

        <span className="card-back">
          {card.symbol}
        </span>

      </span>
    </button>
  );
}

export default MemoryCard;
