import { useContext} from "react";
import {  Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import slug from 'slugify';
import { BuyServiceContext } from "../../context/BuyServiceContext";
import { useCart } from "react-use-cart";
const Services = () => {

  const [service] = useContext(BuyServiceContext);
  const { addItem } = useCart();

  const addCart = (id:string,item:any)=>{
    swal("The service has been successfully added to your cart.","Please, check your cart.","success").then(()=>{addItem({id:id,...item})})
  }

  return (
    <div className="get-service">
      <div className="top-intro" data-aos="fade-right">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Get Services</h1>
          </Container>
        </div>
      </div>
      <section className="my-5" data-aos="fade-up">
        <h2 className="text-center">
          <strong>Buy now</strong>
          <p style={{fontSize:"20px",marginTop:"10px"}}>AVS (Added Value Service)</p>
        </h2>
        <p className="text-center my-4">
          We offer a wide range of services to make your visa and immigration{" "}
          <br /> process hassle-free
        </p>
        <Container>
          <Row className="g-3">
            {service &&service.map((item:any,c:number) => (
              <Col sm={12} md={4} key={c}>
                <Card>
                  <Card.Img
                    variant="top"
                    src={item.image}
                    height={300}
                    style={{objectFit:"cover"}}
                  />
                  <Card.Body>
                    <Card.Title>{item.title}</Card.Title>
                    <Card.Text>
                    {item.miniDesc.substring(0,20)}...
                    </Card.Text>
                    <Card.Text style={{fontWeight:"bolder"}}>
                    {item.price} AZN
                    </Card.Text>
                    <Button style={{ padding: "10px 15px" }} className="vbtn btn btn-dark me-3" onClick={()=>{addCart(item._id,item)}}><i className="fa-solid fa-cart-arrow-down"></i> Add to cart</Button>
                    <Link
                    to={`/buyservice/${slug(item.title)}`}
                      style={{ padding: "10px 15px" }}
                      className="btn btn-outline-dark border rounded-2  b-5"
                    >Read More</Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Services;
