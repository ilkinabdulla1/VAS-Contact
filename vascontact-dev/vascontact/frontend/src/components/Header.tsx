
import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { LinkContainer } from 'react-router-bootstrap'
import { FaShoppingCart } from "react-icons/fa";
import Cookies from 'universal-cookie';
import { Link } from 'react-router-dom';
import { useCart } from 'react-use-cart';

const Header = () => {
  const cookies = new Cookies(null, { path: "/" });
  const [animationcls,setAnimationcls] = useState<string>('');
  useEffect(()=>{
    setTimeout(() => {
      setAnimationcls('animate__animated animate__bounce  animate__infinite animate__slower')
    }, 1000);
  },[])

  const { totalItems } = useCart();

  return (
   <header>
            <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
              <LinkContainer to="/"><Navbar.Brand ><img width={200} src="https://cdn.vascontact.com/img/logo.svg" alt="err" /></Navbar.Brand></LinkContainer>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="mx-auto">
                <LinkContainer to="/"><Nav.Link>Home</Nav.Link></LinkContainer>
                <LinkContainer to="/about"><Nav.Link>About</Nav.Link></LinkContainer>
                <LinkContainer to="/service"><Nav.Link>Service</Nav.Link></LinkContainer>
                <LinkContainer to="/partner"><Nav.Link>Partners</Nav.Link></LinkContainer>
                <LinkContainer to="/gallery"><Nav.Link>Gallery</Nav.Link></LinkContainer>
                <LinkContainer to="/contact"><Nav.Link>Contact</Nav.Link></LinkContainer>
                <LinkContainer to="/faq"><Nav.Link>FAQ</Nav.Link></LinkContainer>
                </Nav>
                {/* animate__animated animate__pulse animate__slower animate__infinite animate__delay-2s */}
            
                <LinkContainer to="/buyservice"><Button onClick={()=>{setAnimationcls("");}} className={`vbtn ${animationcls}`} ><i className="fa-solid fa-person-walking-luggage"></i> Get Services</Button></LinkContainer>
                {cookies.get('vascontact')?<LinkContainer to={`/account/${cookies.get('vascontact')}`}><Button variant='outline-dark' className='px-3 py-2 btn border rounded-2 ms-3 b-5'>Hi, {localStorage.getItem('usrn')}</Button></LinkContainer>:<LinkContainer to="/login"><Button variant='outline-dark' className='px-3 py-2 btn border rounded-2 ms-3 b-5'>Login</Button></LinkContainer>}
                
                <Link to="/basket" className="ms-3 btn btn-outline-dark position-relative">
                <FaShoppingCart />
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill " style={{backgroundColor:"#1C274C"}}>
                  {totalItems}
                  </span>
                </Link>
                
              </Navbar.Collapse>
            </Container>
          </Navbar>
   </header>
  )
}

export default Header