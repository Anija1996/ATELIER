
import { productData } from "../data/products";

export async function getProducts() {
    return productData;
}

export async function getProductById(id) {
    return productData.find(
        (product) => product.id === Number(id)
    ) || null;
}
