import React from "react";
import "./Team.css";
import { FaGithub, FaLinkedin, FaInstagram, FaCode, FaPalette, FaServer } from "react-icons/fa";
import ScrollReveal from "../../components/ScrollReveal/ScrollReveal";

const Team = () => {
  const members = [
    {
      name: "Gaurav Yadav",
      role: "Founder & Full-Stack Developer",
      bio: "Passionate about building scalable web applications. Loves React, Node.js, and creating seamless user experiences.",
      skills: ["React", "Node.js", "MongoDB", "Socket.io"],
      // icon: <FaCode />,
      img: "https://media.licdn.com/dms/image/v2/D5603AQHqRGiMISa24w/profile-displayphoto-crop_800_800/B56ZsxiHMbIEAI-/0/1766062586663?e=1767830400&v=beta&t=bzr6OElMQdo4FfGsRF6crTcY9UnL8DNAmvvuWlgpegM",
      github: "https://github.com/gauravvns2005",
      linkedin: "https://www.linkedin.com/in/gaurav-yadav-477a6b281/",
      instagram: "#",
    },
    {
      name: "Nikhil Kumar",
      role: "UI/UX Designer",
      bio: "Creative designer focused on crafting beautiful and intuitive interfaces. Believes in design that speaks to users.",
      skills: ["UI/UX Design", "Figma", "Adobe XD", "Prototyping"],
      // icon: <FaPalette />,
      img: "https://media.licdn.com/dms/image/v2/D4E03AQEJv0hDE9ah0g/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1686721928729?e=1766620800&v=beta&t=LOA1dt23_B-y3FGRlxe-dEGhHfMMCeXced0DbJrLfJE",
      github: "https://github.com/NikhilSingh30",
      linkedin: "https://www.linkedin.com/in/nikhil-kumar-singh-82a09227b/",
      instagram: "https://www.instagram.com/nikhil_rajpuut/?utm_source=ig_web_button_share_sheet",
    },
    {
      name: "Aryan",
      role: "Backend Engineer",
      bio: "Backend specialist ensuring robust server architecture and real-time functionality. Expert in API design and database optimization.",
      skills: ["Express.js", "MongoDB", "REST APIs", "Socket.io"],
      // icon: <FaServer />,
      img: "https://media.licdn.com/dms/image/v2/D5603AQExvLC8NVDN_g/profile-displayphoto-shrink_800_800/B56ZZCxz.bGsAg-/0/1744877084232?e=1766620800&v=beta&t=tJZFE4_9RwhRx6do_Fv86kmfv9SaVFfMYlL3PC4VBEU",
      github: "#",
      linkedin: "https://www.linkedin.com/in/aryanpatidar626/",
      instagram: "",
    },
  ];

  return (
    <main className="team-page container">
      <ScrollReveal direction="down" delay={0}>
        <section className="team-header">
          <h1>Meet Our Team</h1>
          <p>
            The passionate people behind PrimePoll — building a modern polling
            experience for everyone.
          </p>
        </section>
      </ScrollReveal>

      <section className="team-members">
        {members.map((member, i) => {
          const isEven = i % 2 === 1; 
          return (
            <ScrollReveal key={i} direction={isEven ? "left" : "right"} delay={i * 200}>
              <div className={`team-member-card ${isEven ? "reverse" : ""}`}>
                <div className="member-image-section">
                  <div className="member-img-wrapper">
                    <img src={member.img} alt={member.name} className="member-img" />
                    {/* <div className="member-icon-badge">{member.icon}</div> */}
                  </div>
                </div>

                <div className="member-content-section">
                  <div className="member-header">
                    <h3>{member.name}</h3>
                    <p className="member-role">{member.role}</p>
                  </div>

                  <p className="member-bio">{member.bio}</p>

                  <div className="member-skills">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="skill-badge">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="member-socials">
                    {member.github !== "#" && (
                      <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <FaGithub />
                      </a>
                    )}
                    {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <FaLinkedin />
                      </a>
                    )}
                    {member.instagram && member.instagram !== "#" && (
                      <a href={member.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <FaInstagram />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </section>
    </main>
  );
};

export default Team;
