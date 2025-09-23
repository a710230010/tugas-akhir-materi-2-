import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increaseQty, decreaseQty, removeFromCart } from '../redux/cartSlice';
import Header from './Header';
import { Link } from 'react-router-dom';

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <div>
      <Header />
      <div style={{padding:16}}>
        <h2 style={{fontSize:22, fontWeight:700}}>Keranjang Belanja</h2>
        <p>Total Item: {totalItems}</p>
        <p>Total Harga: Rp {totalPrice}</p>
        <div style={{marginTop:16, display:'flex', flexDirection:'column', gap:12}}>
          {items.map(item => (
            <div key={item.id} style={{display:'flex', gap:12, alignItems:'center', border:'1px solid #ddd', padding:8, borderRadius:8}}>
              <img src={item.image} alt={item.name} style={{width:64, height:64, objectFit:'cover'}}/>
              <div style={{flex:1}}>
                <p style={{margin:0}}>{item.name}</p>
                <p style={{margin:0}}>Rp {item.price}</p>
              </div>
              <div style={{display:'flex', gap:8, alignItems:'center'}}>
                <button onClick={() => dispatch(decreaseQty(item.id))} style={{padding:'6px 10px'}}> - </button>
                <span>{item.qty}</span>
                <button onClick={() => dispatch(increaseQty(item.id))} style={{padding:'6px 10px'}}> + </button>
              </div>
              <button onClick={() => dispatch(removeFromCart(item.id))} style={{background:'#e53935', color:'#fff', padding:'6px 10px', borderRadius:6, border:'none'}}>Hapus</button>
            </div>
          ))}
        </div>
        <div style={{marginTop:20, display:'flex', gap:12}}>
          <button style={{background:'#999', color:'#fff', padding:'8px 12px', borderRadius:6}}>Checkout (Segera Hadir)</button>
          <Link to="/products" style={{background:'#2f9e44', color:'#fff', padding:'8px 12px', borderRadius:6, textDecoration:'none'}}>Lanjutkan Belanja</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
