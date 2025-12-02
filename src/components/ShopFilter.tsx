import { Accordion, Form } from 'react-bootstrap';
import './ShopFilter.css';

interface Category {
    _id: string;
    name: string;
}

interface ShopFilterProps {
    categories: Category[];
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    selectedPriceRange: string;
    onPriceRangeChange: (range: string) => void;
    sortOption: string;
    onSortChange: (sort: string) => void;
}

const ShopFilter = ({
    categories,
    selectedCategory,
    onCategoryChange,
    selectedPriceRange,
    onPriceRangeChange,
    sortOption,
    onSortChange
}: ShopFilterProps) => {

    const priceRanges = [
        'All Prices',
        'Under 1000',
        '1000 - 5000',
        '5000 - 10000',
        '10000 - 20000',
        'Above 20000'
    ];

    return (
        <div className="shop-filter p-3 bg-white rounded-3 shadow-sm">
            <div className="mb-4">
                <h5 className="fw-bold mb-3">Sort by</h5>
                <Form>
                    {['Recommended', 'Price (Low to High)', 'Price (High to Low)', 'Latest'].map((type, idx) => (
                        <Form.Check
                            key={idx}
                            type="radio"
                            id={`sort-${idx}`}
                            label={type}
                            name="sort"
                            className="mb-2 custom-radio"
                            checked={sortOption === type}
                            onChange={() => onSortChange(type)}
                        />
                    ))}
                </Form>
            </div>

            <hr className="text-muted" />

            <Accordion defaultActiveKey={['0', '1']} alwaysOpen flush className="filter-accordion">
                <Accordion.Item eventKey="0">
                    <Accordion.Header>CATEGORY</Accordion.Header>
                    <Accordion.Body>
                        <Form>
                            <Form.Check
                                type="radio"
                                id="cat-all"
                                label="All Categories"
                                name="category"
                                className="mb-2 custom-radio"
                                checked={selectedCategory === ''}
                                onChange={() => onCategoryChange('')}
                            />
                            {categories.map((cat) => (
                                <Form.Check
                                    key={cat._id}
                                    type="radio"
                                    id={`cat-${cat._id}`}
                                    label={cat.name}
                                    name="category"
                                    className="mb-2 custom-radio"
                                    checked={selectedCategory === cat.name}
                                    onChange={() => onCategoryChange(cat.name)}
                                />
                            ))}
                        </Form>
                    </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="1">
                    <Accordion.Header>PRICE RANGE</Accordion.Header>
                    <Accordion.Body>
                        <Form>
                            {priceRanges.map((range, idx) => (
                                <Form.Check
                                    key={idx}
                                    type="radio"
                                    id={`price-range-${idx}`}
                                    label={range}
                                    name="price-range"
                                    className="mb-2 custom-radio"
                                    checked={selectedPriceRange === range}
                                    onChange={() => onPriceRangeChange(range)}
                                />
                            ))}
                        </Form>
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>
        </div>
    );
};

export default ShopFilter;
