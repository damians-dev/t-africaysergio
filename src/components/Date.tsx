import React from "react";
import "./Date.css";

const Date = () => {
  return (
    <>
      <section className="date section-pair" id="date">
        <div className="container">
          <div className="sec-header">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              id="Layer_1"
              data-name="Layer 1"
              viewBox="0 0 300 300"
              width="100px"
            >
              <path d="m254.39,45.04c3.34,0,6.06,2.72,6.06,6.06v208.47c0,3.35-2.73,6.08-6.08,6.08H45.62c-3.35,0-6.08-2.73-6.08-6.08V51.1c0-3.34,2.72-6.06,6.06-6.06h208.79m0-11H45.61c-9.42,0-17.06,7.64-17.06,17.06v208.47c0,9.43,7.65,17.08,17.08,17.08h208.75c9.43,0,17.08-7.65,17.08-17.08V51.1c0-9.42-7.64-17.06-17.06-17.06h0Z" />
              <line
                className="cls-1"
                x1="271.46"
                y1="103.09"
                x2="28.54"
                y2="103.09"
              />
              <g>
                <line
                  className="cls-2"
                  x1="102.13"
                  y1="26.65"
                  x2="102.13"
                  y2="59.26"
                />
                <line
                  className="cls-2"
                  x1="197.87"
                  y1="26.65"
                  x2="197.87"
                  y2="59.26"
                />
              </g>
            </svg>
            <span className="title">Fecha</span>
          </div>
          <div className="sec-main">
            <h2>Sábado 23 de marzo de 2024</h2>
            <p className="m-top-3">
              La ceremonia comenzará a las 14:30 horas, la recepción será a
              partir de las 16:00 horas.
            </p>
            <div className="m-top-3">
              <a
                className="gift-btn btn"
                href="https://calendar.google.com/calendar/event?action=TEMPLATE&tmeid=NnZ0OTEzNGZwajhhZjRhcmkyajE1Nzg3aWUgMmJlN2ViZDViMmNkMjc4NWIwYzEyNmY5ZjBkYTVjMzZiNTQ1MGI5ZjkzMTQ4M2YxOGVlOWMyYjIwMjQ3ZDMxMkBn&tmsrc=2be7ebd5b2cd2785b0c126f9f0da5c36b5450b9f931483f18ee9c2b20247d312%40group.calendar.google.com"
                rel="noreferrer"
                target="_blank"
              >
                Añadir a tu calendario
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Date;
