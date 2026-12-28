
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getProducts() {
    const response = await axios.get(`${API_URL}/api/products`);

    if (!response.data.success) {
        throw new Error("Failed to fetch products.");
    }

    return response.data.products;
}

export async function getProductById(id) {
    const response = await axios.get(
        `${API_URL}/api/products/${id}`
    );

    if (!response.data.success) {
        throw new Error("Failed to fetch product.");
    }

    return response.data.product;
}
