import "./Sidebar.css";
import toggle_func from "./Toggle";

//const body = document.querySelector("body");

const Sidebar = () => {
  return (
    <>
      <div className="sidebar closed">
        <span
          onClick={() => {
            const toggle = toggle_func();
            toggle?.classList.replace("open", "closed");
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            className="bi bi-x-lg"
            viewBox="0 0 16 16"
          >
            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
          </svg>
        </span>
        <ul>
          <li>
            <a
              href="#home"
              onClick={() => {
                const toggle = toggle_func();
                toggle?.classList.replace("open", "closed");
              }}
            >
              Inicio
            </a>
          </li>
          <li>
            <a
              href="#us"
              onClick={() => {
                const toggle = toggle_func();
                toggle?.classList.replace("open", "closed");
              }}
            >
              Nosotros
            </a>
          </li>
          <li>
            <a
              href="#where"
              onClick={() => {
                const toggle = toggle_func();
                toggle?.classList.replace("open", "closed");
              }}
            >
              Lugar
            </a>
          </li>
          <li>
            <a
              href="#date"
              onClick={() => {
                const toggle = toggle_func();
                toggle?.classList.replace("open", "closed");
              }}
            >
              Fecha
            </a>
          </li>
          <li>
            <a
              href="#gifts"
              onClick={() => {
                const toggle = toggle_func();
                toggle?.classList.replace("open", "closed");
              }}
            >
              Regalos
            </a>
          </li>
          <li>
            <a
              href="#dresscode"
              onClick={() => {
                const toggle = toggle_func();
                toggle?.classList.replace("open", "closed");
              }}
            >
              Vestimenta
            </a>
          </li>
          <li>
            <a
              href="#rsvp"
              onClick={() => {
                const toggle = toggle_func();
                toggle?.classList.replace("open", "closed");
              }}
            >
              Asistencia
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
