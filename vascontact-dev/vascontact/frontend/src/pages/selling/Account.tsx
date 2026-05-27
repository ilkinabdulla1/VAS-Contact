import { Form, Col, Container, Row } from "react-bootstrap";
import LeftBar from "../../components/LeftBar";
import React, { useContext, useEffect,  useState } from "react";
import axios from "axios";
import { ApiEndPointContext } from "../../context/ApiEndPointContext";
import { Link, useParams } from "react-router-dom";
import swal from "sweetalert";




const Account = () => {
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
  
  const [name,setName] =useState<any>(null);
  const [surname,setSurname] =useState<any>(null);
  const [email,setEmail] =useState<any>(null);
  const [phone,setPhone] =useState<any>(null);
  const [pass,setPass] = useState<any>("");
  const [nationality,setNationality] = useState<any>(null);
  const [destinationCountry,setDestinationCountry] = useState<any>(null);
  const [residingCountry,setResidingCountry] = useState<any>(null);
  const [purposeVisit,setPurposeVisit] = useState<any>(null);
  const [startDate,setStartDate] = useState<any>(null);
  const [endDate,setEndDate] = useState<any>(null);
  const [visaCategory, setVisaCategory] = useState<string | null>(
    "General visa"
  );



  const accountUpdate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!pass) {
      swal("Please, press update button", "", "warning");
      return;
    }

    const loginUrl = apiEndPoint.replace("/client", "/auth/login");
    axios
      .post(loginUrl, { email: userdetails.email, password: pass }, { headers })
      .then(() => {
        axios
          .put(
            `${apiEndPoint}/user/${userdetails._id}`,
            {
              name: name === null ? userdetails.name : name,
              surname: surname === null ? userdetails.surname : surname,
              phoneNumber: phone === null ? userdetails.phoneNumber : phone,
              email: email === null ? userdetails.email : email,
              password: pass,
              nationality: nationality === null ? userdetails.nationality : nationality,
              destinationCountry: destinationCountry === null ? userdetails.destinationCountry : destinationCountry,
              residingCountry: residingCountry === null ? userdetails.residingCountry : residingCountry,
              purposeVisit: purposeVisit === null ? userdetails.purposeVisit : purposeVisit,
              startDate: startDate === null ? userdetails.startDate : startDate,
              endDate: endDate === null ? userdetails.endDate : endDate,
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
            swal("Make sure all boxes are filled.", "", "warning");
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
          <h1 className="text-center my-3">Account Settings:</h1>
          <p className="text-center ">Your change information</p>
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
                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Name</Form.Label>
                          <Form.Control
                            onChange={e=>setName(e.target.value)}
                            type="text"
                            required
                            // placeholder={userdetails.name}
                            defaultValue={userdetails.name}
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Surname</Form.Label>
                          <Form.Control
                            onChange={e=>setSurname(e.target.value)}
                            type="text"
                            required
                            defaultValue={userdetails.surname}
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Phone number</Form.Label>
                          <Form.Control
                            onChange={e=>setPhone(e.target.value)}
                            type="tel"
                            required
                            defaultValue={userdetails.phoneNumber}
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            onChange={e=>setEmail(e.target.value)}
                            type="email"
                            required
                            defaultValue={userdetails.email}
                          />
                        </Form.Group>
                      </Col>

                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Nationality</Form.Label>
                        
                                <Form.Select
                                onChange={e=>setNationality(e.target.value)}
                        aria-label="Enter nationality country"
                        required
                        defaultValue={userdetails.nationality}
                      >
                        <option>Enter nationality country</option>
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
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Destination Country</Form.Label>
                          <Form.Select
                              onChange={e=>setDestinationCountry(e.target.value)}
                        aria-label="Enter nationality country"
                        required
                        defaultValue={userdetails.destinationCountry}
                      >
                        <option>Enter nationality country</option>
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

                      <Col sm={12} md={12}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Residing Country</Form.Label>
                          <Form.Select
                              onChange={e=>setResidingCountry(e.target.value)}
                        aria-label="Enter nationality country"
                        required
                        defaultValue={userdetails.residingCountry}
                      >
                        <option>Enter nationality country</option>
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


                    


                      <Col sm={12} md={12}>
                    <Form.Group className="mb-3 py-3">
                      <Form.Label>Visa categories</Form.Label>
                      <Form.Select
                        aria-label="Enter visa category"
                        required
                        onChange={(e) => setVisaCategory(e.target.value)}
                      >
                        <option value="General visa">General visa</option>
                        <option value="UK visa">UK visa </option>
                        <option value="American visa">American visa</option>
                        <option value="Canada visa">Canada visa</option>
                        <option value="Schengen visa">Schengen visa</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col sm={12} md={12}>
                    <Form.Group className="mb-3 py-3">
                      <Form.Label>Purpose of the visit (Current: <span className="text-success">{userdetails.purposeVisit}</span>)</Form.Label>
                      {visaCategory === "General visa" ? (
                        <Form.Select
                          aria-label="Enter purpose of the visit"
                          defaultValue={userdetails.purposeVisit}   onChange={e=>setPurposeVisit(e.target.value)}
                        >
                          <optgroup label="Tourist Visa">
                            <option value="For short-term visits for tourism and leisure purposes.">
                              For short-term visits for tourism and leisure
                              purposes.
                            </option>
                          </optgroup>
                          <optgroup label="Business Visa">
                            <option value="For attending business meetings, conferences, or other work-related activities.">
                              For attending business meetings, conferences, or
                              other work-related activities.
                            </option>
                          </optgroup>
                          <optgroup label="Student Visa">
                            <option value="For individuals pursuing academic studies or participating in exchange programs.">
                              For individuals pursuing academic studies or
                              participating in exchange programs.
                            </option>
                          </optgroup>

                          <option value="Work Visa">Work Visa</option>
                        </Form.Select>
                      ) : visaCategory === "UK visa" ? (
                        <Form.Select
                          aria-label="Enter purpose of the visit"
                          defaultValue={userdetails.purposeVisit}   onChange={e=>setPurposeVisit(e.target.value)}
                        >
                          <optgroup label="Visitor Visas">
                            <option value="Standard Visitor Visa">
                              Standard Visitor Visa
                            </option>
                            <option value="Marriage Visitor Visa">
                              Marriage Visitor Visa
                            </option>
                            <option value="Permitted Paid Engagement Visa">
                              Permitted Paid Engagement Visa
                            </option>
                          </optgroup>
                          <optgroup label="Work Visas">
                            <option value="Skilled Worker Visa">
                              Skilled Worker Visa
                            </option>
                            <option value="Health and Care Worker Visa">
                              Health and Care Worker Visa
                            </option>
                            <option value="Intra-company Transfer Visa">
                              Intra-company Transfer Visa
                            </option>
                            <option value="Minister of Religion Visa (T2)">
                              Minister of Religion Visa (T2)
                            </option>
                            <option value="Sportsperson Visa (T2)">
                              Sportsperson Visa (T2)
                            </option>
                            <option value="Temporary Worker Visa (T5)">
                              Temporary Worker Visa (T5)
                            </option>
                            <option value="Graduate Visa">Graduate Visa</option>
                            <option value="High Potential">
                              High Potential Individual Visa
                            </option>
                            <option value="Innovator Visa">
                              Innovator Visa
                            </option>
                            <option value="Start-up">Start-up Visa</option>
                          </optgroup>
                          <optgroup label="Study Visas">
                            <option value="Student Visa">Student Visa</option>
                            <option value="Child Student Visa">
                              Child Student Visa
                            </option>
                          </optgroup>
                          <optgroup label="Family Visas">
                            <option value="Spouse or Partner Visa">
                              Spouse or Partner Visa
                            </option>
                            <option value="Parent Visa">Parent Visa</option>
                            <option value="Child Visa">Child Visa</option>
                            <option value="Dependent Adult Relative Visa">
                              Dependent Adult Relative Visa
                            </option>
                          </optgroup>
                          <optgroup label="Settlement (Indefinite Leave to Remain)">
                            <option value="Settlement after various qualifying periods">
                              Settlement after various qualifying periods
                            </option>
                          </optgroup>
                          <optgroup label="Other Visas">
                            <option value="Ancestry Visa">Ancestry Visa</option>
                            <option value="Representative of an Overseas Business Visa">
                              Representative of an Overseas Business Visa
                            </option>
                            <option value="Ancestry Visa">Ancestry Visa</option>
                            <option value="Ancestry Visa">Ancestry Visa</option>
                          </optgroup>
                          <optgroup label="Business Visas">
                            <option value="Investor Visa (Tier 1)">
                              {" "}
                              Investor Visa (Tier 1)
                            </option>
                            <option value=" Innovator Visa">
                              {" "}
                              Innovator Visa
                            </option>
                            <option value="Start-up Visa">
                              {" "}
                              Start-up Visa
                            </option>
                          </optgroup>
                        </Form.Select>
                      ) : visaCategory === "American visa" ? (
                        <Form.Select
                          aria-label="Enter purpose of the visit"
                          defaultValue={userdetails.purposeVisit}   onChange={e=>setPurposeVisit(e.target.value)}
                        >
                            <option value="B-1 (Business Visitor)">
                              B-1 (Business Visitor)
                            </option>
                            <option value="B-2 (Tourist Visitor)">
                              B-2 (Tourist Visitor)
                            </option>
                            <optgroup label="Work Visas">
                              <option value="H-1B (Specialty Occupations)">
                                H-1B (Specialty Occupations)
                              </option>
                              <option value="H-1B1 (Free Trade Agreement Professionals from Chile and Singapore)">
                                H-1B1 (Free Trade Agreement Professionals from
                                Chile and Singapore)
                              </option>
                              <option value="H-2A (Temporary Agricultural Workers)">
                                H-2A (Temporary Agricultural Workers)
                              </option>
                              <option value="H-2B (Temporary Non-Agricultural Workers)">
                                H-2B (Temporary Non-Agricultural Workers)
                              </option>
                              <option value="H-3 (Trainee)">
                                H-3 (Trainee)
                              </option>
                              <option value="L-1 (Intra-Company Transferee)">
                                L-1 (Intra-Company Transferee)
                              </option>
                              <option value="O-1 (Individuals with Extraordinary Ability or Achievement)">
                                O-1 (Individuals with Extraordinary Ability or
                                Achievement)
                              </option>
                              <option value="P-1 (Internationally Recognized Athletes or Entertainers)">
                                P-1 (Internationally Recognized Athletes or
                                Entertainers)
                              </option>
                              <option value="P-2 (Artists or Entertainers in Exchange Programs)">
                                P-2 (Artists or Entertainers in Exchange
                                Programs)
                              </option>
                              <option value="P-3 (Artists or Entertainers in Culturally Unique Programs)">
                                P-3 (Artists or Entertainers in Culturally
                                Unique Programs)
                              </option>
                              <option value="Q-1 (Cultural Exchange Visitors)">
                                Q-1 (Cultural Exchange Visitors)
                              </option>
                            </optgroup>
                            <optgroup label="Student and Exchange Visitor Visas">
                              <option value="F-1 (Academic Students)">
                                F-1 (Academic Students)
                              </option>
                              <option value="M-1 (Vocational Students)">
                                M-1 (Vocational Students)
                              </option>
                              <option value="J-1 (Exchange Visitors)">
                                J-1 (Exchange Visitors)
                              </option>
                            </optgroup>
                            <optgroup label="Temporary Employment and Training Visas">
                              <option value="TN (NAFTA Professionals from Canada and Mexico)">
                                TN (NAFTA Professionals from Canada and Mexico)
                              </option>
                              <option value="E-1 (Treaty Traders)">
                                E-1 (Treaty Traders)
                              </option>
                              <option value="E-2 (Treaty Investors)">
                                E-2 (Treaty Investors)
                              </option>
                            </optgroup>
                            <optgroup label="Others">
                              <option value="C (Transit Visa)">
                                C (Transit Visa)
                              </option>
                              <option value="D (Crewmember Visa)">
                                D (Crewmember Visa)
                              </option>
                              <option value="K-1 (Fiancé(e) Visa)">
                                K-1 (Fiancé(e) Visa)
                              </option>
                              <option value="K-2 (Children of Fiancé(e) Visa)">
                                K-2 (Children of Fiancé(e) Visa)
                              </option>
                              <option value="R-1 (Religious Workers)">
                                R-1 (Religious Workers)
                              </option>
                              <option value="U (Victims of Criminal Activity)">
                                U (Victims of Criminal Activity)
                              </option>
                              <option value="T (Victims of Human Trafficking)">
                                T (Victims of Human Trafficking)
                              </option>
                            </optgroup>

                            <optgroup label="Family-Sponsored Visas">
                              <option value="IR-1/CR-1 (Spouse of a U.S. Citizen)">
                                IR-1/CR-1 (Spouse of a U.S. Citizen)
                              </option>
                              <option value="IR-2/CR-2 (Child of a U.S. Citizen)">
                                IR-2/CR-2 (Child of a U.S. Citizen)
                              </option>
                              <option value="IR-3 (Orphan adopted abroad by a U.S. Citizen)">
                                IR-3 (Orphan adopted abroad by a U.S. Citizen)
                              </option>
                              <option value="IR-4 (Orphan to be adopted in the U.S. by a U.S. Citizen)">
                                IR-4 (Orphan to be adopted in the U.S. by a U.S.
                                Citizen)
                              </option>
                              <option value="IR-5 (Parent of a U.S. Citizen)">
                                IR-5 (Parent of a U.S. Citizen)
                              </option>
                              <option value="F1 (Unmarried Sons and Daughters of U.S. Citizens)">
                                F1 (Unmarried Sons and Daughters of U.S.
                                Citizens)
                              </option>
                              <option value="F2A (Spouses and Children of Permanent Residents)">
                                F2A (Spouses and Children of Permanent
                                Residents)
                              </option>
                              <option value="F2B (Unmarried Sons and Daughters of Permanent Residents)">
                                F2B (Unmarried Sons and Daughters of Permanent
                                Residents)
                              </option>
                              <option value="F3 (Married Sons and Daughters of U.S. Citizens)">
                                F3 (Married Sons and Daughters of U.S. Citizens)
                              </option>
                              <option value="F4 (Brothers and Sisters of U.S. Citizens)">
                                F4 (Brothers and Sisters of U.S. Citizens)
                              </option>
                            </optgroup>
                            <optgroup label="Employment-Based Visas">
                              <option value="EB-1 (Priority Workers)">
                                EB-1 (Priority Workers)
                              </option>
                              <option value="EB-2 (Professionals with Advanced Degrees or Exceptional Ability)">
                                EB-2 (Professionals with Advanced Degrees or
                                Exceptional Ability)
                              </option>
                              <option value="EB-3 (Skilled Workers, Professionals, and Other Workers)">
                                EB-3 (Skilled Workers, Professionals, and Other
                                Workers)
                              </option>
                              <option value="EB-4 (Special Immigrants, including Religious Workers)">
                                EB-4 (Special Immigrants, including Religious
                                Workers)
                              </option>
                              <option value="EB-5 (Immigrant Investors)">
                                EB-5 (Immigrant Investors)
                              </option>
                            </optgroup>
                            <optgroup label="Diversity Visa Lottery">
                              <option value="DV (Diversity Visa Lottery for individuals from countries with low immigration rates to the U.S.)">
                                DV (Diversity Visa Lottery for individuals from
                                countries with low immigration rates to the
                                U.S.)
                              </option>
                            </optgroup>

                            <optgroup label="Humanitarian Visas">
                              <option value="Refugees">Refugees</option>
                              <option value="Asylees">Asylees</option>
                            </optgroup>
                            <optgroup label="Other Special Programs">
                              <option value="Cuban-Haitian Entrant Program">
                                Cuban-Haitian Entrant Program
                              </option>
                              <option value="Nicaraguan and Central American Relief Act (NACARA)">
                                Nicaraguan and Central American Relief Act
                                (NACARA)
                              </option>
                          </optgroup>
                        </Form.Select>
                      ) : visaCategory === "Canada visa" ? (
                        <Form.Select
                          aria-label="Enter purpose of the visit"
                          defaultValue={userdetails.purposeVisit}   onChange={e=>setPurposeVisit(e.target.value)}
                        >
                          <optgroup label="Temporary Resident Visas (TRV)">
                            <option value="Visitor Visa (Tourist Visa)">
                              Visitor Visa (Tourist Visa)
                            </option>
                            <option value="Business Visitor Visa">
                              Business Visitor Visa
                            </option>
                            <option value="Super Visa (for parents and grandparents of Canadian citizens or permanent residents)">
                              Super Visa (for parents and grandparents of
                              Canadian citizens or permanent residents)
                            </option>
                          </optgroup>

                          <optgroup label="Work Permits">
                            <option value="Temporary Foreign Worker Program (TFWP)">
                              Temporary Foreign Worker Program (TFWP)
                            </option>
                            <option value="International Mobility Program (IMP)">
                              International Mobility Program (IMP)
                            </option>
                            <option value="Post-Graduation Work Permit (PGWP)">
                              Post-Graduation Work Permit (PGWP)
                            </option>
                            <option value="Working Holiday Visa (under International Experience Canada program)">
                              Working Holiday Visa (under International
                              Experience Canada program)
                            </option>
                            <option value="Open Work Permit">
                              Open Work Permit
                            </option>
                            <option value="Employer-Specific Work Permit">
                              Employer-Specific Work Permit
                            </option>
                          </optgroup>

                          <optgroup label="Study Permits">
                            <option value="Study Permit (for international students enrolled in Canadian educational institutions)">
                              Study Permit (for international students enrolled
                              in Canadian educational institutions)
                            </option>
                          </optgroup>

                          <optgroup label="Permanent Resident Visas">
                            <optgroup label="Economic Class">
                              <option value="Express Entry (covers three main programs)">
                                Express Entry (covers three main programs)
                              </option>
                              <option value="Federal Skilled Worker Program (FSWP)">
                                Federal Skilled Worker Program (FSWP)
                              </option>
                              <option value="Federal Skilled Trades Program (FSTP)">
                                Federal Skilled Trades Program (FSTP)
                              </option>
                              <option value="Canadian Experience Class (CEC)">
                                Canadian Experience Class (CEC)
                              </option>
                              <option value="Provincial Nominee Program (PNP)">
                                Provincial Nominee Program (PNP)
                              </option>
                              <option value="Quebec Skilled Worker Program (QSWP)">
                                Quebec Skilled Worker Program (QSWP)
                              </option>
                              <option value="Atlantic Immigration Pilot Program (AIPP)">
                                Atlantic Immigration Pilot Program (AIPP)
                              </option>
                              <option value="Rural and Northern Immigration Pilot (RNIP)">
                                Rural and Northern Immigration Pilot (RNIP)
                              </option>
                              <option value="Start-Up Visa Program">
                                Start-Up Visa Program
                              </option>
                              <option value="Self-Employed Persons Program">
                                Self-Employed Persons Program
                              </option>
                            </optgroup>
                            <optgroup label="Family Class">
                              <option value="Spouse or Common-Law Partner Sponsorship">
                                Spouse or Common-Law Partner Sponsorship
                              </option>
                              <option value="Parent and Grandparent Sponsorship">
                                Parent and Grandparent Sponsorship
                              </option>
                              <option value="Dependent Child Sponsorship">
                                Dependent Child Sponsorship
                              </option>
                              <option value="Other eligible relatives">
                                Other eligible relatives
                              </option>
                            </optgroup>
                          </optgroup>

                          <optgroup label="Humanitarian and Compassionate Grounds">
                            <option value="Humanitarian and Compassionate (H&C) Applications">
                              Humanitarian and Compassionate (H&C) Applications
                            </option>
                            <option value="Refugee and Asylum Claims">
                              Refugee and Asylum Claims
                            </option>
                          </optgroup>

                          <optgroup label="Temporary Resident Permit (TRP)">
                            <option value="For individuals who are otherwise inadmissible to Canada but have a valid reason for temporary entry">
                              For individuals who are otherwise inadmissible to
                              Canada but have a valid reason for temporary entry
                            </option>
                          </optgroup>

                          <optgroup label="Visa for Business">
                            <option value="Business Visitor Visa">
                              Business Visitor Visa
                            </option>
                            <option value="Business Immigration (under economic class programs like Start-Up Visa and Self-Employed Persons Program)">
                              Business Immigration (under economic class
                              programs like Start-Up Visa and Self-Employed
                              Persons Program)
                            </option>
                          </optgroup>

                        
                        </Form.Select>
                      ) : visaCategory ==="Schengen visa"?<Form.Select   aria-label="Enter purpose of the visit"
                      defaultValue={userdetails.purposeVisit}   onChange={e=>setPurposeVisit(e.target.value)}>

                            <optgroup label="Uniform Schengen Visa (USV)">
                              <option value="Type A: Airport Transit Visa">
                                Type A: Airport Transit Visa
                              </option>
                              <option value="Type C: Short-Stay Visa">
                                Type C: Short-Stay Visa
                              </option>
                            </optgroup>
                            <optgroup label="Limited Territorial Validity Visa (LTV)">
                              <option value="Allows travel only in the Schengen State(s) that issued the visa. This type is typically granted in exceptional cases, such as for humanitarian reasons or international obligations">
                                Allows travel only in the Schengen State(s) that
                                issued the visa. This type is typically granted
                                in exceptional cases, such as for humanitarian
                                reasons or international obligations
                              </option>
                            </optgroup>
                            <optgroup label="National Visa (Type D)">
                              <option value="For long-term stays exceeding 90 days. These visas are typically issued for purposes such as">
                                For long-term stays exceeding 90 days. These
                                visas are typically issued for purposes such as
                              </option>
                              <option value="Study">Study</option>
                              <option value="Employment">Employment</option>
                              <option value="Family reunification">
                                Family reunification
                              </option>
                              <option value="Other long-term residence purposes">
                                Other long-term residence purposes
                              </option>
                              <option value="Type D visas are generally issued by individual Schengen countries and may allow travel within the Schengen Area for short periods">
                                Type D visas are generally issued by individual
                                Schengen countries and may allow travel within
                                the Schengen Area for short periods
                              </option>
                            </optgroup>
                      </Form.Select>:(
                        ""
                      )}
                    </Form.Group>
                  </Col>

                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>Start Date</Form.Label>
                          <Form.Control
                            onChange={e=>setStartDate(e.target.value)}
                            type="date"
                        placeholder="Enter date"
                            defaultValue={userdetails.startDate}
                          />
                        </Form.Group>
                      </Col>

                      <Col sm={12} md={6}>
                        <Form.Group className="mb-3 py-3">
                          <Form.Label>End Date</Form.Label>
                          
                            <Form.Control
                            defaultValue={userdetails.endDate}
                            onChange={e=>setEndDate(e.target.value)}
                        type="date"
                        placeholder="Enter date"
                      />
                        </Form.Group>
                      </Col>

                    
                
                    </Row>

                    <center>
                      <div className="d-flex flex-column w-50">
                        <div>
                      {/* Button trigger modal */}
                      <button type="button"  style={{width:"100%"}}   className="btn btn-warning mt-4 rounded-2"
                           data-bs-toggle="modal" data-bs-target="#exampleModal">
                        Update
                      </button>
                      {/* Modal */}
                      <div className="modal fade" id="exampleModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div className="modal-dialog">
                          <div className="modal-content">
                            <div className="modal-header">
                              <h1 className="modal-title fs-5" id="exampleModalLabel">Please confirm</h1>
                              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                            </div>
                            <div className="modal-body">
                            <Form.Group className="mb-3 py-3">
                          <Form.Label>Password</Form.Label>
                          <Form.Control
                          onChange={e=>setPass(e.target.value)}
                            type="password"
                            placeholder="Enter account password"
                          />
                        </Form.Group>
                            </div>
                            <div className="modal-footer">
                              <button type="submit" className="vbtn btn btn-dark">Save changes</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>


                        
                        <Link to={`/changepassword/${userdetails._id}`}
                          className="vbtn btn btn-dark mt-4 rounded-2"
                          
                        >
                          Change password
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

export default Account;
