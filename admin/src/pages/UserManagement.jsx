import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, User, Shield, Calendar } from 'lucide-react';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [reloadTrigger, setReloadTrigger] = useState(0);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await axios.get('http://localhost:3000/api/v1/user');
                setUsers(data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching users", err);
                setError(err.response?.data?.message || err.message || 'Error fetching users');
                setLoading(false);
            }
        };
        fetchUsers();
    }, [reloadTrigger]);

    const deleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                setLoading(true);
                await axios.delete(`http://localhost:3000/api/v1/user/${id}`);
                setReloadTrigger(prev => prev + 1);
            } catch (err) {
                setLoading(false);
                alert(err.response?.data?.message || 'Error deleting user');
            }
        }
    };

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
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
                <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium text-sm">
                    Total Users: {users.length}
                </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">User Info</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Email</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Role</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Joined Date</th>
                            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {users.map((user) => (
                            <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                            <User className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-sm text-gray-850">
                                                {user.firstName} {user.lastName}
                                            </div>
                                            <div className="text-xs text-gray-500 font-mono">
                                                #{user._id.slice(-6)}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                                        user.role === 'admin' 
                                            ? 'bg-purple-100 text-purple-700' 
                                            : 'bg-gray-100 text-gray-700'
                                    }`}>
                                        {user.role === 'admin' && <Shield className="w-3 h-3" />}
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500 flex items-center gap-1.5 pt-6">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    {new Date(user.createdAt).toLocaleDateString(undefined, {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button 
                                        onClick={() => deleteUser(user._id)} 
                                        disabled={user.role === 'admin'}
                                        className={`p-2 rounded transition-colors ${
                                            user.role === 'admin' 
                                                ? 'text-gray-300 cursor-not-allowed' 
                                                : 'text-red-600 hover:bg-red-50'
                                        }`}
                                        title={user.role === 'admin' ? "Cannot delete Admin user" : "Delete user"}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
