import { useState } from "react";

function init() {
  console.log("init was executed!");
  return Math.random();
}

export default function Counter() {
  let [Count, setCount] = useState(init());
  console.log("component was re-render!");
  let inCount = () => {
    setCount((currCount) => {
      return (currCount += 1);
    });
    // setCount((currCount) => {
    //   return (currCount += 1);
    // });
    // setCount(10);
  };

  return (
    <div>
      <h3>Count={Count}</h3>
      <button onClick={inCount}>Increse Count</button>
    </div>
  );
}
