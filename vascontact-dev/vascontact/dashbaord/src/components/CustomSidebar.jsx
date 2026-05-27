import { useContext, useEffect } from "react";
import { PiCaretDoubleLeftBold } from "react-icons/pi";
import { AiOutlineHome } from "react-icons/ai";
import { FaBoxOpen } from "react-icons/fa";
import { useState } from "react";
import { LinkContainer } from "react-router-bootstrap";
import { IoIosOptions } from "react-icons/io";
import { Link } from "react-router-dom";
import { SideBarContext } from "../context/SideBarContext";

const CustomSidebar = () => {
  const [active, setActive] = useState();

  const url = window.location.pathname;

  const defineActivePage = () => {
    switch (url) {
      case "/":
        setActive("giris");
        break;

      case "/mainsetting":
        setActive("mainsetting");
        break;

      case "/contactsetting":
        setActive("contactsetting");
        break;

      case "/banner":
        setActive("banner");
        break;

      case "/faq":
        setActive("faq");
        break;

      case "/count":
        setActive("count");
        break;

      case "/service":
        setActive("service");
        break;

      case "/customer":
        setActive("customer");
        break;

      case "/about":
        setActive("category");
        break;

      case "/order":
        setActive("order");
        break;

      case "/user":
        setActive("user");
        break;

      case "/serviceforselling":
        setActive("serviceforselling");
        break;

      default:
        break;
    }
  };

  useEffect(() => {
    defineActivePage();
  }, [url]);

  const [sideBarOpen, setSideBarOpen] = useContext(SideBarContext);

  return (
    <div
      className={`custom-side-bar-container ${sideBarOpen ? "custom-side-bar-open" : ""
        }`}
    >
      <div className="container">
        <div className="custom-side-bar-header">
          <h5
            className="offcanvas-title"
            id="staticBackdropLabel"
            style={{ color: "#fff" }}
          >
            <Link to="/">
              <div className="logo-img"></div>
            </Link>
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
            onClick={() => setSideBarOpen(false)}
          >
            <PiCaretDoubleLeftBold
              className="closeIcon"
              style={{ color: "#fff" }}
            />
          </button>
        </div>

        <div className="custom-side-bar-body">
       

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <div id="activeColor">
                    <LinkContainer
                      to="/order"
                      className={`accordionBg ${active === "order" ? "activeBg" : ""
                        }`}
                      onClick={() => setActive("order")}
                    >
                      <button
                        className="accordion-button"
                        id="btnDel"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne3"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="d-flex justify-content-center align-items-center">
                          <i className="fa-solid fa-inbox laptopIcon"></i>
                          <p className="ms-2 mt-1 iconp">Orders</p>
                        </div>
                      </button>
                    </LinkContainer>
                  </div>
                </h2>
              </div>
            </div>
          </div>
          {/* Order end */}

          {/* User start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <div id="activeColor">
                    <LinkContainer
                      to="/user"
                      className={`accordionBg ${active === "user" ? "activeBg" : ""
                        }`}
                      onClick={() => setActive("user")}
                    >
                      <button
                        className="accordion-button"
                        id="btnDel"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne3"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="d-flex justify-content-center align-items-center">
                          <i className="fa-solid fa-user laptopIcon"></i>
                          <p className="ms-2 mt-1 iconp">Users</p>
                        </div>
                      </button>
                    </LinkContainer>
                  </div>
                </h2>
              </div>
            </div>
          </div>
          {/* User end */}

          {/* Service for selling start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <div id="activeColor">
                    <LinkContainer
                      to="/serviceforselling"
                      className={`accordionBg ${active === "serviceforselling" ? "activeBg" : ""
                        }`}
                      onClick={() => setActive("serviceforselling")}
                    >
                      <button
                        className="accordion-button"
                        id="btnDel"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne3"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="d-flex justify-content-center align-items-center">
                          <i className="fa-solid fa-shop laptopIcon"></i>
                          <p className="ms-2 mt-1 iconp">Service for selling</p>
                        </div>
                      </button>
                    </LinkContainer>
                  </div>
                </h2>
              </div>
            </div>
          </div>

          {/* Service for selling t end */}


          {/* General  Setting start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample1">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${active == "mainsetting" || active == "contactsetting"
                      ? "activeBg"
                      : ""
                      }`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#first"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    <div className="d-flex justify-content-center align-items-center">
                      <i className="fa-solid fa-gears laptopIcon"></i>
                      <p className="ms-2 mt-1  iconp">General Setting</p>
                    </div>
                  </button>
                </h2>
                <div
                  id="first"
                  className="accordion-collapse collapse "
                  data-bs-parent="#accordionExample1"
                >
                  <div className="accordion-body">
                    <LinkContainer to="/mainsetting">
                      <div
                        className={`d-flex accordionBg ${active == "mainsetting" ? "activeBg" : ""
                          }`}
                        onClick={() => setActive("mainsetting")}
                      >
                        <div className="circleBox me-2"></div>
                        <a href="#react">Main Setting</a>
                      </div>
                    </LinkContainer>
                    <LinkContainer to="/contactsetting">
                      <div
                        className={`d-flex accordionBg ${active == "contactsetting" ? "activeBg" : ""
                          }`}
                        onClick={() => setActive("contactsetting")}
                      >
                        <div className="circleBox me-2"></div>
                        <a href="#react">Contact Setting</a>
                      </div>
                    </LinkContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* General  Setting end */}

          {/* Components  start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample2">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${active == "banner" || active == "faq" || active == "count"
                      ? "activeBg"
                      : ""
                      }`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#second"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    <div className="d-flex justify-content-center align-items-center">
                      <FaBoxOpen className="laptopIcon" />
                      <p className="ms-2 mt-1  iconp">Sections </p>
                    </div>
                  </button>
                </h2>
                <div
                  id="second"
                  className="accordion-collapse collapse "
                  data-bs-parent="#accordionExample2"
                >
                  <div className="accordion-body">
                    <LinkContainer to="/banner">
                      <div
                        className={`d-flex accordionBg ${active === "banner" ? "activeBg" : ""
                          }`}
                        onClick={() => setActive("banner")}
                      >
                        <div className="circleBox me-2"></div>
                        <a href="#react">Banner</a>
                      </div>
                    </LinkContainer>
                    <LinkContainer to="/faq">
                      <div
                        className={`d-flex accordionBg ${active === "faq" ? "activeBg" : ""
                          }`}
                        onClick={() => setActive("faq")}
                      >
                        <div className="circleBox me-2"></div>
                        <a href="#react"> Faq</a>
                      </div>
                    </LinkContainer>

                    <LinkContainer to="/count">
                      <div
                        className={`d-flex accordionBg ${active === "count" ? "activeBg" : ""
                          }`}
                        onClick={() => setActive("count")}
                      >
                        <div className="circleBox me-2"></div>
                        <a href="#react"> Count</a>
                      </div>
                    </LinkContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Components  end */}

          {/* FAQ  start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header"></h2>
              </div>
            </div>
          </div>

          {/* FAQ  end */}



          {/* About start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <div id="activeColor">
                    <LinkContainer
                      to="/about"
                      className={`accordionBg ${active === "about" ? "activeBg" : ""
                        }`}
                      onClick={() => setActive("about")}
                    >
                      <button
                        className="accordion-button"
                        id="btnDel"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne3"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="d-flex justify-content-center align-items-center">
                          <i className="fa-solid fa-circle-info laptopIcon"></i>
                          <p className="ms-2 mt-1 iconp">About</p>
                        </div>
                      </button>
                    </LinkContainer>
                  </div>
                </h2>
              </div>
            </div>
          </div>

          {/* About end */}

          {/* Service start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <div id="activeColor">
                    <LinkContainer
                      to="/service"
                      className={`accordionBg ${active === "service" ? "activeBg" : ""
                        }`}
                      onClick={() => setActive("service")}
                    >
                      <button
                        className="accordion-button"
                        id="btnDel"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne3"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="d-flex justify-content-center align-items-center">
                          <FaBoxOpen className="laptopIcon" />
                          <p className="ms-2 mt-1 iconp">Service</p>
                        </div>
                      </button>
                    </LinkContainer>
                  </div>
                </h2>
              </div>
            </div>
          </div>

          {/* Service end */}

          {/* Partners start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <div id="activeColor">
                    <LinkContainer
                      to="/partner"
                      className={`accordionBg ${active === "partners" ? "activeBg" : ""
                        }`}
                      onClick={() => setActive("partners")}
                    >
                      <button
                        className="accordion-button"
                        id="btnDel"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne3"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="d-flex justify-content-center align-items-center">
                          <i className="fa-solid fa-handshake-angle laptopIcon"></i>
                          <p className="ms-2 mt-1 iconp">Partners</p>
                        </div>
                      </button>
                    </LinkContainer>
                  </div>
                </h2>
              </div>
            </div>
          </div>

          {/* Partners end */}

          {/* Galery start */}

          <div className="mb-3">
            <div className="accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <div id="activeColor">
                    <LinkContainer
                      to="/galery"
                      className={`accordionBg ${active === "galery" ? "activeBg" : ""
                        }`}
                      onClick={() => setActive("galery")}
                    >
                      <button
                        className="accordion-button"
                        id="btnDel"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne3"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <div className="d-flex justify-content-center align-items-center">
                          <i className="fa-solid fa-photo-film laptopIcon"></i>
                          <p className="ms-2 mt-1 iconp">Gallery</p>
                        </div>
                      </button>
                    </LinkContainer>
                  </div>
                </h2>
              </div>
            </div>
          </div>
          {/* Galery end */}


          <div></div>
        </div>
      </div>
    </div>
  );
};

export default CustomSidebar;
