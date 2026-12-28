
import Product from "../models/Product.js";

// GET /api/products
export const getProducts = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.category) {
            filter.category = {
                $regex: req.query.category,
                $options: "i"
            };
        }

        if (req.query.maxPrice !== undefined) {
            const maxPrice = Number(req.query.maxPrice);

            if (!Number.isFinite(maxPrice) || maxPrice < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid maxPrice value"
                });
            }

            filter.price = { $lte: maxPrice };
        }

        const products = await Product.find(filter);

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/products/:id
export const getProductById = async (req, res, next) => {
    try {
        const productId = req.params.id;

        const conditions = [];

        if (/^\d+$/.test(productId)) {
            conditions.push({
                id: Number(productId)
            });
        }

        if (/^[0-9a-fA-F]{24}$/.test(productId)) {
            conditions.push({
                _id: productId
            });
        }

        if (conditions.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        const product = await Product.findOne({
            $or: conditions
        });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/products
export const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });
    } catch (error) {
        next(error);
    }
};

// PUT /api/products/:id
export const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/products/:id
export const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
