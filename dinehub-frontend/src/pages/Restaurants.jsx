import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import {
  FaSearch,
  FaStar,
  FaClock,
  FaMotorcycle,
  FaFilter
} from 'react-icons/fa';

import './Restaurants.css';

function Restaurants() {

  // ==============================
  // FILTER STATES
  // ==============================

  const [search, setSearch] = useState('');
  const [cuisine, setCuisine] = useState('All');
  const [rating, setRating] = useState('All');

  // ==============================
  // RESTAURANT DATA
  // ==============================

  const restaurants = [
    {
      id: 1,
      name: 'The Italian Kitchen',
      cuisine: 'Italian',
      description: 'Authentic pizza, pasta and Italian favourites.',
      rating: 4.8,
      time: '25-30 min',
      image:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=85'
    },

    {
      id: 2,
      name: 'Burger House',
      cuisine: 'Fast Food',
      description: 'Juicy burgers, crispy fries and delicious sides.',
      rating: 4.7,
      time: '20-25 min',
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85'
    },

    {
      id: 3,
      name: 'Spice Garden',
      cuisine: 'Indian',
      description: 'Authentic Indian flavours and aromatic biryani.',
      rating: 4.9,
      time: '30-35 min',
      image:
        'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=900&q=85'
    },

    {
      id: 4,
      name: 'Sweet Cravings',
      cuisine: 'Desserts',
      description: 'Cakes, desserts and sweet treats for every mood.',
      rating: 4.6,
      time: '20-25 min',
      image:
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85'
    },

    {
      id: 5,
      name: 'Ocean Catch',
      cuisine: 'Seafood',
      description: 'Fresh seafood prepared with delicious flavours.',
      rating: 4.7,
      time: '35-40 min',
      image:
        'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=900&q=85'
    },

    {
      id: 6,
      name: 'Green Bowl',
      cuisine: 'Healthy',
      description: 'Fresh, healthy and nutritious meals.',
      rating: 4.5,
      time: '20-30 min',
      image:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85'
    }
  ];

  // ==============================
  // FILTER RESTAURANTS
  // ==============================

  const filteredRestaurants = restaurants.filter((restaurant) => {

    const searchText = search.trim().toLowerCase();

    // Search filter
    const matchesSearch =
      searchText === '' ||
      restaurant.name.toLowerCase().includes(searchText) ||
      restaurant.cuisine.toLowerCase().includes(searchText);

    // Cuisine filter
    const matchesCuisine =
      cuisine === 'All' ||
      restaurant.cuisine === cuisine;

    // Rating filter
    const matchesRating =
      rating === 'All' ||
      restaurant.rating >= parseFloat(rating);

    return (
      matchesSearch &&
      matchesCuisine &&
      matchesRating
    );
  });

  // ==============================
  // CLEAR FILTERS
  // ==============================

  const clearFilters = () => {
    setSearch('');
    setCuisine('All');
    setRating('All');
  };

  return (
    <>
      <Navbar />

      <main className="restaurants-page">

        {/* ==============================
            HERO
        ============================== */}

        <section className="restaurants-hero">

          <div className="container">

            <span className="restaurants-tag">
              DISCOVER DINEHUB
            </span>

            <h1>
              Find Your Perfect <span>Restaurant</span>
            </h1>

            <p>
              Explore delicious food from restaurants around you.
            </p>

            {/* Search */}

            <div className="restaurant-search">

              <FaSearch />

              <input
                type="text"
                placeholder="Search restaurants or cuisine..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

          </div>

        </section>


        {/* ==============================
            RESTAURANTS CONTENT
        ============================== */}

        <section className="restaurants-content container">

          {/* ==============================
              FILTERS
          ============================== */}

          <div className="restaurant-filters">

            <div className="filter-title">
              <FaFilter />
              <span>Filters</span>
            </div>


            {/* Cuisine */}

            <div className="filter-group">

              <label>
                Cuisine
              </label>

              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
              >

                <option value="All">
                  All Cuisines
                </option>

                <option value="Italian">
                  Italian
                </option>

                <option value="Fast Food">
                  Fast Food
                </option>

                <option value="Indian">
                  Indian
                </option>

                <option value="Desserts">
                  Desserts
                </option>

                <option value="Seafood">
                  Seafood
                </option>

                <option value="Healthy">
                  Healthy
                </option>

              </select>

            </div>


            {/* Rating */}

            <div className="filter-group">

              <label>
                Rating
              </label>

              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >

                <option value="All">
                  All Ratings
                </option>

                <option value="4.5">
                  4.5+
                </option>

                <option value="4.7">
                  4.7+
                </option>

                <option value="4.8">
                  4.8+
                </option>

              </select>

            </div>


            {/* Clear */}

            {(search !== '' ||
              cuisine !== 'All' ||
              rating !== 'All') && (

              <button
                className="clear-filter-button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>

            )}

          </div>


          {/* ==============================
              RESULT HEADER
          ============================== */}

          <div className="restaurant-result-header">

            <div>

              <h2>
                Restaurants
              </h2>

              <p>
                {filteredRestaurants.length} restaurants found
              </p>

            </div>

          </div>


          {/* ==============================
              RESTAURANT CARDS
          ============================== */}

          {filteredRestaurants.length > 0 ? (

            <div className="restaurant-list">

              {filteredRestaurants.map((restaurant) => (

                <div
                  className="restaurant-card"
                  key={restaurant.id}
                >

                  {/* Image */}

                  <div className="restaurant-card-image">

                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                    />

                    <div className="restaurant-rating">

                      <FaStar />

                      <span>
                        {restaurant.rating}
                      </span>

                    </div>

                  </div>


                  {/* Content */}

                  <div className="restaurant-card-content">

                    <h3>
                      {restaurant.name}
                    </h3>

                    <p className="restaurant-cuisine">
                      {restaurant.cuisine}
                    </p>

                    <p className="restaurant-description">
                      {restaurant.description}
                    </p>


                    {/* Restaurant information */}

                    <div className="restaurant-meta">

                      <span>
                        <FaClock />
                        {restaurant.time}
                      </span>

                      <span>
                        <FaMotorcycle />
                        Free Delivery
                      </span>

                    </div>


                    {/* View Menu */}

                 <Link
  to={`/restaurants/${restaurant.id}`}
  className="view-menu-button"
>
  View Menu
</Link>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            /* ==============================
               NO RESULTS
            ============================== */

            <div className="no-restaurants">

              <h3>
                No restaurants found
              </h3>

              <p>
                Try changing your search or filters.
              </p>

              <button
                className="clear-filter-button"
                onClick={clearFilters}
              >
                Show All Restaurants
              </button>

            </div>

          )}

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Restaurants;