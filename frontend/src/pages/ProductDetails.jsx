import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { productDetailRequest, productDetailSuccess, productDetailFail } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import axios from 'axios';
import { Star, ShoppingBag, Heart, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import toast from 'react-hot-toast';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { product, loading, error } = useSelector((state) => state.products);
    const [selectedSize, setSelectedSize] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            dispatch(productDetailRequest());
            try {
                const { data } = await axios.get(`http://localhost:3000/api/v1/product/${id}`);
                dispatch(productDetailSuccess(data));
            } catch (err) {
                dispatch(productDetailFail(err.message));
            }
        };
        fetchProduct();
    }, [dispatch, id]);

    const addToCartHandler = () => {
        if (!selectedSize) {
            toast.error('Please select a size');
            return;
        }
        dispatch(addToCart({ ...product, quantity: 1, selectedSize }));
        toast.success('Added to Bag');
        navigate('/cart');
    };

    if (loading) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Loading...</div>;
    if (error) return <div className="max-w-7xl mx-auto px-4 py-20 text-center text-red-500">{error}</div>;
    if (!product) return null;

    const finalPrice = product.price - (product.price * product.discount) / 100;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col lg:flex-row gap-12">
                {/* Images */}
                <div className="flex-1 space-y-4">
                    <div className="aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg">
                        <img
                            src={product.images}
                            alt={product.title}
                            className="h-full w-full object-cover object-center"
                        />
                    </div>
                </div>

                {/* Details */}
                <div className="flex-1">
                    <div className="border-b border-gray-200 pb-6 mb-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.brand}</h1>
                        <p className="text-lg text-gray-500 mb-4">{product.title}</p>
                        
                        <div className="flex items-center gap-2 border border-gray-200 w-fit px-3 py-1 rounded-sm font-bold text-sm">
                            {product.rating} <Star className="w-4 h-4 fill-green-600 text-green-600" />
                            <span className="text-gray-300 mx-1">|</span>
                            <span className="text-gray-500 font-normal">2.4k Ratings</span>
                        </div>
                    </div>

                    <div className="mb-8">
                        <div className="flex items-baseline gap-3 mb-1">
                            <span className="text-2xl font-bold">Rs. {Math.round(finalPrice)}</span>
                            <span className="text-xl text-gray-400 line-through">MRP Rs. {product.price}</span>
                            <span className="text-xl font-bold text-orange-500">({product.discount}% OFF)</span>
                        </div>
                        <p className="text-green-600 font-bold text-sm">inclusive of all taxes</p>
                    </div>

                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold uppercase tracking-wider">Select Size</h3>
                            <button className="text-pink-500 font-bold text-sm">SIZE CHART {'>'}</button>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            {product.sizes.split(',').map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-12 flex items-center justify-center rounded-full border-2 text-sm font-bold transition-all
                                        ${selectedSize === size 
                                            ? 'border-pink-500 text-pink-500' 
                                            : 'border-gray-200 text-gray-700 hover:border-gray-900'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-4 mb-10">
                        <button
                            onClick={addToCartHandler}
                            className="flex-1 h-14 bg-pink-500 text-white font-bold rounded flex items-center justify-center gap-3 hover:bg-pink-600 transition-colors"
                        >
                            <ShoppingBag className="w-5 h-5" /> ADD TO BAG
                        </button>
                        <button className="flex-[0.6] h-14 border border-gray-300 font-bold rounded flex items-center justify-center gap-3 hover:border-gray-900 transition-all">
                            <Heart className="w-5 h-5" /> WISHLIST
                        </button>
                    </div>

                    <div className="space-y-4 border-t border-gray-200 pt-8">
                        <div className="flex gap-4">
                            <Truck className="w-6 h-6 text-gray-400" />
                            <div>
                                <p className="font-bold text-sm">100% Original Products</p>
                                <p className="text-xs text-gray-500">Free delivery on first order</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <RefreshCcw className="w-6 h-6 text-gray-400" />
                            <div>
                                <p className="font-bold text-sm">Easy 14 days returns and exchanges</p>
                                <p className="text-xs text-gray-500">Try & Buy might be available</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
