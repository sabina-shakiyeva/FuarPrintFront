import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CategoryList.css';

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://localhost:7290/api/Category')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error("Xəta baş verdi:", err));
  }, []);

  const handleViewDetails = (categoryId) => {
    navigate(`/products/${categoryId}`);
  };

  return (
    <div className="category-container">
      {categories.map(category => (
        <div className="category-card" key={category.id}>
          
          <img
            src={category.imageUrl}
             alt={category.name}
  className="category-image"
          />
          {/* <img
             src={product.imageUrls[currentIndex]}
            alt={`Product ${currentIndex}`}
            className="slider-main-img"
          /> */}
          <div
            className="category-overlay"
            onClick={() => handleViewDetails(category.id)}
          >
            <div className="category-hover-text">Ətraflı bax</div>
          </div>
          <h3 className="category-title">{category.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default CategoryList;







// import { useEffect, useState } from 'react';
// import './CategoryList.css';

// function CategoryList() {
//   const [categories, setCategories] = useState([]);
//  console.log("Status:")
// useEffect(() => {
//   fetch('https://localhost:7290/api/Category')
//     .then(res => {
//       console.log("Status:", res.status); 
//       console.log("Status:");
//       return res.json();
//     })
//     .then(data => {
//       console.log("Gelen kategoriya datasi:", data);
//       setCategories(data);
//     })
//     .catch(err => console.error("Xəta baş verdi:", err));
// }, []);
  



//   return (
    
//    <div className="category-container">
//   {categories.map(category => (
//     <div className="category-card" key={category.id}>
//       <img
//         src={`https://localhost:7290${category.imageUrl}`}
//         alt={category.name}
//         className="category-image"
//       />
//       <div className="category-overlay">
//         <div className="category-hover-text">Ətraflı bax</div>
//       </div>
//       <h3 className="category-title">{category.name}</h3>
//     </div>
//   ))}
// </div>

//   );
// }

// export default CategoryList;
