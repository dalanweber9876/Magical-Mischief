import { cardImages } from "../assets/cards";

export function Card({ name }) {
  return <img className="card" src={cardImages[name]} alt={`${name} card`} />;
}
