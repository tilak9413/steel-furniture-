import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaBox, FaShoppingCart, FaUsers, FaCog } from 'react-icons/fa';

interface AdminSidebarProps {
    themeColor: string;
    logo: string;
}

const AdminSidebar = ({ themeColor, logo }: AdminSidebarProps) => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    const navItems = [
        { path: '/admin', label: 'Dashboard', icon: <FaTachometerAlt /> },
        { path: '/admin/products', label: 'Products', icon: <FaBox /> },
        { path: '/admin/bestsellers', label: 'Best Sellers', icon: <FaBox /> },
        { path: '/admin/categories', label: 'Categories', icon: <FaBox /> },
        { path: '/admin/quotes', label: 'Quotes', icon: <FaShoppingCart /> },
        { path: '/admin/services', label: 'Services', icon: <FaBox /> },
        { path: '/admin/users', label: 'Users', icon: <FaUsers /> },
        { path: '/admin/hero-slider', label: 'Hero Slider', icon: <FaBox /> },
        { path: '/admin/about', label: 'About Page', icon: <FaBox /> },
        { path: '/admin/settings', label: 'Settings', icon: <FaCog /> },
    ];

    return (
        <div className="text-white min-vh-100 p-3 d-flex flex-column" style={{ width: '250px', transition: 'all 0.3s', backgroundColor: themeColor }}>
            <div className="mb-4 px-2 text-center">
                {logo ? (
                    <img src={`http://localhost:5000${logo}`} alt="Admin Logo" style={{ maxWidth: '100%', maxHeight: '50px', objectFit: 'contain' }} />
                ) : (
                    <h4 className="fw-bold m-0">Admin Panel</h4>
                )}
            </div>
            <div className="mb-2 px-2">
                <small className="text-white-50 text-uppercase fw-bold" style={{ fontSize: '0.75rem' }}>Main Menu</small>
            </div>
            <Nav className="flex-column gap-2 flex-grow-1">
                {navItems.map((item) => (
                    <Nav.Link
                        key={item.path}
                        as={Link}
                        to={item.path}
                        className={`d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-white ${isActive(item.path) ? 'bg-white bg-opacity-25' : 'hover-bg-white-10'}`}
                        style={{ opacity: isActive(item.path) ? 1 : 0.8 }}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </Nav.Link>
                ))}
            </Nav>
            <div className="mt-auto pt-4 border-top border-white border-opacity-25">
                <small className="text-white-50 d-block text-center">v1.0.0</small>
            </div>
        </div>
    );
};

export default AdminSidebar;
