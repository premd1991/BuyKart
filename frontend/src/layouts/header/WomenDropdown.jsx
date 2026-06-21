import React from 'react';
import { Link } from 'react-router-dom';

const WomenDropdown = () => {
  const sections = [
    {
      title: "Indian & Fusion Wear",
      items: ["Kurtas & Suits", "Kurtis, Tunics & Tops", "Sarees", "Ethnic Wear", "Leggings, Salwars & Churidars", "Skirts & Palazzos", "Lehenga Cholis", "Dupattas & Shawls", "Jackets"]
    },
    {
      title: "Western Wear",
      items: ["Dresses", "Tops", "Tshirts", "Jeans", "Trousers & Capris", "Shorts & Skirts", "Co-ords", "Playsuits", "Jumpsuits", "Shrugs", "Sweaters & Sweatshirts", "Jackets & Coats", "Blazers"]
    },
    {
      title: "Footwear",
      items: ["Flats", "Casual Shoes", "Heels", "Boots", "Sports Shoes & Sneakers"]
    },
    {
      title: "Beauty & Personal Care",
      items: ["Makeup", "Skincare", "Premium Beauty", "Lipsticks", "Fragrances"]
    },
    {
      title: "Jewellery",
      items: ["Fashion Jewellery", "Fine Jewellery", "Earrings"]
    }
  ];

  return (
    <div className="absolute top-[80px] left-[-300px] w-[950px] bg-white shadow-2xl border-t border-gray-100 p-8 z-50 grid grid-cols-5 gap-8 animate-in fade-in slide-in-from-top-2 duration-300">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="text-pink-500 font-bold text-[13px] mb-4 uppercase tracking-tighter">{section.title}</h3>
          <ul className="space-y-2">
            {section.items.map((item) => (
              <li key={item}>
                <Link 
                  to={`/women?category=women&sub=${item.toLowerCase().replace(/ /g, '-')}`} 
                  className="text-gray-600 hover:text-black hover:font-bold text-[13px] transition-all"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default WomenDropdown;
