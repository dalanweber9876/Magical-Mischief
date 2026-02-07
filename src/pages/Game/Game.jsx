import { Link } from "react-router-dom";
import { PlayerHand } from "../../components/PlayerHand";
import { Card } from "../../components/Card";
export default function Game() {
  let cards = [];
  cards.push(<Card name="dwarves" />);
  cards.push(<Card name="elves" />);
  cards.push(<Card name="fairies" />);
  let hand = <PlayerHand cards={cards} />;
  return (
    <main>
      <h1>This is game</h1>
      <Link to="/">
        <button> Return Home</button>
      </Link>
      {hand}
    </main>
  );
}
