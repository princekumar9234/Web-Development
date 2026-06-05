import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";
export default function SearchBox({ updateInfo }) {
  let [City, setCity] = useState("");
  let [error, seterror] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "98cb8a87f3aa986446adf715f5714f26";

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${City}&appid=${API_KEY}&units=metric`,
      );
      let jsonResponse = await response.json();
      let result = {
        city: City,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;
    } catch (err) {
      throw err;
    }
  };
  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    try {
      event.preventDefault();
      console.log(City);
      setCity("");
      let newInfo = await getWeatherInfo();
      updateInfo(newInfo);
    } catch (err) {
      seterror(true);
    }
  };
  return (
    <div className="searchbox">
      <h2>Weather app</h2>
      <form onSubmit={handleSubmit}>
        <TextField
          id="standard-basic"
          label="Standard"
          variant="standard"
          required
          value={City}
          onChange={handleChange}
        />
        <br /> <br />
        <Button variant="outlined" color="error" type="Submit">
          Search
        </Button>
        {error && <p style={{ color: "red" }}>No Such place exist!</p>}
      </form>
    </div>
  );
}
