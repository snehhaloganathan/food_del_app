import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
    const [showAbout, setShowAbout] = useState(false);
    const [showPrivacy, setShowPrivacy] = useState(false);
    const [showMoreInfo, setShowMoreInfo] = useState(false);

    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <h3>Visit Us</h3>
                    <iframe
                        title="Shop Location"
                        className="footer-map"
                        src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d1422.5709232759361!2d77.6213832243283!3d11.293758276059078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m5!1s0x3ba96d393bab0707%3A0x6056897bc8d73e3a!2sLove%20Cafe%2C%20Perundurai%20Rd%2C%20Erode%2C%20Vailkaalmedu%2C%20Tamil%20Nadu%20638052!3m2!1d11.293744!2d77.62097829999999!4m0!5e0!3m2!1sen!2sin!4v1738218821797!5m2!1sen!2sin"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
                <div className="footer-content-center">
                    <h2>COMPANY</h2>
                    <ul>
                        <li onClick={() => window.location.href = '/'}>Home</li>
                        <li onClick={() => setShowAbout(true)}>About Us</li>
                        <li onClick={() => setShowPrivacy(true)}>Privacy Policy</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+91 9342413879</li>
                        <li>poovizhijanu@gmail.com</li>
                    </ul>
                    <button onClick={() => setShowMoreInfo(true)}>More Info</button>
                </div>
            </div>

            {showAbout && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>About Us</h2><br></br>
                        <p>Love Cafe is a delightful blend of a bakery and restaurant that has been serving fresh and delicious snacks and meals since 2019. With over 5 years of heartfelt service,
                            we’ve continued to win the love and trust of customers from the surrounding areas. Founded as a humble gesture of love to serve the community, Love Cafe has grown into a favorite spot for many.
                            We take pride in delivering freshly prepared meals and snacks, right to your doorstep — with warmth, care, and a touch of love in every bite.</p>
                        <button onClick={() => setShowAbout(false)}>Close</button>
                    </div>
                </div>
            )}

            {showPrivacy && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Privacy Policy</h2><br />
                        <p>We are committed to protecting your personal information and ensuring your privacy is respected.<br />
                            All customer data, including name, contact details, and order history, is kept strictly confidential.<br />
                            We only collect necessary information to process your orders and provide a better user experience.<br />
                            Your data is never shared, sold, or disclosed to any third-party services or individuals without your explicit consent.<br />
                            We use secure technologies to safeguard your data from unauthorized access, misuse, or disclosure.<br />
                            Payment details are processed through trusted and secure payment gateways; we do not store any card or banking information.<br />
                            Our website uses cookies to enhance your browsing experience, but you have full control to disable them through your browser settings.<br />
                            You have the right to access, update, or delete your personal information from our records at any time.<br />
                            We may occasionally update this policy to reflect changes in our practices or for legal compliance.<br />
                            By using our services, you agree to the terms outlined in this privacy policy.<br />
                        </p>
                        <button onClick={() => setShowPrivacy(false)}>Close</button>
                    </div>
                </div>
            )}

            {showMoreInfo && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Shop Information</h2><br />
                        <p><strong>Open:</strong> 9:00 AM</p>
                        <p><strong>Close:</strong> 10:00 PM</p>
                        <p><strong>Working Days:</strong> Monday - Saturday</p>
                        <p><strong>Address:</strong> Love Cafe, Perundurai Road, Erode, Tamil Nadu - 638052</p>
                        <button onClick={() => setShowMoreInfo(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Footer;
