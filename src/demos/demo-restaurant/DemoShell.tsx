import { Route, Routes } from 'react-router-dom';
import DemoHeader from './header/Header';
import DemoFooter from './footer/Footer';
import DemoHome from './home/Home';
import DemoAbout from './about/About';
import DemoMenu from './menu/Menu';
import Items, { ItemProps } from './items/Items';
import { useNoIndex } from '../../main/usePageMeta';

const items: ItemProps[] = [
  {
    image: 'https://via.placeholder.com/150',
    title: 'Double Chicken Tostada Salad ',
    description: 'Description for item 1',
    category: 'Salads',
    price: 10,
  },
  {
    image: 'https://via.placeholder.com/150',
    title: 'Double Chicken Tostada Salad ',
    description: 'Description for item 2',
    category: 'Burritos',
    price: 20,
  },
  {
    image: 'https://via.placeholder.com/150',
    title: 'Double Chicken Tostada Salad ',
    description: 'Description for item 3',
    category: 'Tacos',
    price: 30,
  },
];

const RestaurantDemo = () => {
  useNoIndex();
  return (
    <>
      <DemoHeader />
      <Routes>
        <Route path="/" element={<DemoHome />} />
        <Route path="/about" element={<DemoAbout />} />
        <Route path="/menu" element={<DemoMenu />} />
        <Route path="/menu/items/*" element={<Items items={items} />} />
      </Routes>
      <DemoFooter />
    </>
  );
};

export default RestaurantDemo;
