import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

const OrderManagement = () => {
    const [orders, setOrders] = useState([]);
    const [reloadTrigger, setReloadTrigger] = useState(0);

    useEffect(() => {
        const fetchOrders = async () => {
            const { data } = await axios.get('http://localhost:3000/api/v1/order');
            setOrders(data);
        };
        fetchOrders();
    }, [reloadTrigger]);

    const updateStatus = async (id, status) => {
        await axios.put(`http://localhost:3000/api/v1/order/${id}/deliver`, { status });
        setReloadTrigger(prev => prev + 1);
    };

    return (
        <div>
            <h1 className="text-2xl font-bold mb-8">Order Management</h1>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Order ID</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Customer</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Total</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Payment</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td className="px-6 py-4 text-sm font-mono text-gray-500">#{order._id.slice(-6)}</td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium">{order.user?.firstName} {order.user?.lastName}</div>
                                    <div className="text-xs text-gray-500">{order.shippingAddress?.city}</div>
                                </td>
                                <td className="px-6 py-4 text-sm font-bold">Rs. {order.totalPrice}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${order.isPaid ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                        {order.isPaid ? 'Paid' : 'Unpaid'}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-1 text-sm">
                                        {order.status === 'Delivered' ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Clock className="w-4 h-4 text-orange-500" />}
                                        {order.status}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    {order.status !== 'Delivered' && (
                                        <button 
                                            onClick={() => updateStatus(order._id, 'Delivered')}
                                            className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                                        >
                                            Mark Delivered
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderManagement;
