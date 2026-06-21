import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, ShoppingBag, Users, Box, ArrowUpRight, Clock, CheckCircle } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        totalUsers: 0,
        totalProducts: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                // Fetch stats
                const { data: statsData } = await axios.get('http://localhost:3000/api/v1/order/stats');
                setStats(statsData);

                // Fetch recent orders
                const { data: ordersData } = await axios.get('http://localhost:3000/api/v1/order');
                // Get the last 5 orders
                const sortedRecent = ordersData.slice(-5).reverse();
                setRecentOrders(sortedRecent);

                setLoading(false);
            } catch (err) {
                console.error("Error fetching dashboard data", err);
                setError(err.response?.data?.message || err.message || 'Error loading dashboard data');
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20 text-red-500 font-medium">
                {error}
            </div>
        );
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
                <p className="text-sm text-gray-500">Welcome to your BuyKart administration panel.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Sales Card */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Total Sales</span>
                        <h3 className="text-2xl font-bold text-gray-800">Rs. {stats.totalSales.toLocaleString()}</h3>
                    </div>
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                        <DollarSign className="w-6 h-6" />
                    </div>
                </div>

                {/* Orders Card */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Total Orders</span>
                        <h3 className="text-2xl font-bold text-gray-800">{stats.totalOrders}</h3>
                    </div>
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                        <ShoppingBag className="w-6 h-6" />
                    </div>
                </div>

                {/* Users Card */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Active Users</span>
                        <h3 className="text-2xl font-bold text-gray-800">{stats.totalUsers}</h3>
                    </div>
                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                        <Users className="w-6 h-6" />
                    </div>
                </div>

                {/* Products Card */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Total Products</span>
                        <h3 className="text-2xl font-bold text-gray-800">{stats.totalProducts}</h3>
                    </div>
                    <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600">
                        <Box className="w-6 h-6" />
                    </div>
                </div>
            </div>

            {/* Detailed Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Recent Orders</h3>
                        <a href="/orders" className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-0.5">
                            View All <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-3">
                                    <th className="pb-3 font-semibold">Order ID</th>
                                    <th className="pb-3 font-semibold">Customer</th>
                                    <th className="pb-3 font-semibold">Total</th>
                                    <th className="pb-3 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {recentOrders.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="text-center py-6 text-sm text-gray-400">No orders placed yet.</td>
                                    </tr>
                                ) : (
                                    recentOrders.map((order) => (
                                        <tr key={order._id} className="text-sm">
                                            <td className="py-4 font-mono text-gray-500">#{order._id.slice(-6)}</td>
                                            <td className="py-4">
                                                <div className="font-medium text-gray-800">
                                                    {order.user?.firstName} {order.user?.lastName}
                                                </div>
                                                <div className="text-xs text-gray-400">
                                                    {order.shippingAddress?.city}
                                                </div>
                                            </td>
                                            <td className="py-4 font-bold text-gray-850">Rs. {order.totalPrice}</td>
                                            <td className="py-4">
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    order.status === 'Delivered' 
                                                        ? 'bg-green-50 text-green-700' 
                                                        : 'bg-orange-50 text-orange-700'
                                                }`}>
                                                    {order.status === 'Delivered' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* System Stats / Summary */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Payment Methods</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-gray-50">
                            <div>
                                <span className="font-semibold text-sm text-gray-800">Razorpay</span>
                                <span className="text-xs text-gray-400 block">Default Payment Gateway</span>
                            </div>
                            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded">Active</span>
                        </div>
                        <div className="flex items-center justify-between pb-3 border-b border-gray-50">
                            <div>
                                <span className="font-semibold text-sm text-gray-800">Cash on Delivery</span>
                                <span className="text-xs text-gray-400 block">Disabled by Admin</span>
                            </div>
                            <span className="bg-gray-100 text-gray-500 text-xs font-medium px-2.5 py-1 rounded">Inactive</span>
                        </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-800 mt-8 mb-6">System Health</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Database Status</span>
                            <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded">Connected</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Environment</span>
                            <span className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded">Development</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Server Port</span>
                            <span className="text-xs text-purple-600 font-bold bg-purple-50 px-2 py-0.5 rounded">3000</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
