import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Categories.css';

interface Category {
    _id: string;
    name: string;
    image: string;
}

const Categories = () => {
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/categories');
                setCategories(data);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        fetchCategories();
    }, []);

    // Helper to get full image URL
    const getImageUrl = (path: string) => {
        if (!path) return 'https://via.placeholder.com/150';
        return path.startsWith('http') ? path : `http://localhost:5000${path}`;
    };

    if (categories.length === 0) return null;

    return (
        <section className="categories-section py-4">
            <Container fluid className="px-lg-5">
                <div className="category-scroll-container">
                    {categories.map((category) => (
                        <Link
                            key={category._id}
                            to={`/shop?category=${category.name}`}
                            className="category-item"
                        >
                            <div className="category-img-container">
                                <img
                                    src={getImageUrl(category.image)}
                                    alt={category.name}
                                    className="category-img"
                                />
                            </div>
                            <span className="category-label">{category.name}</span>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Categories;
