import React from 'react';
import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { getCartTotal, getCartItemsCount, clearCart, getCartItems } = useCart();
  const navigate = useNavigate();
  
  const [customerInfo, setCustomerInfo] = React.useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    township: ''
  });
  
  const [selectedPayment, setSelectedPayment] = React.useState('');
  const [showSuccess, setShowSuccess] = React.useState(false);

  const subtotal = getCartTotal();
  const shippingFee = 2000;
  const totalAmount = subtotal + shippingFee;
  const cartItems = getCartItems();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePayment = (e) => {
    e.preventDefault();
    
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    // Simulate payment processing
    setShowSuccess(true);
    setTimeout(() => {
      clearCart();
      navigate('/order-confirmation', { 
        state: { 
          orderNumber: `ORD-${Date.now()}`,
          totalAmount: totalAmount,
          paymentMethod: selectedPayment
        }
      });
    }, 2000);
  };

  if (cartItems.length === 0 && !showSuccess) {
    return (
      <Container>
        <Alert variant="info" className="text-center">
          <h4>Your cart is empty</h4>
          <p>Add some medicines to proceed with checkout</p>
          <Button as={Link} to="/products" variant="primary">
            Shop Now
          </Button>
        </Alert>
      </Container>
    );
  }

  if (showSuccess) {
    return (
      <Container>
        <Alert variant="success" className="text-center">
          <h4>Processing Payment...</h4>
          <p>Please wait while we process your order</p>
        </Alert>
      </Container>
    );
  }

  return (
    <Container>
      <h2 className="mb-4">Checkout</h2>
      
      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Customer Information</h5>
            </Card.Header>
            <Card.Body>
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={customerInfo.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number *</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={customerInfo.phone}
                        onChange={handleInputChange}
                        placeholder="09XXXXXXXX"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                
                <Form.Group className="mb-3">
                  <Form.Label>Address *</Form.Label>
                  <Form.Control
                    type="text"
                    name="address"
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    placeholder="Enter your full address"
                    required
                  />
                </Form.Group>
                
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>City</Form.Label>
                      <Form.Control
                        type="text"
                        name="city"
                        value={customerInfo.city}
                        onChange={handleInputChange}
                        placeholder="Enter your city"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Township</Form.Label>
                      <Form.Control
                        type="text"
                        name="township"
                        value={customerInfo.township}
                        onChange={handleInputChange}
                        placeholder="Enter your township"
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <h5 className="mb-0">Payment Method</h5>
            </Card.Header>
            <Card.Body>
              <div className="payment-methods">
                <Form.Check
                  type="radio"
                  id="kpay"
                  name="paymentMethod"
                  label={
                    <div className="d-flex align-items-center">
                      <span className="fs-4 me-2">📱</span>
                      <div>
                        <strong>KPay</strong>
                        <br />
                        <small className="text-muted">Fast and secure payments</small>
                      </div>
                    </div>
                  }
                  checked={selectedPayment === 'kpay'}
                  onChange={() => setSelectedPayment('kpay')}
                  className="mb-3 p-3 border rounded"
                />
                
                <Form.Check
                  type="radio"
                  id="wavepay"
                  name="paymentMethod"
                  label={
                    <div className="d-flex align-items-center">
                      <span className="fs-4 me-2">🌊</span>
                      <div>
                        <strong>WavePay</strong>
                        <br />
                        <small className="text-muted">Convenient mobile payments</small>
                      </div>
                    </div>
                  }
                  checked={selectedPayment === 'wavepay'}
                  onChange={() => setSelectedPayment('wavepay')}
                  className="mb-3 p-3 border rounded"
                />
                
                <Form.Check
                  type="radio"
                  id="cbpay"
                  name="paymentMethod"
                  label={
                    <div className="d-flex align-items-center">
                      <span className="fs-4 me-2">🏦</span>
                      <div>
                        <strong>CB Pay</strong>
                        <br />
                        <small className="text-muted">CB Bank mobile payments</small>
                      </div>
                    </div>
                  }
                  checked={selectedPayment === 'cbpay'}
                  onChange={() => setSelectedPayment('cbpay')}
                  className="mb-3 p-3 border rounded"
                />
                
                <Form.Check
                  type="radio"
                  id="ayapay"
                  name="paymentMethod"
                  label={
                    <div className="d-flex align-items-center">
                      <span className="fs-4 me-2">💳</span>
                      <div>
                        <strong>Aya Pay</strong>
                        <br />
                        <small className="text-muted">Aya Bank digital wallet</small>
                      </div>
                    </div>
                  }
                  checked={selectedPayment === 'ayapay'}
                  onChange={() => setSelectedPayment('ayapay')}
                  className="mb-3 p-3 border rounded"
                />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sticky-top" style={{ top: '100px' }}>
            <Card.Header>
              <h5 className="mb-0">Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <strong>Items ({getCartItemsCount()}):</strong>
                {cartItems.map(item => (
                  <div key={item.id} className="d-flex justify-content-between border-bottom py-2">
                    <small>{item.name} x {item.quantity}</small>
                    <small>{(item.price * item.quantity).toLocaleString()} MMK</small>
                  </div>
                ))}
              </div>
              
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>{subtotal.toLocaleString()} MMK</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping Fee:</span>
                <span>{shippingFee.toLocaleString()} MMK</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total Amount:</strong>
                <strong className="h5 text-primary">{totalAmount.toLocaleString()} MMK</strong>
              </div>
              
              <Button 
                variant="success" 
                size="lg" 
                className="w-100 fw-bold"
                onClick={handlePayment}
                disabled={!selectedPayment}
              >
                Pay {totalAmount.toLocaleString()} MMK
              </Button>
              
              <Button 
                as={Link}
                to="/products"
                variant="outline-secondary" 
                className="w-100 mt-2"
              >
                Continue Shopping
              </Button>
              
              <div className="text-center mt-3">
                <small className="text-muted">
                  🔒 Secure Payment • 🚚 Fast Delivery • 💊 Quality Guaranteed
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;