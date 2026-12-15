import { Footer, Header } from "./SiteLayout.jsx";

const Experience = () => {
  return (
    <div className="site-shell">
      <Header />
      <main className="portfolio-page">
        <section className="page-intro">
          <p className="eyebrow">MY EXPERIENCE</p>
          <h1>A career built around technology and creativity.</h1>
          <p>
            From helping people find the right technology to creating content
            and building digital products, each chapter has shaped how I work
            today.
          </p>
        </section>

        <section className="experience-section" aria-labelledby="career-heading">
          <h2 id="career-heading">Career timeline</h2>
          <div className="timeline">
            <article className="timeline-card">
              <p className="timeline-date">1999 — 2010</p>
              <div>
                <h3>Technology & Electronics</h3>
                <p className="timeline-company">Best Buy · 11 years</p>
                <p>
                  Built a strong foundation in technology and consumer
                  electronics, helping customers understand and choose the
                  right solutions.
                </p>
              </div>
            </article>
            <article className="timeline-card">
              <p className="timeline-date">2011 — 2018</p>
              <div>
                <h3>Content Writer</h3>
                <p>
                  Created clear, engaging content and developed a strong
                  understanding of how to communicate ideas for an audience.
                </p>
              </div>
            </article>
            <article className="timeline-card">
              <p className="timeline-date">2018 — Present</p>
              <div>
                <h3>Web Design & Development</h3>
                <p>
                  Design and build responsive websites that bring a company’s
                  message and services to life online.
                </p>
              </div>
            </article>
            <article className="timeline-card">
              <p className="timeline-date">2020 — Present</p>
              <div>
                <h3>Software Engineer</h3>
                <p>
                  Develop full-stack applications and practical software
                  solutions, from polished interfaces to data-driven backends.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="client-section" aria-labelledby="client-heading">
          <p className="eyebrow">SELECTED CLIENT WORK</p>
          <h2 id="client-heading">Websites built for businesses</h2>
          <div className="client-grid">
            <article className="client-card">Marci Insurance</article>
            <article className="client-card">Clear Air Heating and Cooling</article>
            <article className="client-card">Guardian Home Health Care</article>
            <article className="client-card">Mobile Sound &amp; Security</article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Experience;
