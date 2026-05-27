import { Col } from 'react-bootstrap'
import {  NavLink } from 'react-router-dom'
import Cookies from 'universal-cookie';

const LeftBar = () => {
  const cookies = new Cookies(null, { path: "/" });
  
  return (
    <Col sm={12} md={3}>
              <li></li>
              <div className="border rounded">
                <ul className="list-group">
                  <NavLink to={`/account/${cookies.get('vascontact')}`} className="list-group-item ">Account Setting</NavLink>
                  <NavLink to={`/account/order/${cookies.get('vascontact')}`} className="list-group-item ">Order list</NavLink>
                  <NavLink to="/account/payment-term" className="list-group-item ">Payment method</NavLink>
                  <li className="list-group-item "><button onClick={()=>{
                    cookies.remove('vascontact');
                    window.location.assign('/');
                  }} className="btn btn-danger">Log out</button></li>
                </ul>
              </div>
            </Col>
  )
}

export default LeftBar