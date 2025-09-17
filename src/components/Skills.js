import React from "react";
import { Container, ProgressBar, Row, Col } from "react-bootstrap";

function Skills() {
  const skills = [
    { name: "React.js", level: 90 },
    { name: "JavaScript (ES6+)", level: 85 },
    { name: "HTML5 & CSS3", level: 95 },
    { name: "Bootstrap", level: 85 },
    { name: "REST APIs", level: 80 },
    { name: "Git & GitHub", level: 75 },
    { name: "Python", level: 80 },
    { name: "Django", level: 70 },
    { name: "MySQL", level: 80 },
    { name: "PostgreSQL", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "OOPs", level: 75 }
  ];

  return (
    <section id="skills" className="py-5 bg-dark text-white">
      <Container>
        <h2 className="text-center mb-4">Skills</h2>
        <Row>
          {skills.map((skill, i) => (
            <Col md={6} key={i} className="mb-3"> {/* Two columns */}
              <h6>{skill.name}</h6>
              <ProgressBar
                now={skill.level}
                label={`${skill.level}%`}
                animated
                striped
              />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Skills;



