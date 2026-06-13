import React from "react";
import "./Navbar.css";

const Navbar = () => {
  const body = document.querySelector("body");

  function toggle_func() {
    return body?.querySelector(".sidebar");
  }

  return (
    <>
      <div className="navbar">
        <div className="logo">A & S</div>
        <div>
          <ul>
            <li>
              <a href="#home">Inicio</a>
            </li>
            <li>
              <a href="#us">Nosotros</a>
            </li>
            <li>
              <a href="#where">Lugar</a>
            </li>
            <li>
              <a href="#date">Fecha</a>
            </li>
            <li>
              <a href="#gifts">Regalos</a>
            </li>
            <li>
              <a href="#dresscode">Vestimenta</a>
            </li>
            <li>
              <a href="#rsvp">Asistencia</a>
            </li>
          </ul>
          <span
            onClick={() => {
              const toggle = toggle_func();
              //const toggle = body?.querySelector(".sidebar");
              toggle?.classList.replace("closed", "open");
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="currentColor"
              className="bi bi-list"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
              />
            </svg>
          </span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
