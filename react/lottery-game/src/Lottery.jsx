import { useState } from "react";
import "./Ticket.css";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";
import Button from "./Button.jsx";

export default function Lottery({ n = 3, winCon }) {
  let [ticket, setTicket] = useState(genTicket(n));
  let isWining = winCon(ticket);

  let buyTicket = () => {
    setTicket(genTicket(n));
  };
  return (
    <div>
      <h1>Lottery Game ! </h1>
      <Ticket ticket={ticket} /> <br />
      <Button action={buyTicket} />
      <br />
      <h3>{isWining && "Congraulations,you won !"}</h3>
    </div>
  );
}
