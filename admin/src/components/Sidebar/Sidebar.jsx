import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import reportIcon from '../../assets/rep.png';
import Order from '../../assets/order.png'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
    return (
        <div className='sidebar'>
            <div className="sidebar-options">
                <NavLink to='/add' className="sidebar-option">
                    <img src={assets.add_icon} alt=" " />
                    <p>Add Items</p>
                </NavLink>
                <NavLink to='/users' className="sidebar-option">
                    <img src={assets.order_icon} alt=" " />
                    <p>List Users</p>
                </NavLink>
                <NavLink to='/list' className="sidebar-option">
                    <img src={assets.order_icon} alt=" " />
                    <p>List Items</p>
                </NavLink>
                <NavLink to='/orders' className="sidebar-option">
                    <img src={Order} alt=" " style={{ width: '30px', height: '30px' }} />
                    <p>Orders</p>
                </NavLink>
                <NavLink to='/sales-report' className="sidebar-option">
                    <img src={reportIcon} alt=" " style={{ width: '30px', height: '30px' }} />
                    <p>Sales Report</p>
                </NavLink>
            </div>
        </div>
    )
}

export default Sidebar
