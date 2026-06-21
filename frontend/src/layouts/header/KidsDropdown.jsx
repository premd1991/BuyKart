import React from 'react';
import { Link } from 'react-router-dom';

const KidsDropdown = () => {
  const sections = [
    {
      title: "Boys Clothing",
      items: ["T-Shirts", "Shirts", "Shorts", "Jeans", "Trousers", "Clothing Sets", "Ethnic Wear", "Track Pants & Pyjamas", "Jacket, Sweater & Sweatshirts", "Party Wear"]
    },
    {
      title: "Girls Clothing",
      items: ["Dresses", "Tops", "Tshirts", "Clothing Sets", "Lehenga Choli", "Kurta Sets", "Party Wear", "Dungarees & Jumpsuits", "Skirts & Shorts", "Tights & Leggings"]
    },
    {
      title: "Footwear",
      items: ["Casual Shoes", "Flipflops", "Sports Shoes", "Flats", "Sandals", "Heels"]
    },
    {
      title: "Toys & Games",
      items: ["Learning & Development", "Activity Toys", "Soft Toys", "Action Figure / Play Set"]
    },
    {
      title: "Infants",
      items: ["Bodysuits", "Rompers & Sleepsuits", "Clothing Sets", "Tshirts & Tops", "Dresses", "Bottom Wear"]
    }
  ];

  return (
    <div className="absolute top-[80px] left-[-400px] w-[1000px] bg-white shadow-2xl border-t border-gray-100 p-8 z-50 grid grid-cols-5 gap-8 animate-in fade-in slide-in-from-top-2 duration-300">
      {sections.map((section) => (
        <div key={section.title}>
          <h3 className="text-pink-500 font-bold text-[13px] mb-4 uppercase tracking-tighter">{section.title}</h3>
          <ul className="space-y-2">
            {section.items.map((item) => (
              <li key={item}>
                <Link 
                  to={`/kids?category=kids&sub=${item.toLowerCase().replace(/ /g, '-')}`} 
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

export default KidsDropdown;
