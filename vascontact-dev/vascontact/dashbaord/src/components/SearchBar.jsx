import { useContext, useEffect, useMemo, useState } from "react";
import { AiOutlineDoubleRight } from "react-icons/ai";
import {  useNavigate } from "react-router-dom";
import axios from "axios";
import { SideBarContext } from "../context/SideBarContext";

const SearchBar = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);


  useEffect(() => {
    const isDarkMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(isDarkMode);
  }, []);

  

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", JSON.stringify(newDarkMode));
  };

  useEffect(() => {
    if (localStorage.getItem("darkMode") == null) {
      localStorage.setItem("darkMode", "true");
    } else {
      if (darkMode === true) {
        document.body.className = "dark";
      } else {
        document.body.className = "light";
      }
    }
  }, [darkMode]);

  const defineLogo = () => {
    if (window.innerWidth < 900) {
      return "d-block";
    } else {
      if (sideBarOpen === true) {
        return "d-none";
      } else {
        return "";
      }
    }
  };

  // All search according to api

  const [sideBarOpen, setSideBarOpen] = useContext(SideBarContext);

  return (
    <>
      <div className="top-search-main">
        <div className={`logo-main ${defineLogo()}`}>
          <button
            className="btn btn-open"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasScrolling"
            aria-controls="offcanvasScrolling"
            onClick={() => setSideBarOpen(true)}
          >
            <AiOutlineDoubleRight style={{ color: "#fff" }} />
          </button>
        </div>

        <div className="search_modal_box">
 
        </div>

        <div className="user-tools-container">
          <div className="user-tool-item" id="mode-btn-box">
            <i
              className={`fa-regular fa-moon tool-btn ${
                darkMode === true ? "deactive" : "active"
              }`}
              onClick={toggleDarkMode}
            ></i>
            <i
              className={`fa-regular fa-sun tool-btn ${
                darkMode === true ? "active" : "deactive"
              }`}
              onClick={toggleDarkMode}
            ></i>
          </div>
          <div className="user-tool-item">
            <i className="fa-regular fa-user tool-btn"></i>

            <div className="hover-box-container hover-box-container-user">
              <div className="hover-box">
                <div className="user-info-box">
                  <i className="fa-regular fa-circle-user"></i>
                  <div className="user-text">
                    <p>
                      <span>Admin</span>
                    </p>
                  </div>
                </div>

                <div
                  className="service-item logout-box"
                  onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/");
                    window.location.reload();
                  }}
                >
                  <i className="fa-solid fa-arrow-right-to-bracket "></i>
                  <span>Exit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchBar;
