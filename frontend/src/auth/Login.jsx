import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginRequest, loginSuccess, loginFail } from "../store/slices/userSlice";
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo, loading } = useSelector((state) => state.user);

  useEffect(() => {
    if (userInfo) {
      navigate("/");
    }
  }, [userInfo, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginRequest());
    try {
      const { data } = await axios.post(
        "http://localhost:3000/api/v1/user/login",
        { email, password },
        { withCredentials: true }
      );
      dispatch(loginSuccess(data.user));
      toast.success("Login Successful!");
      navigate("/");
    } catch (err) {
      const message = err.response?.data?.message || err.message;
      dispatch(loginFail(message));
      toast.error(message);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)]">
      <div 
        className="w-1/2 hidden md:block bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200')" }}
      >
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-10 rounded-lg shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Login</h1>
          <p className="text-gray-500 mb-8">Welcome back! Please enter your details.</p>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                required
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full px-4 py-3 rounded border border-gray-200 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all"
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                required
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="w-full px-4 py-3 rounded border border-gray-200 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded shadow-lg transition-all disabled:opacity-50 uppercase tracking-widest text-sm"
            >
              {loading ? "Signing In..." : "Login"}
            </button>
          </div>

          <p className="text-center mt-8 text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/register" className="text-pink-500 font-bold hover:underline">Create Account</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
