import axios from "axios";
import { productData } from "../data/products";

const API_URL = import.meta.env.VITE_API_URL;

export async function getProducts() {
    try {
        const response = await axios.get(`${API_URL}/api/products`);

        if (!response.data.success) {
            throw new Error("Failed to fetch products.");
        }

        return response.data.products;
    } catch (error) {
        if (Array.isArray(productData) && productData.length > 0) {
            return productData;
        }

        throw error;
    }
}

export async function getProductById(id) {
    try {
        const response = await axios.get(
            `${API_URL}/api/products/${id}`
        );

        return response.data.product;
    } catch (error) {
        const products = await getProducts();

        return products.find(
            (product) =>
                product._id === id ||
                product.id === Number(id)
        ) || null;
    }
}
