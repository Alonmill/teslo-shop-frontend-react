import { tesloApi } from "../api/tesloApi"
import type { ProductsResponse } from "../types/get-products.actions"

interface Options {
    limit?: number | string;
    offset?:  number| string;
    gender?: string;
    minPrice?: number;
    maxPrice?: number;
    sizes?: string;
    q?: string;
}

const BASE_URL = import.meta.env.VITE_API_URL;
export const getProductsAction = async(options: Options): Promise<ProductsResponse> => {
    const {limit, offset, sizes, gender, minPrice, maxPrice, q} = options
    const {data} = await tesloApi.get<ProductsResponse>("/products", {
        params: {
            limit,
            offset,
            sizes,
            gender,
            minPrice,
            maxPrice,
            q
        }
    });

    const produtsWithImageURL = data.products.map(p => ({
            ...p,
            images: p.images.map(img => `${BASE_URL}/files/product/${img}`)
            }))
   
    
    return {
        ...data,
        products: produtsWithImageURL
    }
}