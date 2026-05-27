import {
  Row,
  Col,
  Button,
  Form,
  FloatingLabel,
} from "react-bootstrap";
import swal from "sweetalert";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
const ContactForm = () => {
  const [check, setCheck] = useState<boolean>(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const sendEmail = (e: any) => {
    e.preventDefault();
    if (!emailRef.current!.value || !nameRef.current!.value || !phoneRef.current!.value || !subjectRef.current!.value || !messageRef.current!.value ) {
        swal("Please fill inputs","","warning")
    } else {
      emailjs
        .sendForm(
          "service_789cajr",
          "template_z0k6xeg",
          e.target,
          "lzj7aawuBK3QD-E1W"
        )
        .then(
          () => {
            swal("The message was sent with success", "", "success");
          },
          () => {
            swal("An error occurred", "", "error");
          }
        );
    }
  };
  return (
    <Form onSubmit={sendEmail}>
      <Row>
        <Col sm={12} md={6}>
          <Form.Group className="mb-3 py-3" controlId="formBasicEmail">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Full Name"
              name="name"
              ref={nameRef}
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className="mb-3 py-3" controlId="formBasicEmail">
            <Form.Label>Email </Form.Label>
            <Form.Control
              type="email"
              placeholder="email@example.com"
              name="email"
              ref={emailRef}
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className="mb-3 py-3" controlId="formBasicEmail">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              type="tel"
              placeholder="Phone number"
              name="phone"
              ref={phoneRef}
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className="mb-3 py-3" controlId="formBasicEmail">
            <Form.Label>Subject</Form.Label>
            <Form.Control
              type="text"
              placeholder="How can we help?"
              name="subject"
              ref={subjectRef}
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={12} className="mt-3">
          <FloatingLabel controlId="floatingTextarea2" label="Message">
            <Form.Control
              as="textarea"
              placeholder="Your Message"
              style={{ height: "100px" }}
              name="message"
              ref={messageRef}
            />
          </FloatingLabel>
        </Col>
      </Row>

      <center>
        <Button
          className={`vbtn mt-4 rounded-5 ${check ? "disabled" : ""}`}
          type="submit"
          onClick={() => {
            setCheck(true);
            setTimeout(() => {
              setCheck(false);
            }, 2000);
          }}
        >
          {check ? "Sending..." : "Send Message"}
        </Button>
      </center>
    </Form>
  );
};

export default ContactForm;
