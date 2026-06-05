import "./WeaInfo.css";
export default function WeaInfo({ info }) {
  return (
    <div className="WeaInfo">
      <h2>Weather Info</h2>
      <div className="info">
        <p>City : {info.city}</p>
        <p>feelsLike : {info.feelsLike}</p>
        <p> humidity : {info.humidity}</p>
        <p> temperature: {info.temp}&deg;C</p>
        <p>tempMax: {info.tempMax}&deg;C</p>
        <p>tempMin : {info.tempMin}&deg;C</p>
        <p>weather: {info.weather}</p>
      </div>
    </div>
  );
}
