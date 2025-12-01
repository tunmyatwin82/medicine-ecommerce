import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <Card className="h-100 product-card">
      <Card.Img 
        variant="top" 
        src={product.image} 
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        {product.requiresPrescription && (
          <Badge bg="danger" className="mb-2">Prescription Required</Badge>
        )}
        <Card.Text className="flex-grow-1">
          {product.description}
        </Card.Text>
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="h5 text-primary mb-0">{product.price.toLocaleString()} MMK</span>
            <small className="text-muted">Stock: {product.stock}</small>
          </div>
          <div className="d-flex gap-2">
            <Button 
              variant="primary" 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-fill"
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <Button 
              as={Link} 
              to={`/product/${product.id}`}
              variant="outline-primary"
            >
              Details
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;