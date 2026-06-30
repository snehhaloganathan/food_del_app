import React, { useState } from 'react';
import './SalesReport.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const SalesReport = ({ url }) => {
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [reportGenerated, setReportGenerated] = useState(false);

    const handleGenerateReport = async () => {
        setReportGenerated(true);
        if (!fromDate || !toDate) {
            toast.error("Please select both From and To dates");
            return;
        }

        try {
            const response = await axios.get(url + "/api/order/list");
            if (response.data.success) {
                const allOrders = response.data.data;
                const from = new Date(fromDate);
                const to = new Date(toDate);
                to.setHours(23, 59, 59, 999);
                const result = allOrders.filter(order => {
                    const orderDate = new Date(order.date);
                    return orderDate >= from && orderDate <= to;
                });
                setFilteredOrders(result);
            } else {
                toast.error("Error fetching orders");
            }
        } catch (error) {
            toast.error("Something went wrong while generating report");
            console.error(error);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const getGrandTotal = () => {
        return filteredOrders.reduce((sum, order) => sum + order.amount, 0);
    };

    return (
        <div className="sales-report-container add">
            <h3>Sales Report</h3>
            <br />
            <div className="sales-report-filters">
                <div>
                    <label>From Date:</label>
                    <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                </div>
                <div>
                    <label>To Date:</label>
                    <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                </div>
                <button onClick={handleGenerateReport}>Generate Report</button>
                <button onClick={handlePrint}>Print Report</button>
            </div>

            <div className="sales-report-orders">
                {reportGenerated && filteredOrders.length === 0 ? (
                    <p className="sales-report-no-data">No orders found in selected date range.</p>
                ) : reportGenerated && filteredOrders.length > 0 ? (
                    <table className="sales-report-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Items Ordered</th>
                                <th>Total Quantity</th>
                                <th>Total Price (₹)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order, index) => (
                                <tr key={index}>
                                    <td>{order._id}</td>
                                    <td>
                                        {order.items.map((item, idx) =>
                                            idx === order.items.length - 1
                                                ? `${item.name} x ${item.quantity}`
                                                : `${item.name} x ${item.quantity}, `
                                        )}
                                    </td>
                                    <td>
                                        {order.items.reduce((totalQty, item) => totalQty + item.quantity, 0)}
                                    </td>
                                    <td>₹{order.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : null}
            </div>
            {filteredOrders.length > 0 && (
                <div className="sales-report-summary">
                    <h4>Grand Total Sales: ₹{getGrandTotal()}</h4>
                </div>
            )}
        </div>
    );
};

export default SalesReport;
