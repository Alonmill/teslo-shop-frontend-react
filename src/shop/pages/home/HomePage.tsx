import { CustomPagination } from "../../../components/custom/CustomPagination"
import { CustomJumbotron } from "../../components/CustomJumbotron"
import { ProductsGrid } from "../../components/ProductsGrid"
import { useProducts } from "../../hooks/useProducts"

export const HomePage = () => {
  const {data} = useProducts();
  return (
    <div>
        <CustomJumbotron title="Todos los productos"/>

        <ProductsGrid products={data?.products || []}/>
        <CustomPagination totalPages={data?.pages || 1}/>
    </div>
  )
}

