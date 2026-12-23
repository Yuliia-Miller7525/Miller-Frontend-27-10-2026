import { useState } from "react";
import "./App.css";
import SmileCard from "./components/SmileCard";

function App() {
  const [smiles, setSmiles] = useState([
    { id: 1, item: "\u{1FA76}", votes: 0 },
    { id: 2, item: "\u{1FA77}", votes: 0 },
    { id: 3, item: "\u{1FA75}", votes: 0 },
    { id: 4, item: "\u{1F90D}", votes: 0 },
    { id: 5, item: "\u{1F9E1}", votes: 0 },
  ]);

  const [winner, setWinner] = useState(null);

  const increment = (id) => {
    setSmiles((prevSmiles) =>
      prevSmiles.map((smile) =>
        smile.id === id ? { ...smile, votes: smile.votes + 1 } : smile,
      ),
    );
  };

  const showResults = () => {
    let winnerSmile = smiles[0];

    for (let smile of smiles) {
      if (smile.votes > winnerSmile.votes) {
        winnerSmile = smile;
      }
    }

    if (winnerSmile.votes === 0) {
      setWinner(null);
    } else {
      setWinner(winnerSmile);
    }
  };

  const winnerResult = winner && (
    <div className="result">
      <h2>Winner: {winner.item}</h2>
      <p>Votes: {winner.votes}</p>
    </div>
  );

  return (
    <div>
      <h1 className="title">Voting for the best emoticon</h1>
      <div className="cardblock">
        {smiles.map((smile) => (
          <SmileCard
            key={smile.id}
            item={smile.item}
            votes={smile.votes}
            onIncrement={() => increment(smile.id)}
          />
        ))}
      </div>
      <div className="btn-div">
        <button className="btn" onClick={showResults}>
          Show Results
        </button>
      </div>
      {winnerResult}
    </div>
  );
}

export default App;
