import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Projects() {
  const projects = [
    {
      name: "Weather App",
      desc: `A personal project built with React.js and Bootstrap.
Fetches real-time weather data from OpenWeatherMap API.
Responsive design for desktop and mobile devices.
Displays temperature, humidity, wind speed, and weather conditions.
Includes search functionality for any city worldwide.`,
      link: "https://github.com/rushikesh1233/weather_apps"
    },
    {
      name: "Product Management System",
      desc: `A full-featured system built with React.js, JavaScript, HTML, and CSS to manage products efficiently.
Includes add, update, delete, and view functionalities with a responsive user-friendly interface. Ideal for learning and demonstrating front-end development and React skills.`,
      link: "https://github.com/rushikesh1233/Ecommerce_Website-Reactjs-JS-HTML-CSS.git"
    },
    {
      name: "Receipt Grocery Bill Generation",
      desc: `A Python project to generate grocery bills efficiently with itemized details and totals.
Allows users to add products, calculate total amounts, and print formatted receipts for daily shopping.`,
      link: "https://github.com/rushikesh1233/Creating_Payment_Receipt_Demo.git"
    },
    {
      name: "Personal Portfolio",
      desc: `A modern and responsive personal portfolio website built with React.js, JavaScript, HTML, and CSS.
Showcases projects, skills, and contact information in a clean and interactive design.`,
      link: "https://github.com/rushikesh1233/Personal_Portfolio.git"
    }
  ];

  return (
    <section id="projects" className="projects-section py-5 text-dark">
      {/* Animated Background Layer */}
      <div className="animated-bg"></div>

      <Container>
        <h2 className="text-center mb-5">Projects</h2>
        <Row>
          {projects.map((p, i) => (
            <Col md={6} key={i}>
              <Card className="shadow-lg border-0 mb-4 project-card">
                <Card.Body>
                  <h4>{p.name}</h4>
                  <p style={{ whiteSpace: "pre-line" }}>{p.desc}</p>
                  <Button href={p.link} target="_blank">
                    View Project
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;

