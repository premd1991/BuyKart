import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.user);

  useEffect(() => {
    if (userInfo) {
      navigate("/");
    }
  }, [userInfo, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/user/register",
        formData
      );

      if (response.status === 201) {
        toast.success("Registration Successful! Please login.");
        navigate("/login");
      }
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)]">
      <div 
        className="w-1/2 hidden md:block bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200')" }}
      >
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-10 rounded-lg shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Sign Up</h1>
          <p className="text-gray-500 mb-8">Join us to experience the best fashion.</p>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  required
                  value={formData.firstName} 
                  onChange={handleChange} 
                  className="w-full px-4 py-3 rounded border border-gray-200 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  required
                  value={formData.lastName} 
                  onChange={handleChange} 
                  className="w-full px-4 py-3 rounded border border-gray-200 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email} 
                onChange={handleChange} 
                className="w-full px-4 py-3 rounded border border-gray-200 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                name="password"
                required
                value={formData.password} 
                onChange={handleChange} 
                className="w-full px-4 py-3 rounded border border-gray-200 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded shadow-lg transition-all disabled:opacity-50 uppercase tracking-widest text-sm"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </div>

          <p className="text-center mt-8 text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-pink-500 font-bold hover:underline">Login Here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
