import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Card, Badge, Alert } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { mockProducts } from '../services/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = mockProducts.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <Container>
        <Alert variant="danger" className="text-center">
          <h4>Product not found</h4>
          <Button variant="primary" onClick={() => navigate('/products')}>
            Back to Products
          </Button>
        </Alert>
      </Container>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <Container>
      <Button variant="outline-secondary" onClick={() => navigate(-1)} className="mb-3">
        ← Back
      </Button>

      <Row>
        <Col md={6}>
          <Card>
            <Card.Img 
              variant="top" 
              src={product.image} 
              style={{ height: '400px', objectFit: 'cover' }}
            />
          </Card>
        </Col>
        <Col md={6}>
          <div className="ps-md-4">
            {product.requiresPrescription && (
              <Badge bg="danger" className="mb-2">Prescription Required</Badge>
            )}
            <h2>{product.name}</h2>
            <p className="text-muted">{product.manufacturer}</p>
            
            <h3 className="text-primary mb-4">{product.price.toLocaleString()} MMK</h3>
            
            <p>{product.description}</p>
            
            <div className="mb-4">
              <h5>Product Details</h5>
              <ul>
                <li><strong>Dosage:</strong> {product.dosage}</li>
                <li><strong>Category:</strong> {product.category}</li>
                <li><strong>Stock:</strong> {product.stock} units</li>
              </ul>
            </div>

            <div className="d-flex gap-3 align-items-center">
              <Button 
                variant="primary" 
                size="lg"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
              <Button 
                variant="outline-primary" 
                size="lg"
                onClick={() => navigate('/checkout')}
              >
                Buy Now
              </Button>
            </div>

            {product.requiresPrescription && (
              <Alert variant="warning" className="mt-3">
                <strong>Important:</strong> This medication requires a valid doctor's prescription.
              </Alert>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;