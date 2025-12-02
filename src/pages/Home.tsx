import { useState, useEffect } from 'react';
import axios from 'axios';
import HomeSlider from '../components/HomeSlider';
import BestsellerSlider from '../components/BestsellerSlider';
import TrendingSlider from '../components/TrendingSlider';
import Categories from '../components/Categories';
import ProductGrid from '../components/ProductGrid';
import ProductSlider from '../components/ProductSlider';
import WelcomeSection from '../components/WelcomeSection';

interface Product {
    id: string;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    rating: number;
    colors?: string[];
    badge?: string;
    category: string;
    isTrending?: boolean;
}

interface Category {
    _id: string;
    name: string;
}

const Home = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [categoriesRes, productsRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/categories'),
                    axios.get('http://localhost:5000/api/products')
                ]);
                setCategories(categoriesRes.data);

                // Map backend product data to frontend interface
                const mappedProducts = productsRes.data.map((p: any) => ({
                    id: p._id,
                    name: p.name,
                    image: p.image.startsWith('http') ? p.image : `http://localhost:5000${p.image}`,
                    price: p.price,
                    originalPrice: p.originalPrice || p.price,
                    rating: p.rating || 0,
                    colors: p.colors || [],
                    badge: p.isFeatured ? "Featured" : (p.originalPrice > p.price ? "Sale" : ""),
                    category: p.category
                }));
                setProducts(mappedProducts);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <>
            {/* Hero Section */}
            <HomeSlider />

            {/* Bestseller Slider */}
            <BestsellerSlider />

            {/* Trending Slider */}
            <TrendingSlider />

            {/* Welcome / Company Profile Section */}
            <WelcomeSection />

            {/* Categories Section */}
            <Categories />

            {/* Dynamic Category Sections */}
            {categories.map((category) => {
                const categoryProducts = products.filter(p => p.category === category.name);
                if (categoryProducts.length === 0) return null;

                return (
                    <ProductSlider
                        key={category._id}
                        title={`${category.name} Collection`}
                        products={categoryProducts}
                    />
                );
            })}

            {/* Product Grid */}
            <ProductGrid />

        </>
    );
};

export default Home;
