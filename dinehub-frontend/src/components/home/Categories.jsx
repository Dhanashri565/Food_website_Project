import './Categories.css';

function Categories() {
  const categories = [
    {
      name: 'Pizza',
      description: 'Cheesy and delicious',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=85'
    },
    {
      name: 'Burgers',
      description: 'Juicy and satisfying',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=85'
    },
    {
      name: 'Biryani',
      description: 'Rich aromatic flavors',
      image: 'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?w=600&q=85'
    },
    {
      name: 'Desserts',
      description: 'Sweet little moments',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=85'
    },
    {
      name: 'Seafood',
      description: 'Fresh ocean flavors',
      image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600&q=85'
    },
    {
      name: 'Beverages',
      description: 'Refreshing drinks',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=85'
    }
  ];

  return (
    <section className="categories-section" id="categories">
      <div className="container">

        <div className="categories-heading">
          <div>
            <span className="section-tag">EXPLORE OUR MENU</span>
            <h2>What are you <span>craving?</span></h2>
            <p>Explore delicious choices from your favorite food categories.</p>
          </div>

          <a href="#restaurants" className="categories-view-all">
            View Restaurants →
          </a>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <button
              className="category-card"
              key={category.name}
              onClick={() => {
                document.getElementById('restaurants')?.scrollIntoView({
                  behavior: 'smooth'
                });
              }}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />
                <div className="category-image-overlay"></div>
              </div>

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-arrow">↗</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;