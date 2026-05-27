import { Col, Container, Row, ListGroup, Badge } from "react-bootstrap";
import LeftBar from "../../components/LeftBar";
import { LinkContainer } from "react-router-bootstrap";
import { useContext, useEffect, useState } from "react";
import { ApiEndPointContext } from "../../context/ApiEndPointContext";
import axios from "axios";
import { useParams } from "react-router-dom";
const OrderList = () => {
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  const [user, setUser] = useState([]);
  const [order, setOrder] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    axios
      .get(`${apiEndPoint}/user`, { headers })
      .then(function (response: any) {
        setUser(response.data.users);
      });

    axios
      .get(`${apiEndPoint}/order`, { headers })
      .then(function (response: any) {
        setOrder(response.data.order);
      });
  }, []);

  const userdetails: any = user.find((p: any) => p._id.toString() === id);
  let orderData: any = [];

  if (!userdetails) {
  } else {
    userdetails.order.map((i: any, c: number) =>
      orderData.push(
        ...order.filter((p: any) => p._id === userdetails.order[c])
      )
    );
  }

  return (
    <div className="account">
      <div className="top-intro">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Order list</h1>
          </Container>
        </div>
      </div>

      <section className="mb-5">
        <h1 className="text-center my-3">Orders:</h1>
        <p className="text-center ">You have a order</p>
        <Container>
          <Row>
            <LeftBar />
            <Col sm={12} md={9} className="right p-5 border  rounded">
              {!userdetails ? (
                <div className="d-flex align-items-center justify-content-center">
                  <p style={{ fontSize: "40px" }} className="my-5">
                    Loading...
                  </p>
                </div>
              ) : (
                <>
                  {orderData.length === 0 ? (
                    <p className="alert alert-warning text-center">
                      You have not order
                    </p>
                  ) : (
                    <ListGroup as="ol" numbered>
                      {orderData.map((item: any, c: number) => (
                        <LinkContainer to={`/account/orderdetail/${item._id}`} key={c}>
                          <ListGroup.Item
                            as="li"
                            className="d-flex justify-content-between align-items-start"
                          >
                            <div className="ms-2 me-auto">
                              <div className="fw-bold">
                                {item.serviceDetails.length > 1 ? item.serviceDetails[0].title+", etc." : item.serviceDetails[0].title}
                              </div>
                              {item.amount} AZN
                            </div>
                            <div className="d-flex flex-column">
                              <Badge
                                bg={`${item.status === "waiting"
                                    ? "warning"
                                    : item.status === "cancel"
                                      ? "danger"
                                      : "success"
                                  }`}
                                pill
                              >
                                {item.status}
                              </Badge>
                              <button className="btn vbtn " style={{ fontSize: "12px", color: "#fff", marginTop: "5px" }}>Read more</button>
                            </div>
                          </ListGroup.Item>
                        </LinkContainer>
                      ))}
                    </ListGroup>
                  )}
                </>
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default OrderList;
