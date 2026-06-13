import React from "react";
import "./FootMessage.css";
import img2 from "../images/img02.jpg";

const FootMessage = () => {
  return (
    <>
      <section className="foot-msg section-pair">
        <div className="container">
          <div className="sec-header">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              id="Layer_1"
              data-name="Layer 1"
              viewBox="0 0 300 300"
              width="100px"
            >
              <path d="m228.25,39c2.8,0,5.56.24,8.21.72,14.73,2.65,26.88,12.72,36.14,29.93,8.66,16.09,12.53,34.65,13.28,46.64,1.58,25.43-11.05,52.8-36.52,79.17-24.4,25.26-59.53,48.01-99.35,64.42-39.82-16.4-74.95-39.16-99.35-64.42-25.47-26.37-38.09-53.74-36.52-79.17.74-12,4.62-30.55,13.28-46.64,9.25-17.21,21.41-27.28,36.14-29.93,2.65-.48,5.41-.72,8.21-.72,11.65,0,23.91,4.06,35.44,11.75,12.3,8.2,22.86,19.94,30.52,33.96l12.29,22.48,12.29-22.48c7.66-14.02,18.22-25.77,30.52-33.96,11.54-7.69,23.79-11.75,35.44-11.75m0-14c-28.96,0-60.17,19.93-78.25,53-18.07-33.07-49.29-53-78.25-53-3.61,0-7.18.31-10.69.94C17.89,33.72,1.91,87.2.16,115.42c-3.8,61.42,61.68,124.76,149.76,159.51v.06s.05-.02.08-.03c.03.01.05.02.08.03v-.06c88.09-34.75,153.57-98.09,149.76-159.51-1.75-28.22-17.74-81.71-60.91-89.48-3.51-.63-7.08-.94-10.69-.94h0Z" />
              <path
                className="cls-1"
                d="m40.5,105.5c.29-15.62,8.77-29.6,22-36,14.4-6.97,28.33-2.01,31-1"
              />
            </svg>
          </div>
          <div className="sec-main">
            "Cuando te das cuenta de que deseas pasar el resto de tu vida con
            alguien, quieres que el resto de tu vida empiece lo antes posible"
            <br />
            <br />
            <br />
            <span>¡Los esperamos!</span>
          </div>
          <div className="img_divider_container">
            <img
              src={img2}
              alt="Nuestra boda - Africa y Sergio"
              className="img_divider"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default FootMessage;
