import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';

import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Services from './pages/Services';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import Checkout from './pages/Checkout';

import Login from './admin/pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

import AdminLayout from './admin/layouts/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import ProductList from './admin/pages/ProductList';
import AddProduct from './admin/pages/AddProduct';
import EditProduct from './admin/pages/EditProduct';
import BestSellerList from './admin/pages/BestSellerList';
import CategoryList from './admin/pages/CategoryList';
import QuoteList from './admin/pages/QuoteList';
import ServiceList from './admin/pages/ServiceList';
import AddService from './admin/pages/AddService';

import HeroSliderList from './admin/pages/HeroSliderList';
import Settings from './admin/pages/Settings';
import AboutSettings from './admin/pages/AboutSettings';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="product/:id" element={<ProductDetails />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="checkout" element={<Checkout />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<Login />} />

        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="products/edit/:id" element={<EditProduct />} />
            <Route path="bestsellers" element={<BestSellerList />} />
            <Route path="categories" element={<CategoryList />} />
            <Route path="quotes" element={<QuoteList />} />
            <Route path="services" element={<ServiceList />} />
            <Route path="services/add" element={<AddService />} />
            <Route path="hero-slider" element={<HeroSliderList />} />
            <Route path="about" element={<AboutSettings />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
