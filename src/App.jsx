import './App.css';
import Menu from './components/menu/Menu';
import { useGetGenresQuery } from './api/picturesApi';
import { Outlet } from 'react-router-dom';
import CartIcon from './components/cart/CartIcon';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { cartLoad } from './slice/cartSlice';

function App() {
  const { data: genres, error, isLoading } = useGetGenresQuery();
  const dispath = useDispatch();

  useEffect(() => {
    dispath(cartLoad());
  }, [dispath]);

  if (isLoading) {
    return <p>Загрузка данных</p>
  }

  if (error) {
    return <p>Попробуйте обновить страницу позже</p>
  }
  return (
    <div className="App">
      <CartIcon />
      <Menu links={genres} />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App;
