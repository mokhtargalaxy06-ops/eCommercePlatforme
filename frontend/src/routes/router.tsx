import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { AdminDashboardPage } from '../features/admin/AdminDashboardPage'
import { AccountPage } from '../features/auth/AccountPage'
import { RegisterPage } from '../features/auth/RegisterPage'
import { SignInPage } from '../features/auth/SignInPage'
import { CartPage } from '../features/cart/CartPage'
import { CatalogPage } from '../features/catalog/CatalogPage'
import { ProductDetailPage } from '../features/catalog/ProductDetailPage'
import { CheckoutPage } from '../features/checkout/CheckoutPage'
import { PayPalReturnPage } from '../features/checkout/PayPalReturnPage'
import { OrdersPage } from '../features/orders/OrdersPage'
import { WishlistPage } from '../features/wishlist/WishlistPage'
import { ErrorPage } from './ErrorPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <CatalogPage /> },
      { path: '/products/:slug', element: <ProductDetailPage /> },
      { path: '/cart', element: <CartPage /> },
      { path: '/checkout', element: <CheckoutPage /> },
      { path: '/checkout/paypal-return', element: <PayPalReturnPage /> },
      { path: '/wishlist', element: <WishlistPage /> },
      { path: '/orders', element: <OrdersPage /> },
      { path: '/account', element: <AccountPage /> },
      { path: '/login', element: <SignInPage /> },
      { path: '/signin', element: <SignInPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/admin', element: <AdminDashboardPage /> },
      { path: '*', element: <ErrorPage /> },
    ],
  },
])
