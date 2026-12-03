
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import {
  FaStar,
  FaClock,
  FaMotorcycle,
  FaArrowLeft
} from 'react-icons/fa';

import './RestaurantDetails.css';

function RestaurantDetails() {

  const { id } = useParams();
  const dispatch = useDispatch();

  const restaurants = [
    {
      id: 1,
      name: 'The Italian Kitchen',
      cuisine: 'Italian',
      rating: 4.8,
      time: '25-30 min',
      description: 'Authentic pizza, pasta and Italian favourites.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=85'
    },
    {
      id: 2,
      name: 'Burger House',
      cuisine: 'Fast Food',
      rating: 4.7,
      time: '20-25 min',
      description: 'Juicy burgers, crispy fries and delicious sides.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=85'
    },
    {
      id: 3,
      name: 'Spice Garden',
      cuisine: 'Indian',
      rating: 4.9,
      time: '30-35 min',
      description: 'Authentic Indian flavours and aromatic biryani.',
      image: 'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=1200&q=85'
    },
    {
      id: 4,
      name: 'Sweet Cravings',
      cuisine: 'Desserts',
      rating: 4.6,
      time: '20-25 min',
      description: 'Cakes, desserts and sweet treats for every mood.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=85'
    },
    {
      id: 5,
      name: 'Ocean Catch',
      cuisine: 'Seafood',
      rating: 4.7,
      time: '35-40 min',
      description: 'Fresh seafood prepared with delicious flavours.',
      image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=1200&q=85'
    },
    {
      id: 6,
      name: 'Green Bowl',
      cuisine: 'Healthy',
      rating: 4.5,
      time: '20-30 min',
      description: 'Fresh, healthy and nutritious meals.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=85'
    }
  ];

  const restaurant = restaurants.find(
    (item) => item.id === Number(id)
  );

  if (!restaurant) {
    return (
      <>
        <Navbar />

        <div className="restaurant-not-found">
          <h2>Restaurant Not Found</h2>
          <Link to="/restaurants">
            Back to Restaurants
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="restaurant-details-page">

        <div className="container">

          <Link
            to="/restaurants"
            className="back-to-restaurants"
          >
            <FaArrowLeft />
            Back to Restaurants
          </Link>

          <section className="restaurant-details-hero">

            <div className="details-image">
              <img
                src={restaurant.image}
                alt={restaurant.name}
              />
            </div>

            <div className="details-content">

              <span className="details-tag">
                {restaurant.cuisine}
              </span>

              <h1>{restaurant.name}</h1>

              <p>{restaurant.description}</p>

              <div className="details-information">

                <span>
                  <FaStar />
                  {restaurant.rating}
                </span>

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

          </section>

          
<section className="restaurant-menu-section">

  <span className="details-tag">
    EXPLORE OUR MENU
  </span>

  <h2>Our Delicious Menu</h2>

  <p>
    Discover delicious dishes from {restaurant.name}.
  </p>

  <div className="food-menu-grid">

    {[
      {
        id: 1,
        name: 'Margherita Pizza',
        description: 'Classic pizza with mozzarella cheese and fresh basil.',
        price: 249,
        type: 'Veg',
        image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700&q=85'
      },
      {
        id: 2,
        name: 'Classic Burger',
        description: 'Delicious burger with fresh vegetables and cheese.',
        price: 179,
        type: 'Veg',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=85'
      },
      {
        id: 3,
        name: 'Hyderabadi Biryani',
        description: 'Aromatic basmati rice cooked with authentic spices.',
        price: 299,
        type: 'Non-Veg',
        image: 'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=700&q=85'
      },
      {
        id: 4,
        name: 'Chocolate Cake',
        description: 'Rich and delicious chocolate layered cake.',
        price: 149,
        type: 'Veg',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=85'
      },
      {
        id: 5,
        name: 'Fresh Healthy Salad',
        description: 'Fresh vegetables with a delicious dressing.',
        price: 199,
        type: 'Veg',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=85'
      },
      {
        id: 6,
        name: 'Grilled Chicken',
        description: 'Juicy grilled chicken prepared with special spices.',
        price: 349,
        type: 'Non-Veg',
        image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700&q=85'
      }
    ].map((food) => (

      <div className="food-menu-card" key={food.id}>

        <div className="food-menu-image">
          <img src={food.image} alt={food.name} />
        </div>

        <div className="food-menu-content">

          <span className={`food-type ${food.type === 'Veg' ? 'veg' : 'non-veg'}`}>
            {food.type}
          </span>

          <h3>{food.name}</h3>

          <p>{food.description}</p>

          <div className="food-menu-bottom">

            <strong>₹{food.price}</strong>
<button
  className="add-to-cart-button"
  onClick={() => {
    dispatch(
      addToCart({
        id: food.id,
        name: food.name,
        price: food.price,
        image: food.image,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
      })
    );

    alert(`${food.name} added to cart!`);
  }}
>
  Add +
</button>

          </div>

        </div>

      </div>

    ))}

  </div>

</section>


        </div>

      </main>

      <Footer />
    </>
  );
}

export default RestaurantDetails;
