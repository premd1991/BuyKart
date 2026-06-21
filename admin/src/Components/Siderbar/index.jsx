import { Button } from "@mui/material"
import React from 'react'
import { Link, NavLink } from "react-router-dom"
import { RxDashboard } from "react-icons/rx";
import { FaUsers } from "react-icons/fa";
import { RiProductHuntLine } from "react-icons/ri";
import { IoBagCheckOutline } from "react-icons/io5";
import { IoMdLogOut } from "react-icons/io";

const Sidebar = () => {
    return (
        <div className='sidebar sticky top-20 left-0 bg-white w-full h-full py-4 px-4'>
            <ul className="space-y-2">
                <li>
                    <NavLink to="/" className={({isActive}) => `w-full capitalize justify-start flex gap-3 text-[14px] font-medium items-center py-3 px-4 rounded-lg transition-all ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <RxDashboard className="text-[19px]" /> <span>Dashboard</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/products" className={({isActive}) => `w-full capitalize justify-start flex gap-3 text-[14px] font-medium items-center py-3 px-4 rounded-lg transition-all ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <RiProductHuntLine className="text-[19px]" /> <span>Products</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/orders" className={({isActive}) => `w-full capitalize justify-start flex gap-3 text-[14px] font-medium items-center py-3 px-4 rounded-lg transition-all ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <IoBagCheckOutline className="text-[19px]" /> <span>Orders</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/users" className={({isActive}) => `w-full capitalize justify-start flex gap-3 text-[14px] font-medium items-center py-3 px-4 rounded-lg transition-all ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <FaUsers className="text-[19px]" /> <span>Users</span>
                    </NavLink>
                </li>
                <li className="pt-10">
                    <button className="w-full capitalize justify-start flex gap-3 text-[14px] font-medium items-center py-3 px-4 rounded-lg text-red-600 hover:bg-red-50 transition-all">
                        <IoMdLogOut className="text-[19px]" /> <span>Logout</span>
                    </button>
                </li>
            </ul>
        </div>
    )
}

export default Sidebar
