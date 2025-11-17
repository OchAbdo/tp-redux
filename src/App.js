import logo from './logo.svg';
import './App.css';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';
import UpdateProduct from './components/UpdateProduct';

function App() {
  return (
    <>
      <AddProduct />
      <ProductList />

      <UpdateProduct />
    </>
  );
}

export default App;
