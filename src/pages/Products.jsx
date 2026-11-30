import React from "react";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/images/products/Samsung_phone.png"
  },
    {
    id: 2,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/images/products/Samsung_phone.png"
  },
    {
    id: 3,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/images/products/Samsung_phone.png"
  },
     {
    id: 4,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/images/products/Samsung_phone.png"
  },
     {
    id: 5,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/images/products/Samsung_phone.png"
  },
     {
    id: 6,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "/images/products/Samsung_phone.png"
  },
];


function Products() {
  return (
    <>
    <main className="products-page">

      <section className="products-banner">

        <div className="banner-content">
          <h1>
            All <span>Products</span>
          </h1>

          <p>Explore our wide range of top quality products</p>
        </div>
      </section>

      {/* filter option start here */}
      {/* sidebar start here */}

      <section className="products-content">
        {/* The <aside> tag is semantic HTML5 element tag is commonly used to create a sidebar*/}

        <aside className="filter-sidebar">

          {/* first Div */}
          <div className="filter-title">
            <h3>FILTERS</h3>
            <button>Clear All</button>
          </div>

          {/* second Div */}
          <div className="filter-group">
            <h4>categories</h4>
            <label><input type="checkbox"/>Electonics</label>
            <label><input type="checkbox"/>Fashion</label>
            <label><input type="checkbox"/>Home & Kitchen</label>
            <label><input type="checkbox"/>Beauty</label>
            <label><input type="checkbox"/>Sports</label>
            <label><input type="checkbox"/>Books & Kitchen</label>
          </div>

          {/* third div price filter */}

          <div className="filter-group">
            <h4>Price Range</h4>
            <input type="range" min="199" max="20000"/>

            <div className="price-range">
              <span>₹199</span>
              <span>₹20,000+</span>
            </div>            
          </div>

          {/* forth div rating filter */}
          <div className="filter-group">
            <h4>Rating</h4>
            <label><input type="checkbox"/>⭐️⭐️⭐️⭐️⭐️ & above</label>
            <label><input type="checkbox"/>⭐️⭐️⭐️⭐️☆ & above</label>
            <label><input type="checkbox"/>⭐️⭐️⭐️☆☆ & above</label>
          </div>

          {/* fifth div availablity */}
          <div className="filter-group">
            <h4>Availability</h4>
            <label><input type="checkbox" /> In Shot</label>
            <label><input type="checkbox" /> Out Of Stock</label>
          </div>
        </aside>

        {/* Starting with products page images  */}

      <div className="products-area">
        <div className="products-header">
          <p>showing all products</p>
        </div>
        <div className="products-grid">
          {products.map((product)=>(
            <div className="products-card" key={product.id}>

              <div className="products-images">
                {product.discount &&(
                  <span  className="discount-badge">-{product.discount}</span>
                )}

                <button className="wishlist-button">♡</button>
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-info">
                      <small>{product.category}</small>

                      <h3>{product.name}</h3>
                    </div>

                    <div className="rating">
                      ⭐{product.rating}
                      <span>({product.reviews})</span>
                    </div>

                    <div className="product-price">
                      ₹{product.price}
                      <del>₹{product.originalPrice}</del>
                    </div>

                    <button className="add-cart-button">
                      Add to cart
                    </button>
            </div>
          ))}
        </div>
      </div>







      </section>

</main>
      {/* <main className="products-page">
        <h2>Our Products</h2>
      </main> */}
  </>
  );
}

export default Products;