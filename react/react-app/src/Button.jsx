function printhello() {
  console.log("hello");
}
function printheBye() {
  console.log("Bye");
}

export default function Button() {
  return (
    <div>
      <button onClick={printhello}>Click me!</button>
      <p onClick={printheBye}>handling click events</p>
    </div>
  );
}
