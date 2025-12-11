import React, { useState } from 'react'
import './Contact.css';
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'


function Contact() {
  const [result, setResult] =useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "e7a2c0f1-3c1f-4236-9b91-d11384464946");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      event.target.reset();
    }
  }
  return (
    <div id="contactus" className='contact container'>
      <div className="contact-col">
        <h3>Send us a message <img src={msg_icon} alt="msg-con" /></h3>
        <p>Feel free to reach out through contact form or find our contact information below.Your feedback, questions, and suggestions are important to us as strive to provide exceptional service to our university community.</p>
        <ul>
          <li><img src={mail_icon} alt="mail-icon" />indusity@gmail.com</li>
          <li><img src={phone_icon} alt="phone-icon" />+1 123-456-7890</li>
          <li><img src={location_icon} alt="location" />77 Massachusetts Ave, Cambridhe <br /> MA 02139, United State</li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your name</label>
          <input type="text" name='name' placeholder='Enter Your Name' required/>
          <label>Phone Number</label>
          <input type="tel" name="Phone" placeholder='Enter Your Mobile Number' required />
          <label>Write Your Message here</label>
         <textarea name="message" rows="6" placeholder='Enter Your Message' required></textarea>
         <button type='submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt="white-arrow" /></button>
        </form>
        <span>{result}</span>
      </div>
        
    </div>
  )
}

export default Contact