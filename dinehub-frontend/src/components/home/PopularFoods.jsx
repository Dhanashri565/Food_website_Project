import {
  FaStar,
  FaPlus,
  FaFire
} from 'react-icons/fa';

import './PopularFoods.css';

function PopularFoods() {

  const foods = [
    {
      id: 1,
      name: 'Margherita Pizza',
      restaurant: 'The Italian Kitchen',
      description: 'Classic pizza with fresh mozzarella and basil.',
      price: 299,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700&q=85',
      tag: 'BEST SELLER'
    },
    {
      id: 2,
      name: 'Classic Chicken Burger',
      restaurant: 'Burger House',
      description: 'Juicy chicken patty with fresh lettuce and cheese.',
      price: 199,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=85',
      tag: 'POPULAR'
    },
    {
      id: 3,
      name: 'Hyderabadi Biryani',
      restaurant: 'Spice Garden',
      description: 'Aromatic basmati rice with authentic Indian spices.',
      price: 249,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=700&q=85',
      tag: 'CHEF SPECIAL'
    },
    {
      id: 4,
      name: 'Chocolate Dessert',
      restaurant: 'Sweet Cravings',
      description: 'Rich and creamy chocolate dessert.',
      price: 149,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=700&q=85',
      tag: 'TRENDING'
    }
  ];

  const handleAddToCart = (food) => {
    console.log('Food added to cart:', food.name);
  };

  return (
    <section className="popular-foods-section" id="popular-foods">
      <div className="container">

        {/* Heading */}
        <div className="popular-foods-heading">
          <div>
            <span className="section-tag">
              <FaFire /> CUSTOMER FAVORITES
            </span>

            <h2>
              Popular <span>food items.</span>
            </h2>

            <p>
              Discover delicious dishes loved by our customers.
            </p>
          </div>

          <a href="#restaurants" className="popular-view-all">
            Explore More →
          </a>
        </div>

        {/* Food Cards */}
        <div className="popular-foods-grid">

          {foods.map((food) => (
            <div className="food-card" key={food.id}>

              <div className="food-image">
                <img
                  src={food.image}
                  alt={food.name}
                  loading="lazy"
                />

                <span className="food-tag">
                  {food.tag}
                </span>

                <span className="food-rating">
                  <FaStar /> {food.rating}
                </span>
              </div>

              <div className="food-details">

                <span className="food-restaurant">
                  {food.restaurant}
                </span>

                <h3>{food.name}</h3>

                <p className="food-description">
                  {food.description}
                </p>

                <div className="food-bottom">

                  <div className="food-price">
                    <span>₹{food.price}</span>
                  </div>

                  <button
                    className="add-cart-button"
                    onClick={() => handleAddToCart(food)}
                  >
                    <FaPlus />
                    Add
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PopularFoods;