import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className="content-page contact-page">
      <p className="eyebrow">GET IN TOUCH</p>
      <h1>Contact us</h1>
      <p className="lead">Have feedback or a question about SkyCast? Send a message using the form below.</p>

      <form className="panel contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="5" required />
        </div>
        <button className="primary-button" type="submit">Send message</button>
        {submitted && <p className="success-message" role="status">Thank you! Your message has been recorded in this demo.</p>}
        <p className="muted small">Demo form only: connect a backend or form service to deliver messages.</p>
      </form>
    </section>
  );
}