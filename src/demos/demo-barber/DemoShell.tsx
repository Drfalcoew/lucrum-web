import { Route, Routes } from 'react-router-dom';
import DemoBarberHeader from './header/Header';
import DemoBarberFooter from './footer/Footer';
import DemoBarberHome from './home/Home';
import DemoBarberAbout from './about/About';
import { useNoIndex } from '../../main/usePageMeta';

const BarberDemo = () => {
  useNoIndex();
  return (
    <>
      <DemoBarberHeader />
      <Routes>
        <Route path="/" element={<DemoBarberHome />} />
        <Route path="/about" element={<DemoBarberAbout />} />
      </Routes>
      <DemoBarberFooter />
    </>
  );
};

export default BarberDemo;
