import {
  FaStar,
  FaClock,
  FaMotorcycle,
  FaArrowRight
} from 'react-icons/fa';

import './Restaurants.css';

function Restaurants() {

  const restaurants = [
    {
      id: 1,
      name: 'The Italian Kitchen',
      cuisine: 'Italian • Pizza • Pasta',
      rating: '4.8',
      time: '25-35 min',
      delivery: 'Free Delivery',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85',
      tag: 'POPULAR'
    },
    {
      id: 2,
      name: 'Burger House',
      cuisine: 'Burgers • Fast Food',
      rating: '4.6',
      time: '20-30 min',
      delivery: 'Free Delivery',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=85',
      tag: 'BEST SELLER'
    },
    {
      id: 3,
      name: 'Spice Garden',
      cuisine: 'Indian • Biryani • North Indian',
      rating: '4.9',
      time: '30-40 min',
      delivery: '₹30 Delivery',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85',
      tag: 'TOP RATED'
    },
    {
      id: 4,
      name: 'Sweet Cravings',
      cuisine: 'Desserts • Cakes • Ice Cream',
      rating: '4.7',
      time: '15-25 min',
      delivery: 'Free Delivery',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=85',
      tag: 'TRENDING'
    }
  ];

  return (
    <section className="restaurants-section" id="restaurants">
      <div className="container">

        {/* Section Heading */}
        <div className="restaurants-heading">
          <div>
            <span className="section-tag">OUR RESTAURANTS</span>

            <h2>
              Discover amazing <span>restaurants.</span>
            </h2>

            <p>
              Explore popular restaurants and discover your next favorite meal.
            </p>
          </div>

          <button className="view-all-button">
            View All <FaArrowRight />
          </button>
        </div>

        {/* Restaurant Cards */}
        <div className="restaurants-grid">

          {restaurants.map((restaurant) => (
            <div className="restaurant-card" key={restaurant.id}>

              <div className="restaurant-image">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  loading="lazy"
                />

                <span className="restaurant-tag">
                  {restaurant.tag}
                </span>

                <button
                  className="restaurant-favorite"
                  aria-label={`Favorite ${restaurant.name}`}
                >
                  ♡
                </button>
              </div>

              <div className="restaurant-details">

                <div className="restaurant-title-row">
                  <h3>{restaurant.name}</h3>

                  <span className="restaurant-rating">
                    <FaStar />
                    {restaurant.rating}
                  </span>
                </div>

                <p className="restaurant-cuisine">
                  {restaurant.cuisine}
                </p>

                <div className="restaurant-meta">

                  <span>
                    <FaClock />
                    {restaurant.time}
                  </span>

                  <span>
                    <FaMotorcycle />
                    {restaurant.delivery}
                  </span>

                </div>

                <button className="restaurant-menu-button">
                  View Menu <FaArrowRight />
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Restaurants;