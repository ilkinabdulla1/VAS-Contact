import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Col, Container, Accordion, Button, Row } from "react-bootstrap";
import { ApiEndPointContext } from "../context/ApiEndPointContext";
import { Link } from "react-router-dom";
import { LinkContainer } from "react-router-bootstrap";
const Faq = () => {
    const { apiEndPoint, headers } = useContext(ApiEndPointContext);
    const [faq, setFaq] = useState<any>([]);
    useEffect(()=>{
        axios
        .get(`${apiEndPoint}/faq`, { headers })
          .then((res) => {
            setFaq(res.data.faq);
          });
    },[])
  return (
    <div className="faq">
    <div className="top-intro" data-aos="fade-right">
      <div className="color d-flex align-items-center">
        <Container>
          <h1 className="faq-h1">A frequently asked questions</h1>
        </Container>
      </div>
    </div>

    <section className="faq d-flex align-items-center justify-content-center w-100 flex-column  mb-5">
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
          <LinkContainer to="/contact"><Button  onClick={()=>{window.scroll({
                      top: 0,
                      left: 0,
                      behavior: "smooth",
                    });}} className="vbtn mt-5">Contact now</Button></LinkContainer>
    </section>
  </div>
  )
}

export default Faq