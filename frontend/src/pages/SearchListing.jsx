import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { productListRequest, productListSuccess, productListFail } from '../store/slices/productSlice';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { Search, ChevronDown, Filter } from 'lucide-react';

const SearchListing = () => {
    const { keyword } = useParams();
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.products);
    const [selectedBrand, setSelectedBrand] = useState('');
    const [sortBy, setSortBy] = useState('relevance');
    const [allBrands, setAllBrands] = useState([]);

    useEffect(() => {
        const fetchAllBrands = async () => {
            try {
                const { data } = await axios.get(`http://localhost:3000/api/v1/product?keyword=${keyword}`);
                const uniqueBrands = [...new Set(data.map(p => p.brand))];
                setAllBrands(uniqueBrands);
            } catch (err) {
                console.error("Error fetching brands", err);
            }
        };
        if (keyword) {
            fetchAllBrands();
        }
    }, [keyword]);

    useEffect(() => {
        const fetchSearchResults = async () => {
            dispatch(productListRequest());
            try {
                const { data } = await axios.get(`http://localhost:3000/api/v1/product?keyword=${keyword}&brand=${selectedBrand}&sort=${sortBy}`);
                dispatch(productListSuccess(data));
            } catch (err) {
                dispatch(productListFail(err.message));
            }
        };
        fetchSearchResults();
    }, [dispatch, keyword, selectedBrand, sortBy]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between border-b border-gray-200 pb-6 mb-6">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <Search className="w-5 h-5 text-gray-400" />
                        SEARCH RESULTS FOR "{keyword.toUpperCase()}"
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Found {products.length} items
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-sm font-medium hover:bg-gray-50">
                            Sort by: <span className="font-bold capitalize">{sortBy.replace('-', ' ')}</span>
                            <ChevronDown className="w-4 h-4" />
                        </button>
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 shadow-xl hidden group-hover:block z-10">
                            {['relevance', 'price-low', 'price-high'].map((option) => (
                                <button
                                    key={option}
                                    onClick={() => setSortBy(option)}
                                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 capitalize"
                                >
                                    {option.replace('-', ' ')}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex gap-8">
                {/* Sidebar Filters */}
                <div className="hidden lg:block w-64 flex-shrink-0">
                    <div className="sticky top-24 space-y-8">
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                                <Filter className="w-4 h-4" /> Filters
                            </h3>
                            
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-xs font-bold uppercase text-gray-500 mb-3 tracking-tighter">Brand</h4>
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-sm cursor-pointer hover:text-pink-500">
                                            <input 
                                                type="radio" 
                                                name="brand" 
                                                checked={selectedBrand === ''} 
                                                onChange={() => setSelectedBrand('')}
                                                className="text-pink-500 focus:ring-pink-500"
                                            />
                                            All Brands
                                        </label>
                                        {allBrands.map(brand => (
                                            <label key={brand} className="flex items-center gap-2 text-sm cursor-pointer hover:text-pink-500">
                                                <input 
                                                    type="radio" 
                                                    name="brand" 
                                                    checked={selectedBrand === brand}
                                                    onChange={() => setSelectedBrand(brand)}
                                                    className="text-pink-500 focus:ring-pink-500"
                                                />
                                                {brand}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="flex-1">
                    {loading ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="animate-pulse bg-gray-100 aspect-[3/4] rounded"></div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="text-center py-20 text-red-500">{error}</div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-20">
                            <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                            <h3 className="text-lg font-bold text-gray-900">No results found</h3>
                            <p className="text-gray-500">Try searching for something else</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchListing;
