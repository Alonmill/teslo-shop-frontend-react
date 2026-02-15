import { createBrowserRouter, Navigate } from "react-router";
import { ShopLayout } from "../shop/layout/ShopLayout";
import { HomePage } from "../shop/pages/home/HomePage";
import { GenderPage } from "../shop/pages/gender/GenderPage";
import { ProductPage } from "../shop/pages/product/ProductPage";
import { LoginPage } from "../auth/pages/login/LoginPage";
import { RegisterPage } from "../auth/pages/register/RegisterPage";
import { DashboardPage } from "../admin/pages/dashboard/DashboardPage";
import { AdminProductPage } from "../admin/pages/product/AdminProductPage";
import { AdminProductsPage } from "../admin/pages/products/AdminProductsPage";
import { lazy, Suspense } from "react";
import { AdminRoute, NotAuthenticatedRoute } from "../components/routes/ProtectedRoutes";

const AuthLayout = lazy(() => import("../auth/layout/AuthLayout"));
const AdminLayout = lazy(() => import("../admin/layout/AdminLayout"));

export const appRouter = createBrowserRouter([
    {path: "/", element: <ShopLayout/>, children: [
        {
            index: true,
            element: <HomePage/>
        },
        {
            path: "gender/:gender",
            element: <GenderPage/>
        },
        {
            path: "product/:idSlug",
            element: <ProductPage/>
        }
    ]},

    {path: "/auth", element:
                <NotAuthenticatedRoute>
                    (<Suspense fallback={<p>Cargando...</p>}>
                        <AuthLayout/>
                    </Suspense>)
                </NotAuthenticatedRoute>, 
            children: [
            {
                index: true,
                element: <Navigate to="/auth/login"/>
            },
            {
                path: "login",
                element: <LoginPage/>
            },
            {
                path: "register",
                element: <RegisterPage/>
            }
        ]},


    {path: "/admin", element:
        <AdminRoute>
            (<Suspense>
                <AdminLayout/>
            </Suspense>)
        </AdminRoute>,
        children: [
        {
            index: true, 
            element: <DashboardPage/> 
        },
        {
            path: "products/:producto",
            element: <AdminProductPage/>
        },
        {
            path: "products",
            element: <AdminProductsPage/>
        }
    ]}
])