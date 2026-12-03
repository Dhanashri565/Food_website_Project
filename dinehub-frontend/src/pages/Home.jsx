import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import FeaturedRestaurants from '../components/home/FeaturedRestaurants';
import PopularFoods from '../components/home/PopularFoods';
import WhyChooseUs from '../components/home/WhyChooseUs';

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Categories />

      <FeaturedRestaurants />

      <PopularFoods />

      <WhyChooseUs />

      <Footer />
    </>
  );
}

export default Home;
