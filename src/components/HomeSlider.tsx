import { useState, useEffect } from 'react';
import { Carousel, Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './HomeSlider.css';

interface HeroSlide {
    _id: string;
    title: string;
    description: string;
    image: string;
    isActive: boolean;
}

const HomeSlider = () => {
    const [slides, setSlides] = useState<HeroSlide[]>([]);

    useEffect(() => {
        const fetchSlides = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/hero');
                setSlides(data.filter((slide: HeroSlide) => slide.isActive));
            } catch (error) {
                console.error('Error fetching slides:', error);
            }
        };

        fetchSlides();
    }, []);

    if (slides.length === 0) {
        return null;
    }

    return (
        <Carousel fade className="home-slider">
            {slides.map((slide, index) => (
                <Carousel.Item key={index} interval={5000}>
                    <div className="slider-image-wrapper">
                        <img
                            className="d-block w-100 slider-image"
                            src={`http://localhost:5000${slide.image}`}
                            alt={slide.title}
                        />
                        <div className="slider-overlay"></div>
                    </div>
                    <Carousel.Caption className="text-start slider-caption">
                        <Container>
                            <h1 className="display-3 fw-bold mb-4 animate__animated animate__fadeInDown">{slide.title}</h1>
                            <p className="lead mb-4 animate__animated animate__fadeInUp animate__delay-1s">{slide.description}</p>
                            <Button
                                as={Link as any}
                                to="/shop"
                                variant="primary"
                                size="lg"
                                className="px-5 py-3 fw-bold animate__animated animate__fadeInUp animate__delay-2s slider-btn"
                            >
                                Shop Now
                            </Button>
                        </Container>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default HomeSlider;
