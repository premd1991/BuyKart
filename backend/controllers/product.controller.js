import Product from "../models/product.model.js";
import sliderData from "../data/sliderData.js";

export async function handleCreateNewProduct(req, res) {
    try {
        const product = await Product.create({
            ...req.body,
            createdby: req.user?._id // Assuming auth middleware adds user to req
        });
        res.status(201).json({ message: "Product created successfully", product });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function handleGetAllProducts(req, res) {
    try {
        const { category, brand, color, sort, keyword } = req.query;
        let query = {};
        
        if (category) query.category = category;
        if (brand) query.brand = brand;
        if (color) query.color = color;

        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { brand: { $regex: keyword, $options: "i" } },
                { category: { $regex: keyword, $options: "i" } },
            ];
        }

        let products = await Product.find(query);
        
        if (sort === "price-low") products = products.sort((a, b) => a.price - b.price);
        if (sort === "price-high") products = products.sort((a, b) => b.price - a.price);

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


export async function handleGetProductById(req, res) {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function handleUpdateProduct(req, res) {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ message: "Product updated", product });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function handleDeleteProduct(req, res) {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export function handleSliderProducts(req, res) {
    res.status(200).json(sliderData);
}

// Keeping these for backward compatibility if routes use them
export async function handleGetMenProduct(req, res) {
    try {
        const products = await Product.find({ category: "men" });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function handleGetWomenProduct(req, res) {
    try {
        const products = await Product.find({ category: "women" });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export async function handleGetKidsProduct(req, res) {
    try {
        const products = await Product.find({ category: "kids" });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
