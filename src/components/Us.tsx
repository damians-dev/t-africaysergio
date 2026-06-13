import React from "react";
import "./Us.css";
import img1 from "../images/img01.jpg";

const Us = () => {
  return (
    <>
      <section className="us section-pair" id="us">
        <div className="container">
          <div className="sec-header">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              id="Layer_1"
              data-name="Layer 1"
              viewBox="0 0 300 300"
              width="100px"
            >
              <path
                className="cls-1"
                d="m175.18,124.49l-12.85,10.11c6.89,13.3,10,28.72,8.1,44.71-5.06,42.45-43.58,72.77-86.04,67.7-42.45-5.06-72.77-43.58-67.7-86.04,5.06-42.45,43.58-72.77,86.04-67.7,10.07,1.2,19.44,4.3,27.83,8.87l13.59-10.7c-11.56-7.44-24.94-12.45-39.51-14.19C53.33,71.15,6.78,107.78.67,159.08c-6.12,51.3,30.51,97.84,81.81,103.96,51.3,6.12,97.84-30.51,103.96-81.81,2.43-20.42-1.92-40.07-11.26-56.73Z"
              />
              <path
                className="cls-1"
                d="m123.69,225.01l13.1-9.78c-6.55-13.47-9.27-28.97-6.96-44.9,6.14-42.31,45.42-71.63,87.73-65.49,42.31,6.14,71.63,45.42,65.49,87.73-6.14,42.31-45.42,71.63-87.73,65.49-10.03-1.46-19.32-4.79-27.59-9.57l-13.86,10.35c11.37,7.73,24.62,13.08,39.14,15.19,51.13,7.42,98.59-28.01,106.01-79.14,7.42-51.13-28.01-98.59-79.14-106.01-51.13-7.42-98.59,28.01-106.01,79.14-2.95,20.35.9,40.11,9.81,57Z"
              />
              <polygon
                className="cls-1"
                points="255.17 25 208.4 25 207.72 25 160.95 25 136.76 52.42 192.4 83.87 198.38 71.77 158.06 49.19 169.01 37.91 207.72 37.91 208.4 37.91 247.11 37.91 258.06 49.19 216.12 71.77 223.72 83.87 279.36 52.42 255.17 25"
              />
            </svg>
            <div className="title">Nosotros</div>
          </div>

          <div className="sec-main">
            <p className="message">
              "Más valen dos que uno, porque obtienen más fruto de su esfuerzo.
              Si caen, el uno levanta al otro. ¡Ay del que cae y no tiene quien
              lo levante!"
            </p>
            <p className="salmo">Eclesiastés 4:9-10</p>
            <p className="gretings">
              Agradecidos con Dios, uniremos nuestras vidas en matrimonio y será
              un privilegio compartir ese día contigo
            </p>
          </div>
          <div className="img_divider_container">
            <img
              src={img1}
              alt="Nuestra boda - Africa y Sergio"
              className="img_divider"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Us;
