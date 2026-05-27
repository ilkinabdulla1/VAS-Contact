import axios from "axios";
import {  useContext, useRef, useState } from "react";
import { Container, Row, Col, Button, Form, InputGroup } from "react-bootstrap";
import { useParams } from "react-router-dom";

import swal from "sweetalert";
import { ApiEndPointContext } from "../../context/ApiEndPointContext";

const ResetPassword = () => {
  const firstPassRef: any = useRef<HTMLInputElement>(null);
  const secondPassRef: any = useRef<HTMLInputElement>(null);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  const {resetToken} = useParams();
  const [check, setCheck] = useState<boolean>(false);
  const [inputtype, setInputtype] = useState("password");

  
  const loginSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstPassRef.current?.value || !secondPassRef.current?.value) {
      swal("Please, fill in the inputs.", "I can verify when we fill in the blanks.", "warning");
    }else{
      axios.put(`${apiEndPoint.replace("/client", "/auth/client/reset-password")}/${resetToken}`,{
        password:secondPassRef.current?.value
      },{ headers })
      .then(res=>{
        if (res.status === 200) {
          swal(
            "Your password has been successfully changed",
            "",
            "success"
          );
        setTimeout(() => {
            window.location.assign('/login');
        }, 2000);
        }else{
          swal(
            "Something went wrong",
            "Please try again",
            "error"
          );
        }
      }).catch(()=>{
        swal("Something went wrong", "Please try again", "error");
      })
    }
    
  };
  
  
  return (
    <div className="login">
      <div className="top-intro">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Reset Password</h1>
          </Container>
        </div>
      </div>
      <section className=" mt-5 ">
        <h1 className="text-center my-3">Create new password</h1>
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
                      <Form.Label>New password</Form.Label>
                      <Form.Control
                         type={inputtype}
                        placeholder="Enter new password"
                        ref={firstPassRef}
                      />
                    </Form.Group>
                  </Col>
                  <Col sm={12} md={12}>
                    <Form.Group
                      className="mb-3 py-3"
                      controlId="formBasicEmail"
                    >
                      <Form.Label>Confirm Password </Form.Label>
                      <InputGroup className="mb-1">
                        <Form.Control
                          placeholder="Enter confirm password"
                          type={inputtype}
                          ref={secondPassRef}
                        />
                        <Button
                          onClick={() => {
                            inputtype === "password"
                              ? setInputtype("text")
                              : setInputtype("password");
                          }}
                          className="vbtn"
                          type="button"
                          id="button-addon2"
                        >
                          <i
                            className={`fa-solid ${
                              inputtype === "password"
                                ? "fa-eye"
                                : "fa-eye-slash"
                            }`}
                          ></i>
                        </Button>
                      </InputGroup>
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
                      {check ? "Checking..." : "Reset"}
                    </Button>
                
        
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

export default ResetPassword;
