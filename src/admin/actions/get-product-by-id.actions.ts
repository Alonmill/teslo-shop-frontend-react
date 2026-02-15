import { tesloApi } from "../../api/tesloApi";
import type { Product } from "../../types/product.interface";

export const getProductByAction = async(id: string): Promise<Product> => {
    if (!id) throw new Error("Id es requerido");
    if (id === "new") {
        return {
            id: "new",
            title: "",
            price: 0,
            description: "",
            slug: "",
            stock: 0,
            sizes: [],
            gender: "men",
            tags: [],
            images: []
        } as unknown as Product
    }

    const {data} = await tesloApi.get<Product>(`/products/${id}`);

    const images =data.images.map(i => {
        if (i.includes("http")) return i;
        return `${import.meta.env.VITE_API_URL}/files/product/${i}`
    })

    return {
        ...data,
        images
    }
}
