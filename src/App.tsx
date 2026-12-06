import { Suspense, lazy } from "react"
import { Routes, Route } from "react-router"
import { MotionConfig } from "framer-motion"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Services from "./pages/Services"
import Pricing from "./pages/Pricing"
import Devices from "./pages/Devices"
import Accessories from "./pages/Accessories"
import Booking from "./pages/Booking"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Faq from "./pages/Faq"

const Cart = lazy(() => import("./pages/Cart"))
const Checkout = lazy(() => import("./pages/Checkout"))
const OrderConfirmation = lazy(() => import("./pages/OrderConfirmation"))
const Blog = lazy(() => import("./pages/Blog"))
const BlogPost = lazy(() => import("./pages/BlogPost"))
const Login = lazy(() => import("./pages/Login"))
const Receipt = lazy(() => import("./pages/Receipt"))
const NotFound = lazy(() => import("./pages/NotFound"))

const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"))
const Dashboard = lazy(() => import("./pages/admin/Dashboard"))
const AdminAssistant = lazy(() => import("./pages/admin/Assistant"))
const AdminBookings = lazy(() => import("./pages/admin/Bookings"))
const AdminOrders = lazy(() => import("./pages/admin/Orders"))
const AdminCustomers = lazy(() => import("./pages/admin/Customers"))
const AdminInventory = lazy(() => import("./pages/admin/Inventory"))
const AdminProducts = lazy(() => import("./pages/admin/Products"))
const AdminPricing = lazy(() => import("./pages/admin/Pricing"))
const AdminReports = lazy(() => import("./pages/admin/Reports"))

function RouteFallback() {
  return (
    <div className="min-h-[60vh] grid place-items-center bg-ivory text-ink/40 text-sm">
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/devices" element={<Devices />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:token" element={<OrderConfirmation />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Route>
      <Route path="/login" element={<Login />} />
      {/* Customer receipts open from an emailed link; standalone so they print cleanly. */}
      <Route path="/receipt/:token" element={<Receipt />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="assistant" element={<AdminAssistant />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="inventory" element={<AdminInventory />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="pricing" element={<AdminPricing />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
    </MotionConfig>
  )
}
