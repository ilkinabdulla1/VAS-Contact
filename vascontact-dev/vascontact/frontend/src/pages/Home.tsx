import {
  Container,
  Row,
  Col,
  Button
} from "react-bootstrap";

import SlickSlider from "../components/SlickSlider";
import Card from "react-bootstrap/Card";
import AOS from "aos";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import ReactHtmlParser from "react-html-parser";
import { ApiEndPointContext } from "../context/ApiEndPointContext";
import swal from "sweetalert";
import Preloader from "../components/Preloader";
import ContactForm from "../components/ContactForm";
import { useCookies } from "react-cookie";

const Home: React.FC = () => {
  const [cookie,setCookie] = useCookies(["cookieConsent"]);
  const giveCookieConsent = ()=>{
    setCookie('cookieConsent',true,{path:"/"});
    setCookiesAlert('cookies-alert-hide');
  
    
  }
  useEffect(() => {
    const toplink = window.location.search.slice(8, 99);
    if (toplink === "success") {
      swal("Your order has been successfully received", "", "success");
    } else if (toplink === "reject") {
      swal("Your payment was not accepted", "", "error");
    }

    AOS.init();

    setTimeout(()=>{
      setCookiesAlert('cookies-alert-show');
    },2000)


    
  }, []);

  const [gallery, setGallery] = useState<any[]>([]);
  const [service, setService] = useState<any[]>([]);
  const [contact, setContact] = useState<any>([]);
  const [banner, setBanner] = useState<any>([]);
  const [count, setCount] = useState<any>([]);
  const [about, setAbout] = useState<any>([]);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  const [cookiesAlert,setCookiesAlert] = useState<string>("cookies-alert-hide");
  useEffect(() => {

    

    axios.get(`${apiEndPoint}/contactSetting`, { headers }).then((res) => {
      setContact(res.data.contactSetting[0]);
    });
    axios.get(`${apiEndPoint}/galery`, { headers }).then((res) => {
      setGallery(res.data.data);
    });

    axios
      .get(`${apiEndPoint}/service`, { headers })

      .then((res) => {
        setService(res.data.data);
      });

    axios
      .get(`${apiEndPoint}/banner`, { headers })

      .then((res) => {
        setBanner(res.data.data[0]);
      });

    axios
      .get(`${apiEndPoint}/count`, { headers })

      .then((res) => {
        setCount(res.data.count);
      });

    axios
      .get(`${apiEndPoint}/about`, { headers })

      .then((res) => {
        setAbout(res.data.about[0]);
      });
  }, []);

  const htmlString: any = about.text;

  return (
    <>
      {service.length === 0 ? (
        <Preloader />
      ) : (
        <div className="home">
          <section
            className="hero"
            style={{ backgroundImage: `url(${banner.image})` }}
          >
            <div className="hero-color d-flex flex-column justify-content-center align-items-center">
              <h1 className="text-light">{banner.title}</h1>
              <p className="text-light text-center my-5">{banner.text}</p>
            </div>
          </section>
          <div className="btn-con">
            <Link to="/contact" className="btn btn-outline-light rounded-4">
              Contact us
            </Link>
            <Link to="/buyservice" className="btn btn-light ms-3 rounded-4">
              Services we offer
            </Link>
          </div>
          {/* Hero End */}
          
          <section className="partner d-flex align-items-center justify-content-center">
            <Container>
              <SlickSlider />
            </Container>
          </section>
          {/* Partner End */}
          <section className="service">
            <h2 className="text-center">
              <strong>Our Service</strong>
            </h2>
            <p className="text-center my-4">
              We offer a wide range of services to make your visa and
              immigration
              <br /> process hassle-free
            </p>
            <Container data-aos="fade-up">
              <Row className="g-3">
                {service.slice(0, 6).map((item: any, index: number) => (
                  <Col key={index} sm={12} md={4}>
                    <Card>
                      <div className="d-flex align-items-center justify-content-center">
                        <Card.Img variant="top" src={item.image} />
                      </div>
                      <Card.Body>
                        <Card.Title className="text-center">
                          {item.title}
                        </Card.Title>
                        <Card.Text className="text-center">
                          {item.text}
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Container>
          </section>
          {/* Service End */}
          <section className="about">
            <Container
              data-aos="fade-up"
              className="d-flex flex-column align-items-center justify-content-center algn-txt "
            >
              <h1>About us</h1>

              <p className="p-5 algn-txt">{ReactHtmlParser(htmlString)}</p>

              <Link
                to="/about"
                className="text-light vbtn rounded-5"
                onClick={() => {
                  window.scroll({
                    top: 0,
                    left: 0,
                    behavior: "smooth",
                  });
                }}
              >
                Read more
              </Link>
            </Container>
          </section>

          <section className="gallery my-5">
            <h1 className="text-center">Gallery</h1>
            <p className="text-center my-5"></p>
            <Container data-aos="fade-up">
              <Row>
                {gallery.slice(0, 3).map((item: any, index: number) => (
                  <Col sm={4} md={4} key={index}>
                    <img src={item.image} alt="" />
                  </Col>
                ))}
              </Row>
              <center>
                <Link
                  to="/gallery"
                  className="vbtn rounded-4 mt-5 text-light"
                  onClick={() => {
                    window.scroll({
                      top: 0,
                      left: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  Upload More
                </Link>
              </center>
            </Container>
          </section>
          {/* Gallery End */}

          <section className="customer-count py-4">
            <Container>
              <Row>
                {count.map((item: any, c: number) => (
                  <Col
                    key={c}
                    sm={6}
                    md={3}
                    className="d-flex flex-column align-items-center"
                  >
                    <h4>{item.count}+</h4>
                    <p>{item.title}</p>
                  </Col>
                ))}
              </Row>
            </Container>
          </section>
          {/* Customer counter End */}

          <section className="contact mt-5 ">
            <h1 className="text-center my-3">Get in touch</h1>
            <p className="text-center ">
              We offer a wide range of services to make <br /> your visa and
              immigration process hassle-free
            </p>
            <Container data-aos="fade-up">
              <Row className="g-5 my-5">
                <Col sm={12} md={5} className="left p-5 rounded-4">
                  <h2 className="text-light">Contact Information</h2>
                  <h6 className="text-light">
                    Say something to start a live chat!
                  </h6>

                  <ul className="py-5">
                    <li>
                      <i className="fa-solid fa-phone me-3 my-2"></i>{" "}
                      {contact.phone}
                    </li>
                    <li>
                      <i className="fa-solid fa-envelope me-3 my-2"></i>
                      {contact.email}
                    </li>
                    <li>
                      <i className="fa-solid fa-location-dot me-3 my-2"></i>
                      {contact.address}
                    </li>
                  </ul>
                  <ul className="d-flex mt-3 pt-5">
                    <li>
                      <a href={contact.linkedin}>
                        <i className="me-3 fa-brands fa-linkedin"></i>
                      </a>
                    </li>
                    <li>
                      <a href={contact.facebook}>
                        <i className="me-3 fa-brands fa-facebook"></i>
                      </a>
                    </li>
                    <li>
                      <a href={contact.instagram}>
                        <i className="me-3 fa-brands fa-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a target="_blank" href="https://twitter.com/ContactVas">
                        <i className="me-3 fa-brands fa-square-x-twitter"></i>
                      </a>
                    </li>
                  </ul>
                </Col>
                <Col sm={12} md={7} className="right p-5">
                  <ContactForm />
                </Col>
              </Row>
            </Container>
          </section>
          {/* Contact End */}
      {!cookie.cookieConsent ? <div className="cookies-alert ">
            <div
              id="cookie-banner"
              className={`cookie-banner ${cookiesAlert}`}
            >
              <span>
                We use cookies to personalise content, provide social media
                features, and analyse traffic. To disable cookies, this can be
                configured via the web browser. However this can limit your
                experience with our website.
              </span>
              <Button onClick={giveCookieConsent} id="cookie-banner-button" className="cookie-banner-button">
                Accept Cookies
              </Button>{" "}
              <Link className="cookie-banner-button" to="/web-terms-use">
                Learn More
              </Link>
            </div>
          </div>:""}
        </div>
      )}
    </>
  );
};

export default Home;
