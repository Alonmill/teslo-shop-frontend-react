import { data } from "react-router";
import { tesloApi } from "../../api/tesloApi";
import type { Product } from "../../types/product.interface";

export const createUpdateProductAction = async(productLike: Partial<Product> & {files?: File[]}): Promise<Product> => {
    const {id, user, images=[], files=[], ...rest} = productLike;
    const isCreating = id === "new";

    rest.stock = Number(rest.stock || 0);
    rest.price = Number(rest.price || 0);

    //Preparar las images
    if (files.length > 0) {
       const newImagesName = await uploadFiles(files);
       images.push(...newImagesName);
    }

    const imagesToSave = images.map(img => {
        //este if toma el ultimo elemento que es el nombre de la img
        if (img.includes("http")) return img.split("/").pop() || "";
        return img
    })

    const {data} = await tesloApi<Product>({
        url: isCreating ? "/products" : `/products/${id}`,
        method: isCreating ? "POST" : "PATCH",
        data: {
            ...rest,
            images: imagesToSave
        }
    })

    return {
        ...data,
        images: data.images.map(i => {
            if (i.includes("http")) return i;
            return `${import.meta.env.VITE_API_URL}/files/product/${i}`
        })
    }
}

//de la respuesta del postman lo hice con el Paste JSON as Code
export interface FileUploadResponse {
    secureUrl: string;
    fileName:  string;
}

const uploadFiles = async(files: File[]) => {

    const uploadPromises = files.map(async file => {
        const formData = new FormData();
        formData.append("file", file);

        const {data} = await tesloApi.post<FileUploadResponse>("/files/product", formData)
        console.log(data);
        return data.fileName;
    })

    const uploadFileNames = await Promise.all(uploadPromises);
    return uploadFileNames
}