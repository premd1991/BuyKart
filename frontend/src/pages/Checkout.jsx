import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { clearCart } from '../store/slices/cartSlice';
import toast from 'react-hot-toast';

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.user);

    const [address, setAddress] = useState({
        street: '',
        city: '',
        postalCode: '',
        country: 'India'
    });

    const itemsPrice = cartItems.reduce((acc, item) => {
        const finalPrice = item.price - (item.price * item.discount) / 100;
        return acc + finalPrice * item.quantity;
    }, 0);

    const shippingPrice = itemsPrice > 1000 ? 0 : 99;
    const totalPrice = itemsPrice + shippingPrice;

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        if (!userInfo) {
            toast.error('Please login to place order');
            navigate('/login');
            return;
        }

        if (!address.street || !address.city || !address.postalCode) {
            toast.error('Please fill all address fields');
            return;
        }

        try {
            // 1. Load Razorpay SDK
            const res = await loadRazorpay();
            if (!res) {
                toast.error('Razorpay SDK failed to load');
                return;
            }

            // 2. Create order on backend
            const { data: order } = await axios.post('http://localhost:3000/api/v1/payment/create-order', {
                amount: totalPrice,
                currency: "INR"
            }, { withCredentials: true });

            // 3. Open Razorpay Modal
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_SiR9gs9bGzMxUB", // Using your provided test key as fallback
                amount: order.amount,
                currency: order.currency,
                name: "BuyKart",
                description: "Order Payment",
                order_id: order.id, // This is the ID returned from backend
                handler: async function (response) {
                    try {
                        const orderData = {
                            orderItems: cartItems.map(item => ({
                                title: item.title,
                                quantity: item.quantity,
                                images: item.images,
                                price: item.price - (item.price * item.discount) / 100,
                                product: item._id
                            })),
                            shippingAddress: {
                                address: address.street,
                                city: address.city,
                                postalCode: address.postalCode,
                                country: address.country
                            },
                            paymentMethod: "Razorpay",
                            itemsPrice,
                            shippingPrice,
                            totalPrice,
                            paymentResult: {
                                id: response.razorpay_payment_id,
                                status: "Paid",
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_signature: response.razorpay_signature
                            },
                            userId: userInfo._id
                        };

                        await axios.post('http://localhost:3000/api/v1/order', orderData, { withCredentials: true });
                        dispatch(clearCart());
                        toast.success('Order Placed Successfully!');
                        navigate('/');
                    } catch (err) {
                        console.error("Order Creation Error:", err);
                        toast.error('Order creation failed');
                    }
                },
                prefill: {
                    name: userInfo.name,
                    email: userInfo.email,
                },
                theme: {
                    color: "#ff3f6c",
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (error) {
            console.error("Payment Initialization Error:", error);
            const errorMsg = error.response?.data?.message || error.response?.data?.error || error.message || 'Payment initialization failed';
            toast.error(errorMsg);
        }

    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-2xl font-bold mb-8 uppercase tracking-widest border-b pb-4">Checkout</h1>
            <div className="flex flex-col md:flex-row gap-12">
                <div className="flex-1 space-y-6">
                    <div>
                        <h3 className="font-bold text-sm uppercase mb-4 tracking-wider">Shipping Address</h3>
                        <div className="space-y-4">
                            <input 
                                type="text" 
                                placeholder="Street Address" 
                                className="w-full p-3 border border-gray-200 rounded focus:border-pink-500 outline-none"
                                value={address.street}
                                onChange={(e) => setAddress({...address, street: e.target.value})}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input 
                                    type="text" 
                                    placeholder="City" 
                                    className="w-full p-3 border border-gray-200 rounded focus:border-pink-500 outline-none"
                                    value={address.city}
                                    onChange={(e) => setAddress({...address, city: e.target.value})}
                                />
                                <input 
                                    type="text" 
                                    placeholder="Postal Code" 
                                    className="w-full p-3 border border-gray-200 rounded focus:border-pink-500 outline-none"
                                    value={address.postalCode}
                                    onChange={(e) => setAddress({...address, postalCode: e.target.value})}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-80">
                    <div className="bg-gray-50 p-6 rounded-sm">
                        <h3 className="font-bold text-sm uppercase mb-4 tracking-wider">Order Summary</h3>
                        <div className="space-y-2 text-sm mb-6 pb-4 border-b border-gray-200">
                            <div className="flex justify-between">
                                <span>Bag Total</span>
                                <span>Rs. {itemsPrice}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>Rs. {shippingPrice}</span>
                            </div>
                        </div>
                        <div className="flex justify-between font-bold text-lg mb-8">
                            <span>Total Payable</span>
                            <span>Rs. {totalPrice}</span>
                        </div>
                        <button 
                            onClick={handlePayment}
                            className="w-full py-4 bg-pink-500 text-white font-bold rounded shadow-lg hover:bg-pink-600 transition-all uppercase tracking-widest"
                        >
                            PAY NOW
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
