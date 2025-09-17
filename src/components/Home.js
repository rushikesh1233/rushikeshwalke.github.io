import React from "react";
import { motion } from "framer-motion";

function Home() {
  return (
    <section
      id="home"
      className="home-section d-flex align-items-center text-center"
    >
      <div className="container d-flex align-items-center">
        <video
          className="background-video"
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: -1,
          }}
        >
          <source src="/background1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <img
          src="/Rushikesh Walke.jpg"
          alt="Rushikesh Walke"
          className="profile-photo me-4"
        />
      </div>

      <div className="overlay">
        <motion.h1
          className="intro"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I'm <span className="highlight">Rushikesh Walke</span>
        </motion.h1>
        <p className="lead">
          React.js Developer | Frontend Engineer | JavaScript Enthusiast
        </p>
        <div className="d-flex justify-content-center gap-3 mt-3">
          <a href="#contact" className="btn btn-custom">
            Hire Me
          </a>
          {/* Download CV button */}
          <a 
            href="/Rushikesh-Walke.pdf"
            download="Rushikesh-Walke.pdf"
            className="btn btn-outline-dark bg-success"
          >
            Download CV
          </a>
        </div>
      </div>

      <ul className="background-animation">
        {[...Array(15)].map((_, i) => (
          <li key={i}></li>
        ))}
      </ul>
    </section>
  );
}

export default Home;
