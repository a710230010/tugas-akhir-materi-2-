import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const totalItems = useSelector(state =>
    state.cart.items.reduce((sum, i) => sum + i.qty, 0)
  );

  return (
    <header style={{display:'flex', justifyContent:'space-between', padding:'12px 20px', background:'#e6f4ea'}}>
      <Link to="/products" style={{fontWeight:'700', fontSize:18}}>Nama Perusahaan</Link>
      <nav style={{display:'flex', gap:16, alignItems:'center'}}>
        <Link to="/products">Produk</Link>
        <Link to="/cart">🛒 <span>{totalItems}</span></Link>
      </nav>
    </header>
  );
};

export default Header;
