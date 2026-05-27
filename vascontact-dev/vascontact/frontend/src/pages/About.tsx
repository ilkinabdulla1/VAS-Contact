import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Col, Container, Row, Accordion } from "react-bootstrap";
import ReactHtmlParser from 'react-html-parser';
import { ApiEndPointContext } from "../context/ApiEndPointContext";
const About = () => {
  const [faq, setFaq] = useState<any>([]);
  const [about, setAbout] = useState<any>([]);
  const [count, setCount] = useState<any>([]);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  useEffect(() => {
    axios
    .get(`${apiEndPoint}/about`, { headers })
      .then((res) => {
        setAbout(res.data.about[0]);
      });

    axios
    .get(`${apiEndPoint}/faq`, { headers })
      .then((res) => {
        setFaq(res.data.faq);
      });
    axios
    .get(`${apiEndPoint}/count`, { headers })
      .then((res) => {
        setCount(res.data.count);
      });

  }, []);

  const htmlString:any = about.text;
  return (
    <div className="about">
      <div className="top-intro" data-aos="fade-right">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>About</h1>
          </Container>
        </div>
      </div>
      <main data-aos="fade-up">
        <h1 className="text-center py-5">VASCONTACT</h1>
        <Row className="text">
          <Col sm={12} md={5} className="left">
            <img style={{"width":"100%"}} src={about.image} alt={about.title} />
          </Col>
          <Col sm={12} md={7} className="right">
            <h1 className="pt-5">{about.title}</h1>
            <p
              className="p-5 algn-txt"
              style={{ height: "500px", overflowY: "scroll" }}
            >
              { ReactHtmlParser(htmlString) }
          
            </p>
          </Col>
        </Row>
      </main>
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
      <section className="faq">
        <Container>
          <Row className="my-5">
            <Col
              sm={12}
              md={5}
              className="d-flex align-items-center justify-content-center"
            >
              <img
                width={250}
                src="https://cdn.vascontact.com/img/faq-leftr.svg"
                alt="err"
              />
            </Col>
            <Col sm={12} md={7}>
              <h1 className="text-center my-5">How we can help you ?</h1>
              <Accordion defaultActiveKey="0">
                {faq.map((item: any, index: string) => (
                  <Accordion.Item eventKey={index} key={index}>
                    <Accordion.Header>{item.title}</Accordion.Header>
                    <Accordion.Body>{item.text}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default About;
