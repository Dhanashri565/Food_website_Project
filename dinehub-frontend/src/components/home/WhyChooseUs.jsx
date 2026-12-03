import {
  FaMotorcycle,
  FaUtensils,
  FaClock,
  FaShieldAlt
} from 'react-icons/fa';

import './WhyChooseUs.css';

function WhyChooseUs() {
  const features = [
    {
      icon: <FaMotorcycle />,
      title: 'Fast Delivery',
      description: 'Get your favorite meals delivered quickly to your doorstep.',
    },
    {
      icon: <FaUtensils />,
      title: 'Quality Food',
      description: 'Enjoy delicious meals prepared with fresh ingredients.',
    },
    {
      icon: <FaClock />,
      title: 'Easy Ordering',
      description: 'Order your favorite food with just a few simple clicks.',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Secure Payments',
      description: 'Enjoy a smooth and secure food ordering experience.',
    },
  ];

  return (
    <section className="why-section" id="about">
      <div className="container">

        <div className="why-heading">
          <span className="section-tag">WHY CHOOSE DINEHUB?</span>

          <h2>
            More than food, <span>it's an experience.</span>
          </h2>

          <p>
            We make every food ordering experience simple, convenient,
            and enjoyable.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature, index) => (
            <div className="why-card" key={index}>

              <div className="why-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;