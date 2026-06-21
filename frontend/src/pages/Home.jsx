import React from "react";
import { useNavigate } from "react-router-dom";
import ProductSlider from "../components/ProductSlider";
import { ArrowRight } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white pb-20">
      {/* Hero Section */}
      <div className="relative group cursor-pointer" onClick={() => navigate("/men")}>
        <div className="overflow-hidden">
          <img
            src="/banners/hero.png"
            alt="Hero Fashion Sale"
            className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-black/20 flex flex-col justify-center px-10 md:px-20 text-white">
          <h2 className="text-lg md:text-2xl font-bold tracking-tighter uppercase mb-2">Exclusive Collection 2024</h2>
          <h1 className="text-4xl md:text-7xl font-black uppercase leading-none mb-6">
            The Style <br /> Evolution
          </h1>
          <button className="bg-white text-black px-8 py-3 font-bold text-sm tracking-widest hover:bg-pink-500 hover:text-white transition-colors flex items-center gap-2 w-fit">
            SHOP NOW <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Featured Collections */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Men's Card */}
          <div 
            className="relative h-[400px] group cursor-pointer overflow-hidden rounded-sm"
            onClick={() => navigate("/men")}
          >
            <img
              src="/banners/men.png"
              alt="Men's Collection"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
              <h3 className="text-2xl font-bold uppercase tracking-wider">Men's Collection</h3>
              <p className="text-sm opacity-90 mb-4 tracking-wide">Elevate your everyday style</p>
              <span className="text-xs font-bold border-b-2 border-white pb-1 w-fit group-hover:text-pink-400 group-hover:border-pink-400 transition-colors">EXPLORE MORE</span>
            </div>
          </div>

          {/* Women's Card */}
          <div 
            className="relative h-[400px] group cursor-pointer overflow-hidden rounded-sm"
            onClick={() => navigate("/women")}
          >
            <img
              src="/banners/women.png"
              alt="Women's Collection"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
              <h3 className="text-2xl font-bold uppercase tracking-wider">Women's Collection</h3>
              <p className="text-sm opacity-90 mb-4 tracking-wide">Timeless elegance redefined</p>
              <span className="text-xs font-bold border-b-2 border-white pb-1 w-fit group-hover:text-pink-400 group-hover:border-pink-400 transition-colors">EXPLORE MORE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-pink-500 font-bold text-sm tracking-widest uppercase mb-2">Top Picks</p>
              <h2 className="text-3xl font-black uppercase tracking-tighter">Medal Worthy Brands</h2>
            </div>
            <button className="text-sm font-bold border-b-2 border-black pb-1 hover:text-pink-500 hover:border-pink-500 transition-colors">
              VIEW ALL
            </button>
          </div>
          <ProductSlider />
        </div>
      </div>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-2 md:grid-cols-4 gap-10">
        {[
          { label: "Original Products", sub: "100% Genuine Guaranteed" },
          { label: "Free Shipping", sub: "On orders above ₹999" },
          { label: "14 Days Return", sub: "Hassle-free exchanges" },
          { label: "Secure Payment", sub: "PCI-DSS Compliant" }
        ].map((badge, idx) => (
          <div key={idx} className="text-center">
            <h4 className="text-sm font-bold uppercase tracking-wider mb-1">{badge.label}</h4>
            <p className="text-xs text-gray-500">{badge.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

