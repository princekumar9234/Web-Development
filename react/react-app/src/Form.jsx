function handlerformsubmit(event) {
  event.preventDefault();
  console.log("form was submited");
}

export default function Form() {
  return (
    <form>
      <input type="text" placeholder="write something" />
      <button onClick={handlerformsubmit}>Submit</button>
    </form>
  );
}
