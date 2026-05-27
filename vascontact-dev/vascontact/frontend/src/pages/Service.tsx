import { Card, Col, Container, Row } from "react-bootstrap"

import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ApiEndPointContext } from "../context/ApiEndPointContext";

const Service = () => {
  const [service,setService] = useState<any[]>([]);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  useEffect(() => {
    axios.get(`${apiEndPoint}/service`, { headers })
    .then(res => {
      setService(res.data.data);
      
    });
}, []); 
  return (
    <div className="service ">
      <div className="top-intro" data-aos="fade-right">
            <div className="color d-flex align-items-center">
              <Container>
                <h1>Service</h1>
              </Container>
            </div>
        </div>
        <section className="my-5" data-aos="fade-up">
        <h2 className="text-center">
          <strong>Our Service</strong>
        </h2>
        <p className="text-center my-4">
          We offer a wide range of services to make your visa and immigration{" "}
          <br /> process hassle-free
        </p>
        <Container>
          <Row className="g-3">

          {service.map((item:any,index:number)=>(
            <Col key={index} sm={12} md={4}>
              <Card>
                <div className="d-flex align-items-center justify-content-center">
                  <Card.Img   variant="top mb-3" src={item.image} />
                </div>
                <Card.Body>
                  <Card.Title className="text-center">{item.title}</Card.Title>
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
    </div>
  )
}

export default Service