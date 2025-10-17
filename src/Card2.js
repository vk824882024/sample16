import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './PricingPage.css'; // For custom styling

// A reusable component for a single pricing card
const PricingCard = ({ plan, price, features, buttonText }) => (
  <Card className="pricing-card">
    <Card.Body>
      <Card.Title className="plan-title">{plan}</Card.Title>
      <Card.Text className="price-text">₹{price}</Card.Text>
      <ul className="list-unstyled">
        {features.map((feature, index) => (
          <li key={index} className="feature-item">
            <span role="img" aria-label="check-mark">✅</span> {feature}
          </li>
        ))}
      </ul>
      <Button variant="primary" className="buy-now-btn">{buttonText}</Button>
    </Card.Body>
  </Card>
);

// The main component that displays all pricing cards
const PricingPage = () => {
  const basicFeatures = [
    'Standard listing',
    'Basic analytics',
    'Limited promotion options',
  ];

  const starterFeatures = [
    'Enhanced product showcase',
    'Advanced analytics',
    'Priority placement',
    'Marketing support',
  ];

  const enterpriseFeatures = [
    'Complete platform integration',
    'Full marketing support',
    'Lowest commission rate',
    'Dedicated account manager',
  ];

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={4} className="mb-4">
          <PricingCard
            plan="Basic(Onboard)"
            price="Free"
            features={basicFeatures}
            buttonText="Buy Now"
          />
        </Col>
        <Col md={4} className="mb-4">
          <PricingCard
            plan="Starter"
            price="999"
            features={starterFeatures}
            buttonText="Buy Now"
          />
        </Col>
        <Col md={4} className="mb-4">
          <PricingCard
            plan="Enterprise"
            price="2,499"
            features={enterpriseFeatures}
            buttonText="Buy Now"
          />
        </Col>
      </Row>
    </Container>
  );
};

export default PricingPage;