import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const LoginPopup = ({ setShowLogin }) => {
    const { setToken, url, loadCartData } = useContext(StoreContext)
    const [currState, setCurrState] = useState("Sign Up");
    const [showPrivacy, setShowPrivacy] = useState(false);

    const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        password: ""
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }));
    }

    const onLogin = async (e) => {
        e.preventDefault();
        console.log("Submitting form...");

        try {
            let new_url = url + (currState === "Login" ? "/api/user/login" : "/api/user/register");

            console.log("Sending data to:", new_url);
            console.log("Data:", data);

            const response = await axios.post(new_url, data);

            console.log("Response received:", response.data);

            if (response.data.success) {
                setToken(response.data.token);
                localStorage.setItem("token", response.data.token);
                // loadCartData({ token: response.data.token });
                setShowLogin(false);
                toast.success("Login/Register success!");
                setData({ name: "", email: "", phone: "", password: "" });
            } else {
                console.log("Login/Register failed:", response.data.message);
                toast.error(response.data.message || "Something went wrong!");
            }
        } catch (err) {
            console.error("Error in onLogin:", err);
            toast.error("Network error or internal server issue.");
        }
    }


    return (
        <div className='login-popup'>
            <form onSubmit={onLogin} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>

                <div className="login-popup-inputs">
                    {currState === "Sign Up" && (
                        <input
                            name='name'
                            onChange={onChangeHandler}
                            value={data.name}
                            type="text"
                            placeholder='Your name'
                            required
                            pattern="^[A-Za-z ]+$"
                            title="Enter a valid name."
                        />
                    )}

                    <input
                        name='email'
                        onChange={onChangeHandler}
                        value={data.email}
                        type="email"
                        placeholder='Your email'
                        required
                        pattern="^[a-zA-Z0-9._-]+@(gmail\.com|email\.com)$"
                        title="Enter a valid email."
                    />

                    {currState === "Sign Up" && (
                        <input
                            name='phone'
                            onChange={onChangeHandler}
                            value={data.phone}
                            type="tel"
                            placeholder='Your mobile number'
                            required
                            pattern="^\d{10}$"
                            title="Enter a valid mobile number."
                        />
                    )}

                    <input
                        name='password'
                        onChange={onChangeHandler}
                        value={data.password}
                        type="password"
                        placeholder='Password'
                        required
                        {...(currState === "Sign Up" && {
                            pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$",
                            title: "Password must be at least 8 characters with uppercase, lowercase, number, and special character"
                        })}
                    />

                </div>

                <button type='submit'>{currState === "Login" ? "Login" : "Create account"}</button>

                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>
                        By continuing, I agree to the terms of use &
                        <span className="privacy-link" onClick={() => setShowPrivacy(true)}> Privacy Policy</span>.
                    </p>
                </div>

                {currState === "Login" ? (
                    <p>Create a new account? <span onClick={() => setCurrState('Sign Up')}>Click here</span></p>
                ) : (
                    <p>Already have an account? <span onClick={() => setCurrState('Login')}>Login here</span></p>
                )}
            </form>

            {showPrivacy && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2>Privacy Policy</h2><br />
                        <p>
                            We are committed to protecting your personal information and ensuring your privacy is respected.<br />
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
        </div>
    )

}


export default LoginPopup;
