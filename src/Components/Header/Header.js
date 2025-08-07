import React, { useState } 
 from 'react'
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import Divider from '@mui/material/Divider';
import Form from 'react-bootstrap/Form';
import logo from '../img/logo-1.png';
import './Header.css';
import { FaSearch } from "react-icons/fa";
import { FaCar } from "react-icons/fa";
import { GiReturnArrow } from "react-icons/gi";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaAlignJustify } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router-dom';


function Header() {
    // const history = useHistory()
    const [show1, setShow1] = useState(false);
    const [show2, setShow2] = useState(false);
    const [show3, setShow3] = useState(false);
    const [show4, setShow4] = useState(false);
    const [show5, setShow5] = useState(false);
  
    const showDropdown1 = () => setShow1(true);
    const hideDropdown1 = () => setShow1(false);
    const showDropdown2 = () => setShow2(true);
    const hideDropdown2 = () => setShow2(false);
    const showDropdown3 = () => setShow3(true);
    const hideDropdown3 = () => setShow3(false);
    const showDropdown4 = () => setShow4(true);
    const hideDropdown4 = () => setShow4(false);
    const showDropdown5 = () => setShow5(true);
    const hideDropdown5 = () => setShow5(false);

  const navigate  = useNavigate()

    return (
        <>
            <Navbar collapseOnSelect className="nav-top">
                <Container>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#" className='nav-top-link'><FaCar className='me-2' /> Free Delivery</Nav.Link>
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <Nav.Link href="#" className='nav-top-link'><GiReturnArrow className='me-2' /> Returns Policy</Nav.Link>
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <Nav.Link href="#" className='nav-top-link'>Follow us <FaFacebookF className='ms-2' /><FaTwitter className='ms-2' /><FaInstagram className='ms-2' /><FaLinkedinIn className='ms-2' /></Nav.Link>
                        </Nav>
                        <Nav>
                            <Nav.Link href="#deets">Login</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <Navbar expand="lg" className="man-nav">
                <Container >
                    <Navbar.Brand href="#"><img src={logo} alt="" /></Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbarScroll" >
                        <FaAlignJustify />
                    </Navbar.Toggle>
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="me-auto my-lg-0 ms-2 gap-1"
                            style={{ maxHeight: '100px' }}
                            navbarScroll
                        >
                            <Nav.Link href="#action1">
                                <NavDropdown
                                     title="Home"
                                     id="nav-dropdown-dark-example"
                                     menuVariant="white"
                                     show={show1}
                                     onMouseEnter={showDropdown1}
                                     onMouseLeave={hideDropdown1}>
                                    <NavDropdown.Item href="#action/3.1">Our Team</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.2">How It Works</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.3"> Gallery</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.4">News & Updates</NavDropdown.Item>
                                </NavDropdown>
                            </Nav.Link>
                            <Nav.Link href="#action2">
                                <NavDropdown
                                    id="nav-dropdown-dark-example"
                                    title="Pages"
                                    menuVariant="white"
                                    show={show2}
                                     onMouseEnter={showDropdown2}
                                     onMouseLeave={hideDropdown2}>
                                    <NavDropdown.Item href="#"  onClick={() =>navigate('/AboutUs')} >About Us</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.2" onClick={() =>navigate('/Contact')}>Contact</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.3">FAQ</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.4">Terms and Conditions</NavDropdown.Item>
                                </NavDropdown>
                            </Nav.Link>
                            <Nav.Link href="#action2">
                            <NavDropdown
                                    id="nav-dropdown-dark-example"
                                    title="Shop"
                                    menuVariant="white"
                                    show={show3}
                                     onMouseEnter={showDropdown3}
                                     onMouseLeave={hideDropdown3}>
                                    <NavDropdown.Item href="#" onClick={() =>navigate('/Shop')}>Shop</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.2">Wishlist</NavDropdown.Item>
                                </NavDropdown>
                            </Nav.Link>
                            <Nav.Link href="#">
                            <NavDropdown
                                    id="nav-dropdown-dark-example"
                                    title="Blog"
                                    menuVariant="white"
                                    show={show4}
                                     onMouseEnter={showDropdown4}
                                     onMouseLeave={hideDropdown4}>
                                    <NavDropdown.Item href="#action/3.1">Blog</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.2">Blog single</NavDropdown.Item>
                                </NavDropdown>
                            </Nav.Link>
                            <Nav.Link href="#" >
                            <NavDropdown
                                    id="nav-dropdown-dark-example"
                                    title="Gallery"
                                    menuVariant="white"
                                    show={show5}
                                     onMouseEnter={showDropdown5}
                                     onMouseLeave={hideDropdown5}>
                                    <NavDropdown.Item href="#action/3.1">Our Team</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.2">How It Works</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.3"> Gallery</NavDropdown.Item>
                                    <NavDropdown.Item href="#action/3.4">News & Updates</NavDropdown.Item>
                                </NavDropdown>
                            </Nav.Link>
                        </Nav>
                        <Form className="d-flex w-auto search-box">
                            <input type='search' className='search' placeholder='Find your product' aria-label='Search' />
                            <Divider orientation="vertical" variant="middle" flexItem />
                            <button type="submit" className='bg-white search-btn'><FaSearch /></button>
                        </Form>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}
export default Header
