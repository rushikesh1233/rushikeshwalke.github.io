import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaLinkedin, FaGithub, FaPhone, FaHome } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [validated, setValidated] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    event.preventDefault();
    if (form.checkValidity() === false) {
      event.stopPropagation();
    } else {
      console.log("Form submitted:", formData);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setValidated(false);
    }
    setValidated(true);
  };

  return (
    <section id="contact" className="py-5 bg-dark text-white gap-3">
      <Container>
        <h2 className="text-center mb-4">Contact Me</h2>
        <Row className="align-items-left">
          <Col md={6}>
            {/* Contact Info List */}
            <ul className="list-unstyled contact-info">
              <li className="mb-3">
                <FaPhone size={25} className="me-2 text-primary" />
                +91 7030514155
              </li>
              <li className="mb-3">
                <SiGmail size={25} className="me-2" />
                <a
                  href="mailto:rushikesh123344@gmail.com?subject=for%20work"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                >
                  rushikesh123344@gmail.com
                </a>
              </li>
              <li className="mb-3">
                <FaLinkedin size={25} className="me-2" />
                <a
                  href="https://www.linkedin.com/in/rushikeshwalke7030/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li className="mb-3">
                <FaGithub size={25} className="me-2" />
                <a
                  href="https://github.com/rushikesh1233"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                >
                  GitHub
                </a>
              </li>
              <li className="mb-3 d-flex align-items-center">
                <FaHome size={25} className="me-2 text-secondary" />
                <span>Pune, Maharashtra, India</span>
              </li>
            </ul>
          </Col>
          <Col md={6}>
            <h4 className="mb-3">Send a Message</h4>
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
              <Form.Group controlId="formName" className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  required
                  type="text"
                  placeholder="Enter your name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  isInvalid={validated && !formData.name.trim()}
                />
                <Form.Control.Feedback type="invalid">
                  Please enter your name.
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="formEmail" className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  required
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  isInvalid={validated && !formData.email.trim()}
                />
                <Form.Control.Feedback type="invalid">
                  Please enter a valid email.
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group controlId="formSubject" className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group controlId="formMessage" className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  required
                  as="textarea"
                  rows={4}
                  placeholder="Your message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  isInvalid={validated && !formData.message.trim()}
                />
                <Form.Control.Feedback type="invalid">
                  Please write a message.
                </Form.Control.Feedback>
              </Form.Group>
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
          </Col>
        </Row>

        {/*  Dynamic Copyright Footer */}
        <footer className="text-center text-info mt-4">
          <small>© {new Date().getFullYear()} Rushikesh Walke. All rights reserved.</small>
        </footer>
      </Container>
    </section>
  );
}

export default Contact;





