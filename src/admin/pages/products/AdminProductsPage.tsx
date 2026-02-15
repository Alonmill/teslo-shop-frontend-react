import  { PlusIcon  } from "lucide-react"
import  { Table, TableCaption, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../../components/ui/table"
import { AdminTitle } from "../../components/AdminTitle"
import { Link } from "react-router"
import { CustomPagination } from "../../../components/custom/CustomPagination"
import { Button } from "../../../components/ui/button"
import { useProducts } from "../../../shop/hooks/useProducts"

export const AdminProductsPage = () => {
    const {data} = useProducts();
  return (
    <>
      <div className="flex justify-between items-center">
        <AdminTitle title={"Productos"} subtitle={"Aqui puedes ver los productos"}/>
        <Link to="/admin/products/new">
          <Button><PlusIcon/>Nuevo producto</Button>
        </Link>
      </div>


       <Table className="bg-white p-10 shadow-xs border border-gray-200 mb-10">
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Id</TableHead>
            <TableHead>Imagen</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead >Categoria</TableHead>
            <TableHead >Inventario</TableHead>
            <TableHead >Tallas</TableHead>
            <TableHead >Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.products.map((p, index) => (
            <TableRow key={p.id || index}>
              <TableCell className="font-medium">{index + 1}</TableCell>

              {/* IMÁGENES */}
              <TableCell>
                <div className="flex flex-col gap-2">
                  {p.images.map((i, idx) => (
                    <img
                      key={idx}
                      src={i}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                  ))}
                </div>
              </TableCell>

              <TableCell>{p.title}</TableCell>
              <TableCell>${p.price}</TableCell>
              <TableCell>{p.gender}</TableCell>
              <TableCell>{p.stock} stock</TableCell>

              {/* TALLAS */}
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {p.sizes.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs bg-gray-200 rounded"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </TableCell>

              <TableCell>
                <Link to={`/admin/products/${p.id}`}>Editar</Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>

        
      </Table>

      <CustomPagination totalPages={data?.pages || 0}/>
    </>
  )
}
