import { Link , useLocation } from "react-router-dom";
import "../components/contact.css";
import profile from "../assets/profile.jpg";
import { useState, useEffect } from "react";


function Contact() {
     const location = useLocation();
     useEffect(() => {
             alert(localStorage.getItem("msg"));      
         }, []);
    return (
        <>
            <div className="head">
                <nav className="nav">
                    <Link to="/">Main</Link>
                    <Link to="/home">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

               
            </div>
             <h1>This is Contact Page</h1>

            <div className="contact-container">
                <div className="contact-card">

                    <div className="photo-section">
                        
                        <img src={profile} alt="Profile" />

                    </div>

                    <div className="info-section">
                         <p>Message {location.state?.course}</p>
                        <p><span>ID Number:</span> 2500031439</p>
                        <p><span>Name:</span>Trisha Gupta</p>
                        <p><span>Phone:</span>7970557766</p>
                        <p><span>Email:</span>trishagupta834@gmail.com</p>
                        <p><span>Address:</span> Vijayawada , Andhra Pradesh</p>
                        <p><span>Department:</span> CSE</p>
                        <p><span>College:</span>KL UNIVERSITY</p>
                    </div>
        <div className="message-card">
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
                </div>
            </div>
        </>
    );
}

export default Contact;
