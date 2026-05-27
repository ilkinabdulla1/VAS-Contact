import { Col, Container, Row } from "react-bootstrap";
import LeftBar from "../../components/LeftBar";
const PaymentTerm = () => {
  return (
    <div className="account">
      <div className="top-intro">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Payments</h1>
          </Container>
        </div>
      </div>

      <section className="mb-5">
        <h1 className="text-center my-3">Payment Methods:</h1>
        <p className="text-center ">Easy payment </p>
        <Container>
          <Row>
            <LeftBar />
            <Col sm={12} md={9} className="right p-5 border  rounded">
              <p className=" mb-4">
                <p>
                  Welcome to our Payment Method page! We offer various
                  convenient methods for you to complete your transactions
                  securely and efficiently. Please review the options below and
                  choose the one that best suits your preferences:
                </p>
                <ol>
                  <li>
                    <p>
                      <strong>Credit/Debit Card:</strong>
                    </p>
                    <ul>
                      <li>
                        We accept major credit and debit cards, including Visa,
                        Mastercard, American Express, and Discover. Simply enter
                        your card details during checkout, and your payment will
                        be processed securely.
                      </li>
                    </ul>
                  </li>
              
                  <li>
                    <p>
                      <strong>Bank Transfer:</strong>
                    </p>
                    <ul>
                      <li>
                        For customers who prefer bank transfers, we provide the
                        necessary information for you to initiate a direct
                        transfer from your bank account to ours. Please note
                        that bank transfer payments may take a few days to
                        clear.
                      </li>
                    </ul>
                  </li>
              
                </ol>
                <p>
                  Your security is our top priority, and we utilize
                  industry-standard encryption and security protocols to
                  safeguard your payment information. If you have any questions
                  or encounter any issues while making your payment, please
                  don't hesitate to contact our customer support team for
                  assistance.
                </p>
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default PaymentTerm;
