
import { Navigate, useNavigate, useParams } from 'react-router';
import { useProduct } from '../../hooks/useProduct';
import { CustomFullScreenLoading } from '../../../components/custom/CustomFullScreenLoading';
import type { Product } from '../../../types/product.interface';
import { toast } from 'sonner';
import { ProductForm } from './ui/ProductForm';


export const AdminProductPage = () => {

  const { producto: id } = useParams();
  const navigate = useNavigate();

  const {data: productoParam, isLoading, isError, mutation} = useProduct(id || "");

  const title = id === 'new' ? 'Nuevo producto' : 'Editar producto';
  const subtitle =
    id === 'new'
      ? 'Aquí puedes crear un nuevo producto.'
      : 'Aquí puedes editar el producto.';

  const handleSubmit = async(data: Partial<Product> & {files?: File[]}) => {
    console.log(data)
    await mutation.mutateAsync(data, {
      onSuccess: (data) => {
        toast.success("Producto actualizado correctamente", {
          position: "top-right"
        });
        navigate(`/admin/products/${data.id}`)
      },
      onError: (error) => {
        console.error(error);
        toast.error("Error al actualizar el producto");
      }
    })
  }


  if (isError) return <Navigate to={"/admin/products"}/>

  if(isLoading) return <CustomFullScreenLoading/>

  if (!productoParam) {
    return <Navigate to={"/admin/products"}/>
  }

  return <ProductForm isPosting= {mutation.isPending} onSubmit={handleSubmit} title={title} subtitle={subtitle} product={productoParam}/>
};