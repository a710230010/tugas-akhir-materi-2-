import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div style={{
      height: '100vh',
      display:'flex',
      flexDirection:'column',
      alignItems:'center',
      justifyContent:'center',
      backgroundImage: "url('/bg.jpg')",
      backgroundSize:'cover',
      backgroundPosition:'center',
      color:'#fff',
      textAlign:'center',
      padding:'20px'
    }}>
      <h1 style={{fontSize:48, fontWeight:700}}>Nama Perusahaan</h1>
      <p style={{maxWidth:700, marginTop:12}}>
        Paragraf tentang perusahaan Anda. Jelaskan singkat misi dan produk Anda.
      </p>
      <Link to="/products" style={{marginTop:18, display:'inline-block', background:'#2f9e44', color:'#fff', padding:'10px 18px', borderRadius:8, textDecoration:'none'}}>Mulai</Link>
    </div>
  );
};

export default LandingPage;
