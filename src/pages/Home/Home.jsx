import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const roomPassword = import.meta.env.VITE_ROOM_PASSWORD;

  // useState("") creates a variable of sorts. password is a getter,
  // setPassword is a setter.
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (password == roomPassword) {
      navigate("/game");
    } else {
      setPassword("");
      setErrorMessage("Incorrect password. Please try again.");
    }
  }

  return (
    <main>
      <h1>Magical Mischief</h1>
      <p>A chaotic card game of spells and surprises.</p>

      <form onSubmit={handleSubmit}>
        <label>Password: </label>

        {/*Every change updates the password.*/}
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></input>
      </form>

      {/* This will only be added if they enter the password incorrectly. */}
      {errorMessage && <p>{errorMessage}</p>}

      {/* <Link to="/game">
        <button>Start Game</button>
      </Link> */}
      {/* <button onClick={() => navigate("/game")}>Start Game</button> */}
    </main>
  );
}
