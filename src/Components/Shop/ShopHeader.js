import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './ShopHeader.css'

function ShopHeader() {
  return (
    <div >
      <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#">Shop</Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            {/* <Nav className="me-auto">
          </Nav> */}
            <Nav className="ms-auto">
              <Nav.Link href="#" className='my-auto'>Sort by :</Nav.Link>
              <Nav.Link href="#">
                <select class="form-select" aria-label="Default select example">
                  <option selected>Sorting</option>
                  <option value="1">Popularity</option>
                  <option value="2">Average rating</option>
                  <option value="3">Newness</option>
                  <option value="3">Price: low to high</option>
                  <option value="3">Price: high to low</option>
                </select>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default ShopHeader
