import React from 'react';
import './Contact.css'; // Import the CSS file for styling

function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-heading">Contact Us</h1>
      <p className="contact-info">
        Thank you for visiting our tourism website. If you have any questions or inquiries, feel free to contact us!
      </p>
      <div className="contact-details">
        <p className="contact-label">Email:</p>
        <p className="contact-value">pvptoursim@gmail.com</p>
      </div>
      <div className="contact-details">
        <p className="contact-label">Phone:</p>
        <p className="contact-value">987-456-7890</p>
      </div>
      <div className="contact-details">
        <p className="contact-label">Address:</p>
        <p className="contact-value">Pvpsit Tourism, Kanuru,Vijayawada, India</p>
      </div>
    </div>
  );
}

export default Contact;
