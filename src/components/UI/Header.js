import React from 'react';
import"./Header.css";
import img from "./cart.png";

function Header() {
    return (
        <div className='main-header'>
        <nav className='header'>
            <h1>React Meals</h1>
            <div className='cart'>
                <img src={img} alt='cart'/>
                <button type='button'>Your Cart</button>
                <label>0</label>
            </div>
        </nav>
        </div>
    )
}

export default Header
