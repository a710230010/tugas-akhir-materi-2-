import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import Header from './Header';

const products = [
  { id: 1, name: 'Monstera', price: 50000, image: '/monstera.jpg', category:'Indoor' },
  { id: 2, name: 'Snake Plant', price: 40000, image: '/snake.jpg', category:'Indoor' },
  { id: 3, name: 'Cactus', price: 20000, image: '/cactus.jpg', category:'Succulent' },
  { id: 4, name: 'Aloe Vera', price: 25000, image: '/aloe.jpg', category:'Succulent' },
  { id: 5, name: 'Peace Lily', price: 60000, image: '/lily.jpg', category:'Flowering' },
  { id: 6, name: 'Orchid', price: 80000, image: '/orchid.jpg', category:'Flowering' },
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const handleAdd = (p) => {
    dispatch(addToCart(p));
  };

  // group categories
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div>
      <Header />
      <div style={{padding:16}}>
        {categories.map(cat => (
          <div key={cat} style={{MarginBottom:24}}>
            <h3 style={{marginBottom:8}}>{cat}</h3>
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:12}}>
              {products.filter(p => p.category === cat).map(p => {
                const inCart = cartItems.find(i => i.id === p.id);
                return (
                  <div key={p.id} style={{border:'1px solid #ddd', padding:12, borderRadius:8}}>
                    <img src={p.image} alt={p.name} style={{width:'100%', height:140, objectFit:'cover'}}/>
                    <h4 style={{marginTop:8}}>{p.name}</h4>
                    <p>Rp {p.price}</p>
                    <button
                      onClick={() => handleAdd(p)}
                      disabled={!!inCart}
                      style={{marginTop:8, padding:'8px 12px', borderRadius:6, background: inCart ? '#ccc' : '#2f9e44', color:'#fff', border:'none', cursor: inCart ? 'not-allowed' : 'pointer'}}
                    >
                      {inCart ? 'Sudah di Keranjang' : 'Tambah ke Keranjang'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
