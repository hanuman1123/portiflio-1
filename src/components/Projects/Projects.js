import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
// import leaf from "../../Assets/Projects/leaf.png";
// import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
// import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Chatify"
              description="Developed a real-time chat application with Node.js, Express, MongoDB, and Socket.IO. Implemented authentication, WebSocket-based messaging, and state management with Zustand. Built a responsive UI using React and Tailwind CSS."
              ghLink="https://github.com/hanuman1123/chatapp"
              demoLink="https://chatapp-jagadeesh.vercel.app/login"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Jobify"
              description="Developed a job tracking system with Node.js, Express.js, and MongoDB. Built RESTful APIs for authentication, job posting, and tracking. Designed a responsive dashboard in React and Tailwind CSS with interactive charts and tables."
              ghLink="https://github.com/hanuman1123/jobify"
              demoLink="https://jobify-2-wccv.onrender.com/dashboard"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="AirLines Booking"
              description="Developed a job tracking system with Node.js, Express.js, and MongoDB. Built RESTful APIs for authentication, job posting, and tracking. Designed a responsive dashboard in React and Tailwind CSS with interactive charts and tables."
              ghLink="https://github.com/hanuman1123/airline1"
              demoLink="https://jagadeesh-airline.vercel.app/"              
            />
          </Col>

        
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
