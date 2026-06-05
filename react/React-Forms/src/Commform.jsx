import { useState } from "react";
import "./Form.css";
import { useFormik } from "formik";

const validate = (values) => {
  const errors = {};
  if (!values.username) {
    errors.username = "username must br required! ";
  }
  return errors;
};
export default function Commform({ addNewComment }) {
  // let [formData, setformData] = useState({
  //   username: "",
  //   remark: "",
  //   rating: 5,
  // });
  const formik = useFormik({
    initialValues: {
      username: "",
      remark: "",
      rating: 5,
    },
    validate,
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  // let handleInputChange = (event) => {
  //   setformData((currData) => {
  //     return { ...currData, [event.target.name]: event.target.value };
  //   });
  // };

  // let handleSubmit = (event) => {
  //   event.preventDefault();
  //   console.log(formData);
  //   addNewComment(formData);
  //   setformData({
  //     fullName: "",
  //     userName: "",
  //     password: "",
  //   });
  // };
  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="username">username</label>
        <input
          className="name"
          type="text"
          name="username"
          id="username"
          placeholder="username"
          value={formik.values.username}
          onChange={formik.handleChange}
        />{" "}
        {formik.errors.username ? <div style={{color:"red"}}>{formik.errors.username}</div> : null}
        <br />
        <br />
        <label htmlFor="remark">remark</label>
        <textarea
          className="name"
          name="remark"
          value={formik.values.remark}
          id="remark"
          placeholder="remarks"
          onChange={formik.handleChange}
        ></textarea>
        <br />
        <br />
        <label htmlFor="rating">Rating</label>
        <input
          className="name"
          id="rating"
          name="rating"
          type="number"
          placeholder="rating"
          min={1}
          max={5}
          value={formik.values.rating}
          onChange={formik.handleChange}
        />{" "}
        <br />
        <br />
        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}
