import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductList.css';

function ProductList() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [colors, setColors] = useState([]);
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [categoryName,setCategoryName]=useState("")
  const navigate = useNavigate();

  useEffect(()=>{
    fetch(`https://localhost:7290/api/Category/${categoryId}`)
    .then(res=>res.json())
   .then(data => {
  console.log("Category API raw:", data);  
  setCategoryName(data.name);
})
    .catch(err=>console.error("Category xetasi:",err))
  },[categoryId])
useEffect(() => {
  fetch(`https://localhost:7290/api/Product/category/${categoryId}`)
    .then(res => res.json())
    .then(data => {
      console.log("Products raw:", data);

      let filteredProducts = data;

      if (selectedColorId) {
        // colorNames arrayində uyğun adı yoxlayırıq
        const selectedColorName = colors.find(c => c.id === selectedColorId)?.name;

        if (selectedColorName) {
          filteredProducts = data.filter(p =>
            p.colorNames?.includes(selectedColorName)
          );
        }
      }

      setProducts(filteredProducts);
    })
    .catch(err => console.error("Product xətası:", err));
}, [categoryId, selectedColorId, colors]);

  
  useEffect(() => {
    fetch('https://localhost:7290/api/Color')
      .then(res => res.json())
      .then(data => setColors(data))
      .catch(err => console.error("Color xətası:", err));
  }, []);

  // useEffect(() => {
  //   let url = selectedColorId
  //     ? `https://localhost:7290/api/Product/color/${selectedColorId}`
  //     : `https://localhost:7290/api/Product/category/${categoryId}`;

  //   fetch(url)
  //     .then(res => res.json())
  //     .then(data => setProducts(data))
  //     .catch(err => console.error("Product xətası:", err));
  // }, [categoryId, selectedColorId]);


  return (
    
    <div className="product-page">
       {categoryName !== "Çantalar" && (
    <div className="color-filter">
      <h3>Filtr</h3>
      {colors.map(color => (
        <div
          key={color.id}
          className={`color-item ${selectedColorId === color.id ? 'selected' : ''}`}
          onClick={() => setSelectedColorId(color.id)}
        >
          <div
            className="color-circle"
            style={{ backgroundColor: color.name }}
          />
          <span>{color.name}</span>
        </div>
      ))}

      {selectedColorId && (
        <button className="clear-filter" onClick={() => setSelectedColorId(null)}>
          Filtri təmizlə
        </button>
      )}
    </div>
  )}
        
  
      <div className="product-container">
        {products.length === 0 ? (
          <p>Məhsul tapılmadı.</p>
        ) : (
          products.map(product => (
            <div className="product-card" key={product.id} onClick={() => navigate(`/product/${product.id}`)}>
              {product.imageUrls?.length > 0 && (
  <img
    src={product.imageUrls[0]}  
    alt={product.name}
    className="product-main-image"
  />
)}
{/* 
<div className="product-hover-slider">
  {product.imageUrls?.slice(1).map((url, index) => (
    <img
 key={url}

      src={url}  
      alt={`product-img-${index}`}
      className="product-slider-image"
    />
  ))}
</div> */}

            <h3>{product.name && product.name !== "string" ? product.name : null}</h3>




              {/* <p>{product.description}</p> */}
              {/* <p>Qiymət: {product.price} AZN</p> */}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductList;



