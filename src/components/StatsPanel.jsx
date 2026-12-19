
function StatsPanel({ time, moves, pairsFound, totalPairs }) {
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  return (
    <div className="stats-panel">

      <div className="stat-card">
        <span className="stat-icon">⏱️</span>
        <p>TIME</p>
        <h2>{formatTime(time)}</h2>
      </div>

      <div className="stat-card">
        <span className="stat-icon">🎯</span>
        <p>MOVES</p>
        <h2>{moves}</h2>
      </div>

      <div className="stat-card">
        <span className="stat-icon">🎄</span>
        <p>PAIRS FOUND</p>
        <h2>{pairsFound}/{totalPairs}</h2>
      </div>

    </div>
  );
}

export default StatsPanel;
