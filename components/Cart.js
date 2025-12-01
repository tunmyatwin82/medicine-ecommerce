import React from 'react';
import { Table, Button, Form, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  if (cart.items.length === 0) {
    return (
      <Card className="text-center py-5">
        <Card.Body>
          <h4>Your cart is empty</h4>
          <p>Add some medicines to get started!</p>
          <Button as={Link} to="/products" variant="primary">
            Shop Now
          </Button>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div>
      <h3 className="mb-4">Shopping Cart</h3>
      <Table responsive>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.items.map((item) => (
            <tr key={item.id}>
              <td>
                <div className="d-flex align-items-center">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px' }}
                  />
                  <div>
                    <strong>{item.name}</strong>
                    {item.requiresPrescription && (
                      <div>
                        <small className="text-danger">Prescription Required</small>
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td>{item.price.toLocaleString()} MMK</td>
              <td>
                <div className="d-flex align-items-center">
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    -
                  </Button>
                  <Form.Control
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                    style={{ width: '60px', margin: '0 5px', textAlign: 'center' }}
                    min="1"
                  />
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </td>
              <td>{(item.price * item.quantity).toLocaleString()} MMK</td>
              <td>
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <Card>
            <Card.Body>
              <h5>Cart Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>{getCartTotal().toLocaleString()} MMK</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span>2,000 MMK</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total:</strong>
                <strong>{(getCartTotal() + 2000).toLocaleString()} MMK</strong>
              </div>
              <Button variant="success" className="w-100 mt-3" as={Link} to="/checkout">
                Proceed to Checkout
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Cart;