import axios from "axios";
import {  useContext, useRef, useState } from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ApiEndPointContext } from "../../context/ApiEndPointContext";
import swal from "sweetalert";


const ForgotPassword = () => {
  const emailRef: any = useRef<HTMLInputElement>(null);
  const [check, setCheck] = useState<boolean>(false);
  const {apiEndPoint,headers} = useContext(ApiEndPointContext);
  const loginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post(`${apiEndPoint.replace("/client", "/auth/forgot-password")}`,{
      email:emailRef.current!.value
    },{headers}).then(function (response) {

        if (response.status === 200) {
          swal('Please, check inbox',"","success");
          setTimeout(()=>{window.location.assign('/login')},2000)
        }else{
          swal('Email is wrong!',"","error");
        }

    }).catch(()=>{
      swal('Email is wrong!',"","error");
    })

  };
  return (
    <div className="login">
      <div className="top-intro">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Forgot Password</h1>
          </Container>
        </div>
      </div>
      <section className=" mt-5 ">
        <h1 className="text-center my-3">Forgot password ?</h1>
        <p className="text-center ">Please enter your email.</p>
        <Container>
          <div className="d-flex align-items-center justify-content-center">
            <Col sm={12} md={5} className="right p-5 border my-5 rounded">
              <Form onSubmit={loginSubmit}>
                <Row>
                  <Col sm={12} md={12}>
                    <Form.Group
                      className="mb-3 py-3"
                      controlId="formBasicEmail"
                    >
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter email"
                        ref={emailRef}
                      />
                    </Form.Group>
                  </Col>
              
                </Row>

                <center>
                  <div className="d-flex flex-column">
                    <Button
                      onClick={() => {
                        setCheck(true);
                        setTimeout(() => {
                          setCheck(false);
                        }, 2000);
                      }}
                      className={`vbtn mt-4 rounded-5 ${
                        check ? "disabled" : ""
                      }`}
                      type="submit"
                    >
                      {check ? "Checking..." : "Send"}
                    </Button>
                    <Link
                      onClick={() => {
                        window.scroll({ top: 0, left: 0, behavior: "smooth" });
                      }}
                      className="btn border rounded-5 mt-3"
                      to="/register"
                    >
                      Create your VASCONTACT account{" "}
                    </Link>
              
                  </div>
                </center>
              </Form>
            </Col>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ForgotPassword;
