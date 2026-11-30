import React from 'react'
import { Link } from "react-router-dom";
import "./About.css"

const brands = [
  { id: 1, name: "Samsung", image: "/images/brands/samsung.png" },
  { id: 2, name: "boAt", image: "/images/brands/boat.png" },
  { id: 3, name: "Puma", image: "/images/brands/puma.png" },
  { id: 4, name: "LG", image: "/images/brands/lg.png" },
  { id: 5, name: "Philips", image: "/images/brands/philips.png" },
  { id: 6, name: "The Ordinary", image: "/images/brands/ordinary.png" },
  { id: 7, name: "Nivea", image: "/images/brands/nivea.png" },
  { id: 8, name: "Himalaya", image: "/images/brands/himalaya.png" },
  { id: 9, name: "Apple", image: "/images/brands/apple.png" },
  { id: 10, name: "Fastrack", image: "/images/brands/fastrack.png" },
  { id: 11, name: "Amazon", image: "/images/brands/amazon.png" },
  { id: 12, name: "Levi's", image: "/images/brands/levis.png" },
  { id: 13, name: "Nike", image: "/images/brands/nike.png" },
  { id: 14, name: "Adidas", image: "/images/brands/adidas.png" },
  { id: 15, name: "Zara", image: "/images/brands/zara.png" },
  { id: 16, name: "H&M", image: "/images/brands/hm.png" },
  { id: 17, name: "Canon", image: "/images/brands/canon.png" },
  { id: 18, name: "Dyson", image: "/images/brands/dyson.png" },
  { id: 19, name: "Intel", image: "/images/brands/intel.png" },
  { id: 20, name: "Ray-Ban", image: "/images/brands/rayban.png" }
];

function About() {
  return (
    <>
    <main>
        {/* First Section */}
        <section className='about-hero'>
            <div className="about-content">
                <div className="about-label">
                    <span></span>
                    About US 
                    </div>

                    <h1>About <span>us</span></h1>

                    <h2>Marking everyday shopping simpler,
                        <br/>
                        faster and more enjoyable
                    </h2>

                    <p>At Shopkart, we believe great products should be acces Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, voluptas, molestiae, odit nostrum natus sit cumque hic vero corrupti quia ducimus ab earum sint reiciendis et voluptatem tenetur esse maiores velit necessitatibus. Alias nisi enim ad accusantium optio doloremque blanditiis, quo necessitatibus repellendus quos deserunt. Tempora quisquam unde doloribus optio.</p>

                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda molestias accusamus laboriosam quae voluptate beatae distinctio eius magnam corporis ad, amet quidem fugiat quam repudiandae eveniet ea atque porro repellendus.</p>

                    <div className="about-buttons">
                        <Link to="/products" className='shop-btn'>
                        Shop Now <span>→</span>
                        </Link>

                        <a href="#brand" className='learn-btn'>Learn More</a>
                    </div>

                    <div className="about-tagline">
                        Shop Smarter, Live Better
                        <span></span>
                    </div>
                    
                    
            </div>
        </section>

        {/* Second setion */}

        <section className='brands-section' id='brands'>
            <div className="brands-heading">
                <h2>trusted by leading brands</h2>
                <p>
                    we're proud to partner with some one of the world's most trusted brands to bring you the best products and shopping experience

                </p>
            </div>

            <div className="brands-grid">
                {brands.map((brand)=>(
                    <div className='brands-item' key={brands.id}>
                        <img src={brand.image} alt={brand.name}/>
                        </div>
                ))}
            </div>
        </section>
    </main>
    </>
  )}

  export default About