import { Footer, Header } from "./SiteLayout.jsx";
import profilePic from "./assets/profile-pic-smooth2.png";
import techStackImage from "./assets/my-services-1.PNG";

const About = () => {
  return (
    <div className="site-shell">
      <Header />
      <main className="portfolio-page">
        <section className="page-intro about-intro">
          <div className="about-intro-copy">
            <p className="eyebrow">ABOUT ME</p>
            <h1>Curiosity, craft, and a lifelong love of learning.</h1>
            <p>
              I’m David, a self-taught web developer and software engineer who
              enjoys turning ideas into useful, well-crafted digital experiences.
            </p>
          </div>
          <img
            className="about-profile-image"
            src={profilePic}
            alt="Portrait of David"
          />
        </section>

        <section className="about-grid">
          <article className="content-card about-story">
            <p className="eyebrow">MY PATH</p>
            <h2>A foundation that keeps growing</h2>
            <p>
              I graduated from American School in 2000 and earned an
              associate’s degree in architectural drafting from Penn Foster in
              2009. I have been studying web development and software
              engineering since 2016, building my skills through ongoing
              learning and hands-on experience.
            </p>
          </article>
          <article className="content-card education-card">
            <p className="eyebrow">EDUCATION</p>
            <div className="education-item">
              <span>2000</span>
              <div>
                <h3>High School Diploma</h3>
                <p>American School</p>
              </div>
            </div>
            <div className="education-item">
              <span>2009</span>
              <div>
                <h3>Associate’s Degree</h3>
                <p>Architectural Drafting · Penn Foster</p>
              </div>
            </div>
          </article>
        </section>

        <section className="skills-section" aria-labelledby="skills-heading">
          <p className="eyebrow">WHAT I WORK WITH</p>
          <h2 id="skills-heading">Full-stack skills, built over time</h2>
          <p className="skills-intro">
            My development experience spans the frontend, backend, and the
            tools that bring them together.
          </p>
          <ul className="skill-list">
            {[
              "JavaScript",
              "HTML / CSS",
              "React",
              "Node.js",
              "Express",
              "MySQL",
              "Redux Toolkit",
              "TypeScript",
              "Next.js",
              "Python",
            ].map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <img
            className="tech-stack-image"
            src={techStackImage}
            alt="React, Node.js, Express, MySQL, and AWS"
          />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
