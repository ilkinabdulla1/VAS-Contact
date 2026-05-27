import { Form, Col, Container, Row, Button } from "react-bootstrap";
import LeftBar from "../../components/LeftBar";
import React, { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { ApiEndPointContext } from "../../context/ApiEndPointContext";
import { Link, useParams } from "react-router-dom";
import swal from "sweetalert";
const ChangePassword = () => {
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);

  const [user, setUser] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    axios
      .get(`${apiEndPoint}/user`, { headers })
      .then(function (response: any) {
        setUser(response.data.users);
      });
  }, []);

  const userdetails: any = user.find((p: any) => p._id.toString() === id);
  const currentPassRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLInputElement>(null);
  const againPassRef = useRef<HTMLInputElement>(null);

  const accountUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passRef.current?.value || !currentPassRef.current?.value || !againPassRef.current?.value) {
      swal("Please fill inputs", "", "warning");
      return;
    }
    if (passRef.current.value !== againPassRef.current.value) {
      swal("Password is different!");
      return;
    }

    const loginUrl = apiEndPoint.replace("/client", "/auth/login");
    axios
      .post(loginUrl, { email: userdetails.email, password: currentPassRef.current.value }, { headers })
      .then(() => {
        axios
          .put(
            `${apiEndPoint}/user/${userdetails._id}`,
            {
              name: userdetails.name,
              surname: userdetails.surname,
              phoneNumber: userdetails.phoneNumber,
              email: userdetails.email,
              password: passRef.current?.value,
            },
            { headers }
          )
          .then(() => {
            swal("Your account has been successfully updated", "", "success");
            localStorage.setItem("usrn", userdetails.name);
            setTimeout(() => {
              window.location.reload();
            }, 1500);
          })
          .catch(() => {
            swal("Something is wrong", "", "error");
          });
      })
      .catch(() => {
        swal("Password is wrong!", "", "error");
      });
  };

  return (
    <>
      <div className="account">
        <div className="top-intro">
          <div className="color d-flex align-items-center">
            <Container>
              <h1>Account</h1>
            </Container>
          </div>
        </div>

        <section className="mb-5">
          <h1 className="text-center my-3">Change password:</h1>
          <p className="text-center ">Your change password</p>
          <Container>
            <Row>
              <LeftBar />
              <Col sm={12} md={9} className="right p-5 border  rounded">
                {userdetails === undefined ? (
                  <div className="d-flex align-items-center justify-content-center">
                    <p style={{ fontSize: "40px" }} className="my-5">
                      Loading...
                    </p>
                  </div>
                ) : (
                  <Form onSubmit={accountUpdate}>
                    <Row>
                     
                      <Col sm={12} md={12}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Current password</Form.Label>
                          <Form.Control
                            ref={currentPassRef}
                            type="password"
                            placeholder="***************"
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>New password</Form.Label>
                          <Form.Control
                            ref={passRef}
                            type="password"
                            placeholder="***************"
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Again new password</Form.Label>
                          <Form.Control
                            ref={againPassRef}
                            type="password"
                            placeholder="***************"
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <center>
                      <div className="d-flex  flex-column w-50">
                    <div>
                    <Button
                    style={{width:"100%"}}
                          className="btn btn-warning mt-4 rounded-2"
                          type="submit"
                        >
                          Change
                        </Button>
                    </div>
                        <Link to={`/account/${userdetails._id}`}
                          className="vbtn btn btn-dark mt-4 rounded-2"
                          
                        >
                          Account setting
                        </Link>
                      </div>
                    </center>
                  </Form>
                )}
              </Col>
            </Row>
          </Container>
        </section>
      </div>
    </>
  );
};

export default ChangePassword;
