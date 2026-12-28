
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            unique: true,
            sparse: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        category: {
            type: String,
            required: true,
            trim: true
        },
        image: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        colors: {
            type: [String],
            default: []
        },
        displayColor: String,
        sizes: {
            type: [String],
            default: []
        },
        newProduct: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
