const { getAllProducts, createProduct, updateProduct, deleteProduct } = require("../models/productModel");

async function getProductsController(req, res) {
    try {
        const products = await getAllProducts();
        res.json(products);
    } catch (err) {
        console.error("Error fetching products:", err);
        res.status(500).json({ message: "Server error" });
    }
}

// ADD new product
async function addProductController(req, res) {
    try {
        const product = await createProduct(req.body);
        res.status(201).json(product);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

// UPDATE product
async function editProductController(req, res) {
    try {
        const updated = await updateProduct(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: "Product not found" });
        res.json(updated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

// DELETE product
async function deleteProductController(req, res) {
    try {
        const deleted = await deleteProduct(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product deleted", product: deleted });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

module.exports = {
    getProductsController,
    addProductController,
    editProductController,
    deleteProductController
};
