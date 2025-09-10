import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">JAGADEESH HANUMAN </span>
            from <span className="purple"> Bhimavaram, India.</span> <br/>
            Full-stack developer with experience in React, Node.js, Express, and
            MongoDB, skilled in building RESTful APIs, integrating databases,
            and deploying scalable applications. Strong in writing clean,
            maintainable code, optimizing performance, and implementing
            responsive, user-friendly interfaces.
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Jagadeesh</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
