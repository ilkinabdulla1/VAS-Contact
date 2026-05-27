import axios from "axios";
import emailjs from "@emailjs/browser";
import { useContext, useEffect, useState } from "react";
import {
  Container,
  Row,
  Col
} from "react-bootstrap";
import { ApiEndPointContext } from "../context/ApiEndPointContext";
import ContactForm from "../components/ContactForm";

const Contact = () => {
  const [contact, setContact] = useState<any>([]);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  useEffect(() => {
    axios.get(`${apiEndPoint}/contactSetting`, { headers }).then((res) => {
      setContact(res.data.contactSetting[0]);
    });
  }, []);

  return (
    <div className="contact">
      <div className="top-intro" data-aos="fade-right">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Contact</h1>
          </Container>
        </div>
      </div>
      <section className=" mt-5 " data-aos="fade-up">
        <h1 className="text-center my-3">Get in touch</h1>
        <p className="text-center ">
          We offer a wide range of services to make <br /> your visa and
          immigration process hassle-free
        </p>
        <Container>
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
    </div>
  );
};

export default Contact;
