import React from "react";
import { ClipLoader } from "react-spinners";
import splashstyles from "./Splash.module.css";
// import weather from "../../assests/icon/weathericon.png";

export default function SplashScreen() {
  return (
    <div className={splashstyles.splashScreen}>
      {/* <img
        className={splashstyles.weathericon}
        src={weather}
        alt="weather loader"
      /> */}
      <div>
        <h1 className={splashstyles.header}>Weather App</h1>
      </div>
      <div className={splashstyles.loaderContainer}>
        <ClipLoader size={150} />
        <h1 className={splashstyles.loading}>Loading.......</h1>
      </div>
    </div>
  );
}
