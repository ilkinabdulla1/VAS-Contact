import { Badge, Col, Container, Row } from "react-bootstrap"
import LeftBar from "../../components/LeftBar"
import { useParams } from "react-router-dom"
import { ApiEndPointContext } from "../../context/ApiEndPointContext";
import { useContext, useEffect, useState } from "react";
import vaslogo from '../../assets/img/vaslogo.jpg';
import barcodeElem from '../../assets/img/barkod-elem.jpg';
import paid from '../../assets/img/paid.jpg';

import axios from "axios";
// import { usePDF } from "react-to-pdf";
import generatePDF, { Options } from "react-to-pdf";
const OrderDetails = () => {
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);
  // const { toPDF, targetRef } = usePDF({filename: 'invoice.pdf'});
  const options: Options = {
    filename: `vascontact-receipt-userid-${localStorage.getItem('customerid')}.pdf`,
    page: {
      margin: 20
    }
  };

  const [contact, setContact] = useState<any>([]);


  const getTargetElement = () => document.getElementById("pdf-start");

  const downloadPdf = () => generatePDF(getTargetElement, options);

  const [order, setOrder] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    axios
      .get(`${apiEndPoint}/contactSetting`, { headers })
      .then((res) => {
        setContact(res.data.contactSetting[0]);
      });

    axios
      .get(`${apiEndPoint}/order`, { headers })
      .then(function (response: any) {
        setOrder(response.data.order);
      });
  }, []);

  const orderdetail: any = order.find((p: any) => p._id == id);




  return (
    <div className="account">
      <div className="top-intro">
        <div className="color d-flex align-items-center">
          <Container>
            <h1>Order details</h1>
          </Container>
        </div>
      </div>
      <section className="mb-5" id="doc">
        <h1 className="text-center my-3">Orders:</h1>
        <p className="text-center ">You have a order</p>
        <Container>
          <Row>
            <LeftBar />
            <Col sm={12} md={9} className="right p-5 border  rounded">
              <Row>
                <Col sm={12} md={12} className="right p-5 border  rounded shadow-lg">

                  {!orderdetail ? <div className="d-flex align-items-center justify-content-center">
                    <p style={{ fontSize: "40px" }} className="my-5">
                      Loading...
                    </p>
                  </div> :
                    <>
                      <ul id="pdf-start" >
                        <center><img className="order-logo" width={300} src={vaslogo} alt="logo" /></center>
                        <li><p style={{ fontSize: "45px", fontWeight: "bolder" }} className={`text-center ${orderdetail.status === "waiting"
                          ? "text-warning"
                          : orderdetail.status === "cancel"
                            ? "text-warning"
                            : "text-success"
                          }`}>RECEIPT</p></li>
                        <li className="d-flex flex-column align-items-center justify-content-center">
                          <p style={{ fontSize: "25px", fontWeight: "bolder" }} className="or-vc">VASCONTACT LLC</p>
                          <p>Visa Application Center</p>
                          <p> {contact.address}</p>
                        </li>

                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>ORDER ID: {orderdetail._id}</span></li>
                        <hr className="mx-5" />
                        {orderdetail.serviceDetails.map((item: any) => (
                          <>
                            <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Service: {item.title}</span></li>
                            <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Price: {item.price} AZN</span></li>
                          </>
                        ))}

                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Total price:{orderdetail.amount} AZN </span></li>
                        <hr className="mx-5" />
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Date: {orderdetail.orderTime}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Pay status: </span> <Badge
                          bg={`${orderdetail.status === "waiting"
                            ? "warning"
                            : orderdetail.status === "cancel"
                              ? "danger"
                              : "success"
                            }`}
                          pill
                        >
                          {orderdetail.status}
                        </Badge></li>
                        <hr className="mx-5" />
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>USER ID: {localStorage.getItem('customerid')}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Name: {orderdetail.name}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Surname: {orderdetail.surname}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Phone number: {orderdetail.phone}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Email: {orderdetail.email}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Passport number: {orderdetail.passposrtNumber}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>FIN: {orderdetail.fin}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Country: {orderdetail.country}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>City: {orderdetail.city}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Address: {orderdetail.address}</span></li>
                        <li className="mt-2 ms-5"><span style={{ fontWeight: "bolder" }}>Zip code: {orderdetail.zipCode}</span></li>
                        <li className="d-flex justify-content-center my-3">Thank you for your visit in VAS Contact Application Center</li>

                        <li className="d-flex flex-column align-items-center justify-content-center">
                          {orderdetail.status === "completed" ? <img style={{ transform: "translate(134px,-300px)" }} width={200} src={paid} /> : ""}
                          <img width={200} src={barcodeElem} alt="" />
                          <span >VC-{localStorage.getItem('customerid')}</span>
                        </li>
                      </ul>
                      <ul className="mt-5">

                        {orderdetail.status === "completed" ? <li className="ms-5">  <button onClick={downloadPdf} className="btn btn-warning mb-2"><i className="fa-solid fa-print"></i> Print </button></li> : ""}
                        <li className="ms-5">  <button onClick={() => {
                          window.history.back();
                        }} className="vbtn btn text-light">Back</button></li>
                      </ul>  </>}


                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default OrderDetails