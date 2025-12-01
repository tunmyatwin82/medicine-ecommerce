import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <Container>
        <Row>
          <Col md={4}>
            <h5>Medicine Store</h5>
            <p>Your trusted online pharmacy for quality medicines and healthcare products.</p>
          </Col>
          <Col md={4}>
            <h5>Contact Info</h5>
            <p>Email: info@medicinestore.com</p>
            <p>Phone: +95 9 123 456 789</p>
          </Col>
          <Col md={4}>
            <h5>Payment Methods</h5>
            <p>KPay • WavePay • CB Pay • Aya Pay</p>
          </Col>
        </Row>
        <Row>
          <Col className="text-center mt-3">
            <p>&copy; 2024 Medicine Store. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;