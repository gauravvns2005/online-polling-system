import React from "react";
import "./About.css";
import { FaPoll, FaBolt, FaUsers, FaLock } from "react-icons/fa";
import img1 from '../../assets/about1.jpg'
import img2 from '../../assets/about2.jpg'
import ScrollReveal from "../../components/ScrollReveal/ScrollReveal";

const About = () => {
  return (
    <main className="about-page container">

      <section className="about-hero">
        <ScrollReveal direction="right" delay={100}>
          <div className="about-hero-text">
            <FaPoll className="about-icon" />
            <h1>About PrimePoll</h1>
            <p>
              PrimePoll is a modern online polling platform built to collect
              opinions instantly, securely, and transparently — all in real time.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="left" delay={200}>
          <div className="about-hero-image">
            <img
              src={img1}
              alt="Online polling platform"
            />
          </div>
        </ScrollReveal>
      </section>

      <section className="about-info">
        <ScrollReveal direction="right" delay={100}>
          <div className="about-info-image">
            <img
              src={img2}
              alt="People sharing opinions"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal direction="left" delay={200}>
          <div className="about-info-text">
          <h2>What is PrimePoll?</h2>

          <p>
            PrimePoll was designed to bridge the gap between questions and real
            opinions. In a digital world where decisions are often based on
            assumptions, PrimePoll provides a reliable way to capture what
            people truly think.
          </p>

          <p>
            Whether it's a classroom survey, a college project, community
            feedback, or organizational decision-making, PrimePoll adapts
            seamlessly to every use case.
          </p>

          <p>
            The platform emphasizes simplicity without sacrificing power.
            Every feature is built with clarity, speed, and trust in mind —
            allowing users to focus on insights rather than complexity.
          </p>
        </div>
        </ScrollReveal>
      </section>

      <section className="about-usecases">
        <ScrollReveal direction="down" delay={0}>
          <h2>Who Can Use PrimePoll?</h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <ul>
            <li>
              <strong>Students & Educators</strong> - Conduct surveys, quizzes,
              and feedback sessions with live results.
            </li>
            <li>
              <strong>Creators & Influencers</strong> - Engage audiences and
              understand preferences instantly.
            </li>
            <li>
              <strong>Organizations & Teams</strong> - Collect internal feedback
              and make data-driven decisions.
            </li>
            <li>
              <strong>Online Communities</strong> - Encourage participation and
              transparent opinion sharing.
            </li>
          </ul>
        </ScrollReveal>
      </section>

      <section className="about-features">
        <ScrollReveal direction="up" delay={0}>
          <div className="feature-card">
            <FaBolt />
            <h3>Real-Time Voting</h3>
            <p>
              Votes update instantly using live Socket.io technology,
              ensuring accurate and transparent results.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <div className="feature-card">
            <FaUsers />
            <h3>Community Focused</h3>
            <p>
              Designed to encourage participation and meaningful engagement
          across users.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <div className="feature-card">
            <FaLock />
            <h3>Secure & Anonymous</h3>
            <p>
              Secure authentication with optional anonymous voting
              keeps user trust intact.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="about-vision">
        <ScrollReveal direction="up" delay={100}>
          <h2>Our Vision</h2>
          <p>
            Our vision is to create a trusted digital space where every voice
            matters. PrimePoll aims to become a go-to platform for transparent
            opinion sharing, empowering people to make informed decisions backed
            by real data.
          </p>
        </ScrollReveal>
      </section>

      <section className="about-highlight">
        <ScrollReveal direction="up" delay={100}>
          <p>
            PrimePoll is built using the MERN stack — React for the frontend,
            Node.js and Express for the backend, MongoDB for scalable data storage,
            and Socket.io for real-time updates. This architecture ensures speed,
            scalability, and reliability.
          </p>
        </ScrollReveal>
      </section>

      <section className="about-closing">
        <ScrollReveal direction="up" delay={100}>
          <p>
            PrimePoll is more than just a polling tool — it is a platform built
            on trust, speed, and meaningful participation.
          </p>
        </ScrollReveal>
      </section>

      <section className="about-contact">
        <ScrollReveal direction="up" delay={100}>
          <p>
            Have suggestions or feedback?  
            Reach us anytime at <strong>support@primepoll.com</strong>
          </p>
        </ScrollReveal>
      </section>

    </main>
  );
};

export default About;
