import "./App.css";
import SmileCard from "./components/SmileCard";
import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      smiles: [
        { id: 1, item: "\u{1FA76}", votes: 0 },
        { id: 2, item: "\u{1FA77}", votes: 0 },
        { id: 3, item: "\u{1FA75}", votes: 0 },
        { id: 4, item: "\u{1F90D}", votes: 0 },
        { id: 5, item: "\u{1F9E1}", votes: 0 },
      ],
      winner: null,
    };
  }

  increment = (id) => {
    this.setState((prevState) => ({
      smiles: prevState.smiles.map((smile) =>
        smile.id === id ? { ...smile, votes: smile.votes + 1 } : smile,
      ),
    }));
  };

  showResults = () => {
    let winner = this.state.smiles[0];

    for (let smile of this.state.smiles) {
      if (smile.votes > winner.votes) {
        winner = smile;
      }
    }

    if (winner.votes === 0) {
      this.setState({
        winner: null,
      });
    } else {
      this.setState({
        winner: winner,
      });
    }
  };

  render() {
    return (
      <div>
        <h1 className="title">Voting for the best emoticon</h1>
        <div className="cardblock">
          {this.state.smiles.map((smile) => (
            <SmileCard
              key={smile.id}
              item={smile.item}
              votes={smile.votes}
              onIncrement={() => this.increment(smile.id)}
            />
          ))}
        </div>
        <div className="btn-div">
          <button className="btn" onClick={this.showResults}>
            Show Results
          </button>
        </div>

        {this.state.winner && (
          <div className="result">
            <h2>Winner: {this.state.winner.item}</h2>
            <p>Votes: {this.state.winner.votes}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
