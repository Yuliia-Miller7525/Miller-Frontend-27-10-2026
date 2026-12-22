import "./SmileCard.css";
import React from "react";

class SmileCard extends React.Component {
  render() {
    return (
      <div className="card" onClick={this.props.onIncrement}>
        <div className="item">{this.props.item}</div>
        <p className="count">{this.props.votes}</p>
      </div>
    );
  }
}

export default SmileCard;
