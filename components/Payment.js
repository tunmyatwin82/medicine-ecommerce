import React, { useState } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';

const Payment = ({ totalAmount, onPaymentSuccess }) => {
  const [selectedPayment, setSelectedPayment] = useState('');
  const [paymentInfo, setPaymentInfo] = useState({});
  const [error, setError] = useState('');

  const paymentMethods = [
    { id: 'kpay', name: 'KPay', logo: '/images/kpay-logo.png' },
    { id: 'wavepay', name: 'WavePay', logo: '/images/wavepay-logo.png' },
    { id: 'cbpay', name: 'CB Pay', logo: '/images/cbpay-logo.png' },
    { id: 'ayapay', name: 'Aya Pay', logo: '/images/ayapay-logo.png' },
    { id: 'mobilebanking', name: 'Mobile Banking', logo: '/images/mobile-banking-logo.png' }
  ];

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedPayment) {
      setError('Please select a payment method');
      return;
    }

    try {
      // Simulate payment processing
      const paymentResult = await processPayment(selectedPayment, paymentInfo, totalAmount);
      
      if (paymentResult.success) {
        onPaymentSuccess(paymentResult);
      } else {
        setError(paymentResult.message || 'Payment failed. Please try again.');
      }
    } catch (err) {
      setError('Payment processing error. Please try again.');
    }
  };

  const processPayment = async (method, info, amount) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          transactionId: 'TXN' + Date.now(),
          method: method,
          amount: amount
        });
      }, 2000);
    });
  };

  return (
    <div className="payment-section">
      <h4>Payment Method</h4>
      <Form onSubmit={handlePaymentSubmit}>
        <Row>
          {paymentMethods.map(method => (
            <Col md={6} key={method.id} className="mb-3">
              <Form.Check
                type="radio"
                id={method.id}
                name="paymentMethod"
                label={method.name}
                checked={selectedPayment === method.id}
                onChange={() => setSelectedPayment(method.id)}
              />
            </Col>
          ))}
        </Row>

        {selectedPayment && (
          <div className="payment-details mt-3">
            <h6>Enter {paymentMethods.find(m => m.id === selectedPayment)?.name} Details</h6>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                placeholder="09XXXXXXXX"
                value={paymentInfo.phone || ''}
                onChange={(e) => setPaymentInfo({...paymentInfo, phone: e.target.value})}
                required
              />
            </Form.Group>
          </div>
        )}

        {error && <Alert variant="danger">{error}</Alert>}

        <div className="d-grid mt-4">
          <Button 
            variant="success" 
            size="lg" 
            type="submit"
            disabled={!selectedPayment}
          >
            Pay {totalAmount} MMK
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Payment;