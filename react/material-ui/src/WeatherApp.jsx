import { useState } from "react";
import SearchBox from "./SearchBox";
import WeaInfo from "./WeaInfo";
export default function WeatherApp() {
  const [WeatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feelsLike: 26.15,
    humidity: 16,
    temp: 26.15,
    tempMax: 26.15,
    tempMin: 26.15,
    weather: "clear sky",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather app by prince</h2>
      <SearchBox updateInfo={updateInfo} />
      <WeaInfo info={WeatherInfo} />
    </div>
  );
}
