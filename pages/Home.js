import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../services/api';

const Home = () => {
  const featuredProducts = mockProducts.slice(0, 3);

  return (
    <Container>
      <Row className="mb-5">
        <Col>
          <div className="text-center py-5 bg-primary text-white rounded">
            <h1 className="display-4">Welcome to Medicine Store</h1>
            <p className="lead">Your trusted online pharmacy for quality healthcare</p>
            <Button as={Link} to="/products" variant="light" size="lg">
              Shop Now
            </Button>
          </div>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <h2>Featured Products</h2>
        </Col>
      </Row>

      <Row>
        {featuredProducts.map(product => (
          <Col md={4} key={product.id} className="mb-4">
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>

      <Row className="mt-5">
        <Col>
          <h3>Product Categories</h3>
          <Row>
            <Col md={3} className="mb-3">
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>Pain Relief</Card.Title>
                  <Card.Text>Medicines for pain and fever</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>Vitamins</Card.Title>
                  <Card.Text>Health supplements</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>Antibiotics</Card.Title>
                  <Card.Text>Prescription medicines</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="mb-3">
              <Card className="text-center">
                <Card.Body>
                  <Card.Title>First Aid</Card.Title>
                  <Card.Text>Emergency care products</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;