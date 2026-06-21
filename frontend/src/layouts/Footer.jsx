import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* SHOP ONLINE */}
                    <div>
                        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-6">Online Shopping</h3>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li><Link to="/men" className="hover:text-gray-900">Men</Link></li>
                            <li><Link to="/women" className="hover:text-gray-900">Women</Link></li>
                            <li><Link to="/kids" className="hover:text-gray-900">Kids</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">Home & Living</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">Beauty</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">Gift Cards</Link></li>
                        </ul>
                    </div>

                    {/* CUSTOMER POLICIES */}
                    <div>
                        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-6">Customer Policies</h3>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li><Link to="/contact" className="hover:text-gray-900">Contact Us</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">FAQ</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">T&C</Link></li>
                            <li><Link to="/terms" className="hover:text-gray-900">Terms of Use</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">Track Orders</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">Shipping</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">Cancellation</Link></li>
                            <li><Link to="/" className="hover:text-gray-900">Returns</Link></li>
                            <li><Link to="/privacy" className="hover:text-gray-900">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* EXPERIENCE BUYKART APP */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-6">Experience BuyKart App</h3>
                        <div className="flex gap-4 mb-8">
                            <img src="/banners/google_play.png" alt="Play Store" className="h-30 cursor-pointer hover:opacity-80 transition-opacity" />
                            <img src="/banners/app_store.png" alt="App Store" className="h-30 cursor-pointer hover:opacity-80 transition-opacity" />
                        </div>

                        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest mb-4">Keep in Touch</h3>
                        <div className="flex gap-4">
                            <FaFacebook className="w-5 h-5 text-gray-500 cursor-pointer hover:text-blue-600" />
                            <FaTwitter className="w-5 h-5 text-gray-500 cursor-pointer hover:text-blue-400" />
                            <FaYoutube className="w-5 h-5 text-gray-500 cursor-pointer hover:text-red-600" />
                            <FaInstagram className="w-5 h-5 text-gray-500 cursor-pointer hover:text-pink-600" />
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">© 2023. All rights reserved.</p>
                    <div className="flex gap-8">
                        <div className="flex items-center gap-2">
                            <img src="/banners/original.png" alt="Original" className="h-12" />
                            <div className="text-[10px] leading-tight text-gray-500 font-bold uppercase">100% ORIGINAL <br/> guarantee</div>
                        </div>
                        <div className="flex items-center gap-2">
                            <img src="/banners/return.png" alt="Return" className="h-12" />
                            <div className="text-[10px] leading-tight text-gray-500 font-bold uppercase">Return within 30days <br/> of receiving</div>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
