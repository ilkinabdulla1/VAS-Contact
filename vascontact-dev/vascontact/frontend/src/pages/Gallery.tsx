import { Col, Container, Row } from "react-bootstrap";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ApiEndPointContext } from "../context/ApiEndPointContext";
const Gallery = () => {
  const [gallery, setGallery] = useState<any[]>([]);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  useEffect(() => {
  axios.get(`${apiEndPoint}/galery`, { headers })
      .then((res) => {
        setGallery(res.data.data);
      });
  }, []);
  return (
    <div className="gallery">
      <div className="top-intro" data-aos="fade-up">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Gallery</h1>
          </Container>
        </div>
      </div>
      <Container data-aos="fade-right">
        <Row className="g-5 my-5">
          {gallery.map((item: any) => (
            <Col key={item.id} sm={12} md={4}>
              <img
                className="rounded-5"
                height={300}
                src={item.image}
                alt="err"
              />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Gallery;
