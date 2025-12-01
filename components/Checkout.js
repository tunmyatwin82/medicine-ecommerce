import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Cart from './Cart';

const Checkout = () => {
  return (
    <Container>
      <h2 className="mb-4">Checkout</h2>
      <Row>
        <Col>
          <Cart />
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;