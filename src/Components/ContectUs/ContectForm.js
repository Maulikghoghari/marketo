
import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import './ContectForm.css';


function ContectForm() {
  return (
    <div>
       <Container className="contact-form mt-5">
      <h2 className="mb-3">Get in touch</h2>
      <p className="form-description mb-4">
        Fundpress site thoughtfully designed for real humans which means the best user experience for your entire community of donors, fundraisers, customers, and staff.
      </p>

      <Form>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="formSubject">
          <Form.Label>Subject</Form.Label>
          <Form.Control type="text" placeholder="Enter subject" />
        </Form.Group>

        <Form.Group className="mb-4" controlId="formDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Enter your message" />
        </Form.Group>

        <Button variant="primary" className="rounded-pill px-4">Get A Query</Button>
      </Form>
    </Container>
    </div>
  )
}

export default ContectForm
