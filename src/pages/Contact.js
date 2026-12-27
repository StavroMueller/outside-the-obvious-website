import React from "react";
import mentorshipBookingUrl from "../data/mentorship";

const Contact = () => {
  return (
    <section className="contact-section">
      <h1 className="section-title ee-title">
        say<br />
        &nbsp;&nbsp;hello
      </h1>

      <p className="contact-intro ee-text" style={{ marginTop: '2rem' }}>
        write to me about a shoot<br />
        &nbsp;&nbsp;or about prints and books<br />
        <br />
        find me at{' '}
        <a
          href="https://instagram.com/outsidetheobvious"
          target="_blank"
          rel="noopener noreferrer"
          className="poem-link poem-link-ig"
        >
          @outsidetheobvious
        </a><br />
        &nbsp;&nbsp;or write to{' '}
        <a href="mailto:contact@outsidetheobvious.com" className="poem-link">
          contact@outsidetheobvious.com
        </a><br />
        <br />
        {mentorshipBookingUrl && (
          <>
            for mentorship<br />
            &nbsp;&nbsp;
            <a
              href={mentorshipBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="poem-link"
            >
              book fifteen minutes with me
            </a><br />
            &nbsp;&nbsp;(no charge)<br />
            <br />
          </>
        )}
        houston, texas<br />
        &nbsp;&nbsp;and on location
      </p>

      <div style={{ marginTop: '4rem' }}>
        <h3 className="section-title ee-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
          tell me
        </h3>
        <p className="body-text ee-text" style={{ maxWidth: '500px' }}>
          the dates and the brief<br />
          &nbsp;&nbsp;(and a budget, if you have one)
        </p>
      </div>
    </section>
  );
};

export default Contact;
