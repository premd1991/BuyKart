import {Link} from "react-router-dom";

const CategoryCard = ({ title, image, link, offer}) => {

    return (
        <Link to= {link}>
            <div className="border rounded-lg overflow-hidden shadow hover:scale-105 transition cursor-pointer">
            <img
                src={image}
                alt={title}
                className="w-full h-64 object-cover"
            />
            <div  className="bg-[#6b3f3f] text-white p-3 text-center">
            <h3 className="font-bold">{title}</h3>
            <p className="text-sm">{offer}</p>
            <span className="text-xs underline">Shop Now</span>
            </div>
            </div>
        </Link>
    )
}

export default CategoryCard;