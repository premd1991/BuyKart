import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaUser, FaHeart, FaShoppingBag, FaSearch } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../store/slices/userSlice";
import MenDropdown from "./MenDropdown";
import WomenDropdown from "./WomenDropdown";
import KidsDropdown from "./KidsDropdown";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [showWomen, setShowWomen] = useState(false);
  const [showKids, setShowKids] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.user);
  const { cartItems } = useSelector((state) => state.cart);

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${searchTerm}`);
    }
  };

  return (
    <header className="px-5 h-[80px] bg-white sticky top-0 z-40 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
        {/* LOGO */}
        <NavLink to="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter uppercase text-pink-500">
            Buy<span className="text-gray-900">Kart</span>
          </span>
        </NavLink>

        {/* MENU */}
        <ul className="hidden md:flex items-center gap-10 font-bold text-sm tracking-widest uppercase">
          <li
            className="relative h-[80px] flex items-center border-b-4 border-transparent hover:border-orange-500"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <NavLink to="/men" className="hover:text-black">
              Men
            </NavLink>
            {open && <MenDropdown />}
          </li>
          <li
            className="relative h-[80px] flex items-center border-b-4 border-transparent hover:border-pink-500"
            onMouseEnter={() => setShowWomen(true)}
            onMouseLeave={() => setShowWomen(false)}
          >
            <NavLink to="/women" className="hover:text-black">
              Women
            </NavLink>
            {showWomen && <WomenDropdown />}
          </li>
          <li
            className="relative h-[80px] flex items-center border-b-4 border-transparent hover:border-yellow-500"
            onMouseEnter={() => setShowKids(true)}
            onMouseLeave={() => setShowKids(false)}
          >
            <NavLink to="/kids" className="hover:text-black">
              Kids
            </NavLink>
            {showKids && <KidsDropdown />}
          </li>
        </ul>

        {/* SEARCH */}
        <form onSubmit={handleSearch} className="relative hidden lg:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400 text-sm" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for products, brands and more"
            className="w-[400px] bg-gray-100 h-10 pl-10 pr-4 rounded text-sm focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-200 transition-all"
          />
        </form>

        {/* RIGHT MENU */}
        <ul className="flex items-center gap-6 text-black">
          {/* PROFILE */}
          <li className="relative group flex flex-col items-center cursor-pointer">
            <FaUser className="text-xl text-gray-700" />
            <span className="text-[10px] font-bold mt-1 uppercase">Profile</span>

            <div className="absolute right-[-50px] top-[100%] pt-2 hidden group-hover:block w-64">
              <div className="bg-white shadow-xl border border-gray-100 p-4 rounded-sm">
                {userInfo ? (
                  <>
                    <div className="mb-4">
                      <p className="font-bold text-sm">Welcome {userInfo.name}</p>
                      <p className="text-xs text-gray-500">{userInfo.email}</p>
                    </div>
                    <hr className="my-2" />
                    <ul className="text-sm space-y-2">
                      <li className="hover:font-bold"><NavLink to="/orders">Orders</NavLink></li>
                      <li className="hover:font-bold"><NavLink to="/wishlist">Wishlist</NavLink></li>
                      <li className="hover:font-bold cursor-pointer" onClick={handleLogout}>Logout</li>
                    </ul>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-sm mb-2">Welcome</p>
                    <p className="text-xs text-gray-500 mb-4">To access account and manage orders</p>
                    <NavLink to="/login" className="inline-block px-4 py-2 border border-gray-200 text-pink-500 font-bold text-sm hover:border-pink-500 w-full text-center">LOGIN / SIGNUP</NavLink>
                  </>
                )}
              </div>
            </div>
          </li>

          {/* WISHLIST */}
          <li className="flex flex-col items-center cursor-pointer">
            <FaHeart className="text-xl text-gray-700" />
            <span className="text-[10px] font-bold mt-1 uppercase">Wishlist</span>
          </li>

          {/* BAG */}
          <NavLink to="/cart" className="flex flex-col items-center cursor-pointer relative">
            <FaShoppingBag className="text-xl text-gray-700" />
            <span className="text-[10px] font-bold mt-1 uppercase">Bag</span>
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-pink-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </NavLink>
        </ul>
      </div>
    </header>
  );
};

export default Header;
