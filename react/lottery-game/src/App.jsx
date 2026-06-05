import "./App.css";
import Lottery from "./Lottery";
import { sum } from "./helper.js";

function App() {
  let winCon = (ticket) => {
    return ticket.every((num) => num === ticket[0]);
  };
  return (
    <>
      <Lottery n={5} winCon={winCon} />
    </>
  );
}

export default App;
