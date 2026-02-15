import { useParams } from "react-router"
import { CustomPagination } from "../../../components/custom/CustomPagination"
import { CustomJumbotron } from "../../components/CustomJumbotron"
import { ProductsGrid } from "../../components/ProductsGrid"
import { useProducts } from "../../hooks/useProducts"

export const GenderPage = () => {
  const {gender} = useParams();
  const genderLabel = gender === "men" ? "Hombres" : 
                      gender === "women" ? "Mujeres" :
                       "Niños"
    const {data} = useProducts();
  return (
      <div>
          <CustomJumbotron title={`Productos para ${genderLabel}`}/>
          
          <ProductsGrid products={data?.products || []}/>
          <CustomPagination totalPages={data?.pages || 1}/>
      </div>
    )
}
