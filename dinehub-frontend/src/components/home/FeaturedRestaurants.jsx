import {
  FaStar,
  FaClock,
  FaMotorcycle,
  FaArrowRight
} from 'react-icons/fa';

import { Link } from 'react-router-dom';

import './FeaturedRestaurants.css';

function FeaturedRestaurants() {

  const restaurants = [
    {
      id: 1,
      name: 'The Italian Kitchen',
      cuisine: 'Italian • Pizza • Pasta',
      rating: '4.8',
      time: '25-30 min',
      image:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=85'
    },
    {
      id: 2,
      name: 'Burger House',
      cuisine: 'Burgers • Fast Food',
      rating: '4.7',
      time: '20-25 min',
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=85'
    },
    {
  id: 3,
  name: 'Spice Garden',
  cuisine: 'Indian • Biryani • North Indian',
  rating: '4.9',
  time: '30-35 min',
  image:
    'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=800&q=85'
},
    {
      id: 4,
      name: 'Sweet Cravings',
      cuisine: 'Desserts • Cakes • Bakery',
      rating: '4.6',
      time: '20-25 min',
      image:
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=85'
    }
  ];

  return (
    <section className="featured-restaurants">

      <div className="container">

        {/* Section Header */}
        <div className="featured-header">

          <div>
            <span className="featured-tag">
              TOP PICKS
            </span>

            <h2>
              Featured Restaurants
            </h2>

            <p>
              Discover some of the best restaurants available on DineHub.
            </p>
          </div>

          <Link
            to="/restaurants"
            className="view-all-restaurants"
          >
            View All
            <FaArrowRight />
          </Link>

        </div>

        {/* Restaurant Cards */}
        <div className="featured-grid">

          {restaurants.map((restaurant) => (

            <div
              className="featured-card"
              key={restaurant.id}
            >

              {/* Image */}
              <div className="featured-image">

                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                />

                <div className="featured-rating">
                  <FaStar />
                  <span>{restaurant.rating}</span>
                </div>

              </div>

              {/* Content */}
              <div className="featured-content">

                <h3>
                  {restaurant.name}
                </h3>

                <p className="featured-cuisine">
                  {restaurant.cuisine}
                </p>

                <div className="featured-details">

                  <span>
                    <FaClock />
                    {restaurant.time}
                  </span>

                  <span>
                    <FaMotorcycle />
                    Free Delivery
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedRestaurants;