
import React from 'react';
import Navbar from './components/Navbar';
import ImageSlider from './components/ImageSlider';
import CategoryList from './components/CategoryList';
import ProductList from './components/ProductList';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductDetail from './components/ProductDetail';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';


function App() {
  return (
    <>
       <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
               <ImageSlider />
              <CategoryList />
             
            </>
          }
        />
        <Route path="/products/:categoryId" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
          <WhatsAppButton />
         <Footer />
        {/* <BrowserRouter>
      <Navbar />
      <ImageSlider />

      <Routes>
        <Route path="/" element={<CategoryList />} />
        <Route path="/products/:categoryId" element={<ProductList />} />
      </Routes>
    </BrowserRouter>
     
      <main style={{ padding: '2rem' }}>
        
      </main> */}
    </>
  );
}

export default App;
