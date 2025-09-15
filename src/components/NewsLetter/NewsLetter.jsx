import React, { useState } from 'react';
import "./NewsLetter.css"
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim() !== "") {
      setSubscribed(true);
      setEmail(""); // clear input after subscribing
    }
  };

  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offers on Your Email</h1>
      <p>Subscribe to our newsletter and stay updated</p>

      <div className='newsletter-input'>
        <input 
          type='email' 
          placeholder='Your Email id'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleSubscribe}>Subscribe</button>
      </div>

      {subscribed && (
        <p className='success-msg'>✅ Subscribed successfully!</p>
      )}
    </div>
  );
};

export default Newsletter;
