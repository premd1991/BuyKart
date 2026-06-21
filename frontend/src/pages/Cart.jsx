import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { removeFromCart } from '../store/slices/cartSlice';
import { Trash2, ShieldCheck, Truck } from 'lucide-react';

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cartItems } = useSelector((state) => state.cart);

    const itemsPrice = cartItems.reduce((acc, item) => {
        const finalPrice = item.price - (item.price * item.discount) / 100;
        return acc + finalPrice * item.quantity;
    }, 0);

    const mrpPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discountPrice = mrpPrice - itemsPrice;
    const shippingPrice = itemsPrice > 1000 ? 0 : 99;
    const totalPrice = itemsPrice + shippingPrice;

    const checkoutHandler = () => {
        navigate('/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <img 
                    src="https://constant.myntassets.com/checkout/assets/img/empty-bag.webp" 
                    alt="Empty Bag" 
                    className="w-48 mx-auto mb-6"
                />
                <h2 className="text-xl font-bold mb-2">Hey, it feels so light!</h2>
                <p className="text-gray-500 mb-8">There is nothing in your bag. Let's add some items.</p>
                <NavLink to="/" className="inline-block px-10 py-3 border-2 border-pink-500 text-pink-500 font-bold rounded-sm hover:bg-pink-50 transition-colors">
                    ADD ITEMS FROM WISHLIST
                </NavLink>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Items List */}
                <div className="flex-1 space-y-4">
                    <div className="bg-white p-4 border border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="font-bold">Check delivery time & services</span>
                        </div>
                        <button className="text-pink-500 font-bold text-xs border border-pink-500 px-4 py-2 rounded-sm">ENTER PINCODE</button>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-sm">
                        {cartItems.map((item) => (
                            <div key={`${item._id}-${item.selectedSize}`} className="flex gap-4 p-4 border-b border-gray-100 last:border-0 relative">
                                <div className="w-24 aspect-[3/4] bg-gray-100 overflow-hidden">
                                    <img src={item.images} alt={item.title} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-sm mb-1">{item.brand}</h3>
                                    <p className="text-sm text-gray-500 mb-2">{item.title}</p>
                                    <div className="flex gap-4 mb-4">
                                        <div className="bg-gray-100 px-2 py-1 text-xs font-bold rounded-sm">Size: {item.selectedSize}</div>
                                        <div className="bg-gray-100 px-2 py-1 text-xs font-bold rounded-sm">Qty: {item.quantity}</div>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="font-bold text-sm">Rs. {Math.round(item.price - (item.price * item.discount) / 100)}</span>
                                        <span className="text-xs text-gray-400 line-through">Rs. {item.price}</span>
                                        <span className="text-xs text-orange-500">{item.discount}% OFF</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => dispatch(removeFromCart({ _id: item._id, selectedSize: item.selectedSize }))}
                                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Price Details */}
                <div className="w-full lg:w-80">
                    <div className="bg-white p-4 border border-gray-100 rounded-sm">
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Price Details ({cartItems.length} Items)</h3>
                        <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                            <div className="flex justify-between">
                                <span>Total MRP</span>
                                <span>Rs. {mrpPrice}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Discount on MRP</span>
                                <span className="text-green-500">-Rs. {discountPrice}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Coupon Discount</span>
                                <span className="text-pink-500">Apply Coupon</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping Fee</span>
                                <span>{shippingPrice === 0 ? <span className="text-green-500 uppercase">Free</span> : `Rs. ${shippingPrice}`}</span>
                            </div>
                        </div>
                        <div className="flex justify-between font-bold text-base mb-6">
                            <span>Total Amount</span>
                            <span>Rs. {totalPrice}</span>
                        </div>
                        <button 
                            onClick={checkoutHandler}
                            className="w-full py-3 bg-pink-500 text-white font-bold rounded-sm hover:bg-pink-600 transition-colors tracking-widest"
                        >
                            PLACE ORDER
                        </button>
                    </div>

                    <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                            <ShieldCheck className="w-4 h-4" /> 100% SECURE PAYMENTS
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                            <Truck className="w-4 h-4" /> EASY RETURNS & EXCHANGES
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
