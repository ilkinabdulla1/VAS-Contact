import { Button, Col, Container, Table } from "react-bootstrap";
import { useCart } from "react-use-cart";
import { LinkContainer } from "react-router-bootstrap";
import { Link } from "react-router-dom";

const Basket = () => {
  const { isEmpty, items, removeItem, updateItemQuantity, cartTotal } = useCart();
  return (
    <div className="basket">
      <div className="top-intro" data-aos="fade-right">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Basket</h1>
          </Container>
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-center flex-column my-5">
        {isEmpty ? (
          <div className="d-flex align-items-center justify-content-center flex-column">
            <p className="alert alert-info">You have not added any services to your cart.</p>
            <Link to={"/buyservice"} className="vbtn btn  text-light">Get Service</Link>
          </div>
        ) : (
            <Col sm={12} md={8}>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Service Photo</th>
                    <th>Service Name</th>
                    <th>Service Price</th>
                    <th>Service Quantity</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item: any, i: number) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>
                        <img width={70} src={item.image} alt="" />
                      </td>
                      <td>{item.title}</td>
                      <td>{item.price * item.quantity} AZN</td>
                      <td>
                        <Button
                          className="vbtn"
                          onClick={() =>
                            updateItemQuantity(
                              item.id,
                              (item.quantity ?? 0) - 1
                            )
                          }
                        >
                          -
                        </Button>
                        <span className="mx-2">{item.quantity}</span>
                        <Button
                          className="vbtn"
                          onClick={() =>
                            updateItemQuantity(
                              item.id,
                              (item.quantity ?? 0) + 1
                            )
                          }
                        >
                          +
                        </Button>
                      </td>
                      <td>
                        <Button
                          onClick={() => {
                            removeItem(item.id);
                          }}
                          variant="outline-danger"
                        >
                          X
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
                <p className="h2 mt-5">Total Price: <span className=" text-success h3">{cartTotal}AZN</span></p>
                <LinkContainer to="/checkout"><Button  variant="warning mt-3">Go to check out</Button></LinkContainer>
            </Col>
        )}
      </div>
    </div>
  );
};

export default Basket;
