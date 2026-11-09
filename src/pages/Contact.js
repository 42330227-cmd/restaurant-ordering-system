import React, { useState } from "react";

const contactEmail = "42330227@students.liu.edu.lb";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [emailDraftOpened, setEmailDraftOpened] = useState(false);

  function handleChange(e) {
    const name = e.target.name;
    const value = e.target.value;
    setForm({ ...form, [name]: value });
    setEmailDraftOpened(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = `Website message from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`;
    const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setEmailDraftOpened(true);
    window.location.href = mailtoUrl;
  }

  return (
    <main className="section contact">
      <p className="eyebrow">SAY HELLO</p>
      <h1>Contact Us</h1>
      <p>
        Have a question? Email us at{" "}
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
      </p>
      <p>
        Fill in the form to open a prefilled email in your email app. Review it
        and press Send to deliver your message.
      </p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Your name"
        />
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="Your email"
        />
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
          placeholder="Write your message"
        />
        <button className="btn" type="submit">
          Send Message
        </button>
      </form>
      {emailDraftOpened ? (
        <p className="success" role="status">
          Your email app should open with the message. Press Send there to email
          it to us.
        </p>
      ) : null}
    </main>
  );
}
export default Contact;
