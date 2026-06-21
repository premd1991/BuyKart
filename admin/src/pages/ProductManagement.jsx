import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '', brand: '', category: 'men', price: '', discount: '', sizes: '', color: '', images: '', description: ''
    });
    const [reloadTrigger, setReloadTrigger] = useState(0);

    useEffect(() => {
        const fetchProducts = async () => {
            const { data } = await axios.get('http://localhost:3000/api/v1/product');
            setProducts(data);
        };
        fetchProducts();
    }, [reloadTrigger]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/v1/product', formData);
            setShowModal(false);
            setReloadTrigger(prev => prev + 1);
            setFormData({ title: '', brand: '', category: 'men', price: '', discount: '', sizes: '', color: '', images: '', description: '' });
        } catch (error) {
            console.error('Error adding product', error);
            alert('Error adding product');
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm('Delete this product?')) {
            await axios.delete(`http://localhost:3000/api/v1/product/${id}`);
            setReloadTrigger(prev => prev + 1);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Product Management</h1>
                <button 
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
                >
                    <Plus className="w-5 h-5" /> Add Product
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Product</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Category</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Price</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Stock</th>
                            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {products.map((p) => (
                            <tr key={p._id}>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <img src={p.images} className="w-10 h-10 object-cover rounded" />
                                    <div>
                                        <div className="font-medium text-sm">{p.title}</div>
                                        <div className="text-xs text-gray-500">{p.brand}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm capitalize">{p.category}</td>
                                <td className="px-6 py-4 text-sm font-bold">Rs. {p.price}</td>
                                <td className="px-6 py-4 text-sm">50</td> {/* Placeholder stock */}
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Edit2 className="w-4 h-4" /></button>
                                        <button onClick={() => deleteProduct(p._id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg w-full max-w-2xl p-6 shadow-2xl">
                        <h2 className="text-xl font-bold mb-6">Add New Product</h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                            <input placeholder="Title" className="p-2 border rounded" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                            <input placeholder="Brand" className="p-2 border rounded" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} />
                            <select className="p-2 border rounded" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                                <option value="men">Men</option>
                                <option value="women">Women</option>
                                <option value="kids">Kids</option>
                            </select>
                            <input placeholder="Price" type="number" className="p-2 border rounded" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                            <input placeholder="Discount %" type="number" className="p-2 border rounded" value={formData.discount} onChange={(e) => setFormData({...formData, discount: e.target.value})} />
                            <input placeholder="Sizes (e.g. S,M,L)" className="p-2 border rounded" value={formData.sizes} onChange={(e) => setFormData({...formData, sizes: e.target.value})} />
                            <input placeholder="Color" className="p-2 border rounded" value={formData.color} onChange={(e) => setFormData({...formData, color: e.target.value})} />
                            <input placeholder="Image URL" className="p-2 border rounded" value={formData.images} onChange={(e) => setFormData({...formData, images: e.target.value})} />
                            <textarea placeholder="Description" className="p-2 border rounded col-span-2" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
                            
                            <div className="col-span-2 flex justify-end gap-3 mt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductManagement;
