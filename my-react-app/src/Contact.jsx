import { Footer, Header } from "./SiteLayout.jsx";

const Contact = () => {
  return (
    <div className="site-shell">
      <Header />
      <main className="portfolio-page contact-page">
        <section className="page-intro">
          <p className="eyebrow">CONTACT</p>
          <h1>Have a project in mind?</h1>
          <p>
            For business inquiries, website projects, or software development
            opportunities, get in touch by email.
          </p>
        </section>
        <section className="contact-card">
          <span className="contact-label">BUSINESS INQUIRIES</span>
          <a href="mailto:ewriterstoday@gmail.com">
            ewriterstoday@gmail.com
          </a>
          <p>I look forward to hearing from you.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
