import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import Product from "../models/product.model.js";

dotenv.config({ path: path.resolve("./.env") });

const products = [
    // MEN
    {
        title: "Men's Premium Cotton Shirt",
        category: "men",
        brand: "Roadster",
        price: 1299,
        discount: 20,
        sizes: "S,M,L,XL",
        color: "Blue",
        rating: 4.5,
        stock: 50,
        images: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&q=80&w=800",
        description: "A premium cotton shirt for a smart casual look.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Men's Slim Fit Jeans",
        category: "men",
        brand: "Levi's",
        price: 2999,
        discount: 10,
        sizes: "30,32,34,36",
        color: "Dark Blue",
        rating: 4.7,
        stock: 30,
        images: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800",
        description: "Classic slim fit jeans with high durability.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Men's Oversized T-Shirt",
        category: "men",
        brand: "HRX",
        price: 999,
        discount: 15,
        sizes: "M,L,XL",
        color: "Black",
        rating: 4.3,
        stock: 100,
        images: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
        description: "Streetwear style oversized t-shirt.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Men's Running Shoes",
        category: "men",
        brand: "Nike",
        price: 4999,
        discount: 20,
        sizes: "7,8,9,10",
        color: "White/Blue",
        rating: 4.8,
        stock: 25,
        images: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
        description: "High-performance running shoes.",
        createdby: "662660000000000000000001"
    },
    // WOMEN
    {
        title: "Women's Floral Summer Dress",
        category: "women",
        brand: "Biba",
        price: 1899,
        discount: 25,
        sizes: "XS,S,M,L",
        color: "Yellow",
        rating: 4.6,
        stock: 40,
        images: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800",
        description: "Beautiful floral dress perfect for summer outings.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Women's Designer Kurta",
        category: "women",
        brand: "Anouk",
        price: 1599,
        discount: 15,
        sizes: "S,M,L,XL",
        color: "Red",
        rating: 4.4,
        stock: 60,
        images: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800",
        description: "Elegant designer kurta for traditional occasions.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Women's Skinny Fit Jeggings",
        category: "women",
        brand: "Only",
        price: 1299,
        discount: 20,
        sizes: "28,30,32",
        color: "Black",
        rating: 4.3,
        stock: 80,
        images: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800",
        description: "Stretchable skinny fit jeggings for maximum comfort.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Women's High Heel Sandals",
        category: "women",
        brand: "Catwalk",
        price: 2499,
        discount: 30,
        sizes: "5,6,7,8",
        color: "Gold",
        rating: 4.5,
        stock: 15,
        images: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
        description: "Elegant gold heels for parties.",
        createdby: "662660000000000000000001"
    },
    // KIDS
    {
        title: "Kids' Graphic Printed T-Shirt",
        category: "kids",
        brand: "Max",
        price: 499,
        discount: 10,
        sizes: "2-3Y,3-4Y,4-5Y",
        color: "White",
        rating: 4.8,
        stock: 120,
        images: "https://images.unsplash.com/photo-1519457431-7571f8323c62?auto=format&fit=crop&q=80&w=800",
        description: "Fun graphic printed t-shirt for kids.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Kids' Denim Dungarees",
        category: "kids",
        brand: "Gini & Jony",
        price: 1499,
        discount: 15,
        sizes: "5-6Y,7-8Y",
        color: "Blue",
        rating: 4.5,
        stock: 35,
        images: "https://images.unsplash.com/photo-1519235108751-14d2730ca66c?auto=format&fit=crop&q=80&w=800",
        description: "Stylish denim dungarees for a cool kid look.",
        createdby: "662660000000000000000001"
    },
    {
        title: "Kids' Birthday Party Dress",
        category: "kids",
        brand: "U.S. Polo",
        price: 1999,
        discount: 10,
        sizes: "4-5Y,6-7Y",
        color: "Pink",
        rating: 4.9,
        stock: 20,
        images: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=800",
        description: "Beautiful party dress for little girls.",
        createdby: "662660000000000000000001"
    }
];

const seedDB = async () => {
    try {
        const uri = `${process.env.MONGODB_URI}/${process.env.MONGODB_NAME}`;
        await mongoose.connect(uri);
        console.log("Connected to MongoDB...");
        
        await Product.deleteMany({});
        console.log("Cleared existing products.");
        
        await Product.insertMany(products);
        console.log("Database seeded with sample products!");
        
        process.exit();
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDB();
