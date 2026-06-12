import { useEffect } from 'react';
import Footer from '../Components/Footer/Footer';
import Header from '../Components/Header/Header';
import { Outlet, useSearchParams } from 'react-router-dom';
import BottomDrawer from './BottomDrawer/BottomDrawer';
import { QuizModalProvider } from '../context/QuizModalContext';
import SmoothScroll from '../lib/SmoothScroll';
import { initMagnetic } from '../lib/magnetic';
import Preloader from '../Components/Preloader/Preloader';
import Cursor from '../Components/Cursor/Cursor';

const Layout = () => {
  const [searchParams] = useSearchParams();
  const hideNavbar = searchParams.get('hideNavbar') === 'true';

  useEffect(() => initMagnetic(), []);

  return (
    <QuizModalProvider>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <div aria-hidden className="grain" />
      {!hideNavbar && <Header />}
      <main>
        <Outlet />
      </main>
      <Footer />
      <BottomDrawer />
    </QuizModalProvider>
  );
};

export default Layout;
