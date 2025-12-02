import { Navbar, Nav, Container, Dropdown, Image } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle, FaSignOutAlt, FaBars } from 'react-icons/fa';

interface AdminHeaderProps {
    toggleSidebar: () => void;
}

const AdminHeader = ({ toggleSidebar }: AdminHeaderProps) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Implement logout logic here
        navigate('/login');
    };

    return (
        <Navbar bg="white" expand="lg" className="shadow-sm py-2 px-3 sticky-top">
            <div className="d-flex align-items-center w-100">
                <button className="btn btn-link text-dark p-0 me-3 d-lg-none" onClick={toggleSidebar}>
                    <FaBars size={24} />
                </button>

                <Navbar.Brand as={Link} to="/admin" className="fw-bold text-primary me-auto">
                    ADMIN PANEL
                </Navbar.Brand>

                <Nav className="ms-auto align-items-center">
                    <Dropdown align="end">
                        <Dropdown.Toggle variant="light" id="dropdown-basic" className="d-flex align-items-center border-0 bg-transparent">
                            <FaUserCircle size={28} className="text-secondary me-2" />
                            <span className="d-none d-md-block fw-semibold">Admin User</span>
                        </Dropdown.Toggle>

                        <Dropdown.Menu className="shadow border-0 mt-2">
                            <Dropdown.Item href="#/action-1">Profile</Dropdown.Item>
                            <Dropdown.Item href="#/action-2">Settings</Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item onClick={handleLogout} className="text-danger">
                                <FaSignOutAlt className="me-2" /> Logout
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </Nav>
            </div>
        </Navbar>
    );
};

export default AdminHeader;
