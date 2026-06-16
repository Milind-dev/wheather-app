import React from "react";
import { formatTime } from "../utils/TimerFormats";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <div className="header">
      <div className={styles.header}>
        <h1 className={styles.heading}>
          Weather App{" "}
          <span className={styles.time}>Time:{formatTime(new Date())}</span>
        </h1>
      </div>
    </div>
  );
}
