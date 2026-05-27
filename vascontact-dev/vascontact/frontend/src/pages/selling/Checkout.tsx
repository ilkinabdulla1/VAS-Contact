import { Container, Row, Col, Button, Form } from "react-bootstrap";
import slugify from "slugify";
import { BuyServiceContext } from "../../context/BuyServiceContext";
import { Link, useParams } from "react-router-dom";
import React, { useContext, useState } from "react";
import axios from "axios";
import { ApiEndPointContext } from "../../context/ApiEndPointContext";
import Cookies from "universal-cookie";
import swal from "sweetalert";
import { useCart } from "react-use-cart";
import { startPayment } from "../../components/StartPayment";

const Checkout = () => {
  const cookies = new Cookies(null, { path: "/" });
  const { slug } = useParams();
  const [check, setCheck] = useState(null);
  const [service] = useContext(BuyServiceContext);
  const { apiEndPoint, headers } = useContext(ApiEndPointContext);

  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [passport, setPassport] = useState("");
  const [fin, setFin] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [zipcode, setZipcode] = useState("");

  const { items, cartTotal } = useCart();
  const sendServiceId = [];
  items.map(item => (
    sendServiceId.push(item._id)
  ))


  const orderSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !surname || !phone || !email || !passport || !fin || !country || !city || !address || !zipcode) {
      swal("Please, fill inputs", "", "warning");
    } else {
      if (check === "on") {
        axios.post(`${apiEndPoint}/order`, {
          user: [cookies.get('vascontact')],
          serviceForSelling: sendServiceId,
          status: "waiting",
          amount: cartTotal,
          desc: "desctipyion",
          name: name,
          surname: surname,
          phone: phone,
          email: email,
          passposrtNumber: passport,
          fin: fin,
          country: country,
          city: city,
          address: address,
          zipCode: zipcode,
          serviceDetails: items

        }, { headers }).then(function (response) {
          if (response.status === 200 || response.status === 201) {
            // swal("Good job!", "Your order has been successfully created!", "success");
            // console.log(response.data.order.kapitalData.paymentUrl);
            startPayment(cartTotal);
            // console.log(response);


          } else {
            swal("Please, try again!", "Something is wrong!", "error");
          }
        })
          .catch(function (error) {
            swal("Please, try again!", error.response.data, "warning");
            // console.log(error.response.data);
          });

      } else {
        swal("Please make sure the fields are filled in correctly", "", "warning");
      }

    }

  };

  return (
    <>

      <div className="login">
        <div className="top-intro">
          <div className="color d-flex align-items-center">
            <Container>
              <h1>Checkout</h1>
            </Container>
          </div>
        </div>
        <section className=" mt-5 ">
          <h1 className="text-center my-3">Checkout service</h1>
          <p className="text-center ">Please fill inputs</p>
          <Container>
            <div className="d-flex align-items-center justify-content-center">
              <Row>

                <Col sm={12} md={9}>
                  <Col sm={12} md={12} className="right p-5 border my-5 rounded">
                    <Form onSubmit={orderSubmit}>
                      <Row>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>Name</Form.Label>
                            <Form.Control onChange={e => setName(e.target.value)} type="text" placeholder="Enter name" />
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>Surname</Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Enter surname"
                              onChange={e => setSurname(e.target.value)}
                            />
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                              type="tel"
                              placeholder="Enter number"
                              onChange={e => setPhone(e.target.value)}
                            />
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>Email</Form.Label>
                            <Form.Control onChange={e => setEmail(e.target.value)} type="email" placeholder="Enter email" />
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>Passport number (XXXXXXXXXX)</Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Enter adress"
                              onChange={e => setPassport(e.target.value)}
                            />
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>ID number</Form.Label>
                            <Form.Control onChange={e => setFin(e.target.value)} type="text" placeholder="Enter code" />
                          </Form.Group>
                        </Col>
                        <Col sm={12} md={9}>
                          <p style={{ fontWeight: "bolder" }}>
                            Address Information:
                          </p>
                        </Col>


                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>Country</Form.Label>

                            <Form.Select
                              onChange={e => setCountry(e.target.value)}
                              aria-label="Enter country"

                            >
                              <option>Enter country</option>
                              <option value="Afghanistan">Afghanistan</option>
                              <option value="Åland">Åland Islands</option>
                              <option value="Albania">Albania</option>
                              <option value="Algeria">Algeria</option>
                              <option value="American">American Samoa</option>
                              <option value="Andorra">Andorra</option>
                              <option value="Angola">Angola</option>
                              <option value="Anguilla">Anguilla</option>
                              <option value="Antarctica">Antarctica</option>
                              <option value="Antigua">Antigua and Barbuda</option>
                              <option value="Argentina">Argentina</option>
                              <option value="Armenia">Armenia</option>
                              <option value="Aruba">Aruba</option>
                              <option value="Australia">Australia</option>
                              <option value="Austria">Austria</option>
                              <option value="Azerbaijan">Azerbaijan</option>
                              <option value="Bahamas">Bahamas</option>
                              <option value="Bahrain">Bahrain</option>
                              <option value="Bangladesh">Bangladesh</option>
                              <option value="Barbados">Barbados</option>
                              <option value="Belarus">Belarus</option>
                              <option value="Belgium">Belgium</option>
                              <option value="Belize">Belize</option>
                              <option value="Benin">Benin</option>
                              <option value="Bermuda">Bermuda</option>
                              <option value="Bhutan">Bhutan</option>
                              <option
                                value="
                          Bolivia"
                              >
                                Bolivia (Plurinational State of)
                              </option>
                              <option value="Bosnia">Bosnia and Herzegovina</option>
                              <option value="Botswana">Botswana</option>
                              <option value="Bouvet">Bouvet Island</option>
                              <option value="Brazil">Brazil</option>
                              <option
                                value="
                          British"
                              >
                                British Indian Ocean Territory
                              </option>
                              <option value="Brunei">Brunei Darussalam</option>
                              <option value="Bulgaria">Bulgaria</option>
                              <option value="Burkina">Burkina Faso</option>
                              <option value="Burundi">Burundi</option>
                              <option value="Cabo">Cabo Verde</option>
                              <option value="Cambodia">Cambodia</option>
                              <option value="Cameroon">Cameroon</option>
                              <option value="Canada">Canada</option>
                              <option value="Caribbean">Caribbean Netherlands</option>
                              <option value="Cayman">Cayman Islands</option>
                              <option value="Central">
                                Central African Republic
                              </option>
                              <option value="Chad">Chad</option>
                              <option value="Chile">Chile</option>
                              <option value="China">China</option>
                              <option value="Christmas">Christmas Island</option>
                              <option value="Cocos">Cocos (Keeling) Islands</option>
                              <option value="Colombia">Colombia</option>
                              <option value="Comoros">Comoros</option>
                              <option value="Congo">Congo</option>
                              <option
                                value="
                          Congo"
                              >
                                Congo, Democratic Republic of the
                              </option>
                              <option value="Cook Islands">Cook Islands</option>
                              <option value="Costa Rica">Costa Rica</option>
                              <option value="Croatia">Croatia</option>
                              <option value="Cuba">Cuba</option>
                              <option value="Curaçao">Curaçao</option>
                              <option value="Cyprus">Cyprus</option>
                              <option value="Czech Republic">Czech Republic</option>
                              <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                              <option value="Denmark">Denmark</option>
                              <option value="Djibouti">Djibouti</option>
                              <option value="Dominica">Dominica</option>
                              <option value="Dominican Republic">
                                Dominican Republic
                              </option>
                              <option value="Ecuador">Ecuador</option>
                              <option value="Egypt">Egypt</option>
                              <option value="El Salvador">El Salvador</option>
                              <option value="Equatorial Guinea">
                                Equatorial Guinea
                              </option>
                              <option value="Eritrea">Eritrea</option>
                              <option value="Estonia">Estonia</option>
                              <option value="Eswatini (Swaziland)">
                                Eswatini (Swaziland)
                              </option>
                              <option value="Ethiopia">Ethiopia</option>
                              <option value="Falkland (Malvinas)">
                                Falkland Islands (Malvinas)
                              </option>
                              <option value="Faroe Islands">Faroe Islands</option>
                              <option value="Fiji">Fiji</option>
                              <option value="Finland">Finland</option>
                              <option value="France">France</option>
                              <option value="French Guiana">French Guiana</option>
                              <option value="French Polynesia">
                                French Polynesia
                              </option>
                              <option value="French Southern Territories">
                                French Southern Territories
                              </option>
                              <option value="Gabon">Gabon</option>
                              <option value="Gambia">Gambia</option>
                              <option value="Georgia">Georgia</option>
                              <option value="Germany">Germany</option>
                              <option value="Ghana">Ghana</option>
                              <option value="Gibraltar">Gibraltar</option>
                              <option value="Greece">Greece</option>
                              <option value="Greenland">Greenland</option>
                              <option value="Grenada">Grenada</option>
                              <option value="Guadeloupe">Guadeloupe</option>
                              <option value="Guam">Guam</option>
                              <option value="Guatemala">Guatemala</option>
                              <option value="Guernsey">Guernsey</option>
                              <option value="Guinea">Guinea</option>
                              <option value="Guinea-Bissau">Guinea-Bissau</option>
                              <option value="Guyana">Guyana</option>
                              <option value="Haiti">Haiti</option>
                              <option
                                value="
                          Heard Island and Mcdonald Islands"
                              >
                                Heard Island and Mcdonald Islands
                              </option>
                              <option value="Honduras">Honduras</option>
                              <option value="Hong">Hong Kong</option>
                              <option value="Hungary">Hungary</option>
                              <option value="Iceland">Iceland</option>
                              <option value="India">India</option>
                              <option value="Indonesia">Indonesia</option>
                              <option value="Iran">Iran</option>
                              <option value="Iraq">Iraq</option>
                              <option value="Ireland">Ireland</option>
                              <option value="Isle">Isle of Man</option>
                              <option value="Israel">Israel</option>
                              <option value="Italy">Italy</option>
                              <option value="Jamaica">Jamaica</option>
                              <option value="Japan">Japan</option>
                              <option value="Jersey">Jersey</option>
                              <option value="Jordan">Jordan</option>
                              <option value="Kazakhstan">Kazakhstan</option>
                              <option value="Kenya">Kenya</option>
                              <option value="Kiribati">Kiribati</option>
                              <option value="Korea">Korea, North</option>
                              <option value="Korea">Korea, South</option>
                              <option value="Kosovo">Kosovo</option>
                              <option value="Kuwait">Kuwait</option>
                              <option value="Kyrgyzstan">Kyrgyzstan</option>
                              <option
                                value="
                          Lao People's Democratic Republic"
                              >
                                Lao People's Democratic Republic
                              </option>
                              <option value="Latvia">Latvia</option>
                              <option value="Lebanon">Lebanon</option>
                              <option value="Lesotho">Lesotho</option>
                              <option value="Liberia">Liberia</option>
                              <option value="Libya">Libya</option>
                              <option value="Liechtenstein">Liechtenstein</option>
                              <option value="Lithuania">Lithuania</option>
                              <option value="Luxembourg">Luxembourg</option>
                              <option value="Macao">Macao</option>
                              <option value="Macedonia">Macedonia North</option>
                              <option value="Madagascar">Madagascar</option>
                              <option value="Malawi">Malawi</option>
                              <option value="Malaysia">Malaysia</option>
                              <option value="Maldives">Maldives</option>
                              <option value="Mali">Mali</option>
                              <option value="Malta">Malta</option>
                              <option value="Marshall">Marshall Islands</option>
                              <option value="Martinique">Martinique</option>
                              <option value="Mauritania">Mauritania</option>
                              <option value="Mauritius">Mauritius</option>
                              <option value="Mayotte">Mayotte</option>
                              <option value="Mexico">Mexico</option>
                              <option value="Micronesia">Micronesia</option>
                              <option value="Moldova">Moldova</option>
                              <option value="Monaco">Monaco</option>
                              <option value="Mongolia">Mongolia</option>
                              <option value="Montenegro">Montenegro</option>
                              <option value="Montserrat">Montserrat</option>
                              <option value="Morocco">Morocco</option>
                              <option value="Mozambique">Mozambique</option>
                              <option value="Myanmar">Myanmar (Burma)</option>
                              <option value="Namibia">Namibia</option>
                              <option value="Nauru">Nauru</option>
                              <option value="Nepal">Nepal</option>
                              <option value="Netherlands">Netherlands</option>
                              <option value="Netherlands">
                                Netherlands Antilles
                              </option>
                              <option value="New">New Caledonia</option>
                              <option value="New">New Zealand</option>
                              <option value="Nicaragua">Nicaragua</option>
                              <option value="Niger">Niger</option>
                              <option value="Nigeria">Nigeria</option>
                              <option value="Niue">Niue</option>
                              <option value="Norfolk">Norfolk Island</option>
                              <option value="Northern">
                                Northern Mariana Islands
                              </option>
                              <option value="Norway">Norway</option>
                              <option value="Oman">Oman</option>
                              <option value="Pakistan">Pakistan</option>
                              <option value="Palau">Palau</option>
                              <option value="Palestine">Palestine</option>
                              <option value="Panama">Panama</option>
                              <option value="Papua">Papua New Guinea</option>
                              <option value="Paraguay">Paraguay</option>
                              <option value="Peru">Peru</option>
                              <option value="Philippines">Philippines</option>
                              <option value="Pitcairn">Pitcairn Islands</option>
                              <option value="Poland">Poland</option>
                              <option value="Portugal">Portugal</option>
                              <option value="Puerto">Puerto Rico</option>
                              <option value="Qatar">Qatar</option>
                              <option value="Reunion">Reunion</option>
                              <option value="Romania">Romania</option>
                              <option value="Russian">Russian Federation</option>
                              <option value="Rwanda">Rwanda</option>
                              <option value="Saint">Saint Barthelemy</option>
                              <option value="Saint">Saint Helena</option>
                              <option value="Saint">Saint Kitts and Nevis</option>
                              <option value="Saint">Saint Lucia</option>
                              <option value="Saint">Saint Martin</option>
                              <option value="Saint">Saint Pierre and Miquelon</option>
                              <option
                                value="
                          Saint Vincent and the Grenadines"
                              >
                                Saint Vincent and the Grenadines
                              </option>
                              <option value="Samoa">Samoa</option>
                              <option value="San">San Marino</option>
                              <option value="Sao">Sao Tome and Principe</option>
                              <option value="Saudi">Saudi Arabia</option>
                              <option value="Senegal">Senegal</option>
                              <option value="Serbia">Serbia</option>
                              <option value="Serbia">Serbia and Montenegro</option>
                              <option value="Seychelles">Seychelles</option>
                              <option value="Sierra">Sierra Leone</option>
                              <option value="Singapore">Singapore</option>
                              <option value="Sint">Sint Maarten</option>
                              <option value="Slovakia">Slovakia</option>
                              <option value="Slovenia">Slovenia</option>
                              <option value="Solomon">Solomon Islands</option>
                              <option value="Somalia">Somalia</option>
                              <option value="South">South Africa</option>
                              <option
                                value="
                          South Georgia and the South Sandwich Islands"
                              >
                                South Georgia and the South Sandwich Islands
                              </option>
                              <option value="South">South Sudan</option>
                              <option value="Spain">Spain</option>
                              <option value="Sri">Sri Lanka</option>
                              <option value="Sudan">Sudan</option>
                              <option value="Suriname">Suriname</option>
                              <option value="Svalbard">Svalbard and Jan Mayen</option>
                              <option value="Sweden">Sweden</option>
                              <option value="Switzerland">Switzerland</option>
                              <option value="Syria">Syria</option>
                              <option value="Taiwan">Taiwan</option>
                              <option value="Tajikistan">Tajikistan</option>
                              <option value="Tanzania">Tanzania</option>
                              <option value="Thailand">Thailand</option>
                              <option value="Timor">Timor-Leste</option>
                              <option value="Togo">Togo</option>
                              <option value="Tokelau">Tokelau</option>
                              <option value="Tonga">Tonga</option>
                              <option value="Trinidad">Trinidad and Tobago</option>
                              <option value="Tunisia">Tunisia</option>
                              <option value="Turkey">Turkey (Azerbaijan)</option>
                              <option value="Turkmenistan">Turkmenistan</option>
                              <option value="Turks">Turks and Caicos Islands</option>
                              <option value="Tuvalu">Tuvalu</option>
                              <option value="U.S. Outlying Islands">
                                U.S. Outlying Islands
                              </option>
                              <option value="Uganda">Uganda</option>
                              <option value="Ukraine">Ukraine</option>
                              <option value="United">United Arab Emirates</option>
                              <option value="United">United Kingdom</option>
                              <option value="United">United States</option>
                              <option value="Uruguay">Uruguay</option>
                              <option value="Uzbekistan">Uzbekistan</option>
                              <option value="Vanuatu">Vanuatu</option>
                              <option value="Vatican">Vatican City Holy See</option>
                              <option value="Venezuela">Venezuela</option>
                              <option value="Vietnam">Vietnam</option>
                              <option value="Virgin">Virgin Islands, British</option>
                              <option value="Virgin">Virgin Islands, U.S</option>
                              <option value="Wallis">Wallis and Futuna</option>
                              <option value="Western">Western Sahara</option>
                              <option value="Yemen">Yemen</option>
                              <option value="Zambia">Zambia</option>
                              <option value="Zimbabwe">Zimbabwe</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>City</Form.Label>
                            <Form.Control onChange={e => setCity(e.target.value)} type="text" placeholder="Enter city" />
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>Address</Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Enter adress"
                              onChange={e => setAddress(e.target.value)}
                            />
                          </Form.Group>
                        </Col>

                        <Col sm={12} md={6}>
                          <Form.Group
                            className="mb-3 py-3"
                            controlId="formBasicEmail"
                          >
                            <Form.Label>ZIP Code</Form.Label>
                            <Form.Control onChange={e => setZipcode(e.target.value)} type="text" placeholder="Enter code" />
                          </Form.Group>
                        </Col>




                      </Row>

                      <center>
                        <div className="d-flex flex-column align-items-center ">
                          <p>
                            <input onChange={(e: any) => setCheck(e.target.value)} type="checkbox" className="me-1" />
                            <Link to="/terms-use">Term and conditions</Link>
                          </p>
                          <Button
                            style={{ width: "50%" }}
                            className="vbtn mt-4 rounded-5"
                            type="submit"
                          >
                            Submit
                          </Button>
                        </div>
                      </center>
                    </Form>
                  </Col>
                </Col>
                <Col sm={12} md={3} className="p-5 border my-5 rounded" style={{ height: "auto" }}>
                <p style={{ fontSize: "20px", fontWeight: "bolder" }}>Shopping Cart</p>
                  {items.map(item => (
                    <div>
                      
                      <p><span style={{ fontWeight: "bolder" }}> Service name</span>: {item.title}</p>
                      <p><span style={{ fontWeight: "bolder" }}>Service price</span>: {item.price} AZN</p>
                      <hr />

                    </div>
                  ))}
                  <p className="alert alert-info my-3">Tax may be calculated.</p>
                  <p><span style={{ fontSize: "17px", fontWeight: "bolder" }}>Total price</span>: <span className="text-success">{cartTotal} AZN</span></p>

                </Col>
              </Row>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
};

export default Checkout;
