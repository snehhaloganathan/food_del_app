import React from 'react'
import './Header.css'
const Header = () => {
    return (
        <div className='header'>
            <div className="header-contents">
                <h2>Order your favorite meal and snack here..</h2><br />
                <p>Savor the Flavor, Delivered Fast – Your Favorite Snacks and Meals at Your Doorstep!</p>
                <p>Order now and experience the joy of deliciousness in just a few clicks!</p><br />
                <button onClick={() => {
                    const element = document.getElementById('explore-menu');
                    if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                    }
                }}>
                    View Menu
                </button>
            </div>
        </div>
    )
}

export default Header 