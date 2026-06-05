import "./Comments.css";
import { useState } from "react";
import Commform from "./Commform";


export default function Comment() {
  let [Comment, setComment] = useState([
    {
      username: "@pk",
      remark: "great job! ",
      rating: 4,
    },
  ]);

  let addNewComment = (Comment) => {
    setComment((currComments) => [...currComments, Comment]);
  };
  return (
    <>
      <h1>All Comments</h1>
      {Comment.map((Comment, idx) => (
        <div className="comment" key={idx}>
          <span>{Comment.remark}</span>
          &nbsp;
          <span>(rating={Comment.rating})</span>
          <p>-{Comment.username}</p>
        </div>
      ))}

      <Commform addNewComment={addNewComment} />
    </>
  );
}
