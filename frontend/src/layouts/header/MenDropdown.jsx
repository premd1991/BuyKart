import React from 'react';
import { Link } from 'react-router-dom';

const MenDropdown = () => {
  const sections = [
    {
      title: "Topwear",
      items: ["T-Shirts", "Casual Shirts", "Formal Shirts", "Sweatshirts", "Sweaters", "Jackets", "Blazers & Coats", "Suits"]
    },
    {
      title: "Bottomwear",
      items: ["Jeans", "Casual Trousers", "Formal Trousers", "Shorts", "Track Pants & Joggers"]
    },
    {
      title: "Footwear",
      items: ["Casual Shoes", "Sports Shoes", "Formal Shoes", "Sneakers", "Sandals & Floaters"]
    },
    {
      title: "Indian & Festive Wear",
      items: ["Kurtas & Kurta Sets", "Sherwanis", "Nehru Jackets", "Dhotis"]
    },
    {
      title: "Gadgets",
      items: ["Smart Wearables", "Headphones", "Speakers"]
    }
  ];

  return (
    <div className="absolute top-[80px] left-[-200px] w-[900px] bg-white shadow-2xl border-t border-gray-100 p-8 z-50 grid grid-cols-5 gap-8 animate-in fade-in slide-in-from-top-2 duration-300">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="text-pink-500 font-bold text-[13px] mb-4 uppercase tracking-tighter">{section.title}</h3>
          <ul className="space-y-2">
            {section.items.map((item) => (
              <li key={item}>
                <Link 
                  to={`/men?category=men&sub=${item.toLowerCase().replace(/ /g, '-')}`} 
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

export default MenDropdown;
