import { useState } from "react";
import "./Form.css";
export default function Form() {
  let [formData, setformData] = useState({
    fullName: "",
    userName: "",
    password: "",
  });

  let handleInputChange = (event) => {
    setformData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    setformData({
      fullName: "",
      userName: "",
      password: "",
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="fullName">FullName</label>
        <input
          className="name"
          type="text"
          placeholder="fullName"
          value={formData.fullName}
          onChange={handleInputChange}
          id="fullName"
          name="fullName"
        />{" "}
        <br />
        <br />
        <label htmlFor="userName">userName</label>
        <input
          className="name"
          type="text"
          placeholder="userName"
          value={formData.userName}
          onChange={handleInputChange}
          id="userName"
          name="userName"
        />
        <br /> <br />
        <label htmlFor="password">password</label>
        <input
          className="name"
          type="password"
          placeholder="password"
          value={formData.password}
          onChange={handleInputChange}
          id="password"
          name="password"
        />{" "}
        <br />
        <br />
        <button>Submit</button>
      </form>
    </div>
  );
}
