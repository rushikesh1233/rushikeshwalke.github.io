import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function About() {
  return (
    <section id="about" className="py-5 bg-secondary text-white">
      <Container>
        <Row>
          <Col md={6}>
            <img 
              src="https://st.depositphotos.com/1008096/56726/i/450/depositphotos_567263850-stock-photo-text-card-concept-background.jpg" 
              alt="Rushikesh" 
              className="img-fluid rounded-4 shadow-lg" 
            />
          </Col>
          <Col md={6}>
            <h2>About Me</h2>
            <p>
              I am a passionate React.js Developer with experience in creating modern, 
              responsive, and interactive web applications. Skilled in JavaScript, 
              Bootstrap, and REST API integration, I enjoy crafting seamless user 
              experiences and scalable front-end architectures.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;


