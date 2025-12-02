import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlobalQuoteModal from '../components/GlobalQuoteModal';

const MainLayout = () => {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Header />
            <main className="flex-grow-1">
                <Outlet />
            </main>
            <Footer />
            <GlobalQuoteModal />
        </div>
    );
};

export default MainLayout;
