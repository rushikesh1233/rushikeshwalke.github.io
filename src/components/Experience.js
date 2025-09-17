import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Experience() {
  const jobs = [
    {
      role: "Frontend Developer (Internship)",
      company: "Unified Mentor Pvt. Ltd.",
      duration: "July 2025 - Present",
      desc: "Developed UI components in React.js, worked on API integration, and delivered responsive applications."
    },
    {
      role: "React.js Developer (Intern)",
      company: "Sevenmentor IT Training Institute Pvt. Ltd.",
      duration: " July 2024 - Jan 2025",
      desc: "Built multiple client projects including portfolio websites, Product Management UI, and dynamic dashboards."
    },
    {
      role: "Python Developer (Intern)",
      company: "Bitmap Technologies Pvt. Ltd.",
      duration: " Nov 2024 - May 2023",
      desc: "Built multiple client projects including Employee Management System, e-commerce projects."
    }
  ];

  return (
    <section id="experience" className="py-5 bg-secondary text-white">
      <Container>
        <h2 className="text-center mb-5">Experience</h2>
        <Row>
          {jobs.map((job, i) => (
            <Col md={6} key={i}>
              <Card className="shadow-lg border-2 mb-4">
                <Card.Body>
                  <h4>{job.role}</h4>
                  <h6 className="text-primary">{job.company}</h6>
                  <p className="text-muted">{job.duration}</p>
                  <p>{job.desc}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Experience;

