import { Container, Row, Col } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import swal from "sweetalert";
import { ApiEndPointContext } from "../context/ApiEndPointContext";
const Footer = () => {
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  const [contact, setContact] = useState<any>([]);
  const emailRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    axios
      .get(`${apiEndPoint}/contactSetting`, { headers })
      .then((res) => {
        setContact(res.data.contactSetting[0]);
      });
  }, []);

  const sendEmail = (e: any) => {
    e.preventDefault();
    if (!emailRef.current!.value) {
        swal("Enter your email address","","warning");
    } else {
      emailjs
        .sendForm(
          "service_789cajr",
          "template_z0k6xeg",
          e.target,
          "lzj7aawuBK3QD-E1W"
        )
        .then(
          () => {
            swal("The message was sent with success", "", "success");
          },
          () => {
            swal("An error occurred", "", "error");
          }
        );
    }
  };
  return (
    <footer className="py-5">
      <div className="whatsapp-icon">
        <a href={`https://wa.me/${contact.phone}`} target="_blank">
          <img
            width={100}
            src="https://media.tenor.com/_wjh6GwPiU4AAAAi/whatsapp.gif"
            alt="err"
          />
        </a>
      </div>
      <Container>
        <div className="logo d-flex justify-content-center align-items-center flex-column">
          <img
            width={200}
            src="https://cdn.vascontact.com/img/logo.svg"
            alt="err"
          />
        </div>

        <Row className="mt-4">
          <Col sm={12} md={3}>
            <h4 className="ms-4 my-3">Contact us</h4>
            <ul>
              <li>
                <i className="fa-solid fa-phone me-3 my-2"></i> {contact.phone}
              </li>
              <li>
                <i className="fa-solid fa-envelope me-3 my-2"></i>{" "}
                {contact.email}
              </li>
              <li>
                <i className="fa-solid fa-location-dot me-3 my-2"></i>{" "}
                {contact.address}
              </li>
            </ul>
          </Col>

          <Col sm={12} md={3}>
            <h4 className="ms-4 my-3">Quick Links</h4>
            <ul>
              <li>
                {" "}
                <Link className="text-dark" to="/">
                  Home
                </Link>
              </li>
              <li>
                {" "}
                <Link className="text-dark" to="/about">
                  About
                </Link>
              </li>
              <li>
                {" "}
                <Link className="text-dark" to="/service">
                  Service
                </Link>
              </li>
              <li>
                {" "}
                <Link className="text-dark" to="/partner">
                  Partner
                </Link>
              </li>
              <li>
                {" "}
                <Link className="text-dark" to="/gallery">
                  Gallery
                </Link>
              </li>
              <li>
                {" "}
                <Link className="text-dark" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </Col>

          <Col sm={12} md={3}>
            <h4 className="ms- my-3">Legal</h4>
            <ul style={{ padding: 0 }}>
              <li className="mt-3">
                <Link
                  className="text-dark "
                  to="/privacy-policy"
                  onClick={() => {
                    window.scroll({
                      top: 0,
                      left: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  Privacy Policy
                </Link>
              </li>
              <li className="mt-3">
                <Link
                  className="text-dark "
                  to="/terms-service"
                  onClick={() => {
                    window.scroll({
                      top: 0,
                      left: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  Terms & Services
                </Link>
              </li>
              <li className="mt-3">
                <Link
                  className="text-dark "
                  to="/terms-use"
                  onClick={() => {
                    window.scroll({
                      top: 0,
                      left: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  Terms of Use
                </Link>
              </li>
              <li className="mt-3">
                <Link
                  className="text-dark "
                  to="/refund-policy"
                  onClick={() => {
                    window.scroll({
                      top: 0,
                      left: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  Refund Policy
                </Link>
              </li>
              <li className="mt-3">
                <Link
                  className="text-dark "
                  to="/web-terms-use"
                  onClick={() => {
                    window.scroll({
                      top: 0,
                      left: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  Website Terms of Use
                </Link>
              </li>
            </ul>
          </Col>

          <Col sm={12} md={3}>
            <Card className="card">
              <Card.Body>
                <Card.Title>Join Our Newsletter</Card.Title>
                <Form onSubmit={sendEmail}>
                  <InputGroup className="mb-3">
                    <Form.Control
                      placeholder="Enter email"
                      aria-label="Enter email"
                      aria-describedby="basic-addon2"
                      ref={emailRef}
                      type="email"
                    />
                    <Button variant="outline-secondary" id="button-addon2" type="submit">
                      Send
                    </Button>
                  </InputGroup>
                </Form>

                <Card.Text>Stay up-to-date with the latest news</Card.Text>
              </Card.Body>
            </Card>
            <div className="d-flex">
              <img
                width={130}
                className="me-3 mt-3 mb-2"
                src="https://cdn.vascontact.com/img/playstore.png"
                alt="err"
              />
              <img
                width={130}
                className="me-3 mt-3 mb-2"
                src="https://cdn.vascontact.com/img/appstore.png"
                alt="err"
              />
            </div>
          </Col>
        </Row>

        <p
          className="text-center text-body-secondary border-top pt-5"
          style={{ fontWeight: "bolder" }}
        >
          © {new Date().getFullYear()}{" "}
          <a href="#" className="text-dark">
            VAS CONTACT
          </a>
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
