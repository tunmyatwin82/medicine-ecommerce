import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../services/api';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'pain-relief', label: 'Pain Relief' },
    { value: 'vitamins', label: 'Vitamins' },
    { value: 'antibiotics', label: 'Antibiotics' },
    { value: 'allergy', label: 'Allergy' }
  ];

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h2>Our Medicines</h2>
          <p>Find the healthcare products you need</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search medicines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={6}>
          <Form.Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      <Row>
        {filteredProducts.length === 0 ? (
          <Col>
            <div className="text-center py-5">
              <h4>No products found</h4>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          </Col>
        ) : (
          filteredProducts.map(product => (
            <Col lg={4} md={6} key={product.id} className="mb-4">
              <ProductCard product={product} />
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default Products;