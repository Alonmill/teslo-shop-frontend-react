import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getProductByAction } from "../actions/get-product-by-id.actions"
import type { Product } from "../../types/product.interface"
import { createUpdateProductAction } from "../actions/create-update-product.actions"

export const useProduct = (id: string) => {
    const queryClient  = useQueryClient();

    const query = useQuery({
        queryKey: ["product", {id}],
        queryFn: () => getProductByAction(id),
        retry: false,
        staleTime: 1000 * 60 * 5
    })
    //mutacion (tranformacion de la {data} de ese producto)
    const mutation = useMutation({
        mutationFn: createUpdateProductAction,
        onSuccess: (product: Product) => {
            //refrescar cache
            queryClient.invalidateQueries({queryKey: ["products"]});
            queryClient.invalidateQueries({queryKey: ["product", {id: product.id}]})

            //actualizar la queryData
            queryClient.setQueryData(["products", {id: product.id}], product)
        }
    })
    
    return {
        ...query,
        mutation
    }
}