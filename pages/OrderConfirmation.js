import React from 'react';
import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const OrderConfirmation = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="text-center border-success">
            <Card.Body className="py-5">
              <div className="text-success mb-4" style={{ fontSize: '4rem' }}>
                ✅
              </div>
              <h2 className="text-success">Order Confirmed!</h2>
              <p className="lead">Thank you for your purchase</p>
              
              <Card className="my-4">
                <Card.Body>
                  <Row>
                    <Col md={6}>
                      <strong>Order Number:</strong>
                      <p className="h5">ORD-{Date.now()}</p>
                    </Col>
                    <Col md={6}>
                      <strong>Total Amount:</strong>
                      <p className="h4 text-primary">0 MMK</p>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              <p className="text-muted mb-4">
                We've sent order confirmation to your phone number.
              </p>

              <div className="d-flex gap-3 justify-content-center">
                <Button variant="primary" onClick={() => navigate('/products')}>
                  Continue Shopping
                </Button>
                <Button variant="outline-primary" onClick={() => navigate('/')}>
                  Go to Home
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderConfirmation;