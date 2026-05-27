import { Card, Col, Container, Row } from "react-bootstrap";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ApiEndPointContext } from "../context/ApiEndPointContext";
const Partner = () => {
  const [partner,setPartner] = useState<any[]>([]);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  useEffect(() => {
    axios.get(`${apiEndPoint}/partner`, { headers })
    .then(res => {
      setPartner(res.data.data);
    });
}, []); 
  return (
    <div className="partner">
      <div className="top-intro" data-aos="fade-right">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Partner</h1>
          </Container>
        </div>
      </div>
      <Container className="my-5" data-aos="fade-up">
        <Row className="g-5">
         {partner.map((item:any,index:number)=>(
              <Col key={index} sm={12} md={4}>
              <Card className="d-flex align-items-center p-5">
                <Card.Img height={300} variant="top" src={item.image} />
                <Card.Body>
                  <Card.Text> <a href="#" className="text-dark">{item.title}</a> </Card.Text>
                </Card.Body>
              </Card>
            </Col>
         ))}

        

         
        </Row>
      </Container>
    </div>
  );
};

export default Partner;
