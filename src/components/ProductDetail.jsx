import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch(`https://localhost:7290/api/Product/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error("Məhsul tapılmadı:", err));
  }, [id]);

  if (!product) return <p>Yüklənir...</p>;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % product.imageUrls.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? product.imageUrls.length - 1 : prev - 1
    );
  };

  return (
    <div className="product-detail-wrapper">
      {/* Sol: Slider */}
      <div className="slider-section">
        <div className="slider-container">
          <button className="slider-btn left" onClick={prevSlide}>&#10094;</button>
          <img
             src={product.imageUrls[currentIndex]}
            alt={`Product ${currentIndex}`}
            className="slider-main-img"
          />
          <button className="slider-btn right" onClick={nextSlide}>&#10095;</button>
        </div>

        {/* Kiçik preview şəkillər */}
        <div className="thumbnail-container">
          {product.imageUrls.map((url, index) => (
            <img
              key={index}
               src={url}
              alt={`thumb-${index}`}
              className={`thumbnail ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Sağ: Məhsul info */}
      <div className="info-section">
        <h1>{product.name}</h1>
        <p className="desc">{product.description}</p>
        {/* <p className="price">{product.price} AZN</p> */}

        <p className={`stock ${product.isActive ? "in-stock" : "out-of-stock"}`}>
          {product.isActive ? "Stokda var" : "Stokda yoxdur"}
        </p>

        <div className="colors">
          {product.colorNames.map((color, i) => (
            <div
              key={i}
              className="color-swatch"
              style={{ backgroundColor: color.toLowerCase() }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;


