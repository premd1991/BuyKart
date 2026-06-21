import React from 'react';
import { NavLink } from 'react-router-dom';
import { Star } from 'lucide-react';

const ProductCard = ({ product }) => {
    const { _id, title, brand, price, discount, images, rating } = product;
    const finalPrice = price - (price * discount) / 100;

    return (
        <div className="group relative bg-white overflow-hidden transition-all duration-300 hover:shadow-xl border border-transparent hover:border-gray-100">
            <NavLink to={`/product/${_id}`}>
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                    <img
                        src={images}
                        alt={title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    />
                    {discount > 0 && (
                        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-orange-600">
                            {discount}% OFF
                        </div>
                    )}
                    <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold">
                        {rating} <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </div>
                </div>

                <div className="p-4">
                    <h3 className="text-sm font-bold text-gray-900 mb-1 tracking-tight">
                        {brand}
                    </h3>
                    <p className="text-xs text-gray-500 truncate mb-2">
                        {title}
                    </p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold text-gray-900">
                            Rs. {Math.round(finalPrice)}
                        </span>
                        {discount > 0 && (
                            <>
                                <span className="text-xs text-gray-400 line-through">
                                    Rs. {price}
                                </span>
                                <span className="text-xs font-medium text-orange-500">
                                    ({discount}% OFF)
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </NavLink>
        </div>
    );
};

export default ProductCard;