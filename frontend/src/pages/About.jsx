import React from 'react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-8 border-b pb-4 uppercase tracking-widest">About Us</h1>
            
            <div className="aspect-video mb-12 overflow-hidden rounded-xl shadow-2xl">
                <img 
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200" 
                    alt="Our Store" 
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="prose prose-pink lg:prose-xl text-gray-600 leading-relaxed space-y-6">
                <p>
                    Welcome to <span className="text-pink-500 font-bold">BuyKart</span>, your one-stop destination for fashion and lifestyle. 
                    We are dedicated to giving you the very best of clothing, with a focus on dependability, customer service, and uniqueness.
                </p>
                <p>
                    Founded in 2026, BuyKart has come a long way from its beginnings. When we first started out, our passion for 
                    "Fashion for All" drove us to do intense research so that BuyKart can offer you the world's most advanced 
                    fashion experience. We now serve customers all over the world and are thrilled that we're able to turn our passion into our own website.
                </p>
                <p>
                    We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, 
                    please don't hesitate to contact us.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
                    <div className="text-center p-6 bg-gray-50 rounded-lg">
                        <h3 className="text-2xl font-bold text-pink-500 mb-2">5M+</h3>
                        <p className="text-sm font-bold text-gray-500 uppercase">Happy Customers</p>
                    </div>
                    <div className="text-center p-6 bg-gray-50 rounded-lg">
                        <h3 className="text-2xl font-bold text-pink-500 mb-2">10k+</h3>
                        <p className="text-sm font-bold text-gray-500 uppercase">Premium Brands</p>
                    </div>
                    <div className="text-center p-6 bg-gray-50 rounded-lg">
                        <h3 className="text-2xl font-bold text-pink-500 mb-2">24/7</h3>
                        <p className="text-sm font-bold text-gray-500 uppercase">Expert Support</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
