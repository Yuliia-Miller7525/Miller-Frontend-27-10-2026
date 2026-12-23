import "./SmileCard.css";

function SmileCard(props) {
  return (
    <div className="card" onClick={props.onIncrement}>
      <div className="item">{props.item}</div>
      <p className="count">{props.votes}</p>
    </div>
  );
}

export default SmileCard;
