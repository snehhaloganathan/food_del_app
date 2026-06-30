import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import axios from 'axios';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MyOrders = () => {
    const { url, token } = useContext(StoreContext);
    const [data, setData] = useState([]);

    const fetchOrders = async () => {
        const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
        setData(response.data.data);
    }

    const cancelOrder = async (orderId) => {
        const confirmCancel = window.confirm("Are you sure you want to cancel this order?");
        if (!confirmCancel) return;

        try {
            const response = await axios.post(url + "/api/order/cancel", { orderId }, { headers: { token } });
            if (response.data.success) {
                toast.success("Order cancelled successfully!");
                fetchOrders(); // Refresh list after cancellation
            } else {
                toast.error("Failed to cancel order. Try again.");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong!");
        }
    };

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token]);

    return (
        <div className='my-orders'>
            <h2>My Orders</h2>
            <div className="container">
                {data.map((order, index) => {
                    return (
                        <div key={index} className="my-orders-order">
                            <img src={assets.parcel_icon} alt="" />
                            <p>{order.items.map((item, index) => {
                                if (index === order.items.length - 1) {
                                    return item.name + " x " + item.quantity;
                                } else {
                                    return item.name + " x " + item.quantity + ",";
                                }
                            })}</p>
                            <p>₹{order.amount}.00</p>
                            <p>Items: {order.items.length}</p>
                            <p><span>&#x25cf;</span><b>{order.status}</b></p>
                            <button onClick={fetchOrders}>Track order</button>
                            {order.status === "Cancelled" ? (
                                <button disabled className="cancelled-btn">Order Cancelled</button>
                            ) : order.status === "Delivered" ? (
                                <button disabled className="delivered-btn">Order Delivered</button>
                            ) : order.status === "Out for Delivery" ? (
                                <button disabled className="out-for-delivery-btn">Out for Delivery</button>
                            ) : (
                                <button onClick={() => cancelOrder(order._id)}>Cancel Order</button>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default MyOrders;
