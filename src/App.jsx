import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Import pages
import Home from "./pages/Home/Home";
import Game from "./pages/Game/Game";
import HowToPlay from "./pages/HowToPlay/HowToPlay";
import Contact from "./pages/Contact/Contact";

// import { Card } from "./components/Card";

export default function App() {
  return (
    <BrowserRouter>
      {/* Stuff that appears on every page */}

      {/* <Navbar /> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<Game />} />
        <Route path="/how-to-play" element={<HowToPlay />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* <Footer /> */}
    </BrowserRouter>
  );
}

// function App() {
//   return (
//     <>
//       <Card name="back" />
//       <Card name="dwarves" />
//       <Card name="elves" />
//       <Card name="fairies" />
//       <Card name="gnomes" />
//       <Card name="goblins" />
//       <Card name="kobolds" />
//       <Card name="leprechauns" />
//       <Card name="mimics" />
//       <Card name="phantoms" />
//       <Card name="satyrs" />
//       <Card name="trolls" />
//       <Card name="song_of_fall" />
//       <Card name="song_of_spring" />
//       <Card name="song_of_summer" />
//       <Card name="song_of_winter" />
//       {/* <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p> */}
//     </>
//   );
// }

// export default App;
