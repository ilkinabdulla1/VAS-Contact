import axios from "axios";
import { useContext, useRef, useState } from "react";
import { Container, Row, Col, Button, Form, InputGroup } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ApiEndPointContext } from "../../context/ApiEndPointContext";
import Cookies from "universal-cookie";
import swal from "sweetalert";

const Login = () => {
  const emailRef: any = useRef<HTMLInputElement>(null);
  const passRef: any = useRef<HTMLInputElement>(null);
  const [check, setCheck] = useState<boolean>(false);
  const [inputtype, setInputtype] = useState("password");
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  const cookies = new Cookies(null, { path: "/" });
  const loginSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailRef.current?.value || !passRef.current?.value) {
      swal("Please, fill in the inputs.", "I can verify when we fill in the blanks.", "warning");
      return;
    }

    const loginUrl = apiEndPoint.replace("/client", "/auth/login");

    axios
      .post(
        loginUrl,
        {
          email: emailRef.current.value,
          password: passRef.current.value,
        },
        { headers }
      )
      .then((response) => {
        if (response.status === 200 || response.status === 201) {
          axios
            .get(`${apiEndPoint}/user`, { headers })
            .then((res) => {
              const user: any = res.data.users.find(
                (p: any) => p.email === emailRef.current?.value
              );
              if (!user) {
                swal("Please, try again!", "Something is wrong!", "error");
                return;
              }
              cookies.set("vascontact", user._id, { secure: true, sameSite: "strict" });
              localStorage.setItem("usrn", user.name);
              localStorage.setItem("customerid", user.customerCode);
              swal("Login successfully!", "You will be automatically redirected to the home page!", "success");
              setTimeout(() => {
                window.location.assign("/");
              }, 1500);
            })
            .catch(() => {
              swal("Please, try again!", "Something is wrong!", "error");
            });
        }
      })
      .catch(() => {
        swal("Please, try again!", "Something is wrong!", "error");
      });
  };
  return (
    <div className="login">
      <div className="top-intro">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Login</h1>
          </Container>
        </div>
      </div>
      <section className=" mt-5 ">
        <h1 className="text-center my-3">Welcome Back!</h1>
        <p className="text-center ">Please log in to access your account.</p>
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
                  <Col sm={12} md={12}>
                    <Form.Group
                      className="mb-3 py-3"
                      controlId="formBasicEmail"
                    >
                      <Form.Label>Password </Form.Label>
                      <InputGroup className="mb-1">
                        <Form.Control
                          placeholder="Enter password"
                          type={inputtype}
                          ref={passRef}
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
                      {check ? "Checking..." : "Sign in"}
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
                    <Link
                      onClick={() => {
                        window.scroll({ top: 0, left: 0, behavior: "smooth" });
                      }}
                      className="btn border rounded-5 mt-3"
                      to="/forgotpassword"
                    >
                      Forgot password ?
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

export default Login;
